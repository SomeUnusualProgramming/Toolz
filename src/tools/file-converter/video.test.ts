import { afterEach, describe, expect, it, vi } from 'vitest';
import { chooseWebmMime, convertVideoToWebm } from './video';

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe('WebM recorder capability selection', () => {
  it('selects the most capable browser-supported WebM profile', () => {
    expect(chooseWebmMime((mime) => mime.includes('vp8,opus'))).toBe('video/webm;codecs=vp8,opus');
    expect(chooseWebmMime((mime) => mime === 'video/webm')).toBe('video/webm');
    expect(chooseWebmMime(() => false)).toBeNull();
  });

  it('records a browser-playable local video stream to a downloadable WebM blob', async () => {
    const track = { stop: vi.fn() };
    const stream = {
      getVideoTracks: () => [track],
      getTracks: () => [track],
    };
    class FakeVideo extends EventTarget {
      duration = 0.25;
      currentTime = 0;
      preload = '';
      playsInline = false;
      src = '';
      captureStream() { return stream as unknown as MediaStream; }
      load() {
        if (this.src) queueMicrotask(() => this.dispatchEvent(new Event('loadedmetadata')));
      }
      pause() {}
      removeAttribute(name: string) { if (name === 'src') this.src = ''; }
      play() {
        queueMicrotask(() => this.dispatchEvent(new Event('ended')));
        return Promise.resolve();
      }
    }
    class FakeRecorder {
      static isTypeSupported(mime: string) { return mime.includes('vp8,opus'); }
      state = 'inactive';
      mimeType: string;
      ondataavailable: ((event: BlobEvent) => void) | null = null;
      onerror: ((event: Event) => void) | null = null;
      onstop: ((event: Event) => void) | null = null;
      constructor(_stream: MediaStream, options: MediaRecorderOptions) { this.mimeType = options.mimeType!; }
      start() { this.state = 'recording'; }
      stop() {
        this.state = 'inactive';
        this.ondataavailable?.({ data: new Blob(['webm bytes']) } as BlobEvent);
        this.onstop?.(new Event('stop'));
      }
    }
    const video = new FakeVideo();
    vi.stubGlobal('document', { createElement: () => video });
    vi.stubGlobal('window', { setTimeout, clearTimeout });
    vi.stubGlobal('MediaRecorder', FakeRecorder);
    vi.spyOn(URL, 'createObjectURL').mockReturnValue('blob:local-video');
    vi.spyOn(URL, 'revokeObjectURL').mockImplementation(() => {});

    const output = await convertVideoToWebm(new File(['video'], 'clip.mp4', { type: 'video/mp4' }));
    expect(output.type).toBe('video/webm');
    expect(await output.text()).toBe('webm bytes');
    expect(track.stop).toHaveBeenCalledOnce();
  });
});
