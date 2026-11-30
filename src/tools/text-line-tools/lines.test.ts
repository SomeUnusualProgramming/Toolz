import { describe, expect, it } from 'vitest';
import { processLines, type LineOptions } from './lines';

const noOptions: LineOptions = { trim: false, removeEmpty: false, unique: false, sort: false, reverse: false };

describe('text line tools', () => {
  it('trims lines before removing blanks and duplicates', () => {
    expect(processLines(' apple \n\napple\n pear ', {
      ...noOptions,
      trim: true,
      removeEmpty: true,
      unique: true,
    }, 'en')).toBe('apple\npear');
  });

  it('sorts numerically and can reverse the sorted order', () => {
    expect(processLines('item 10\nitem 2\nitem 1', {
      ...noOptions,
      sort: true,
      reverse: true,
    }, 'en')).toBe('item 10\nitem 2\nitem 1');
  });

  it('normalizes Windows and old Mac line endings', () => {
    expect(processLines('one\r\ntwo\rthree', noOptions, 'en')).toBe('one\ntwo\nthree');
  });
});
