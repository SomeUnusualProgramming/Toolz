import { defineTool } from '../../core/types';

export default defineTool({
  id: 'file-converter',
  category: 'document',
  added: '2026-12-02',
  engine: 'main',
  slug: { en: 'file-converter', pl: 'konwerter-plikow' },
  meta: {
    en: { name: 'All-in-one file converter', summary: 'Convert documents, images, archives, audio and video, or unpack and create archives.', action: 'Convert file' },
    pl: { name: 'Konwerter plików All in 1', summary: 'Konwertuj dokumenty, obrazy, archiwa, audio i wideo oraz rozpakowuj i twórz archiwa.', action: 'Konwertuj plik' },
  },
  keywords: {
    en: ['file', 'convert', 'converter', 'zip', 'tar', 'mp3', 'wav', 'dxf', 'svg', 'epub', 'mp4', 'webm', 'csv', 'tsv', 'json', 'text', 'html', 'markdown', 'image', 'png', 'jpg', 'webp', 'pdf'],
    pl: ['plik', 'konwerter', 'konwertuj', 'zip', 'tar', 'mp3', 'wav', 'dxf', 'svg', 'epub', 'mp4', 'webm', 'csv', 'tsv', 'json', 'tekst', 'html', 'markdown', 'obraz', 'png', 'jpg', 'webp', 'pdf'],
  },
  related: [],
  ui: () => import('./ui'),
});
