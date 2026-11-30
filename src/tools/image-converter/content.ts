import type { Localized, ToolContent } from '../../core/types';

export default {
  en: {
    title: 'Convert images to WebP, JPG or PNG online',
    description:
      'Convert PNG, JPG, WebP, GIF and BMP images in your browser. Files stay on your device, no upload and no sign-up. Convert several images at once.',
    h1: 'Image converter',
    intro:
      'Change the format of one or many images. The conversion runs in your browser, so your pictures never leave your device.',
    steps: [
      'Drop your images into the box or choose them from your device.',
      'Pick the format you need: WebP is smallest, JPG works everywhere, PNG keeps transparency.',
      'Press Convert, then download each file.',
    ],
    faq: [
      { q: 'Are my images uploaded anywhere?', a: 'No. The conversion happens in your browser, on your device. Nothing is sent to a server.' },
      {
        q: 'Which format should I choose?',
        a: 'Use WebP for websites: it is usually much smaller than JPG or PNG at similar quality. Use JPG for photos you share with people or programs that may not support WebP. Use PNG when you need transparency or sharp edges, such as logos and screenshots.',
      },
      { q: 'What happens to transparency when I convert to JPG?', a: 'JPG cannot store transparency, so transparent areas become white.' },
      { q: 'Does it convert animated GIFs?', a: 'Only the first frame is converted. The result is a still image.' },
      { q: 'Is EXIF data kept?', a: 'No. Location and camera data are not copied to the converted file.' },
      {
        q: 'Is there a size limit?',
        a: 'Each file can be up to 25 MB. Very large images may fail on phones with little memory. If that happens, try a smaller image.',
      },
    ],
  },
  pl: {
    title: 'Konwerter obrazów online: WebP, JPG i PNG',
    description:
      'Zamieniaj obrazy PNG, JPG, WebP, GIF i BMP w przeglądarce. Pliki zostają na Twoim urządzeniu, bez wysyłania i rejestracji. Konwertuj wiele naraz.',
    h1: 'Konwerter obrazów',
    intro:
      'Zmień format jednego lub wielu obrazów. Konwersja odbywa się w przeglądarce, więc zdjęcia nie opuszczają Twojego urządzenia.',
    steps: [
      'Przeciągnij obrazy do pola lub wybierz je z urządzenia.',
      'Wybierz format: WebP jest najmniejszy, JPG działa wszędzie, PNG zachowuje przezroczystość.',
      'Naciśnij Konwertuj i pobierz każdy plik.',
    ],
    faq: [
      { q: 'Czy moje obrazy są gdzieś wysyłane?', a: 'Nie. Konwersja odbywa się w przeglądarce, na Twoim urządzeniu. Nic nie trafia na serwer.' },
      {
        q: 'Jaki format wybrać?',
        a: 'WebP do stron internetowych: zwykle jest znacznie mniejszy niż JPG czy PNG przy podobnej jakości. JPG do zdjęć, które wysyłasz osobom lub programom bez obsługi WebP. PNG, gdy potrzebujesz przezroczystości lub ostrych krawędzi, np. w logotypach i zrzutach ekranu.',
      },
      { q: 'Co z przezroczystością przy konwersji do JPG?', a: 'JPG nie przechowuje przezroczystości, więc przezroczyste miejsca stają się białe.' },
      { q: 'Czy konwertuje animowane GIF-y?', a: 'Konwertowana jest tylko pierwsza klatka. Wynikiem jest obraz nieruchomy.' },
      { q: 'Czy dane EXIF są zachowane?', a: 'Nie. Lokalizacja i dane aparatu nie są kopiowane do przekonwertowanego pliku.' },
      {
        q: 'Czy jest limit rozmiaru?',
        a: 'Każdy plik może mieć do 25 MB. Bardzo duże obrazy mogą się nie udać na telefonach z małą ilością pamięci. Wtedy spróbuj z mniejszym obrazem.',
      },
    ],
  },
} satisfies Localized<ToolContent>;
