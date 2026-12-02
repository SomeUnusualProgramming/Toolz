import { ToolError } from '../../core/types';

export const MAX_AUDIO_SECONDS = 300;
export const MAX_AUDIO_WAV_BYTES = 128 * 1024 * 1024;
const MAX_SOURCE_BYTES = 20 * 1024 * 1024;

export interface PcmAudio {
  sampleRate: number;
  numberOfChannels: number;
  length: number;
  getChannelData(channel: number): Float32Array;
}

export function encodeWav(audio: PcmAudio): Uint8Array {
  const { sampleRate, numberOfChannels: channels, length } = audio;
  const bytes = length * channels * 2;
  if (!Number.isInteger(sampleRate) || sampleRate < 8000 || sampleRate > 192000
    || !Number.isInteger(channels) || channels < 1 || channels > 8
    || !Number.isInteger(length) || length < 1 || bytes > MAX_AUDIO_WAV_BYTES) {
    throw new ToolError('unsupported', 'Audio exceeds the supported WAV limits');
  }

  const output = new Uint8Array(44 + bytes);
  const view = new DataView(output.buffer);
  const channelData = Array.from({ length: channels }, (_, channel) => audio.getChannelData(channel));
  const writeText = (offset: number, value: string) => {
    for (let index = 0; index < value.length; index += 1) view.setUint8(offset + index, value.charCodeAt(index));
  };
  writeText(0, 'RIFF');
  view.setUint32(4, 36 + bytes, true);
  writeText(8, 'WAVE');
  writeText(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, channels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * channels * 2, true);
  view.setUint16(32, channels * 2, true);
  view.setUint16(34, 16, true);
  writeText(36, 'data');
  view.setUint32(40, bytes, true);

  let offset = 44;
  for (let sample = 0; sample < length; sample += 1) {
    for (let channel = 0; channel < channels; channel += 1) {
      const value = Math.max(-1, Math.min(1, channelData[channel]![sample]!));
      const pcm = value < 0 ? Math.round(value * 0x8000) : Math.round(value * 0x7fff);
      view.setInt16(offset, pcm, true);
      offset += 2;
    }
  }
  return output;
}

function mediaDuration(file: File): Promise<number> {
  return new Promise((resolve, reject) => {
    const audio = document.createElement('audio');
    const url = URL.createObjectURL(file);
    let settled = false;
    let timeout = 0;
    const cleanup = () => {
      window.clearTimeout(timeout);
      audio.removeEventListener('loadedmetadata', loaded);
      audio.removeEventListener('error', failed);
      audio.removeAttribute('src');
      audio.load();
      URL.revokeObjectURL(url);
    };
    const finish = (error?: ToolError) => {
      if (settled) return;
      settled = true;
      const duration = audio.duration;
      cleanup();
      if (error) reject(error);
      else resolve(duration);
    };
    const loaded = () => finish();
    const failed = () => finish(new ToolError('decode_failed', file.name));
    audio.preload = 'metadata';
    audio.addEventListener('loadedmetadata', loaded, { once: true });
    audio.addEventListener('error', failed, { once: true });
    timeout = window.setTimeout(() => finish(new ToolError('decode_failed', file.name)), 10000);
    audio.src = url;
    audio.load();
  });
}

export async function convertAudioToWav(file: File): Promise<Blob> {
  if (typeof document === 'undefined' || typeof URL.createObjectURL !== 'function') throw new ToolError('unsupported');
  if (file.size > MAX_SOURCE_BYTES) throw new ToolError('unsupported', 'Audio file exceeds 20 MB');
  const duration = await mediaDuration(file);
  if (!Number.isFinite(duration) || duration <= 0) throw new ToolError('decode_failed', file.name);
  if (duration > MAX_AUDIO_SECONDS) throw new ToolError('unsupported', 'Audio is longer than 5 minutes');

  const AudioContextConstructor = window.AudioContext
    ?? (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioContextConstructor) throw new ToolError('unsupported');
  const context = new AudioContextConstructor();
  try {
    const decoded = await context.decodeAudioData(await file.arrayBuffer());
    const pcm = encodeWav(decoded);
    const blobBytes = new Uint8Array(pcm.length);
    blobBytes.set(pcm);
    return new Blob([blobBytes.buffer], { type: 'audio/wav' });
  } catch (error) {
    if (error instanceof ToolError) throw error;
    throw new ToolError('decode_failed', file.name);
  } finally {
    await context.close();
  }
}
