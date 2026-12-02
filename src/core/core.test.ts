import { describe, expect, it } from 'vitest';
import { format, formatSize } from './format';
import { matchesAccept, validateFiles } from './validation';
import { normalize, searchTools, type SearchItem } from './search';

const input = { accept: ['image/png', '.heic'], multiple: false, maxSizeMB: 1 };

describe('validateFiles', () => {
  it('accepts by MIME type and by extension', () => {
    expect(matchesAccept({ name: 'a.png', size: 1, type: 'image/png' }, input.accept)).toBe(true);
    expect(matchesAccept({ name: 'IMG_1.HEIC', size: 1, type: '' }, input.accept)).toBe(true);
    expect(matchesAccept({ name: 'a.exe', size: 1, type: 'application/x-msdownload' }, input.accept)).toBe(false);
    expect(matchesAccept({ name: 'a.bin', size: 1, type: 'application/octet-stream' }, ['*/*'])).toBe(true);
  });

  it('reports empty, wrong type, too big and extra files', () => {
    const files = [
      { name: 'empty.png', size: 0, type: 'image/png' },
      { name: 'x.txt', size: 5, type: 'text/plain' },
      { name: 'big.png', size: 2 * 1024 * 1024, type: 'image/png' },
      { name: 'first.png', size: 10, type: 'image/png' },
      { name: 'second.png', size: 10, type: 'image/png' },
    ];
    const { ok, issues } = validateFiles(files, input);
    expect(ok.map((f) => f.name)).toEqual(['first.png']);
    expect(issues.map((i) => i.reason)).toEqual(['empty', 'type', 'size', 'count']);
  });
});

describe('format helpers', () => {
  it('fills placeholders and keeps unknown ones', () => {
    expect(format('{a} of {b} {c}', { a: 1, b: 2 })).toBe('1 of 2 {c}');
  });
  it('formats sizes', () => {
    expect(formatSize(512)).toBe('512 B');
    expect(formatSize(1536)).toBe('1.5 KB');
    expect(formatSize(5 * 1024 * 1024)).toBe('5.0 MB');
  });
});

describe('searchTools', () => {
  const items: SearchItem[] = [
    { id: 'a', category: 'business', name: 'Marża i narzut', summary: 'Kalkulator dla sprzedawców', keywords: ['vat'], href: '/a', local: true },
    { id: 'b', category: 'image', name: 'Konwerter obrazów', summary: 'PNG, JPG, WebP', keywords: ['marża'], href: '/b', local: true },
  ];
  it('ignores diacritics and case', () => {
    expect(normalize('Marża ŁÓDŹ')).toBe('marza lodz');
    expect(searchTools(items, 'MARZA').map((i) => i.id)).toEqual(['a', 'b']);
  });
  it('requires every word and ranks name matches first', () => {
    expect(searchTools(items, 'obraz png').map((i) => i.id)).toEqual(['b']);
    expect(searchTools(items, 'xyz')).toHaveLength(0);
  });
  it('returns everything for an empty query', () => {
    expect(searchTools(items, '  ')).toHaveLength(2);
  });
});
