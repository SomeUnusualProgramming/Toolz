import type { Localized, ToolContent } from '../../core/types';

export default {
  en: {
    title: 'Convert CSV to JSON and JSON to CSV online',
    description:
      'Convert CSV, TSV and simple Markdown tables to JSON, or turn a JSON array of objects back into CSV. Everything runs in your browser.',
    h1: 'CSV and JSON converter',
    intro: 'Paste or choose a file, inspect a table preview, adjust parsing options, and convert in either direction.',
    steps: [
      'Choose CSV → JSON or JSON → CSV, then paste data or select a file.',
      'Set a separator and optional parsing rules.',
      'Convert, copy the result or download it.',
    ],
    faq: [
      { q: 'Is my data uploaded?', a: 'No. Parsing and conversion run entirely in your browser.' },
      { q: 'What does Auto separator do?', a: 'It checks the first non-empty line and picks comma, semicolon or tab outside quotes.' },
      { q: 'How does CSV become JSON?', a: 'The first row supplies object keys; each following row becomes one object.' },
      { q: 'Can I convert JSON back?', a: 'Yes. Choose JSON → CSV and provide an array of objects.' },
    ],
  },
  pl: {
    title: 'Konwerter CSV na JSON i JSON na CSV online',
    description:
      'Konwertuj CSV, TSV i proste tabele Markdown na JSON lub zamień tablicę obiektów JSON z powrotem na CSV. Wszystko działa w przeglądarce.',
    h1: 'Konwerter CSV i JSON',
    intro: 'Wklej dane lub wybierz plik, podejrzyj tabelę, ustaw opcje parsowania i konwertuj w obie strony.',
    steps: [
      'Wybierz CSV → JSON lub JSON → CSV, a następnie wklej dane albo wybierz plik.',
      'Ustaw separator i opcjonalne reguły parsowania.',
      'Konwertuj, skopiuj wynik lub pobierz plik.',
    ],
    faq: [
      { q: 'Czy dane są wysyłane?', a: 'Nie. Parsowanie i konwersja działają wyłącznie w przeglądarce.' },
      { q: 'Co robi automatyczny separator?', a: 'Sprawdza pierwszy niepusty wiersz i wybiera przecinek, średnik albo tabulator poza cudzysłowami.' },
      { q: 'Jak CSV zamienia się w JSON?', a: 'Pierwszy wiersz staje się kluczami obiektów, a każdy kolejny wiersz — osobnym obiektem.' },
      { q: 'Czy można zamienić JSON z powrotem?', a: 'Tak. Wybierz JSON → CSV i podaj tablicę obiektów.' },
    ],
  },
} satisfies Localized<ToolContent>;
