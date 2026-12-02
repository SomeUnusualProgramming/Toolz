import { describe, expect, it } from 'vitest';
import { TOOLS, getContent, getTool, listedTools, toolsInCategory } from './registry';
import { categoryById } from './categories';
import { LANGS } from './types';

describe('tool registry contract', () => {
  it('has at least one tool, with unique ids', () => {
    expect(TOOLS.length).toBeGreaterThan(0);
    expect(new Set(TOOLS.map((t) => t.id)).size).toBe(TOOLS.length);
  });

  for (const lang of LANGS) {
    it(`[${lang}] slugs are unique within a category and every tool has meta, keywords and content`, () => {
      const seen = new Set<string>();
      for (const tool of TOOLS) {
        const key = `${tool.category}/${tool.slug[lang]}`;
        expect(seen.has(key)).toBe(false);
        seen.add(key);
        expect(tool.meta[lang].name.length).toBeGreaterThan(0);
        expect(tool.keywords[lang].length).toBeGreaterThan(0);
        const c = getContent(tool.id, lang);
        expect(c.title.length).toBeLessThanOrEqual(65);
        expect(c.description.length).toBeGreaterThanOrEqual(50);
        expect(c.description.length).toBeLessThanOrEqual(165);
        expect(c.steps.length).toBeGreaterThanOrEqual(2);
        expect(c.faq.length).toBeGreaterThanOrEqual(2);
      }
    });
  }

  it('every tool has a known category, related tools that exist, and either input+load or ui', () => {
    for (const tool of TOOLS) {
      expect(() => categoryById(tool.category)).not.toThrow();
      for (const id of tool.related) expect(getTool(id)).toBeDefined();
      const isFileTool = Boolean(tool.input && tool.load);
      const isCustomTool = Boolean(tool.ui);
      expect(isFileTool !== isCustomTool).toBe(true);
    }
  });

  it('lists combined image and PDF tools instead of their standalone duplicates', () => {
    expect(toolsInCategory('image').map((tool) => tool.id)).toEqual(['image-cropper']);
    expect(toolsInCategory('pdf').map((tool) => tool.id)).toContain('pdf-tools');
    expect(toolsInCategory('pdf').some((tool) => ['pdf-merger', 'pdf-splitter'].includes(tool.id))).toBe(false);
    expect(listedTools().some((tool) => tool.id === 'document-data')).toBe(true);
    expect(listedTools().some((tool) => tool.id === 'file-converter')).toBe(true);
  });
});
