import { defineTool } from '../../core/types';

export default defineTool({
  id: 'margin-calculator',
  category: 'business',
  added: '2026-11-18',
  engine: 'main',
  slug: { en: 'margin-calculator', pl: 'kalkulator-marzy', es: 'calculadora-margen-recargo', fr: 'calculateur-marge' },
  meta: {
    en: { name: 'Margin and markup calculator', summary: 'Margin, markup, selling price and VAT from your cost.', action: 'Calculate' },
    pl: { name: 'Kalkulator marży i narzutu', summary: 'Marża, narzut, cena sprzedaży i VAT na podstawie kosztu.', action: 'Oblicz' },
    es: { name: 'Calculadora de margen y recargo', summary: 'Calcula margen, recargo, precio de venta e IVA a partir del coste.', action: 'Calcular' },
    fr: { name: 'Calculateur de marge', summary: 'Calculez la marge et le prix de vente à partir du coût, avec TVA.', action: 'Calculer' },
  },
  keywords: {
    en: ['margin', 'markup', 'profit', 'price', 'vat', 'calculator', 'gross', 'net'],
    pl: ['marża', 'narzut', 'zysk', 'cena', 'vat', 'kalkulator', 'brutto', 'netto'],
    es: ['margen', 'recargo', 'beneficio', 'precio', 'iva', 'calculadora', 'bruto', 'neto'],
    fr: ['marge', 'taux de marge', 'bénéfice', 'prix', 'tva', 'calculateur', 'ttc', 'ht'],
  },
  related: ['word-counter'],
  ui: () => import('./ui'),
});
