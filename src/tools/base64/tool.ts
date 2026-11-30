import { defineTool } from '../../core/types';

export default defineTool({
  id: 'base64',
  category: 'developer',
  added: '2026-11-18',
  engine: 'main',
  slug: { en: 'base64-encode-decode', pl: 'base64-kodowanie' },
  meta: {
    en: { name: 'Base64 encode & decode', summary: 'Encode text to Base64 or decode it back.', action: 'Encode' },
    pl: { name: 'Base64 kodowanie i dekodowanie', summary: 'Koduj tekst do Base64 lub dekoduj z powrotem.', action: 'Koduj' },
  },
  keywords: {
    en: ['base64', 'encode', 'decode', 'utf-8', 'binary', 'string'],
    pl: ['base64', 'koduj', 'dekoduj', 'utf-8', 'binarny', 'tekst'],
  },
  related: ['json-formatter', 'url-encoder'],
  ui: () => import('./ui'),
});
