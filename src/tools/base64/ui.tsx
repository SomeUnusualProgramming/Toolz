import { useState } from 'preact/hooks';
import type { Lang } from '../../core/types';
import { format } from '../../core/format';
import { applyEncodingOptions, base64ToText, bytesToBase64, textToBase64 } from './codec';
import { WorkflowStage, WorkflowStages } from '../../components/WorkflowStages';
import { downloadText } from '../../core/download';

const MAX_FILE_MB = 25;

const T = {
  en: {
    input: 'Input',
    output: 'Output',
    encode: 'Encode to Base64',
    decode: 'Decode from Base64',
    copy: 'Copy output',
    copied: 'Copied',
    clear: 'Clear',
    placeholder: 'Paste or type text…',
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
    placeholder: 'Wklej lub wpisz tekst…',
    file: 'Zakoduj plik',
    urlSafe: 'Wariant bezpieczny dla URL (- i _)',
    noPadding: 'Pomiń końcowe znaki paddingu (=)',
    bad: 'Nie udało się zdekodować. Sprawdź, czy wejście jest poprawnym tekstem Base64.',
    fileError: 'Nie udało się odczytać wybranego pliku.',
  },
  es: {
    input: 'Entrada', output: 'Salida', encode: 'Codificar en Base64', decode: 'Decodificar Base64',
    copy: 'Copiar resultado', copied: 'Copiado', clear: 'Borrar', placeholder: 'Pega o escribe texto…',
    file: 'Codificar un archivo', urlSafe: 'Alfabeto seguro para URL (- y _)', noPadding: 'Omitir el relleno final (=)',
    bad: 'No se pudo decodificar. Comprueba que la entrada sea texto Base64 válido.',
    fileError: 'No se pudo leer el archivo seleccionado.',
  },
  fr: {
    input: 'Entrée', output: 'Résultat', encode: 'Encoder en Base64', decode: 'Décoder du Base64',
    copy: 'Copier le résultat', copied: 'Copié', clear: 'Effacer', placeholder: 'Collez ou saisissez du texte…',
    file: 'Encoder un fichier', urlSafe: 'Alphabet compatible avec les URL (- et _)', noPadding: 'Supprimer le remplissage final (=)',
    bad: 'Impossible de décoder. Vérifiez que l’entrée est du texte Base64 valide.',
    fileError: 'Impossible de lire le fichier sélectionné.',
  },
} as const;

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
