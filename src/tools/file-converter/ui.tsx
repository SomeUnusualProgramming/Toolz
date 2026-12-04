import { useEffect, useRef, useState } from 'preact/hooks';
import type { Lang } from '../../core/types';
import { T } from '../../i18n/tools/file-converter';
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
