import { describe, expect, it } from 'vitest';
import {
  detectDelimiter,
  objectsToCsv,
  parseCsv,
  parseMarkdownTable,
  rowsToObjects,
} from './parse';

describe('parseCsv', () => {
  it('parses simple rows', () => {
    expect(parseCsv('a,b\n1,2', ',')).toEqual([
      ['a', 'b'],
      ['1', '2'],
    ]);
  });

  it('handles quotes and commas', () => {
    expect(parseCsv('name,note\n"Ada","hello, world"', ',')).toEqual([
      ['name', 'note'],
      ['Ada', 'hello, world'],
    ]);
  });

  it('detects semicolon', () => {
    expect(detectDelimiter('a;b;c\n1;2;3')).toBe(';');
  });

  it('maps header rows to objects', () => {
    expect(rowsToObjects([
      ['id', 'name'],
      ['1', 'Ada'],
    ])).toEqual([{ id: '1', name: 'Ada' }]);
  });

  it('handles line breaks inside quoted fields and a BOM', () => {
    expect(parseCsv('\uFEFFname,note\r\nAda,"line one\nline two"', ',')).toEqual([
      ['name', 'note'],
      ['Ada', 'line one\nline two'],
    ]);
  });

  it('converts typed values, nulls and skipped empty fields', () => {
    expect(rowsToObjects(
      [['id', 'active', 'empty'], ['12', 'true', '']],
      { parseNumbers: true, parseJson: true, skipEmptyFields: true, nullAsNull: true, transpose: false },
    )).toEqual([{ id: 12, active: true }]);
  });

  it('creates unique headers and supports transposing', () => {
    expect(rowsToObjects(
      [['name', 'name'], ['first', 'last']],
      { parseNumbers: false, parseJson: false, skipEmptyFields: false, nullAsNull: false, transpose: false },
    )).toEqual([{ name: 'first', name_2: 'last' }]);
    expect(rowsToObjects(
      [['name', 'Ada'], ['age', '37']],
      { parseNumbers: false, parseJson: false, skipEmptyFields: false, nullAsNull: false, transpose: true },
    )).toEqual([{ name: 'Ada', age: '37' }]);
  });

  it('parses Markdown tables and serializes JSON records with escaped delimiters', () => {
    expect(parseMarkdownTable('| name | note |\n| --- | --- |\n| Ada | a\\|b |')).toEqual([
      ['name', 'note'],
      ['Ada', 'a|b'],
    ]);
    expect(objectsToCsv([{ name: 'Ada', note: 'a;b' }], ';')).toBe('name;note\r\nAda;"a;b"');
  });
});
