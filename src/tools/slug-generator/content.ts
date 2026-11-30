import type { Localized, ToolContent } from '../../core/types';

export default {
  en: {
    title: 'Slug generator for clean, SEO-friendly URLs',
    description: 'Create readable URL slugs from titles and text. Choose hyphens or underscores; everything runs locally in your browser.',
    h1: 'Slug generator',
    intro: 'Turn a title into a clean URL segment. Accented letters are normalized, punctuation is removed and word separators are consistent.',
    steps: [
      'Type or paste a title.',
      'Choose hyphens or underscores between words.',
      'Copy the generated slug.',
    ],
    faq: [
      { q: 'What is a URL slug?', a: 'A slug is the readable part of a URL that identifies a page, usually based on its title.' },
      { q: 'Are accented characters supported?', a: 'Common accented Latin characters are normalized to their plain-letter equivalents, including Polish letters.' },
      { q: 'Is my text uploaded?', a: 'No. The slug is generated entirely in your browser.' },
    ],
  },
  pl: {
    title: 'Generator slugów do czytelnych adresów URL',
    description: 'Twórz czytelne slugi z tytułów i tekstów. Wybierz myślnik lub podkreślenie; wszystko działa lokalnie w przeglądarce.',
    h1: 'Generator slugów',
    intro: 'Zamień tytuł na czytelny fragment adresu URL. Polskie znaki są upraszczane, interpunkcja usuwana, a separatory ujednolicane.',
    steps: [
      'Wpisz lub wklej tytuł.',
      'Wybierz myślnik albo podkreślenie między wyrazami.',
      'Skopiuj wygenerowany slug.',
    ],
    faq: [
      { q: 'Czym jest slug?', a: 'Slug to czytelna część adresu URL identyfikująca stronę, zwykle utworzona na podstawie jej tytułu.' },
      { q: 'Czy polskie znaki są obsługiwane?', a: 'Tak. Polskie i inne typowe znaki diakrytyczne są zamieniane na podstawowe litery.' },
      { q: 'Czy tekst jest wysyłany?', a: 'Nie. Slug powstaje w całości w przeglądarce.' },
    ],
  },
} satisfies Localized<ToolContent>;
