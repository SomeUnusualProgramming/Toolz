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
  es: {
    title: 'Herramientas de imagen: recortar, cambiar tamaño y convertir',
    description: 'Recorta, cambia el tamaño, convierte y comprime imágenes PNG, JPG, WebP y otros formatos en tu navegador. Los archivos permanecen en tu dispositivo.',
    h1: 'Herramientas de imagen',
    intro: 'Realiza las ediciones de imagen más habituales en un solo lugar. Combina recorte, cambio de tamaño, conversión de formato y calidad, y descarga tus imágenes.',
    steps: [
      'Añade una o varias imágenes.',
      'Elige las operaciones: recorte, cambio de tamaño, formato de salida y calidad.',
      'Procesa y descarga las imágenes resultantes.',
    ],
    faq: [
      { q: '¿Cómo se calcula la posición?', a: 'La posición indica el borde superior izquierdo del área de recorte como porcentaje de la imagen original.' },
      { q: '¿Puedo combinar ediciones?', a: 'Sí. Activa el recorte o el cambio de tamaño y elige el formato y la calidad. Las ediciones seleccionadas se aplican juntas.' },
      { q: '¿Se suben mis imágenes?', a: 'No. El recorte y la exportación se realizan localmente en tu navegador.' },
    ],
  },
  fr: {
    title: 'Outils image : recadrer, redimensionner et convertir',
    description: 'Recadrez, redimensionnez, convertissez et compressez des images PNG, JPG, WebP et d’autres formats dans votre navigateur. Les fichiers restent sur votre appareil.',
    h1: 'Outils image',
    intro: 'Effectuez les retouches courantes au même endroit. Combinez recadrage, redimensionnement, format de sortie et qualité, puis téléchargez vos images.',
    steps: [
      'Ajoutez une ou plusieurs images.',
      'Choisissez les opérations : recadrage, redimensionnement, format de sortie et qualité.',
      'Traitez les images et téléchargez les résultats.',
    ],
    faq: [
      { q: 'Comment la position est-elle calculée ?', a: 'La position désigne le bord supérieur gauche de la zone de recadrage, exprimé en pourcentage de l’image d’origine.' },
      { q: 'Puis-je combiner plusieurs retouches ?', a: 'Oui. Activez le recadrage ou le redimensionnement et choisissez le format et la qualité. Les opérations sélectionnées sont appliquées ensemble.' },
      { q: 'Mes images sont-elles envoyées ?', a: 'Non. Le recadrage et l’exportation se font localement dans votre navigateur.' },
    ],
  },
} satisfies Localized<ToolContent>;
