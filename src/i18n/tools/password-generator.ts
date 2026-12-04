import { defineMessages } from './define-messages';

export const T = defineMessages({
  en: {
    length: 'Length', count: 'Number of passwords', uppercase: 'Uppercase', lowercase: 'Lowercase', numbers: 'Numbers',
    symbols: 'Punctuation and symbols', ambiguous: 'Exclude ambiguous characters', generate: 'Generate passwords',
    copy: 'Copy all', copied: 'Copied', strength: 'Estimated strength', bits: 'bits',
    allowed: 'Allowed characters (optional; replaces character types)',
    required: 'Characters that must appear', forbidden: 'Characters that must not appear',
    copyOne: 'Copy', error: 'Choose a character type or enter allowed characters.',
    genericError: 'The character rules conflict. Check the allowed, required and forbidden characters.',
  },
  pl: {
    length: 'Długość', count: 'Liczba haseł', uppercase: 'Wielkie litery', lowercase: 'Małe litery', numbers: 'Cyfry',
    symbols: 'Znaki interpunkcyjne i specjalne', ambiguous: 'Wyklucz podobne znaki', generate: 'Generuj hasła',
    copy: 'Kopiuj wszystkie', copied: 'Skopiowano', strength: 'Szacowana siła', bits: 'bitów',
    allowed: 'Dozwolone znaki (opcjonalnie; zastępują wybrane rodzaje)',
    required: 'Znaki, które muszą wystąpić', forbidden: 'Znaki, które nie mogą wystąpić',
    copyOne: 'Kopiuj', error: 'Wybierz rodzaj znaków albo wpisz dozwolone znaki.',
    genericError: 'Reguły znaków są sprzeczne. Sprawdź dozwolone, wymagane i wykluczone znaki.',
  },
  es: {
    length: 'Longitud', count: 'Número de contraseñas', uppercase: 'Mayúsculas', lowercase: 'Minúsculas', numbers: 'Números',
    symbols: 'Puntuación y símbolos', ambiguous: 'Excluir caracteres ambiguos', generate: 'Generar contraseñas',
    copy: 'Copiar todas', copied: 'Copiado', strength: 'Seguridad estimada', bits: 'bits',
    allowed: 'Caracteres permitidos (opcional; sustituyen los tipos de caracteres)',
    required: 'Caracteres obligatorios', forbidden: 'Caracteres prohibidos',
    copyOne: 'Copiar', error: 'Elige un tipo de carácter o introduce caracteres permitidos.',
    genericError: 'Las reglas de caracteres son incompatibles. Revisa los caracteres permitidos, obligatorios y prohibidos.',
  },
  fr: {
    length: 'Longueur', count: 'Nombre de mots de passe', uppercase: 'Majuscules', lowercase: 'Minuscules', numbers: 'Chiffres',
    symbols: 'Ponctuation et symboles', ambiguous: 'Exclure les caractères ambigus', generate: 'Générer des mots de passe',
    copy: 'Tout copier', copied: 'Copié', strength: 'Robustesse estimée', bits: 'bits',
    allowed: 'Caractères autorisés (facultatif ; remplace les types de caractères)',
    required: 'Caractères obligatoires', forbidden: 'Caractères interdits',
    copyOne: 'Copier', error: 'Choisissez un type de caractère ou saisissez des caractères autorisés.',
    genericError: 'Les règles de caractères sont incompatibles. Vérifiez les caractères autorisés, obligatoires et interdits.',
  },
} as const);
