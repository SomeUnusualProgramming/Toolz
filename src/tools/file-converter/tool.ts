import { defineTool } from '../../core/types';

export default defineTool({
  id: 'file-converter',
  category: 'document',
  added: '2026-12-02',
  engine: 'main',
  slug: { en: 'file-converter', pl: 'konwerter-plikow' },
  meta: {
    en: { name: 'File converter', summary: 'Convert archives, audio, CAD, documents, eBooks, images and video locally.', action: 'Convert file' },
    pl: { name: 'Konwerter plików', summary: 'Konwertuj lokalnie archiwa, audio, CAD, dokumenty, e-booki, obrazy i wideo.', action: 'Konwertuj plik' },
  },
  keywords: {
    en: ['file', 'convert', 'converter', 'zip', 'tar', 'mp3', 'wav', 'dxf', 'svg', 'epub', 'mp4', 'webm', 'csv', 'tsv', 'json', 'text', 'html', 'markdown', 'image', 'png', 'jpg', 'webp', 'pdf'],
    pl: ['plik', 'konwerter', 'konwertuj', 'zip', 'tar', 'mp3', 'wav', 'dxf', 'svg', 'epub', 'mp4', 'webm', 'csv', 'tsv', 'json', 'tekst', 'html', 'markdown', 'obraz', 'png', 'jpg', 'webp', 'pdf'],
  },
  related: ['image-converter', 'csv-to-json', 'pdf-merger'],
  ui: () => import('./ui'),
});
