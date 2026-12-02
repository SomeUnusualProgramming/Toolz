import type { ComponentChildren } from 'preact';
import type { CategoryId } from '../core/types';

type PreviewFactory = () => ComponentChildren;

const previews: Record<string, PreviewFactory> = {
  'pdf-tools': () => (
    <span class="preview-pdf-merger">
      <span class="pdf-page pdf-page-back">1</span>
      <span class="pdf-page pdf-page-front">2</span>
      <i aria-hidden="true">↔</i>
    </span>
  ),
  'document-data': () => (
    <span class="preview-table">
      <span><b>CSV</b><b>JSON</b></span>
      <span><i>PDF</i><i>EPUB</i></span>
    </span>
  ),
  'image-converter': () => (
    <span class="preview-formats">
      <span class="format-chip format-jpg">JPG</span>
      <span class="format-arrow" aria-hidden="true">→</span>
      <span class="format-chip format-png">PNG</span>
    </span>
  ),
  'file-converter': () => (
    <span class="preview-file-converter">
      <span class="file-converter-source">ZIP</span>
      <i aria-hidden="true">→</i>
      <span class="file-converter-target">TAR</span>
      <b aria-hidden="true">✓</b>
    </span>
  ),
  'image-resizer': () => (
    <span class="preview-resize">
      <span class="resize-frames"><i /><b /></span>
      <span class="resize-dimensions">1200<i aria-hidden="true">→</i>800</span>
    </span>
  ),
  'image-compressor': () => (
    <span class="preview-compress">
      <span class="compress-file">PHOTO.JPG</span>
      <span class="compress-bar"><i /></span>
      <strong>−64%</strong>
    </span>
  ),
  'image-cropper': () => (
    <span class="preview-crop">
      <span class="crop-frame"><i /><b /></span>
      <strong>EDIT</strong>
    </span>
  ),
  'pdf-merger': () => (
    <span class="preview-pdf-merger">
      <span class="pdf-page pdf-page-back">1</span>
      <span class="pdf-page pdf-page-front">2</span>
      <i aria-hidden="true">+</i>
    </span>
  ),
  'pdf-splitter': () => (
    <span class="preview-pdf-splitter">
      <span class="pdf-page">3</span>
      <i aria-hidden="true">→</i>
      <b>PDF</b>
    </span>
  ),
  'json-formatter': () => (
    <span class="preview-code">
      <span>&#123;</span>
      <span>&nbsp;<b>"ok"</b>: <em>true</em></span>
      <span>&#125;</span>
    </span>
  ),
  'csv-to-json': () => (
    <span class="preview-table">
      <span><b>NAME</b><b>PRICE</b></span>
      <span><i>Tea</i><i>12</i></span>
      <span><i>Rice</i><i>8</i></span>
    </span>
  ),
  'word-counter': () => (
    <span class="preview-count">
      <strong>248</strong>
      <span>words</span>
    </span>
  ),
  base64: () => (
    <span class="preview-encoding">
      <span>TEXT</span>
      <b aria-hidden="true">↓</b>
      <code>SGVsbG8=</code>
    </span>
  ),
  'margin-calculator': () => (
    <span class="preview-margin">
      <span>Margin</span>
      <strong>32<span>%</span></strong>
      <i><b /></i>
    </span>
  ),
  'password-generator': () => (
    <span class="preview-password">
      <span>••••••••</span>
      <i><b /></i>
      <small>Strong</small>
    </span>
  ),
  'case-converter': () => (
    <span class="preview-case">
      <b>Aa</b><i aria-hidden="true">→</i><strong>AA</strong>
    </span>
  ),
  'text-line-tools': () => (
    <span class="preview-lines">
      <span><i /><i /><i /></span>
      <strong aria-hidden="true">✓</strong>
    </span>
  ),
  'slug-generator': () => (
    <span class="preview-slug">
      <span>Page title</span>
      <i aria-hidden="true">↓</i>
      <strong>page-title</strong>
    </span>
  ),
  'unit-converter': () => (
    <span class="preview-units">
      <strong>1 km</strong>
      <i aria-hidden="true">→</i>
      <b>1000 m</b>
    </span>
  ),
  'url-encoder': () => (
    <span class="preview-url">
      <span>hello world</span>
      <i aria-hidden="true">→</i>
      <code>hello%20world</code>
    </span>
  ),
};

export default function ToolPreview({ id, category, compact = false }: { id: string; category?: CategoryId; compact?: boolean }) {
  const content = previews[id]?.();

  return (
    <span class={`tool-preview ${category ? `preview-category-${category}` : ''} ${compact ? 'tool-preview-compact' : ''} preview-${id}`} aria-hidden="true">
      {content ?? <span class="preview-fallback">{id.slice(0, 3).toUpperCase()}</span>}
    </span>
  );
}
