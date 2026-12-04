import type { CategoryId, Localized } from './types';

export interface Category {
  id: CategoryId;
  slug: Localized<string>;
  name: Localized<string>;
  description: Localized<string>;
}

/** All planned categories. A category gets pages only once it contains at least one tool. */
export const CATEGORIES: Category[] = [
  {
    id: 'pdf',
    slug: { en: 'pdf-tools', pl: 'narzedzia-pdf', es: 'herramientas-pdf', fr: 'outils-pdf' },
    name: { en: 'PDF tools', pl: 'Narzędzia PDF', es: 'Herramientas PDF', fr: 'Outils PDF' },
    description: {
      en: 'Merge PDFs, reorder or extract pages, and create PDFs from images.',
      pl: 'Łącz PDF-y, zmieniaj kolejność lub wyodrębniaj strony i twórz PDF-y z obrazów.',
      es: 'Combina archivos PDF, reorganiza o extrae páginas y crea PDF a partir de imágenes.',
      fr: 'Fusionnez des PDF, réorganisez ou extrayez des pages et créez des PDF à partir d’images.',
    },
  },
  {
    id: 'image',
    slug: { en: 'image-tools', pl: 'narzedzia-do-obrazow', es: 'herramientas-de-imagen', fr: 'outils-image' },
    name: { en: 'Image tools', pl: 'Obrazy', es: 'Herramientas de imagen', fr: 'Outils image' },
    description: {
      en: 'Crop, resize, convert and compress images.',
      pl: 'Przycinaj, zmieniaj rozmiar, konwertuj i kompresuj obrazy.',
      es: 'Recorta, cambia el tamaño, convierte y comprime imágenes.',
      fr: 'Recadrez, redimensionnez, convertissez et compressez des images.',
    },
  },
  {
    id: 'video',
    slug: { en: 'video-tools', pl: 'narzedzia-wideo', es: 'herramientas-de-video', fr: 'outils-video' },
    name: { en: 'Video tools', pl: 'Wideo', es: 'Herramientas de vídeo', fr: 'Outils vidéo' },
    description: {
      en: 'Convert, trim and compress video.',
      pl: 'Konwertuj, przycinaj i kompresuj wideo.',
      es: 'Convierte, recorta y comprime vídeos.',
      fr: 'Convertissez, découpez et compressez des vidéos.',
    },
  },
  {
    id: 'audio',
    slug: { en: 'audio-tools', pl: 'narzedzia-audio', es: 'herramientas-de-audio', fr: 'outils-audio' },
    name: { en: 'Audio tools', pl: 'Audio', es: 'Herramientas de audio', fr: 'Outils audio' },
    description: {
      en: 'Convert and trim audio files.',
      pl: 'Konwertuj i przycinaj pliki audio.',
      es: 'Convierte y recorta archivos de audio.',
      fr: 'Convertissez et découpez des fichiers audio.',
    },
  },
  {
    id: 'document',
    slug: { en: 'document-tools', pl: 'narzedzia-dokumentow', es: 'herramientas-de-documentos', fr: 'outils-documentaires' },
    name: { en: 'Document tools', pl: 'Dokumenty', es: 'Herramientas de documentos', fr: 'Outils documentaires' },
    description: {
      en: 'Convert CSV and JSON, format data, and export documents to PDF or EPUB.',
      pl: 'Konwertuj CSV i JSON, formatuj dane i eksportuj dokumenty do PDF lub EPUB.',
      es: 'Convierte CSV y JSON, da formato a los datos y exporta documentos a PDF o EPUB.',
      fr: 'Convertissez CSV et JSON, formatez les données et exportez des documents en PDF ou EPUB.',
    },
  },
  {
    id: 'developer',
    slug: { en: 'developer-tools', pl: 'narzedzia-dla-programistow', es: 'herramientas-para-desarrolladores', fr: 'outils-de-developpement' },
    name: { en: 'Developer tools', pl: 'Dla programistów', es: 'Herramientas para desarrolladores', fr: 'Outils de développement' },
    description: {
      en: 'Format and convert JSON, XML, YAML and Base64.',
      pl: 'Formatuj i konwertuj JSON, XML, YAML i Base64.',
      es: 'Da formato y convierte JSON, XML, YAML y Base64.',
      fr: 'Formatez et convertissez JSON, XML, YAML et Base64.',
    },
  },
  {
    id: 'business',
    slug: { en: 'business-tools', pl: 'narzedzia-biznesowe', es: 'herramientas-de-negocios', fr: 'outils-professionnels' },
    name: { en: 'Business tools', pl: 'Biznes', es: 'Herramientas de negocios', fr: 'Outils professionnels' },
    description: {
      en: 'Convert common units and calculate margin, VAT and profitability.',
      pl: 'Przeliczaj jednostki i obliczaj marżę, VAT oraz rentowność.',
      es: 'Convierte unidades habituales y calcula márgenes, IVA y rentabilidad.',
      fr: 'Convertissez des unités courantes et calculez la marge, la TVA et la rentabilité.',
    },
  },
  {
    id: 'text',
    slug: { en: 'text-tools', pl: 'narzedzia-tekstowe', es: 'herramientas-de-texto', fr: 'outils-texte' },
    name: { en: 'Text tools', pl: 'Tekst', es: 'Herramientas de texto', fr: 'Outils de texte' },
    description: {
      en: 'Count characters, compare and clean up text.',
      pl: 'Licz znaki, porównuj i czyść teksty.',
      es: 'Cuenta caracteres, compara y limpia textos.',
      fr: 'Comptez les caractères, comparez et nettoyez vos textes.',
    },
  },
];

export const categoryById = (id: CategoryId): Category => {
  const category = CATEGORIES.find((c) => c.id === id);
  if (!category) throw new Error(`Unknown category: ${id}`);
  return category;
};
