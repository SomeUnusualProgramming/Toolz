import { CATEGORIES, type Category } from './categories';
import type { CategoryId, Lang, Localized, ToolContent, ToolDefinition } from './types';
import type { SearchItem } from './search';
import { toolPath } from './urls';

/**
 * Tools register themselves: every folder src/tools/<id>/ with a tool.ts is picked up here.
 * Adding a tool never requires editing this file. Server-side (build time) only:
 * the browser loads single tool.ts files lazily (see components/ToolRunner.tsx).
 */
const definitions = import.meta.glob<{ default: ToolDefinition }>('../tools/*/tool.ts', { eager: true });
const contents = import.meta.glob<{ default: Localized<ToolContent> }>('../tools/*/content.ts', { eager: true });

const folderOf = (path: string) => path.split('/').at(-2) as string;

export const TOOLS: ToolDefinition[] = Object.values(definitions)
  .map((m) => m.default)
  .sort((a, b) => b.added.localeCompare(a.added) || a.id.localeCompare(b.id));

export const getTool = (id: string): ToolDefinition | undefined => TOOLS.find((t) => t.id === id);

export function getContent(id: string, lang: Lang): ToolContent {
  const entry = Object.entries(contents).find(([path]) => folderOf(path) === id);
  if (!entry) throw new Error(`Missing content.ts for tool "${id}"`);
  return entry[1].default[lang];
}

export const listedTools = () => TOOLS.filter((tool) => tool.listed !== false);

export const toolsInCategory = (id: CategoryId) =>
  TOOLS.filter((tool) => tool.category === id && tool.listed !== false);

export const categoriesWithTools = (): Category[] => CATEGORIES.filter((c) => toolsInCategory(c.id).length > 0);

export function toSearchItem(lang: Lang, tool: ToolDefinition): SearchItem {
  return {
    id: tool.id,
    category: tool.category,
    name: tool.meta[lang].name,
    summary: tool.meta[lang].summary,
    keywords: tool.keywords[lang],
    href: toolPath(lang, tool),
    local: tool.engine !== 'server',
  };
}
