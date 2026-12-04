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
  es: {
    title: 'Cambiar el tamaño de imágenes por anchura o porcentaje',
    description: 'Cambia el tamaño de imágenes PNG, JPG y WebP en tu navegador. Define una anchura, altura o porcentaje; los archivos permanecen en tu dispositivo.',
    h1: 'Redimensionador de imágenes',
    intro: 'Escala una o varias imágenes por porcentaje o hasta una anchura máxima. El procesamiento se realiza en tu navegador.',
    steps: [
      'Arrastra las imágenes o selecciónalas en tu dispositivo.',
      'Elige porcentaje o anchura máxima y configura el valor.',
      'Si quieres, selecciona un formato de salida y pulsa Redimensionar.',
    ],
    faq: [
      { q: '¿Se suben mis imágenes?', a: 'No. El cambio de tamaño se realiza en tu navegador. No se envía nada a un servidor.' },
      { q: '¿Se conserva la proporción?', a: 'Sí. La altura siempre cambia en proporción a la anchura.' },
      { q: '¿Qué hace la anchura máxima?', a: 'Las imágenes que superan el límite se reducen a esa anchura. Las más pequeñas no cambian.' },
      { q: '¿Puedo ampliar una foto pequeña?', a: 'Sí, con un porcentaje superior al 100 %, pero ampliar no añade detalles reales y el resultado puede verse borroso.' },
    ],
  },
  fr: {
    title: 'Redimensionner des images par largeur ou pourcentage',
    description: 'Redimensionnez des images PNG, JPG et WebP dans votre navigateur. Définissez une largeur, une hauteur ou un pourcentage ; les fichiers restent sur votre appareil.',
    h1: 'Redimensionneur d’images',
    intro: 'Redimensionnez une ou plusieurs images en pourcentage ou selon une largeur maximale. Le traitement reste dans votre navigateur.',
    steps: [
      'Déposez vos images ou sélectionnez-les sur votre appareil.',
      'Choisissez un pourcentage ou une largeur maximale, puis indiquez la valeur.',
      'Vous pouvez choisir un format de sortie, puis cliquer sur Redimensionner.',
    ],
    faq: [
      { q: 'Mes images sont-elles envoyées ?', a: 'Non. Le redimensionnement s’effectue dans votre navigateur. Rien n’est envoyé à un serveur.' },
      { q: 'Les proportions sont-elles conservées ?', a: 'Oui. La hauteur est toujours redimensionnée proportionnellement à la largeur.' },
      { q: 'À quoi sert la largeur maximale ?', a: 'Les images plus larges que la limite sont réduites à cette largeur. Les plus petites restent inchangées.' },
      { q: 'Puis-je agrandir une petite photo ?', a: 'Oui, avec un pourcentage supérieur à 100 %, mais l’agrandissement ne crée pas de détails réels et le résultat peut paraître flou.' },
    ],
  },
} satisfies Localized<ToolContent>;
