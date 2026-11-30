import { CATEGORIES } from './categories';
import type { CategoryId, Lang } from './types';

export interface CatalogFilters {
  query: string;
  categories: CategoryId[];
  favoritesOnly: boolean;
}

export const catalogFiltersStorageKey = (lang: Lang) => `toolz:catalog-filters:${lang}`;

const isCategoryId = (value: unknown): value is CategoryId =>
  typeof value === 'string' && CATEGORIES.some((category) => category.id === value);

export function parseCatalogFilters(value: string | null): CatalogFilters {
  if (!value) return { query: '', categories: [], favoritesOnly: false };

  const parsed: unknown = JSON.parse(value);
  if (
    typeof parsed !== 'object' ||
    parsed === null ||
    !('query' in parsed) ||
    typeof parsed.query !== 'string' ||
    !('categories' in parsed) ||
    !Array.isArray(parsed.categories) ||
    !parsed.categories.every(isCategoryId) ||
    !('favoritesOnly' in parsed) ||
    typeof parsed.favoritesOnly !== 'boolean'
  ) {
    throw new Error('Stored catalog filters are invalid.');
  }

  return {
    query: parsed.query,
    categories: parsed.categories,
    favoritesOnly: parsed.favoritesOnly,
  };
}

export function readCatalogFilters(storage: Pick<Storage, 'getItem'>, lang: Lang): CatalogFilters {
  return parseCatalogFilters(storage.getItem(catalogFiltersStorageKey(lang)));
}

export function writeCatalogFilters(
  filters: CatalogFilters,
  storage: Pick<Storage, 'setItem'>,
  lang: Lang,
): void {
  storage.setItem(catalogFiltersStorageKey(lang), JSON.stringify(filters));
}

export function matchesCatalogFilters(
  toolId: string,
  category: CategoryId,
  selectedCategories: ReadonlySet<CategoryId>,
  favoriteIds: ReadonlySet<string>,
  favoritesOnly: boolean,
): boolean {
  if (selectedCategories.size === 0 && !favoritesOnly) return true;

  return (
    (selectedCategories.size > 0 && selectedCategories.has(category)) ||
    (favoritesOnly && favoriteIds.has(toolId))
  );
}
