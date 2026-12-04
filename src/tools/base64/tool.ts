import { defineTool } from '../../core/types';

export default defineTool({
  id: 'base64',
  category: 'developer',
  added: '2026-11-18',
  engine: 'main',
  slug: { en: 'base64-encode-decode', pl: 'base64-kodowanie', es: 'codificar-decodificar-base64', fr: 'encoder-decoder-base64' },
  meta: {
    en: { name: 'Base64 encode & decode', summary: 'Encode text to Base64 or decode it back.', action: 'Encode' },
    pl: { name: 'Base64 kodowanie i dekodowanie', summary: 'Koduj tekst do Base64 lub dekoduj z powrotem.', action: 'Koduj' },
    es: { name: 'Codificar y decodificar Base64', summary: 'Codifica texto en Base64 o vuelve a decodificarlo.', action: 'Codificar' },
    fr: { name: 'Encoder et décoder du Base64', summary: 'Encodez du texte en Base64 ou décodez-le.', action: 'Encoder' },
  },
  keywords: {
    en: ['base64', 'encode', 'decode', 'utf-8', 'binary', 'string'],
    pl: ['base64', 'koduj', 'dekoduj', 'utf-8', 'binarny', 'tekst'],
    es: ['base64', 'codificar', 'decodificar', 'utf-8', 'binario', 'texto'],
    fr: ['base64', 'encoder', 'décoder', 'utf-8', 'binaire', 'texte'],
  },
  related: ['json-formatter', 'url-encoder'],
  ui: () => import('./ui'),
});
