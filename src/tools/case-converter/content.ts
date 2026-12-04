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
  es: {
    title: 'Cambiar mayúsculas y minúsculas: título, oración y más',
    description: 'Convierte texto a minúsculas, MAYÚSCULAS, estilo título, estilo oración, alternado o inverso en tu navegador.',
    h1: 'Conversor de mayúsculas y minúsculas',
    intro: 'Cambia el uso de mayúsculas de cualquier texto. Elige un modo y copia el resultado.',
    steps: [
      'Pega o escribe el texto.',
      'Elige minúsculas, mayúsculas, estilo título, oración, alternado o inverso.',
      'Copia el texto convertido.',
    ],
    faq: [
      { q: '¿Qué es el estilo título?', a: 'Cada palabra comienza con mayúscula. Aquí también se capitalizan las palabras cortas para que el resultado sea predecible.' },
      { q: '¿Qué es el estilo oración?', a: 'La primera letra de cada oración se escribe en mayúscula y el resto en minúscula.' },
      { q: '¿Funciona con caracteres acentuados?', a: 'Sí. La conversión tiene en cuenta Unicode.' },
      { q: '¿Se sube el texto?', a: 'No. Todo permanece en tu navegador.' },
    ],
  },
  fr: {
    title: 'Convertir la casse : minuscules, majuscules et titres',
    description: 'Convertissez le texte en minuscules, MAJUSCULES, casse de titre, casse de phrase, alternée ou inversée dans votre navigateur.',
    h1: 'Convertisseur de casse',
    intro: 'Modifiez la casse de n’importe quel texte. Choisissez un mode et copiez le résultat.',
    steps: [
      'Collez ou saisissez votre texte.',
      'Choisissez les minuscules, majuscules, la casse de titre ou de phrase, l’alternance ou l’inversion.',
      'Copiez le texte converti.',
    ],
    faq: [
      { q: 'Qu’est-ce que la casse de titre ?', a: 'Chaque mot commence par une majuscule. Les petits mots le sont aussi ici, pour un résultat prévisible.' },
      { q: 'Qu’est-ce que la casse de phrase ?', a: 'La première lettre de chaque phrase est en majuscule ; le reste demeure en minuscules.' },
      { q: 'Les caractères accentués sont-ils pris en charge ?', a: 'Oui. La conversion tient compte d’Unicode.' },
      { q: 'Le texte est-il envoyé ?', a: 'Non. Tout reste dans votre navigateur.' },
    ],
  },
} satisfies Localized<ToolContent>;
