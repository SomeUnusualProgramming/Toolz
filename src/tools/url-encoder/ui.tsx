import { useState } from 'preact/hooks';
import type { Lang } from '../../core/types';
import { WorkflowStage, WorkflowStages } from '../../components/WorkflowStages';
import { downloadText } from '../../core/download';

const T = {
  en: {
    input: 'Input',
    output: 'Output',
    encode: 'Encode',
    decode: 'Decode',
    copy: 'Copy',
    copied: 'Copied',
    clear: 'Clear',
    placeholder: 'Paste or type text…',
    bad: 'Could not decode this string.',
  },
  pl: {
    input: 'Wejście',
    output: 'Wyjście',
    encode: 'Koduj',
    decode: 'Dekoduj',
    copy: 'Kopiuj',
    copied: 'Skopiowano',
    clear: 'Wyczyść',
    placeholder: 'Wklej lub wpisz tekst…',
    bad: 'Nie udało się zdekodować tego ciągu.',
  },
  es: {
    input: 'Entrada', output: 'Salida', encode: 'Codificar', decode: 'Decodificar',
    copy: 'Copiar', copied: 'Copiado', clear: 'Borrar', placeholder: 'Pega o escribe texto…',
    bad: 'No se pudo decodificar esta cadena.',
  },
  fr: {
    input: 'Entrée', output: 'Résultat', encode: 'Encoder', decode: 'Décoder',
    copy: 'Copier', copied: 'Copié', clear: 'Effacer', placeholder: 'Collez ou saisissez du texte…',
    bad: 'Impossible de décoder cette chaîne.',
  },
} as const;

export default function UrlEncoder({ lang, strings }: { lang: Lang; strings: Record<string, string> }) {
  const t = T[lang];
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const encode = () => {
    setError(null);
    setOutput(encodeURIComponent(input));
  };

  const decode = () => {
    try {
      setOutput(decodeURIComponent(input.replace(/\+/g, ' ')));
      setError(null);
    } catch {
      setError(t.bad);
      setOutput('');
    }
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
          <label class="sr-only" for="url-in">{t.input}</label>
          <textarea id="url-in" spellcheck={false} value={input} placeholder={t.placeholder} onInput={(e) => setInput((e.currentTarget as HTMLTextAreaElement).value)} />
        </div>
      </WorkflowStage>
      {input.length > 0 && <WorkflowStage step={2} title={strings.workflowConfiguration}>
        <div class="actions">
          <button class="btn" type="button" onClick={encode}>{t.encode}</button>
          <button class="btn btn-quiet" type="button" onClick={decode}>{t.decode}</button>
        </div>
      </WorkflowStage>}
      {(input.length > 0 || output || error) && <WorkflowStage step={3} title={strings.workflowOutput}>
        <div class="field">
          <label for="url-out">{t.output}</label>
          <textarea id="url-out" spellcheck={false} readOnly value={output} />
        </div>
        {error && <p class="err" role="alert">{error}</p>}
        <div class="actions">
          <button class="btn btn-quiet" type="button" onClick={() => { setInput(''); setOutput(''); setError(null); }}>{t.clear}</button>
          <button class="btn btn-mark" type="button" disabled={!output} onClick={copy}>{copied ? t.copied : t.copy}</button>
          <button class="btn btn-quiet" type="button" disabled={!output} onClick={() => downloadText(output, 'url-output.txt')}>{strings.download}</button>
        </div>
      </WorkflowStage>}
    </WorkflowStages>
  );
}
