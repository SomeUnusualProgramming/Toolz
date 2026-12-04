import { defineMessages } from './define-messages';

export const T = defineMessages({
  en: {
    input: 'Your text',
    placeholder: 'Paste or type text…',
    chars: 'Characters',
    charsNo: 'Characters (no spaces)',
    words: 'Words',
    sentences: 'Sentences',
    paragraphs: 'Paragraphs',
    lines: 'Lines',
    reading: 'Reading time',
    minutes: '{n} min',
    clear: 'Clear',
  },
  pl: {
    input: 'Twój tekst',
    placeholder: 'Wklej lub wpisz tekst…',
    chars: 'Znaki',
    charsNo: 'Znaki (bez spacji)',
    words: 'Słowa',
    sentences: 'Zdania',
    paragraphs: 'Akapity',
    lines: 'Linie',
    reading: 'Czas czytania',
    minutes: '{n} min',
    clear: 'Wyczyść',
  },
  es: {
    input: 'Tu texto', placeholder: 'Pega o escribe texto…', chars: 'Caracteres', charsNo: 'Caracteres (sin espacios)',
    words: 'Palabras', sentences: 'Frases', paragraphs: 'Párrafos', lines: 'Líneas',
    reading: 'Tiempo de lectura', minutes: '{n} min', clear: 'Borrar',
  },
  fr: {
    input: 'Votre texte', placeholder: 'Collez ou saisissez du texte…', chars: 'Caractères', charsNo: 'Caractères (sans espaces)',
    words: 'Mots', sentences: 'Phrases', paragraphs: 'Paragraphes', lines: 'Lignes',
    reading: 'Temps de lecture', minutes: '{n} min', clear: 'Effacer',
  },
} as const);
