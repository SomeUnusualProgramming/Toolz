import { describe, expect, it } from 'vitest';
import type { CatalogFilters } from './catalog-filters';
import {
  catalogFiltersStorageKey,
  matchesCatalogFilters,
  parseCatalogFilters,
  readCatalogFilters,
  writeCatalogFilters,
} from './catalog-filters';

describe('catalog filters', () => {
  it('restores search and all active filters from session storage', () => {
    const values = new Map<string, string>();
    const storage = {
      getItem: (key: string) => values.get(key) ?? null,
      setItem: (key: string, value: string) => values.set(key, value),
    };
    const filters: CatalogFilters = { query: 'image', categories: ['image'], favoritesOnly: true };

    writeCatalogFilters(filters, storage, 'pl');

    expect(values.has(catalogFiltersStorageKey('en'))).toBe(false);
    expect(readCatalogFilters(storage, 'pl')).toEqual(filters);
  });

  it('defaults when there are no saved filters and rejects invalid stored values', () => {
    expect(parseCatalogFilters(null)).toEqual({ query: '', categories: [], favoritesOnly: false });
    expect(() => parseCatalogFilters('{"query":"","categories":["unknown"],"favoritesOnly":false}')).toThrow();
  });

  it('unions the selected categories with favorites', () => {
    const categories = new Set(['image'] as const);
    const favorites = new Set(['image-compressor', 'word-counter']);

    expect(matchesCatalogFilters('image-compressor', 'image', categories, favorites, true)).toBe(true);
    expect(matchesCatalogFilters('image-resizer', 'image', categories, favorites, true)).toBe(true);
    expect(matchesCatalogFilters('word-counter', 'text', categories, favorites, true)).toBe(true);
    expect(matchesCatalogFilters('json-formatter', 'developer', categories, favorites, true)).toBe(false);
    expect(matchesCatalogFilters('word-counter', 'text', new Set(), favorites, true)).toBe(true);
    expect(matchesCatalogFilters('json-formatter', 'developer', categories, favorites, false)).toBe(false);
  });
});
