import { detectDelimiter, objectsToCsv, parseCsv, rowsToObjects } from '../csv-to-json/parse';
import { convertFile, textToPdf } from '../file-converter/convert';
import type { Lang } from '../../core/types';

export type DocumentOperation = 'csv-json' | 'json-csv' | 'json-format' | 'to-pdf' | 'to-epub';
export type DataSource = 'csv' | 'json' | 'txt' | 'md' | 'html';

export async function convertDocument(
  input: string,
  operation: DocumentOperation,
  source: DataSource,
  indent: number,
  minify: boolean,
  lang: Lang,
): Promise<{ name: string; blob: Blob }> {
  if (operation === 'csv-json') {
    const rows = parseCsv(input, detectDelimiter(input));
    const json = JSON.stringify(rowsToObjects(rows), null, 2);
    return { name: 'converted.json', blob: new Blob([json], { type: 'application/json;charset=utf-8' }) };
  }
  if (operation === 'json-csv') {
    const csv = objectsToCsv(JSON.parse(input));
    return { name: 'converted.csv', blob: new Blob([csv], { type: 'text/csv;charset=utf-8' }) };
  }

  if (operation === 'json-format') {
    const value: unknown = JSON.parse(input);
    const formatted = JSON.stringify(value, null, minify ? undefined : indent);
    return { name: 'formatted.json', blob: new Blob([formatted], { type: 'application/json;charset=utf-8' }) };
  }

  if (operation === 'to-pdf') {
    const text = source === 'csv'
      ? parseCsv(input, detectDelimiter(input)).map((row) => row.join('  |  ')).join('\n')
      : JSON.stringify(JSON.parse(input), null, 2);
    return { name: 'data.pdf', blob: await textToPdf(text) };
  }

  const extension = source === 'md' ? 'md' : source === 'html' ? 'html' : 'txt';
  const file = new File([input], `document.${extension}`, { type: 'text/plain' });
  const converted = await convertFile(file, source, 'epub', undefined, lang);
  return { name: converted.name, blob: converted.blob };
}

export function jsonToCsv(input: string): string {
  return objectsToCsv(JSON.parse(input));
}
