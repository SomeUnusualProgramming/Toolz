import { useState } from 'preact/hooks';
import type { Lang } from '../../core/types';
import { T } from '../../i18n/tools/base64';
import { format } from '../../core/format';
import { applyEncodingOptions, base64ToText, bytesToBase64, textToBase64 } from './codec';
import { WorkflowStage, WorkflowStages } from '../../components/WorkflowStages';
import { downloadText } from '../../core/download';

const MAX_FILE_MB = 25;

export default function Base64Tool({ lang, strings }: { lang: Lang; strings: Record<string, string> }) {
  const t = T[lang];
  const [input, setInput] = useState('');
  const [rawFileBase64, setRawFileBase64] = useState<string | null>(null);
  const [output, setOutput] = useState('');
  const [urlSafe, setUrlSafe] = useState(false);
  const [noPadding, setNoPadding] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const encode = () => {
    setError(null);
    setCopied(false);
    const raw = rawFileBase64 ?? textToBase64(input);
    setOutput(applyEncodingOptions(raw, urlSafe, noPadding));
  };

  const encodeFile = async (file?: File) => {
    if (!file) return;
    if (file.size > MAX_FILE_MB * 1024 * 1024) {
      setError(format(strings.err_size, { file: file.name, size: MAX_FILE_MB }));
      return;
    }
    try {
      const bytes = new Uint8Array(await file.arrayBuffer());
      const raw = bytesToBase64(bytes);
      setInput('');
      setRawFileBase64(raw);
      setOutput(applyEncodingOptions(raw, urlSafe, noPadding));
      setError(null);
      setCopied(false);
    } catch {
      setError(t.fileError);
    }
  };

  const toggleUrlSafe = (checked: boolean) => {
    setUrlSafe(checked);
    if (rawFileBase64) setOutput(applyEncodingOptions(rawFileBase64, checked, noPadding));
  };

  const toggleNoPadding = (checked: boolean) => {
    setNoPadding(checked);
    if (rawFileBase64) setOutput(applyEncodingOptions(rawFileBase64, urlSafe, checked));
  };

  const decode = () => {
    try {
      setRawFileBase64(null);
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
          <label class="sr-only" for="b64-in">{t.input}</label>
          <textarea
            id="b64-in"
            spellcheck={false}
            value={input}
            placeholder={t.placeholder}
            onInput={(e) => {
              setInput((e.currentTarget as HTMLTextAreaElement).value);
              setRawFileBase64(null);
            }}
          />
        </div>
        <div class="field" style={{ marginTop: '0.75rem' }}>
          <label for="b64-file">{t.file}</label>
          <input
            id="b64-file"
            type="file"
            onChange={(e) => {
              const el = e.currentTarget as HTMLInputElement;
              const picked = el.files?.[0];
              el.value = '';
              void encodeFile(picked);
            }}
          />
        </div>
      </WorkflowStage>
      <WorkflowStage step={2} title={strings.workflowConfiguration}>
        <fieldset class="password-options base64-options">
          <label><input type="checkbox" checked={urlSafe} onChange={(e) => toggleUrlSafe((e.currentTarget as HTMLInputElement).checked)} /> {t.urlSafe}</label>
          <label><input type="checkbox" checked={noPadding} onChange={(e) => toggleNoPadding((e.currentTarget as HTMLInputElement).checked)} /> {t.noPadding}</label>
        </fieldset>
        <div class="actions">
          <button class="btn" type="button" onClick={encode}>{t.encode}</button>
          <button class="btn btn-quiet" type="button" onClick={decode}>{t.decode}</button>
        </div>
      </WorkflowStage>
      {(input || rawFileBase64 || output || error) && <WorkflowStage step={3} title={strings.workflowOutput}>
        <div class="field">
          <label for="b64-out">{t.output}</label>
          <textarea id="b64-out" spellcheck={false} readOnly value={output} />
        </div>
        {error && <p class="err" role="alert">{error}</p>}
        <div class="actions">
          <button class="btn btn-quiet" type="button" onClick={() => { setInput(''); setRawFileBase64(null); setOutput(''); setError(null); setCopied(false); }}>{t.clear}</button>
          <button class="btn btn-mark" type="button" disabled={!output} onClick={copy}>{copied ? t.copied : t.copy}</button>
          <button class="btn btn-quiet" type="button" disabled={!output} onClick={() => downloadText(output, 'base64-output.txt')}>{strings.download}</button>
        </div>
      </WorkflowStage>}
    </WorkflowStages>
  );
}
