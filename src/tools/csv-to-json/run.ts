import { ToolError, type RunFn } from '../../core/types';
import { detectDelimiter, parseCsv, rowsToObjects } from './parse';

export const run: RunFn = async (files, options, ctx) => {
  const file = files[0];
  if (!file) throw new ToolError('decode_failed');
  if (ctx.signal.aborted) throw new ToolError('aborted');
  ctx.progress(0, 1);

  let text: string;
  try {
    text = await file.text();
  } catch {
    throw new ToolError('decode_failed', file.name);
  }

  const delimOpt = String(options.delimiter);
  const delimiter = delimOpt === 'auto' ? detectDelimiter(text) : delimOpt === 'tab' ? '\t' : delimOpt;
  const rows = parseCsv(text, delimiter);
  if (rows.length === 0) throw new ToolError('decode_failed', file.name);

  const data = rowsToObjects(rows);
  const pretty = String(options.pretty) === 'pretty';
  const json = pretty ? JSON.stringify(data, null, 2) : JSON.stringify(data);
  const base = file.name.replace(/\.[^.]+$/, '');
  ctx.progress(1, 1);
  return { files: [{ name: `${base}.json`, blob: new Blob([json], { type: 'application/json' }) }] };
};
