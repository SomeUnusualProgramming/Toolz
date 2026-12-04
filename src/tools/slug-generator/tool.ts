import { defineTool } from '../../core/types';

export default defineTool({
  id: 'slug-generator',
  category: 'text',
  added: '2026-11-30',
  engine: 'main',
  slug: { en: 'slug-generator', pl: 'generator-slugow', es: 'generador-slugs', fr: 'generateur-slugs' },
  meta: {
    en: { name: 'Slug generator', summary: 'Turn titles into clean, URL-friendly slugs.', action: 'Generate' },
    pl: { name: 'Generator slugów', summary: 'Zamień tytuły na czytelne adresy URL.', action: 'Generuj' },
    es: { name: 'Generador de slugs', summary: 'Convierte títulos en direcciones URL claras y legibles.', action: 'Generar' },
    fr: { name: 'Générateur de slugs', summary: 'Transformez des titres en URL lisibles et claires.', action: 'Générer' },
  },
  keywords: {
    en: ['slug', 'url', 'seo', 'permalink', 'title', 'text'],
    pl: ['slug', 'url', 'seo', 'link', 'tytuł', 'tekst', 'adres'],
    es: ['slug', 'url', 'seo', 'enlace permanente', 'título', 'texto'],
    fr: ['slug', 'url', 'seo', 'permalien', 'titre', 'texte'],
  },
  related: ['case-converter', 'word-counter'],
  ui: () => import('./ui'),
});
