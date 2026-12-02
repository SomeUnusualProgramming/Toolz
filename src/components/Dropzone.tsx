import { useState } from 'preact/hooks';
import { format } from '../core/format';
import type { Lang, ToolInput } from '../core/types';

interface Props {
  input: ToolInput;
  lang: Lang;
  strings: Record<string, string>;
  disabled: boolean;
  onFiles: (files: File[]) => void;
  hint?: string;
}

export default function Dropzone({ input, lang, strings, disabled, onFiles, hint }: Props) {
  const [over, setOver] = useState(false);

  return (
    <label
      class={`converter-drop legacy-drop${over ? ' is-dragging' : ''}${disabled ? ' is-disabled' : ''}`}
      aria-disabled={disabled}
      onDragOver={(e: DragEvent) => {
        e.preventDefault();
        if (!disabled) setOver(true);
      }}
      onDragLeave={(e: DragEvent) => {
        if (!(e.currentTarget as HTMLElement).contains(e.relatedTarget as Node | null)) setOver(false);
      }}
      onDrop={(e: DragEvent) => {
        e.preventDefault();
        setOver(false);
        if (disabled) return;
        const dropped = Array.from(e.dataTransfer?.files ?? []);
        if (dropped.length) onFiles(dropped);
      }}
    >
      <input
        class="sr-only"
        type="file"
        accept={input.accept.join(',')}
        multiple={input.multiple}
        disabled={disabled}
        onChange={(e) => {
          const el = e.currentTarget as HTMLInputElement;
          const picked = Array.from(el.files ?? []);
          el.value = '';
          if (picked.length) onFiles(picked);
        }}
      />
      <span class="converter-drop-icon" aria-hidden="true">↥</span>
      <strong>{strings.dropTitle}</strong>
      <span>{strings.dropOr} <span class="converter-browse">{strings.chooseFiles}</span></span>
      <small>{hint ?? format(strings.accepts, { formats: input.label[lang], size: input.maxSizeMB })}</small>
    </label>
  );
}
