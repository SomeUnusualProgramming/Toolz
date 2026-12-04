import type { Localized, ToolContent } from '../../core/types';

export default {
  en: {
    title: 'Extract pages from PDF',
    description: 'Split a PDF and extract selected pages in your browser. Enter simple page ranges and download the new PDF locally.',
    h1: 'Split PDF',
    intro: 'Extract individual pages or ranges from a PDF without sending the file to a server.',
    steps: [
      'Choose the PDF you want to split.',
      'Enter a page range such as 1-3 or 1, 4-6.',
      'Extract the pages and download the resulting PDF.',
    ],
    faq: [
      { q: 'Which page range syntax works?', a: 'Use commas between selections and hyphens for ranges, for example 1-3, 5, 8-10.' },
      { q: 'What order will pages have?', a: 'Selected pages keep the order you specify in the range.' },
      { q: 'Is my PDF uploaded?', a: 'No. The PDF is opened and processed locally in your browser.' },
    ],
  },
  pl: {
    title: 'Dzielenie PDF i wyciąganie stron',
    description: 'Podziel PDF i wyodrębnij wybrane strony w przeglądarce. Wpisz zakres stron i pobierz nowy dokument lokalnie.',
    h1: 'Dzielenie PDF',
    intro: 'Wyodrębnij pojedyncze strony lub zakresy z PDF bez wysyłania pliku na serwer.',
    steps: [
      'Wybierz PDF, który chcesz podzielić.',
      'Wpisz zakres stron, np. 1-3 lub 1, 4-6.',
      'Wyodrębnij strony i pobierz nowy PDF.',
    ],
    faq: [
      { q: 'Jak zapisać zakres stron?', a: 'Oddziel wybory przecinkami, a zakresy określ myślnikiem, np. 1-3, 5, 8-10.' },
      { q: 'W jakiej kolejności będą strony?', a: 'Strony zostaną zachowane w kolejności podanej w zakresie.' },
      { q: 'Czy PDF jest wysyłany?', a: 'Nie. PDF jest otwierany i przetwarzany lokalnie w przeglądarce.' },
    ],
  },
  es: {
    title: 'Extraer páginas de un PDF',
    description: 'Divide un PDF y extrae las páginas seleccionadas en tu navegador. Indica rangos de páginas sencillos y descarga el nuevo PDF localmente.',
    h1: 'Dividir PDF',
    intro: 'Extrae páginas individuales o rangos de un PDF sin enviar el archivo a un servidor.',
    steps: [
      'Elige el PDF que quieres dividir.',
      'Introduce un rango de páginas, como 1-3 o 1, 4-6.',
      'Extrae las páginas y descarga el nuevo PDF.',
    ],
    faq: [
      { q: '¿Qué sintaxis de rango se admite?', a: 'Separa las selecciones con comas y usa guiones para los rangos, por ejemplo, 1-3, 5, 8-10.' },
      { q: '¿En qué orden aparecerán las páginas?', a: 'Las páginas seleccionadas mantienen el orden indicado en el rango.' },
      { q: '¿Se sube mi PDF?', a: 'No. El PDF se abre y procesa localmente en tu navegador.' },
    ],
  },
  fr: {
    title: 'Extraire des pages d’un PDF',
    description: 'Fractionnez un PDF et extrayez les pages choisies dans votre navigateur. Saisissez des plages simples et téléchargez le nouveau PDF localement.',
    h1: 'Fractionner un PDF',
    intro: 'Extrayez des pages ou des plages d’un PDF sans envoyer le fichier à un serveur.',
    steps: [
      'Choisissez le PDF à fractionner.',
      'Saisissez une plage de pages, par exemple 1-3 ou 1, 4-6.',
      'Extrayez les pages et téléchargez le nouveau PDF.',
    ],
    faq: [
      { q: 'Quelle syntaxe utiliser pour les plages ?', a: 'Séparez les sélections par des virgules et indiquez les plages avec un tiret, par exemple 1-3, 5, 8-10.' },
      { q: 'Dans quel ordre les pages apparaîtront-elles ?', a: 'Les pages sélectionnées conservent l’ordre indiqué dans la plage.' },
      { q: 'Mon PDF est-il envoyé ?', a: 'Non. Le PDF est ouvert et traité localement dans votre navigateur.' },
    ],
  },
} satisfies Localized<ToolContent>;
