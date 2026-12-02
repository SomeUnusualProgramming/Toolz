import { PDFDocument } from 'pdf-lib';
import { ToolError } from '../../core/types';

export function parsePageList(value: string, pageCount: number): number[] {
  const pages: number[] = [];
  for (const token of value.split(',')) {
    const part = token.trim();
    const range = part.match(/^(\d+)\s*-\s*(\d+)$/);
    if (range) {
      const start = Number(range[1]);
      const end = Number(range[2]);
      if (start < 1 || end < start || end > pageCount) throw new ToolError('unsupported', 'Invalid page range');
      for (let page = start; page <= end; page += 1) pages.push(page - 1);
    } else {
      if (!/^\d+$/.test(part)) throw new ToolError('unsupported', 'Invalid page list');
      const page = Number(part);
      if (page < 1 || page > pageCount) throw new ToolError('unsupported', 'Invalid page number');
      pages.push(page - 1);
    }
  }
  if (pages.length === 0 || new Set(pages).size !== pages.length) {
    throw new ToolError('unsupported', 'Page list must be non-empty and contain no duplicates');
  }
  return pages;
}

export function validatePageOrder(pages: number[], pageCount: number): void {
  if (pages.length !== pageCount || new Set(pages).size !== pageCount
    || pages.some((page) => page < 0 || page >= pageCount)) {
    throw new ToolError('unsupported', 'Reordering must include every page exactly once');
  }
}

export async function makePdf(files: File[], mode: 'merge' | 'images'): Promise<Blob> {
  const output = await PDFDocument.create();
  for (const file of files) {
    if (mode === 'merge') {
      try {
        const source = await PDFDocument.load(await file.arrayBuffer());
        const pages = await output.copyPages(source, source.getPageIndices());
        pages.forEach((page) => output.addPage(page));
      } catch {
        throw new ToolError('decode_failed', file.name);
      }
      continue;
    }

    let bitmap: ImageBitmap;
    try {
      bitmap = await createImageBitmap(file);
    } catch {
      throw new ToolError('decode_failed', file.name);
    }
    try {
      const canvas = document.createElement('canvas');
      canvas.width = bitmap.width;
      canvas.height = bitmap.height;
      const context = canvas.getContext('2d');
      if (!context) throw new ToolError('encode_failed', file.name);
      context.drawImage(bitmap, 0, 0);
      const png = await new Promise<Blob>((resolve, reject) => {
        canvas.toBlob((blob) => blob ? resolve(blob) : reject(new ToolError('encode_failed', file.name)), 'image/png');
      });
      const image = await output.embedPng(await png.arrayBuffer());
      const page = output.addPage([image.width, image.height]);
      page.drawImage(image, { x: 0, y: 0, width: image.width, height: image.height });
    } finally {
      bitmap.close();
    }
  }
  if (output.getPageCount() === 0) throw new ToolError('unsupported', 'No pages to export');
  const bytes = await output.save();
  return new Blob([new Uint8Array(bytes)], { type: 'application/pdf' });
}

export async function applyPageList(file: File, pageIndexes: number[]): Promise<Blob> {
  const source = await PDFDocument.load(await file.arrayBuffer());
  const output = await PDFDocument.create();
  const pages = await output.copyPages(source, pageIndexes);
  pages.forEach((page) => output.addPage(page));
  const bytes = await output.save();
  return new Blob([new Uint8Array(bytes)], { type: 'application/pdf' });
}
