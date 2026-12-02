import { unzipSync, zipSync, type Zippable } from 'fflate';
import { ToolError } from '../../core/types';

export const MAX_ARCHIVE_ENTRIES = 1000;
export const MAX_ARCHIVE_EXPANDED_BYTES = 64 * 1024 * 1024;
const BLOCK = 512;
const decoder = new TextDecoder();
const encoder = new TextEncoder();

export interface ArchiveEntry {
  name: string;
  data: Uint8Array;
}

function invalidArchive(): never {
  throw new ToolError('decode_failed');
}

function validateName(name: string): void {
  if (!name || name.includes('\0') || name.startsWith('/') || name.startsWith('\\') || /^[a-z]:/i.test(name)
    || name.replace(/\\/g, '/').split('/').some((part) => part === '..' || ['__proto__', 'constructor', 'prototype'].includes(part))) {
    throw new ToolError('unsupported', 'Unsafe archive path');
  }
}

export function readZipEntries(data: Uint8Array): ArchiveEntry[] {
  const view = new DataView(data.buffer, data.byteOffset, data.byteLength);
  const start = Math.max(0, data.length - 65557);
  let endOffset = -1;
  for (let offset = data.length - 22; offset >= start; offset -= 1) {
    if (view.getUint32(offset, true) === 0x06054b50) {
      endOffset = offset;
      break;
    }
  }
  if (endOffset < 0 || endOffset + 22 > data.length) invalidArchive();
  const count = view.getUint16(endOffset + 10, true);
  const directorySize = view.getUint32(endOffset + 12, true);
  let offset = view.getUint32(endOffset + 16, true);
  if (count > MAX_ARCHIVE_ENTRIES || offset + directorySize > endOffset) invalidArchive();

  let totalSize = 0;
  const names: string[] = [];
  for (let index = 0; index < count; index += 1) {
    if (offset + 46 > data.length || view.getUint32(offset, true) !== 0x02014b50) invalidArchive();
    const uncompressedSize = view.getUint32(offset + 24, true);
    const nameLength = view.getUint16(offset + 28, true);
    const extraLength = view.getUint16(offset + 30, true);
    const commentLength = view.getUint16(offset + 32, true);
    const next = offset + 46 + nameLength + extraLength + commentLength;
    if (next > data.length) invalidArchive();
    const name = decoder.decode(data.subarray(offset + 46, offset + 46 + nameLength));
    validateName(name);
    names.push(name);
    totalSize += uncompressedSize;
    if (totalSize > MAX_ARCHIVE_EXPANDED_BYTES) throw new ToolError('unsupported', 'Archive expands beyond 64 MB');
    offset = next;
  }
  if (offset > endOffset + directorySize || new Set(names).size !== names.length) invalidArchive();

  let files: Record<string, Uint8Array>;
  try {
    files = unzipSync(data);
  } catch {
    invalidArchive();
  }
  return names.filter((name) => !name.endsWith('/')).map((name) => {
    const bytes = files[name];
    if (!(bytes instanceof Uint8Array)) invalidArchive();
    return { name, data: bytes };
  });
}

export function readTarEntries(data: Uint8Array): ArchiveEntry[] {
  const entries: ArchiveEntry[] = [];
  let offset = 0;
  let totalSize = 0;
  while (offset + BLOCK <= data.length) {
    const header = data.subarray(offset, offset + BLOCK);
    if (header.every((byte) => byte === 0)) break;
    const storedChecksum = parseOctal(header.subarray(148, 156));
    let checksum = 0;
    for (let index = 0; index < BLOCK; index += 1) checksum += index >= 148 && index < 156 ? 32 : header[index]!;
    if (checksum !== storedChecksum) invalidArchive();
    const rawName = readField(header.subarray(0, 100));
    const prefix = readField(header.subarray(345, 500));
    const name = prefix ? `${prefix}/${rawName}` : rawName;
    const size = parseOctal(header.subarray(124, 136));
    const type = header[156]!;
    validateName(name);
    if (offset + BLOCK + size > data.length) invalidArchive();
    if (type !== 0 && type !== 48 && type !== 53) throw new ToolError('unsupported', `Unsupported TAR entry type: ${type}`);
    if (type !== 53) {
      totalSize += size;
      if (totalSize > MAX_ARCHIVE_EXPANDED_BYTES) throw new ToolError('unsupported', 'Archive expands beyond 64 MB');
      if (entries.length >= MAX_ARCHIVE_ENTRIES) throw new ToolError('unsupported', 'Archive has too many entries');
      const bodyStart = offset + BLOCK;
      const bodyEnd = bodyStart + size;
      if (bodyEnd > data.length) invalidArchive();
      entries.push({ name, data: data.slice(bodyStart, bodyEnd) });
    }
    offset += BLOCK + Math.ceil(size / BLOCK) * BLOCK;
  }
  if (entries.length === 0) invalidArchive();
  return entries;
}

function readField(bytes: Uint8Array): string {
  const end = bytes.indexOf(0);
  return decoder.decode(bytes.subarray(0, end < 0 ? bytes.length : end));
}

function parseOctal(bytes: Uint8Array): number {
  const value = readField(bytes).trim();
  if (!value) return 0;
  if (!/^[0-7]+$/.test(value)) invalidArchive();
  return Number.parseInt(value, 8);
}

function writeField(header: Uint8Array, start: number, size: number, value: string): void {
  const bytes = encoder.encode(value);
  if (bytes.length > size) throw new ToolError('unsupported', 'TAR path is too long');
  header.set(bytes, start);
}

function writeOctal(header: Uint8Array, start: number, size: number, value: number): void {
  const encoded = value.toString(8).padStart(size - 1, '0') + '\0';
  writeField(header, start, size, encoded);
}

export function writeTarEntries(entries: ArchiveEntry[]): Uint8Array {
  if (entries.length === 0 || entries.length > MAX_ARCHIVE_ENTRIES) {
    throw new ToolError('unsupported', 'TAR must contain between 1 and 1000 files');
  }
  let totalSize = 0;
  const blocks: Uint8Array[] = [];
  for (const entry of entries) {
    validateName(entry.name);
    totalSize += entry.data.length;
    if (totalSize > MAX_ARCHIVE_EXPANDED_BYTES) throw new ToolError('unsupported', 'Archive expands beyond 64 MB');
    const header = new Uint8Array(BLOCK);
    const parts = entry.name.split('/');
    let name = entry.name;
    let prefix = '';
    if (encoder.encode(name).length > 100 && parts.length > 1) {
      name = parts.pop()!;
      prefix = parts.join('/');
    }
    writeField(header, 0, 100, name);
    writeOctal(header, 100, 8, 0o644);
    writeOctal(header, 108, 8, 0);
    writeOctal(header, 116, 8, 0);
    writeOctal(header, 124, 12, entry.data.length);
    writeOctal(header, 136, 12, 0);
    header.fill(32, 148, 156);
    header[156] = 48;
    writeField(header, 257, 6, 'ustar\0');
    writeField(header, 263, 2, '00');
    writeField(header, 345, 155, prefix);
    let checksum = 0;
    for (const byte of header) checksum += byte;
    writeField(header, 148, 8, `${checksum.toString(8).padStart(6, '0')}\0 `);
    blocks.push(header, entry.data);
    const padding = (BLOCK - (entry.data.length % BLOCK)) % BLOCK;
    if (padding) blocks.push(new Uint8Array(padding));
  }
  blocks.push(new Uint8Array(BLOCK * 2));
  const length = blocks.reduce((sum, block) => sum + block.length, 0);
  const tar = new Uint8Array(length);
  let offset = 0;
  for (const block of blocks) {
    tar.set(block, offset);
    offset += block.length;
  }
  return tar;
}

export function convertArchive(data: Uint8Array, source: 'zip' | 'tar'): Uint8Array {
  if (source === 'zip') return writeTarEntries(readZipEntries(data));
  return writeZipEntries(readTarEntries(data));
}

export function writeZipEntries(entries: ArchiveEntry[]): Uint8Array {
  if (entries.length === 0 || entries.length > MAX_ARCHIVE_ENTRIES) {
    throw new ToolError('unsupported', 'Archive must contain between 1 and 1000 files');
  }
  const files: Zippable = Object.create(null) as Zippable;
  const names = new Set<string>();
  let totalSize = 0;
  for (const entry of entries) {
    validateName(entry.name);
    if (names.has(entry.name)) throw new ToolError('unsupported', 'Archive contains duplicate file names');
    names.add(entry.name);
    totalSize += entry.data.length;
    if (totalSize > MAX_ARCHIVE_EXPANDED_BYTES) throw new ToolError('unsupported', 'Archive expands beyond 64 MB');
    files[entry.name] = entry.data;
  }
  return zipSync(files, { level: 6 });
}
