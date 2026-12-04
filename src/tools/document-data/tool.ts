import { defineTool } from '../../core/types';

export default defineTool({
  id: 'document-data',
  category: 'document',
  added: '2026-12-02',
  engine: 'main',
  slug: { en: 'document-and-data-tools', pl: 'narzedzia-dokumentow-i-danych', es: 'herramientas-documentos-datos', fr: 'outils-documents-donnees' },
  meta: {
    en: { name: 'Document & data tools', summary: 'Convert CSV and JSON, format JSON, and export data or text to PDF and EPUB.', action: 'Convert' },
    pl: { name: 'Dokumenty i dane', summary: 'Konwertuj CSV i JSON, formatuj JSON oraz zapisuj dane i tekst jako PDF lub EPUB.', action: 'Konwertuj' },
    es: { name: 'Documentos y datos', summary: 'Convierte CSV y JSON, da formato a JSON y exporta datos o texto a PDF y EPUB.', action: 'Convertir' },
    fr: { name: 'Documents et données', summary: 'Convertissez CSV et JSON, formatez JSON et exportez des données ou du texte en PDF et EPUB.', action: 'Convertir' },
  },
  keywords: {
    en: ['csv', 'json', 'format', 'pdf', 'epub', 'markdown', 'html', 'document'],
    pl: ['csv', 'json', 'formatowanie', 'pdf', 'epub', 'markdown', 'html', 'dokumenty', 'dane'],
    es: ['csv', 'json', 'formato', 'pdf', 'epub', 'markdown', 'html', 'documentos', 'datos'],
    fr: ['csv', 'json', 'formatage', 'pdf', 'epub', 'markdown', 'html', 'documents', 'données'],
  },
  related: [],
  ui: () => import('./ui'),
});
