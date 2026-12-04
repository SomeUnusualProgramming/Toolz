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
  es: {
    title: 'Codificar y decodificar Base64 en línea',
    description: 'Codifica texto UTF-8 en Base64 o vuelve a convertir Base64 en texto desde el navegador. Útil para URL de datos y depuración. No se sube nada.',
    h1: 'Codificar y decodificar Base64',
    intro: 'Convierte texto UTF-8 o archivos a Base64 y viceversa. Admite salida segura para URL y la opción de omitir el relleno.',
    steps: [
      'Pega texto o elige un archivo para codificar; para decodificar, pega texto Base64.',
      'Si quieres, selecciona el alfabeto seguro para URL o elimina el relleno.',
      'Copia el resultado para usarlo donde lo necesites.',
    ],
    faq: [
      { q: '¿Se sube mi texto?', a: 'No. La codificación y la decodificación se realizan únicamente en tu navegador.' },
      { q: '¿Admite Unicode?', a: 'Sí. El texto se convierte a UTF-8 antes de codificarse en Base64, por lo que admite tildes y emojis.' },
      { q: '¿Por qué falla la decodificación?', a: 'La entrada debe ser Base64 válido que contenga texto UTF-8. Se aceptan espacios y el relleno omitido.' },
      { q: '¿Puedo codificar archivos?', a: 'Sí. Elige cualquier archivo y sus bytes se codificarán directamente; el resultado Base64 aparecerá como texto.' },
      { q: '¿Qué es Base64 seguro para URL?', a: 'Sustituye + y / por - y _, evitando caracteres reservados en las URL.' },
    ],
  },
  fr: {
    title: 'Encoder et décoder du Base64 en ligne',
    description: 'Encodez du texte UTF-8 en Base64 ou décodez du Base64 dans votre navigateur. Pratique pour les URL de données et le débogage. Aucun envoi.',
    h1: 'Encoder et décoder du Base64',
    intro: 'Convertissez du texte UTF-8 ou un fichier en Base64 et inversement. La sortie compatible avec les URL et la suppression du remplissage sont disponibles.',
    steps: [
      'Collez du texte ou choisissez un fichier à encoder ; pour décoder, collez du Base64.',
      'Vous pouvez choisir l’alphabet compatible avec les URL ou supprimer le remplissage.',
      'Copiez le résultat pour l’utiliser ailleurs.',
    ],
    faq: [
      { q: 'Mon texte est-il envoyé ?', a: 'Non. L’encodage et le décodage s’effectuent uniquement dans votre navigateur.' },
      { q: 'Unicode est-il pris en charge ?', a: 'Oui. Le texte est encodé en UTF-8 avant le Base64 ; les accents et les emojis fonctionnent donc.' },
      { q: 'Pourquoi le décodage échoue-t-il ?', a: 'L’entrée doit être du Base64 valide contenant du texte UTF-8. Les espaces et l’absence de remplissage sont acceptés.' },
      { q: 'Puis-je encoder des fichiers ?', a: 'Oui. Choisissez n’importe quel fichier : ses octets sont encodés directement et le résultat Base64 s’affiche sous forme de texte.' },
      { q: 'Qu’est-ce que le Base64 compatible avec les URL ?', a: 'Il remplace + et / par - et _, ce qui évite les caractères réservés dans les URL.' },
    ],
  },
} satisfies Localized<ToolContent>;
