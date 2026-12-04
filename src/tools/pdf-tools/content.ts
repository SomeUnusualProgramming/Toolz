import type { Localized, ToolContent } from '../../core/types';

export default {
  en: {
    title: 'PDF tools: merge, reorder, extract pages and convert images',
    description: 'Merge PDF files, reorder or extract pages, and convert images into a PDF locally in your browser.',
    h1: 'PDF tools',
    intro: 'Handle common PDF tasks from one tool: merge documents, choose a page order or extract selected pages, and make PDFs from images.',
    steps: [
      'Choose the PDF task and add the matching files.',
      'Set a page list when reordering or extracting pages.',
      'Run the task and download the resulting PDF.',
    ],
    faq: [
      { q: 'Are my files uploaded?', a: 'No. PDF processing runs locally in your browser.' },
      { q: 'How do I reorder or extract pages?', a: 'Enter page numbers separated by commas. Use ranges such as 1-3. Reorder mode requires every page exactly once.' },
    ],
  },
  pl: {
    title: 'Narzędzia PDF: łączenie, kolejność i wyodrębnianie stron',
    description: 'Łącz pliki PDF, zmieniaj kolejność lub wyodrębniaj strony oraz twórz PDF-y z obrazów lokalnie w przeglądarce.',
    h1: 'Narzędzia PDF',
    intro: 'Najczęstsze zadania PDF w jednym narzędziu: łączenie dokumentów, wybór kolejności lub wyodrębnienie stron i tworzenie PDF-ów z obrazów.',
    steps: [
      'Wybierz zadanie PDF i dodaj odpowiednie pliki.',
      'Przy zmianie kolejności lub wyodrębnianiu wpisz listę stron.',
      'Uruchom zadanie i pobierz gotowy PDF.',
    ],
    faq: [
      { q: 'Czy moje pliki są wysyłane?', a: 'Nie. Pliki PDF są przetwarzane lokalnie w przeglądarce.' },
      { q: 'Jak zmienić kolejność lub wyodrębnić strony?', a: 'Wpisz numery stron oddzielone przecinkami. Możesz używać zakresów, np. 1-3. Zmiana kolejności wymaga podania każdej strony dokładnie raz.' },
    ],
  },
  es: {
    title: 'Herramientas PDF: unir, ordenar y extraer páginas',
    description: 'Une archivos PDF, reordena o extrae páginas y convierte imágenes a PDF localmente en tu navegador.',
    h1: 'Herramientas PDF',
    intro: 'Resuelve tareas habituales con PDF desde una sola herramienta: une documentos, elige el orden de las páginas, extrae páginas o crea PDF a partir de imágenes.',
    steps: [
      'Elige la tarea de PDF y añade los archivos correspondientes.',
      'Indica las páginas si vas a reordenarlas o extraerlas.',
      'Ejecuta la tarea y descarga el PDF resultante.',
    ],
    faq: [
      { q: '¿Se suben mis archivos?', a: 'No. El procesamiento de PDF se realiza localmente en tu navegador.' },
      { q: '¿Cómo reordeno o extraigo páginas?', a: 'Introduce números de página separados por comas. Usa rangos como 1-3. Para reordenar, cada página debe aparecer exactamente una vez.' },
    ],
  },
  fr: {
    title: 'Outils PDF : fusion, ordre et extraction des pages',
    description: 'Fusionnez des fichiers PDF, réorganisez ou extrayez des pages et convertissez des images en PDF localement dans votre navigateur.',
    h1: 'Outils PDF',
    intro: 'Effectuez les opérations PDF courantes au même endroit : fusionnez des documents, choisissez l’ordre des pages, extrayez des pages ou créez des PDF à partir d’images.',
    steps: [
      'Choisissez l’opération PDF et ajoutez les fichiers correspondants.',
      'Indiquez les pages à réorganiser ou à extraire.',
      'Lancez l’opération et téléchargez le PDF obtenu.',
    ],
    faq: [
      { q: 'Mes fichiers sont-ils envoyés ?', a: 'Non. Le traitement PDF s’effectue localement dans votre navigateur.' },
      { q: 'Comment réorganiser ou extraire des pages ?', a: 'Saisissez les numéros de page séparés par des virgules. Utilisez des plages comme 1-3. Pour réorganiser, chaque page doit apparaître une seule fois.' },
    ],
  },
} satisfies Localized<ToolContent>;
