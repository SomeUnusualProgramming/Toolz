import { useEffect, useRef, useState } from 'preact/hooks';
import type { Lang, ToolInput } from '../../core/types';
import { ToolError } from '../../core/types';
import { formatSize } from '../../core/format';
import { convertDocument, jsonToCsv, type DataSource, type DocumentOperation } from './convert';
import Dropzone from '../../components/Dropzone';
import { WorkflowStage, WorkflowStages } from '../../components/WorkflowStages';

const DOCUMENT_INPUT: ToolInput = {
  accept: ['.csv', '.tsv', '.json', '.txt', '.md', '.markdown', '.html', '.htm'],
  multiple: false,
  maxSizeMB: 50,
  label: { en: 'CSV, JSON, TXT, MD, HTML', pl: 'CSV, JSON, TXT, MD, HTML', es: 'CSV, JSON, TXT, MD, HTML', fr: 'CSV, JSON, TXT, MD, HTML' },
};

const T = {
  en: {
    operation: 'Operation', csvJson: 'CSV → JSON', jsonCsv: 'JSON → CSV', jsonFormat: 'Format JSON',
    toPdf: 'CSV/JSON → PDF', toEpub: 'TXT/Markdown/HTML → EPUB', source: 'Source format', csv: 'CSV',
    json: 'JSON', txt: 'Plain text', md: 'Markdown', html: 'HTML', input: 'Enter or paste content',
    placeholder: 'Paste or type your content here, or add a file below', file: 'Load a file', indent: 'Indent', minify: 'Minify JSON',
    fileHint: 'CSV, JSON, TXT, Markdown, and HTML · processed locally',
    convert: 'Convert', running: 'Converting…', download: 'Download', ready: 'Your file is ready.',
    remove: 'Clear', invalid: 'Could not convert the input. Check its format and try again.',
    privacy: 'Your content stays on this device.',
  },
  pl: {
    operation: 'Operacja', csvJson: 'CSV → JSON', jsonCsv: 'JSON → CSV', jsonFormat: 'Formatuj JSON',
    toPdf: 'CSV/JSON → PDF', toEpub: 'TXT/Markdown/HTML → EPUB', source: 'Format źródłowy', csv: 'CSV',
    json: 'JSON', txt: 'Zwykły tekst', md: 'Markdown', html: 'HTML', input: 'Wklej lub wpisz treść',
    placeholder: 'Wklej lub wpisz treść albo dodaj plik poniżej', file: 'Wczytaj plik', indent: 'Wcięcie', minify: 'Minifikuj JSON',
    fileHint: 'CSV, JSON, TXT, Markdown i HTML · przetwarzanie lokalne',
    convert: 'Konwertuj', running: 'Konwersja…', download: 'Pobierz', ready: 'Gotowy plik jest dostępny.',
    remove: 'Wyczyść', invalid: 'Nie udało się przekonwertować danych. Sprawdź format i spróbuj ponownie.',
    privacy: 'Treść pozostaje na tym urządzeniu.',
  },
  es: {
    operation: 'Operación', csvJson: 'CSV → JSON', jsonCsv: 'JSON → CSV', jsonFormat: 'Formatear JSON',
    toPdf: 'CSV/JSON → PDF', toEpub: 'TXT/Markdown/HTML → EPUB', source: 'Formato de origen', csv: 'CSV',
    json: 'JSON', txt: 'Texto sin formato', md: 'Markdown', html: 'HTML', input: 'Introduce o pega el contenido',
    placeholder: 'Pega o escribe el contenido aquí, o añade un archivo abajo', file: 'Cargar archivo', indent: 'Sangría', minify: 'Minificar JSON',
    fileHint: 'CSV, JSON, TXT, Markdown y HTML · procesamiento local',
    convert: 'Convertir', running: 'Convirtiendo…', download: 'Descargar', ready: 'Tu archivo está listo.',
    remove: 'Borrar', invalid: 'No se pudo convertir la entrada. Comprueba el formato e inténtalo de nuevo.',
    privacy: 'Tu contenido permanece en este dispositivo.',
  },
  fr: {
    operation: 'Opération', csvJson: 'CSV → JSON', jsonCsv: 'JSON → CSV', jsonFormat: 'Formater JSON',
    toPdf: 'CSV/JSON → PDF', toEpub: 'TXT/Markdown/HTML → EPUB', source: 'Format source', csv: 'CSV',
    json: 'JSON', txt: 'Texte brut', md: 'Markdown', html: 'HTML', input: 'Saisissez ou collez le contenu',
    placeholder: 'Collez ou saisissez votre contenu ici, ou ajoutez un fichier ci-dessous', file: 'Charger un fichier', indent: 'Indentation', minify: 'Minifier JSON',
    fileHint: 'CSV, JSON, TXT, Markdown et HTML · traitement local',
    convert: 'Convertir', running: 'Conversion…', download: 'Télécharger', ready: 'Votre fichier est prêt.',
    remove: 'Effacer', invalid: 'Impossible de convertir l’entrée. Vérifiez son format et réessayez.',
    privacy: 'Votre contenu reste sur cet appareil.',
  },
} as const;

const operationSource: Record<DocumentOperation, DataSource> = {
  'csv-json': 'csv',
  'json-csv': 'json',
  'json-format': 'json',
  'to-pdf': 'csv',
  'to-epub': 'txt',
};

interface Result { name: string; size: number; url: string; preview?: string }

export default function DocumentData({ lang, strings }: { lang: Lang; strings: Record<string, string> }) {
  const t = T[lang];
  const [operation, setOperation] = useState<DocumentOperation>('csv-json');
  const [source, setSource] = useState<DataSource>(operationSource['csv-json']);
  const [input, setInput] = useState('');
  const [indent, setIndent] = useState(2);
  const [minify, setMinify] = useState(false);
  const [running, setRunning] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<Result | null>(null);
  const resultUrl = useRef<string | null>(null);

  useEffect(() => () => {
    if (resultUrl.current) URL.revokeObjectURL(resultUrl.current);
  }, []);

  const clearResult = () => {
    if (resultUrl.current) URL.revokeObjectURL(resultUrl.current);
    resultUrl.current = null;
    setResult(null);
  };

  const selectOperation = (next: DocumentOperation) => {
    setOperation(next);
    const nextSource = operationSource[next];
    setSource(nextSource);
    setError('');
    clearResult();
  };

  const loadFile = async (file?: File) => {
    if (!file) return;
    try {
      const text = await file.text();
      const extension = file.name.split('.').pop()?.toLowerCase();
      const detected: DataSource | undefined = extension === 'csv' || extension === 'tsv' ? 'csv'
        : extension === 'json' ? 'json'
          : extension === 'md' || extension === 'markdown' ? 'md'
            : extension === 'html' || extension === 'htm' ? 'html'
              : extension === 'txt' ? 'txt' : undefined;
      if (!detected) {
        setError(t.invalid);
        return;
      }
      setInput(text);
      if (operation === 'to-epub') setSource(detected === 'csv' || detected === 'json' ? 'txt' : detected);
      else if (operation === 'to-pdf' && (detected === 'csv' || detected === 'json')) setSource(detected);
      else if ((operation === 'csv-json' && detected === 'csv') || (operation === 'json-format' && detected === 'json')) setSource(detected);
      setError('');
      clearResult();
    } catch {
      setError(t.invalid);
    }
  };

  const run = async () => {
    if (!input.trim() || running) return;
    setRunning(true);
    setError('');
    clearResult();
    try {
      if (operation === 'json-csv') {
        const csv = jsonToCsv(input);
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        resultUrl.current = url;
        setResult({ name: 'converted.csv', size: blob.size, url, preview: csv });
      } else {
        const resultFile = await convertDocument(input, operation, source, indent, minify, lang);
        const url = URL.createObjectURL(resultFile.blob);
        resultUrl.current = url;
        const preview = resultFile.blob.type === 'application/json' || resultFile.blob.type.startsWith('text/')
          ? await resultFile.blob.text()
          : undefined;
        setResult({ name: resultFile.name, size: resultFile.blob.size, url, preview });
      }
    } catch (reason) {
      setError(reason instanceof ToolError ? t.invalid : reason instanceof Error ? `${t.invalid} ${reason.message}` : t.invalid);
    } finally {
      setRunning(false);
    }
  };

  const sources: DataSource[] = operation === 'to-pdf' ? ['csv', 'json']
    : operation === 'to-epub' ? ['txt', 'md', 'html'] : [operationSource[operation]];

  return (
    <WorkflowStages count={3}>
      <WorkflowStage step={1} title={t.input}>
        <div class="field">
          <div class="converter-choice-list" role="group" aria-label={t.operation}>
            {([
              ['csv-json', t.csvJson],
              ['json-csv', t.jsonCsv],
              ['json-format', t.jsonFormat],
              ['to-pdf', t.toPdf],
              ['to-epub', t.toEpub],
            ] as [DocumentOperation, string][]).map(([value, label]) => (
              <button
                key={value}
                type="button"
                class={`converter-format converter-choice${operation === value ? ' is-selected' : ''}`}
                aria-pressed={operation === value}
                disabled={running}
                onClick={() => selectOperation(value)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        {sources.length > 1 && (
          <div class="field">
            <label for="document-source">{t.source}</label>
            <select id="document-source" value={source} disabled={running} onChange={(event) => setSource((event.currentTarget as HTMLSelectElement).value as DataSource)}>
              {sources.map((format) => <option value={format} key={format}>{t[format]}</option>)}
            </select>
          </div>
        )}
        <div class="field">
          <label class="sr-only" for="document-input">{t.input}</label>
          <textarea
            id="document-input"
            spellcheck={false}
            value={input}
            placeholder={t.placeholder}
            disabled={running}
            onInput={(event) => {
              setInput((event.currentTarget as HTMLTextAreaElement).value);
              setError('');
              clearResult();
            }}
          />
        </div>
        <Dropzone
          input={DOCUMENT_INPUT}
          lang={lang}
          strings={{ ...strings, dropTitle: t.file }}
          disabled={running}
          hint={t.fileHint}
          onFiles={(picked) => void loadFile(picked[0])}
        />
      </WorkflowStage>
      {(input.trim() || error) && <WorkflowStage step={2} title={t.operation}>
        {operation === 'json-format' && (
          <>
            <div class="field">
              <label for="document-indent">{t.indent}: {indent}</label>
              <input id="document-indent" type="range" min="1" max="8" value={indent} disabled={running || minify} onInput={(event) => setIndent(Number((event.currentTarget as HTMLInputElement).value))} />
            </div>
            <label class="document-data-checkbox"><input type="checkbox" checked={minify} disabled={running} onChange={(event) => setMinify((event.currentTarget as HTMLInputElement).checked)} />{t.minify}</label>
          </>
        )}
        <p class="muted">{t.privacy}</p>
        <div class="actions">
          <button type="button" class="btn" disabled={!input.trim() || running} onClick={() => void run()}>{running ? t.running : t.convert}</button>
        </div>
        {error && <p class="err" role="alert">{error}</p>}
      </WorkflowStage>}
      {(input.trim() || error || result) && <WorkflowStage step={3} title={strings.workflowOutput}>
        {result && (
          <div role="status">
            <p><strong>{t.ready}</strong></p>
            {result.preview !== undefined && <pre class="document-result-preview">{result.preview}</pre>}
            <p class="muted">{result.name} ({formatSize(result.size)})</p>
          </div>
        )}
        <div class="actions">
          <button type="button" class="btn btn-quiet" disabled={!input && !result} onClick={() => {
            setInput('');
            setError('');
            clearResult();
          }}>{t.remove}</button>
          {result && <a class="btn" href={result.url} download={result.name}>{t.download}</a>}
        </div>
      </WorkflowStage>}
    </WorkflowStages>
  );
}
