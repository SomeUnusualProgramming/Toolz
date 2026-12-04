import type { ComponentType } from 'preact';

export type Lang = 'en' | 'pl' | 'es' | 'fr';
export const LANGS: Lang[] = ['en', 'pl', 'es', 'fr'];
export const DEFAULT_LANG: Lang = 'en';
export type Localized<T> = Record<Lang, T>;

export type CategoryId =
  | 'pdf' | 'image' | 'video' | 'audio' | 'document' | 'developer' | 'business' | 'text';

export type OptionValue = string | number;
export type OptionValues = Record<string, OptionValue>;

/** One option shown above the "run" button. The form is generated from these descriptors. */
export interface OptionField {
  key: string;
  label: Localized<string>;
  type: 'select' | 'range';
  choices?: { value: string; label: Localized<string> }[];
  min?: number;
  max?: number;
  step?: number;
  default: OptionValue;
}

export interface RunContext {
  lang: Lang;
  signal: AbortSignal;
  progress(done: number, total: number): void;
}

export interface OutputFile {
  name: string;
  blob: Blob;
}

export interface ToolResult {
  files: OutputFile[];
}

/** The pure core of a tool. It must either return real files or throw a ToolError. */
export type RunFn = (files: File[], options: OptionValues, ctx: RunContext) => Promise<ToolResult>;

export type ToolErrorCode = 'unsupported' | 'decode_failed' | 'encode_failed' | 'aborted';

export class ToolError extends Error {
  code: ToolErrorCode;
  detail?: string;
  constructor(code: ToolErrorCode, detail?: string) {
    super(code);
    this.code = code;
    this.detail = detail;
  }
}

export interface ToolMeta {
  name: string;
  summary: string;
  /** Label of the run button, e.g. "Convert". */
  action: string;
}

export interface ToolInput {
  accept: string[];
  multiple: boolean;
  maxSizeMB: number;
  /** Human-readable list of formats, shown in the dropzone. */
  label: Localized<string>;
}

/**
 * Everything a tool declares. Kept small on purpose: this file is loaded in the browser,
 * so long SEO texts live in content.ts and are only used at build time.
 */
export interface ToolDefinition {
  id: string; // must equal the folder name
  category: CategoryId;
  added: string; // ISO date
  /** 'server' tools upload files; everything else stays on the user's device. */
  engine: 'main' | 'worker' | 'server';
  slug: Localized<string>;
  meta: Localized<ToolMeta>;
  keywords: Localized<string[]>;
  related: string[];
  /** Set false when a tool is available through a combined tool instead. */
  listed?: boolean;
  /** File tools: describe the input and provide `load`. */
  input?: ToolInput;
  options?: OptionField[];
  load?: () => Promise<{ run: RunFn }>;
  /** Tools with their own interface (calculators): provide `ui` instead of `input`/`load`. */
  ui?: () => Promise<{ default: ComponentType<{ lang: Lang; strings: Record<string, string> }> }>;
}

export interface ToolContent {
  title: string; // <title>
  description: string; // meta description
  h1: string;
  intro: string;
  steps: string[];
  faq: { q: string; a: string }[];
}

export const defineTool = (tool: ToolDefinition): ToolDefinition => tool;
