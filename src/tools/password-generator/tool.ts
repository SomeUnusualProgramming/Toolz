import { defineTool } from '../../core/types';

export default defineTool({
  id: 'password-generator',
  category: 'developer',
  added: '2026-11-30',
  engine: 'main',
  slug: { en: 'password-generator', pl: 'generator-hasel', es: 'generador-contrasenas', fr: 'generateur-mots-de-passe' },
  meta: {
    en: { name: 'Password generator', summary: 'Create strong random passwords with custom length and character types.', action: 'Generate' },
    pl: { name: 'Generator haseł', summary: 'Twórz mocne losowe hasła z własną długością i rodzajem znaków.', action: 'Generuj' },
    es: { name: 'Generador de contraseñas', summary: 'Crea contraseñas aleatorias seguras con longitud y tipos de caracteres personalizados.', action: 'Generar' },
    fr: { name: 'Générateur de mots de passe', summary: 'Créez des mots de passe robustes avec une longueur et des caractères personnalisés.', action: 'Générer' },
  },
  keywords: {
    en: ['password', 'generator', 'random', 'strong', 'secure', 'symbols'],
    pl: ['hasło', 'generator', 'losowe', 'mocne', 'bezpieczne', 'symbole'],
    es: ['contraseña', 'generador', 'aleatoria', 'segura', 'símbolos'],
    fr: ['mot de passe', 'générateur', 'aléatoire', 'sécurisé', 'symboles'],
  },
  related: ['base64', 'url-encoder'],
  ui: () => import('./ui'),
});
