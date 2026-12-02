import { defineTool } from '../../core/types';

const formats = { en: 'PNG, JPG, WebP, GIF, BMP', pl: 'PNG, JPG, WebP, GIF, BMP' };

export default defineTool({
  id: 'image-resizer',
  category: 'image',
  added: '2026-11-18',
  engine: 'main',
  slug: { en: 'image-resizer', pl: 'zmiana-rozmiaru-obrazu' },
  meta: {
    en: { name: 'Image resizer', summary: 'Resize images by percentage or max width.', action: 'Resize' },
    pl: { name: 'Zmiana rozmiaru obrazu', summary: 'Zmieniaj rozmiar obrazów procentowo lub do max. szerokości.', action: 'Zmień rozmiar' },
  },
  keywords: {
    en: ['resize', 'scale', 'dimensions', 'width', 'height', 'thumbnail', 'png', 'jpg', 'webp'],
    pl: ['rozmiar', 'skaluj', 'wymiary', 'szerokość', 'wysokość', 'miniatura', 'png', 'jpg', 'webp'],
  },
  listed: false,
  related: ['image-converter', 'image-compressor'],
  input: {
    accept: ['image/png', 'image/jpeg', 'image/webp', 'image/gif', 'image/bmp', '.png', '.jpg', '.jpeg', '.webp', '.gif', '.bmp'],
    multiple: true,
    maxSizeMB: 25,
    label: formats,
  },
  options: [
    {
      key: 'mode',
      type: 'select',
      label: { en: 'Resize by', pl: 'Zmień według' },
      choices: [
        { value: 'percent', label: { en: 'Percent', pl: 'Procent' } },
        { value: 'maxWidth', label: { en: 'Max width (px)', pl: 'Maks. szerokość (px)' } },
      ],
      default: 'maxWidth',
    },
    {
      key: 'percent',
      type: 'range',
      label: { en: 'Percent', pl: 'Procent' },
      min: 10,
      max: 200,
      step: 5,
      default: 50,
    },
    {
      key: 'maxWidth',
      type: 'range',
      label: { en: 'Max width (px)', pl: 'Maks. szerokość (px)' },
      min: 100,
      max: 4000,
      step: 50,
      default: 1200,
    },
    {
      key: 'format',
      type: 'select',
      label: { en: 'Output format', pl: 'Format wyjściowy' },
      choices: [
        { value: 'same', label: { en: 'Same as input', pl: 'Jak wejściowy' } },
        { value: 'image/webp', label: { en: 'WebP', pl: 'WebP' } },
        { value: 'image/jpeg', label: { en: 'JPG', pl: 'JPG' } },
        { value: 'image/png', label: { en: 'PNG', pl: 'PNG' } },
      ],
      default: 'same',
    },
  ],
  load: () => import('./run'),
});
