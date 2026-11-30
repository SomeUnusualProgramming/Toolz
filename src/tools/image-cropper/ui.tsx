import { useEffect, useRef, useState } from 'preact/hooks';
import type { Lang } from '../../core/types';
import { decode, encode, EXT, uniqueName } from '../../core/image-canvas';
import { WorkflowStage, WorkflowStages } from '../../components/WorkflowStages';

const T = {
  en: {
    choose: 'Choose images',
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
  },
  pl: {
    choose: 'Wybierz obrazy',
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
  },
} as const;

type Selection = { x: number; y: number; w: number; h: number };
type DragMode = 'move' | 'resize';

export default function ImageCropper({ lang, strings }: { lang: Lang; strings: Record<string, string> }) {
  const t = T[lang];
  const [files, setFiles] = useState<File[]>([]);
  const [previewUrl, setPreviewUrl] = useState('');
  const [selection, setSelection] = useState<Selection>({ x: 0.18, y: 0.18, w: 0.64, h: 0.64 });
  const [format, setFormat] = useState('same');
  const [running, setRunning] = useState(false);
  const [error, setError] = useState('');
  const [results, setResults] = useState<{ name: string; url: string }[]>([]);
  const previewRef = useRef<HTMLDivElement | null>(null);
  const drag = useRef<{ mode: DragMode; px: number; py: number; start: Selection } | null>(null);

  useEffect(() => () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
  }, [previewUrl]);

  const clearResults = () => {
    results.forEach((item) => URL.revokeObjectURL(item.url));
    setResults([]);
  };

  const selectFiles = (picked: File[]) => {
    clearResults();
    const valid = picked.filter((file) => file.type.startsWith('image/') && file.size <= 25 * 1024 * 1024);
    setFiles(valid);
    if (!valid[0]) {
      setPreviewUrl('');
      setError(t.empty);
      return;
    }
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(URL.createObjectURL(valid[0]));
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
    if (format !== 'same') return format;
    if (file.type === 'image/jpeg' || file.type === 'image/png' || file.type === 'image/webp') return file.type;
    return 'image/png';
  };

  const crop = async () => {
    if (!files.length) return;
    clearResults();
    setRunning(true);
    setError('');
    const nextResults: { name: string; url: string }[] = [];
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
        if (!context) throw new Error('canvas');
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
        nextResults.push({ name, url: URL.createObjectURL(blob) });
      }
      setResults(nextResults);
    } catch {
      setError(strings.err_unknown);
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
            accept="image/png,image/jpeg,image/webp,image/gif,image/bmp,.png,.jpg,.jpeg,.webp,.gif,.bmp"
            multiple
            onChange={(e) => selectFiles(Array.from((e.currentTarget as HTMLInputElement).files ?? []))}
          />
          <span class="drop-title">{t.choose}</span>
          <span>{strings.dropOr} <u>{strings.chooseFiles}</u></span>
          <span class="drop-hint">PNG, JPG, WebP, GIF, BMP · 25 MB</span>
        </label>
        {files.length > 0 && (
          <ul class="files">
            {files.map((file, index) => (
              <li key={`${file.name}-${index}`}>
                <span>{file.name}</span>
                <button type="button" class="btn btn-quiet" onClick={() => selectFiles(files.filter((_, i) => i !== index))}>{t.remove}</button>
              </li>
            ))}
          </ul>
        )}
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
                  aria-label="Resize crop"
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
              <button type="button" key={value} aria-pressed={format === value} onClick={() => setFormat(value)}>
                {label}
              </button>
            ))}
          </div>
        </div>
        {error && <p class="err" role="alert">{error}</p>}
        <div class="actions">
          <button type="button" class="btn" disabled={!previewUrl || running} onClick={crop}>
            {running ? strings.working.replace('{done}', '1').replace('{total}', '1') : t.crop}
          </button>
        </div>
      </WorkflowStage>

      <WorkflowStage step={3} title={strings.workflowOutput}>
        {results.length ? (
          <ul class="files">
            {results.map((result) => (
              <li key={result.url}>
                <span>{result.name}</span>
                <a class="btn" href={result.url} download={result.name}>{t.download}</a>
              </li>
            ))}
          </ul>
        ) : (
          <p class="workflow-output-placeholder">{strings.workflowOutputEmpty}</p>
        )}
      </WorkflowStage>
    </WorkflowStages>
  );
}
