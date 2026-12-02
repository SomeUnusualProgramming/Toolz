import { zipSync, strToU8, type Zippable } from 'fflate';
import { ToolError, type Lang } from '../../core/types';
import { readZipEntries } from './archives';

const MIME = 'application/epub+zip';
const XML_ESCAPE: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' };

function escapeXml(text: string): string {
  return text.replace(/[&<>"']/g, (character) => XML_ESCAPE[character]!);
}

function unescapeHtml(text: string): string {
  return text
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&#(\d+);/g, (_, value: string) => String.fromCodePoint(Number(value)))
    .replace(/&#x([0-9a-f]+);/gi, (_, value: string) => String.fromCodePoint(Number.parseInt(value, 16)));
}

function htmlToPlain(html: string): string {
  return unescapeHtml(html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script\s*>/gi, '')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style\s*>/gi, '')
    .replace(/<head\b[^>]*>[\s\S]*?<\/head\s*>/gi, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/(?:p|div|h[1-6]|li|tr|section|article)>/gi, '\n')
    .replace(/<[^>]*>/g, ''))
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function attribute(tag: string, key: string): string | null {
  const escaped = key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return tag.match(new RegExp(`\\b${escaped}\\s*=\\s*["']([^"']*)["']`, 'i'))?.[1] ?? null;
}

function resolveArchivePath(parentFile: string, childPath: string): string {
  if (!childPath || childPath.startsWith('/') || /^[a-z]+:/i.test(childPath)) throw new ToolError('unsupported', 'EPUB references an external resource');
  const parts = parentFile.split('/').slice(0, -1);
  for (const part of childPath.split('/')) {
    if (!part || part === '.') continue;
    if (part === '..') {
      if (parts.length === 0) throw new ToolError('unsupported', 'EPUB references a path outside the book');
      parts.pop();
    } else {
      parts.push(decodeURIComponent(part));
    }
  }
  return parts.join('/');
}

export function epubToText(data: Uint8Array): string {
  const entries = readZipEntries(data);
  const files = new Map(entries.map((entry) => [entry.name, new TextDecoder().decode(entry.data)]));
  const container = files.get('META-INF/container.xml');
  const packagePath = container?.match(/<rootfile\b[^>]*full-path=["']([^"']+)["']/i)?.[1];
  if (!packagePath) throw new ToolError('decode_failed', 'Missing EPUB package document');
  const packageXml = files.get(packagePath);
  if (!packageXml) throw new ToolError('decode_failed', 'Missing EPUB package document');
  const manifest = new Map<string, string>();
  const itemPattern = /<item\b[^>]*\/?>/gi;
  for (const item of packageXml.match(itemPattern) ?? []) {
    const id = attribute(item, 'id');
    const href = attribute(item, 'href');
    const mediaType = attribute(item, 'media-type');
    if (id && href && mediaType === 'application/xhtml+xml') {
      manifest.set(id, resolveArchivePath(packagePath, href));
    }
  }
  const spine = packageXml.match(/<spine\b[^>]*>([\s\S]*?)<\/spine\s*>/i)?.[1] ?? '';
  const orderedPaths = Array.from(spine.matchAll(/<itemref\b[^>]*idref=["']([^"']+)["'][^>]*\/?>/gi))
    .map((match) => manifest.get(match[1]!))
    .filter((path): path is string => Boolean(path));
  if (orderedPaths.length === 0) throw new ToolError('decode_failed', 'EPUB has no readable chapters');
  const chapters = orderedPaths.map((path) => {
    const content = files.get(path);
    if (content === undefined) throw new ToolError('decode_failed', `Missing EPUB chapter: ${path}`);
    return htmlToPlain(content);
  });
  return chapters.filter(Boolean).join('\n\n');
}

export function textToEpub(text: string, title = 'Converted book', lang: Lang = 'en'): Uint8Array {
  const paragraphs = text.replace(/\r\n?/g, '\n').split('\n').map((line) => line.trim())
    .filter(Boolean).map((line) => `<p>${escapeXml(line)}</p>`).join('\n');
  if (!paragraphs) throw new ToolError('decode_failed', 'Text file is empty');
  const files = Object.create(null) as Zippable;
  files.mimetype = [strToU8(MIME), { level: 0 as const }];
  files['META-INF/container.xml'] = strToU8(
    '<?xml version="1.0" encoding="UTF-8"?>' +
    '<container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container">' +
    '<rootfiles><rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/></rootfiles></container>',
  );
  files['OEBPS/content.opf'] = strToU8(
    '<?xml version="1.0" encoding="UTF-8"?>' +
    '<package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="book-id">' +
    '<metadata xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:identifier id="book-id">toolz-local-book</dc:identifier>' +
    `<dc:title>${escapeXml(title)}</dc:title><dc:language>${lang}</dc:language></metadata>` +
    '<manifest><item id="chapter" href="chapter.xhtml" media-type="application/xhtml+xml"/></manifest>' +
    '<spine><itemref idref="chapter"/></spine></package>',
  );
  files['OEBPS/chapter.xhtml'] = strToU8(
    '<?xml version="1.0" encoding="UTF-8"?>' +
    '<html xmlns="http://www.w3.org/1999/xhtml"><head><title>' + escapeXml(title) +
    '</title></head><body>' + paragraphs + '</body></html>',
  );
  return zipSync(files, { level: 6 });
}

export const EPUB_MIME = MIME;
