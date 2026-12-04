import { defineMessages } from './define-messages';

export const T = defineMessages({
  en: {
    category: 'Unit type',
    value: 'Value',
    decrease: 'Decrease value',
    increase: 'Increase value',
    from: 'From',
    to: 'To',
    swap: 'Swap units',
    result: 'Result',
    invalid: 'Enter a valid number and a temperature at or above absolute zero.',
  },
  pl: {
    category: 'Rodzaj jednostki',
    value: 'Wartość',
    decrease: 'Zmniejsz wartość',
    increase: 'Zwiększ wartość',
    from: 'Z',
    to: 'Na',
    swap: 'Zamień jednostki',
    result: 'Wynik',
    invalid: 'Wpisz poprawną liczbę i temperaturę nie niższą niż zero bezwzględne.',
  },
  es: {
    category: 'Tipo de unidad', value: 'Valor', decrease: 'Reducir el valor', increase: 'Aumentar el valor',
    from: 'De', to: 'A', swap: 'Intercambiar unidades', result: 'Resultado',
    invalid: 'Introduce un número válido y una temperatura igual o superior al cero absoluto.',
  },
  fr: {
    category: 'Type d’unité', value: 'Valeur', decrease: 'Diminuer la valeur', increase: 'Augmenter la valeur',
    from: 'De', to: 'À', swap: 'Inverser les unités', result: 'Résultat',
    invalid: 'Saisissez un nombre valide et une température supérieure ou égale au zéro absolu.',
  },
} as const);
