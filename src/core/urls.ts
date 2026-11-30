import type { Lang, ToolDefinition } from './types';
import { categoryById, type Category } from './categories';

export const homePath = (lang: Lang) => `/${lang}/`;
export const categoryPath = (lang: Lang, category: Category) => `/${lang}/${category.slug[lang]}/`;
export const toolPath = (lang: Lang, tool: ToolDefinition) =>
  `/${lang}/${categoryById(tool.category).slug[lang]}/${tool.slug[lang]}/`;
