import { defineTool } from '../../core/types';

export default defineTool({
  id: 'case-converter',
  category: 'text',
  added: '2026-11-18',
  engine: 'main',
  slug: { en: 'case-converter', pl: 'zamiana-wielkosci-liter' },
  meta: {
    en: { name: 'Case converter', summary: 'Switch text between lower, upper, title and sentence case.', action: 'Convert' },
    pl: { name: 'Zamiana wielkości liter', summary: 'Przełączaj tekst między małych, wielkich, Title i Sentence case.', action: 'Zamień' },
  },
  keywords: {
    en: ['case', 'uppercase', 'lowercase', 'title case', 'sentence', 'capitalize'],
    pl: ['wielkość', 'małe litery', 'wielkie litery', 'title case', 'kapitaliki'],
  },
  related: ['word-counter'],
  ui: () => import('./ui'),
});
