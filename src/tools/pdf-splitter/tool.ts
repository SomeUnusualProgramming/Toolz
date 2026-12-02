import { defineTool } from '../../core/types';

export default defineTool({
  id: 'pdf-splitter',
  category: 'pdf',
  added: '2026-11-30',
  engine: 'main',
  slug: { en: 'split-pdf', pl: 'dzielenie-pdf' },
  meta: {
    en: { name: 'Split PDF', summary: 'Extract selected pages from a PDF document.', action: 'Extract pages' },
    pl: { name: 'Dzielenie PDF', summary: 'Wyodrębnij wybrane strony z dokumentu PDF.', action: 'Wyodrębnij strony' },
  },
  keywords: {
    en: ['pdf', 'split', 'extract', 'pages', 'range', 'document'],
    pl: ['pdf', 'podziel', 'wyodrębnij', 'strony', 'zakres', 'dokument'],
  },
  listed: false,
  related: [],
  ui: () => import('./ui'),
});
