import { describe, expect, it } from 'vitest';
import { FAVORITES_STORAGE_KEY, matchesFavoriteFilter, parseFavoriteIds, readFavoriteIds, writeFavoriteIds } from './favorites';

describe('favorites persistence', () => {
  it('parses valid string ids and rejects malformed storage', () => {
    expect([...parseFavoriteIds('["word-counter","json-formatter"]')]).toEqual(['word-counter', 'json-formatter']);
    expect(parseFavoriteIds(null).size).toBe(0);
    expect(() => parseFavoriteIds('{bad')).toThrow();
    expect(() => parseFavoriteIds('["word-counter",3]')).toThrow();
  });

  it('reads and writes the scoped localStorage key', () => {
    const values = new Map<string, string>();
    const storage = {
      getItem: (key: string) => values.get(key) ?? null,
      setItem: (key: string, value: string) => values.set(key, value),
    };
    writeFavoriteIds(new Set(['word-counter', 'json-formatter']), storage);
    expect(values.get(FAVORITES_STORAGE_KEY)).toBe('["word-counter","json-formatter"]');
    expect([...readFavoriteIds(storage)]).toEqual(['word-counter', 'json-formatter']);
  });

  it('combines favorites-only filtering without changing the normal catalog', () => {
    const ids = new Set(['word-counter']);
    expect(matchesFavoriteFilter('word-counter', ids, true)).toBe(true);
    expect(matchesFavoriteFilter('json-formatter', ids, true)).toBe(false);
    expect(matchesFavoriteFilter('json-formatter', ids, false)).toBe(true);
  });
});
