import { useMemo, useState } from 'preact/hooks';
import type { Lang } from '../../core/types';
import { processLines, type LineOptions } from './lines';
import { WorkflowStage, WorkflowStages } from '../../components/WorkflowStages';
import { downloadText } from '../../core/download';

const T = {
  en: {
    input: 'Input text',
    output: 'Processed text',
    trim: 'Trim whitespace on each line',
    removeEmpty: 'Remove empty lines',
    unique: 'Remove duplicate lines',
    sort: 'Sort lines A–Z',
    reverse: 'Reverse line order',
    copy: 'Copy',
    copied: 'Copied',
    clear: 'Clear',
    placeholder: 'Paste or type text…',
    copyError: 'Could not copy. Check clipboard permissions.',
  },
  pl: {
    input: 'Tekst wejściowy',
    output: 'Przetworzony tekst',
    trim: 'Usuń spacje z początku i końca linii',
    removeEmpty: 'Usuń puste linie',
    unique: 'Usuń powtarzające się linie',
    sort: 'Sortuj linie A–Z',
    reverse: 'Odwróć kolejność linii',
    copy: 'Kopiuj',
    copied: 'Skopiowano',
    clear: 'Wyczyść',
    placeholder: 'Wklej lub wpisz tekst…',
    copyError: 'Nie udało się skopiować. Sprawdź uprawnienia schowka.',
  },
  es: {
    input: 'Texto de entrada', output: 'Texto procesado', trim: 'Quitar espacios al principio y al final de cada línea',
    removeEmpty: 'Eliminar líneas vacías', unique: 'Eliminar líneas duplicadas', sort: 'Ordenar líneas A–Z',
    reverse: 'Invertir el orden de las líneas', copy: 'Copiar', copied: 'Copiado', clear: 'Borrar',
    placeholder: 'Pega o escribe texto…', copyError: 'No se pudo copiar. Comprueba los permisos del portapapeles.',
  },
  fr: {
    input: 'Texte source', output: 'Texte traité', trim: 'Supprimer les espaces au début et à la fin de chaque ligne',
    removeEmpty: 'Supprimer les lignes vides', unique: 'Supprimer les lignes en double', sort: 'Trier les lignes A–Z',
    reverse: 'Inverser l’ordre des lignes', copy: 'Copier', copied: 'Copié', clear: 'Effacer',
    placeholder: 'Collez ou saisissez du texte…', copyError: 'Impossible de copier. Vérifiez les autorisations du presse-papiers.',
  },
} as const;

const DEFAULT_OPTIONS: LineOptions = { trim: false, removeEmpty: false, unique: false, sort: false, reverse: false };

export default function TextLineTools({ lang, strings }: { lang: Lang; strings: Record<string, string> }) {
  const t = T[lang];
  const [text, setText] = useState('');
  const [options, setOptions] = useState<LineOptions>(DEFAULT_OPTIONS);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');
  const output = useMemo(() => processLines(text, options, strings.locale), [text, options, strings.locale]);

  const toggle = (key: keyof LineOptions) => setOptions((current) => ({ ...current, [key]: !current[key] }));

  const copy = async () => {
    if (!output) return;
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      setError('');
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setError(t.copyError);
    }
  };

  const optionsList: [keyof LineOptions, string][] = [
    ['trim', t.trim],
    ['removeEmpty', t.removeEmpty],
    ['unique', t.unique],
    ['sort', t.sort],
    ['reverse', t.reverse],
  ];

  return (
    <WorkflowStages count={3}>
      <WorkflowStage step={1} title={strings.workflowInput}>
        <div class="field">
          <label class="sr-only" for="lines-input">{t.input}</label>
          <textarea id="lines-input" value={text} placeholder={t.placeholder} onInput={(e) => setText((e.currentTarget as HTMLTextAreaElement).value)} />
        </div>
      </WorkflowStage>
      <WorkflowStage step={2} title={strings.workflowConfiguration}>
        <fieldset class="line-options">
          <legend class="sr-only">{strings.workflowConfiguration}</legend>
          {optionsList.map(([key, label]) => (
            <label key={key}>
              <input type="checkbox" checked={options[key]} onChange={() => toggle(key)} />
              {label}
            </label>
          ))}
        </fieldset>
      </WorkflowStage>
      {(text.length > 0 || error) && <WorkflowStage step={3} title={strings.workflowOutput}>
        <div class="field">
          <label for="lines-output">{t.output}</label>
          <textarea id="lines-output" readOnly value={output} />
        </div>
        {error && <p class="err" role="alert">{error}</p>}
        <div class="actions">
          <button class="btn btn-quiet" type="button" onClick={() => setText('')}>{t.clear}</button>
          <button class="btn" type="button" disabled={!output} onClick={copy}>{copied ? t.copied : t.copy}</button>
          <button class="btn btn-quiet" type="button" disabled={!output} onClick={() => downloadText(output, 'processed-lines.txt')}>{strings.download}</button>
        </div>
      </WorkflowStage>}
    </WorkflowStages>
  );
}
