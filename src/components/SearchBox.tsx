import { useState } from 'preact/hooks';
import { searchTools, type SearchItem } from '../core/search';
import { format } from '../core/format';
import ToolPreview from './ToolPreview';

interface Group {
  id: string;
  name: string;
  href: string;
  items: SearchItem[];
}

interface SearchStrings {
  searchLabel: string;
  searchPlaceholder: string;
  resultCount: string;
  noResults: string;
}

export default function SearchBox({ groups, strings }: { groups: Group[]; strings: SearchStrings }) {
  const [query, setQuery] = useState('');
  const q = query.trim();
  const shown = groups.map((g) => ({ ...g, items: searchTools(g.items, query) })).filter((g) => g.items.length > 0);
  const total = shown.reduce((n, g) => n + g.items.length, 0);

  return (
    <div>
      <div class="search" role="search">
        <label class="sr-only" for="tool-search">{strings.searchLabel}</label>
        <input
          id="tool-search"
          type="search"
          autoComplete="off"
          placeholder={strings.searchPlaceholder}
          value={query}
          onInput={(e) => setQuery((e.currentTarget as HTMLInputElement).value)}
        />
      </div>
      {q && (
        <>
          <p class="sr-only" aria-live="polite">{format(strings.resultCount, { n: total })}</p>
          {total === 0 ? (
            <p class="muted" style={{ marginTop: '1rem' }}>{format(strings.noResults, { q })}</p>
          ) : (
            <div id="search-results" class="search-results">
              {shown.map((g) => (
                <section class="group" key={g.id}>
                  <h2><a href={g.href}>{g.name}</a></h2>
                  <ul class="tile-grid tile-tools">
                    {g.items.map((item) => (
                      <li key={item.id}>
                        <a class="tile tile-tool" href={item.href} title={item.summary}>
                          <ToolPreview id={item.id} category={item.category} />
                          <span class="tile-label">{item.name}</span>
                          <span class="tile-meta">{item.summary}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
