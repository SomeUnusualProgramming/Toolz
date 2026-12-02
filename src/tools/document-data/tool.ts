import { defineTool } from '../../core/types';

export default defineTool({
  id: 'document-data',
  category: 'document',
  added: '2026-12-02',
  engine: 'main',
  slug: { en: 'document-and-data-tools', pl: 'narzedzia-dokumentow-i-danych' },
  meta: {
    en: { name: 'Document & data tools', summary: 'Convert CSV and JSON, format JSON, and export data or text to PDF and EPUB.', action: 'Convert' },
    pl: { name: 'Dokumenty i dane', summary: 'Konwertuj CSV i JSON, formatuj JSON oraz zapisuj dane i tekst jako PDF lub EPUB.', action: 'Konwertuj' },
  },
  keywords: {
    en: ['csv', 'json', 'format', 'pdf', 'epub', 'markdown', 'html', 'document'],
    pl: ['csv', 'json', 'formatowanie', 'pdf', 'epub', 'markdown', 'html', 'dokumenty', 'dane'],
  },
  related: [],
  ui: () => import('./ui'),
});
