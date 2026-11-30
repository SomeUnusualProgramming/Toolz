import { useState } from 'preact/hooks';
import { format } from '../core/format';
import type { Lang, ToolInput } from '../core/types';

interface Props {
  input: ToolInput;
  lang: Lang;
  strings: Record<string, string>;
  disabled: boolean;
  onFiles: (files: File[]) => void;
}

export default function Dropzone({ input, lang, strings, disabled, onFiles }: Props) {
  const [over, setOver] = useState(false);

  return (
    <label
      class={`drop${over ? ' is-over' : ''}`}
      onDragOver={(e: DragEvent) => {
        e.preventDefault();
        if (!disabled) setOver(true);
      }}
      onDragLeave={() => setOver(false)}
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
      <span class="drop-title">{strings.dropTitle}</span>
      <span>{strings.dropOr} <u>{strings.chooseFiles}</u></span>
      <span class="drop-hint">{format(strings.accepts, { formats: input.label[lang], size: input.maxSizeMB })}</span>
    </label>
  );
}
