import { defineTool } from '../../core/types';

export default defineTool({
  id: 'pdf-merger',
  category: 'pdf',
  added: '2026-11-30',
  engine: 'main',
  slug: { en: 'merge-pdf', pl: 'laczenie-pdf', es: 'unir-pdf', fr: 'fusionner-pdf' },
  meta: {
    en: { name: 'Merge PDF', summary: 'Combine multiple PDF files into one document.', action: 'Merge PDFs' },
    pl: { name: 'Łączenie PDF', summary: 'Połącz wiele plików PDF w jeden dokument.', action: 'Połącz PDF' },
    es: { name: 'Unir PDF', summary: 'Combina varios archivos PDF en un solo documento.', action: 'Unir PDF' },
    fr: { name: 'Fusionner des PDF', summary: 'Combinez plusieurs fichiers PDF en un seul document.', action: 'Fusionner les PDF' },
  },
  keywords: {
    en: ['pdf', 'merge', 'combine', 'join', 'document'],
    pl: ['pdf', 'połącz', 'łącz', 'złącz', 'dokument'],
    es: ['pdf', 'unir', 'combinar', 'documento'],
    fr: ['pdf', 'fusionner', 'combiner', 'document'],
  },
  listed: false,
  related: [],
  input: {
    accept: ['application/pdf', '.pdf'],
    multiple: true,
    maxSizeMB: 50,
    label: { en: 'PDF', pl: 'PDF', es: 'PDF', fr: 'PDF' },
  },
  load: () => import('./run'),
});
