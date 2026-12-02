import type { Localized, ToolContent } from '../../core/types';

export default {
  en: {
    title: 'Document and data tools: CSV, JSON, PDF and EPUB',
    description: 'Convert CSV to JSON, format JSON, export CSV or JSON to PDF, and turn TXT, Markdown or HTML into EPUB.',
    h1: 'Document & data tools',
    intro: 'Work with common data and document formats in one place. Paste content, choose an operation and download the result.',
    steps: [
      'Choose an operation and enter or paste your content.',
      'Set the source format and conversion options.',
      'Convert locally and download the result.',
    ],
    faq: [
      { q: 'Are my documents uploaded?', a: 'No. The conversions run locally in your browser.' },
      { q: 'Can I convert Markdown or HTML to EPUB?', a: 'Yes. Choose the TXT/Markdown/HTML to EPUB operation and select the source format.' },
    ],
  },
  pl: {
    title: 'Narzędzia dokumentów i danych: CSV, JSON, PDF i EPUB',
    description: 'Konwertuj CSV na JSON, formatuj JSON, eksportuj CSV lub JSON do PDF oraz zamieniaj TXT, Markdown i HTML na EPUB.',
    h1: 'Dokumenty i dane',
    intro: 'Obsługuj popularne formaty danych i dokumentów w jednym miejscu. Wklej treść, wybierz operację i pobierz wynik.',
    steps: [
      'Wybierz operację i wpisz lub wklej dane.',
      'Ustaw format źródłowy i opcje konwersji.',
      'Konwertuj lokalnie i pobierz wynik.',
    ],
    faq: [
      { q: 'Czy dokumenty są wysyłane?', a: 'Nie. Konwersje odbywają się lokalnie w przeglądarce.' },
      { q: 'Czy można zamienić Markdown lub HTML na EPUB?', a: 'Tak. Wybierz konwersję TXT/Markdown/HTML do EPUB i ustaw format źródłowy.' },
    ],
  },
} satisfies Localized<ToolContent>;
