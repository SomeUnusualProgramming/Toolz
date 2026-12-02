import { defineTool } from '../../core/types';

const formats = { en: 'PNG, JPG, WebP, GIF, BMP', pl: 'PNG, JPG, WebP, GIF, BMP' };

export default defineTool({
  id: 'image-compressor',
  category: 'image',
  added: '2026-11-18',
  engine: 'main',
  slug: { en: 'image-compressor', pl: 'kompresor-obrazow' },
  meta: {
    en: { name: 'Image compressor', summary: 'Shrink JPG and WebP file size with quality control.', action: 'Compress' },
    pl: { name: 'Kompresor obrazów', summary: 'Zmniejszaj rozmiar JPG i WebP, kontrolując jakość.', action: 'Kompresuj' },
  },
  keywords: {
    en: ['compress', 'optimize', 'shrink', 'quality', 'webp', 'jpg', 'jpeg', 'size'],
    pl: ['kompresuj', 'optymalizuj', 'zmniejsz', 'jakość', 'webp', 'jpg', 'jpeg', 'rozmiar'],
  },
  listed: false,
  related: ['image-converter', 'image-resizer'],
  input: {
    accept: ['image/png', 'image/jpeg', 'image/webp', 'image/gif', 'image/bmp', '.png', '.jpg', '.jpeg', '.webp', '.gif', '.bmp'],
    multiple: true,
    maxSizeMB: 25,
    label: formats,
  },
  options: [
    {
      key: 'format',
      type: 'select',
      label: { en: 'Compress as', pl: 'Kompresuj jako' },
      choices: [
        { value: 'image/webp', label: { en: 'WebP (smallest)', pl: 'WebP (najmniejszy)' } },
        { value: 'image/jpeg', label: { en: 'JPG', pl: 'JPG' } },
      ],
      default: 'image/webp',
    },
    {
      key: 'quality',
      type: 'range',
      label: { en: 'Quality', pl: 'Jakość' },
      min: 40,
      max: 95,
      step: 5,
      default: 75,
    },
    {
      key: 'name',
      type: 'select',
      label: { en: 'Output filename', pl: 'Nazwa pliku wynikowego' },
      choices: [
        { value: 'original', label: { en: 'Keep original name', pl: 'Zachowaj oryginalną nazwę' } },
        { value: 'suffix', label: { en: 'Add -compressed suffix', pl: 'Dodaj końcówkę -compressed' } },
      ],
      default: 'original',
    },
  ],
  load: () => import('./run'),
});
