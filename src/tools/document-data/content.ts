import type { Localized, ToolContent } from '../../core/types';

export default {
  en: {
    title: 'Document and data tools: CSV, JSON, PDF and EPUB',
    description: 'Convert CSV to JSON, format JSON, export CSV or JSON to PDF, and turn TXT, Markdown or HTML into EPUB.',
    h1: 'Document & data tools',
    intro: 'Work with common data and document formats in one place. Paste content, choose an operation and download the result.',
    steps: [
      'Choose an operation and enter or paste your content.',
      'Set the source format and conversion options.',
      'Convert locally and download the result.',
    ],
    faq: [
      { q: 'Are my documents uploaded?', a: 'No. The conversions run locally in your browser.' },
      { q: 'Can I convert Markdown or HTML to EPUB?', a: 'Yes. Choose the TXT/Markdown/HTML to EPUB operation and select the source format.' },
    ],
  },
  pl: {
    title: 'Narzędzia dokumentów i danych: CSV, JSON, PDF i EPUB',
    description: 'Konwertuj CSV na JSON, formatuj JSON, eksportuj CSV lub JSON do PDF oraz zamieniaj TXT, Markdown i HTML na EPUB.',
    h1: 'Dokumenty i dane',
    intro: 'Obsługuj popularne formaty danych i dokumentów w jednym miejscu. Wklej treść, wybierz operację i pobierz wynik.',
    steps: [
      'Wybierz operację i wpisz lub wklej dane.',
      'Ustaw format źródłowy i opcje konwersji.',
      'Konwertuj lokalnie i pobierz wynik.',
    ],
    faq: [
      { q: 'Czy dokumenty są wysyłane?', a: 'Nie. Konwersje odbywają się lokalnie w przeglądarce.' },
      { q: 'Czy można zamienić Markdown lub HTML na EPUB?', a: 'Tak. Wybierz konwersję TXT/Markdown/HTML do EPUB i ustaw format źródłowy.' },
    ],
  },
  es: {
    title: 'Herramientas para documentos y datos: CSV, JSON, PDF y EPUB',
    description: 'Convierte CSV a JSON, da formato a JSON, exporta CSV o JSON a PDF y transforma TXT, Markdown o HTML en EPUB.',
    h1: 'Herramientas para documentos y datos',
    intro: 'Trabaja con formatos habituales de datos y documentos en un solo lugar. Pega el contenido, elige una operación y descarga el resultado.',
    steps: [
      'Elige una operación e introduce o pega el contenido.',
      'Configura el formato de origen y las opciones de conversión.',
      'Convierte localmente y descarga el resultado.',
    ],
    faq: [
      { q: '¿Se suben mis documentos?', a: 'No. Las conversiones se realizan localmente en tu navegador.' },
      { q: '¿Puedo convertir Markdown o HTML a EPUB?', a: 'Sí. Elige la operación TXT/Markdown/HTML a EPUB y selecciona el formato de origen.' },
    ],
  },
  fr: {
    title: 'Outils documentaires et données : CSV, JSON, PDF et EPUB',
    description: 'Convertissez CSV en JSON, formatez JSON, exportez CSV ou JSON en PDF et transformez TXT, Markdown ou HTML en EPUB.',
    h1: 'Outils documentaires et données',
    intro: 'Travaillez avec les formats courants de données et de documents au même endroit. Collez le contenu, choisissez une opération et téléchargez le résultat.',
    steps: [
      'Choisissez une opération et saisissez ou collez votre contenu.',
      'Définissez le format source et les options de conversion.',
      'Convertissez localement et téléchargez le résultat.',
    ],
    faq: [
      { q: 'Mes documents sont-ils envoyés ?', a: 'Non. Les conversions s’effectuent localement dans votre navigateur.' },
      { q: 'Puis-je convertir du Markdown ou du HTML en EPUB ?', a: 'Oui. Choisissez l’opération TXT/Markdown/HTML vers EPUB et sélectionnez le format source.' },
    ],
  },
} satisfies Localized<ToolContent>;
