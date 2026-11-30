import { defineTool } from '../../core/types';

export default defineTool({
  id: 'unit-converter',
  category: 'business',
  added: '2026-11-30',
  engine: 'main',
  slug: { en: 'unit-converter', pl: 'konwerter-jednostek' },
  meta: {
    en: { name: 'Unit converter', summary: 'Convert common units of length, mass and temperature.', action: 'Convert' },
    pl: { name: 'Konwerter jednostek', summary: 'Przeliczaj długość, masę i temperaturę.', action: 'Przelicz' },
  },
  keywords: {
    en: ['unit', 'converter', 'conversion', 'length', 'distance', 'mass', 'weight', 'temperature'],
    pl: ['jednostki', 'konwerter', 'przelicznik', 'długość', 'odległość', 'masa', 'waga', 'temperatura'],
  },
  related: ['margin-calculator'],
  ui: () => import('./ui'),
});
