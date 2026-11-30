import type { Localized, ToolContent } from '../../core/types';

export default {
  en: {
    title: 'Text line tools: sort, trim and remove duplicate lines',
    description: 'Clean up lists of text by trimming whitespace, removing blank or duplicate lines, sorting and reversing. Runs locally in your browser.',
    h1: 'Text line tools',
    intro: 'Apply useful cleanup operations to multi-line text. Combine trimming, blank-line removal, deduplication, sorting and reversing.',
    steps: [
      'Paste or type your text, with one item on each line.',
      'Select the line operations to apply.',
      'Copy the processed text or clear the input.',
    ],
    faq: [
      { q: 'Does sorting ignore letter case?', a: 'Yes. Sorting follows your selected language and ignores case; numbers in labels are sorted naturally.' },
      { q: 'Which duplicate is kept?', a: 'The first occurrence is kept. Enable trimming first if surrounding spaces should not distinguish lines.' },
      { q: 'Is my text uploaded?', a: 'No. All line processing happens in your browser.' },
    ],
  },
  pl: {
    title: 'Narzędzia do linii tekstu: sortowanie i usuwanie duplikatów',
    description: 'Porządkuj listy tekstu: przycinaj spacje, usuwaj puste i powtarzające się linie, sortuj i odwracaj kolejność. Działa lokalnie.',
    h1: 'Narzędzia do linii tekstu',
    intro: 'Porządkuj tekst wielowierszowy. Łącz przycinanie spacji, usuwanie pustych i powtarzających się linii, sortowanie oraz odwracanie.',
    steps: [
      'Wklej lub wpisz tekst, umieszczając każdy element w osobnej linii.',
      'Wybierz operacje, które chcesz wykonać.',
      'Skopiuj wynik albo wyczyść tekst.',
    ],
    faq: [
      { q: 'Czy sortowanie rozróżnia wielkość liter?', a: 'Nie. Sortowanie uwzględnia wybrany język, ale nie rozróżnia wielkości liter; liczby w nazwach sortuje naturalnie.' },
      { q: 'Który duplikat zostanie zachowany?', a: 'Zachowywane jest pierwsze wystąpienie. Włącz przycinanie spacji, jeśli nie mają one odróżniać linii.' },
      { q: 'Czy tekst jest wysyłany?', a: 'Nie. Wszystkie operacje na liniach odbywają się w przeglądarce.' },
    ],
  },
} satisfies Localized<ToolContent>;
