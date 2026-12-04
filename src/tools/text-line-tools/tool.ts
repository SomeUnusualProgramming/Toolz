import { defineTool } from '../../core/types';

export default defineTool({
  id: 'text-line-tools',
  category: 'text',
  added: '2026-11-30',
  engine: 'main',
  slug: { en: 'text-line-tools', pl: 'narzedzia-do-linii-tekstu', es: 'herramientas-lineas-texto', fr: 'outils-lignes-texte' },
  meta: {
    en: { name: 'Text line tools', summary: 'Trim, deduplicate, sort and reverse lines of text.', action: 'Process lines' },
    pl: { name: 'Narzędzia do linii tekstu', summary: 'Przycinaj, usuwaj duplikaty, sortuj i odwracaj linie.', action: 'Przetwórz linie' },
    es: { name: 'Herramientas para líneas de texto', summary: 'Recorta, elimina duplicados, ordena e invierte líneas de texto.', action: 'Procesar líneas' },
    fr: { name: 'Outils de lignes de texte', summary: 'Nettoyez, dédupliquez, triez et inversez des lignes de texte.', action: 'Traiter les lignes' },
  },
  keywords: {
    en: ['text', 'lines', 'sort', 'deduplicate', 'remove duplicates', 'trim', 'reverse'],
    pl: ['tekst', 'linie', 'sortuj', 'duplikaty', 'usuń duplikaty', 'przytnij', 'odwróć'],
    es: ['texto', 'líneas', 'ordenar', 'duplicados', 'eliminar duplicados', 'recortar', 'invertir'],
    fr: ['texte', 'lignes', 'trier', 'doublons', 'supprimer doublons', 'nettoyer', 'inverser'],
  },
  related: ['word-counter', 'case-converter'],
  ui: () => import('./ui'),
});
