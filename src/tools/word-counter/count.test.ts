import { describe, expect, it } from 'vitest';
import { countText } from './count';

describe('countText', () => {
  it('returns zeros for empty input', () => {
    expect(countText('')).toEqual({
      chars: 0,
      charsNoSpaces: 0,
      words: 0,
      sentences: 0,
      paragraphs: 0,
      lines: 0,
      readingMinutes: 0,
    });
  });

  it('counts words and characters', () => {
    const s = countText('Hello world!');
    expect(s.words).toBe(2);
    expect(s.chars).toBe(12);
    expect(s.charsNoSpaces).toBe(11);
  });

  it('handles Polish words', () => {
    expect(countText('Zażółć gęślą jaźń').words).toBe(3);
  });
});
