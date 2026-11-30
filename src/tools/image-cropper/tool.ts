import { defineTool } from '../../core/types';

export default defineTool({
  id: 'image-cropper',
  category: 'image',
  added: '2026-11-30',
  engine: 'main',
  slug: { en: 'image-cropper', pl: 'przycinanie-obrazow' },
  meta: {
    en: { name: 'Image cropper', summary: 'Crop selected parts of images and download the result.', action: 'Crop' },
    pl: { name: 'Przycinanie obrazów', summary: 'Wytnij wybrany fragment obrazu i pobierz wynik.', action: 'Przytnij' },
  },
  keywords: {
    en: ['crop', 'cut', 'trim', 'image', 'photo', 'png', 'jpg', 'webp'],
    pl: ['przytnij', 'wytnij', 'kadruj', 'obraz', 'zdjęcie', 'png', 'jpg', 'webp'],
  },
  related: ['image-resizer', 'image-compressor'],
  ui: () => import('./ui'),
});
