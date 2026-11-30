import type { Localized, ToolContent } from '../../core/types';

export default {
  en: {
    title: 'Merge PDF files online',
    description: 'Combine PDF documents in the order shown. Merge files securely in your browser without uploading them to a server.',
    h1: 'Merge PDF',
    intro: 'Join PDF files into a single document. Files are kept in the order you add or remove them.',
    steps: [
      'Add PDF files in the order you want them to appear.',
      'Use Remove to change the list if needed.',
      'Press Merge PDFs and download the combined document.',
    ],
    faq: [
      { q: 'Can I reorder PDF files?', a: 'Remove a file and add it again in the desired position.' },
      { q: 'Are PDF files uploaded?', a: 'No. The documents are loaded and combined locally in your browser.' },
      { q: 'Does merge preserve bookmarks and links?', a: 'The main page content is preserved, but PDF metadata and advanced document features may vary.' },
    ],
  },
  pl: {
    title: 'Łączenie plików PDF online',
    description: 'Połącz dokumenty PDF we wskazanej kolejności. Złącz pliki bezpiecznie w przeglądarce, bez przesyłania ich na serwer.',
    h1: 'Łączenie PDF',
    intro: 'Połącz pliki PDF w jeden dokument. Kolejność plików odpowiada kolejności dodawania.',
    steps: [
      'Dodaj pliki PDF w kolejności, w jakiej mają się pojawić.',
      'Usuń plik i dodaj ponownie, jeśli chcesz zmienić kolejność.',
      'Naciśnij Połącz PDF i pobierz wynikowy dokument.',
    ],
    faq: [
      { q: 'Czy mogę zmieniać kolejność PDF?', a: 'Usuń plik i dodaj go ponownie w wymaganym miejscu.' },
      { q: 'Czy pliki PDF są wysyłane?', a: 'Nie. Dokumenty są wczytywane i łączone lokalnie w przeglądarce.' },
      { q: 'Czy zostaną zakładki i linki?', a: 'Treść stron jest zachowana, ale metadane i zaawansowane elementy PDF mogą się różnić.' },
    ],
  },
} satisfies Localized<ToolContent>;
