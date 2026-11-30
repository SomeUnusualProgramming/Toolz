import type { Localized, ToolContent } from '../../core/types';

export default {
  en: {
    title: 'URL encode and decode online',
    description:
      'Percent-encode or decode URL query values in your browser. Safe for spaces, Unicode and reserved characters. Nothing is uploaded.',
    h1: 'URL encode & decode',
    intro: 'Turn text into a URL-safe component, or decode percent-encoded strings back to readable text.',
    steps: [
      'Paste the text or encoded string.',
      'Press Encode or Decode.',
      'Copy the result into your URL or code.',
    ],
    faq: [
      { q: 'Encode vs encodeURI?', a: 'This tool uses encodeURIComponent, which is correct for query values and path segments. It encodes characters like &, ?, and =.' },
      { q: 'Are plus signs decoded as spaces?', a: 'Yes when decoding, because many forms send spaces as +.' },
      { q: 'Is anything uploaded?', a: 'No. Encoding runs locally in your browser.' },
      { q: 'Why did decode fail?', a: 'Malformed percent sequences (for example %zz) cannot be decoded.' },
    ],
  },
  pl: {
    title: 'Kodowanie i dekodowanie URL online',
    description:
      'Koduj lub dekoduj wartości URL w przeglądarce. Bezpiecznie dla spacji, Unicode i znaków zastrzeżonych. Nic nie jest wysyłane.',
    h1: 'Kodowanie i dekodowanie URL',
    intro: 'Zamień tekst na bezpieczny fragment URL albo zdekoduj ciągi percent-encoding z powrotem do czytelnej postaci.',
    steps: [
      'Wklej tekst lub zakodowany ciąg.',
      'Naciśnij Koduj albo Dekoduj.',
      'Skopiuj wynik do URL lub kodu.',
    ],
    faq: [
      { q: 'Encode vs encodeURI?', a: 'To narzędzie używa encodeURIComponent — właściwego do wartości query i segmentów ścieżki. Koduje m.in. &, ? oraz =.' },
      { q: 'Czy plusy stają się spacjami?', a: 'Tak przy dekodowaniu, bo wiele formularzy wysyła spacje jako +.' },
      { q: 'Czy coś jest wysyłane?', a: 'Nie. Kodowanie działa lokalnie w przeglądarce.' },
      { q: 'Dlaczego dekodowanie się nie udało?', a: 'Błędne sekwencje percent (np. %zz) nie dają się zdekodować.' },
    ],
  },
} satisfies Localized<ToolContent>;
