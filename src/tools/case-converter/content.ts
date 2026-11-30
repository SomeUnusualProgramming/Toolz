import type { Localized, ToolContent } from '../../core/types';

export default {
  en: {
    title: 'Case converter: lower, upper, title and alternating case',
    description:
      'Convert text to lowercase, UPPERCASE, Title Case, Sentence case, alternating or inverted case in your browser.',
    h1: 'Case converter',
    intro: 'Change the letter case of any text. Pick a mode and copy the result when it looks right.',
    steps: [
      'Paste or type your text.',
      'Choose lower, upper, title, sentence, alternating or inverse case.',
      'Copy the converted text.',
    ],
    faq: [
      { q: 'What is Title Case?', a: 'Each word starts with a capital letter. Small words are still capitalised here for predictability.' },
      { q: 'What is Sentence case?', a: 'The first letter of each sentence is capitalised; the rest stays lowercase.' },
      { q: 'Does it work with Polish characters?', a: 'Yes. Conversion uses Unicode-aware casing.' },
      { q: 'Is text uploaded?', a: 'No. Everything stays in your browser.' },
    ],
  },
  pl: {
    title: 'Zamiana wielkości liter online: małe, wielkie i naprzemienne',
    description:
      'Zamień tekst na małe litery, WIELKIE, Każde Słowo, Zdanie, naprzemienne lub odwrócone w przeglądarce.',
    h1: 'Zamiana wielkości liter',
    intro: 'Zmień wielkość liter w dowolnym tekście. Wybierz tryb i skopiuj wynik.',
    steps: [
      'Wklej lub wpisz tekst.',
      'Wybierz małe, wielkie, każde słowo, zdanie, naprzemiennie lub odwrócone.',
      'Skopiuj przekonwertowany tekst.',
    ],
    faq: [
      { q: 'Co to Title Case?', a: 'Każde słowo zaczyna się wielką literą. Krótkie słowa też — dla przewidywalności.' },
      { q: 'Co to Sentence case?', a: 'Pierwsza litera każdego zdania jest wielka; reszta zostaje mała.' },
      { q: 'Czy działa z polskimi znakami?', a: 'Tak. Konwersja używa Unicode.' },
      { q: 'Co robi tryb odwrócony?', a: 'Zmienia wielkie litery na małe, a małe na wielkie, pozostawiając znaki bez wielkości liter bez zmian.' },
      { q: 'Czy tekst jest wysyłany?', a: 'Nie. Wszystko zostaje w przeglądarce.' },
    ],
  },
} satisfies Localized<ToolContent>;
