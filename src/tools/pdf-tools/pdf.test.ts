import { describe, expect, it } from 'vitest';
import { parsePageList, validatePageOrder } from './pdf';
import { ToolError } from '../../core/types';

describe('PDF page lists', () => {
  it('parses explicit pages and ranges as zero-based indexes', () => {
    expect(parsePageList('3, 1-2, 5', 5)).toEqual([2, 0, 1, 4]);
  });

  it('rejects invalid, duplicate, and out-of-range pages', () => {
    for (const value of ['', '0', '1,1', '2-1', '1-6', 'one']) {
      expect(() => parsePageList(value, 5)).toThrow(ToolError);
    }
  });

  it('requires a reorder to include each page exactly once', () => {
    expect(() => validatePageOrder([2, 0, 1], 3)).not.toThrow();
    expect(() => validatePageOrder([2, 0], 3)).toThrow(ToolError);
    expect(() => validatePageOrder([0, 0, 2], 3)).toThrow(ToolError);
  });
});
