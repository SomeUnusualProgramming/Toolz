import { describe, expect, it } from 'vitest';
import { convertDocument } from './convert';
import { canConvert } from '../file-converter/formats';

describe('document data operations', () => {
  it('converts CSV into objects and JSON arrays back to CSV', async () => {
    const result = await convertDocument('name,count\nTea,2', 'csv-json', 'csv', 2, false, 'en');
    expect(await result.blob.text()).toContain('"name": "Tea"');
    const resultCsv = await convertDocument('[{"name":"Tea","count":2}]', 'json-csv', 'json', 2, false, 'en');
    expect(await resultCsv.blob.text()).toBe('name,count\r\nTea,2');
  });

  it('formats or minifies valid JSON and rejects invalid input', async () => {
    const pretty = await convertDocument('{"ok":true}', 'json-format', 'json', 2, false, 'en');
    const compact = await convertDocument('{"ok":true}', 'json-format', 'json', 2, true, 'en');
    expect(await pretty.blob.text()).toBe('{\n  "ok": true\n}');
    expect(await compact.blob.text()).toBe('{"ok":true}');
    await expect(convertDocument('{oops}', 'json-format', 'json', 2, false, 'en')).rejects.toThrow();
  });

  it('converts Markdown to EPUB and reports that HTML needs a browser parser', async () => {
    const markdown = await convertDocument('# Hello', 'to-epub', 'md', 2, false, 'en');
    expect(markdown.name).toBe('document.epub');
    await expect(convertDocument('<p>Hello</p>', 'to-epub', 'html', 2, false, 'en'))
      .rejects.toMatchObject({ code: 'unsupported' });
    expect(canConvert('html', 'epub')).toBe(true);
  });

  it('creates a PDF from CSV and JSON data', async () => {
    const csv = await convertDocument('name,count\nTea,2', 'to-pdf', 'csv', 2, false, 'en');
    const json = await convertDocument('[{"name":"Tea"}]', 'to-pdf', 'json', 2, false, 'en');
    expect(csv.blob.type).toBe('application/pdf');
    expect(json.blob.size).toBeGreaterThan(0);
  });
});
