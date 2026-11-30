import type { Localized, ToolContent } from '../../core/types';

export default {
  en: {
    title: 'Word and character counter online',
    description:
      'Count words, characters, sentences, paragraphs and reading time instantly. Runs in your browser — your text is never uploaded.',
    h1: 'Word & character counter',
    intro: 'Paste any text and see live counts. Useful for essays, meta descriptions, tweets and captions.',
    steps: [
      'Paste or type your text into the box.',
      'Read the live counts for words, characters and more.',
      'Clear the box when you are done — nothing was saved.',
    ],
    faq: [
      { q: 'How are words counted?', a: 'Sequences of letters and numbers count as words. Hyphenated words and apostrophes stay as one word.' },
      { q: 'What is reading time based on?', a: 'About 230 words per minute, a common silent-reading estimate. It rounds up to at least one minute when there is any text.' },
      { q: 'Is my text stored?', a: 'No. Counting happens in your browser and the text never leaves your device.' },
      { q: 'Do spaces count as characters?', a: 'Yes in the total. There is a separate count without spaces.' },
    ],
  },
  pl: {
    title: 'Licznik słów i znaków online',
    description:
      'Licz słowa, znaki, zdania, akapity i czas czytania natychmiast. Działa w przeglądarce — tekst nie jest wysyłany.',
    h1: 'Licznik słów i znaków',
    intro: 'Wklej dowolny tekst i zobacz żywe liczniki. Przydatne do wypracowań, meta opisów i podpisów.',
    steps: [
      'Wklej lub wpisz tekst.',
      'Odczytaj na żywo liczby słów, znaków i pozostałe.',
      'Wyczyść pole, gdy skończysz — nic nie zostało zapisane.',
    ],
    faq: [
      { q: 'Jak liczone są słowa?', a: 'Ciągi liter i cyfr liczą się jako słowa. Wyrazy z łącznikiem i apostrofem zostają jednym słowem.' },
      { q: 'Skąd bierze się czas czytania?', a: 'Około 230 słów na minutę — typowe tempo cichego czytania. Przy dowolnym tekście zaokrągla w górę do co najmniej jednej minuty.' },
      { q: 'Czy tekst jest przechowywany?', a: 'Nie. Liczenie odbywa się w przeglądarce i tekst nie opuszcza urządzenia.' },
      { q: 'Czy spacje liczą się jako znaki?', a: 'Tak w sumie. Jest też osobny licznik bez spacji.' },
    ],
  },
} satisfies Localized<ToolContent>;
