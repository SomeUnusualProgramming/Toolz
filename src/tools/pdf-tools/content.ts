import type { Localized, ToolContent } from '../../core/types';

export default {
  en: {
    title: 'PDF tools: merge, reorder, extract pages and convert images',
    description: 'Merge PDF files, reorder or extract pages, and convert images into a PDF locally in your browser.',
    h1: 'PDF tools',
    intro: 'Handle common PDF tasks from one tool: merge documents, choose a page order or extract selected pages, and make PDFs from images.',
    steps: [
      'Choose the PDF task and add the matching files.',
      'Set a page list when reordering or extracting pages.',
      'Run the task and download the resulting PDF.',
    ],
    faq: [
      { q: 'Are my files uploaded?', a: 'No. PDF processing runs locally in your browser.' },
      { q: 'How do I reorder or extract pages?', a: 'Enter page numbers separated by commas. Use ranges such as 1-3. Reorder mode requires every page exactly once.' },
    ],
  },
  pl: {
    title: 'Narzędzia PDF: łączenie, kolejność i wyodrębnianie stron',
    description: 'Łącz pliki PDF, zmieniaj kolejność lub wyodrębniaj strony oraz twórz PDF-y z obrazów lokalnie w przeglądarce.',
    h1: 'Narzędzia PDF',
    intro: 'Najczęstsze zadania PDF w jednym narzędziu: łączenie dokumentów, wybór kolejności lub wyodrębnienie stron i tworzenie PDF-ów z obrazów.',
    steps: [
      'Wybierz zadanie PDF i dodaj odpowiednie pliki.',
      'Przy zmianie kolejności lub wyodrębnianiu wpisz listę stron.',
      'Uruchom zadanie i pobierz gotowy PDF.',
    ],
    faq: [
      { q: 'Czy moje pliki są wysyłane?', a: 'Nie. Pliki PDF są przetwarzane lokalnie w przeglądarce.' },
      { q: 'Jak zmienić kolejność lub wyodrębnić strony?', a: 'Wpisz numery stron oddzielone przecinkami. Możesz używać zakresów, np. 1-3. Zmiana kolejności wymaga podania każdej strony dokładnie raz.' },
    ],
  },
} satisfies Localized<ToolContent>;
