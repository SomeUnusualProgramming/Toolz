import { defineMessages } from './define-messages';

export const T = defineMessages({
  en: {
    input: 'Title or text',
    placeholder: 'Paste or type text…',
    separator: 'Word separator',
    hyphen: 'Hyphen (-)',
    underscore: 'Underscore (_)',
    result: 'URL-friendly slug',
    copy: 'Copy',
    copied: 'Copied',
    clear: 'Clear',
    copyError: 'Could not copy. Check clipboard permissions.',
  },
  pl: {
    input: 'Tytuł lub tekst',
    placeholder: 'Wklej lub wpisz tekst…',
    separator: 'Separator wyrazów',
    hyphen: 'Myślnik (-)',
    underscore: 'Podkreślenie (_)',
    result: 'Slug przyjazny adresom URL',
    copy: 'Kopiuj',
    copied: 'Skopiowano',
    clear: 'Wyczyść',
    copyError: 'Nie udało się skopiować. Sprawdź uprawnienia schowka.',
  },
  es: {
    input: 'Título o texto', placeholder: 'Pega o escribe texto…', separator: 'Separador de palabras',
    hyphen: 'Guion (-)', underscore: 'Guion bajo (_)', result: 'Slug compatible con URL',
    copy: 'Copiar', copied: 'Copiado', clear: 'Borrar',
    copyError: 'No se pudo copiar. Comprueba los permisos del portapapeles.',
  },
  fr: {
    input: 'Titre ou texte', placeholder: 'Collez ou saisissez du texte…', separator: 'Séparateur de mots',
    hyphen: 'Tiret (-)', underscore: 'Tiret bas (_)', result: 'Slug compatible avec les URL',
    copy: 'Copier', copied: 'Copié', clear: 'Effacer',
    copyError: 'Impossible de copier. Vérifiez les autorisations du presse-papiers.',
  },
} as const);
