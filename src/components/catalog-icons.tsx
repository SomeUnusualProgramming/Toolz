import {
  Binary,
  Calculator,
  CaseSensitive,
  Crop,
  FileSpreadsheet,
  FileStack,
  Files,
  KeyRound,
  Link,
  Link2,
  ListOrdered,
  Ruler,
  WholeWord,
  type LucideIcon,
} from 'lucide-preact';

type CatalogToolId =
  | 'base64'
  | 'case-converter'
  | 'document-data'
  | 'file-converter'
  | 'image-cropper'
  | 'margin-calculator'
  | 'password-generator'
  | 'pdf-tools'
  | 'slug-generator'
  | 'text-line-tools'
  | 'unit-converter'
  | 'url-encoder'
  | 'word-counter';

export const CATALOG_ICONS = {
  base64: Binary,
  'case-converter': CaseSensitive,
  'document-data': FileSpreadsheet,
  'file-converter': Files,
  'image-cropper': Crop,
  'margin-calculator': Calculator,
  'password-generator': KeyRound,
  'pdf-tools': FileStack,
  'slug-generator': Link,
  'text-line-tools': ListOrdered,
  'unit-converter': Ruler,
  'url-encoder': Link2,
  'word-counter': WholeWord,
} satisfies Record<CatalogToolId, LucideIcon>;

export function catalogIconFor(toolId: string): LucideIcon {
  const icon = CATALOG_ICONS[toolId as CatalogToolId];
  if (!icon) throw new Error(`Missing sidebar icon for tool "${toolId}"`);
  return icon;
}
