import { defineTool } from '../../core/types';

export default defineTool({
  id: 'image-cropper',
  category: 'image',
  added: '2026-11-30',
  engine: 'main',
  slug: { en: 'image-tools', pl: 'narzedzia-obrazow' },
  meta: {
    en: { name: 'Image tools', summary: 'Crop, resize, convert and compress images in one place.', action: 'Process images' },
    pl: { name: 'Narzędzia obrazów', summary: 'Przycinaj, zmieniaj rozmiar, konwertuj i kompresuj obrazy w jednym miejscu.', action: 'Przetwórz obrazy' },
  },
  keywords: {
    en: ['crop', 'resize', 'convert', 'compress', 'image', 'photo', 'png', 'jpg', 'webp'],
    pl: ['przytnij', 'zmiana rozmiaru', 'konwertuj', 'kompresuj', 'obraz', 'zdjęcie', 'png', 'jpg', 'webp'],
  },
  related: [],
  ui: () => import('./ui'),
});
