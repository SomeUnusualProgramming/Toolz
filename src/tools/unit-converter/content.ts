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
  es: {
    title: 'Conversor de unidades de longitud, masa y temperatura',
    description: 'Convierte unidades métricas e imperiales de longitud y masa, además de grados Celsius, Fahrenheit y Kelvin. Funciona localmente en tu navegador.',
    h1: 'Conversor de unidades',
    intro: 'Convierte medidas habituales entre unidades métricas e imperiales. El resultado se actualiza al escribir y no se suben datos.',
    steps: [
      'Elige el tipo de medida: longitud, masa o temperatura.',
      'Introduce un valor y selecciona las unidades de origen y destino.',
      'Consulta el resultado o intercambia las unidades.',
    ],
    faq: [
      { q: '¿Qué unidades se admiten?', a: 'Longitud: unidades métricas, millas, pies y pulgadas. Masa: unidades métricas, libras y onzas. Temperatura: Celsius, Fahrenheit y Kelvin.' },
      { q: '¿Qué precisión tienen los resultados?', a: 'Las conversiones utilizan factores estándar y muestran hasta ocho decimales.' },
      { q: '¿Se suben mis datos?', a: 'No. La conversión se realiza en tu navegador.' },
    ],
  },
  fr: {
    title: 'Convertisseur d’unités de longueur, de masse et de température',
    description: 'Convertissez les unités métriques et impériales de longueur et de masse, ainsi que les degrés Celsius, Fahrenheit et Kelvin. Tout se passe localement.',
    h1: 'Convertisseur d’unités',
    intro: 'Convertissez les mesures courantes entre unités métriques et impériales. Le résultat s’actualise pendant la saisie, sans envoi de données.',
    steps: [
      'Choisissez un type de mesure : longueur, masse ou température.',
      'Saisissez une valeur et sélectionnez les unités de départ et d’arrivée.',
      'Consultez le résultat ou inversez les unités.',
    ],
    faq: [
      { q: 'Quelles unités sont prises en charge ?', a: 'Longueur : unités métriques, miles, pieds et pouces. Masse : unités métriques, livres et onces. Température : Celsius, Fahrenheit et Kelvin.' },
      { q: 'Quelle est la précision des résultats ?', a: 'Les conversions utilisent des facteurs standard et affichent jusqu’à huit décimales.' },
      { q: 'Mes données sont-elles envoyées ?', a: 'Non. La conversion s’effectue dans votre navigateur.' },
    ],
  },
} satisfies Localized<ToolContent>;
