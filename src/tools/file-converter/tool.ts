import { defineTool } from '../../core/types';

export default defineTool({
  id: 'file-converter',
  category: 'document',
  added: '2026-12-02',
  engine: 'main',
  slug: { en: 'file-converter', pl: 'konwerter-plikow' },
  meta: {
    en: { name: 'File converter & archive manager', summary: 'Convert common file formats or unpack and create ZIP/TAR archives in your browser.', action: 'Convert file' },
    pl: { name: 'Konwerter plików i archiwów', summary: 'Konwertuj popularne formaty lub rozpakowuj i twórz archiwa ZIP/TAR w przeglądarce.', action: 'Konwertuj plik' },
  },
  keywords: {
    en: ['file', 'convert', 'converter', 'zip', 'tar', 'mp3', 'wav', 'dxf', 'svg', 'epub', 'mp4', 'webm', 'csv', 'tsv', 'json', 'text', 'html', 'markdown', 'image', 'png', 'jpg', 'webp', 'pdf'],
    pl: ['plik', 'konwerter', 'konwertuj', 'zip', 'tar', 'mp3', 'wav', 'dxf', 'svg', 'epub', 'mp4', 'webm', 'csv', 'tsv', 'json', 'tekst', 'html', 'markdown', 'obraz', 'png', 'jpg', 'webp', 'pdf'],
  },
  related: [],
  ui: () => import('./ui'),
});
