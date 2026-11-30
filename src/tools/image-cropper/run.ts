import { ToolError, type OutputFile, type RunFn } from '../../core/types';
import { decode, encode, EXT, uniqueName } from '../../core/image-canvas';

function outputType(file: File, format: string): string {
  if (format !== 'same') return format;
  if (file.type === 'image/jpeg' || file.type === 'image/png' || file.type === 'image/webp') return file.type;
  return 'image/png';
}

export const run: RunFn = async (files, options, ctx) => {
  const xPercent = Number(options.x);
  const yPercent = Number(options.y);
  const widthPercent = Number(options.width);
  const heightPercent = Number(options.height);
  const format = String(options.format);
  const output: OutputFile[] = [];
  const used = new Set<string>();

  for (const [index, file] of files.entries()) {
    if (ctx.signal.aborted) throw new ToolError('aborted');
    ctx.progress(index, files.length);

    const bitmap = await decode(file);
    if (ctx.signal.aborted) {
      bitmap.close();
      throw new ToolError('aborted');
    }
    const cropWidth = Math.max(1, Math.round(bitmap.width * widthPercent / 100));
    const cropHeight = Math.max(1, Math.round(bitmap.height * heightPercent / 100));
    const sx = Math.min(bitmap.width - cropWidth, Math.round(bitmap.width * xPercent / 100));
    const sy = Math.min(bitmap.height - cropHeight, Math.round(bitmap.height * yPercent / 100));

    const canvas = document.createElement('canvas');
    canvas.width = cropWidth;
    canvas.height = cropHeight;
    const context = canvas.getContext('2d');
    if (!context) {
      bitmap.close();
      throw new ToolError('encode_failed');
    }

    const type = outputType(file, format);
    if (type === 'image/jpeg') {
      context.fillStyle = '#ffffff';
      context.fillRect(0, 0, cropWidth, cropHeight);
    }
    context.drawImage(bitmap, sx, sy, cropWidth, cropHeight, 0, 0, cropWidth, cropHeight);
    bitmap.close();

    const extension = EXT[type];
    if (!extension) throw new ToolError('encode_failed', file.name);
    const blob = await encode(canvas, type, 0.92, file.name);
    if (ctx.signal.aborted) throw new ToolError('aborted');
    const base = file.name.replace(/\.[^.]+$/, '');
    output.push({ name: uniqueName(`${base}-cropped`, extension, used), blob });
  }

  ctx.progress(files.length, files.length);
  return { files: output };
};
