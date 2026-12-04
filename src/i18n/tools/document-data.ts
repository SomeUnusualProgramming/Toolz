import { defineMessages } from './define-messages';

export const T = defineMessages({
  en: {
    operation: 'Operation', csvJson: 'CSV → JSON', jsonCsv: 'JSON → CSV', jsonFormat: 'Format JSON',
    toPdf: 'CSV/JSON → PDF', toEpub: 'TXT/Markdown/HTML → EPUB', source: 'Source format', csv: 'CSV',
    json: 'JSON', txt: 'Plain text', md: 'Markdown', html: 'HTML', input: 'Enter or paste content',
    placeholder: 'Paste or type your content here, or add a file below', file: 'Load a file', indent: 'Indent', minify: 'Minify JSON',
    fileHint: 'CSV, JSON, TXT, Markdown, and HTML · processed locally',
    convert: 'Convert', running: 'Converting…', download: 'Download', ready: 'Your file is ready.',
    remove: 'Clear', invalid: 'Could not convert the input. Check its format and try again.',
    privacy: 'Your content stays on this device.',
  },
  pl: {
    operation: 'Operacja', csvJson: 'CSV → JSON', jsonCsv: 'JSON → CSV', jsonFormat: 'Formatuj JSON',
    toPdf: 'CSV/JSON → PDF', toEpub: 'TXT/Markdown/HTML → EPUB', source: 'Format źródłowy', csv: 'CSV',
    json: 'JSON', txt: 'Zwykły tekst', md: 'Markdown', html: 'HTML', input: 'Wklej lub wpisz treść',
    placeholder: 'Wklej lub wpisz treść albo dodaj plik poniżej', file: 'Wczytaj plik', indent: 'Wcięcie', minify: 'Minifikuj JSON',
    fileHint: 'CSV, JSON, TXT, Markdown i HTML · przetwarzanie lokalne',
    convert: 'Konwertuj', running: 'Konwersja…', download: 'Pobierz', ready: 'Gotowy plik jest dostępny.',
    remove: 'Wyczyść', invalid: 'Nie udało się przekonwertować danych. Sprawdź format i spróbuj ponownie.',
    privacy: 'Treść pozostaje na tym urządzeniu.',
  },
  es: {
    operation: 'Operación', csvJson: 'CSV → JSON', jsonCsv: 'JSON → CSV', jsonFormat: 'Formatear JSON',
    toPdf: 'CSV/JSON → PDF', toEpub: 'TXT/Markdown/HTML → EPUB', source: 'Formato de origen', csv: 'CSV',
    json: 'JSON', txt: 'Texto sin formato', md: 'Markdown', html: 'HTML', input: 'Introduce o pega el contenido',
    placeholder: 'Pega o escribe el contenido aquí, o añade un archivo abajo', file: 'Cargar archivo', indent: 'Sangría', minify: 'Minificar JSON',
    fileHint: 'CSV, JSON, TXT, Markdown y HTML · procesamiento local',
    convert: 'Convertir', running: 'Convirtiendo…', download: 'Descargar', ready: 'Tu archivo está listo.',
    remove: 'Borrar', invalid: 'No se pudo convertir la entrada. Comprueba el formato e inténtalo de nuevo.',
    privacy: 'Tu contenido permanece en este dispositivo.',
  },
  fr: {
    operation: 'Opération', csvJson: 'CSV → JSON', jsonCsv: 'JSON → CSV', jsonFormat: 'Formater JSON',
    toPdf: 'CSV/JSON → PDF', toEpub: 'TXT/Markdown/HTML → EPUB', source: 'Format source', csv: 'CSV',
    json: 'JSON', txt: 'Texte brut', md: 'Markdown', html: 'HTML', input: 'Saisissez ou collez le contenu',
    placeholder: 'Collez ou saisissez votre contenu ici, ou ajoutez un fichier ci-dessous', file: 'Charger un fichier', indent: 'Indentation', minify: 'Minifier JSON',
    fileHint: 'CSV, JSON, TXT, Markdown et HTML · traitement local',
    convert: 'Convertir', running: 'Conversion…', download: 'Télécharger', ready: 'Votre fichier est prêt.',
    remove: 'Effacer', invalid: 'Impossible de convertir l’entrée. Vérifiez son format et réessayez.',
    privacy: 'Votre contenu reste sur cet appareil.',
  },
} as const);
