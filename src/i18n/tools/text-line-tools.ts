import { defineMessages } from './define-messages';

export const T = defineMessages({
  en: {
    input: 'Input text',
    output: 'Processed text',
    trim: 'Trim whitespace on each line',
    removeEmpty: 'Remove empty lines',
    unique: 'Remove duplicate lines',
    sort: 'Sort lines A–Z',
    reverse: 'Reverse line order',
    copy: 'Copy',
    copied: 'Copied',
    clear: 'Clear',
    placeholder: 'Paste or type text…',
    copyError: 'Could not copy. Check clipboard permissions.',
  },
  pl: {
    input: 'Tekst wejściowy',
    output: 'Przetworzony tekst',
    trim: 'Usuń spacje z początku i końca linii',
    removeEmpty: 'Usuń puste linie',
    unique: 'Usuń powtarzające się linie',
    sort: 'Sortuj linie A–Z',
    reverse: 'Odwróć kolejność linii',
    copy: 'Kopiuj',
    copied: 'Skopiowano',
    clear: 'Wyczyść',
    placeholder: 'Wklej lub wpisz tekst…',
    copyError: 'Nie udało się skopiować. Sprawdź uprawnienia schowka.',
  },
  es: {
    input: 'Texto de entrada', output: 'Texto procesado', trim: 'Quitar espacios al principio y al final de cada línea',
    removeEmpty: 'Eliminar líneas vacías', unique: 'Eliminar líneas duplicadas', sort: 'Ordenar líneas A–Z',
    reverse: 'Invertir el orden de las líneas', copy: 'Copiar', copied: 'Copiado', clear: 'Borrar',
    placeholder: 'Pega o escribe texto…', copyError: 'No se pudo copiar. Comprueba los permisos del portapapeles.',
  },
  fr: {
    input: 'Texte source', output: 'Texte traité', trim: 'Supprimer les espaces au début et à la fin de chaque ligne',
    removeEmpty: 'Supprimer les lignes vides', unique: 'Supprimer les lignes en double', sort: 'Trier les lignes A–Z',
    reverse: 'Inverser l’ordre des lignes', copy: 'Copier', copied: 'Copié', clear: 'Effacer',
    placeholder: 'Collez ou saisissez du texte…', copyError: 'Impossible de copier. Vérifiez les autorisations du presse-papiers.',
  },
} as const);
