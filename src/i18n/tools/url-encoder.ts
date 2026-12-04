import { defineMessages } from './define-messages';

export const T = defineMessages({
  en: {
    input: 'Input',
    output: 'Output',
    encode: 'Encode',
    decode: 'Decode',
    copy: 'Copy',
    copied: 'Copied',
    clear: 'Clear',
    placeholder: 'Paste or type text…',
    bad: 'Could not decode this string.',
  },
  pl: {
    input: 'Wejście',
    output: 'Wyjście',
    encode: 'Koduj',
    decode: 'Dekoduj',
    copy: 'Kopiuj',
    copied: 'Skopiowano',
    clear: 'Wyczyść',
    placeholder: 'Wklej lub wpisz tekst…',
    bad: 'Nie udało się zdekodować tego ciągu.',
  },
  es: {
    input: 'Entrada', output: 'Salida', encode: 'Codificar', decode: 'Decodificar',
    copy: 'Copiar', copied: 'Copiado', clear: 'Borrar', placeholder: 'Pega o escribe texto…',
    bad: 'No se pudo decodificar esta cadena.',
  },
  fr: {
    input: 'Entrée', output: 'Résultat', encode: 'Encoder', decode: 'Décoder',
    copy: 'Copier', copied: 'Copié', clear: 'Effacer', placeholder: 'Collez ou saisissez du texte…',
    bad: 'Impossible de décoder cette chaîne.',
  },
} as const);
