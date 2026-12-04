import { defineTool } from '../../core/types';

export default defineTool({
  id: 'pdf-tools',
  category: 'pdf',
  added: '2026-12-02',
  engine: 'main',
  slug: { en: 'pdf-tools', pl: 'narzedzia-pdf-wszystko', es: 'herramientas-pdf', fr: 'outils-pdf' },
  meta: {
    en: { name: 'PDF tools', summary: 'Merge PDFs, reorder or extract pages, and convert images to PDF.', action: 'Create PDF' },
    pl: { name: 'Narzędzia PDF', summary: 'Łącz PDF-y, zmieniaj kolejność lub wyodrębniaj strony i twórz PDF-y z obrazów.', action: 'Utwórz PDF' },
    es: { name: 'Herramientas PDF', summary: 'Une PDF, reorganiza o extrae páginas y convierte imágenes a PDF.', action: 'Crear PDF' },
    fr: { name: 'Outils PDF', summary: 'Fusionnez des PDF, réorganisez ou extrayez des pages et convertissez des images en PDF.', action: 'Créer un PDF' },
  },
  keywords: {
    en: ['pdf', 'merge', 'combine', 'reorder', 'extract', 'pages', 'image to pdf'],
    pl: ['pdf', 'łącz', 'scal', 'kolejność stron', 'wyodrębnij', 'strony', 'obraz na pdf'],
    es: ['pdf', 'unir', 'combinar', 'reordenar', 'extraer', 'páginas', 'imagen a pdf'],
    fr: ['pdf', 'fusionner', 'combiner', 'réorganiser', 'extraire', 'pages', 'image en pdf'],
  },
  related: [],
  ui: () => import('./ui'),
});
