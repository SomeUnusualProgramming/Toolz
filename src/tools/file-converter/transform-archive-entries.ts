import { ToolError, type Lang } from '../../core/types';
import type { ArchiveEntry } from './archives';
import { canConvert, detectFormat, type FormatId } from './formats';
import { convertFile } from './convert';

export async function transformArchiveEntries(
  entries: ArchiveEntry[],
  target: FormatId,
  lang: Lang,
): Promise<ArchiveEntry[]> {
  const converted: ArchiveEntry[] = [];
  for (const entry of entries) {
    const bytes = new Uint8Array(entry.data.length);
    bytes.set(entry.data);
    const file = new File([bytes.buffer], entry.name);
    const source = detectFormat(file);
    if (!source || !canConvert(source, target)) {
      throw new ToolError('unsupported', `Cannot convert ${entry.name} to ${target}`);
    }
    const result = await convertFile(file, source, target, undefined, lang);
    converted.push({
      name: result.name,
      data: new Uint8Array(await result.blob.arrayBuffer()),
    });
  }
  return converted;
}
