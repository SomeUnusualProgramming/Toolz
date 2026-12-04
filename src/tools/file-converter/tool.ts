import { defineTool } from '../../core/types';

export default defineTool({
  id: 'file-converter',
  category: 'document',
  added: '2026-12-02',
  engine: 'main',
  slug: { en: 'file-converter', pl: 'konwerter-plikow', es: 'convertidor-archivos', fr: 'convertisseur-fichiers' },
  meta: {
    en: { name: 'File converter & archive manager', summary: 'Convert common file formats or unpack and create ZIP/TAR archives in your browser.', action: 'Convert file' },
    pl: { name: 'Konwerter plików i archiwów', summary: 'Konwertuj popularne formaty lub rozpakowuj i twórz archiwa ZIP/TAR w przeglądarce.', action: 'Konwertuj plik' },
    es: { name: 'Conversor de archivos y archivos comprimidos', summary: 'Convierte formatos habituales y extrae o crea archivos ZIP/TAR en tu navegador.', action: 'Convertir archivo' },
    fr: { name: 'Convertisseur de fichiers et archives', summary: 'Convertissez des formats courants et extrayez ou créez des archives ZIP/TAR dans votre navigateur.', action: 'Convertir le fichier' },
  },
  keywords: {
    en: ['file', 'convert', 'converter', 'zip', 'tar', 'mp3', 'wav', 'dxf', 'svg', 'epub', 'mp4', 'webm', 'csv', 'tsv', 'json', 'text', 'html', 'markdown', 'image', 'png', 'jpg', 'webp', 'pdf'],
    pl: ['plik', 'konwerter', 'konwertuj', 'zip', 'tar', 'mp3', 'wav', 'dxf', 'svg', 'epub', 'mp4', 'webm', 'csv', 'tsv', 'json', 'tekst', 'html', 'markdown', 'obraz', 'png', 'jpg', 'webp', 'pdf'],
    es: ['archivo', 'convertir', 'zip', 'tar', 'mp3', 'wav', 'dxf', 'svg', 'epub', 'mp4', 'webm', 'csv', 'tsv', 'json', 'texto', 'html', 'markdown', 'imagen', 'pdf'],
    fr: ['fichier', 'convertir', 'zip', 'tar', 'mp3', 'wav', 'dxf', 'svg', 'epub', 'mp4', 'webm', 'csv', 'tsv', 'json', 'texte', 'html', 'markdown', 'image', 'pdf'],
  },
  related: [],
  ui: () => import('./ui'),
});
