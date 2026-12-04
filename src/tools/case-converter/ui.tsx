import { useMemo, useState } from 'preact/hooks';
import type { Lang } from '../../core/types';
import { convert, type Mode } from './convert';
import { WorkflowStage, WorkflowStages } from '../../components/WorkflowStages';
import { downloadText } from '../../core/download';

const T = {
  en: {
    input: 'Text',
    placeholder: 'Paste or type text…',
    transform: 'Case style',
    lower: 'lower case',
    upper: 'UPPER CASE',
    title: 'Title Case',
    sentence: 'Sentence case',
    alternating: 'aLtErNaTiNg',
    inverse: 'Invert case',
    result: 'Result',
    copy: 'Copy',
    copied: 'Copied',
    clear: 'Clear',
    copyError: 'Could not copy. Check clipboard permissions.',
  },
  pl: {
    input: 'Tekst',
    placeholder: 'Wklej lub wpisz tekst…',
    transform: 'Sposób zapisu',
    lower: 'małe litery',
    upper: 'WIELKIE LITERY',
    title: 'Każde Słowo',
    sentence: 'Zdanie',
    alternating: 'nApRzEmIeNnE',
    inverse: 'Odwrócone',
    result: 'Wynik',
    copy: 'Kopiuj',
    copied: 'Skopiowano',
    clear: 'Wyczyść',
    copyError: 'Nie udało się skopiować. Sprawdź uprawnienia schowka.',
  },
  es: {
    input: 'Texto', placeholder: 'Pega o escribe texto…', transform: 'Estilo de mayúsculas',
    lower: 'minúsculas', upper: 'MAYÚSCULAS', title: 'Estilo título', sentence: 'Estilo oración',
    alternating: 'aLtErNaNdO', inverse: 'Invertir mayúsculas', result: 'Resultado',
    copy: 'Copiar', copied: 'Copiado', clear: 'Borrar',
    copyError: 'No se pudo copiar. Comprueba los permisos del portapapeles.',
  },
  fr: {
    input: 'Texte', placeholder: 'Collez ou saisissez du texte…', transform: 'Style de casse',
    lower: 'minuscules', upper: 'MAJUSCULES', title: 'Casse de titre', sentence: 'Casse de phrase',
    alternating: 'aLtErNaNcE', inverse: 'Inverser la casse', result: 'Résultat',
    copy: 'Copier', copied: 'Copié', clear: 'Effacer',
    copyError: 'Impossible de copier. Vérifiez les autorisations du presse-papiers.',
  },
} as const;

export default function CaseConverter({ lang, strings }: { lang: Lang; strings: Record<string, string> }) {
  const t = T[lang];
  const [text, setText] = useState('');
  const [mode, setMode] = useState<Mode>('title');
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');
  const output = useMemo(() => convert(text, mode), [text, mode]);

  const copy = async () => {
    if (!output) return;
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setError(t.copyError);
    }
  };

  return (
    <WorkflowStages count={3}>
      <WorkflowStage step={1} title={strings.workflowInput}>
        <div class="field">
          <label class="sr-only" for="case-in">{t.input}</label>
          <textarea id="case-in" value={text} placeholder={t.placeholder} onInput={(e) => setText((e.currentTarget as HTMLTextAreaElement).value)} />
        </div>
      </WorkflowStage>
      <WorkflowStage step={2} title={strings.workflowConfiguration}>
        <div class="seg case-mode-options" role="group" aria-label={t.transform}>
          {([
            ['lower', t.lower],
            ['upper', t.upper],
            ['title', t.title],
            ['sentence', t.sentence],
            ['alternating', t.alternating],
            ['inverse', t.inverse],
          ] as const).map(([id, label]) => (
            <button type="button" key={id} aria-pressed={mode === id} onClick={() => setMode(id)}>{label}</button>
          ))}
        </div>
      </WorkflowStage>
      {output.length > 0 && <WorkflowStage step={3} title={strings.workflowOutput}>
        <div class="field">
          <label for="case-out">{t.result}</label>
          <textarea id="case-out" readOnly value={output} />
        </div>
        {error && <p class="err" role="alert">{error}</p>}
        <div class="actions">
          <button class="btn btn-quiet" type="button" onClick={() => setText('')}>{t.clear}</button>
          <button class="btn" type="button" disabled={!output} onClick={copy}>{copied ? t.copied : t.copy}</button>
          <button class="btn btn-quiet" type="button" disabled={!output} onClick={() => downloadText(output, 'converted-text.txt')}>{strings.download}</button>
        </div>
      </WorkflowStage>}
    </WorkflowStages>
  );
}
