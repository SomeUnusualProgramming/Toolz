export const FAVORITES_STORAGE_KEY = 'toolz:favorites';

export function parseFavoriteIds(value: string | null): Set<string> {
  if (!value) return new Set();
  const parsed: unknown = JSON.parse(value);
  if (!Array.isArray(parsed) || !parsed.every((id): id is string => typeof id === 'string')) {
    throw new Error('Stored favorites must be an array of tool IDs.');
  }
  return new Set(parsed);
}

export function readFavoriteIds(storage?: Pick<Storage, 'getItem'>): Set<string> {
  if (!storage) return new Set();
  return parseFavoriteIds(storage.getItem(FAVORITES_STORAGE_KEY));
}

export function writeFavoriteIds(ids: Set<string>, storage?: Pick<Storage, 'setItem'>): void {
  if (!storage) return;
  storage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify([...ids]));
}

export function matchesFavoriteFilter(
  toolId: string,
  favoriteIds: ReadonlySet<string>,
  favoritesOnly: boolean,
): boolean {
  return !favoritesOnly || favoriteIds.has(toolId);
}
