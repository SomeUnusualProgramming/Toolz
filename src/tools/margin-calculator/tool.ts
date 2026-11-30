import { defineTool } from '../../core/types';

export default defineTool({
  id: 'margin-calculator',
  category: 'business',
  added: '2026-11-18',
  engine: 'main',
  slug: { en: 'margin-calculator', pl: 'kalkulator-marzy' },
  meta: {
    en: { name: 'Margin and markup calculator', summary: 'Margin, markup, selling price and VAT from your cost.', action: 'Calculate' },
    pl: { name: 'Kalkulator marży i narzutu', summary: 'Marża, narzut, cena sprzedaży i VAT na podstawie kosztu.', action: 'Oblicz' },
  },
  keywords: {
    en: ['margin', 'markup', 'profit', 'price', 'vat', 'calculator', 'gross', 'net'],
    pl: ['marża', 'narzut', 'zysk', 'cena', 'vat', 'kalkulator', 'brutto', 'netto'],
  },
  related: ['word-counter'],
  ui: () => import('./ui'),
});
