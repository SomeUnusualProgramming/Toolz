import { PDFDocument } from 'pdf-lib';
import { ToolError, type RunFn } from '../../core/types';

export const run: RunFn = async (files, _options, ctx) => {
  const output = await PDFDocument.create();

  for (const [index, file] of files.entries()) {
    if (ctx.signal.aborted) throw new ToolError('aborted');
    ctx.progress(index, files.length);
    try {
      const source = await PDFDocument.load(await file.arrayBuffer());
      if (ctx.signal.aborted) throw new ToolError('aborted');
      const pages = await output.copyPages(source, source.getPageIndices());
      pages.forEach((page) => output.addPage(page));
    } catch (error) {
      if (error instanceof ToolError) throw error;
      throw new ToolError('decode_failed', file.name);
    }
  }

  if (ctx.signal.aborted) throw new ToolError('aborted');
  ctx.progress(files.length, files.length);
  const bytes = await output.save();
  return {
    files: [{
      name: 'merged.pdf',
      blob: new Blob([new Uint8Array(bytes)], { type: 'application/pdf' }),
    }],
  };
};
