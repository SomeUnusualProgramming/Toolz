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
  es: {
    title: 'Generador de slugs para URL claras y optimizadas para SEO',
    description: 'Crea slugs legibles para URL a partir de títulos y textos. Elige guiones o guiones bajos; todo se procesa localmente en tu navegador.',
    h1: 'Generador de slugs',
    intro: 'Convierte un título en un segmento de URL limpio. Normaliza los caracteres acentuados, elimina la puntuación y unifica los separadores.',
    steps: [
      'Escribe o pega un título.',
      'Elige guiones o guiones bajos entre las palabras.',
      'Copia el slug generado.',
    ],
    faq: [
      { q: '¿Qué es un slug de URL?', a: 'Es la parte legible de una URL que identifica una página y suele basarse en su título.' },
      { q: '¿Se admiten caracteres acentuados?', a: 'Los caracteres latinos acentuados habituales se normalizan a sus equivalentes sin acento.' },
      { q: '¿Se sube mi texto?', a: 'No. El slug se genera íntegramente en tu navegador.' },
    ],
  },
  fr: {
    title: 'Générateur de slugs pour URL claires et SEO',
    description: 'Créez des slugs lisibles à partir de titres et de textes. Choisissez des tirets ou des tirets bas ; tout est traité localement dans votre navigateur.',
    h1: 'Générateur de slugs',
    intro: 'Transformez un titre en segment d’URL lisible. Les lettres accentuées sont normalisées, la ponctuation supprimée et les séparateurs uniformisés.',
    steps: [
      'Saisissez ou collez un titre.',
      'Choisissez des tirets ou des tirets bas entre les mots.',
      'Copiez le slug généré.',
    ],
    faq: [
      { q: 'Qu’est-ce qu’un slug d’URL ?', a: 'C’est la partie lisible d’une URL qui identifie une page, généralement à partir de son titre.' },
      { q: 'Les caractères accentués sont-ils pris en charge ?', a: 'Les caractères latins accentués courants sont normalisés en leurs équivalents sans accent.' },
      { q: 'Mon texte est-il envoyé ?', a: 'Non. Le slug est généré entièrement dans votre navigateur.' },
    ],
  },
} satisfies Localized<ToolContent>;
