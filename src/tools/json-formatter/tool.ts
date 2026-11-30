import { defineTool } from '../../core/types';

export default defineTool({
  id: 'json-formatter',
  category: 'developer',
  added: '2026-11-18',
  engine: 'main',
  slug: { en: 'json-formatter', pl: 'formatter-json' },
  meta: {
    en: { name: 'JSON formatter', summary: 'Format, minify and validate JSON.', action: 'Format' },
    pl: { name: 'Formatter JSON', summary: 'Formatuj, minifikuj i waliduj JSON.', action: 'Formatuj' },
  },
  keywords: {
    en: ['json', 'format', 'beautify', 'minify', 'pretty', 'validate', 'lint'],
    pl: ['json', 'formatuj', 'upiększ', 'minifikuj', 'waliduj', 'pretty'],
  },
  related: ['base64', 'csv-to-json'],
  ui: () => import('./ui'),
});
