import { defineMessages } from './define-messages';

export const T = defineMessages({
  en: {
    input: 'JSON',
    output: 'Output',
    indent: 'Indent',
    format: 'Beautify',
    minify: 'Minify',
    clear: 'Clear',
    copy: 'Copy',
    copied: 'Copied',
    ok: 'Valid JSON',
    empty: 'Paste JSON to format or validate it.',
  },
  pl: {
    input: 'JSON',
    output: 'Wynik',
    indent: 'Wcięcie',
    format: 'Upiększ',
    minify: 'Minifikuj',
    clear: 'Wyczyść',
    copy: 'Kopiuj',
    copied: 'Skopiowano',
    ok: 'Poprawny JSON',
    empty: 'Wklej JSON, aby go sformatować lub sprawdzić.',
  },
  es: {
    input: 'JSON', output: 'Resultado', indent: 'Sangría', format: 'Embellecer', minify: 'Minificar',
    clear: 'Borrar', copy: 'Copiar', copied: 'Copiado', ok: 'JSON válido',
    empty: 'Pega JSON para darle formato o validarlo.',
  },
  fr: {
    input: 'JSON', output: 'Résultat', indent: 'Indentation', format: 'Embellir', minify: 'Minifier',
    clear: 'Effacer', copy: 'Copier', copied: 'Copié', ok: 'JSON valide',
    empty: 'Collez du JSON pour le formater ou le valider.',
  },
} as const);
