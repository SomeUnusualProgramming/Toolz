import { ToolError } from './types';

export const toBlob = (canvas: HTMLCanvasElement, type: string, quality?: number) =>
  new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, type, quality));

export async function decode(file: File): Promise<ImageBitmap> {
  try {
    return await createImageBitmap(file);
  } catch {
    throw new ToolError('decode_failed', file.name);
  }
}

export function drawToCanvas(
  bitmap: ImageBitmap,
  width: number,
  height: number,
  fillWhiteForJpeg: boolean,
): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d');
  if (!context) throw new ToolError('encode_failed');
  if (fillWhiteForJpeg) {
    context.fillStyle = '#ffffff';
    context.fillRect(0, 0, width, height);
  }
  context.drawImage(bitmap, 0, 0, width, height);
  return canvas;
}

export async function encode(
  canvas: HTMLCanvasElement,
  type: string,
  quality: number,
  fileName: string,
): Promise<Blob> {
  const blob = await toBlob(canvas, type, quality);
  if (!blob || blob.type !== type) throw new ToolError('encode_failed', fileName);
  return blob;
}

export function uniqueName(base: string, extension: string, used: Set<string>): string {
  let name = `${base}.${extension}`;
  for (let n = 2; used.has(name); n++) name = `${base}-${n}.${extension}`;
  used.add(name);
  return name;
}

export const EXT: Record<string, string> = {
  'image/webp': 'webp',
  'image/jpeg': 'jpg',
  'image/png': 'png',
};
