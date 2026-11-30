import type { Localized, ToolContent } from '../../core/types';

export default {
  en: {
    title: 'Base64 encode and decode online',
    description:
      'Encode UTF-8 text to Base64 or decode Base64 back to text in your browser. Useful for data URLs and debugging. Nothing is uploaded.',
    h1: 'Base64 encode & decode',
    intro: 'Convert UTF-8 text or a file to Base64 and back. URL-safe output and optional padding are supported.',
    steps: [
      'Paste text or choose a file to encode; paste Base64 to decode.',
      'Optionally choose the URL-safe alphabet or omit padding.',
      'Copy the output when you need it elsewhere.',
    ],
    faq: [
      { q: 'Is my text uploaded?', a: 'No. Encoding and decoding run only in your browser.' },
      { q: 'Does it support Unicode?', a: 'Yes. Text is encoded as UTF-8 before Base64, so accents and emoji work.' },
      { q: 'Why does decode fail?', a: 'The input must be valid Base64 containing UTF-8 text. Spaces and omitted padding are accepted.' },
      { q: 'Can I encode files?', a: 'Yes. Choose any file and its bytes are encoded directly; the Base64 result is shown as text.' },
      { q: 'What is URL-safe Base64?', a: 'It replaces + and / with - and _, which avoids reserved characters in URLs.' },
    ],
  },
  pl: {
    title: 'Base64 kodowanie i dekodowanie online',
    description:
      'Koduj tekst UTF-8 do Base64 lub dekoduj Base64 z powrotem w przeglądarce. Przydatne przy data URL i debugowaniu. Nic nie jest wysyłane.',
    h1: 'Base64 kodowanie i dekodowanie',
    intro: 'Koduj tekst UTF-8 lub plik do Base64 i z powrotem. Dostępny jest wariant URL-safe i pomijanie paddingu.',
    steps: [
      'Wklej tekst albo wybierz plik do zakodowania; do dekodowania wklej Base64.',
      'Opcjonalnie wybierz alfabet URL-safe lub pomiń padding.',
      'Skopiuj wynik, gdy go potrzebujesz.',
    ],
    faq: [
      { q: 'Czy tekst jest wysyłany?', a: 'Nie. Kodowanie i dekodowanie działają tylko w przeglądarce.' },
      { q: 'Czy obsługuje Unicode?', a: 'Tak. Tekst jest kodowany jako UTF-8 przed Base64, więc działają polskie znaki i emoji.' },
      { q: 'Dlaczego dekodowanie się nie udaje?', a: 'Wejście musi być poprawnym Base64 zawierającym tekst UTF-8. Spacje i brak paddingu są akceptowane.' },
      { q: 'Czy mogę kodować pliki?', a: 'Tak. Wybierz dowolny plik, a jego bajty zostaną zakodowane bezpośrednio do Base64.' },
      { q: 'Co to Base64 URL-safe?', a: 'Zamienia + i / na - i _, dzięki czemu znaki nie kolidują z adresami URL.' },
    ],
  },
} satisfies Localized<ToolContent>;
