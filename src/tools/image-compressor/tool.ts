import { defineTool } from '../../core/types';

const formats = { en: 'PNG, JPG, WebP, GIF, BMP', pl: 'PNG, JPG, WebP, GIF, BMP', es: 'PNG, JPG, WebP, GIF, BMP', fr: 'PNG, JPG, WebP, GIF, BMP' };

export default defineTool({
  id: 'image-compressor',
  category: 'image',
  added: '2026-11-18',
  engine: 'main',
  slug: { en: 'image-compressor', pl: 'kompresor-obrazow', es: 'compresor-imagenes', fr: 'compresseur-images' },
  meta: {
    en: { name: 'Image compressor', summary: 'Shrink JPG and WebP file size with quality control.', action: 'Compress' },
    pl: { name: 'Kompresor obrazów', summary: 'Zmniejszaj rozmiar JPG i WebP, kontrolując jakość.', action: 'Kompresuj' },
    es: { name: 'Compresor de imágenes', summary: 'Reduce el tamaño de archivos JPG y WebP con control de calidad.', action: 'Comprimir' },
    fr: { name: 'Compresseur d’images', summary: 'Réduisez la taille des fichiers JPG et WebP en réglant la qualité.', action: 'Compresser' },
  },
  keywords: {
    en: ['compress', 'optimize', 'shrink', 'quality', 'webp', 'jpg', 'jpeg', 'size'],
    pl: ['kompresuj', 'optymalizuj', 'zmniejsz', 'jakość', 'webp', 'jpg', 'jpeg', 'rozmiar'],
    es: ['comprimir', 'optimizar', 'reducir', 'calidad', 'webp', 'jpg', 'jpeg', 'tamaño'],
    fr: ['compresser', 'optimiser', 'réduire', 'qualité', 'webp', 'jpg', 'jpeg', 'taille'],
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
      label: { en: 'Compress as', pl: 'Kompresuj jako', es: 'Comprimir como', fr: 'Compresser en' },
      choices: [
        { value: 'image/webp', label: { en: 'WebP (smallest)', pl: 'WebP (najmniejszy)', es: 'WebP (más pequeño)', fr: 'WebP (plus léger)' } },
        { value: 'image/jpeg', label: { en: 'JPG', pl: 'JPG', es: 'JPG', fr: 'JPG' } },
      ],
      default: 'image/webp',
    },
    {
      key: 'quality',
      type: 'range',
      label: { en: 'Quality', pl: 'Jakość', es: 'Calidad', fr: 'Qualité' },
      min: 40,
      max: 95,
      step: 5,
      default: 75,
    },
    {
      key: 'name',
      type: 'select',
      label: { en: 'Output filename', pl: 'Nazwa pliku wynikowego', es: 'Nombre del archivo de salida', fr: 'Nom du fichier de sortie' },
      choices: [
        { value: 'original', label: { en: 'Keep original name', pl: 'Zachowaj oryginalną nazwę', es: 'Conservar el nombre original', fr: 'Conserver le nom d’origine' } },
        { value: 'suffix', label: { en: 'Add -compressed suffix', pl: 'Dodaj końcówkę -compressed', es: 'Añadir el sufijo -compressed', fr: 'Ajouter le suffixe -compressed' } },
      ],
      default: 'original',
    },
  ],
  load: () => import('./run'),
});
