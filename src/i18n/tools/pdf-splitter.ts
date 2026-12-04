import { defineMessages } from './define-messages';

export const T = defineMessages({
  en: {
    choose: 'Choose PDF',
    pages: 'Page count',
    singlePage: 'This PDF has 1 page.',
    from: 'From page',
    to: 'To page',
    range: 'Selected range',
    extract: 'Extract pages',
    invalidRange: 'Check the range. Pages must be positive and exist in this PDF.',
    readError: 'Could not read this PDF.',
    done: 'The extracted PDF is ready.',
  },
  pl: {
    choose: 'Wybierz PDF',
    pages: 'Liczba stron',
    singlePage: 'Ten plik PDF ma 1 stronę.',
    from: 'Od strony',
    to: 'Do strony',
    range: 'Wybrany zakres',
    extract: 'Wyodrębnij strony',
    invalidRange: 'Sprawdź zakres. Numery stron muszą być dodatnie i istnieć w tym PDF.',
    readError: 'Nie udało się odczytać tego PDF.',
    done: 'Wyodrębniony PDF jest gotowy.',
  },
  es: {
    choose: 'Elegir PDF', pages: 'Número de páginas', singlePage: 'Este PDF tiene 1 página.',
    from: 'Desde la página', to: 'Hasta la página', range: 'Rango seleccionado',
    extract: 'Extraer páginas', invalidRange: 'Comprueba el rango. Las páginas deben ser positivas y existir en este PDF.',
    readError: 'No se pudo leer este PDF.', done: 'El PDF extraído está listo.',
  },
  fr: {
    choose: 'Choisir un PDF', pages: 'Nombre de pages', singlePage: 'Ce PDF contient 1 page.',
    from: 'De la page', to: 'À la page', range: 'Plage sélectionnée',
    extract: 'Extraire les pages', invalidRange: 'Vérifiez la plage. Les pages doivent être positives et exister dans ce PDF.',
    readError: 'Impossible de lire ce PDF.', done: 'Le PDF extrait est prêt.',
  },
} as const);
