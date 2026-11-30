import type { Localized, ToolContent } from '../../core/types';

export default {
  en: {
    title: 'Crop images online',
    description: 'Crop PNG, JPG, WebP and other images in your browser. Choose position and size, then download each cropped image locally.',
    h1: 'Image cropper',
    intro: 'Crop out the area you need from one or many images. The crop settings are percentages, so they scale for every image.',
    steps: [
      'Add one or more images.',
      'Set horizontal and vertical position, crop size and output format.',
      'Press Crop and download the cropped images.',
    ],
    faq: [
      { q: 'How is position calculated?', a: 'Position marks the top-left edge of the crop area as a percentage of the original image.' },
      { q: 'Does cropping keep image quality?', a: 'It removes pixels outside the selected area. The browser preserves the remaining pixels without adding extra scaling.' },
      { q: 'Are my images uploaded?', a: 'No. Cropping and export happen locally in your browser.' },
    ],
  },
  pl: {
    title: 'Przycinanie zdjęć i obrazów online',
    description: 'Przycinaj PNG, JPG, WebP i inne obrazy w przeglądarce. Ustaw pozycję i rozmiar kadru, a potem pobierz pliki lokalnie.',
    h1: 'Przycinanie obrazów',
    intro: 'Wykroj żądany fragment jednego lub wielu obrazów. Ustawienia kadru są procentowe i działają dla obrazów o różnych wymiarach.',
    steps: [
      'Dodaj jeden lub kilka obrazów.',
      'Ustaw położenie poziome i pionowe, rozmiar kadru oraz format wyniku.',
      'Naciśnij Przytnij i pobierz przycięte obrazy.',
    ],
    faq: [
      { q: 'Jak działa pozycja kadru?', a: 'Pozycja określa górny lewy narożnik kadru jako procent wymiaru oryginalnego obrazu.' },
      { q: 'Czy przycinanie zachowuje jakość?', a: 'Usuwa piksele poza zaznaczonym obszarem. Pozostałe piksele są zachowywane bez dodatkowego skalowania.' },
      { q: 'Czy obrazy są wysyłane?', a: 'Nie. Przycinanie i eksport odbywają się lokalnie w przeglądarce.' },
    ],
  },
} satisfies Localized<ToolContent>;
