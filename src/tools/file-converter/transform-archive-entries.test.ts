import { describe, expect, it } from 'vitest';
import { strToU8 } from 'fflate';
import { ToolError } from '../../core/types';
import { transformArchiveEntries } from './transform-archive-entries';

describe('archive content conversion', () => {
  it('converts archive entries and keeps nested paths', async () => {
    const entries = await transformArchiveEntries([
      { name: 'docs/readme.txt', data: strToU8('Hello') },
    ], 'html', 'en');
    expect(entries[0]?.name).toBe('docs/readme.html');
    expect(new TextDecoder().decode(entries[0]?.data)).toContain('<pre>Hello</pre>');
  });

  it('fails explicitly when an archive entry cannot use the selected output format', async () => {
    await expect(transformArchiveEntries([
      { name: 'data.unknown', data: strToU8('no conversion') },
    ], 'webp', 'en')).rejects.toThrow(ToolError);
  });
});
