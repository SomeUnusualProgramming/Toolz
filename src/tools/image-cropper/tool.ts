import { defineTool } from '../../core/types';

export default defineTool({
  id: 'image-cropper',
  category: 'image',
  added: '2026-11-30',
  engine: 'main',
  slug: { en: 'image-tools', pl: 'narzedzia-obrazow', es: 'herramientas-de-imagen', fr: 'outils-image' },
  meta: {
    en: { name: 'Image tools', summary: 'Crop, resize, convert and compress images in one place.', action: 'Process images' },
    pl: { name: 'Narzędzia obrazów', summary: 'Przycinaj, zmieniaj rozmiar, konwertuj i kompresuj obrazy w jednym miejscu.', action: 'Przetwórz obrazy' },
    es: { name: 'Herramientas de imagen', summary: 'Recorta, cambia el tamaño, convierte y comprime imágenes en un solo lugar.', action: 'Procesar imágenes' },
    fr: { name: 'Outils image', summary: 'Recadrez, redimensionnez, convertissez et compressez vos images au même endroit.', action: 'Traiter les images' },
  },
  keywords: {
    en: ['crop', 'resize', 'convert', 'compress', 'image', 'photo', 'png', 'jpg', 'webp'],
    pl: ['przytnij', 'zmiana rozmiaru', 'konwertuj', 'kompresuj', 'obraz', 'zdjęcie', 'png', 'jpg', 'webp'],
    es: ['recortar', 'redimensionar', 'convertir', 'comprimir', 'imagen', 'foto', 'png', 'jpg', 'webp'],
    fr: ['recadrer', 'redimensionner', 'convertir', 'compresser', 'image', 'photo', 'png', 'jpg', 'webp'],
  },
  related: [],
  ui: () => import('./ui'),
});
