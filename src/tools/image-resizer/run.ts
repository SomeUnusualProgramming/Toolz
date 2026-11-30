import { ToolError, type OutputFile, type RunFn } from '../../core/types';
import { EXT, decode, drawToCanvas, encode, uniqueName } from '../../core/image-canvas';

function outputType(file: File, format: string): string {
  if (format !== 'same') return format;
  if (file.type === 'image/jpeg' || file.type === 'image/png' || file.type === 'image/webp') return file.type;
  return 'image/png';
}

export const run: RunFn = async (files, options, ctx) => {
  const mode = String(options.mode);
  const percent = Number(options.percent);
  const maxWidth = Number(options.maxWidth);
  const format = String(options.format);

  const output: OutputFile[] = [];
  const used = new Set<string>();

  for (const [index, file] of files.entries()) {
    if (ctx.signal.aborted) throw new ToolError('aborted');
    ctx.progress(index, files.length);

    const bitmap = await decode(file);
    let width = bitmap.width;
    let height = bitmap.height;

    if (mode === 'percent') {
      const scale = Math.max(1, percent) / 100;
      width = Math.max(1, Math.round(bitmap.width * scale));
      height = Math.max(1, Math.round(bitmap.height * scale));
    } else if (bitmap.width > maxWidth) {
      const scale = maxWidth / bitmap.width;
      width = Math.max(1, Math.round(maxWidth));
      height = Math.max(1, Math.round(bitmap.height * scale));
    }

    const type = outputType(file, format);
    const extension = EXT[type];
    if (!extension) throw new ToolError('encode_failed', file.name);

    const canvas = drawToCanvas(bitmap, width, height, type === 'image/jpeg');
    bitmap.close();
    const blob = await encode(canvas, type, 0.92, file.name);
    const base = file.name.replace(/\.[^.]+$/, '');
    output.push({ name: uniqueName(`${base}-${width}x${height}`, extension, used), blob });
  }

  ctx.progress(files.length, files.length);
  return { files: output };
};
