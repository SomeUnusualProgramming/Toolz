import { useEffect, useMemo, useState } from 'preact/hooks';
import { searchTools, type SearchItem } from '../core/search';
import { CATEGORIES, categoryById } from '../core/categories';
import type { CategoryId, Lang } from '../core/types';
import type { ComponentChildren } from 'preact';
import ToolPreview from './ToolPreview';
import { FAVORITES_STORAGE_KEY, readFavoriteIds } from '../core/favorites';
import {
  matchesCatalogFilters,
  readCatalogFilters,
  writeCatalogFilters,
} from '../core/catalog-filters';

interface Props {
  items: SearchItem[];
  activeId?: string;
  lang: Lang;
  strings: {
    searchLabel: string;
    searchPlaceholder: string;
    clear: string;
    noResults: string;
    categoryFilterLabel: string;
    noCategoryResults: string;
    favoritesFilterLabel: string;
    noFavoritesResults: string;
  };
}

const categoryPaths: Record<CategoryId, () => ComponentChildren> = {
  pdf: () => <><path class="cat-primary" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path class="cat-detail" d="M14 3v5h5"/><path class="cat-detail" d="M9 12h1.5a1.5 1.5 0 0 1 0 3H9v2M13 12v5"/></>,
  image: () => <><rect class="cat-frame" x="3" y="5" width="18" height="14" rx="2"/><circle class="cat-sun" cx="8.5" cy="10" r="1.5"/><path class="cat-primary cat-landscape" d="M3 17l5-4 4 3 4-5 5 6"/><path class="cat-accent" d="M3 17h18"/></>,
  video: () => <><rect class="cat-primary" x="3" y="6" width="13" height="12" rx="2"/><path class="cat-accent" d="m16 10 5-3v10l-5-3z"/></>,
  audio: () => <><path class="cat-primary" d="M4 14v-4M8 18V6M16 19V5"/><path class="cat-accent" d="M12 16V8M20 14v-4"/></>,
  document: () => <><path class="cat-primary" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path class="cat-detail" d="M14 3v5h5"/><path class="cat-accent" d="M9 13h6M9 17h6"/></>,
  developer: () => <><path class="cat-primary" d="m8 9-3 3 3 3M16 9l3 3-3 3"/><path class="cat-accent" d="M13 6l-2 12"/></>,
  business: () => <><path class="cat-neutral" d="M4 19h16"/><path class="cat-primary" d="M6 16V9M10 16V5"/><path class="cat-accent" d="M14 16v-4M18 16v-7"/></>,
  text: () => <><path class="cat-primary" d="M4 7h16M4 12h10"/><path class="cat-accent" d="M4 17h14"/></>,
};

function CategoryIcon({ category, className = '' }: { category: CategoryId; className?: string }) {
  return (
    <svg class={`category-icon category-${category} ${className}`} viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      {categoryPaths[category]()}
    </svg>
  );
}

export default function ToolCatalog({ items, activeId, lang, strings }: Props) {
  const [query, setQuery] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<Set<CategoryId>>(new Set());
  const [currentPath, setCurrentPath] = useState('');
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [favoriteIds, setFavoriteIds] = useState<Set<string>>(new Set());
  const [filtersLoadedFor, setFiltersLoadedFor] = useState<Lang | null>(null);

  useEffect(() => {
    try {
      const filters = readCatalogFilters(window.sessionStorage, lang);
      setQuery(filters.query);
      setSelectedCategories(new Set(filters.categories));
      setFavoritesOnly(filters.favoritesOnly);
    } catch {
      setQuery('');
      setSelectedCategories(new Set());
      setFavoritesOnly(false);
    }
    setFiltersLoadedFor(lang);
  }, [lang]);

  useEffect(() => {
    if (filtersLoadedFor !== lang) return;
    try {
      writeCatalogFilters(
        { query, categories: [...selectedCategories], favoritesOnly },
        window.sessionStorage,
        lang,
      );
    } catch {
      /* ignore unavailable or quota-exceeded storage */
    }
  }, [query, selectedCategories, favoritesOnly, filtersLoadedFor, lang]);

  useEffect(() => {
    const sync = () => {
      try {
        setFavoriteIds(readFavoriteIds(window.localStorage));
      } catch {
        setFavoriteIds(new Set());
      }
    };
    sync();
    const onStorage = (event: StorageEvent) => {
      if (event.key === FAVORITES_STORAGE_KEY) sync();
    };
    const onFavoritesChange = () => sync();
    window.addEventListener('storage', onStorage);
    window.addEventListener('toolz:favorites-change', onFavoritesChange);
    return () => {
      window.removeEventListener('storage', onStorage);
      window.removeEventListener('toolz:favorites-change', onFavoritesChange);
    };
  }, []);

  useEffect(() => {
    const updatePath = () => setCurrentPath(window.location.pathname);
    updatePath();
    document.addEventListener('astro:page-load', updatePath);
    return () => document.removeEventListener('astro:page-load', updatePath);
  }, []);

  const currentActiveId = currentPath
    ? items.find((item) => item.href === currentPath)?.id
    : activeId;

  const shown = useMemo(() => {
    const filtered = items.filter((item) =>
      matchesCatalogFilters(item.id, item.category, selectedCategories, favoriteIds, favoritesOnly),
    );
    return searchTools(filtered, query);
  }, [items, query, selectedCategories, favoritesOnly, favoriteIds]);

  const toggleCategory = (id: CategoryId) => {
    setSelectedCategories((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const availableCategories = useMemo(
    () => CATEGORIES.filter((category) => items.some((item) => item.category === category.id)),
    [items],
  );

  return (
    <aside class="tool-catalog" aria-label={strings.searchLabel}>
      <div class="catalog-filter">
        <label class="sr-only" for="catalog-search">{strings.searchLabel}</label>
        <input
          id="catalog-search"
          type="search"
          autoComplete="off"
          placeholder={strings.searchPlaceholder}
          value={query}
          onInput={(event) => setQuery((event.currentTarget as HTMLInputElement).value)}
        />
        {query && (
          <button type="button" class="clear-filter" onClick={() => setQuery('')}>
            {strings.clear}
          </button>
        )}
        {availableCategories.length > 0 && (
          <div class="category-filter" role="group" aria-label={strings.categoryFilterLabel}>
            {availableCategories.map((category) => {
              const name = category.name[lang];
              const pressed = selectedCategories.has(category.id);
              return (
                <button
                  type="button"
                  class={`category-filter-button category-filter-${category.id}${pressed ? ' is-selected' : ''}`}
                  aria-label={name}
                  title={name}
                  aria-pressed={pressed}
                  onClick={() => toggleCategory(category.id)}
                >
                  <CategoryIcon category={category.id} />
                </button>
              );
            })}
            <button
              type="button"
              class={`category-filter-button favorite-filter-button${favoritesOnly ? ' is-selected' : ''}`}
              aria-label={strings.favoritesFilterLabel}
              title={strings.favoritesFilterLabel}
              aria-pressed={favoritesOnly}
              onClick={() => setFavoritesOnly((current) => !current)}
            >
              <svg viewBox="0 0 24 24" width="20" height="20" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
            </button>
          </div>
        )}
      </div>
      <nav class="catalog-list" aria-label={strings.searchLabel}>
        {shown.length === 0 ? (
          <p class="catalog-empty" role="status">
            {favoritesOnly && favoriteIds.size === 0
              ? strings.noFavoritesResults
              : query
                ? strings.noResults.replace('{q}', query)
                : strings.noCategoryResults}
          </p>
        ) : (
          <ul>
            {shown.map((item) => (
              <li key={item.id}>
                <a
                  class={`catalog-row${item.id === currentActiveId ? ' is-active' : ''}`}
                  href={item.href}
                  aria-label={`${item.name}: ${item.summary}`}
                  aria-current={item.id === currentActiveId ? 'page' : undefined}
                >
                  <ToolPreview id={item.id} category={item.category} compact />
                  <span class="catalog-row-copy">
                    <span class="catalog-row-name">{item.name}</span>
                    <span class="catalog-row-summary">{item.summary}</span>
                    <span class="catalog-row-category" title={categoryById(item.category).name[lang]}>
                      <CategoryIcon category={item.category} />
                      <span>{categoryById(item.category).name[lang]}</span>
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        )}
      </nav>
    </aside>
  );
}
