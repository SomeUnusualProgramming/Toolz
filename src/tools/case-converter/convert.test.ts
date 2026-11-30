import { describe, expect, it } from 'vitest';
import { convert } from './convert';

describe('case converter', () => {
  it('alternates letter case without changing punctuation or spaces', () => {
    expect(convert('tekst test!', 'alternating')).toBe('tEkSt TeSt!');
  });

  it('inverts case and preserves uncased characters', () => {
    expect(convert('AbC żÓł 123!', 'inverse')).toBe('aBc ŻóŁ 123!');
  });

  it('capitalizes each sentence including after punctuation', () => {
    expect(convert('ala ma. ola ma!', 'sentence')).toBe('Ala ma. Ola ma!');
  });
});
