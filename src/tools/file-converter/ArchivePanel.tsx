import { useEffect, useRef, useState } from 'preact/hooks';
import type { Lang, ToolInput } from '../../core/types';
import { ToolError } from '../../core/types';
import { formatSize } from '../../core/format';
import { validateFiles, type FileIssue } from '../../core/validation';
import Dropzone from '../../components/Dropzone';
import { readTarEntries, readZipEntries, writeTarEntries, writeZipEntries, type ArchiveEntry } from './archives';
import { type FormatId } from './formats';
import { transformArchiveEntries } from './transform-archive-entries';

type Action = 'extract' | 'pack' | 'convert';
interface Download { name: string; url: string; size: number }

const T = {
  en: {
    action: 'Archive action', extract: 'Unpack archive', pack: 'Create archive', convertContents: 'Convert contents and repack',
    archiveType: 'Output archive', zip: 'ZIP', tar: 'TAR', input: 'Archive files',
    targetFormat: 'Convert entries to',
    runExtract: 'Unpack files', runPack: 'Create archive', ready: 'Archive task complete.',
    runConvert: 'Convert and repack',
    choose: 'Choose a ZIP or TAR file to unpack.', files: 'Choose files to pack.',
    remove: 'Remove', download: 'Download', error: 'Could not process this archive.',
    unsafe: 'Unsafe archive paths are rejected.', limits: 'Up to 1000 entries and 64 MB total archive content.',
    duplicate: 'Archive file names must be unique.',
    unsupportedEntry: 'An archive entry cannot be converted to this format.',
  },
  pl: {
    action: 'Operacja na archiwum', extract: 'Rozpakuj archiwum', pack: 'Utwórz archiwum', convertContents: 'Konwertuj zawartość i spakuj ponownie',
    archiveType: 'Format archiwum', zip: 'ZIP', tar: 'TAR', input: 'Pliki archiwum',
    targetFormat: 'Konwertuj pliki do',
    runExtract: 'Rozpakuj pliki', runPack: 'Utwórz archiwum', ready: 'Operacja na archiwum zakończona.',
    runConvert: 'Konwertuj i spakuj',
    choose: 'Wybierz archiwum ZIP lub TAR do rozpakowania.', files: 'Wybierz pliki do spakowania.',
    remove: 'Usuń', download: 'Pobierz', error: 'Nie udało się przetworzyć archiwum.',
    unsafe: 'Niebezpieczne ścieżki w archiwum są odrzucane.', limits: 'Maksymalnie 1000 wpisów i 64 MB rozpakowanej zawartości.',
    duplicate: 'Nazwy plików w archiwum muszą być unikalne.',
    unsupportedEntry: 'Nie można przekonwertować jednego z plików archiwum do tego formatu.',
  },
  es: {
    action: 'Acción de archivo', extract: 'Extraer archivo', pack: 'Crear archivo', convertContents: 'Convertir contenido y volver a comprimir',
    archiveType: 'Archivo de salida', zip: 'ZIP', tar: 'TAR', input: 'Archivos del archivo comprimido',
    targetFormat: 'Convertir entradas a', runExtract: 'Extraer archivos', runPack: 'Crear archivo', ready: 'Tarea de archivo completada.',
    runConvert: 'Convertir y volver a comprimir', choose: 'Elige un archivo ZIP o TAR para extraer.', files: 'Elige los archivos que quieres comprimir.',
    remove: 'Eliminar', download: 'Descargar', error: 'No se pudo procesar este archivo comprimido.',
    unsafe: 'Se rechazan las rutas no seguras del archivo comprimido.', limits: 'Hasta 1.000 entradas y 64 MB de contenido total.',
    duplicate: 'Los nombres de archivo del archivo comprimido deben ser únicos.',
    unsupportedEntry: 'No se puede convertir una de las entradas a este formato.',
  },
  fr: {
    action: 'Action sur l’archive', extract: 'Extraire une archive', pack: 'Créer une archive', convertContents: 'Convertir le contenu et recréer l’archive',
    archiveType: 'Archive de sortie', zip: 'ZIP', tar: 'TAR', input: 'Fichiers de l’archive',
    targetFormat: 'Convertir les entrées en', runExtract: 'Extraire les fichiers', runPack: 'Créer une archive', ready: 'Opération sur l’archive terminée.',
    runConvert: 'Convertir et recréer l’archive', choose: 'Choisissez une archive ZIP ou TAR à extraire.', files: 'Choisissez les fichiers à archiver.',
    remove: 'Supprimer', download: 'Télécharger', error: 'Impossible de traiter cette archive.',
    unsafe: 'Les chemins non sécurisés dans les archives sont rejetés.', limits: 'Jusqu’à 1 000 entrées et 64 Mo de contenu total.',
    duplicate: 'Les noms de fichiers dans l’archive doivent être uniques.',
    unsupportedEntry: 'Une entrée de l’archive ne peut pas être convertie dans ce format.',
  },
} as const;

const ISSUE_KEY: Record<FileIssue['reason'], string> = {
  type: 'err_unsupported', size: 'err_size', empty: 'err_empty', count: 'err_count',
};

const archiveInput = (action: Action): ToolInput => ({
  accept: action === 'pack' ? ['*/*'] : ['application/zip', 'application/x-zip-compressed', 'application/x-tar', '.zip', '.tar'],
  multiple: action === 'pack',
  maxSizeMB: action === 'pack' ? 64 : 25,
  label: action === 'pack'
    ? { en: 'any files', pl: 'dowolne pliki', es: 'cualquier archivo', fr: 'tous les fichiers' }
    : { en: 'ZIP, TAR', pl: 'ZIP, TAR', es: 'ZIP, TAR', fr: 'ZIP, TAR' },
});

export default function ArchivePanel({ lang, strings }: { lang: Lang; strings: Record<string, string> }) {
  const t = T[lang];
  const [action, setAction] = useState<Action>('extract');
  const [archiveType, setArchiveType] = useState<'zip' | 'tar'>('zip');
  const [targetFormat, setTargetFormat] = useState<FormatId>('webp');
  const [files, setFiles] = useState<File[]>([]);
  const [downloads, setDownloads] = useState<Download[]>([]);
  const [error, setError] = useState('');
  const [running, setRunning] = useState(false);
  const urls = useRef<string[]>([]);

  useEffect(() => () => urls.current.forEach((url) => URL.revokeObjectURL(url)), []);

  const clearDownloads = () => {
    urls.current.forEach((url) => URL.revokeObjectURL(url));
    urls.current = [];
    setDownloads([]);
  };

  const selectAction = (next: Action) => {
    setAction(next);
    setFiles([]);
    setError('');
    clearDownloads();
  };

  const selectFiles = (picked: File[]) => {
    const input = archiveInput(action);
    const { ok, issues } = validateFiles(picked, input);
    if (action === 'pack' && ok.reduce((total, file) => total + file.size, 0) > 64 * 1024 * 1024) {
      setFiles([]);
      setError(t.error);
    } else {
      setFiles(issues.length ? [] : ok);
      setError(issues.length
        ? issues.map((issue) => strings[ISSUE_KEY[issue.reason]] ?? t.error).join(' ')
        : '');
    }
    clearDownloads();
  };

  const run = async () => {
    if (!files.length || running) return;
    setRunning(true);
    setError('');
    clearDownloads();
    try {
      let entries: ArchiveEntry[];
      if (action === 'extract' || action === 'convert') {
        const file = files[0]!;
        const data = new Uint8Array(await file.arrayBuffer());
        entries = /\.zip$/i.test(file.name) ? readZipEntries(data) : readTarEntries(data);
        if (action === 'convert') {
          entries = await transformArchiveEntries(entries, targetFormat, lang);
          const archiveBytes = archiveType === 'zip' ? writeZipEntries(entries) : writeTarEntries(entries);
          const archiveBytesCopy = new Uint8Array(archiveBytes.length);
          archiveBytesCopy.set(archiveBytes);
          const blob = new Blob([archiveBytesCopy.buffer], { type: archiveType === 'zip' ? 'application/zip' : 'application/x-tar' });
          const url = URL.createObjectURL(blob);
          urls.current.push(url);
          setDownloads([{ name: `converted-archive.${archiveType}`, url, size: blob.size }]);
          return;
        }
      } else {
        const names = files.map((file) => file.name);
        if (new Set(names).size !== names.length) throw new ToolError('unsupported', 'Duplicate archive file names');
        entries = await Promise.all(files.map(async (file) => ({
          name: file.name,
          data: new Uint8Array(await file.arrayBuffer()),
        })));
        const data = archiveType === 'zip' ? writeZipEntries(entries) : writeTarEntries(entries);
        const archiveBytes = new Uint8Array(data.length);
        archiveBytes.set(data);
        const blob = new Blob([archiveBytes.buffer], { type: archiveType === 'zip' ? 'application/zip' : 'application/x-tar' });
        const url = URL.createObjectURL(blob);
        urls.current.push(url);
        setDownloads([{ name: `archive.${archiveType}`, url, size: blob.size }]);
        return;
      }

      const output = entries.map((entry) => {
        const entryBytes = new Uint8Array(entry.data.length);
        entryBytes.set(entry.data);
        const blob = new Blob([entryBytes.buffer]);
        const url = URL.createObjectURL(blob);
        urls.current.push(url);
        return { name: entry.name, url, size: blob.size };
      });
      setDownloads(output);
    } catch (reason) {
      const detail = reason instanceof ToolError ? reason.detail ?? '' : '';
      setError(detail.toLowerCase().includes('unsafe') ? t.unsafe
        : detail.toLowerCase().includes('duplicate') ? t.duplicate
          : detail.toLowerCase().includes('cannot convert') ? t.unsupportedEntry
          : t.error);
    } finally {
      setRunning(false);
    }
  };

  const input = archiveInput(action);
  return (
    <div class="archive-panel">
      <div class="field">
        <label for="archive-action">{t.action}</label>
        <select id="archive-action" value={action} disabled={running} onChange={(event) => selectAction((event.currentTarget as HTMLSelectElement).value as Action)}>
          <option value="extract">{t.extract}</option>
          <option value="pack">{t.pack}</option>
          <option value="convert">{t.convertContents}</option>
        </select>
      </div>
      {(action === 'pack' || action === 'convert') && (
        <div class="field">
          <label for="archive-type">{t.archiveType}</label>
          <select id="archive-type" value={archiveType} disabled={running} onChange={(event) => {
            setArchiveType((event.currentTarget as HTMLSelectElement).value as 'zip' | 'tar');
            clearDownloads();
          }}>
            <option value="zip">{t.zip}</option>
            <option value="tar">{t.tar}</option>
          </select>
        </div>
      )}
      {action === 'convert' && (
        <div class="field">
          <label for="archive-target-format">{t.targetFormat}</label>
          <select id="archive-target-format" value={targetFormat} disabled={running} onChange={(event) => {
            setTargetFormat((event.currentTarget as HTMLSelectElement).value as FormatId);
            clearDownloads();
          }}>
            {(['png', 'jpg', 'webp', 'pdf', 'csv', 'tsv', 'json', 'txt', 'html', 'epub', 'wav', 'webm', 'svg', 'dxf'] as FormatId[]).map((format) => (
              <option value={format} key={format}>{format.toUpperCase()}</option>
            ))}
          </select>
        </div>
      )}
      <Dropzone input={input} lang={lang} strings={strings} disabled={running} onFiles={selectFiles} />
      {files.length ? (
        <ul class="files">
          {files.map((file, index) => (
            <li key={`${file.name}-${index}`}>
              <span>{file.name} <span class="muted">({formatSize(file.size)})</span></span>
              <button type="button" class="btn btn-quiet" disabled={running} onClick={() => selectFiles(files.filter((_, fileIndex) => fileIndex !== index))}>{t.remove}</button>
            </li>
          ))}
        </ul>
      ) : <p class="muted">{action === 'extract' ? t.choose : t.files}</p>}
      <p class="muted">{t.limits}</p>
      <div class="actions">
        <button type="button" class="btn" disabled={!files.length || running} onClick={() => void run()}>
          {running ? strings.working.replace('{done}', '1').replace('{total}', '1') : action === 'extract' ? t.runExtract : action === 'pack' ? t.runPack : t.runConvert}
        </button>
      </div>
      {error && <p class="err" role="alert">{error}</p>}
      {downloads.length > 0 && (
        <div role="status">
          <p><strong>{t.ready}</strong></p>
          <ul class="files">
            {downloads.map((file) => (
              <li key={file.url}>
                <span>{file.name} <span class="muted">({formatSize(file.size)})</span></span>
                <a class="btn" href={file.url} download={file.name}>{t.download}</a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
