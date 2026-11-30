import type { Localized, ToolContent } from '../../core/types';

export default {
  en: {
    title: 'Resize images online by width or percent',
    description:
      'Resize PNG, JPG and WebP images in your browser. Set a target width, height or percentage. Files stay on your device — no upload.',
    h1: 'Image resizer',
    intro: 'Scale one or many images by percentage or down to a max width. Processing stays in your browser.',
    steps: [
      'Drop your images or choose them from your device.',
      'Choose percent or max width, then set the value.',
      'Optionally pick an output format, then press Resize.',
    ],
    faq: [
      { q: 'Are my images uploaded?', a: 'No. Resizing runs in your browser. Nothing is sent to a server.' },
      { q: 'Does it keep the aspect ratio?', a: 'Yes. Height always scales with width.' },
      { q: 'What does max width do?', a: 'Images wider than the limit shrink to that width. Smaller images stay unchanged.' },
      { q: 'Can I enlarge a small photo?', a: 'Yes with percent above 100%, but upscaling cannot add real detail. The result may look soft.' },
    ],
  },
  pl: {
    title: 'Zmiana rozmiaru obrazów online',
    description:
      'Zmieniaj rozmiar obrazów PNG, JPG i WebP w przeglądarce. Ustaw szerokość, wysokość lub procent. Pliki zostają na urządzeniu — bez wysyłania.',
    h1: 'Zmiana rozmiaru obrazu',
    intro: 'Przeskaluj jeden lub wiele obrazów procentowo albo do maksymalnej szerokości. Przetwarzanie zostaje w przeglądarce.',
    steps: [
      'Upuść obrazy lub wybierz je z urządzenia.',
      'Wybierz procent albo max. szerokość i ustaw wartość.',
      'Opcjonalnie wybierz format wyjściowy i naciśnij Zmień rozmiar.',
    ],
    faq: [
      { q: 'Czy obrazy są wysyłane?', a: 'Nie. Skalowanie działa w przeglądarce. Nic nie trafia na serwer.' },
      { q: 'Czy zachowuje proporcje?', a: 'Tak. Wysokość zawsze skaluje się wraz z szerokością.' },
      { q: 'Co robi max. szerokość?', a: 'Obrazy szersze niż limit są zmniejszane. Mniejsze zostają bez zmian.' },
      { q: 'Czy mogę powiększyć małe zdjęcie?', a: 'Tak przy procencie powyżej 100%, ale powiększanie nie doda prawdziwych szczegółów. Wynik może być miękki.' },
    ],
  },
} satisfies Localized<ToolContent>;
