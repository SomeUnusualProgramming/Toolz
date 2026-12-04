import { defineTool } from '../../core/types';

export default defineTool({
  id: 'pdf-splitter',
  category: 'pdf',
  added: '2026-11-30',
  engine: 'main',
  slug: { en: 'split-pdf', pl: 'dzielenie-pdf', es: 'dividir-pdf', fr: 'fractionner-pdf' },
  meta: {
    en: { name: 'Split PDF', summary: 'Extract selected pages from a PDF document.', action: 'Extract pages' },
    pl: { name: 'Dzielenie PDF', summary: 'Wyodrębnij wybrane strony z dokumentu PDF.', action: 'Wyodrębnij strony' },
    es: { name: 'Dividir PDF', summary: 'Extrae las páginas seleccionadas de un documento PDF.', action: 'Extraer páginas' },
    fr: { name: 'Fractionner un PDF', summary: 'Extrayez les pages choisies d’un document PDF.', action: 'Extraire les pages' },
  },
  keywords: {
    en: ['pdf', 'split', 'extract', 'pages', 'range', 'document'],
    pl: ['pdf', 'podziel', 'wyodrębnij', 'strony', 'zakres', 'dokument'],
    es: ['pdf', 'dividir', 'extraer', 'páginas', 'rango', 'documento'],
    fr: ['pdf', 'fractionner', 'extraire', 'pages', 'plage', 'document'],
  },
  listed: false,
  related: [],
  ui: () => import('./ui'),
});
