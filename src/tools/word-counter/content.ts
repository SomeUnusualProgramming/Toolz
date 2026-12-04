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
  es: {
    title: 'Contador de palabras y caracteres en línea',
    description: 'Cuenta al instante palabras, caracteres, frases, párrafos y tiempo de lectura. Funciona en tu navegador: el texto nunca se sube.',
    h1: 'Contador de palabras y caracteres',
    intro: 'Pega cualquier texto para ver los recuentos en directo. Útil para ensayos, descripciones meta, publicaciones y subtítulos.',
    steps: [
      'Pega o escribe el texto en el cuadro.',
      'Consulta los recuentos de palabras, caracteres y otros datos.',
      'Borra el cuadro cuando termines: no se ha guardado nada.',
    ],
    faq: [
      { q: '¿Cómo se cuentan las palabras?', a: 'Las secuencias de letras y números cuentan como palabras. Las palabras con guiones o apóstrofos cuentan como una sola.' },
      { q: '¿En qué se basa el tiempo de lectura?', a: 'En unas 230 palabras por minuto, una estimación habitual para la lectura silenciosa. Con texto, se redondea al menos a un minuto.' },
      { q: '¿Se guarda mi texto?', a: 'No. El recuento se realiza en tu navegador y el texto no sale de tu dispositivo.' },
      { q: '¿Los espacios cuentan como caracteres?', a: 'Sí, en el total. También hay un recuento independiente sin espacios.' },
    ],
  },
  fr: {
    title: 'Compteur de mots et de caractères en ligne',
    description: 'Comptez instantanément les mots, caractères, phrases, paragraphes et le temps de lecture. Tout se passe dans votre navigateur : votre texte n’est jamais envoyé.',
    h1: 'Compteur de mots et de caractères',
    intro: 'Collez un texte pour afficher les statistiques en direct. Pratique pour les dissertations, descriptions meta, publications et légendes.',
    steps: [
      'Collez ou saisissez votre texte dans le champ.',
      'Consultez les nombres de mots, de caractères et les autres statistiques.',
      'Effacez le champ une fois terminé : rien n’a été enregistré.',
    ],
    faq: [
      { q: 'Comment les mots sont-ils comptés ?', a: 'Les suites de lettres et de chiffres comptent comme des mots. Les mots avec trait d’union ou apostrophe restent un seul mot.' },
      { q: 'Sur quoi repose le temps de lecture ?', a: 'Environ 230 mots par minute, une estimation courante de la lecture silencieuse. Pour tout texte, le résultat est arrondi à au moins une minute.' },
      { q: 'Mon texte est-il enregistré ?', a: 'Non. Le comptage se fait dans votre navigateur et le texte ne quitte pas votre appareil.' },
      { q: 'Les espaces comptent-ils comme des caractères ?', a: 'Oui dans le total. Un décompte séparé sans les espaces est également disponible.' },
    ],
  },
} satisfies Localized<ToolContent>;
