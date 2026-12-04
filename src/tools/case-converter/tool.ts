import { defineTool } from '../../core/types';

export default defineTool({
  id: 'case-converter',
  category: 'text',
  added: '2026-11-18',
  engine: 'main',
  slug: { en: 'case-converter', pl: 'zamiana-wielkosci-liter', es: 'convertir-mayusculas-minusculas', fr: 'convertisseur-casse' },
  meta: {
    en: { name: 'Case converter', summary: 'Switch text between lower, upper, title and sentence case.', action: 'Convert' },
    pl: { name: 'Zamiana wielkości liter', summary: 'Przełączaj tekst między małych, wielkich, Title i Sentence case.', action: 'Zamień' },
    es: { name: 'Conversor de mayúsculas y minúsculas', summary: 'Cambia el texto a minúsculas, mayúsculas, estilo título o de oración.', action: 'Convertir' },
    fr: { name: 'Convertisseur de casse', summary: 'Convertissez le texte en minuscules, majuscules ou casse de titre et de phrase.', action: 'Convertir' },
  },
  keywords: {
    en: ['case', 'uppercase', 'lowercase', 'title case', 'sentence', 'capitalize'],
    pl: ['wielkość', 'małe litery', 'wielkie litery', 'title case', 'kapitaliki'],
    es: ['mayúsculas', 'minúsculas', 'estilo título', 'estilo oración', 'capitalizar'],
    fr: ['casse', 'majuscules', 'minuscules', 'casse de titre', 'casse de phrase'],
  },
  related: ['word-counter'],
  ui: () => import('./ui'),
});
