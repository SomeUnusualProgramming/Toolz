import { useEffect, useMemo, useState } from 'preact/hooks';
import { searchTools, type SearchItem } from '../core/search';
import type { Lang } from '../core/types';
import { FAVORITES_STORAGE_KEY, readFavoriteIds } from '../core/favorites';
import { matchesCatalogFilters, readCatalogFilters, writeCatalogFilters } from '../core/catalog-filters';
import { homePath } from '../core/urls';
import { SITE_NAME } from '../i18n';
import { catalogIconFor } from './catalog-icons';

const SIDEBAR_STORAGE_KEY = 'toolz:sidebar-collapsed';

interface Props {
  items: SearchItem[];
  activeId?: string;
  lang: Lang;
  strings: {
    searchLabel: string;
    searchPlaceholder: string;
    clear: string;
    noResults: string;
    favoritesFilterLabel: string;
    noFavoritesResults: string;
    collapseSidebar: string;
    expandSidebar: string;
  };
}

export default function ToolCatalog({ items, activeId, lang, strings }: Props) {
  const [query, setQuery] = useState('');
  const [currentPath, setCurrentPath] = useState('');
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [favoriteIds, setFavoriteIds] = useState<Set<string>>(new Set());
  const [filtersLoadedFor, setFiltersLoadedFor] = useState<Lang | null>(null);
  const [narrowViewport, setNarrowViewport] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [desktopCollapsed, setDesktopCollapsed] = useState(false);

  useEffect(() => {
    try {
      setDesktopCollapsed(window.localStorage.getItem(SIDEBAR_STORAGE_KEY) === 'true');
    } catch {
      setDesktopCollapsed(false);
    }

    const media = window.matchMedia('(max-width: 64rem)');
    const updateViewport = () => {
      setNarrowViewport(media.matches);
      setMobileOpen(false);
    };
    updateViewport();
    media.addEventListener('change', updateViewport);
    return () => media.removeEventListener('change', updateViewport);
  }, []);

  const collapsed = narrowViewport ? !mobileOpen : desktopCollapsed;

  useEffect(() => {
    document.documentElement.dataset.sidebarCollapsed = collapsed ? 'true' : 'false';
  }, [collapsed]);

  const toggleCollapsed = () => {
    if (narrowViewport) {
      setMobileOpen((current) => !current);
      return;
    }

    setDesktopCollapsed((current) => {
      const next = !current;
      try {
        window.localStorage.setItem(SIDEBAR_STORAGE_KEY, next ? 'true' : 'false');
      } catch {
        /* ignore unavailable storage */
      }
      return next;
    });
  };

  useEffect(() => {
    if (!mobileOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [mobileOpen]);

  useEffect(() => {
    try {
      const filters = readCatalogFilters(window.sessionStorage, lang);
      setQuery(filters.query);
      setFavoritesOnly(filters.favoritesOnly);
    } catch {
      setQuery('');
      setFavoritesOnly(false);
    }
    setFiltersLoadedFor(lang);
  }, [lang]);

  useEffect(() => {
    if (filtersLoadedFor !== lang) return;
    try {
      writeCatalogFilters({ query, categories: [], favoritesOnly }, window.sessionStorage, lang);
    } catch {
      /* ignore unavailable storage */
    }
  }, [query, favoritesOnly, filtersLoadedFor, lang]);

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
      matchesCatalogFilters(item.id, item.category, new Set(), favoriteIds, favoritesOnly),
    );
    return searchTools(filtered, query);
  }, [items, query, favoritesOnly, favoriteIds]);

  return (
    <>
      {narrowViewport && mobileOpen && (
        <button
          type="button"
          class="sidebar-backdrop"
          aria-label={strings.collapseSidebar}
          onClick={() => setMobileOpen(false)}
        />
      )}
      <aside
        class="tool-catalog"
        data-collapsed={collapsed ? 'true' : 'false'}
        data-mobile-open={mobileOpen ? 'true' : 'false'}
        aria-label={strings.searchLabel}
      >
        <a class="sidebar-brand" href={homePath(lang)} aria-label={SITE_NAME}>
          <span class="brand-mark" aria-hidden="true"></span>
          <span class="sidebar-brand-name">{SITE_NAME}</span>
        </a>
        <div class="catalog-filter">
          <label class="sr-only" for="catalog-search">{strings.searchLabel}</label>
          <div class="catalog-search-row">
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
            <button
              type="button"
              class={`favorite-filter-button${favoritesOnly ? ' is-selected' : ''}`}
              aria-label={strings.favoritesFilterLabel}
              title={strings.favoritesFilterLabel}
              aria-pressed={favoritesOnly}
              onClick={() => setFavoritesOnly((current) => !current)}
            >
              <svg viewBox="0 0 24 24" width="24" height="24" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
            </button>
          </div>
        </div>
        <nav class="catalog-list" aria-label={strings.searchLabel}>
          {shown.length === 0 ? (
            <p class="catalog-empty" role="status">
              {favoritesOnly && favoriteIds.size === 0
                ? strings.noFavoritesResults
                : query
                  ? strings.noResults.replace('{q}', query)
                  : strings.noResults}
            </p>
          ) : (
            <ul>
              {shown.map((item) => {
                const Icon = catalogIconFor(item.id);
                return (
                  <li key={item.id}>
                    <a
                      class={`catalog-row${item.id === currentActiveId ? ' is-active' : ''}`}
                      href={item.href}
                      aria-label={`${item.name}: ${item.summary}`}
                      title={`${item.name} — ${item.summary}`}
                      aria-current={item.id === currentActiveId ? 'page' : undefined}
                    >
                      <span class="catalog-row-icon" aria-hidden="true">
                        <Icon size={24} strokeWidth={1.75} />
                      </span>
                      <span class="catalog-row-copy">
                        <span class="catalog-row-name">{item.name}</span>
                        <span class="catalog-row-summary">{item.summary}</span>
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          )}
        </nav>
        <button
          type="button"
          class="sidebar-collapse"
          onClick={toggleCollapsed}
          aria-label={collapsed ? strings.expandSidebar : strings.collapseSidebar}
          aria-expanded={!collapsed}
          title={collapsed ? strings.expandSidebar : strings.collapseSidebar}
        >
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            {collapsed ? <path d="m9 18 6-6-6-6" /> : <path d="m15 18-6-6 6-6" />}
          </svg>
        </button>
      </aside>
    </>
  );
}
