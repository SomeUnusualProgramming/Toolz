import type { Localized, ToolContent } from '../../core/types';

export default {
  en: {
    title: 'Unit converter for length, mass and temperature',
    description: 'Convert between metric and imperial units of length and mass, plus Celsius, Fahrenheit and Kelvin. Runs locally in your browser.',
    h1: 'Unit converter',
    intro: 'Convert common measurements between metric and imperial units. Results update as you type, with no upload required.',
    steps: [
      'Choose a measurement type: length, mass or temperature.',
      'Enter a value and select the source and destination units.',
      'Read the converted result or swap the units.',
    ],
    faq: [
      { q: 'Which units are supported?', a: 'Length includes metric units, miles, feet and inches. Mass includes metric units, pounds and ounces. Temperature includes Celsius, Fahrenheit and Kelvin.' },
      { q: 'How precise are the results?', a: 'Conversions use standard unit factors and display up to eight decimal places.' },
      { q: 'Is my data uploaded?', a: 'No. Conversion takes place in your browser.' },
    ],
  },
  pl: {
    title: 'Konwerter jednostek długości, masy i temperatury',
    description: 'Przeliczaj metryczne i imperialne jednostki długości i masy oraz stopnie Celsjusza, Fahrenheita i Kelwiny. Działa lokalnie.',
    h1: 'Konwerter jednostek',
    intro: 'Przeliczaj popularne jednostki metryczne i imperialne. Wynik zmienia się podczas wpisywania, bez wysyłania danych.',
    steps: [
      'Wybierz rodzaj pomiaru: długość, masa lub temperatura.',
      'Wpisz wartość oraz wybierz jednostkę źródłową i docelową.',
      'Odczytaj wynik lub zamień jednostki miejscami.',
    ],
    faq: [
      { q: 'Jakie jednostki są obsługiwane?', a: 'Długość obejmuje jednostki metryczne, mile, stopy i cale. Masa obejmuje jednostki metryczne, funty i uncje. Temperatura: Celsjusz, Fahrenheit i Kelvin.' },
      { q: 'Jaka jest dokładność wyników?', a: 'Przeliczenia korzystają ze standardowych współczynników i pokazują do ośmiu miejsc po przecinku.' },
      { q: 'Czy dane są wysyłane?', a: 'Nie. Przeliczanie odbywa się w przeglądarce.' },
    ],
  },
} satisfies Localized<ToolContent>;
