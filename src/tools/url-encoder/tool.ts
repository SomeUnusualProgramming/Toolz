import { defineTool } from '../../core/types';

export default defineTool({
  id: 'url-encoder',
  category: 'developer',
  added: '2026-11-18',
  engine: 'main',
  slug: { en: 'url-encode-decode', pl: 'kodowanie-url' },
  meta: {
    en: { name: 'URL encode & decode', summary: 'Percent-encode or decode URL components safely.', action: 'Encode' },
    pl: { name: 'Kodowanie i dekodowanie URL', summary: 'Koduj lub dekoduj fragmenty URL (percent-encoding).', action: 'Koduj' },
  },
  keywords: {
    en: ['url', 'encode', 'decode', 'percent', 'uri', 'query', 'component'],
    pl: ['url', 'koduj', 'dekoduj', 'percent', 'uri', 'query'],
  },
  related: ['base64', 'json-formatter'],
  ui: () => import('./ui'),
});
