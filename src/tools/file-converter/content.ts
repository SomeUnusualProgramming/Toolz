import type { Localized, ToolContent } from '../../core/types';

export default {
  en: {
    title: 'Local file converter for documents and images',
    description: 'Convert ZIP/TAR, browser-decodable audio, basic DXF/SVG, EPUB, documents and images, plus supported video to WebM. Files stay local.',
    h1: 'File converter',
    intro: 'Choose a file and an output that is available for that format. Archives, audio, CAD drawings, eBooks, images, documents and video are processed locally; no file is uploaded.',
    steps: [
      'Drop a file or choose one. Its format is detected from its name and file type when possible.',
      'Choose an input format manually if needed, then select an enabled output format.',
      'Press Convert file and download the result.',
    ],
    faq: [
      { q: 'Are my files uploaded?', a: 'No. Conversion runs in your browser, on your device. This tool does not send files to a server.' },
      { q: 'Which conversions are available?', a: 'ZIP↔TAR; browser-decodable audio→WAV; basic DXF↔SVG; EPUB→TXT and TXT→EPUB; CSV↔TSV, CSV/TSV→JSON and JSON→CSV/TSV; TXT/Markdown→HTML or PDF; HTML→TXT; PNG/JPG/WebP/GIF/BMP→PNG/JPG/WebP or PDF; and supported MP4/MOV/OGV→WebM.' },
      { q: 'Which archive conversions work?', a: 'Unencrypted ZIP files using stored or deflate compression can be converted to uncompressed TAR, and ordinary TAR files to ZIP. Archives are limited to 25 MB input and 64 MB expanded data, with up to 1,000 entries. Directories, timestamps and other archive metadata are not preserved; TAR.GZ is not supported.' },
      { q: 'How does audio conversion work?', a: 'MP3, OGG, M4A, AAC or FLAC audio that this browser can decode can be converted to 16-bit PCM WAV. WAV is already an output format. Files are limited to 20 MB and five minutes; codec support varies by browser.' },
      { q: 'Which CAD entities are supported?', a: 'The DXF↔SVG converter handles 2D LINE, CIRCLE and LWPOLYLINE entities, and SVG line, circle, polyline and polygon elements. It does not convert 3D geometry, arcs, blocks, SVG paths, transforms, dimensions, styling or units.' },
      { q: 'What does the eBook converter preserve?', a: 'EPUB can be extracted to chapter text, and TXT can be packaged as a simple EPUB. Book styling, images, navigation and other metadata are not preserved.' },
      { q: 'Can I convert videos?', a: 'MP4, MOV or OGV files supported by the browser can be recorded locally as WebM when MediaRecorder and video capture are available. The limit is 100 MB and three minutes; the output is re-encoded and browser playback or codec support may prevent conversion.' },
      { q: 'Are animated GIFs preserved?', a: 'No. When converting a GIF image, the browser decodes its first frame, so the result is a still image.' },
      { q: 'Can every browser decode every image?', a: 'Image decoding and encoding depend on browser support. If your browser cannot read an image or encode the chosen output, the tool reports an error instead of renaming the file.' },
      { q: 'Does text-to-PDF support every character?', a: 'Text PDFs use pdf-lib’s built-in Helvetica font, which cannot encode every Unicode character. Unsupported characters cause the conversion to fail rather than being silently replaced.' },
    ],
  },
  pl: {
    title: 'Lokalny konwerter dokumentów i obrazów',
    description: 'Konwertuj ZIP/TAR, obsługiwane audio, proste DXF/SVG, EPUB, dokumenty, obrazy i wideo do WebM. Pliki pozostają lokalnie.',
    h1: 'Konwerter plików',
    intro: 'Wybierz plik i format wyjściowy dostępny dla danego typu. Archiwa, audio, rysunki CAD, e-booki, obrazy, dokumenty i wideo są przetwarzane lokalnie — pliki nie są wysyłane.',
    steps: [
      'Upuść plik lub wybierz go z urządzenia. Jeśli to możliwe, format zostanie wykryty na podstawie nazwy i typu.',
      'W razie potrzeby wybierz ręcznie format wejściowy, a następnie jeden z dostępnych formatów wyjściowych.',
      'Naciśnij „Konwertuj plik” i pobierz wynik.',
    ],
    faq: [
      { q: 'Czy pliki są wysyłane na serwer?', a: 'Nie. Konwersja odbywa się lokalnie, w przeglądarce na Twoim urządzeniu. Narzędzie nie wysyła plików na serwer.' },
      { q: 'Jakie konwersje są dostępne?', a: 'ZIP↔TAR; obsługiwane audio→WAV; proste DXF↔SVG; EPUB→TXT i TXT→EPUB; CSV↔TSV, CSV/TSV→JSON i JSON→CSV/TSV; TXT/Markdown→HTML lub PDF; HTML→TXT; PNG/JPG/WebP/GIF/BMP→PNG/JPG/WebP lub PDF; oraz obsługiwane MP4/MOV/OGV→WebM.' },
      { q: 'Jakie konwersje archiwów działają?', a: 'Nieszyfrowane ZIP z kompresją bezstratną lub deflate można zamienić na nieskompresowany TAR, a zwykły TAR na ZIP. Limit archiwum wejściowego to 25 MB, danych po rozpakowaniu 64 MB i 1000 plików. Katalogi, daty i pozostałe metadane nie są zachowywane; TAR.GZ nie jest obsługiwany.' },
      { q: 'Jak działa konwersja audio?', a: 'Pliki MP3, OGG, M4A, AAC lub FLAC, które przeglądarka potrafi odczytać, można zamienić na WAV 16-bit PCM. WAV jest już formatem wyjściowym. Limit to 20 MB i pięć minut; obsługa kodeków zależy od przeglądarki.' },
      { q: 'Jakie elementy CAD są obsługiwane?', a: 'Konwerter DXF↔SVG obsługuje elementy 2D LINE, CIRCLE i LWPOLYLINE oraz elementy SVG line, circle, polyline i polygon. Nie obsługuje geometrii 3D, łuków, bloków, ścieżek SVG, transformacji, wymiarowania, stylów ani jednostek.' },
      { q: 'Co zachowuje konwerter e-booków?', a: 'EPUB można wyodrębnić do tekstu rozdziałów, a TXT zapakować jako prosty EPUB. Formatowanie, obrazy, nawigacja i pozostałe metadane książki nie są zachowywane.' },
      { q: 'Czy można konwertować wideo?', a: 'Pliki MP4, MOV lub OGV obsługiwane przez przeglądarkę można lokalnie nagrać jako WebM, jeśli dostępne są MediaRecorder i przechwytywanie wideo. Limit to 100 MB i trzy minuty; wynik jest kodowany ponownie, a odtwarzanie lub kodek mogą uniemożliwić konwersję.' },
      { q: 'Czy animowane GIF-y zachowują animację?', a: 'Nie. Przeglądarka odczytuje pierwszą klatkę GIF-a, więc wynikiem jest nieruchomy obraz.' },
      { q: 'Czy każda przeglądarka odczyta każdy obraz?', a: 'Odczyt i zapis obrazów zależy od obsługi formatów w przeglądarce. Jeśli nie potrafi ona odczytać obrazu lub zapisać wybranego formatu, narzędzie zgłosi błąd zamiast zmienić samą nazwę pliku.' },
      { q: 'Czy PDF z tekstu obsługuje wszystkie znaki?', a: 'Pliki PDF z tekstu używają wbudowanej czcionki Helvetica z pdf-lib, która nie koduje wszystkich znaków Unicode. Konwersja zgłosi błąd dla nieobsługiwanych znaków zamiast po cichu je zastępować.' },
    ],
  },
} satisfies Localized<ToolContent>;
