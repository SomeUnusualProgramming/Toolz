import type { Localized, ToolContent } from '../../core/types';

export default {
  en: {
    title: 'Image tools: crop, resize and convert images',
    description: 'Crop, resize, convert and compress PNG, JPG, WebP and other images in your browser. Files stay on your device.',
    h1: 'Image tools',
    intro: 'Perform common image edits in one place. Combine cropping, resizing, format conversion and quality settings, then download your images.',
    steps: [
      'Add one or more images.',
      'Choose which operations to apply: crop, resize, output format and quality.',
      'Process and download the resulting images.',
    ],
    faq: [
      { q: 'How is position calculated?', a: 'Position marks the top-left edge of the crop area as a percentage of the original image.' },
      { q: 'Can I combine edits?', a: 'Yes. Enable cropping or resizing and choose the output format and quality. The selected edits are applied together.' },
      { q: 'Are my images uploaded?', a: 'No. Cropping and export happen locally in your browser.' },
    ],
  },
  pl: {
    title: 'Narzędzia obrazów: przycinanie, rozmiar i konwersja',
    description: 'Przycinaj, zmieniaj rozmiar, konwertuj i kompresuj PNG, JPG, WebP oraz inne obrazy w przeglądarce.',
    h1: 'Narzędzia obrazów',
    intro: 'Wykonuj najczęstsze edycje obrazów w jednym miejscu. Połącz przycinanie, zmianę rozmiaru, konwersję formatu i jakość.',
    steps: [
      'Dodaj jeden lub kilka obrazów.',
      'Wybierz potrzebne operacje: przycinanie, zmianę rozmiaru, format i jakość wyniku.',
      'Przetwórz i pobierz gotowe obrazy.',
    ],
    faq: [
      { q: 'Jak działa pozycja kadru?', a: 'Pozycja określa górny lewy narożnik kadru jako procent wymiaru oryginalnego obrazu.' },
      { q: 'Czy można łączyć operacje?', a: 'Tak. Włącz przycinanie lub zmianę rozmiaru i wybierz format oraz jakość. Wszystkie zaznaczone zmiany zostaną wykonane razem.' },
      { q: 'Czy obrazy są wysyłane?', a: 'Nie. Przycinanie i eksport odbywają się lokalnie w przeglądarce.' },
    ],
  },
} satisfies Localized<ToolContent>;
