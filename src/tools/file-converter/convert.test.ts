import { describe, expect, it } from 'vitest';
import { strToU8, unzipSync, zipSync } from 'fflate';
import { PDFDocument } from 'pdf-lib';
import { convertFile } from './convert';

function file(name: string, text: string, type = 'text/plain'): File {
  return new File([text], name, { type });
}

describe('local file conversion', () => {
  it('converts quoted CSV data to JSON and back to a delimited file', async () => {
    const json = await convertFile(file('people.csv', 'name,note\r\nAda,"likes, tea"'), 'csv', 'json');
    expect(json.name).toBe('people.json');
    expect(JSON.parse(await json.blob.text())).toEqual([{ name: 'Ada', note: 'likes, tea' }]);

    const tsv = await convertFile(file('people.json', '[{"name":"Ada","note":"likes\\ttea"}]', 'application/json'), 'json', 'tsv');
    expect(await tsv.blob.text()).toBe('name\tnote\r\nAda\t"likes\ttea"');
  });

  it('creates escaped HTML from plain text and a readable PDF from text', async () => {
    const html = await convertFile(file('notes.txt', '<script>alert(1)</script>'), 'txt', 'html');
    expect(await html.blob.text()).toContain('&lt;script&gt;');

    const markdown = await convertFile(file('readme.md', '# Safe **format**\n\n[tool](javascript:alert(1))'), 'md', 'html');
    const htmlText = await markdown.blob.text();
    expect(htmlText).toContain('<h1>Safe <strong>format</strong></h1>');
    expect(htmlText).not.toContain('href="javascript:');

    const pdf = await convertFile(file('notes.txt', 'Local conversion'), 'txt', 'pdf');
    const document = await PDFDocument.load(await pdf.blob.arrayBuffer());
    expect(document.getPageCount()).toBe(1);
    expect(pdf.name).toBe('notes.pdf');
  });

  it('reports malformed source data and unimplemented pairs instead of relabeling', async () => {
    await expect(convertFile(file('broken.json', '{'), 'json', 'csv'))
      .rejects.toMatchObject({ code: 'decode_failed' });
    await expect(convertFile(file('polish.txt', 'Zażółć gęślą jaźń'), 'txt', 'pdf'))
      .rejects.toMatchObject({ code: 'encode_failed' });
    await expect(convertFile(file('photo.png', 'not an image'), 'png', 'gif'))
      .rejects.toMatchObject({ code: 'unsupported' });
  });

  it('reports unsupported browser decoding rather than returning a fake image', async () => {
    await expect(convertFile(file('photo.png', 'not an image'), 'png', 'webp'))
      .rejects.toMatchObject({ code: 'decode_failed' });
  });

  it('fails safely for HTML extraction where no browser parser exists', async () => {
    if (typeof DOMParser !== 'undefined') return;
    await expect(convertFile(file('page.html', '<p>text</p>', 'text/html'), 'html', 'txt'))
      .rejects.toMatchObject({ code: 'unsupported' });
  });

  it('routes archive, CAD and eBook formats through real local converters', async () => {
    const archive = zipSync({ 'folder/note.txt': strToU8('archive round trip') });
    const tar = await convertFile(new File([archive.buffer.slice(archive.byteOffset, archive.byteOffset + archive.byteLength) as ArrayBuffer], 'bundle.zip'), 'zip', 'tar');
    const zipped = await convertFile(new File([tar.blob], tar.name), 'tar', 'zip');
    const restored = unzipSync(new Uint8Array(await zipped.blob.arrayBuffer()));
    expect(new TextDecoder().decode(restored['folder/note.txt'])).toBe('archive round trip');

    const svg = await convertFile(file('drawing.dxf', '0\nSECTION\n2\nENTITIES\n0\nLINE\n10\n0\n20\n0\n11\n8\n21\n3\n0\nENDSEC\n0\nEOF'), 'dxf', 'svg');
    expect(await svg.blob.text()).toContain('<line ');
    const dxf = await convertFile(new File([svg.blob], svg.name), 'svg', 'dxf');
    expect(await dxf.blob.text()).toContain('LINE');

    const epub = await convertFile(file('chapter.txt', 'Chapter one\nText.'), 'txt', 'epub', undefined, 'pl');
    const chapter = await convertFile(new File([epub.blob], epub.name), 'epub', 'txt');
    expect(await chapter.blob.text()).toBe('Chapter one\n\nText.');
  });
});
