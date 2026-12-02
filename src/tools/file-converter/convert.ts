import { PDFDocument, StandardFonts } from 'pdf-lib';
import { decode, drawToCanvas, encode } from '../../core/image-canvas';
import { ToolError, type Lang, type OptionValues, type RunContext, type RunFn, type ToolResult } from '../../core/types';
import { canConvert, maxFileSizeMB, type FormatId } from './formats';
import { objectsToCsv, parseCsv, rowsToObjects } from '../csv-to-json/parse';
import { convertArchive } from './archives';
import { convertAudioToWav } from './audio';
import { dxfToSvg, svgToDxf } from './cad';
import { epubToText, textToEpub } from './ebooks';
import { convertVideoToWebm } from './video';

const IMAGE_TYPES: Partial<Record<FormatId, string>> = {
  png: 'image/png',
  jpg: 'image/jpeg',
  webp: 'image/webp',
};

const MIME_TYPES: Record<FormatId, string> = {
  csv: 'text/csv;charset=utf-8',
  tsv: 'text/tab-separated-values;charset=utf-8',
  json: 'application/json;charset=utf-8',
  txt: 'text/plain;charset=utf-8',
  md: 'text/markdown;charset=utf-8',
  html: 'text/html;charset=utf-8',
  pdf: 'application/pdf',
  png: 'image/png',
  jpg: 'image/jpeg',
  webp: 'image/webp',
  gif: 'image/gif',
  bmp: 'image/bmp',
  zip: 'application/zip',
  tar: 'application/x-tar',
  mp3: 'audio/mpeg',
  wav: 'audio/wav',
  ogg: 'audio/ogg',
  m4a: 'audio/mp4',
  aac: 'audio/aac',
  flac: 'audio/flac',
  dxf: 'application/dxf',
  svg: 'image/svg+xml',
  epub: 'application/epub+zip',
  mp4: 'video/mp4',
  mov: 'video/quicktime',
  ogv: 'video/ogg',
  webm: 'video/webm',
};

const EXTENSIONS: Record<FormatId, string> = {
  csv: 'csv', tsv: 'tsv', json: 'json', txt: 'txt', md: 'md', html: 'html',
  pdf: 'pdf', png: 'png', jpg: 'jpg', webp: 'webp', gif: 'gif', bmp: 'bmp',
  zip: 'zip', tar: 'tar', mp3: 'mp3', wav: 'wav', ogg: 'ogg', m4a: 'm4a',
  aac: 'aac', flac: 'flac', dxf: 'dxf', svg: 'svg', epub: 'epub',
  mp4: 'mp4', mov: 'mov', ogv: 'ogv', webm: 'webm',
};

function baseName(fileName: string): string {
  return fileName.replace(/\.[^.]+$/, '') || 'converted';
}

function arrayBuffer(bytes: Uint8Array): ArrayBuffer {
  const copy = new Uint8Array(bytes.byteLength);
  copy.set(bytes);
  return copy.buffer;
}

function outputFile(file: File, target: FormatId, blob: Blob): ToolResult['files'][number] {
  return { name: `${baseName(file.name)}.${EXTENSIONS[target]}`, blob };
}

function delimited(rows: string[][], delimiter: string): string {
  return rows.map((row) => row.map((cell) => {
    if (cell.includes('"') || cell.includes(delimiter) || /[\r\n]/.test(cell)) {
      return `"${cell.replace(/"/g, '""')}"`;
    }
    return cell;
  }).join(delimiter)).join('\r\n');
}

function escapeHtml(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function markdownInline(text: string): string {
  return escapeHtml(text)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>')
    .replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g, '<a href="$2" rel="noopener noreferrer">$1</a>');
}

function markdownToPlain(markdown: string): string {
  return markdown
    .replace(/^\s*```.*$/gm, '')
    .replace(/^\s{0,3}#{1,6}\s+/gm, '')
    .replace(/^\s*[-*+]\s+/gm, '• ')
    .replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g, '$1 ($2)')
    .replace(/(\*\*|__)(.*?)\1/g, '$2')
    .replace(/(\*|_)(.*?)\1/g, '$2')
    .replace(/`([^`]+)`/g, '$1');
}

function markdownToHtml(markdown: string, lang: Lang): string {
  const blocks: string[] = [];
  const lines = markdown.replace(/\r\n?/g, '\n').split('\n');
  let list: string[] = [];
  let paragraph: string[] = [];
  let code: string[] = [];
  let inCode = false;
  const flushParagraph = () => {
    if (paragraph.length) blocks.push(`<p>${paragraph.map(markdownInline).join('<br>\n')}</p>`);
    paragraph = [];
  };
  const flushList = () => {
    if (list.length) blocks.push(`<ul>${list.map((item) => `<li>${markdownInline(item)}</li>`).join('')}</ul>`);
    list = [];
  };

  for (const line of lines) {
    if (/^\s*```/.test(line)) {
      if (inCode) {
        blocks.push(`<pre><code>${escapeHtml(code.join('\n'))}</code></pre>`);
        code = [];
      } else {
        flushParagraph();
        flushList();
      }
      inCode = !inCode;
    } else if (inCode) {
      code.push(line);
    } else if (!line.trim()) {
      flushParagraph();
      flushList();
    } else if (/^\s{0,3}#{1,6}\s/.test(line)) {
      flushParagraph();
      flushList();
      const match = line.match(/^\s{0,3}(#{1,6})\s+(.*)$/)!;
      const level = match[1]!.length;
      blocks.push(`<h${level}>${markdownInline(match[2]!)}</h${level}>`);
    } else if (/^\s*[-*+]\s+/.test(line)) {
      flushParagraph();
      list.push(line.replace(/^\s*[-*+]\s+/, ''));
    } else {
      flushList();
      paragraph.push(line);
    }
  }
  flushParagraph();
  flushList();
  if (inCode) blocks.push(`<pre><code>${escapeHtml(code.join('\n'))}</code></pre>`);

  return `<!doctype html>\n<html lang="${lang}">\n<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Document</title></head>\n<body>\n${blocks.join('\n')}\n</body>\n</html>`;
}

function htmlToText(html: string): string {
  if (typeof DOMParser === 'undefined') throw new ToolError('unsupported');
  const parsed = new DOMParser().parseFromString(html, 'text/html');
  parsed.querySelectorAll('script,style,noscript,template').forEach((element) => element.remove());
  const body = parsed.body as HTMLElement;
  return (body.innerText || body.textContent || '').replace(/\u00a0/g, ' ').replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
}

async function imageToPdf(file: File): Promise<Blob> {
  const bitmap = await decode(file);
  try {
    const canvas = drawToCanvas(bitmap, bitmap.width, bitmap.height, false);
    const png = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob((blob) => blob ? resolve(blob) : reject(new ToolError('encode_failed', file.name)), 'image/png');
    });
    const pdf = await PDFDocument.create();
    const image = await pdf.embedPng(await png.arrayBuffer());
    const page = pdf.addPage([image.width, image.height]);
    page.drawImage(image, { x: 0, y: 0, width: image.width, height: image.height });
    return new Blob([new Uint8Array(await pdf.save())], { type: MIME_TYPES.pdf });
  } finally {
    bitmap.close();
  }
}

export async function textToPdf(text: string): Promise<Blob> {
  const pdf = await PDFDocument.create();
  const font = await pdf.embedFont(StandardFonts.Helvetica);
  const pageSize: [number, number] = [612, 792];
  const margin = 48;
  const fontSize = 11;
  const lineHeight = 15;
  const maxWidth = pageSize[0] - margin * 2;
  const lines: string[] = [];

  for (const paragraph of text.replace(/\r\n?/g, '\n').split('\n')) {
    let line = '';
    for (const word of paragraph.split(/\s+/)) {
      if (!word) continue;
      const candidate = line ? `${line} ${word}` : word;
      if (line && font.widthOfTextAtSize(candidate, fontSize) > maxWidth) {
        lines.push(line);
        line = word;
      } else {
        line = candidate;
      }
    }
    lines.push(line);
  }

  let page = pdf.addPage(pageSize);
  let y = pageSize[1] - margin;
  for (const line of lines) {
    if (y < margin) {
      page = pdf.addPage(pageSize);
      y = pageSize[1] - margin;
    }
    page.drawText(line, { x: margin, y, size: fontSize, font });
    y -= lineHeight;
  }
  return new Blob([new Uint8Array(await pdf.save())], { type: MIME_TYPES.pdf });
}

export async function convertFile(
  file: File,
  source: FormatId,
  target: FormatId,
  signal?: AbortSignal,
  lang: Lang = 'en',
): Promise<ToolResult['files'][number]> {
  if (!canConvert(source, target)) throw new ToolError('unsupported', `${source} → ${target}`);
  if (signal?.aborted) throw new ToolError('aborted');
  if (file.size > maxFileSizeMB(source) * 1024 * 1024) {
    throw new ToolError('unsupported', `Input exceeds the ${maxFileSizeMB(source)} MB limit`);
  }

  if (source === 'zip' || source === 'tar') {
    try {
      const converted = convertArchive(new Uint8Array(await file.arrayBuffer()), source);
      return outputFile(file, target, new Blob([arrayBuffer(converted)], { type: MIME_TYPES[target] }));
    } catch (error) {
      if (error instanceof ToolError) throw error;
      throw new ToolError('decode_failed', file.name);
    }
  }

  if (target === 'wav' && ['mp3', 'ogg', 'm4a', 'aac', 'flac'].includes(source)) {
    return outputFile(file, target, await convertAudioToWav(file));
  }

  if (source === 'dxf' || source === 'svg') {
    try {
      const text = await file.text();
      const result = source === 'dxf'
        ? new Blob([dxfToSvg(text)], { type: MIME_TYPES.svg })
        : new Blob([arrayBuffer(svgToDxf(text))], { type: MIME_TYPES.dxf });
      return outputFile(file, target, result);
    } catch (error) {
      if (error instanceof ToolError) throw error;
      throw new ToolError('decode_failed', file.name);
    }
  }

  if (source === 'epub' && target === 'txt') {
    try {
      const result = epubToText(new Uint8Array(await file.arrayBuffer()));
      return outputFile(file, target, new Blob([result], { type: MIME_TYPES.txt }));
    } catch (error) {
      if (error instanceof ToolError) throw error;
      throw new ToolError('decode_failed', file.name);
    }
  }

  if ((source === 'txt' || source === 'md' || source === 'html') && target === 'epub') {
    try {
      const sourceText = await file.text();
      const plainText = source === 'md' ? markdownToPlain(sourceText)
        : source === 'html' ? htmlToText(sourceText)
          : sourceText;
      const result = textToEpub(plainText, baseName(file.name), lang);
      return outputFile(file, target, new Blob([arrayBuffer(result)], { type: MIME_TYPES.epub }));
    } catch (error) {
      if (error instanceof ToolError) throw error;
      throw new ToolError('encode_failed', file.name);
    }
  }

  if (['mp4', 'mov', 'ogv'].includes(source) && target === 'webm') {
    return outputFile(file, target, await convertVideoToWebm(file, signal));
  }

  if (target === 'pdf' && (source === 'txt' || source === 'md')) {
    const text = await file.text();
    let converted: Blob;
    try {
      converted = await textToPdf(source === 'md' ? markdownToPlain(text) : text);
    } catch (error) {
      if (error instanceof ToolError) throw error;
      throw new ToolError('encode_failed', file.name);
    }
    if (signal?.aborted) throw new ToolError('aborted');
    return outputFile(file, target, converted);
  }

  if (target === 'pdf' && source !== 'txt' && source !== 'md') {
    const converted = await imageToPdf(file);
    if (signal?.aborted) throw new ToolError('aborted');
    return outputFile(file, target, converted);
  }

  if (source === 'txt' || source === 'md' || source === 'html' || source === 'csv' || source === 'tsv' || source === 'json') {
    try {
      const text = await file.text();
      let result: string;
      if (source === 'csv' || source === 'tsv') {
        const delimiter = source === 'csv' ? ',' : '\t';
        const rows = parseCsv(text, delimiter);
        result = target === 'json'
          ? JSON.stringify(rowsToObjects(rows), null, 2)
          : delimited(rows, target === 'csv' ? ',' : '\t');
      } else if (source === 'json') {
        const value: unknown = JSON.parse(text);
        result = objectsToCsv(value, target === 'tsv' ? '\t' : ',');
      } else if (target === 'html') {
        result = source === 'md'
          ? markdownToHtml(text, lang)
          : `<!doctype html>\n<html lang="${lang}">\n<head><meta charset="utf-8"></head>\n<body><pre>${escapeHtml(text)}</pre></body>\n</html>`;
      } else {
        result = htmlToText(text);
      }
      return outputFile(file, target, new Blob([result], { type: MIME_TYPES[target] }));
    } catch (error) {
      if (error instanceof ToolError) throw error;
      throw new ToolError('decode_failed', file.name);
    }
  }

  const mime = IMAGE_TYPES[target];
  if (mime) {
    const bitmap = await decode(file);
    try {
      const canvas = drawToCanvas(bitmap, bitmap.width, bitmap.height, target === 'jpg');
      const blob = await encode(canvas, mime, 0.92, file.name);
      if (signal?.aborted) throw new ToolError('aborted');
      return outputFile(file, target, blob);
    } finally {
      bitmap.close();
    }
  }

  throw new ToolError('unsupported');
}

export const run: RunFn = async (files, options: OptionValues, context: RunContext): Promise<ToolResult> => {
  const source = String(options.source) as FormatId;
  const target = String(options.target) as FormatId;
  const converted = [];
  for (const [index, file] of files.entries()) {
    if (context.signal.aborted) throw new ToolError('aborted');
    context.progress(index, files.length);
    converted.push(await convertFile(file, source, target, context.signal, context.lang));
  }
  context.progress(files.length, files.length);
  return { files: converted };
};
