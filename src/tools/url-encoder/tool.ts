import { defineTool } from '../../core/types';

export default defineTool({
  id: 'url-encoder',
  category: 'developer',
  added: '2026-11-18',
  engine: 'main',
  slug: { en: 'url-encode-decode', pl: 'kodowanie-url', es: 'codificar-decodificar-url', fr: 'encoder-decoder-url' },
  meta: {
    en: { name: 'URL encode & decode', summary: 'Percent-encode or decode URL components safely.', action: 'Encode' },
    pl: { name: 'Kodowanie i dekodowanie URL', summary: 'Koduj lub dekoduj fragmenty URL (percent-encoding).', action: 'Koduj' },
    es: { name: 'Codificar y decodificar URL', summary: 'Codifica y decodifica componentes URL de forma segura.', action: 'Codificar' },
    fr: { name: 'Encoder et décoder des URL', summary: 'Encodez ou décodez les composants d’URL en toute sécurité.', action: 'Encoder' },
  },
  keywords: {
    en: ['url', 'encode', 'decode', 'percent', 'uri', 'query', 'component'],
    pl: ['url', 'koduj', 'dekoduj', 'percent', 'uri', 'query'],
    es: ['url', 'codificar', 'decodificar', 'porcentaje', 'uri', 'consulta'],
    fr: ['url', 'encoder', 'décoder', 'pourcentage', 'uri', 'requête'],
  },
  related: ['base64', 'json-formatter'],
  ui: () => import('./ui'),
});
