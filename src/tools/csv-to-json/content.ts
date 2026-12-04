import type { Localized, ToolContent } from '../../core/types';

export default {
  en: {
    title: 'Convert CSV to JSON and JSON to CSV online',
    description:
      'Convert CSV, TSV and simple Markdown tables to JSON, or turn a JSON array of objects back into CSV. Everything runs in your browser.',
    h1: 'CSV and JSON converter',
    intro: 'Paste or choose a file, inspect a table preview, adjust parsing options, and convert in either direction.',
    steps: [
      'Choose CSV → JSON or JSON → CSV, then paste data or select a file.',
      'Set a separator and optional parsing rules.',
      'Convert, copy the result or download it.',
    ],
    faq: [
      { q: 'Is my data uploaded?', a: 'No. Parsing and conversion run entirely in your browser.' },
      { q: 'What does Auto separator do?', a: 'It checks the first non-empty line and picks comma, semicolon or tab outside quotes.' },
      { q: 'How does CSV become JSON?', a: 'The first row supplies object keys; each following row becomes one object.' },
      { q: 'Can I convert JSON back?', a: 'Yes. Choose JSON → CSV and provide an array of objects.' },
    ],
  },
  pl: {
    title: 'Konwerter CSV na JSON i JSON na CSV online',
    description:
      'Konwertuj CSV, TSV i proste tabele Markdown na JSON lub zamień tablicę obiektów JSON z powrotem na CSV. Wszystko działa w przeglądarce.',
    h1: 'Konwerter CSV i JSON',
    intro: 'Wklej dane lub wybierz plik, podejrzyj tabelę, ustaw opcje parsowania i konwertuj w obie strony.',
    steps: [
      'Wybierz CSV → JSON lub JSON → CSV, a następnie wklej dane albo wybierz plik.',
      'Ustaw separator i opcjonalne reguły parsowania.',
      'Konwertuj, skopiuj wynik lub pobierz plik.',
    ],
    faq: [
      { q: 'Czy dane są wysyłane?', a: 'Nie. Parsowanie i konwersja działają wyłącznie w przeglądarce.' },
      { q: 'Co robi automatyczny separator?', a: 'Sprawdza pierwszy niepusty wiersz i wybiera przecinek, średnik albo tabulator poza cudzysłowami.' },
      { q: 'Jak CSV zamienia się w JSON?', a: 'Pierwszy wiersz staje się kluczami obiektów, a każdy kolejny wiersz — osobnym obiektem.' },
      { q: 'Czy można zamienić JSON z powrotem?', a: 'Tak. Wybierz JSON → CSV i podaj tablicę obiektów.' },
    ],
  },
  es: {
    title: 'Convertir CSV a JSON y JSON a CSV en línea',
    description: 'Convierte CSV, TSV y tablas Markdown sencillas a JSON, o transforma un array de objetos JSON en CSV. Todo se procesa en tu navegador.',
    h1: 'Conversor de CSV y JSON',
    intro: 'Pega datos o elige un archivo, revisa la vista previa de la tabla, ajusta las opciones de análisis y convierte en cualquier dirección.',
    steps: [
      'Elige CSV → JSON o JSON → CSV y pega los datos o selecciona un archivo.',
      'Configura el separador y, si quieres, las reglas de análisis.',
      'Convierte, copia el resultado o descarga el archivo.',
    ],
    faq: [
      { q: '¿Se suben mis datos?', a: 'No. El análisis y la conversión se realizan completamente en tu navegador.' },
      { q: '¿Qué hace el separador automático?', a: 'Examina la primera línea no vacía y elige coma, punto y coma o tabulador fuera de las comillas.' },
      { q: '¿Cómo se convierte CSV a JSON?', a: 'La primera fila proporciona las claves de los objetos; cada fila siguiente se convierte en un objeto.' },
      { q: '¿Puedo volver a convertir JSON?', a: 'Sí. Elige JSON → CSV y proporciona un array de objetos.' },
    ],
  },
  fr: {
    title: 'Convertir CSV en JSON et JSON en CSV en ligne',
    description: 'Convertissez des tableaux CSV, TSV et Markdown simples en JSON, ou transformez un tableau d’objets JSON en CSV. Tout se passe dans votre navigateur.',
    h1: 'Convertisseur CSV et JSON',
    intro: 'Collez des données ou choisissez un fichier, prévisualisez le tableau, ajustez les options d’analyse et convertissez dans les deux sens.',
    steps: [
      'Choisissez CSV → JSON ou JSON → CSV, puis collez les données ou sélectionnez un fichier.',
      'Définissez un séparateur et, si besoin, des règles d’analyse.',
      'Convertissez, copiez le résultat ou téléchargez-le.',
    ],
    faq: [
      { q: 'Mes données sont-elles envoyées ?', a: 'Non. L’analyse et la conversion s’effectuent entièrement dans votre navigateur.' },
      { q: 'Que fait la détection automatique du séparateur ?', a: 'Elle examine la première ligne non vide et choisit la virgule, le point-virgule ou la tabulation hors des guillemets.' },
      { q: 'Comment le CSV devient-il du JSON ?', a: 'La première ligne fournit les clés des objets ; chaque ligne suivante devient un objet.' },
      { q: 'Puis-je reconvertir du JSON ?', a: 'Oui. Choisissez JSON → CSV et fournissez un tableau d’objets.' },
    ],
  },
} satisfies Localized<ToolContent>;
