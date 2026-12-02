import { defineTool } from '../../core/types';

export default defineTool({
  id: 'pdf-merger',
  category: 'pdf',
  added: '2026-11-30',
  engine: 'main',
  slug: { en: 'merge-pdf', pl: 'laczenie-pdf' },
  meta: {
    en: { name: 'Merge PDF', summary: 'Combine multiple PDF files into one document.', action: 'Merge PDFs' },
    pl: { name: 'Łączenie PDF', summary: 'Połącz wiele plików PDF w jeden dokument.', action: 'Połącz PDF' },
  },
  keywords: {
    en: ['pdf', 'merge', 'combine', 'join', 'document'],
    pl: ['pdf', 'połącz', 'łącz', 'złącz', 'dokument'],
  },
  listed: false,
  related: [],
  input: {
    accept: ['application/pdf', '.pdf'],
    multiple: true,
    maxSizeMB: 50,
    label: { en: 'PDF', pl: 'PDF' },
  },
  load: () => import('./run'),
});
