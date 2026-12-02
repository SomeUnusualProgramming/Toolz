import { describe, expect, it } from 'vitest';
import { canConvert, detectFormat, FORMAT_CATEGORIES, inputFormats, outputFormats, supportedOutputs } from './formats';

describe('file format recognition', () => {
  it('detects supported extensions without case sensitivity', () => {
    expect(detectFormat({ name: 'Report.CSV', type: '' })).toBe('csv');
    expect(detectFormat({ name: 'scan.JPEG', type: 'application/octet-stream' })).toBe('jpg');
  });

  it('falls back to a supported MIME type and rejects unknown formats', () => {
    expect(detectFormat({ name: 'download', type: 'image/webp' })).toBe('webp');
    expect(detectFormat({ name: 'backup.unknown', type: 'application/x-unknown' })).toBeNull();
  });
});

describe('supported conversion pairs', () => {
  it('has real input and output choices in every requested format category', () => {
    expect(FORMAT_CATEGORIES.every((category) => inputFormats(category).length > 0)).toBe(true);
    expect(FORMAT_CATEGORIES.every((category) => outputFormats(category).length > 0)).toBe(true);
  });

  it('only enables implemented targets for the chosen input', () => {
    expect(supportedOutputs('csv')).toEqual(['json', 'tsv']);
    expect(canConvert('csv', 'json')).toBe(true);
    expect(canConvert('csv', 'pdf')).toBe(false);
    expect(canConvert('png', 'png')).toBe(false);
    expect(canConvert(null, 'json')).toBe(false);
    expect(canConvert('zip', 'tar')).toBe(true);
    expect(canConvert('mp3', 'wav')).toBe(true);
    expect(canConvert('dxf', 'svg')).toBe(true);
    expect(canConvert('epub', 'txt')).toBe(true);
    expect(canConvert('txt', 'epub')).toBe(true);
    expect(canConvert('mp4', 'webm')).toBe(true);
  });
});
