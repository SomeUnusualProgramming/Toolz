import { describe, expect, it } from 'vitest';
import { applyEncodingOptions, base64ToText, bytesToBase64, textToBase64 } from './codec';

describe('Base64 codec', () => {
  it('round-trips Unicode text', () => {
    expect(base64ToText(textToBase64('Zażółć gęślą jaźń 🚀'))).toBe('Zażółć gęślą jaźń 🚀');
  });

  it('encodes binary file bytes without UTF-8 conversion', () => {
    expect(bytesToBase64(new Uint8Array([0, 255, 128]))).toBe('AP+A');
  });

  it('decodes URL-safe input without padding', () => {
    expect(base64ToText('8J-agA')).toBe('🚀');
    expect(applyEncodingOptions('/w==', true, true)).toBe('_w');
  });

  it('rejects invalid Base64 and invalid UTF-8', () => {
    expect(() => base64ToText('abcde')).toThrow();
    expect(() => base64ToText('/w==')).toThrow();
  });
});
