import { defineTool } from '../../core/types';

export default defineTool({
  id: 'pdf-tools',
  category: 'pdf',
  added: '2026-12-02',
  engine: 'main',
  slug: { en: 'pdf-tools', pl: 'narzedzia-pdf-wszystko' },
  meta: {
    en: { name: 'PDF tools', summary: 'Merge PDFs, reorder or extract pages, and convert images to PDF.', action: 'Create PDF' },
    pl: { name: 'Narzędzia PDF', summary: 'Łącz PDF-y, zmieniaj kolejność lub wyodrębniaj strony i twórz PDF-y z obrazów.', action: 'Utwórz PDF' },
  },
  keywords: {
    en: ['pdf', 'merge', 'combine', 'reorder', 'extract', 'pages', 'image to pdf'],
    pl: ['pdf', 'łącz', 'scal', 'kolejność stron', 'wyodrębnij', 'strony', 'obraz na pdf'],
  },
  related: [],
  ui: () => import('./ui'),
});
