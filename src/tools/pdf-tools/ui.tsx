import { useEffect, useRef, useState } from 'preact/hooks';
import { PDFDocument } from 'pdf-lib';
import type { Lang, ToolInput } from '../../core/types';
import { ToolError } from '../../core/types';
import { format, formatSize } from '../../core/format';
import { validateFiles, type FileIssue } from '../../core/validation';
import Dropzone from '../../components/Dropzone';
import { WorkflowStage, WorkflowStages } from '../../components/WorkflowStages';
import { applyPageList, makePdf, parsePageList, validatePageOrder } from './pdf';

type Mode = 'merge' | 'pages' | 'images';
type PageAction = 'reorder' | 'extract';

const INPUTS: Record<Mode, ToolInput> = {
  merge: { accept: ['application/pdf', '.pdf'], multiple: true, maxSizeMB: 50, label: { en: 'PDF', pl: 'PDF', es: 'PDF', fr: 'PDF' } },
  pages: { accept: ['application/pdf', '.pdf'], multiple: false, maxSizeMB: 50, label: { en: 'PDF', pl: 'PDF', es: 'PDF', fr: 'PDF' } },
  images: {
    accept: ['image/png', 'image/jpeg', 'image/webp', 'image/gif', 'image/bmp', '.png', '.jpg', '.jpeg', '.webp', '.gif', '.bmp'],
    multiple: true,
    maxSizeMB: 25,
    label: { en: 'PNG, JPG, WebP, GIF, BMP', pl: 'PNG, JPG, WebP, GIF, BMP', es: 'PNG, JPG, WebP, GIF, BMP', fr: 'PNG, JPG, WebP, GIF, BMP' },
  },
};

const ISSUE_KEY: Record<FileIssue['reason'], string> = {
  type: 'err_unsupported', size: 'err_size', empty: 'err_empty', count: 'err_count',
};

const T = {
  en: {
    merge: 'Merge PDFs', pages: 'Reorder or extract pages', images: 'Images to PDF',
    task: 'PDF task', action: 'Page action', reorder: 'Reorder pages', extract: 'Extract pages',
    pagesLabel: 'Page order or selection', pageHelp: 'Comma-separated pages and ranges, e.g. 3, 1-2, 5.',
    pageCount: 'Pages', select: 'Choose files', runMerge: 'Merge PDFs', runPages: 'Create PDF',
    runImages: 'Convert images to PDF', ready: 'Your PDF is ready.', invalidOrder: 'Reorder must include every page exactly once.',
    readError: 'Could not read the PDF. Check that the file is valid.',
    error: 'Could not create the PDF. Check the selected files and page list.',
    remove: 'Remove', download: 'Download', empty: 'Choose files to get started.', moveUp: 'Move up', moveDown: 'Move down',
    mergeHelp: 'PDFs are merged in the order shown in the file list.',
    imagesHelp: 'Each image is placed on a separate page.',
  },
  pl: {
    merge: 'Połącz PDF-y', pages: 'Zmień kolejność lub wyodrębnij strony', images: 'Obrazy na PDF',
    task: 'Zadanie PDF', action: 'Operacja na stronach', reorder: 'Zmień kolejność', extract: 'Wyodrębnij strony',
    pagesLabel: 'Kolejność lub wybór stron', pageHelp: 'Numery i zakresy oddziel przecinkami, np. 3, 1-2, 5.',
    pageCount: 'Strony', select: 'Wybierz pliki', runMerge: 'Połącz PDF-y', runPages: 'Utwórz PDF',
    runImages: 'Konwertuj obrazy na PDF', ready: 'Gotowy PDF jest dostępny do pobrania.', invalidOrder: 'Nowa kolejność musi zawierać każdą stronę dokładnie raz.',
    readError: 'Nie udało się odczytać PDF-a. Sprawdź, czy plik jest prawidłowy.',
    error: 'Nie udało się utworzyć PDF-a. Sprawdź pliki i listę stron.',
    remove: 'Usuń', download: 'Pobierz', empty: 'Wybierz pliki, aby rozpocząć.', moveUp: 'Przenieś wyżej', moveDown: 'Przenieś niżej',
    mergeHelp: 'PDF-y zostaną połączone w kolejności z listy plików.',
    imagesHelp: 'Każdy obraz zostanie umieszczony na osobnej stronie.',
  },
  es: {
    merge: 'Unir PDF', pages: 'Reordenar o extraer páginas', images: 'Imágenes a PDF',
    task: 'Tarea de PDF', action: 'Acción de página', reorder: 'Reordenar páginas', extract: 'Extraer páginas',
    pagesLabel: 'Orden o selección de páginas', pageHelp: 'Separa páginas y rangos con comas, por ejemplo, 3, 1-2, 5.',
    pageCount: 'Páginas', select: 'Elegir archivos', runMerge: 'Unir PDF', runPages: 'Crear PDF',
    runImages: 'Convertir imágenes a PDF', ready: 'Tu PDF está listo.', invalidOrder: 'Para reordenar, incluye cada página exactamente una vez.',
    readError: 'No se pudo leer el PDF. Comprueba que el archivo sea válido.',
    error: 'No se pudo crear el PDF. Comprueba los archivos y la lista de páginas.',
    remove: 'Eliminar', download: 'Descargar', empty: 'Elige archivos para empezar.', moveUp: 'Mover arriba', moveDown: 'Mover abajo',
    mergeHelp: 'Los PDF se unirán en el orden de la lista de archivos.',
    imagesHelp: 'Cada imagen se colocará en una página independiente.',
  },
  fr: {
    merge: 'Fusionner des PDF', pages: 'Réorganiser ou extraire des pages', images: 'Images en PDF',
    task: 'Opération PDF', action: 'Action sur les pages', reorder: 'Réorganiser les pages', extract: 'Extraire les pages',
    pagesLabel: 'Ordre ou sélection des pages', pageHelp: 'Séparez pages et plages par des virgules, par ex. 3, 1-2, 5.',
    pageCount: 'Pages', select: 'Choisir des fichiers', runMerge: 'Fusionner les PDF', runPages: 'Créer un PDF',
    runImages: 'Convertir les images en PDF', ready: 'Votre PDF est prêt.', invalidOrder: 'Chaque page doit apparaître exactement une fois pour réorganiser.',
    readError: 'Impossible de lire le PDF. Vérifiez que le fichier est valide.',
    error: 'Impossible de créer le PDF. Vérifiez les fichiers et la liste des pages.',
    remove: 'Supprimer', download: 'Télécharger', empty: 'Choisissez des fichiers pour commencer.', moveUp: 'Monter', moveDown: 'Descendre',
    mergeHelp: 'Les PDF seront fusionnés dans l’ordre de la liste des fichiers.',
    imagesHelp: 'Chaque image sera placée sur une page distincte.',
  },
} as const;

interface Result { name: string; size: number; url: string }

export default function PdfTools({ lang, strings }: { lang: Lang; strings: Record<string, string> }) {
  const t = T[lang];
  const [mode, setMode] = useState<Mode>('merge');
  const [pageAction, setPageAction] = useState<PageAction>('reorder');
  const [files, setFiles] = useState<File[]>([]);
  const [pageCount, setPageCount] = useState(0);
  const [pageList, setPageList] = useState('');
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

  const changeMode = (next: Mode) => {
    setMode(next);
    setFiles([]);
    setPageCount(0);
    setPageList('');
    setError('');
    clearResult();
  };

  const chooseFiles = async (picked: File[]) => {
    const { ok, issues } = validateFiles(picked, INPUTS[mode]);
    setFiles(ok);
    setError(issues.length
      ? issues.map((issue) => format(strings[ISSUE_KEY[issue.reason]], { file: issue.file, size: INPUTS[mode].maxSizeMB })).join(' ')
      : '');
    clearResult();
    setPageCount(0);
    setPageList('');
    if (mode !== 'pages' || !ok[0]) return;
    try {
      const document = await PDFDocument.load(await ok[0].arrayBuffer());
      const count = document.getPageCount();
      setPageCount(count);
      setPageList(Array.from({ length: count }, (_, index) => String(index + 1)).join(', '));
    } catch {
      setError(t.readError);
    }
  };

  const run = async () => {
    if (!files.length || running) return;
    setRunning(true);
    setError('');
    clearResult();
    try {
      let blob: Blob;
      if (mode === 'pages') {
        const source = await PDFDocument.load(await files[0]!.arrayBuffer());
        const indexes = parsePageList(pageList, source.getPageCount());
        if (pageAction === 'reorder') validatePageOrder(indexes, source.getPageCount());
        blob = await applyPageList(files[0]!, indexes);
      } else {
        blob = await makePdf(files, mode);
      }
      const url = URL.createObjectURL(blob);
      resultUrl.current = url;
      setResult({ name: mode === 'pages' ? 'pages.pdf' : mode === 'merge' ? 'merged.pdf' : 'images.pdf', size: blob.size, url });
    } catch (reason) {
      if (reason instanceof ToolError && reason.detail === 'Reordering must include every page exactly once') {
        setError(t.invalidOrder);
      } else if (reason instanceof ToolError && reason.code === 'decode_failed') {
        setError(t.readError);
      } else {
        setError(t.error);
      }
    } finally {
      setRunning(false);
    }
  };

  const actionLabel = mode === 'merge' ? t.runMerge : mode === 'pages' ? t.runPages : t.runImages;
  return (
    <WorkflowStages count={3}>
      <WorkflowStage step={1} title={strings.workflowInput}>
        <div class="field">
          <div class="converter-choice-list" role="group" aria-label={t.task}>
            {([
              ['merge', t.merge],
              ['pages', t.pages],
              ['images', t.images],
            ] as [Mode, string][]).map(([value, label]) => (
              <button
                key={value}
                type="button"
                class={`converter-format converter-choice${mode === value ? ' is-selected' : ''}`}
                aria-pressed={mode === value}
                disabled={running}
                onClick={() => changeMode(value)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <Dropzone input={INPUTS[mode]} lang={lang} strings={strings} disabled={running} onFiles={(picked) => void chooseFiles(picked)} />
        {files.length > 0 && (
          <ul class="files">
            {files.map((file, index) => (
              <li key={`${file.name}-${index}`}>
                <span>{file.name} <span class="muted">({formatSize(file.size)})</span></span>
                {(mode === 'merge' || mode === 'images') && (
                  <>
                    <button class="btn btn-quiet" type="button" aria-label={`${t.moveUp}: ${file.name}`} disabled={running || index === 0} onClick={() => {
                      const next = [...files];
                      [next[index - 1], next[index]] = [next[index]!, next[index - 1]!];
                      setFiles(next);
                      clearResult();
                    }}>{t.moveUp}</button>
                    <button class="btn btn-quiet" type="button" aria-label={`${t.moveDown}: ${file.name}`} disabled={running || index === files.length - 1} onClick={() => {
                      const next = [...files];
                      [next[index], next[index + 1]] = [next[index + 1]!, next[index]!];
                      setFiles(next);
                      clearResult();
                    }}>{t.moveDown}</button>
                  </>
                )}
                <button class="btn btn-quiet" type="button" disabled={running} onClick={() => {
                  void chooseFiles(files.filter((_, fileIndex) => fileIndex !== index));
                }}>{t.remove}</button>
              </li>
            ))}
          </ul>
        )}
        {error && <p class="err" role="alert">{error}</p>}
      </WorkflowStage>
      {files.length > 0 && (mode !== 'pages' || pageCount > 0) && <WorkflowStage step={2} title={strings.workflowConfiguration}>
        {mode === 'pages' && pageCount > 0 && (
          <>
            <p class="muted">{t.pageCount}: <strong>{pageCount}</strong></p>
            <div class="field">
              <label for="pdf-page-action">{t.action}</label>
              <select id="pdf-page-action" value={pageAction} disabled={running} onChange={(event) => {
                setPageAction((event.currentTarget as HTMLSelectElement).value as PageAction);
                clearResult();
              }}>
                <option value="reorder">{t.reorder}</option>
                <option value="extract">{t.extract}</option>
              </select>
            </div>
            <div class="field">
              <label for="pdf-page-list">{t.pagesLabel}</label>
              <input id="pdf-page-list" value={pageList} disabled={running} onInput={(event) => {
                setPageList((event.currentTarget as HTMLInputElement).value);
                clearResult();
              }} />
              <small class="muted">{t.pageHelp}</small>
            </div>
          </>
        )}
        {mode === 'merge' && <p class="muted">{t.mergeHelp}</p>}
        {mode === 'images' && <p class="muted">{t.imagesHelp}</p>}
        <div class="actions">
          <button class="btn" type="button" disabled={files.length === 0 || running} onClick={() => void run()}>
            {running ? strings.working.replace('{done}', '1').replace('{total}', '1') : actionLabel}
          </button>
        </div>
      </WorkflowStage>}
      {result && <WorkflowStage step={3} title={strings.workflowOutput}>
        {result ? (
          <div role="status">
            <p><strong>{t.ready}</strong></p>
            <ul class="files">
              <li><span>{result.name} <span class="muted">({formatSize(result.size)})</span></span><a class="btn" href={result.url} download={result.name}>{t.download}</a></li>
            </ul>
          </div>
        ) : null}
      </WorkflowStage>}
    </WorkflowStages>
  );
}
