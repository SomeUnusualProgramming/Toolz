import { defineTool } from '../../core/types';

export default defineTool({
  id: 'slug-generator',
  category: 'text',
  added: '2026-11-30',
  engine: 'main',
  slug: { en: 'slug-generator', pl: 'generator-slugow' },
  meta: {
    en: { name: 'Slug generator', summary: 'Turn titles into clean, URL-friendly slugs.', action: 'Generate' },
    pl: { name: 'Generator slugów', summary: 'Zamień tytuły na czytelne adresy URL.', action: 'Generuj' },
  },
  keywords: {
    en: ['slug', 'url', 'seo', 'permalink', 'title', 'text'],
    pl: ['slug', 'url', 'seo', 'link', 'tytuł', 'tekst', 'adres'],
  },
  related: ['case-converter', 'word-counter'],
  ui: () => import('./ui'),
});
