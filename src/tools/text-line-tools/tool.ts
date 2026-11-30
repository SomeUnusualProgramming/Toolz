import { defineTool } from '../../core/types';

export default defineTool({
  id: 'text-line-tools',
  category: 'text',
  added: '2026-11-30',
  engine: 'main',
  slug: { en: 'text-line-tools', pl: 'narzedzia-do-linii-tekstu' },
  meta: {
    en: { name: 'Text line tools', summary: 'Trim, deduplicate, sort and reverse lines of text.', action: 'Process lines' },
    pl: { name: 'Narzędzia do linii tekstu', summary: 'Przycinaj, usuwaj duplikaty, sortuj i odwracaj linie.', action: 'Przetwórz linie' },
  },
  keywords: {
    en: ['text', 'lines', 'sort', 'deduplicate', 'remove duplicates', 'trim', 'reverse'],
    pl: ['tekst', 'linie', 'sortuj', 'duplikaty', 'usuń duplikaty', 'przytnij', 'odwróć'],
  },
  related: ['word-counter', 'case-converter'],
  ui: () => import('./ui'),
});
