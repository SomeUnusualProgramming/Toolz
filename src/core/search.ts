import type { CategoryId } from './types';

export interface SearchItem {
  id: string;
  category: CategoryId;
  name: string;
  summary: string;
  keywords: string[];
  href: string;
  /** true = processing stays in the browser. */
  local: boolean;
}

/** Lowercase, strip diacritics ("marża" -> "marza") so Polish can be typed without special characters. */
export function normalize(text: string): string {
  return text.toLowerCase().replace(/ł/g, 'l').normalize('NFD').replace(/\p{M}/gu, '');
}

/** Every word of the query must match; name matches rank above keywords, keywords above summary. */
export function searchTools<T extends SearchItem>(items: T[], query: string): T[] {
  const tokens = normalize(query).split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return items;
  const scored: { item: T; index: number; score: number }[] = [];
  items.forEach((item, index) => {
    const name = normalize(item.name);
    const keywords = normalize(item.keywords.join(' '));
    const summary = normalize(item.summary);
    let score = 0;
    for (const token of tokens) {
      if (name.includes(token)) score += 4;
      else if (keywords.includes(token)) score += 2;
      else if (summary.includes(token)) score += 1;
      else return;
    }
    scored.push({ item, index, score });
  });
  return scored.sort((a, b) => b.score - a.score || a.index - b.index).map((s) => s.item);
}
