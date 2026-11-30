import type { Localized, ToolContent } from '../../core/types';

export default {
  en: {
    title: 'Margin and markup calculator with VAT',
    description:
      'Work out margin, markup and selling price from your cost. Switch between margin and markup, and add VAT to see the gross price.',
    h1: 'Margin and markup calculator',
    intro:
      'Enter your cost and either a selling price, a target margin or a target markup. You get profit, margin, markup and the price with VAT.',
    steps: [
      'Choose what you know: the selling price, a target margin or a target markup.',
      'Enter your cost and that value.',
      'Read profit, margin, markup and the price. Add a VAT rate to see the gross price.',
    ],
    faq: [
      {
        q: 'What is the difference between margin and markup?',
        a: 'Margin is profit as a share of the selling price. Markup is profit as a share of the cost. A cost of 80 sold for 100 gives a 20% margin and a 25% markup.',
      },
      {
        q: 'How do I get a selling price from a target margin?',
        a: 'Divide the cost by one minus the margin. For a cost of 80 and a 20% margin, the price is 80 / 0.8 = 100.',
      },
      {
        q: 'Why can I not set a margin of 100%?',
        a: 'A 100% margin would need an infinite price, because the profit would equal the whole price. Use a margin below 100%.',
      },
      {
        q: 'Is VAT included in the margin?',
        a: 'No. Margin and markup are calculated on net amounts, without VAT. The VAT rate only adds a gross price for reference.',
      },
    ],
  },
  pl: {
    title: 'Kalkulator marży i narzutu z VAT',
    description:
      'Oblicz marżę, narzut i cenę sprzedaży na podstawie kosztu. Przełączaj między marżą a narzutem i dodaj VAT, aby zobaczyć cenę brutto.',
    h1: 'Kalkulator marży i narzutu',
    intro:
      'Wpisz koszt i jedną z wartości: cenę sprzedaży, docelową marżę albo docelowy narzut. Dostaniesz zysk, marżę, narzut i cenę z VAT.',
    steps: [
      'Wybierz, co już wiesz: cenę sprzedaży, docelową marżę albo docelowy narzut.',
      'Wpisz koszt i tę wartość.',
      'Odczytaj zysk, marżę, narzut i cenę. Dodaj stawkę VAT, aby zobaczyć cenę brutto.',
    ],
    faq: [
      {
        q: 'Czym różni się marża od narzutu?',
        a: 'Marża to zysk jako procent ceny sprzedaży, a narzut to zysk jako procent kosztu. Koszt 80 zł i cena 100 zł dają marżę 20% i narzut 25%.',
      },
      {
        q: 'Jak obliczyć cenę z docelowej marży?',
        a: 'Podziel koszt przez jeden minus marża. Dla kosztu 80 i marży 20% cena to 80 / 0,8 = 100.',
      },
      {
        q: 'Dlaczego nie mogę ustawić marży 100%?',
        a: 'Marża 100% wymagałaby nieskończonej ceny, bo zysk równałby się całej cenie. Wpisz marżę poniżej 100%.',
      },
      {
        q: 'Czy VAT wlicza się do marży?',
        a: 'Nie. Marża i narzut liczone są od kwot netto, bez VAT. Stawka VAT służy tylko do pokazania ceny brutto.',
      },
    ],
  },
} satisfies Localized<ToolContent>;
