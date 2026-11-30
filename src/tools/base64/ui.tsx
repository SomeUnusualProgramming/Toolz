import { useState } from 'preact/hooks';
import type { Lang } from '../../core/types';
import { applyEncodingOptions, base64ToText, bytesToBase64, textToBase64 } from './codec';
import { WorkflowStage, WorkflowStages } from '../../components/WorkflowStages';
import { downloadText } from '../../core/download';

const T = {
  en: {
    input: 'Input',
    output: 'Output',
    encode: 'Encode to Base64',
    decode: 'Decode from Base64',
    copy: 'Copy output',
    copied: 'Copied',
    clear: 'Clear',
    file: 'Encode a file',
    urlSafe: 'URL-safe alphabet (- and _)',
    noPadding: 'Omit trailing padding (=)',
    bad: 'Could not decode. Check that the input is valid Base64 text.',
    fileError: 'Could not read the selected file.',
  },
  pl: {
    input: 'Wejście',
    output: 'Wyjście',
    encode: 'Koduj do Base64',
    decode: 'Dekoduj z Base64',
    copy: 'Kopiuj wynik',
    copied: 'Skopiowano',
    clear: 'Wyczyść',
    file: 'Zakoduj plik',
    urlSafe: 'Wariant bezpieczny dla URL (- i _)',
    noPadding: 'Pomiń końcowe znaki paddingu (=)',
    bad: 'Nie udało się zdekodować. Sprawdź, czy wejście jest poprawnym tekstem Base64.',
    fileError: 'Nie udało się odczytać wybranego pliku.',
  },
} as const;

export default function Base64Tool({ lang, strings }: { lang: Lang; strings: Record<string, string> }) {
  const t = T[lang];
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [urlSafe, setUrlSafe] = useState(false);
  const [noPadding, setNoPadding] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const encode = () => {
    setError(null);
    setOutput(applyEncodingOptions(textToBase64(input), urlSafe, noPadding));
  };

  const encodeFile = async (file?: File) => {
    if (!file) return;
    try {
      const bytes = new Uint8Array(await file.arrayBuffer());
      setInput('');
      setOutput(applyEncodingOptions(bytesToBase64(bytes), urlSafe, noPadding));
      setError(null);
      setCopied(false);
    } catch {
      setError(t.fileError);
    }
  };

  const decode = () => {
    try {
      setOutput(base64ToText(input));
      setError(null);
      setCopied(false);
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
          <label for="b64-in">{t.input}</label>
          <textarea id="b64-in" spellcheck={false} value={input} onInput={(e) => setInput((e.currentTarget as HTMLTextAreaElement).value)} />
        </div>
        <div class="field" style={{ marginTop: '0.75rem' }}>
          <label for="b64-file">{t.file}</label>
          <input id="b64-file" type="file" onChange={(e) => void encodeFile((e.currentTarget as HTMLInputElement).files?.[0])} />
        </div>
      </WorkflowStage>
      <WorkflowStage step={2} title={strings.workflowConfiguration}>
        <fieldset class="password-options base64-options">
          <label><input type="checkbox" checked={urlSafe} onChange={(e) => setUrlSafe((e.currentTarget as HTMLInputElement).checked)} /> {t.urlSafe}</label>
          <label><input type="checkbox" checked={noPadding} onChange={(e) => setNoPadding((e.currentTarget as HTMLInputElement).checked)} /> {t.noPadding}</label>
        </fieldset>
        <div class="actions">
          <button class="btn" type="button" onClick={encode}>{t.encode}</button>
          <button class="btn btn-quiet" type="button" onClick={decode}>{t.decode}</button>
          <button class="btn btn-quiet" type="button" onClick={() => { setInput(''); setOutput(''); setError(null); }}>{t.clear}</button>
        </div>
      </WorkflowStage>
      <WorkflowStage step={3} title={strings.workflowOutput}>
        <div class="field">
          <label for="b64-out">{t.output}</label>
          <textarea id="b64-out" spellcheck={false} readOnly value={output} placeholder={strings.workflowOutputEmpty} />
        </div>
        {error && <p class="err" role="alert">{error}</p>}
        <div class="actions">
          <button class="btn btn-mark" type="button" disabled={!output} onClick={copy}>{copied ? t.copied : t.copy}</button>
          <button class="btn btn-quiet" type="button" disabled={!output} onClick={() => downloadText(output, 'base64-output.txt')}>{strings.download}</button>
        </div>
      </WorkflowStage>
    </WorkflowStages>
  );
}
