import type { Localized, ToolContent } from '../../core/types';

export default {
  en: {
    title: 'Compress images online to WebP or JPG',
    description:
      'Reduce image file size in your browser. Export as WebP or JPG with a quality slider. Your files stay on your device.',
    h1: 'Image compressor',
    intro: 'Make images smaller for the web or email. Choose quality and whether to keep the original filename. Everything runs locally.',
    steps: [
      'Add the images you want to shrink.',
      'Choose WebP (usually smallest) or JPG, set quality and choose the output filename.',
      'Press Compress and download the results.',
    ],
    faq: [
      { q: 'Will quality look worse?', a: 'At 75–85 most photos look fine. Drop lower only when file size matters more than detail.' },
      { q: 'Why WebP?', a: 'WebP usually beats JPG at the same visual quality, so files end up smaller.' },
      { q: 'What about PNG transparency?', a: 'JPG and lossy WebP do not keep transparency. Transparent areas become white in JPG.' },
      { q: 'Are metadata preserved?', a: 'No. The browser canvas removes metadata such as EXIF when exporting the compressed image.' },
      { q: 'Is anything uploaded?', a: 'No. Compression happens in your browser.' },
    ],
  },
  pl: {
    title: 'Kompresja obrazów online do WebP lub JPG',
    description:
      'Zmniejszaj rozmiar obrazów w przeglądarce. Eksportuj jako WebP lub JPG z suwakiem jakości. Pliki zostają na Twoim urządzeniu.',
    h1: 'Kompresor obrazów',
    intro: 'Zmniejsz obrazy pod stronę lub e-mail. Ustaw jakość i zdecyduj, czy zachować oryginalną nazwę pliku. Wszystko działa lokalnie.',
    steps: [
      'Dodaj obrazy, które chcesz zmniejszyć.',
      'Wybierz WebP (zwykle najmniejszy) lub JPG, ustaw jakość i nazwę pliku wynikowego.',
      'Naciśnij Kompresuj i pobierz wyniki.',
    ],
    faq: [
      { q: 'Czy jakość będzie gorsza?', a: 'Przy 75–85 większość zdjęć wygląda dobrze. Idź niżej tylko gdy rozmiar pliku jest ważniejszy niż detale.' },
      { q: 'Dlaczego WebP?', a: 'WebP zwykle bije JPG przy tej samej jakości wizualnej, więc pliki są mniejsze.' },
      { q: 'A przezroczystość PNG?', a: 'JPG i lossy WebP nie zachowują przezroczystości. W JPG przezroczyste miejsca stają się białe.' },
      { q: 'Czy metadane są zachowywane?', a: 'Nie. Canvas w przeglądarce usuwa metadane, takie jak EXIF, podczas eksportu skompresowanego obrazu.' },
      { q: 'Czy coś jest wysyłane?', a: 'Nie. Kompresja odbywa się w przeglądarce.' },
    ],
  },
} satisfies Localized<ToolContent>;
