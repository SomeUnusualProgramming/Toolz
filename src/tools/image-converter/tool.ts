import { defineTool } from '../../core/types';

const formats = { en: 'PNG, JPG, WebP, GIF, BMP', pl: 'PNG, JPG, WebP, GIF, BMP' };

export default defineTool({
  id: 'image-converter',
  category: 'image',
  added: '2026-11-18',
  engine: 'main',
  slug: { en: 'image-converter', pl: 'konwerter-obrazow' },
  meta: {
    en: { name: 'Image converter', summary: 'Convert images between PNG, JPG and WebP.', action: 'Convert' },
    pl: { name: 'Konwerter obrazów', summary: 'Zamieniaj obrazy między PNG, JPG i WebP.', action: 'Konwertuj' },
  },
  keywords: {
    en: ['png', 'jpg', 'jpeg', 'webp', 'gif', 'bmp', 'convert', 'format', 'picture', 'photo'],
    pl: ['png', 'jpg', 'jpeg', 'webp', 'gif', 'bmp', 'konwertuj', 'format', 'zdjęcie', 'grafika'],
  },
  listed: false,
  related: ['image-resizer', 'image-compressor'],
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
      label: { en: 'Convert to', pl: 'Konwertuj do' },
      choices: [
        { value: 'image/webp', label: { en: 'WebP', pl: 'WebP' } },
        { value: 'image/jpeg', label: { en: 'JPG', pl: 'JPG' } },
        { value: 'image/png', label: { en: 'PNG', pl: 'PNG' } },
      ],
      default: 'image/webp',
    },
    {
      key: 'quality',
      type: 'range',
      label: { en: 'Quality (WebP, JPG)', pl: 'Jakość (WebP, JPG)' },
      min: 50,
      max: 100,
      step: 5,
      default: 90,
    },
  ],
  load: () => import('./run'),
});
