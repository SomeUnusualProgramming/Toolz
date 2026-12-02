import { ToolError } from '../../core/types';

export const MAX_VIDEO_SECONDS = 180;
const MAX_SOURCE_BYTES = 100 * 1024 * 1024;
const MAX_RESULT_BYTES = 256 * 1024 * 1024;
const WEBM_MIME_TYPES = ['video/webm;codecs=vp8,opus', 'video/webm;codecs=vp8', 'video/webm'];

export function chooseWebmMime(isSupported: (mime: string) => boolean): string | null {
  return WEBM_MIME_TYPES.find(isSupported) ?? null;
}

export async function convertVideoToWebm(file: File, signal?: AbortSignal): Promise<Blob> {
  if (typeof document === 'undefined' || typeof MediaRecorder === 'undefined') throw new ToolError('unsupported');
  if (!file.size || file.size > MAX_SOURCE_BYTES) throw new ToolError('unsupported', 'Video file must be 1–100 MB');
  let mimeType: string | null;
  try {
    mimeType = chooseWebmMime((mime) => MediaRecorder.isTypeSupported(mime));
  } catch {
    mimeType = null;
  }
  if (!mimeType) throw new ToolError('unsupported', 'WebM recording is unavailable in this browser');

  const video = document.createElement('video');
  const videoWithCapture = video as HTMLVideoElement & {
    captureStream?: () => MediaStream;
    mozCaptureStream?: () => MediaStream;
  };
  const capture = videoWithCapture.captureStream ?? videoWithCapture.mozCaptureStream;
  if (!capture) throw new ToolError('unsupported', 'Video capture is unavailable in this browser');
  const url = URL.createObjectURL(file);
  video.preload = 'metadata';
  video.playsInline = true;

  try {
    await new Promise<void>((resolve, reject) => {
      const timeout = window.setTimeout(() => reject(new ToolError('decode_failed', file.name)), 15000);
      const finish = (error?: ToolError) => {
        window.clearTimeout(timeout);
        video.removeEventListener('loadedmetadata', loaded);
        video.removeEventListener('error', failed);
        if (error) reject(error);
        else resolve();
      };
      const loaded = () => finish();
      const failed = () => finish(new ToolError('decode_failed', file.name));
      video.addEventListener('loadedmetadata', loaded, { once: true });
      video.addEventListener('error', failed, { once: true });
      try {
        video.src = url;
        video.load();
      } catch {
        finish(new ToolError('decode_failed', file.name));
      }
    });

    if (!Number.isFinite(video.duration) || video.duration <= 0) throw new ToolError('decode_failed', file.name);
    if (video.duration > MAX_VIDEO_SECONDS) throw new ToolError('unsupported', 'Video is longer than 3 minutes');
    if (signal?.aborted) throw new ToolError('aborted');
    const stream = capture.call(video);
    if (!stream.getVideoTracks().length) throw new ToolError('decode_failed', file.name);

    return await new Promise<Blob>((resolve, reject) => {
      let recorder: MediaRecorder;
      try {
        recorder = new MediaRecorder(stream, { mimeType, videoBitsPerSecond: 2_500_000, audioBitsPerSecond: 128_000 });
      } catch {
        stream.getTracks().forEach((track) => track.stop());
        reject(new ToolError('unsupported', 'This browser cannot create a WebM recorder'));
        return;
      }
      const chunks: Blob[] = [];
      let totalBytes = 0;
      let settled = false;
      const timeout = window.setTimeout(() => fail(new ToolError('encode_failed', 'Video recording timed out')), (video.duration + 30) * 1000);
      const cleanup = () => {
        window.clearTimeout(timeout);
        video.removeEventListener('ended', ended);
        video.removeEventListener('error', failed);
        signal?.removeEventListener('abort', aborted);
        recorder.ondataavailable = null;
        recorder.onerror = null;
        recorder.onstop = null;
        if (recorder.state !== 'inactive') {
          try { recorder.stop(); } catch { /* Recorder may have stopped as the stream ended. */ }
        }
        video.pause();
        stream.getTracks().forEach((track) => track.stop());
      };
      const settle = (error?: ToolError, result?: Blob) => {
        if (settled) return;
        settled = true;
        cleanup();
        if (error) reject(error);
        else if (result) resolve(result);
        else reject(new ToolError('encode_failed'));
      };
      const fail = (error: ToolError) => settle(error);
      const ended = () => {
        if (recorder.state !== 'inactive') recorder.stop();
      };
      const failed = () => fail(new ToolError('decode_failed', file.name));
      const aborted = () => fail(new ToolError('aborted'));

      recorder.ondataavailable = (event: BlobEvent) => {
        if (!event.data.size) return;
        totalBytes += event.data.size;
        if (totalBytes > MAX_RESULT_BYTES) {
          fail(new ToolError('unsupported', 'WebM output exceeds 256 MB'));
          return;
        }
        chunks.push(event.data);
      };
      recorder.onerror = () => fail(new ToolError('encode_failed'));
      recorder.onstop = () => {
        if (chunks.length === 0) {
          fail(new ToolError('encode_failed'));
          return;
        }
        settle(undefined, new Blob(chunks, { type: 'video/webm' }));
      };
      video.addEventListener('ended', ended, { once: true });
      video.addEventListener('error', failed, { once: true });
      signal?.addEventListener('abort', aborted, { once: true });
      try {
        recorder.start(500);
        void video.play().catch(() => fail(new ToolError('unsupported', 'Browser blocked local video playback')));
      } catch {
        fail(new ToolError('encode_failed'));
      }
    });
  } finally {
    video.pause();
    video.removeAttribute('src');
    video.load();
    URL.revokeObjectURL(url);
  }
}
