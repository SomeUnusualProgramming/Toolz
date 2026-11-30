import { defineTool } from '../../core/types';

export default defineTool({
  id: 'password-generator',
  category: 'developer',
  added: '2026-11-30',
  engine: 'main',
  slug: { en: 'password-generator', pl: 'generator-hasel' },
  meta: {
    en: { name: 'Password generator', summary: 'Create strong random passwords with custom length and character types.', action: 'Generate' },
    pl: { name: 'Generator haseł', summary: 'Twórz mocne losowe hasła z własną długością i rodzajem znaków.', action: 'Generuj' },
  },
  keywords: {
    en: ['password', 'generator', 'random', 'strong', 'secure', 'symbols'],
    pl: ['hasło', 'generator', 'losowe', 'mocne', 'bezpieczne', 'symbole'],
  },
  related: ['base64', 'url-encoder'],
  ui: () => import('./ui'),
});
