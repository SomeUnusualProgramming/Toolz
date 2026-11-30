import { describe, expect, it } from 'vitest';
import { createSlug } from './slug';

describe('slug generator', () => {
  it('transliterates accented and Polish characters and removes punctuation', () => {
    expect(createSlug('Zażółć gęślą jaźń — Crème brûlée!')).toBe('zazolc-gesla-jazn-creme-brulee');
  });

  it('supports underscores and removes separators at the edges', () => {
    expect(createSlug('  Hello, world!  ', '_')).toBe('hello_world');
  });

  it('returns an empty slug when there are no ASCII letters or numbers', () => {
    expect(createSlug('✨ — 東京')).toBe('');
  });

  it('creates one slug per non-empty input line', () => {
    expect(createSlug('Hello World\nSecond title\n')).toBe('hello-world\nsecond-title');
  });

  it('skips blank lines and preserves the selected separator', () => {
    expect(createSlug('\n  First Title  \n\nAnother_Title!\n', '_')).toBe('first_title\nanother_title');
  });
});
