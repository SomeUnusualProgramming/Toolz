import { defineTool } from '../../core/types';

export default defineTool({
  id: 'unit-converter',
  category: 'business',
  added: '2026-11-30',
  engine: 'main',
  slug: { en: 'unit-converter', pl: 'konwerter-jednostek', es: 'convertidor-unidades', fr: 'convertisseur-unites' },
  meta: {
    en: { name: 'Unit converter', summary: 'Convert common units of length, mass and temperature.', action: 'Convert' },
    pl: { name: 'Konwerter jednostek', summary: 'Przeliczaj długość, masę i temperaturę.', action: 'Przelicz' },
    es: { name: 'Conversor de unidades', summary: 'Convierte unidades habituales de longitud, masa y temperatura.', action: 'Convertir' },
    fr: { name: 'Convertisseur d’unités', summary: 'Convertissez les unités courantes de longueur, de masse et de température.', action: 'Convertir' },
  },
  keywords: {
    en: ['unit', 'converter', 'conversion', 'length', 'distance', 'mass', 'weight', 'temperature'],
    pl: ['jednostki', 'konwerter', 'przelicznik', 'długość', 'odległość', 'masa', 'waga', 'temperatura'],
    es: ['unidades', 'conversor', 'conversión', 'longitud', 'distancia', 'masa', 'peso', 'temperatura'],
    fr: ['unités', 'convertisseur', 'conversion', 'longueur', 'distance', 'masse', 'poids', 'température'],
  },
  related: ['margin-calculator'],
  ui: () => import('./ui'),
});
