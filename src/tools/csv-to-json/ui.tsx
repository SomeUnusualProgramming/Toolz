import { useMemo, useState } from 'preact/hooks';
import type { Lang } from '../../core/types';
import { WorkflowStage, WorkflowStages } from '../../components/WorkflowStages';
import { downloadText } from '../../core/download';
import {
  DEFAULT_PARSE_OPTIONS,
  detectDelimiter,
  objectsToCsv,
  parseCsv,
  parseMarkdownTable,
  rowsToObjects,
  type CsvParseOptions,
} from './parse';

type Direction = 'csv-json' | 'json-csv';
type InputView = 'table' | 'raw';
type Separator = 'auto' | ',' | ';' | 'tab';

const T = {
  en: {
    csvJson: 'CSV → JSON',
    jsonCsv: 'JSON → CSV',
    input: 'Input',
    output: 'Output',
    table: 'Table',
    raw: 'Raw',
    chooseFile: 'Choose file',
    copy: 'Copy',
    copied: 'Copied',
    clear: 'Clear',
    download: 'Download',
    convert: 'Convert',
    placeholderCsv: 'Paste CSV, TSV or a Markdown table here',
    placeholderJson: 'Paste a JSON array of objects here',
    separator: 'Separator',
    auto: 'Auto-detect',
    comma: 'Comma',
    semicolon: 'Semicolon',
    tab: 'Tab',
    parseNumbers: 'Parse numbers',
    parseJson: 'Parse JSON values in cells',
    skipEmptyFields: 'Skip empty fields',
    nullAsNull: 'Convert empty fields to null',
    transpose: 'Transpose rows and columns',
    minifyJson: 'Minify JSON',
    readError: 'Could not read this file.',
    convertError: 'Could not convert the input. Check the format and options.',
    copyError: 'Could not copy. Check clipboard permissions.',
    noRows: 'No table to preview.',
  },
  pl: {
    csvJson: 'CSV → JSON',
    jsonCsv: 'JSON → CSV',
    input: 'Wejście',
    output: 'Wynik',
    table: 'Tabela',
    raw: 'Surowy tekst',
    chooseFile: 'Wybierz plik',
    copy: 'Kopiuj',
    copied: 'Skopiowano',
    clear: 'Wyczyść',
    download: 'Pobierz',
    convert: 'Konwertuj',
    placeholderCsv: 'Wklej tutaj CSV, TSV lub tabelę Markdown',
    placeholderJson: 'Wklej tutaj tablicę obiektów JSON',
    separator: 'Separator',
    auto: 'Wykryj automatycznie',
    comma: 'Przecinek',
    semicolon: 'Średnik',
    tab: 'Tabulator',
    parseNumbers: 'Konwertuj liczby',
    parseJson: 'Konwertuj wartości JSON w komórkach',
    skipEmptyFields: 'Pomiń puste pola',
    nullAsNull: 'Zamień puste pola na null',
    transpose: 'Zamień wiersze z kolumnami',
    minifyJson: 'Minifikuj JSON',
    readError: 'Nie udało się odczytać tego pliku.',
    convertError: 'Nie udało się przekonwertować danych. Sprawdź format i ustawienia.',
    copyError: 'Nie udało się skopiować. Sprawdź uprawnienia schowka.',
    noRows: 'Brak tabeli do podglądu.',
  },
  es: {
    csvJson: 'CSV → JSON', jsonCsv: 'JSON → CSV', input: 'Entrada', output: 'Salida', table: 'Tabla', raw: 'Texto sin formato',
    chooseFile: 'Elegir archivo', copy: 'Copiar', copied: 'Copiado', clear: 'Borrar', download: 'Descargar', convert: 'Convertir',
    placeholderCsv: 'Pega aquí CSV, TSV o una tabla Markdown', placeholderJson: 'Pega aquí un array de objetos JSON',
    separator: 'Separador', auto: 'Detectar automáticamente', comma: 'Coma', semicolon: 'Punto y coma', tab: 'Tabulador',
    parseNumbers: 'Analizar números', parseJson: 'Analizar valores JSON de las celdas', skipEmptyFields: 'Omitir campos vacíos',
    nullAsNull: 'Convertir campos vacíos en null', transpose: 'Transponer filas y columnas', minifyJson: 'Minificar JSON',
    readError: 'No se pudo leer este archivo.', convertError: 'No se pudo convertir la entrada. Comprueba el formato y las opciones.',
    copyError: 'No se pudo copiar. Comprueba los permisos del portapapeles.', noRows: 'No hay ninguna tabla para previsualizar.',
  },
  fr: {
    csvJson: 'CSV → JSON', jsonCsv: 'JSON → CSV', input: 'Entrée', output: 'Résultat', table: 'Tableau', raw: 'Texte brut',
    chooseFile: 'Choisir un fichier', copy: 'Copier', copied: 'Copié', clear: 'Effacer', download: 'Télécharger', convert: 'Convertir',
    placeholderCsv: 'Collez ici un CSV, TSV ou tableau Markdown', placeholderJson: 'Collez ici un tableau d’objets JSON',
    separator: 'Séparateur', auto: 'Détection automatique', comma: 'Virgule', semicolon: 'Point-virgule', tab: 'Tabulation',
    parseNumbers: 'Analyser les nombres', parseJson: 'Analyser les valeurs JSON des cellules', skipEmptyFields: 'Ignorer les champs vides',
    nullAsNull: 'Convertir les champs vides en null', transpose: 'Transposer les lignes et les colonnes', minifyJson: 'Minifier JSON',
    readError: 'Impossible de lire ce fichier.', convertError: 'Impossible de convertir l’entrée. Vérifiez le format et les options.',
    copyError: 'Impossible de copier. Vérifiez les autorisations du presse-papiers.', noRows: 'Aucun tableau à prévisualiser.',
  },
} as const;

function getDelimiter(separator: Separator, input: string): string {
  if (separator === 'tab') return '\t';
  if (separator === 'auto') return detectDelimiter(input);
  return separator;
}

function getRows(input: string, separator: Separator): string[][] {
  return input.split(/\r?\n/).some((line) => line.trim().startsWith('|'))
    ? parseMarkdownTable(input)
    : parseCsv(input, getDelimiter(separator, input));
}

function tableFromObjects(value: unknown): { headers: string[]; rows: string[][] } {
  if (!Array.isArray(value) || value.length === 0 || !value.every((item) => item && typeof item === 'object' && !Array.isArray(item))) {
    return { headers: [], rows: [] };
  }
  const records = value as Record<string, unknown>[];
  const headers = Array.from(new Set(records.flatMap((record) => Object.keys(record))));
  return {
    headers,
    rows: records.map((record) => headers.map((header) => {
      const cell = record[header];
      return cell === null ? 'null' : typeof cell === 'object' ? JSON.stringify(cell) : String(cell ?? '');
    })),
  };
}

function TablePreview({ headers, rows }: { headers: string[]; rows: string[][] }) {
  if (headers.length === 0) return null;
  return (
    <div class="table-scroll">
      <table class="data-table">
        <thead><tr>{headers.map((header, index) => <th key={`${header}-${index}`}>{header}</th>)}</tr></thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex}>{headers.map((_, columnIndex) => <td key={columnIndex}>{row[columnIndex] ?? ''}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function CsvJsonTool({ lang, strings }: { lang: Lang; strings: Record<string, string> }) {
  const t = T[lang];
  const [direction, setDirection] = useState<Direction>('csv-json');
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [inputView, setInputView] = useState<InputView>('raw');
  const [separator, setSeparator] = useState<Separator>('auto');
  const [options, setOptions] = useState<CsvParseOptions>(DEFAULT_PARSE_OPTIONS);
  const [minify, setMinify] = useState(false);
  const [fileName, setFileName] = useState('');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const inputTable = useMemo(() => {
    try {
      if (!input) return { headers: [], rows: [] };
      if (direction === 'json-csv') return tableFromObjects(JSON.parse(input));
      const rows = getRows(input, separator);
      return { headers: rows[0] ?? [], rows: rows.slice(1) };
    } catch { return { headers: [], rows: [] }; }
  }, [direction, input, separator]);
  const outputTable = useMemo(() => {
    if (!output) return { headers: [], rows: [] };
    try {
      if (direction === 'csv-json') return tableFromObjects(JSON.parse(output));
      const rows = parseCsv(output, getDelimiter(separator === 'auto' ? ',' : separator, output));
      return { headers: rows[0] ?? [], rows: rows.slice(1) };
    } catch {
      return { headers: [], rows: [] };
    }
  }, [direction, output, separator]);

  const updateInput = (value: string) => {
    setInput(value);
    setOutput('');
    setError('');
    setCopied(false);
  };

  const loadFile = async (file?: File) => {
    if (!file) return;
    try {
      updateInput((await file.text()).replace(/^\uFEFF/, ''));
      setFileName(file.name);
      setInputView('raw');
    } catch {
      setError(t.readError);
    }
  };

  const convert = () => {
    try {
      if (!input.trim()) throw new Error('Empty input');
      let result: string;
      if (direction === 'csv-json') {
        const rows = getRows(input, separator);
        const data = rowsToObjects(rows, options);
        result = JSON.stringify(data, null, minify ? 0 : 2);
      } else {
        const value: unknown = JSON.parse(input);
        const delimiter = separator === 'auto' ? ',' : getDelimiter(separator, input);
        result = objectsToCsv(value, delimiter);
      }
      setOutput(result);
      setError('');
      setCopied(false);
    } catch {
      setOutput('');
      setError(t.convertError);
    }
  };

  const copy = async () => {
    if (!output) return;
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setError(t.copyError);
    }
  };

  const download = () => {
    if (!output) return;
    const extension = direction === 'csv-json' ? 'json' : 'csv';
    const baseName = fileName.replace(/\.[^.]+$/, '') || 'converted';
    downloadText(
      output,
      `${baseName}.${extension}`,
      extension === 'json' ? 'application/json' : 'text/csv;charset=utf-8',
    );
  };

  const setOption = (key: keyof CsvParseOptions, value: boolean) =>
    setOptions((current) => ({ ...current, [key]: value }));

  return (
    <WorkflowStages count={3}>
      <WorkflowStage step={1} title={strings.workflowInput}>
        <div
          onDragOver={(event) => event.preventDefault()}
          onDrop={(event) => {
            event.preventDefault();
            void loadFile(event.dataTransfer?.files[0]);
          }}
        >
          <div class="csv-controls">
            <div class="seg" role="group" aria-label={t.convert}>
              <button type="button" aria-pressed={direction === 'csv-json'} onClick={() => { setDirection('csv-json'); setOutput(''); setError(''); }}>{t.csvJson}</button>
              <button type="button" aria-pressed={direction === 'json-csv'} onClick={() => { setDirection('json-csv'); setOutput(''); setError(''); }}>{t.jsonCsv}</button>
            </div>
            <div class="field">
              <label class="sr-only" for="csv-file">{t.chooseFile}</label>
              <input id="csv-file" type="file" accept=".csv,.tsv,.txt,.json, text/csv, text/plain, application/json"
                onChange={(event) => void loadFile((event.currentTarget as HTMLInputElement).files?.[0])} />
            </div>
            <div class="seg" role="group" aria-label={t.input}>
              <button type="button" aria-pressed={inputView === 'table'} onClick={() => setInputView('table')}>{t.table}</button>
              <button type="button" aria-pressed={inputView === 'raw'} onClick={() => setInputView('raw')}>{t.raw}</button>
            </div>
          </div>
          {inputView === 'raw' ? (
            <div class="field">
              <label class="sr-only" for="csv-input">{t.input}</label>
              <textarea id="csv-input" spellcheck={false} value={input}
                placeholder={direction === 'csv-json' ? t.placeholderCsv : t.placeholderJson}
                onInput={(event) => updateInput((event.currentTarget as HTMLTextAreaElement).value)} />
            </div>
          ) : (
            <TablePreview headers={inputTable.headers} rows={inputTable.rows} />
          )}
        </div>
      </WorkflowStage>
      {input.trim() && <WorkflowStage step={2} title={strings.workflowConfiguration}>
        <div class="opts">
          <div class="field">
            <span class="field-label" id="csv-separator-label">{t.separator}</span>
            <div class="seg option-buttons" role="group" aria-labelledby="csv-separator-label">
              {([
                ['auto', t.auto],
                [',', t.comma],
                [';', t.semicolon],
                ['tab', t.tab],
              ] as const).map(([id, label]) => (
                <button type="button" key={id} aria-pressed={separator === id} onClick={() => setSeparator(id)}>{label}</button>
              ))}
            </div>
          </div>
        </div>
        {direction === 'csv-json' && (
          <fieldset class="password-options">
            <label><input type="checkbox" checked={options.parseNumbers} onChange={(event) => setOption('parseNumbers', (event.currentTarget as HTMLInputElement).checked)} /> {t.parseNumbers}</label>
            <label><input type="checkbox" checked={options.parseJson} onChange={(event) => setOption('parseJson', (event.currentTarget as HTMLInputElement).checked)} /> {t.parseJson}</label>
            <label><input type="checkbox" checked={options.skipEmptyFields} onChange={(event) => setOption('skipEmptyFields', (event.currentTarget as HTMLInputElement).checked)} /> {t.skipEmptyFields}</label>
            <label><input type="checkbox" checked={options.nullAsNull} onChange={(event) => setOption('nullAsNull', (event.currentTarget as HTMLInputElement).checked)} /> {t.nullAsNull}</label>
            <label><input type="checkbox" checked={options.transpose} onChange={(event) => setOption('transpose', (event.currentTarget as HTMLInputElement).checked)} /> {t.transpose}</label>
            <label><input type="checkbox" checked={minify} onChange={(event) => setMinify((event.currentTarget as HTMLInputElement).checked)} /> {t.minifyJson}</label>
          </fieldset>
        )}
        {error && <p class="err" role="alert">{error}</p>}
        <div class="actions">
          <button class="btn" type="button" onClick={convert}>{t.convert}</button>
        </div>
      </WorkflowStage>}
      {(input.trim() || output || error === t.copyError) && <WorkflowStage step={3} title={strings.workflowOutput}>
        <div class="field">
          <label class="sr-only" for="csv-output">{t.output}</label>
          <textarea id="csv-output" spellcheck={false} readOnly value={output} />
        </div>
        {outputTable.headers.length > 0 && <TablePreview headers={outputTable.headers} rows={outputTable.rows} />}
        <div class="actions">
          <button class="btn btn-quiet" type="button" onClick={() => { updateInput(''); setOutput(''); setFileName(''); setError(''); }}>{t.clear}</button>
          <button class="btn btn-mark" type="button" disabled={!output} onClick={() => void copy()}>{copied ? t.copied : t.copy}</button>
          <button class="btn btn-quiet" type="button" disabled={!output} onClick={download}>{t.download}</button>
        </div>
      </WorkflowStage>}
    </WorkflowStages>
  );
}
