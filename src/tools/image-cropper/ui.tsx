import { useEffect, useRef, useState } from 'preact/hooks';
import type { Lang, ToolInput } from '../../core/types';
import { ToolError } from '../../core/types';
import { decode, encode, EXT, uniqueName } from '../../core/image-canvas';
import { format, formatSize } from '../../core/format';
import { validateFiles, type FileIssue } from '../../core/validation';
import Dropzone from '../../components/Dropzone';
import { WorkflowStage, WorkflowStages } from '../../components/WorkflowStages';

const CROP_INPUT: ToolInput = {
  accept: ['image/png', 'image/jpeg', 'image/webp', 'image/gif', 'image/bmp', '.png', '.jpg', '.jpeg', '.webp', '.gif', '.bmp'],
  multiple: true,
  maxSizeMB: 25,
  label: { en: 'PNG, JPG, WebP, GIF, BMP', pl: 'PNG, JPG, WebP, GIF, BMP' },
};

const ISSUE_KEY: Record<FileIssue['reason'], string> = {
  type: 'err_unsupported',
  size: 'err_size',
  empty: 'err_empty',
  count: 'err_count',
};

const T = {
  en: {
    format: 'Output format',
    same: 'Same as input',
    png: 'PNG',
    jpg: 'JPG',
    webp: 'WebP',
    crop: 'Crop',
    ready: 'Cropped images are ready.',
    download: 'Download',
    remove: 'Remove',
    empty: 'Choose one or more images.',
    resizeHandle: 'Resize crop area',
  },
  pl: {
    format: 'Format wyniku',
    same: 'Jak wejściowy',
    png: 'PNG',
    jpg: 'JPG',
    webp: 'WebP',
    crop: 'Przytnij',
    ready: 'Przycięte obrazy są gotowe.',
    download: 'Pobierz',
    remove: 'Usuń',
    empty: 'Wybierz jeden lub więcej obrazów.',
    resizeHandle: 'Zmień rozmiar obszaru przycinania',
  },
} as const;

type Selection = { x: number; y: number; w: number; h: number };
type DragMode = 'move' | 'resize';

export default function ImageCropper({ lang, strings }: { lang: Lang; strings: Record<string, string> }) {
  const t = T[lang];
  const [files, setFiles] = useState<File[]>([]);
  const [previewUrl, setPreviewUrl] = useState('');
  const [selection, setSelection] = useState<Selection>({ x: 0.18, y: 0.18, w: 0.64, h: 0.64 });
  const [formatOpt, setFormatOpt] = useState('same');
  const [running, setRunning] = useState(false);
  const [error, setError] = useState('');
  const [errorStage, setErrorStage] = useState<'input' | 'configuration'>('input');
  const [results, setResults] = useState<{ name: string; size: number; url: string }[]>([]);
  const previewRef = useRef<HTMLDivElement | null>(null);
  const resultUrls = useRef<string[]>([]);
  const drag = useRef<{ mode: DragMode; px: number; py: number; start: Selection } | null>(null);

  const clearResults = () => {
    resultUrls.current.forEach((url) => URL.revokeObjectURL(url));
    resultUrls.current = [];
    setResults([]);
  };

  useEffect(() => () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
  }, [previewUrl]);

  useEffect(() => () => {
    resultUrls.current.forEach((url) => URL.revokeObjectURL(url));
  }, []);

  const addFiles = (picked: File[]) => {
    clearResults();
    const { ok, issues } = validateFiles([...files, ...picked], CROP_INPUT);
    setFiles(ok);
    if (ok[0] && ok[0] !== files[0]) {
      setPreviewUrl(URL.createObjectURL(ok[0]));
    } else if (!ok[0]) {
      setPreviewUrl('');
    }
    setErrorStage('input');
    setError(issues.length ? issues.map((i) => format(strings[ISSUE_KEY[i.reason]], { file: i.file, size: CROP_INPUT.maxSizeMB })).join(' ') : '');
  };

  const removeFile = (index: number) => {
    clearResults();
    const next = files.filter((_, i) => i !== index);
    setFiles(next);
    if (index === 0) {
      setPreviewUrl(next[0] ? URL.createObjectURL(next[0]) : '');
    }
    setError('');
  };

  const pointerPosition = (event: PointerEvent) => {
    const rect = previewRef.current?.getBoundingClientRect();
    if (!rect) return { x: 0, y: 0 };
    return {
      x: Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width)),
      y: Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height)),
    };
  };

  const startDrag = (event: PointerEvent, mode: DragMode) => {
    event.preventDefault();
    (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
    const point = pointerPosition(event);
    drag.current = { mode, px: point.x, py: point.y, start: selection };
  };

  const moveDrag = (event: PointerEvent) => {
    const active = drag.current;
    if (!active) return;
    const point = pointerPosition(event);
    const dx = point.x - active.px;
    const dy = point.y - active.py;
    if (active.mode === 'resize') {
      const w = Math.max(0.1, Math.min(1 - active.start.x, active.start.w + dx));
      const h = Math.max(0.1, Math.min(1 - active.start.y, active.start.h + dy));
      setSelection({ ...active.start, w, h });
    } else {
      setSelection({
        w: active.start.w,
        h: active.start.h,
        x: Math.max(0, Math.min(1 - active.start.w, active.start.x + dx)),
        y: Math.max(0, Math.min(1 - active.start.h, active.start.y + dy)),
      });
    }
  };

  const stopDrag = () => { drag.current = null; };

  const outputType = (file: File) => {
    if (formatOpt !== 'same') return formatOpt;
    if (file.type === 'image/jpeg' || file.type === 'image/png' || file.type === 'image/webp') return file.type;
    return 'image/png';
  };

  const crop = async () => {
    if (!files.length) return;
    clearResults();
    setRunning(true);
    setError('');
    setErrorStage('configuration');
    const nextResults: { name: string; size: number; url: string }[] = [];
    const used = new Set<string>();
    try {
      for (const file of files) {
        const bitmap = await decode(file);
        const sx = Math.round(bitmap.width * selection.x);
        const sy = Math.round(bitmap.height * selection.y);
        const sw = Math.max(1, Math.round(bitmap.width * selection.w));
        const sh = Math.max(1, Math.round(bitmap.height * selection.h));
        const canvas = document.createElement('canvas');
        canvas.width = sw;
        canvas.height = sh;
        const context = canvas.getContext('2d');
        if (!context) {
          bitmap.close();
          throw new ToolError('encode_failed', file.name);
        }
        const type = outputType(file);
        if (type === 'image/jpeg') {
          context.fillStyle = '#ffffff';
          context.fillRect(0, 0, sw, sh);
        }
        context.drawImage(bitmap, sx, sy, sw, sh, 0, 0, sw, sh);
        bitmap.close();
        const blob = await encode(canvas, type, 0.92, file.name);
        const extension = EXT[type] ?? 'png';
        const base = file.name.replace(/\.[^.]+$/, '');
        const name = uniqueName(`${base}-cropped`, extension, used);
        const url = URL.createObjectURL(blob);
        resultUrls.current.push(url);
        nextResults.push({ name, size: blob.size, url });
      }
      setResults(nextResults);
    } catch (e) {
      nextResults.forEach((item) => URL.revokeObjectURL(item.url));
      resultUrls.current = [];
      const code = e instanceof ToolError ? e.code : 'unknown';
      const detail = e instanceof ToolError ? (e.detail ?? '') : '';
      setError(format(strings[`err_${code}`] ?? strings.err_unknown, { file: detail }));
    } finally {
      setRunning(false);
    }
  };

  return (
    <WorkflowStages count={3}>
      <WorkflowStage step={1} title={strings.workflowInput}>
        <Dropzone input={CROP_INPUT} lang={lang} strings={strings} disabled={running} onFiles={addFiles} />
        {files.length > 0 && (
          <ul class="files">
            {files.map((file, index) => (
              <li key={`${file.name}-${index}`}>
                <span>{file.name} <span class="muted">({formatSize(file.size)})</span></span>
                <button type="button" class="btn btn-quiet" disabled={running} onClick={() => removeFile(index)}>{t.remove}</button>
              </li>
            ))}
          </ul>
        )}
        {error && errorStage === 'input' && <p class="err" role="alert">{error}</p>}
      </WorkflowStage>

      <WorkflowStage step={2} title={strings.workflowConfiguration}>
        {previewUrl ? (
          <div class="crop-preview-wrap">
            <div
              ref={previewRef}
              class="crop-preview"
              onPointerMove={moveDrag}
              onPointerUp={stopDrag}
              onPointerCancel={stopDrag}
            >
              <img src={previewUrl} alt="" draggable={false} />
              <div
                class="crop-selection"
                style={{
                  left: `${selection.x * 100}%`,
                  top: `${selection.y * 100}%`,
                  width: `${selection.w * 100}%`,
                  height: `${selection.h * 100}%`,
                }}
                onPointerDown={(event) => startDrag(event as unknown as PointerEvent, 'move')}
              >
                <button
                  type="button"
                  class="crop-resize-handle"
                  aria-label={t.resizeHandle}
                  onPointerDown={(event) => {
                    event.stopPropagation();
                    startDrag(event as unknown as PointerEvent, 'resize');
                  }}
                />
              </div>
            </div>
          </div>
        ) : (
          <p class="muted">{t.empty}</p>
        )}
        <div class="field crop-format">
          <span class="field-label">{t.format}</span>
          <div class="seg option-buttons" role="group" aria-label={t.format}>
            {([
              ['same', t.same],
              ['image/png', t.png],
              ['image/jpeg', t.jpg],
              ['image/webp', t.webp],
            ] as const).map(([value, label]) => (
              <button type="button" key={value} aria-pressed={formatOpt === value} onClick={() => setFormatOpt(value)}>
                {label}
              </button>
            ))}
          </div>
        </div>
        {error && errorStage === 'configuration' && <p class="err" role="alert">{error}</p>}
        <div class="actions">
          <button type="button" class="btn" disabled={!previewUrl || running} onClick={crop}>
            {running ? strings.working.replace('{done}', '1').replace('{total}', String(files.length)) : t.crop}
          </button>
        </div>
      </WorkflowStage>

      <WorkflowStage step={3} title={strings.workflowOutput}>
        {results.length ? (
          <div role="status">
            <p><strong>{t.ready}</strong></p>
            <ul class="files">
              {results.map((result) => (
                <li key={result.url}>
                  <span>{result.name} <span class="muted">({formatSize(result.size)})</span></span>
                  <a class="btn" href={result.url} download={result.name}>{t.download}</a>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <p class="workflow-output-placeholder">{strings.workflowOutputEmpty}</p>
        )}
      </WorkflowStage>
    </WorkflowStages>
  );
}
