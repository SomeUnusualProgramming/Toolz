import { useState } from 'preact/hooks';
import type { Lang } from '../../core/types';
import { WorkflowStage, WorkflowStages } from '../../components/WorkflowStages';
import { downloadText } from '../../core/download';

const T = {
  en: {
    input: 'JSON',
    output: 'Output',
    indent: 'Indent',
    format: 'Beautify',
    minify: 'Minify',
    clear: 'Clear',
    copy: 'Copy',
    copied: 'Copied',
    ok: 'Valid JSON',
    empty: 'Paste JSON to format or validate it.',
  },
  pl: {
    input: 'JSON',
    output: 'Wynik',
    indent: 'Wcięcie',
    format: 'Upiększ',
    minify: 'Minifikuj',
    clear: 'Wyczyść',
    copy: 'Kopiuj',
    copied: 'Skopiowano',
    ok: 'Poprawny JSON',
    empty: 'Wklej JSON, aby go sformatować lub sprawdzić.',
  },
  es: {
    input: 'JSON', output: 'Resultado', indent: 'Sangría', format: 'Embellecer', minify: 'Minificar',
    clear: 'Borrar', copy: 'Copiar', copied: 'Copiado', ok: 'JSON válido',
    empty: 'Pega JSON para darle formato o validarlo.',
  },
  fr: {
    input: 'JSON', output: 'Résultat', indent: 'Indentation', format: 'Embellir', minify: 'Minifier',
    clear: 'Effacer', copy: 'Copier', copied: 'Copié', ok: 'JSON valide',
    empty: 'Collez du JSON pour le formater ou le valider.',
  },
} as const;

export default function JsonFormatter({ lang, strings }: { lang: Lang; strings: Record<string, string> }) {
  const t = T[lang];
  const [text, setText] = useState('');
  const [output, setOutput] = useState('');
  const [indent, setIndent] = useState(2);
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const parse = (): unknown | undefined => {
    const raw = text.trim();
    if (!raw) {
      setError(null);
      setStatus(t.empty);
      setOutput('');
      return undefined;
    }
    try {
      const value = JSON.parse(raw);
      setError(null);
      setStatus(t.ok);
      setOutput(text);
      return value;
    } catch (e) {
      setStatus(null);
      setOutput('');
      setError(e instanceof Error ? e.message : strings.err_unknown);
      return undefined;
    }
  };

  const beautify = () => {
    const value = parse();
    if (value === undefined) return;
    setOutput(JSON.stringify(value, null, indent));
  };

  const minify = () => {
    const value = parse();
    if (value === undefined) return;
    setOutput(JSON.stringify(value));
  };

  const copy = async () => {
    if (!output) return;
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setError(strings.err_unknown);
    }
  };

  return (
    <WorkflowStages count={3}>
      <WorkflowStage step={1} title={strings.workflowInput}>
        <div class="field">
          <label for="json-input">{t.input}</label>
          <textarea
            id="json-input"
            spellcheck={false}
            value={text}
            onInput={(e) => {
              setText((e.currentTarget as HTMLTextAreaElement).value);
              setError(null);
              setStatus(null);
              setOutput('');
            }}
          />
        </div>
      </WorkflowStage>
      {text.trim() && <WorkflowStage step={2} title={strings.workflowConfiguration}>
        <div class="opts">
          <div class="field">
            <label for="json-indent">{t.indent}: {indent}</label>
            <input
              id="json-indent"
              type="range"
              min={1}
              max={8}
              step={1}
              value={indent}
              onInput={(e) => setIndent(Number((e.currentTarget as HTMLInputElement).value))}
            />
          </div>
        </div>
        <div class="actions">
          <button class="btn" type="button" onClick={beautify}>{t.format}</button>
          <button class="btn btn-quiet" type="button" onClick={minify}>{t.minify}</button>
        </div>
      </WorkflowStage>}
      {(text.length > 0 || output || error || status) && <WorkflowStage step={3} title={strings.workflowOutput}>
        <div class="field">
          <label for="json-output">{t.output}</label>
          <textarea id="json-output" spellcheck={false} readOnly value={output} />
        </div>
        {error && <p class="err" role="alert">{error}</p>}
        {status && !error && <p class="privacy-note" role="status">{status}</p>}
        <div class="actions">
          <button class="btn btn-quiet" type="button" onClick={() => { setText(''); setOutput(''); setError(null); setStatus(null); }}>{t.clear}</button>
          <button class="btn btn-quiet" type="button" onClick={copy} disabled={!output}>{copied ? t.copied : t.copy}</button>
          <button class="btn btn-quiet" type="button" onClick={() => downloadText(output, 'formatted.json', 'application/json')} disabled={!output}>{strings.download}</button>
        </div>
      </WorkflowStage>}
    </WorkflowStages>
  );
}
