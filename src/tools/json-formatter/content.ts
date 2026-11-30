import type { Localized, ToolContent } from '../../core/types';

export default {
  en: {
    title: 'JSON formatter and validator online',
    description:
      'Beautify, minify and validate JSON in your browser. See parse errors instantly. Nothing is uploaded — your data stays local.',
    h1: 'JSON formatter',
    intro: 'Paste JSON to pretty-print it, minify it, or check that it is valid. The whole tool runs on your device.',
    steps: [
      'Paste your JSON into the box.',
      'Choose an indent size, then press Beautify — or Minify for a single line.',
      'Fix any error message the parser shows, then copy the result.',
    ],
    faq: [
      { q: 'Is my JSON sent to a server?', a: 'No. Parsing and formatting happen in your browser only.' },
      { q: 'Why do I get a parse error?', a: 'JSON is strict: keys need double quotes, no trailing commas, and no comments. The error message points near the problem.' },
      { q: 'Can I format a large file?', a: 'Yes for typical API payloads. Extremely large texts may slow down the tab because everything stays in memory.' },
      { q: 'Does minify remove spaces only?', a: 'It re-serialises the parsed value as compact JSON. Invalid input is not changed.' },
    ],
  },
  pl: {
    title: 'Formatter i walidator JSON online',
    description:
      'Upiększaj, minifikuj i waliduj JSON w przeglądarce. Błędy składni od razu. Nic nie jest wysyłane — dane zostają lokalnie.',
    h1: 'Formatter JSON',
    intro: 'Wklej JSON, aby go ładnie sformatować, zminifikować albo sprawdzić poprawność. Całość działa na Twoim urządzeniu.',
    steps: [
      'Wklej JSON do pola.',
      'Ustaw wcięcie i naciśnij Upiększ — albo Minifikuj, by dostać jedną linię.',
      'Popraw ewentualny błąd parsera i skopiuj wynik.',
    ],
    faq: [
      { q: 'Czy JSON trafia na serwer?', a: 'Nie. Parsowanie i formatowanie odbywają się tylko w przeglądarce.' },
      { q: 'Dlaczego dostaję błąd?', a: 'JSON jest ścisły: klucze w cudzysłowach, bez przecinków na końcu i bez komentarzy. Komunikat wskazuje okolice problemu.' },
      { q: 'Czy ogarnie duży plik?', a: 'Tak dla typowych odpowiedzi API. Bardzo duże teksty mogą spowolnić kartę, bo wszystko zostaje w pamięci.' },
      { q: 'Czy minifikacja tylko kasuje spacje?', a: 'Ponownie serializuje sparsowaną wartość do zwartego JSON. Niepoprawne dane nie są zmieniane.' },
    ],
  },
} satisfies Localized<ToolContent>;
