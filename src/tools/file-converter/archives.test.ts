import { describe, expect, it } from 'vitest';
import { strToU8, unzipSync, zipSync } from 'fflate';
import { ToolError } from '../../core/types';
import { convertArchive, readTarEntries, readZipEntries, writeZipEntries } from './archives';

describe('local archive conversion', () => {
  it('converts ZIP entries to TAR and back without changing file contents', () => {
    const source = zipSync({
      'docs/readme.txt': strToU8('local archive'),
      'notes.csv': strToU8('name,count\ntea,2'),
    });
    const tar = convertArchive(source, 'zip');
    expect(readTarEntries(tar).map((entry) => entry.name)).toEqual(['docs/readme.txt', 'notes.csv']);

    const zip = convertArchive(tar, 'tar');
    const restored = unzipSync(zip);
    expect(new TextDecoder().decode(restored['docs/readme.txt'])).toBe('local archive');
    expect(new TextDecoder().decode(restored['notes.csv'])).toBe('name,count\ntea,2');
  });

  it('rejects unsafe ZIP paths and malformed TAR data', () => {
    const traversal = zipSync({ '../outside.txt': strToU8('no') });
    expect(() => readZipEntries(traversal)).toThrowError(ToolError);
    expect(() => readTarEntries(new Uint8Array(512))).toThrowError(ToolError);
  });

  it('creates a ZIP archive from files', () => {
    const zip = writeZipEntries([{ name: 'hello.txt', data: strToU8('hello') }]);
    expect(new TextDecoder().decode(readZipEntries(zip)[0]?.data)).toBe('hello');
  });
});
