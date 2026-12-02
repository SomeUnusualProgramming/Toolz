import { defineTool } from '../../core/types';

export default defineTool({
  id: 'csv-to-json',
  category: 'document',
  added: '2026-11-18',
  engine: 'main',
  slug: { en: 'csv-to-json', pl: 'csv-na-json' },
  meta: {
    en: { name: 'CSV and JSON converter', summary: 'Convert CSV to JSON and JSON arrays back to CSV.', action: 'Convert' },
    pl: { name: 'Konwerter CSV i JSON', summary: 'Konwertuj CSV na JSON i tablice JSON z powrotem na CSV.', action: 'Konwertuj' },
  },
  keywords: {
    en: ['csv', 'json', 'convert', 'spreadsheet', 'comma', 'delimiter', 'tsv', 'markdown'],
    pl: ['csv', 'json', 'konwertuj', 'arkusz', 'średnik', 'separator', 'tsv', 'markdown'],
  },
  listed: false,
  related: [],
  ui: () => import('./ui'),
});
