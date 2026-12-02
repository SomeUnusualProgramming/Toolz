import { describe, expect, it } from 'vitest';
import { readZipEntries } from './archives';
import { epubToText, textToEpub } from './ebooks';

describe('local EPUB conversion', () => {
  it('creates a valid EPUB package and extracts its spine text', () => {
    const epub = textToEpub('First paragraph.\n\nSecond & final paragraph.', 'Short & useful');
    const entries = readZipEntries(epub);
    expect(entries[0]?.name).toBe('mimetype');
    expect(epubToText(epub)).toBe('First paragraph.\n\nSecond & final paragraph.');
    expect(new TextDecoder().decode(entries.find((entry) => entry.name === 'OEBPS/content.opf')?.data))
      .toContain('<dc:language>en</dc:language>');
    const polish = readZipEntries(textToEpub('Treść', 'Książka', 'pl'));
    expect(new TextDecoder().decode(polish.find((entry) => entry.name === 'OEBPS/content.opf')?.data))
      .toContain('<dc:language>pl</dc:language>');
  });

  it('rejects an empty text source instead of making an empty book', () => {
    expect(() => textToEpub('  ')).toThrow();
  });
});
