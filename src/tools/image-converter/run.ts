import { ToolError, type OutputFile, type RunFn } from '../../core/types';
import { EXT, decode, drawToCanvas, encode, uniqueName } from '../../core/image-canvas';

/** Converts every file with the browser's own canvas encoder. Nothing leaves the device. */
export const run: RunFn = async (files, options, ctx) => {
  const type = String(options.format);
  const quality = Number(options.quality) / 100;
  const extension = EXT[type];
  if (!extension) throw new ToolError('encode_failed');

  const output: OutputFile[] = [];
  const usedNames = new Set<string>();

  for (const [index, file] of files.entries()) {
    if (ctx.signal.aborted) throw new ToolError('aborted');
    ctx.progress(index, files.length);

    const bitmap = await decode(file);
    const canvas = drawToCanvas(bitmap, bitmap.width, bitmap.height, type === 'image/jpeg');
    bitmap.close();

    const blob = await encode(canvas, type, quality, file.name);
    const base = file.name.replace(/\.[^.]+$/, '');
    output.push({ name: uniqueName(base, extension, usedNames), blob });
  }

  ctx.progress(files.length, files.length);
  return { files: output };
};
