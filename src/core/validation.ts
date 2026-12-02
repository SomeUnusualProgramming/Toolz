import type { ToolInput } from './types';

export interface FileLike {
  name: string;
  size: number;
  type: string;
}

export interface FileIssue {
  file: string;
  reason: 'type' | 'size' | 'empty' | 'count';
}

/** `accept` entries: "image/png", "image/*" or ".heic" (extensions cover browsers that report no MIME type). */
export function matchesAccept(file: FileLike, accept: string[]): boolean {
  const name = file.name.toLowerCase();
  const type = file.type.toLowerCase();
  return accept.some((entry) => {
    const a = entry.toLowerCase();
    if (a === '*/*') return true;
    if (a.startsWith('.')) return name.endsWith(a);
    if (a.endsWith('/*')) return type.startsWith(a.slice(0, -1));
    return type === a;
  });
}

export function validateFiles<T extends FileLike>(
  files: T[],
  input: Pick<ToolInput, 'accept' | 'multiple' | 'maxSizeMB'>,
): { ok: T[]; issues: FileIssue[] } {
  const ok: T[] = [];
  const issues: FileIssue[] = [];
  const maxBytes = input.maxSizeMB * 1024 * 1024;
  for (const file of files) {
    if (file.size === 0) issues.push({ file: file.name, reason: 'empty' });
    else if (!matchesAccept(file, input.accept)) issues.push({ file: file.name, reason: 'type' });
    else if (file.size > maxBytes) issues.push({ file: file.name, reason: 'size' });
    else if (!input.multiple && ok.length >= 1) issues.push({ file: file.name, reason: 'count' });
    else ok.push(file);
  }
  return { ok, issues };
}
