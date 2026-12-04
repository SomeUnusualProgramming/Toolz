import type { Localized, ToolContent } from '../../core/types';

export default {
  en: {
    title: 'File converter and archive manager',
    description: 'Convert common document, image, audio, video and ebook formats in your browser. Unpack or create ZIP/TAR archives locally.',
    h1: 'File converter & archive manager',
    intro: 'Convert supported document, image, audio, video and ebook formats right in your browser. You can also unpack ZIP/TAR files or create an archive from selected files.',
    steps: [
      'Choose whether to convert formats or manage an archive, then add your files.',
      'Choose an input format manually if needed, then select an enabled output format.',
      'Press Convert file and download the result.',
    ],
    faq: [
      { q: 'Are my files uploaded?', a: 'No. Conversion runs in your browser, on your device. This tool does not send files to a server.' },
      { q: 'Which conversions are available?', a: 'ZIP↔TAR; browser-decodable audio→WAV; basic DXF↔SVG; EPUB→TXT and TXT/Markdown/HTML→EPUB; CSV↔TSV, CSV/TSV→JSON and JSON→CSV/TSV; TXT/Markdown→HTML or PDF; HTML→TXT; PNG/JPG/WebP/GIF/BMP→PNG/JPG/WebP or PDF; and supported MP4/MOV/OGV→WebM.' },
      { q: 'Can I unpack or create archives?', a: 'Yes. ZIP and TAR files can be unpacked locally, and selected files can be packed into ZIP or TAR. Paths are validated; archives are limited to 1,000 entries and 64 MB total expanded data. Directories, timestamps and other metadata are not preserved.' },
      { q: 'How does audio conversion work?', a: 'MP3, OGG, M4A, AAC or FLAC audio that this browser can decode can be converted to 16-bit PCM WAV. WAV is already an output format. Files are limited to 20 MB and five minutes; codec support varies by browser.' },
      { q: 'Which CAD entities are supported?', a: 'The DXF↔SVG converter handles 2D LINE, CIRCLE and LWPOLYLINE entities, and SVG line, circle, polyline and polygon elements. It does not convert 3D geometry, arcs, blocks, SVG paths, transforms, dimensions, styling or units.' },
      { q: 'What does the eBook converter preserve?', a: 'EPUB can be extracted to chapter text, and TXT, Markdown or HTML can be packaged as a simple EPUB. Book styling, images, navigation and other metadata are not preserved.' },
      { q: 'Can I convert videos?', a: 'MP4, MOV or OGV files supported by the browser can be recorded locally as WebM when MediaRecorder and video capture are available. The limit is 100 MB and three minutes; the output is re-encoded and browser playback or codec support may prevent conversion.' },
      { q: 'Are animated GIFs preserved?', a: 'No. When converting a GIF image, the browser decodes its first frame, so the result is a still image.' },
      { q: 'Can every browser decode every image?', a: 'Image decoding and encoding depend on browser support. If your browser cannot read an image or encode the chosen output, the tool reports an error instead of renaming the file.' },
      { q: 'Does text-to-PDF support every character?', a: 'Text PDFs use pdf-lib’s built-in Helvetica font, which cannot encode every Unicode character. Unsupported characters cause the conversion to fail rather than being silently replaced.' },
    ],
  },
  pl: {
    title: 'Konwerter plików i archiwów',
    description: 'Konwertuj popularne formaty dokumentów, obrazów, audio, wideo i e-booków w przeglądarce. Rozpakowuj i twórz archiwa ZIP/TAR.',
    h1: 'Konwerter plików i archiwów',
    intro: 'Konwertuj obsługiwane formaty dokumentów, obrazów, audio, wideo i e-booków bezpośrednio w przeglądarce. Możesz też rozpakowywać ZIP/TAR lub tworzyć archiwa z wybranych plików.',
    steps: [
      'Wybierz konwersję formatów albo obsługę archiwum, a następnie dodaj pliki.',
      'W razie potrzeby wybierz ręcznie format wejściowy, a następnie jeden z dostępnych formatów wyjściowych.',
      'Naciśnij „Konwertuj plik” i pobierz wynik.',
    ],
    faq: [
      { q: 'Czy pliki są wysyłane na serwer?', a: 'Nie. Konwersja odbywa się lokalnie, w przeglądarce na Twoim urządzeniu. Narzędzie nie wysyła plików na serwer.' },
      { q: 'Jakie konwersje są dostępne?', a: 'ZIP↔TAR; obsługiwane audio→WAV; proste DXF↔SVG; EPUB→TXT i TXT/Markdown/HTML→EPUB; CSV↔TSV, CSV/TSV→JSON i JSON→CSV/TSV; TXT/Markdown→HTML lub PDF; HTML→TXT; PNG/JPG/WebP/GIF/BMP→PNG/JPG/WebP lub PDF; oraz obsługiwane MP4/MOV/OGV→WebM.' },
      { q: 'Czy mogę rozpakować lub utworzyć archiwum?', a: 'Tak. Możesz lokalnie rozpakować ZIP lub TAR oraz spakować wybrane pliki do ZIP lub TAR. Ścieżki są sprawdzane; limit wynosi 1000 wpisów i 64 MB łącznej zawartości. Katalogi, daty i pozostałe metadane nie są zachowywane.' },
      { q: 'Jak działa konwersja audio?', a: 'Pliki MP3, OGG, M4A, AAC lub FLAC, które przeglądarka potrafi odczytać, można zamienić na WAV 16-bit PCM. WAV jest już formatem wyjściowym. Limit to 20 MB i pięć minut; obsługa kodeków zależy od przeglądarki.' },
      { q: 'Jakie elementy CAD są obsługiwane?', a: 'Konwerter DXF↔SVG obsługuje elementy 2D LINE, CIRCLE i LWPOLYLINE oraz elementy SVG line, circle, polyline i polygon. Nie obsługuje geometrii 3D, łuków, bloków, ścieżek SVG, transformacji, wymiarowania, stylów ani jednostek.' },
      { q: 'Co zachowuje konwerter e-booków?', a: 'EPUB można wyodrębnić do tekstu rozdziałów, a TXT, Markdown lub HTML zapakować jako prosty EPUB. Formatowanie, obrazy, nawigacja i pozostałe metadane książki nie są zachowywane.' },
      { q: 'Czy można konwertować wideo?', a: 'Pliki MP4, MOV lub OGV obsługiwane przez przeglądarkę można lokalnie nagrać jako WebM, jeśli dostępne są MediaRecorder i przechwytywanie wideo. Limit to 100 MB i trzy minuty; wynik jest kodowany ponownie, a odtwarzanie lub kodek mogą uniemożliwić konwersję.' },
      { q: 'Czy animowane GIF-y zachowują animację?', a: 'Nie. Przeglądarka odczytuje pierwszą klatkę GIF-a, więc wynikiem jest nieruchomy obraz.' },
      { q: 'Czy każda przeglądarka odczyta każdy obraz?', a: 'Odczyt i zapis obrazów zależy od obsługi formatów w przeglądarce. Jeśli nie potrafi ona odczytać obrazu lub zapisać wybranego formatu, narzędzie zgłosi błąd zamiast zmienić samą nazwę pliku.' },
      { q: 'Czy PDF z tekstu obsługuje wszystkie znaki?', a: 'Pliki PDF z tekstu używają wbudowanej czcionki Helvetica z pdf-lib, która nie koduje wszystkich znaków Unicode. Konwersja zgłosi błąd dla nieobsługiwanych znaków zamiast po cichu je zastępować.' },
    ],
  },
} satisfies Localized<ToolContent>;
