import type { Localized, ToolContent } from '../../core/types';

export default {
  en: {
    title: 'URL encode and decode online',
    description:
      'Percent-encode or decode URL query values in your browser. Safe for spaces, Unicode and reserved characters. Nothing is uploaded.',
    h1: 'URL encode & decode',
    intro: 'Turn text into a URL-safe component, or decode percent-encoded strings back to readable text.',
    steps: [
      'Paste the text or encoded string.',
      'Press Encode or Decode.',
      'Copy the result into your URL or code.',
    ],
    faq: [
      { q: 'Encode vs encodeURI?', a: 'This tool uses encodeURIComponent, which is correct for query values and path segments. It encodes characters like &, ?, and =.' },
      { q: 'Are plus signs decoded as spaces?', a: 'Yes when decoding, because many forms send spaces as +.' },
      { q: 'Is anything uploaded?', a: 'No. Encoding runs locally in your browser.' },
      { q: 'Why did decode fail?', a: 'Malformed percent sequences (for example %zz) cannot be decoded.' },
    ],
  },
  pl: {
    title: 'Kodowanie i dekodowanie URL online',
    description:
      'Koduj lub dekoduj wartości URL w przeglądarce. Bezpiecznie dla spacji, Unicode i znaków zastrzeżonych. Nic nie jest wysyłane.',
    h1: 'Kodowanie i dekodowanie URL',
    intro: 'Zamień tekst na bezpieczny fragment URL albo zdekoduj ciągi percent-encoding z powrotem do czytelnej postaci.',
    steps: [
      'Wklej tekst lub zakodowany ciąg.',
      'Naciśnij Koduj albo Dekoduj.',
      'Skopiuj wynik do URL lub kodu.',
    ],
    faq: [
      { q: 'Encode vs encodeURI?', a: 'To narzędzie używa encodeURIComponent — właściwego do wartości query i segmentów ścieżki. Koduje m.in. &, ? oraz =.' },
      { q: 'Czy plusy stają się spacjami?', a: 'Tak przy dekodowaniu, bo wiele formularzy wysyła spacje jako +.' },
      { q: 'Czy coś jest wysyłane?', a: 'Nie. Kodowanie działa lokalnie w przeglądarce.' },
      { q: 'Dlaczego dekodowanie się nie udało?', a: 'Błędne sekwencje percent (np. %zz) nie dają się zdekodować.' },
    ],
  },
  es: {
    title: 'Codificar y decodificar URL en línea',
    description: 'Codifica o decodifica valores de consulta URL en tu navegador. Admite espacios, Unicode y caracteres reservados. No se sube nada.',
    h1: 'Codificar y decodificar URL',
    intro: 'Convierte texto en un componente seguro para URL o decodifica cadenas porcentuales para volver a leerlas.',
    steps: [
      'Pega el texto o la cadena codificada.',
      'Pulsa Codificar o Decodificar.',
      'Copia el resultado en tu URL o código.',
    ],
    faq: [
      { q: '¿Codificar o encodeURI?', a: 'Esta herramienta utiliza encodeURIComponent, adecuado para valores de consulta y segmentos de ruta. Codifica caracteres como &, ? y =.' },
      { q: '¿Los signos más se decodifican como espacios?', a: 'Sí. Muchos formularios representan los espacios como +.' },
      { q: '¿Se sube algo?', a: 'No. La codificación se realiza localmente en tu navegador.' },
      { q: '¿Por qué ha fallado la decodificación?', a: 'Las secuencias porcentuales mal formadas (por ejemplo, %zz) no se pueden decodificar.' },
    ],
  },
  fr: {
    title: 'Encoder et décoder des URL en ligne',
    description: 'Encodez ou décodez les valeurs de requête d’URL dans votre navigateur. Les espaces, Unicode et caractères réservés sont pris en charge. Aucun envoi.',
    h1: 'Encoder et décoder des URL',
    intro: 'Transformez du texte en composant compatible avec une URL ou décodez des chaînes encodées en pourcentage.',
    steps: [
      'Collez le texte ou la chaîne encodée.',
      'Cliquez sur Encoder ou Décoder.',
      'Copiez le résultat dans votre URL ou votre code.',
    ],
    faq: [
      { q: 'Encoder ou encodeURI ?', a: 'Cet outil utilise encodeURIComponent, adapté aux valeurs de requête et aux segments de chemin. Il encode notamment &, ? et =.' },
      { q: 'Les signes plus sont-ils décodés comme des espaces ?', a: 'Oui, car de nombreux formulaires représentent les espaces par +.' },
      { q: 'Des données sont-elles envoyées ?', a: 'Non. L’encodage s’effectue localement dans votre navigateur.' },
      { q: 'Pourquoi le décodage a-t-il échoué ?', a: 'Les séquences de pourcentage mal formées (par exemple %zz) ne peuvent pas être décodées.' },
    ],
  },
} satisfies Localized<ToolContent>;
