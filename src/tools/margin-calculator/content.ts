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
  es: {
    title: 'Calculadora de margen y recargo con IVA',
    description: 'Calcula el margen, el recargo y el precio de venta a partir del coste. Alterna entre margen y recargo, y añade el IVA para ver el precio bruto.',
    h1: 'Calculadora de margen y recargo',
    intro: 'Introduce el coste y el precio de venta, un margen objetivo o un recargo objetivo. Obtendrás el beneficio, el margen, el recargo y el precio con IVA.',
    steps: [
      'Elige qué dato conoces: el precio de venta, el margen objetivo o el recargo objetivo.',
      'Introduce el coste y ese valor.',
      'Consulta el beneficio, el margen, el recargo y el precio. Añade el tipo de IVA para ver el precio bruto.',
    ],
    faq: [
      { q: '¿Qué diferencia hay entre margen y recargo?', a: 'El margen es el beneficio como proporción del precio de venta. El recargo es el beneficio como proporción del coste. Un coste de 80 vendido por 100 da un margen del 20 % y un recargo del 25 %.' },
      { q: '¿Cómo calculo el precio de venta a partir de un margen objetivo?', a: 'Divide el coste entre uno menos el margen. Con un coste de 80 y un margen del 20 %, el precio es 80 / 0,8 = 100.' },
      { q: '¿Por qué no puedo fijar un margen del 100 %?', a: 'Un margen del 100 % requeriría un precio infinito, porque el beneficio sería igual al precio completo. Usa un margen inferior al 100 %.' },
      { q: '¿Se incluye el IVA en el margen?', a: 'No. El margen y el recargo se calculan sobre importes netos, sin IVA. El tipo de IVA solo añade un precio bruto de referencia.' },
    ],
  },
  fr: {
    title: 'Calculateur de marge et de taux de marge avec TVA',
    description: 'Calculez la marge et le prix de vente à partir du coût. Passez du taux de marge au taux de marque et ajoutez la TVA pour obtenir le prix TTC.',
    h1: 'Calculateur de marge',
    intro: 'Saisissez le coût et soit le prix de vente, soit un taux de marge ou de marque cible. Vous obtenez le bénéfice, les taux et le prix avec TVA.',
    steps: [
      'Choisissez la donnée connue : le prix de vente, le taux de marge ou le taux de marque cible.',
      'Saisissez le coût et cette valeur.',
      'Consultez le bénéfice, les taux et le prix. Ajoutez un taux de TVA pour obtenir le prix TTC.',
    ],
    faq: [
      { q: 'Quelle est la différence entre marge et taux de marque ?', a: 'Le taux de marge rapporte le bénéfice au coût d’achat ; le taux de marque le rapporte au prix de vente. Un coût de 80 vendu 100 donne un taux de marque de 20 % et un taux de marge de 25 %.' },
      { q: 'Comment calculer le prix de vente à partir d’un taux de marque ?', a: 'Divisez le coût par un moins le taux de marque. Pour un coût de 80 et un taux de marque de 20 %, le prix est 80 / 0,8 = 100.' },
      { q: 'Pourquoi ne puis-je pas saisir un taux de marque de 100 % ?', a: 'Un taux de marque de 100 % nécessiterait un prix infini, car le bénéfice serait égal au prix total. Utilisez un taux inférieur à 100 %.' },
      { q: 'La TVA est-elle incluse dans la marge ?', a: 'Non. La marge et le taux de marque sont calculés hors taxe. Le taux de TVA sert uniquement à afficher un prix TTC indicatif.' },
    ],
  },
} satisfies Localized<ToolContent>;
