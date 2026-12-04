import { defineTool } from '../../core/types';

export default defineTool({
  id: 'word-counter',
  category: 'text',
  added: '2026-11-18',
  engine: 'main',
  slug: { en: 'word-counter', pl: 'licznik-slow', es: 'contador-palabras-caracteres', fr: 'compteur-mots-caracteres' },
  meta: {
    en: { name: 'Word & character counter', summary: 'Count words, characters, sentences and reading time.', action: 'Count' },
    pl: { name: 'Licznik słów i znaków', summary: 'Licz słowa, znaki, zdania i czas czytania.', action: 'Licz' },
    es: { name: 'Contador de palabras y caracteres', summary: 'Cuenta palabras, caracteres, frases y tiempo de lectura.', action: 'Contar' },
    fr: { name: 'Compteur de mots et de caractères', summary: 'Comptez les mots, caractères, phrases et le temps de lecture.', action: 'Compter' },
  },
  keywords: {
    en: ['word', 'count', 'character', 'chars', 'sentence', 'reading time', 'spaces'],
    pl: ['słowa', 'licznik', 'znaki', 'zdania', 'czas czytania', 'spacje'],
    es: ['palabras', 'contador', 'caracteres', 'frases', 'tiempo de lectura', 'espacios'],
    fr: ['mots', 'compteur', 'caractères', 'phrases', 'temps de lecture', 'espaces'],
  },
  related: ['case-converter'],
  ui: () => import('./ui'),
});
