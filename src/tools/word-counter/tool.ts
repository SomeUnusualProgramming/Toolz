import { defineTool } from '../../core/types';

export default defineTool({
  id: 'word-counter',
  category: 'text',
  added: '2026-11-18',
  engine: 'main',
  slug: { en: 'word-counter', pl: 'licznik-slow' },
  meta: {
    en: { name: 'Word & character counter', summary: 'Count words, characters, sentences and reading time.', action: 'Count' },
    pl: { name: 'Licznik słów i znaków', summary: 'Licz słowa, znaki, zdania i czas czytania.', action: 'Licz' },
  },
  keywords: {
    en: ['word', 'count', 'character', 'chars', 'sentence', 'reading time', 'spaces'],
    pl: ['słowa', 'licznik', 'znaki', 'zdania', 'czas czytania', 'spacje'],
  },
  related: ['case-converter'],
  ui: () => import('./ui'),
});
