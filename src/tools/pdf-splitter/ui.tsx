import { useEffect, useRef, useState } from 'preact/hooks';
import { PDFDocument } from 'pdf-lib';
import type { Lang } from '../../core/types';
import { WorkflowStage, WorkflowStages } from '../../components/WorkflowStages';

const T = {
  en: {
    choose: 'Choose PDF',
    fileHint: 'Accepts PDF files up to 50 MB.',
    pages: 'Page count',
    from: 'From page',
    to: 'To page',
    range: 'Selected range',
    extract: 'Extract pages',
    sizeError: 'The PDF is larger than 50 MB.',
    emptyRange: 'Enter the pages you want to extract.',
    invalidRange: 'Check the range. Pages must be positive and exist in this PDF.',
    readError: 'Could not read this PDF.',
    done: 'The extracted PDF is ready.',
  },
  pl: {
    choose: 'Wybierz PDF',
    fileHint: 'Obsługuje pliki PDF do 50 MB.',
    pages: 'Liczba stron',
    from: 'Od strony',
    to: 'Do strony',
    range: 'Wybrany zakres',
    extract: 'Wyodrębnij strony',
    sizeError: 'PDF jest większy niż 50 MB.',
    emptyRange: 'Wpisz strony, które chcesz wyodrębnić.',
    invalidRange: 'Sprawdź zakres. Numery stron muszą być dodatnie i istnieć w tym PDF.',
    readError: 'Nie udało się odczytać tego PDF.',
    done: 'Wyodrębniony PDF jest gotowy.',
  },
} as const;

export default function PdfSplitter({ lang, strings }: { lang: Lang; strings: Record<string, string> }) {
  const t = T[lang];
  const [file, setFile] = useState<File | null>(null);
  const [pageCount, setPageCount] = useState(0);
  const [from, setFrom] = useState(1);
  const [to, setTo] = useState(1);
  const [error, setError] = useState('');
  const [result, setResult] = useState<{ name: string; url: string } | null>(null);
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

  const selectFile = async (picked?: File) => {
    if (!picked) return;
    clearResult();
    setError('');
    setPageCount(0);
    setFrom(1);
    setTo(1);
    const isPdf = picked.type === 'application/pdf' || picked.name.toLowerCase().endsWith('.pdf');
    if (!isPdf) {
      setFile(null);
      setError(t.readError);
    } else if (picked.size > 50 * 1024 * 1024) {
      setFile(null);
      setError(t.sizeError);
    } else {
      setFile(picked);
      try {
        const document = await PDFDocument.load(await picked.arrayBuffer());
        const count = document.getPageCount();
        setPageCount(count);
        setFrom(1);
        setTo(count);
      } catch {
        setError(t.readError);
      }
    }
  };

  const extract = async () => {
    if (!file) return;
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
      const url = URL.createObjectURL(new Blob([new Uint8Array(bytes)], { type: 'application/pdf' }));
      const base = file.name.replace(/\.pdf$/i, '');
      resultUrl.current = url;
      setResult({ name: `${base}-split.pdf`, url });
    } catch {
      setError(t.readError);
    } finally {
      setRunning(false);
    }
  };

  return (
    <WorkflowStages count={3}>
      <WorkflowStage step={1} title={strings.workflowInput}>
        <label class="drop">
          <input
            class="sr-only"
            type="file"
            accept="application/pdf,.pdf"
            disabled={running}
            onChange={(e) => selectFile((e.currentTarget as HTMLInputElement).files?.[0])}
          />
          <span class="drop-title">{t.choose}</span>
          <span>{strings.dropOr} <u>{strings.chooseFiles}</u></span>
          <span class="drop-hint">{t.fileHint}</span>
        </label>
        {file && <p class="muted">{file.name}</p>}
        {error && <p class="err" role="alert">{error}</p>}
      </WorkflowStage>
      <WorkflowStage step={2} title={strings.workflowConfiguration}>
        {pageCount > 0 ? (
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
                    left: `${((from - 1) / Math.max(1, pageCount - 1)) * 100}%`,
                    right: `${100 - ((to - 1) / Math.max(1, pageCount - 1)) * 100}%`,
                  }}
                />
                <input
                  aria-label={t.from}
                  type="range"
                  min={1}
                  max={pageCount}
                  value={from}
                  disabled={running}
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
        ) : (
          <p class="muted">{t.choose}</p>
        )}
        <div class="actions">
          <button class="btn" type="button" disabled={!file || running} onClick={extract}>
            {running ? strings.working.replace('{done}', '1').replace('{total}', '1') : t.extract}
          </button>
        </div>
      </WorkflowStage>
      <WorkflowStage step={3} title={strings.workflowOutput}>
        {result ? (
          <div role="status">
            <p><strong>{t.done}</strong></p>
            <div class="actions">
              <a class="btn" href={result.url} download={result.name}>{strings.download}</a>
            </div>
          </div>
        ) : (
          <p class="workflow-output-placeholder">{strings.workflowOutputEmpty}</p>
        )}
      </WorkflowStage>
    </WorkflowStages>
  );
}
