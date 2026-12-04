import { useEffect, useRef, useState } from 'preact/hooks';
import type { Lang } from '../../core/types';
import { ToolError } from '../../core/types';
import {
  acceptedInputTypes,
  browserSupportsConversion,
  canConvert,
  detectFormat,
  FORMAT_CATEGORIES,
  getFormat,
  inputFormats,
  maxFileSizeMB,
  outputFormats,
  supportedOutputs,
  type FormatCategory,
  type FormatId,
} from './formats';
import { convertFile } from './convert';
import ArchivePanel from './ArchivePanel';

const T = {
  en: {
    dropTitle: 'Drop a file to get started',
    dropOr: 'or',
    browse: 'browse files',
    dropHint: 'One file at a time · processed locally',
    fileLimits: 'Limits vary by format · video up to 3 min',
    selectedFile: 'Selected file',
    detected: 'Detected',
    manuallyChosen: 'Input format',
    unknownFormat: 'Format not recognized. Choose an input type below to continue.',
    input: 'Input format',
    output: 'Output format',
    inputLocked: 'Detected input format is locked until you remove the file.',
    noFormats: 'No local formats available',
    unavailable: 'No local formats available',
    browserLimit: 'This browser cannot perform the selected conversion. Try a current browser with audio/video recording support.',
    tooLarge: 'This file is larger than the local size limit for its format.',
    noConversionForInput: 'No further conversion is available for this input format.',
    sizeError: 'The file, archive contents, or generated output exceeds a safe size limit.',
    durationError: 'The audio or video is longer than this local conversion supports.',
    archivePathError: 'This archive contains an unsafe path and was rejected.',
    archiveFormatError: 'This archive uses an unsupported entry type or structure.',
    cadSubsetError: 'This drawing uses geometry outside the supported 2D DXF/SVG subset.',
    ebookError: 'This EPUB references unsupported or external book content.',
    categories: {
      archives: 'Archives',
      audio: 'Audio',
      cad: 'CAD',
      documents: 'Documents',
      ebooks: 'eBooks',
      images: 'Images',
      video: 'Video',
    },
    convert: 'Convert file',
    converting: 'Converting locally…',
    needFile: 'Choose a file first.',
    needFormats: 'Choose a valid input and output format.',
    error: 'Could not convert this file. Check that its contents match the selected format.',
    decodeError: 'Could not read this file. Check that it is valid and matches the selected input format.',
    encodeError: 'Could not create the output. Check browser support and try removing unsupported characters from text PDFs.',
    unsupportedError: 'This conversion is not available.',
    download: 'Download converted file',
    reset: 'Remove file',
    ready: 'Ready to convert',
    done: 'Conversion complete',
    privacy: 'Your file stays on this device',
    chooseFile: 'Choose a file',
    sourceLabel: 'Input format options',
    targetLabel: 'Output format options',
    conversionMode: 'Convert formats',
    archiveMode: 'Unpack or create archive',
    toolMode: 'Tool mode',
  },
  pl: {
    dropTitle: 'Upuść plik, aby rozpocząć',
    dropOr: 'lub',
    browse: 'wybierz plik',
    dropHint: 'Jeden plik naraz · przetwarzanie lokalne',
    fileLimits: 'Limity zależą od formatu · wideo do 3 min',
    selectedFile: 'Wybrany plik',
    detected: 'Wykryto',
    manuallyChosen: 'Format wejściowy',
    unknownFormat: 'Nie rozpoznano formatu. Wybierz typ wejściowy poniżej.',
    input: 'Format wejściowy',
    output: 'Format wyjściowy',
    inputLocked: 'Wykryty format wejściowy jest zablokowany do czasu usunięcia pliku.',
    noFormats: 'Brak lokalnie obsługiwanych formatów',
    unavailable: 'Brak lokalnie obsługiwanych formatów',
    browserLimit: 'Ta przeglądarka nie obsługuje wybranej konwersji. Użyj aktualnej przeglądarki z obsługą nagrywania audio/wideo.',
    tooLarge: 'Plik przekracza lokalny limit rozmiaru dla tego formatu.',
    noConversionForInput: 'Dla tego formatu wejściowego nie ma dalszej lokalnej konwersji.',
    sizeError: 'Plik, zawartość archiwum lub wynik przekracza bezpieczny limit rozmiaru.',
    durationError: 'Audio lub wideo jest dłuższe, niż obsługuje ta lokalna konwersja.',
    archivePathError: 'Archiwum zawiera niebezpieczną ścieżkę i zostało odrzucone.',
    archiveFormatError: 'Archiwum ma nieobsługiwany typ wpisu lub strukturę.',
    cadSubsetError: 'Rysunek zawiera geometrię spoza obsługiwanego podzbioru 2D DXF/SVG.',
    ebookError: 'Ten EPUB odwołuje się do nieobsługiwanej lub zewnętrznej zawartości.',
    categories: {
      archives: 'Archiwa',
      audio: 'Audio',
      cad: 'CAD',
      documents: 'Dokumenty',
      ebooks: 'E-booki',
      images: 'Obrazy',
      video: 'Wideo',
    },
    convert: 'Konwertuj plik',
    converting: 'Konwersja lokalna…',
    needFile: 'Najpierw wybierz plik.',
    needFormats: 'Wybierz prawidłowy format wejściowy i wyjściowy.',
    error: 'Nie udało się przekonwertować pliku. Sprawdź, czy jego zawartość pasuje do wybranego formatu.',
    decodeError: 'Nie udało się odczytać pliku. Sprawdź, czy jest prawidłowy i zgodny z wybranym formatem.',
    encodeError: 'Nie udało się utworzyć wyniku. Sprawdź obsługę przeglądarki i usuń nieobsługiwane znaki z tekstu PDF.',
    unsupportedError: 'Ta konwersja nie jest dostępna.',
    download: 'Pobierz przekonwertowany plik',
    reset: 'Usuń plik',
    ready: 'Gotowe do konwersji',
    done: 'Konwersja zakończona',
    privacy: 'Plik pozostaje na tym urządzeniu',
    chooseFile: 'Wybierz plik',
    sourceLabel: 'Dostępne formaty wejściowe',
    targetLabel: 'Dostępne formaty wyjściowe',
    conversionMode: 'Konwertuj formaty',
    archiveMode: 'Rozpakuj lub spakuj archiwum',
    toolMode: 'Tryb narzędzia',
  },
  es: {
    dropTitle: 'Suelta un archivo para empezar', dropOr: 'o', browse: 'buscar archivos',
    dropHint: 'Un archivo cada vez · procesamiento local', fileLimits: 'Los límites dependen del formato · vídeo hasta 3 min',
    selectedFile: 'Archivo seleccionado', detected: 'Detectado', manuallyChosen: 'Formato de entrada',
    unknownFormat: 'Formato no reconocido. Elige un tipo de entrada abajo para continuar.',
    input: 'Formato de entrada', output: 'Formato de salida', inputLocked: 'El formato detectado permanece bloqueado hasta que elimines el archivo.',
    noFormats: 'No hay formatos locales disponibles', unavailable: 'No hay formatos locales disponibles',
    browserLimit: 'Este navegador no puede realizar la conversión seleccionada. Prueba un navegador actualizado compatible con la grabación de audio y vídeo.',
    tooLarge: 'El archivo supera el límite local de tamaño para este formato.',
    noConversionForInput: 'No hay más conversiones locales disponibles para este formato de entrada.',
    sizeError: 'El archivo, el contenido del archivo comprimido o el resultado supera el límite de tamaño seguro.',
    durationError: 'El audio o vídeo dura más de lo que admite esta conversión local.',
    archivePathError: 'Se rechazó el archivo comprimido porque contiene una ruta no segura.',
    archiveFormatError: 'El archivo comprimido utiliza un tipo o una estructura de entrada no compatibles.',
    cadSubsetError: 'Este dibujo contiene geometría fuera del subconjunto 2D DXF/SVG compatible.',
    ebookError: 'Este EPUB hace referencia a contenido de libro externo o no compatible.',
    categories: { archives: 'Archivos comprimidos', audio: 'Audio', cad: 'CAD', documents: 'Documentos', ebooks: 'Libros electrónicos', images: 'Imágenes', video: 'Vídeo' },
    convert: 'Convertir archivo', converting: 'Convirtiendo localmente…', needFile: 'Elige primero un archivo.',
    needFormats: 'Elige un formato de entrada y salida válidos.',
    error: 'No se pudo convertir el archivo. Comprueba que su contenido coincida con el formato seleccionado.',
    decodeError: 'No se pudo leer el archivo. Comprueba que sea válido y coincida con el formato de entrada.',
    encodeError: 'No se pudo crear el resultado. Comprueba la compatibilidad del navegador y elimina los caracteres no compatibles de los PDF de texto.',
    unsupportedError: 'Esta conversión no está disponible.', download: 'Descargar archivo convertido', reset: 'Eliminar archivo',
    ready: 'Listo para convertir', done: 'Conversión completada', privacy: 'El archivo permanece en este dispositivo',
    chooseFile: 'Elegir archivo', sourceLabel: 'Opciones de formato de entrada', targetLabel: 'Opciones de formato de salida',
    conversionMode: 'Convertir formatos', archiveMode: 'Extraer o crear archivo comprimido',
    toolMode: 'Modo de la herramienta',
  },
  fr: {
    dropTitle: 'Déposez un fichier pour commencer', dropOr: 'ou', browse: 'parcourir les fichiers',
    dropHint: 'Un fichier à la fois · traitement local', fileLimits: 'Limites selon le format · vidéo jusqu’à 3 min',
    selectedFile: 'Fichier sélectionné', detected: 'Détecté', manuallyChosen: 'Format source',
    unknownFormat: 'Format non reconnu. Choisissez un type source ci-dessous pour continuer.',
    input: 'Format source', output: 'Format de sortie', inputLocked: 'Le format détecté reste verrouillé jusqu’à la suppression du fichier.',
    noFormats: 'Aucun format local disponible', unavailable: 'Aucun format local disponible',
    browserLimit: 'Ce navigateur ne peut pas effectuer la conversion choisie. Essayez un navigateur récent compatible avec l’enregistrement audio/vidéo.',
    tooLarge: 'Ce fichier dépasse la limite de taille locale pour son format.',
    noConversionForInput: 'Aucune autre conversion locale n’est disponible pour ce format source.',
    sizeError: 'Le fichier, le contenu de l’archive ou le résultat dépasse la limite de taille autorisée.',
    durationError: 'La durée de l’audio ou de la vidéo dépasse celle prise en charge par cette conversion locale.',
    archivePathError: 'Cette archive a été rejetée, car elle contient un chemin non sécurisé.',
    archiveFormatError: 'Cette archive utilise un type ou une structure d’entrée non pris en charge.',
    cadSubsetError: 'Ce dessin contient une géométrie hors du sous-ensemble 2D DXF/SVG pris en charge.',
    ebookError: 'Cet EPUB fait référence à un contenu externe ou non pris en charge.',
    categories: { archives: 'Archives', audio: 'Audio', cad: 'CAO', documents: 'Documents', ebooks: 'Livres numériques', images: 'Images', video: 'Vidéo' },
    convert: 'Convertir le fichier', converting: 'Conversion locale…', needFile: 'Choisissez d’abord un fichier.',
    needFormats: 'Choisissez des formats source et de sortie valides.',
    error: 'Impossible de convertir ce fichier. Vérifiez que son contenu correspond au format choisi.',
    decodeError: 'Impossible de lire ce fichier. Vérifiez qu’il est valide et correspond au format source.',
    encodeError: 'Impossible de créer le résultat. Vérifiez la compatibilité du navigateur et retirez les caractères non pris en charge des PDF texte.',
    unsupportedError: 'Cette conversion n’est pas disponible.', download: 'Télécharger le fichier converti', reset: 'Supprimer le fichier',
    ready: 'Prêt à convertir', done: 'Conversion terminée', privacy: 'Votre fichier reste sur cet appareil',
    chooseFile: 'Choisir un fichier', sourceLabel: 'Options de format source', targetLabel: 'Options de format de sortie',
    conversionMode: 'Convertir les formats', archiveMode: 'Extraire ou créer une archive',
    toolMode: 'Mode de l’outil',
  },
} as const;

type Props = { lang: Lang; strings: Record<string, string> };

export default function FileConverter({ lang, strings }: Props) {
  const t = T[lang];
  const fileInput = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [task, setTask] = useState<'convert' | 'archive'>('convert');
  const [inputFormat, setInputFormat] = useState<FormatId | null>(null);
  const [outputFormat, setOutputFormat] = useState<FormatId | null>(null);
  const [dragging, setDragging] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [status, setStatus] = useState('');
  const [download, setDownload] = useState<{ name: string; url: string } | null>(null);

  useEffect(() => () => {
    if (download) URL.revokeObjectURL(download.url);
  }, [download]);

  const clearResult = () => {
    if (download) URL.revokeObjectURL(download.url);
    setDownload(null);
    setStatus('');
  };

  const setSource = (format: FormatId) => {
    setInputFormat(format);
    setOutputFormat(null);
    setError(file && file.size > maxFileSizeMB(format) * 1024 * 1024 ? t.tooLarge : '');
    clearResult();
  };

  const selectFile = (selected?: File) => {
    if (!selected || busy) return;
    const detected = detectFormat(selected);
    const source = detected ?? (file ? null : inputFormat);
    setFile(selected);
    setInputFormat(source);
    setOutputFormat(null);
    setError(source && selected.size > maxFileSizeMB(source) * 1024 * 1024
      ? t.tooLarge
      : source ? '' : t.unknownFormat);
    clearResult();
  };

  const reset = () => {
    setFile(null);
    setInputFormat(null);
    setOutputFormat(null);
    setError('');
    setBusy(false);
    clearResult();
    if (fileInput.current) fileInput.current.value = '';
  };

  const convert = async () => {
    if (!file) {
      setError(t.needFile);
      return;
    }
    if (!browserSupportsConversion(inputFormat, outputFormat, file) || !inputFormat || !outputFormat) {
      if (canConvert(inputFormat, outputFormat)) {
        setError(t.browserLimit);
        return;
      }
      setError(t.needFormats);
      return;
    }
    if (file.size > maxFileSizeMB(inputFormat) * 1024 * 1024) {
      setError(t.tooLarge);
      return;
    }
    clearResult();
    setError('');
    setBusy(true);
    setStatus(t.converting);
    try {
      const result = await convertFile(file, inputFormat, outputFormat, undefined, lang);
      const url = URL.createObjectURL(result.blob);
      setDownload({ name: result.name, url });
      setStatus(t.done);
    } catch (reason) {
      const code = reason instanceof ToolError ? reason.code : 'unknown';
      const detail = reason instanceof ToolError ? reason.detail ?? '' : '';
      let message: string = code === 'decode_failed' ? t.decodeError
        : code === 'encode_failed' ? t.encodeError
          : code === 'unsupported' ? t.unsupportedError : t.error;
      if (code === 'unsupported') {
        if (/unsafe archive path/i.test(detail)) message = t.archivePathError;
        else if (/longer than/i.test(detail)) message = t.durationError;
        else if (/MB|too many|too long|exceeds/i.test(detail)) message = t.sizeError;
        else if (/archive|TAR entry|TAR must/i.test(detail)) message = t.archiveFormatError;
        else if (/DXF|SVG|CAD/i.test(detail)) message = t.cadSubsetError;
        else if (/EPUB|book/i.test(detail)) message = t.ebookError;
        else if (/browser|WebM|video capture/i.test(detail)) message = t.browserLimit;
      }
      setError(message);
      setStatus('');
    } finally {
      setBusy(false);
    }
  };

  const categoriesFor = (category: FormatCategory, mode: 'input' | 'output') => {
    const formats = mode === 'input' ? inputFormats(category) : outputFormats(category);
    const inputLocked = mode === 'input' && Boolean(file && detectFormat(file));
    return (
      <section class="converter-format-group" key={`${mode}-${category}`}>
        <h3>{t.categories[category]}</h3>
        {formats.length ? (
          <div class="converter-format-list" role="group" aria-label={`${t.categories[category]} ${mode === 'input' ? t.input : t.output}`}>
            {formats.map((format) => {
              const disabled = mode === 'output' && !browserSupportsConversion(inputFormat, format.id, file);
              const selected = mode === 'input' ? inputFormat === format.id : outputFormat === format.id;
              return (
                <button
                  type="button"
                  class={`converter-format${selected ? ' is-selected' : ''}`}
                  key={format.id}
                  aria-pressed={selected}
                  disabled={disabled || busy || inputLocked}
                  onClick={() => mode === 'input' ? setSource(format.id) : (setOutputFormat(format.id), setError(''), clearResult())}
                >
                  <span>{format.label}</span>
                  {selected && <span class="converter-format-check" aria-hidden="true">✓</span>}
                </button>
              );
            })}
          </div>
        ) : (
          <p class="converter-format-empty">{t.unavailable}</p>
        )}
      </section>
    );
  };

  return (
    <div class="file-converter-shell">
      <div class="file-converter-modes" role="group" aria-label={t.toolMode}>
        <button type="button" class={task === 'convert' ? 'is-selected' : ''} aria-pressed={task === 'convert'} onClick={() => setTask('convert')}>
          {t.conversionMode}
        </button>
        <button type="button" class={task === 'archive' ? 'is-selected' : ''} aria-pressed={task === 'archive'} onClick={() => setTask('archive')}>
          {t.archiveMode}
        </button>
      </div>
      {task === 'archive' ? <ArchivePanel lang={lang} strings={strings} /> : (
      <div class="file-converter">
      <section
        class={`converter-drop${dragging ? ' is-dragging' : ''}${file ? ' has-file' : ''}`}
        aria-label={t.chooseFile}
        onDragOver={(event: DragEvent) => { event.preventDefault(); setDragging(true); }}
        onDragLeave={(event: DragEvent) => {
          if (!(event.currentTarget as HTMLElement).contains(event.relatedTarget as Node | null)) setDragging(false);
        }}
        onDrop={(event: DragEvent) => {
          event.preventDefault();
          setDragging(false);
          selectFile(event.dataTransfer?.files[0]);
        }}
      >
        <input
          ref={fileInput}
          class="sr-only"
          type="file"
          accept={acceptedInputTypes().join(',')}
          aria-label={t.chooseFile}
          disabled={busy}
          onChange={(event) => {
            selectFile((event.currentTarget as HTMLInputElement).files?.[0]);
            (event.currentTarget as HTMLInputElement).value = '';
          }}
        />
        <span class="converter-drop-icon" aria-hidden="true">↥</span>
        <strong>{file ? file.name : t.dropTitle}</strong>
        <span>{t.dropOr} <button type="button" class="converter-browse" onClick={() => fileInput.current?.click()}>{t.browse}</button></span>
        <small>{file ? `${t.selectedFile} · ${file.size.toLocaleString(lang)} B` : `${t.dropHint} · ${t.fileLimits}`}</small>
        {file && (
          <button type="button" class="converter-remove" onClick={reset} disabled={busy}>
            {t.reset}
          </button>
        )}
      </section>

      {file && (
        <div class="converter-file-meta">
          <span class="converter-meta-dot" aria-hidden="true" />
          <span>{inputFormat ? `${detectFormat(file) === inputFormat ? t.detected : t.manuallyChosen}: ${getFormat(inputFormat).label}` : t.unknownFormat}</span>
          <span class="converter-meta-name">{file.name}</span>
        </div>
      )}

      <div class="converter-matrix">
        <section class="converter-panel" aria-labelledby="converter-input-title">
          <header class="converter-panel-head">
            <h2 id="converter-input-title">{t.input}</h2>
          </header>
          {file && detectFormat(file) && <p class="converter-panel-hint">{t.inputLocked}</p>}
          <div class="converter-groups" role="group" aria-label={t.sourceLabel}>
            {FORMAT_CATEGORIES.map((category) => categoriesFor(category, 'input'))}
          </div>
        </section>

        <div class="converter-matrix-divider" aria-hidden="true"><span>→</span></div>

        <section class="converter-panel converter-output-panel" aria-labelledby="converter-output-title">
          <header class="converter-panel-head">
            <h2 id="converter-output-title">{t.output}</h2>
          </header>
          {inputFormat && supportedOutputs(inputFormat).length === 0
            && <p class="converter-browser-limit">{t.noConversionForInput}</p>}
          {inputFormat && supportedOutputs(inputFormat).length > 0
            && !supportedOutputs(inputFormat).some((format) => browserSupportsConversion(inputFormat, format, file))
            && <p class="converter-browser-limit">{t.browserLimit}</p>}
          <div class="converter-groups" role="group" aria-label={t.targetLabel}>
            {FORMAT_CATEGORIES.map((category) => categoriesFor(category, 'output'))}
          </div>
        </section>
      </div>

      <div class="converter-actions" aria-live="polite">
        <div class="converter-action-copy">
          <strong>{status || t.ready}</strong>
          <span>{t.privacy}</span>
        </div>
        <button
          type="button"
          class="btn converter-run"
          disabled={!file || !browserSupportsConversion(inputFormat, outputFormat, file) || file.size > (inputFormat ? maxFileSizeMB(inputFormat) * 1024 * 1024 : 0) || busy}
          onClick={() => void convert()}
        >
          {busy ? t.converting : t.convert}
        </button>
      </div>

      {error && <p class="converter-error" role="alert">{error}</p>}
      {download && (
        <div class="converter-result" role="status">
          <span class="converter-result-mark" aria-hidden="true">✓</span>
          <span><strong>{download.name}</strong><small>{t.done}</small></span>
          <a class="btn btn-mark" href={download.url} download={download.name}>{t.download}</a>
        </div>
      )}
      </div>
      )}
    </div>
  );
}
