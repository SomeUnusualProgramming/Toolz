import { defineTool } from '../../core/types';

export default defineTool({
  id: 'json-formatter',
  category: 'developer',
  added: '2026-11-18',
  engine: 'main',
  slug: { en: 'json-formatter', pl: 'formatter-json', es: 'formateador-json', fr: 'formateur-json' },
  meta: {
    en: { name: 'JSON formatter', summary: 'Format, minify and validate JSON.', action: 'Format' },
    pl: { name: 'Formatter JSON', summary: 'Formatuj, minifikuj i waliduj JSON.', action: 'Formatuj' },
    es: { name: 'Formateador de JSON', summary: 'Da formato, minifica y valida JSON.', action: 'Formatear' },
    fr: { name: 'Formateur JSON', summary: 'Formatez, minifiez et validez du JSON.', action: 'Formater' },
  },
  keywords: {
    en: ['json', 'format', 'beautify', 'minify', 'pretty', 'validate', 'lint'],
    pl: ['json', 'formatuj', 'upiększ', 'minifikuj', 'waliduj', 'pretty'],
    es: ['json', 'formatear', 'embellecer', 'minificar', 'validar'],
    fr: ['json', 'formater', 'embellir', 'minifier', 'valider'],
  },
  listed: false,
  related: [],
  ui: () => import('./ui'),
});
