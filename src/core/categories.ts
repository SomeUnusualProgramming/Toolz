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
    slug: { en: 'pdf-tools', pl: 'narzedzia-pdf' },
    name: { en: 'PDF tools', pl: 'Narzędzia PDF' },
    description: { en: 'Merge PDFs, reorder or extract pages, and create PDFs from images.', pl: 'Łącz PDF-y, zmieniaj kolejność lub wyodrębniaj strony i twórz PDF-y z obrazów.' },
  },
  {
    id: 'image',
    slug: { en: 'image-tools', pl: 'narzedzia-do-obrazow' },
    name: { en: 'Image tools', pl: 'Obrazy' },
    description: { en: 'Crop, resize, convert and compress images.', pl: 'Przycinaj, zmieniaj rozmiar, konwertuj i kompresuj obrazy.' },
  },
  {
    id: 'video',
    slug: { en: 'video-tools', pl: 'narzedzia-wideo' },
    name: { en: 'Video tools', pl: 'Wideo' },
    description: { en: 'Convert, trim and compress video.', pl: 'Konwertuj, przycinaj i kompresuj wideo.' },
  },
  {
    id: 'audio',
    slug: { en: 'audio-tools', pl: 'narzedzia-audio' },
    name: { en: 'Audio tools', pl: 'Audio' },
    description: { en: 'Convert and trim audio files.', pl: 'Konwertuj i przycinaj pliki audio.' },
  },
  {
    id: 'document',
    slug: { en: 'document-tools', pl: 'narzedzia-dokumentow' },
    name: { en: 'Document tools', pl: 'Dokumenty' },
    description: { en: 'Convert CSV and JSON, format data, and export documents to PDF or EPUB.', pl: 'Konwertuj CSV i JSON, formatuj dane i eksportuj dokumenty do PDF lub EPUB.' },
  },
  {
    id: 'developer',
    slug: { en: 'developer-tools', pl: 'narzedzia-dla-programistow' },
    name: { en: 'Developer tools', pl: 'Dla programistów' },
    description: { en: 'Format and convert JSON, XML, YAML and Base64.', pl: 'Formatuj i konwertuj JSON, XML, YAML i Base64.' },
  },
  {
    id: 'business',
    slug: { en: 'business-tools', pl: 'narzedzia-biznesowe' },
    name: { en: 'Business tools', pl: 'Biznes' },
    description: { en: 'Convert common units and calculate margin, VAT and profitability.', pl: 'Przeliczaj jednostki i obliczaj marżę, VAT oraz rentowność.' },
  },
  {
    id: 'text',
    slug: { en: 'text-tools', pl: 'narzedzia-tekstowe' },
    name: { en: 'Text tools', pl: 'Tekst' },
    description: { en: 'Count characters, compare and clean up text.', pl: 'Licz znaki, porównuj i czyść teksty.' },
  },
];

export const categoryById = (id: CategoryId): Category => {
  const category = CATEGORIES.find((c) => c.id === id);
  if (!category) throw new Error(`Unknown category: ${id}`);
  return category;
};
