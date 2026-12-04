import { defineTool } from '../../core/types';

export default defineTool({
  id: 'csv-to-json',
  category: 'document',
  added: '2026-11-18',
  engine: 'main',
  slug: { en: 'csv-to-json', pl: 'csv-na-json', es: 'csv-a-json', fr: 'csv-vers-json' },
  meta: {
    en: { name: 'CSV and JSON converter', summary: 'Convert CSV to JSON and JSON arrays back to CSV.', action: 'Convert' },
    pl: { name: 'Konwerter CSV i JSON', summary: 'Konwertuj CSV na JSON i tablice JSON z powrotem na CSV.', action: 'Konwertuj' },
    es: { name: 'Conversor de CSV y JSON', summary: 'Convierte CSV a JSON y arrays JSON de nuevo a CSV.', action: 'Convertir' },
    fr: { name: 'Convertisseur CSV et JSON', summary: 'Convertissez du CSV en JSON et des tableaux JSON en CSV.', action: 'Convertir' },
  },
  keywords: {
    en: ['csv', 'json', 'convert', 'spreadsheet', 'comma', 'delimiter', 'tsv', 'markdown'],
    pl: ['csv', 'json', 'konwertuj', 'arkusz', 'średnik', 'separator', 'tsv', 'markdown'],
    es: ['csv', 'json', 'convertir', 'hoja de cálculo', 'coma', 'separador', 'tsv', 'markdown'],
    fr: ['csv', 'json', 'convertir', 'tableur', 'virgule', 'séparateur', 'tsv', 'markdown'],
  },
  listed: false,
  related: [],
  ui: () => import('./ui'),
});
