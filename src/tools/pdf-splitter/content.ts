import type { Localized, ToolContent } from '../../core/types';

export default {
  en: {
    title: 'Extract pages from PDF',
    description: 'Split a PDF and extract selected pages in your browser. Enter simple page ranges and download the new PDF locally.',
    h1: 'Split PDF',
    intro: 'Extract individual pages or ranges from a PDF without sending the file to a server.',
    steps: [
      'Choose the PDF you want to split.',
      'Enter a page range such as 1-3 or 1, 4-6.',
      'Extract the pages and download the resulting PDF.',
    ],
    faq: [
      { q: 'Which page range syntax works?', a: 'Use commas between selections and hyphens for ranges, for example 1-3, 5, 8-10.' },
      { q: 'What order will pages have?', a: 'Selected pages keep the order you specify in the range.' },
      { q: 'Is my PDF uploaded?', a: 'No. The PDF is opened and processed locally in your browser.' },
    ],
  },
  pl: {
    title: 'Dzielenie PDF i wyciąganie stron',
    description: 'Podziel PDF i wyodrębnij wybrane strony w przeglądarce. Wpisz zakres stron i pobierz nowy dokument lokalnie.',
    h1: 'Dzielenie PDF',
    intro: 'Wyodrębnij pojedyncze strony lub zakresy z PDF bez wysyłania pliku na serwer.',
    steps: [
      'Wybierz PDF, który chcesz podzielić.',
      'Wpisz zakres stron, np. 1-3 lub 1, 4-6.',
      'Wyodrębnij strony i pobierz nowy PDF.',
    ],
    faq: [
      { q: 'Jak zapisać zakres stron?', a: 'Oddziel wybory przecinkami, a zakresy określ myślnikiem, np. 1-3, 5, 8-10.' },
      { q: 'W jakiej kolejności będą strony?', a: 'Strony zostaną zachowane w kolejności podanej w zakresie.' },
      { q: 'Czy PDF jest wysyłany?', a: 'Nie. PDF jest otwierany i przetwarzany lokalnie w przeglądarce.' },
    ],
  },
} satisfies Localized<ToolContent>;
