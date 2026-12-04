import { useEffect, useRef, useState } from 'preact/hooks';
import { PDFDocument } from 'pdf-lib';
import type { Lang, ToolInput } from '../../core/types';
import { format, formatSize } from '../../core/format';
import { validateFiles, type FileIssue } from '../../core/validation';
import Dropzone from '../../components/Dropzone';
import { WorkflowStage, WorkflowStages } from '../../components/WorkflowStages';

const PDF_INPUT: ToolInput = {
  accept: ['application/pdf', '.pdf'],
  multiple: false,
  maxSizeMB: 50,
  label: { en: 'PDF', pl: 'PDF', es: 'PDF', fr: 'PDF' },
};

const ISSUE_KEY: Record<FileIssue['reason'], string> = {
  type: 'err_unsupported',
  size: 'err_size',
  empty: 'err_empty',
  count: 'err_count',
};

const T = {
  en: {
    choose: 'Choose PDF',
    pages: 'Page count',
    singlePage: 'This PDF has 1 page.',
    from: 'From page',
    to: 'To page',
    range: 'Selected range',
    extract: 'Extract pages',
    invalidRange: 'Check the range. Pages must be positive and exist in this PDF.',
    readError: 'Could not read this PDF.',
    done: 'The extracted PDF is ready.',
  },
  pl: {
    choose: 'Wybierz PDF',
    pages: 'Liczba stron',
    singlePage: 'Ten plik PDF ma 1 stronę.',
    from: 'Od strony',
    to: 'Do strony',
    range: 'Wybrany zakres',
    extract: 'Wyodrębnij strony',
    invalidRange: 'Sprawdź zakres. Numery stron muszą być dodatnie i istnieć w tym PDF.',
    readError: 'Nie udało się odczytać tego PDF.',
    done: 'Wyodrębniony PDF jest gotowy.',
  },
  es: {
    choose: 'Elegir PDF', pages: 'Número de páginas', singlePage: 'Este PDF tiene 1 página.',
    from: 'Desde la página', to: 'Hasta la página', range: 'Rango seleccionado',
    extract: 'Extraer páginas', invalidRange: 'Comprueba el rango. Las páginas deben ser positivas y existir en este PDF.',
    readError: 'No se pudo leer este PDF.', done: 'El PDF extraído está listo.',
  },
  fr: {
    choose: 'Choisir un PDF', pages: 'Nombre de pages', singlePage: 'Ce PDF contient 1 page.',
    from: 'De la page', to: 'À la page', range: 'Plage sélectionnée',
    extract: 'Extraire les pages', invalidRange: 'Vérifiez la plage. Les pages doivent être positives et exister dans ce PDF.',
    readError: 'Impossible de lire ce PDF.', done: 'Le PDF extrait est prêt.',
  },
} as const;

export default function PdfSplitter({ lang, strings }: { lang: Lang; strings: Record<string, string> }) {
  const t = T[lang];
  const [file, setFile] = useState<File | null>(null);
  const [pageCount, setPageCount] = useState(0);
  const [from, setFrom] = useState(1);
  const [to, setTo] = useState(1);
  const [error, setError] = useState('');
  const [result, setResult] = useState<{ name: string; size: number; url: string } | null>(null);
  const [running, setRunning] = useState(false);
  const resultUrl = useRef<string | null>(null);

  useEffect(() => () => {
    if (resultUrl.current) URL.revokeObjectURL(resultUrl.current);
  }, []);

  const clearResult = () => {
    if (resultUrl.current) URL.revokeObjectURL(resultUrl.current);
    resultUrl.current = null;
    setResult(null);
  };

  const selectFiles = async (picked: File[]) => {
    clearResult();
    setFile(null);
    setPageCount(0);
    setFrom(1);
    setTo(1);
    const { ok, issues } = validateFiles(picked, PDF_INPUT);
    if (issues.length > 0 && ok.length === 0) {
      setError(issues.map((i) => format(strings[ISSUE_KEY[i.reason]], { file: i.file, size: PDF_INPUT.maxSizeMB })).join(' '));
      return;
    }
    const chosen = ok[0];
    if (!chosen) return;
    setError(issues.length ? issues.map((i) => format(strings[ISSUE_KEY[i.reason]], { file: i.file, size: PDF_INPUT.maxSizeMB })).join(' ') : '');
    try {
      const document = await PDFDocument.load(await chosen.arrayBuffer());
      const count = document.getPageCount();
      if (count < 1) {
        setError(t.readError);
        return;
      }
      setFile(chosen);
      setPageCount(count);
      setFrom(1);
      setTo(count);
    } catch {
      setError(t.readError);
    }
  };

  const extract = async () => {
    if (!file || pageCount < 1) return;
    clearResult();
    setError('');
    setRunning(true);
    try {
      const source = await PDFDocument.load(await file.arrayBuffer());
      if (from < 1 || to < from || to > source.getPageCount()) {
        setError(t.invalidRange);
        return;
      }
      const output = await PDFDocument.create();
      const indexes = Array.from({ length: to - from + 1 }, (_, index) => from - 1 + index);
      const pages = await output.copyPages(source, indexes);
      pages.forEach((page) => output.addPage(page));
      const bytes = await output.save();
      const blob = new Blob([new Uint8Array(bytes)], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const base = file.name.replace(/\.pdf$/i, '');
      resultUrl.current = url;
      setResult({ name: `${base}-split.pdf`, size: blob.size, url });
    } catch {
      setError(t.readError);
    } finally {
      setRunning(false);
    }
  };

  return (
    <WorkflowStages count={3}>
      <WorkflowStage step={1} title={strings.workflowInput}>
        <Dropzone input={PDF_INPUT} lang={lang} strings={strings} disabled={running} onFiles={(picked) => void selectFiles(picked)} />
        {file && <p class="muted" style={{ marginTop: '0.5rem' }}>{file.name} ({formatSize(file.size)})</p>}
        {error && <p class="err" role="alert">{error}</p>}
      </WorkflowStage>
      {pageCount > 0 && <WorkflowStage step={2} title={strings.workflowConfiguration}>
        {pageCount > 1 ? (
          <>
            <p class="muted">{t.pages}: <strong>{pageCount}</strong></p>
            <div class="pdf-range-control">
              <div class="pdf-range-labels" aria-hidden="true">
                <span>{t.from}: <strong>{from}</strong></span>
                <span>{t.to}: <strong>{to}</strong></span>
              </div>
              <div class="pdf-range-track">
                <div
                  class="pdf-range-selection"
                  style={{
                    left: `${((from - 1) / (pageCount - 1)) * 100}%`,
                    right: `${100 - ((to - 1) / (pageCount - 1)) * 100}%`,
                  }}
                />
                <input
                  aria-label={t.from}
                  type="range"
                  min={1}
                  max={pageCount}
                  value={from}
                  disabled={running}
                  style={{ zIndex: from > pageCount / 2 ? 4 : 2 }}
                  onInput={(event) => {
                    const value = Number((event.currentTarget as HTMLInputElement).value);
                    setFrom(Math.min(value, to));
                    setError('');
                    clearResult();
                  }}
                />
                <input
                  aria-label={t.to}
                  type="range"
                  min={1}
                  max={pageCount}
                  value={to}
                  disabled={running}
                  style={{ zIndex: 3 }}
                  onInput={(event) => {
                    const value = Number((event.currentTarget as HTMLInputElement).value);
                    setTo(Math.max(value, from));
                    setError('');
                    clearResult();
                  }}
                />
              </div>
            </div>
            <p class="pdf-range-summary">{t.range}: <strong>{from}–{to}</strong></p>
          </>
        ) : pageCount === 1 ? (
          <p class="muted">{t.singlePage}</p>
        ) : null}
        <div class="actions">
          <button class="btn" type="button" disabled={!file || pageCount < 1 || running} onClick={extract}>
            {running ? strings.working.replace('{done}', '1').replace('{total}', '1') : t.extract}
          </button>
        </div>
      </WorkflowStage>}
      {result && <WorkflowStage step={3} title={strings.workflowOutput}>
        {result ? (
          <div role="status">
            <p><strong>{t.done}</strong></p>
            <ul class="files">
              <li>
                <span>{result.name} <span class="muted">({formatSize(result.size)})</span></span>
                <a class="btn" href={result.url} download={result.name}>{strings.download}</a>
              </li>
            </ul>
          </div>
        ) : null}
      </WorkflowStage>}
    </WorkflowStages>
  );
}
