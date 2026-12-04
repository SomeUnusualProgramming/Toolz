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
  es: {
    title: 'Generador de contraseñas seguras en línea',
    description: 'Genera contraseñas seguras localmente. Elige la longitud, la cantidad y los grupos de caracteres, además de caracteres permitidos, obligatorios o prohibidos.',
    h1: 'Generador de contraseñas',
    intro: 'Genera contraseñas únicas localmente con la API criptográfica del navegador. No se sube nada.',
    steps: [
      'Elige una longitud, una cantidad y las reglas de caracteres.',
      'Genera las contraseñas y consulta su nivel de seguridad estimado.',
      'Copia un resultado o todos a la vez.',
    ],
    faq: [
      { q: '¿Cómo se genera la contraseña?', a: 'Utiliza el generador criptográficamente seguro del navegador y garantiza al menos un carácter de cada tipo seleccionado.' },
      { q: '¿Para qué sirven los caracteres permitidos?', a: 'Si se especifica una lista, sustituye a los grupos seleccionados. Los caracteres obligatorios deben estar en ella y no estar prohibidos.' },
      { q: '¿Se guarda o envía mi contraseña?', a: 'No. La generación se realiza íntegramente en tu dispositivo y esta herramienta no sube ni guarda contraseñas.' },
      { q: '¿Qué longitud debería elegir?', a: 'Una longitud de 16 caracteres o más es un valor práctico para la mayoría de las cuentas. Usa contraseñas más largas para cuentas importantes o cuando sea necesario.' },
    ],
  },
  fr: {
    title: 'Générateur de mots de passe robustes en ligne',
    description: 'Générez des mots de passe sécurisés localement. Choisissez longueur, nombre et types de caractères, ainsi que les caractères autorisés, obligatoires ou interdits.',
    h1: 'Générateur de mots de passe',
    intro: 'Générez des mots de passe uniques localement à l’aide de l’API cryptographique du navigateur. Aucun envoi.',
    steps: [
      'Choisissez une longueur, un nombre et les règles de caractères.',
      'Générez les mots de passe et consultez leur niveau de sécurité estimé.',
      'Copiez un résultat ou tous les résultats à la fois.',
    ],
    faq: [
      { q: 'Comment le mot de passe est-il généré ?', a: 'Il utilise le générateur aléatoire cryptographique du navigateur et garantit au moins un caractère de chaque type sélectionné.' },
      { q: 'À quoi servent les caractères autorisés ?', a: 'Si elle est définie, la liste personnalisée remplace les groupes sélectionnés. Les caractères obligatoires doivent s’y trouver et ne pas être interdits.' },
      { q: 'Mon mot de passe est-il enregistré ou envoyé ?', a: 'Non. La génération se fait entièrement sur votre appareil ; cet outil n’envoie ni n’enregistre aucun mot de passe.' },
      { q: 'Quelle longueur choisir ?', a: 'Une longueur d’au moins 16 caractères est un choix pratique pour la plupart des comptes. Utilisez des mots de passe plus longs pour les comptes importants ou si nécessaire.' },
    ],
  },
} satisfies Localized<ToolContent>;
