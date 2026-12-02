import { afterEach, describe, expect, it, vi } from 'vitest';
import { ToolError } from '../../core/types';
import { convertAudioToWav, encodeWav } from './audio';

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe('WAV encoding', () => {
  it('writes little-endian 16-bit PCM samples and the matching WAV header', () => {
    const samples = new Float32Array([-1, 0, 1]);
    const wav = encodeWav({
      sampleRate: 44100,
      numberOfChannels: 1,
      length: samples.length,
      getChannelData: () => samples,
    });
    const view = new DataView(wav.buffer);
    expect(new TextDecoder().decode(wav.subarray(0, 4))).toBe('RIFF');
    expect(new TextDecoder().decode(wav.subarray(8, 12))).toBe('WAVE');
    expect(view.getUint32(24, true)).toBe(44100);
    expect(view.getUint16(22, true)).toBe(1);
    expect(view.getInt16(44, true)).toBe(-32768);
    expect(view.getInt16(46, true)).toBe(0);
    expect(view.getInt16(48, true)).toBe(32767);
  });

  it('rejects audio exceeding safe PCM limits', () => {
    expect(() => encodeWav({
      sampleRate: 44100,
      numberOfChannels: 8,
      length: 10_000_000,
      getChannelData: () => new Float32Array(0),
    })).toThrowError(ToolError);
  });

  it('decodes browser audio and returns a WAV blob', async () => {
    class FakeAudio extends EventTarget {
      duration = 1;
      preload = '';
      src = '';
      removeAttribute(name: string) { if (name === 'src') this.src = ''; }
      load() {
        if (this.src) queueMicrotask(() => this.dispatchEvent(new Event('loadedmetadata')));
      }
    }
    class FakeAudioContext {
      async decodeAudioData() {
        const samples = new Float32Array([0, 0.5]);
        return {
          sampleRate: 8000,
          numberOfChannels: 1,
          length: samples.length,
          getChannelData: () => samples,
        } as unknown as AudioBuffer;
      }
      async close() {}
    }
    const audio = new FakeAudio();
    vi.stubGlobal('document', { createElement: () => audio });
    vi.stubGlobal('window', { AudioContext: FakeAudioContext, setTimeout, clearTimeout });
    vi.spyOn(URL, 'createObjectURL').mockReturnValue('blob:local-audio');
    vi.spyOn(URL, 'revokeObjectURL').mockImplementation(() => {});

    const result = await convertAudioToWav(new File(['audio'], 'voice.mp3', { type: 'audio/mpeg' }));
    expect(result.type).toBe('audio/wav');
    expect(new TextDecoder().decode(new Uint8Array(await result.arrayBuffer()).subarray(0, 4))).toBe('RIFF');
  });
});
