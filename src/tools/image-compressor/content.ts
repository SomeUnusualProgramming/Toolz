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
  es: {
    title: 'Comprimir imágenes en línea a WebP o JPG',
    description: 'Reduce el tamaño de las imágenes en tu navegador. Exporta a WebP o JPG con un control de calidad. Los archivos permanecen en tu dispositivo.',
    h1: 'Compresor de imágenes',
    intro: 'Reduce el tamaño de las imágenes para la web o el correo. Elige la calidad y si quieres conservar el nombre original. Todo se procesa localmente.',
    steps: [
      'Añade las imágenes que quieras reducir.',
      'Elige WebP (normalmente el más pequeño) o JPG, configura la calidad y el nombre del archivo.',
      'Pulsa Comprimir y descarga los resultados.',
    ],
    faq: [
      { q: '¿Se notará una pérdida de calidad?', a: 'Con un valor de 75–85, la mayoría de las fotos se ven bien. Usa valores inferiores solo si el tamaño importa más que el detalle.' },
      { q: '¿Por qué WebP?', a: 'WebP suele ofrecer archivos más pequeños que JPG con una calidad visual similar.' },
      { q: '¿Qué pasa con la transparencia de PNG?', a: 'JPG y WebP con pérdida no conservan la transparencia. En JPG, las zonas transparentes se vuelven blancas.' },
      { q: '¿Se conservan los metadatos?', a: 'No. El canvas del navegador elimina metadatos como EXIF al exportar la imagen comprimida.' },
      { q: '¿Se suben los archivos?', a: 'No. La compresión se realiza en tu navegador.' },
    ],
  },
  fr: {
    title: 'Compresser des images en WebP ou JPG en ligne',
    description: 'Réduisez la taille des images dans votre navigateur. Exportez en WebP ou JPG avec un réglage de qualité. Vos fichiers restent sur votre appareil.',
    h1: 'Compresseur d’images',
    intro: 'Réduisez la taille des images pour le Web ou les e-mails. Choisissez la qualité et la conservation du nom d’origine. Tout est traité localement.',
    steps: [
      'Ajoutez les images à réduire.',
      'Choisissez WebP (souvent le plus léger) ou JPG, réglez la qualité et le nom du fichier.',
      'Cliquez sur Compresser et téléchargez les résultats.',
    ],
    faq: [
      { q: 'La qualité sera-t-elle moins bonne ?', a: 'À 75–85, la plupart des photos restent satisfaisantes. Baissez davantage seulement si la taille compte plus que les détails.' },
      { q: 'Pourquoi choisir WebP ?', a: 'À qualité visuelle comparable, WebP produit généralement des fichiers plus légers que JPG.' },
      { q: 'Que devient la transparence PNG ?', a: 'JPG et WebP avec perte ne conservent pas la transparence. Avec JPG, les zones transparentes deviennent blanches.' },
      { q: 'Les métadonnées sont-elles conservées ?', a: 'Non. Le canvas du navigateur supprime les métadonnées comme EXIF lors de l’exportation.' },
      { q: 'Les fichiers sont-ils envoyés ?', a: 'Non. La compression se déroule dans votre navigateur.' },
    ],
  },
} satisfies Localized<ToolContent>;
