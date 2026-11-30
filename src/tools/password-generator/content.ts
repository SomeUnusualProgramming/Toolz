import type { Localized, ToolContent } from '../../core/types';

export default {
  en: {
    title: 'Strong password generator online',
    description: 'Generate secure passwords locally. Choose length, count, character groups and custom allowed, required or forbidden characters.',
    h1: 'Password generator',
    intro: 'Generate unique passwords locally with your browser crypto API. Nothing is uploaded.',
    steps: [
      'Choose a length, quantity and character rules.',
      'Generate passwords and review the estimated strength.',
      'Copy one result or all results together.',
    ],
    faq: [
      { q: 'How is the password generated?', a: 'It uses the browser cryptographically secure random number generator and guarantees at least one character from every selected character type.' },
      { q: 'What does Allowed characters do?', a: 'When set, the custom list replaces the selected character groups. Required characters must be in that list and not forbidden.' },
      { q: 'Is my password stored or sent anywhere?', a: 'No. Password generation happens entirely on your device and no password is uploaded or saved by this tool.' },
      { q: 'What length should I use?', a: 'A length of 16 characters or more is a practical default for most accounts. Use longer passwords for important accounts or when required.' },
    ],
  },
  pl: {
    title: 'Generator mocnych haseł online',
    description: 'Generuj bezpieczne hasła lokalnie. Ustaw długość, liczbę haseł oraz dozwolone, wymagane i wykluczone znaki.',
    h1: 'Generator haseł',
    intro: 'Generuj losowe hasła lokalnie w przeglądarce. Twoje hasła nigdy nie są wysyłane.',
    steps: [
      'Wybierz długość, liczbę haseł i reguły znaków.',
      'Wygeneruj hasła i sprawdź szacowaną siłę.',
      'Skopiuj pojedyncze hasło lub wszystkie naraz.',
    ],
    faq: [
      { q: 'Jak generowane jest hasło?', a: 'Narzędzie korzysta z kryptograficznie bezpiecznego generatora liczb przeglądarki i gwarantuje co najmniej jeden znak z każdego wybranego rodzaju.' },
      { q: 'Co robi pole Dozwolone znaki?', a: 'Wpisana lista zastępuje wybrane rodzaje znaków. Wymagane znaki muszą znajdować się na tej liście i nie mogą być wykluczone.' },
      { q: 'Czy moje hasło jest przechowywane lub wysyłane?', a: 'Nie. Generowanie odbywa się całkowicie na Twoim urządzeniu. Narzędzie nie wysyła ani nie zapisuje hasła.' },
      { q: 'Jakiej długości hasła powinienem używać?', a: 'Co najmniej 16 znaków to praktyczny standard dla większości kont. Do ważnych kont używaj dłuższych haseł lub tyle, ile wymagany serwis.' },
    ],
  },
} satisfies Localized<ToolContent>;
