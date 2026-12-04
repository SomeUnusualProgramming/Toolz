import type { Localized, ToolContent } from '../../core/types';

export default {
  en: {
    title: 'Merge PDF files online',
    description: 'Combine PDF documents in the order shown. Merge files securely in your browser without uploading them to a server.',
    h1: 'Merge PDF',
    intro: 'Join PDF files into a single document. Files are kept in the order you add or remove them.',
    steps: [
      'Add PDF files in the order you want them to appear.',
      'Use Remove to change the list if needed.',
      'Press Merge PDFs and download the combined document.',
    ],
    faq: [
      { q: 'Can I reorder PDF files?', a: 'Remove a file and add it again in the desired position.' },
      { q: 'Are PDF files uploaded?', a: 'No. The documents are loaded and combined locally in your browser.' },
      { q: 'Does merge preserve bookmarks and links?', a: 'The main page content is preserved, but PDF metadata and advanced document features may vary.' },
    ],
  },
  pl: {
    title: 'Łączenie plików PDF online',
    description: 'Połącz dokumenty PDF we wskazanej kolejności. Złącz pliki bezpiecznie w przeglądarce, bez przesyłania ich na serwer.',
    h1: 'Łączenie PDF',
    intro: 'Połącz pliki PDF w jeden dokument. Kolejność plików odpowiada kolejności dodawania.',
    steps: [
      'Dodaj pliki PDF w kolejności, w jakiej mają się pojawić.',
      'Usuń plik i dodaj ponownie, jeśli chcesz zmienić kolejność.',
      'Naciśnij Połącz PDF i pobierz wynikowy dokument.',
    ],
    faq: [
      { q: 'Czy mogę zmieniać kolejność PDF?', a: 'Usuń plik i dodaj go ponownie w wymaganym miejscu.' },
      { q: 'Czy pliki PDF są wysyłane?', a: 'Nie. Dokumenty są wczytywane i łączone lokalnie w przeglądarce.' },
      { q: 'Czy zostaną zakładki i linki?', a: 'Treść stron jest zachowana, ale metadane i zaawansowane elementy PDF mogą się różnić.' },
    ],
  },
  es: {
    title: 'Unir archivos PDF en línea',
    description: 'Combina documentos PDF en el orden indicado. Une archivos de forma segura en tu navegador, sin subirlos a un servidor.',
    h1: 'Unir PDF',
    intro: 'Une varios archivos PDF en un solo documento. Se mantiene el orden en que los añades o vuelves a añadir.',
    steps: [
      'Añade los archivos PDF en el orden en que deben aparecer.',
      'Usa Eliminar para cambiar la lista si es necesario.',
      'Pulsa Unir PDF y descarga el documento combinado.',
    ],
    faq: [
      { q: '¿Puedo cambiar el orden de los PDF?', a: 'Elimina un archivo y vuelve a añadirlo en la posición deseada.' },
      { q: '¿Se suben los archivos PDF?', a: 'No. Los documentos se cargan y combinan localmente en tu navegador.' },
      { q: '¿Se conservan los marcadores y enlaces?', a: 'Se conserva el contenido principal de las páginas, pero los metadatos y las funciones avanzadas pueden variar.' },
    ],
  },
  fr: {
    title: 'Fusionner des fichiers PDF en ligne',
    description: 'Combinez des documents PDF dans l’ordre souhaité. Fusionnez les fichiers en toute sécurité dans votre navigateur, sans les envoyer à un serveur.',
    h1: 'Fusionner des PDF',
    intro: 'Réunissez plusieurs fichiers PDF dans un seul document. L’ordre d’ajout des fichiers est conservé.',
    steps: [
      'Ajoutez les fichiers PDF dans l’ordre souhaité.',
      'Utilisez Supprimer pour modifier la liste si nécessaire.',
      'Cliquez sur Fusionner les PDF et téléchargez le document obtenu.',
    ],
    faq: [
      { q: 'Puis-je réorganiser les fichiers PDF ?', a: 'Supprimez un fichier, puis ajoutez-le à nouveau à la position souhaitée.' },
      { q: 'Les fichiers PDF sont-ils envoyés ?', a: 'Non. Les documents sont chargés et fusionnés localement dans votre navigateur.' },
      { q: 'Les signets et les liens sont-ils conservés ?', a: 'Le contenu principal des pages est conservé, mais les métadonnées et les fonctions avancées peuvent varier.' },
    ],
  },
} satisfies Localized<ToolContent>;
