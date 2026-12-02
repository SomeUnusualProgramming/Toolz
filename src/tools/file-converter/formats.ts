export type FormatId =
  | 'csv' | 'tsv' | 'json' | 'txt' | 'md' | 'html'
  | 'png' | 'jpg' | 'webp' | 'gif' | 'bmp'
  | 'pdf' | 'zip' | 'tar' | 'mp3' | 'wav' | 'ogg' | 'm4a' | 'aac' | 'flac'
  | 'dxf' | 'svg' | 'epub' | 'mp4' | 'mov' | 'ogv' | 'webm';

export type FormatCategory = 'archives' | 'audio' | 'cad' | 'documents' | 'ebooks' | 'images' | 'video';

export interface FormatDefinition {
  id: FormatId;
  category: FormatCategory;
  label: string;
  extensions: string[];
  mimeTypes: string[];
  input: boolean;
  output: boolean;
}

export const FORMAT_CATEGORIES: FormatCategory[] = [
  'archives', 'audio', 'cad', 'documents', 'ebooks', 'images', 'video',
];

export const FORMATS: FormatDefinition[] = [
  { id: 'csv', category: 'documents', label: 'CSV', extensions: ['csv'], mimeTypes: ['text/csv', 'application/csv'], input: true, output: true },
  { id: 'tsv', category: 'documents', label: 'TSV', extensions: ['tsv'], mimeTypes: ['text/tab-separated-values'], input: true, output: true },
  { id: 'json', category: 'documents', label: 'JSON', extensions: ['json'], mimeTypes: ['application/json', 'text/json'], input: true, output: true },
  { id: 'txt', category: 'documents', label: 'TXT', extensions: ['txt'], mimeTypes: ['text/plain'], input: true, output: true },
  { id: 'md', category: 'documents', label: 'Markdown', extensions: ['md', 'markdown'], mimeTypes: ['text/markdown'], input: true, output: false },
  { id: 'html', category: 'documents', label: 'HTML', extensions: ['html', 'htm'], mimeTypes: ['text/html'], input: true, output: true },
  { id: 'pdf', category: 'documents', label: 'PDF', extensions: ['pdf'], mimeTypes: ['application/pdf'], input: false, output: true },
  { id: 'zip', category: 'archives', label: 'ZIP', extensions: ['zip'], mimeTypes: ['application/zip', 'application/x-zip-compressed'], input: true, output: true },
  { id: 'tar', category: 'archives', label: 'TAR', extensions: ['tar'], mimeTypes: ['application/x-tar'], input: true, output: true },
  { id: 'mp3', category: 'audio', label: 'MP3', extensions: ['mp3'], mimeTypes: ['audio/mpeg'], input: true, output: false },
  { id: 'wav', category: 'audio', label: 'WAV', extensions: ['wav'], mimeTypes: ['audio/wav', 'audio/x-wav', 'audio/wave'], input: true, output: true },
  { id: 'ogg', category: 'audio', label: 'OGG', extensions: ['ogg', 'oga'], mimeTypes: ['audio/ogg', 'application/ogg'], input: true, output: false },
  { id: 'm4a', category: 'audio', label: 'M4A', extensions: ['m4a'], mimeTypes: ['audio/mp4', 'audio/x-m4a'], input: true, output: false },
  { id: 'aac', category: 'audio', label: 'AAC', extensions: ['aac'], mimeTypes: ['audio/aac', 'audio/aacp'], input: true, output: false },
  { id: 'flac', category: 'audio', label: 'FLAC', extensions: ['flac'], mimeTypes: ['audio/flac', 'audio/x-flac'], input: true, output: false },
  { id: 'dxf', category: 'cad', label: 'DXF', extensions: ['dxf'], mimeTypes: ['image/vnd.dxf', 'application/dxf'], input: true, output: true },
  { id: 'svg', category: 'cad', label: 'SVG', extensions: ['svg'], mimeTypes: ['image/svg+xml'], input: true, output: true },
  { id: 'epub', category: 'ebooks', label: 'EPUB', extensions: ['epub'], mimeTypes: ['application/epub+zip'], input: true, output: true },
  { id: 'mp4', category: 'video', label: 'MP4', extensions: ['mp4'], mimeTypes: ['video/mp4'], input: true, output: false },
  { id: 'mov', category: 'video', label: 'MOV', extensions: ['mov'], mimeTypes: ['video/quicktime'], input: true, output: false },
  { id: 'ogv', category: 'video', label: 'OGV', extensions: ['ogv'], mimeTypes: ['video/ogg'], input: true, output: false },
  { id: 'webm', category: 'video', label: 'WebM', extensions: ['webm'], mimeTypes: ['video/webm'], input: false, output: true },
  { id: 'png', category: 'images', label: 'PNG', extensions: ['png'], mimeTypes: ['image/png'], input: true, output: true },
  { id: 'jpg', category: 'images', label: 'JPG', extensions: ['jpg', 'jpeg'], mimeTypes: ['image/jpeg'], input: true, output: true },
  { id: 'webp', category: 'images', label: 'WebP', extensions: ['webp'], mimeTypes: ['image/webp'], input: true, output: true },
  { id: 'gif', category: 'images', label: 'GIF', extensions: ['gif'], mimeTypes: ['image/gif'], input: true, output: false },
  { id: 'bmp', category: 'images', label: 'BMP', extensions: ['bmp'], mimeTypes: ['image/bmp', 'image/x-bmp'], input: true, output: false },
];

const pairs: Partial<Record<FormatId, FormatId[]>> = {
  csv: ['json', 'tsv'],
  tsv: ['json', 'csv'],
  json: ['csv', 'tsv'],
  txt: ['html', 'pdf', 'epub'],
  md: ['html', 'pdf', 'epub'],
  html: ['txt', 'epub'],
  png: ['jpg', 'webp', 'pdf'],
  jpg: ['png', 'webp', 'pdf'],
  webp: ['png', 'jpg', 'pdf'],
  gif: ['png', 'jpg', 'webp', 'pdf'],
  bmp: ['png', 'jpg', 'webp', 'pdf'],
  zip: ['tar'],
  tar: ['zip'],
  mp3: ['wav'],
  ogg: ['wav'],
  m4a: ['wav'],
  aac: ['wav'],
  flac: ['wav'],
  dxf: ['svg'],
  svg: ['dxf'],
  epub: ['txt'],
  mp4: ['webm'],
  mov: ['webm'],
  ogv: ['webm'],
};

const MAX_FILE_SIZE_MB: Partial<Record<FormatId, number>> = {
  csv: 16, tsv: 16, json: 16, txt: 16, md: 16, html: 16,
  png: 25, jpg: 25, webp: 25, gif: 25, bmp: 25,
  zip: 25, tar: 25,
  mp3: 20, wav: 20, ogg: 20, m4a: 20, aac: 20, flac: 20,
  dxf: 10, svg: 10,
  epub: 25,
  mp4: 100, mov: 100, ogv: 100,
};

export const getFormat = (id: FormatId): FormatDefinition =>
  FORMATS.find((format) => format.id === id)!;

export const maxFileSizeMB = (id: FormatId): number => MAX_FILE_SIZE_MB[id] ?? 100;

export function detectFormat(file: Pick<File, 'name' | 'type'>): FormatId | null {
  const extension = file.name.split('.').pop()?.toLowerCase();
  const byExtension = FORMATS.find((format) => format.input && format.extensions.includes(extension ?? ''));
  if (byExtension) return byExtension.id;

  const mime = file.type.toLowerCase().split(';')[0]?.trim();
  return FORMATS.find((format) => format.input && format.mimeTypes.includes(mime ?? ''))?.id ?? null;
}

export function supportedOutputs(source: FormatId | null): FormatId[] {
  return source ? [...(pairs[source] ?? [])] : [];
}

export function canConvert(source: FormatId | null, target: FormatId | null): boolean {
  return Boolean(source && target && supportedOutputs(source).includes(target));
}

export function browserSupportsConversion(source: FormatId | null, target: FormatId | null, file?: Pick<File, 'type'> | null): boolean {
  if (!canConvert(source, target)) return false;
  if (target === 'wav') {
    const audioContextAvailable = typeof AudioContext !== 'undefined' || 'webkitAudioContext' in globalThis;
    if (!audioContextAvailable) return false;
    if (file) {
      if (typeof document === 'undefined') return false;
      const declaredMime = file.type.toLowerCase().split(';')[0]!;
      const mime = declaredMime.startsWith('audio/') ? declaredMime : getFormat(source!).mimeTypes[0]!;
      return document.createElement('audio').canPlayType(mime) !== '';
    }
    return true;
  }
  if (target === 'webm') {
    if (typeof MediaRecorder === 'undefined' || typeof document === 'undefined') return false;
    const video = document.createElement('video') as HTMLVideoElement & {
      captureStream?: () => MediaStream;
      mozCaptureStream?: () => MediaStream;
    };
    const captureStream = video.captureStream ?? video.mozCaptureStream;
    if (!captureStream) return false;
    try {
      const webmRecordingAvailable = ['video/webm;codecs=vp8,opus', 'video/webm;codecs=vp8', 'video/webm']
        .some((mime) => MediaRecorder.isTypeSupported(mime));
      if (!webmRecordingAvailable) return false;
      const sourceVideo = document.createElement('video');
      const declaredMime = file?.type.toLowerCase().split(';')[0] ?? '';
      const mime = declaredMime.startsWith('video/') ? declaredMime : getFormat(source!).mimeTypes[0]!;
      return !file || sourceVideo.canPlayType(mime) !== '';
    } catch {
      return false;
    }
  }
  return true;
}

export function inputFormats(category: FormatCategory): FormatDefinition[] {
  return FORMATS.filter((format) => format.input && format.category === category);
}

export function outputFormats(category: FormatCategory): FormatDefinition[] {
  return FORMATS.filter((format) => format.output && format.category === category);
}

export function acceptedInputTypes(): string[] {
  return FORMATS.filter((format) => format.input)
    .flatMap((format) => [...format.extensions.map((extension) => `.${extension}`), ...format.mimeTypes]);
}
