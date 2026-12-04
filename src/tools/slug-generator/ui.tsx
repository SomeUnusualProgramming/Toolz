import { useState } from 'preact/hooks';
import type { Lang } from '../../core/types';
import { createSlug, type Separator } from './slug';
import { WorkflowStage, WorkflowStages } from '../../components/WorkflowStages';
import { downloadText } from '../../core/download';

const T = {
  en: {
    input: 'Title or text',
    placeholder: 'Paste or type text…',
    separator: 'Word separator',
    hyphen: 'Hyphen (-)',
    underscore: 'Underscore (_)',
    result: 'URL-friendly slug',
    copy: 'Copy',
    copied: 'Copied',
    clear: 'Clear',
    copyError: 'Could not copy. Check clipboard permissions.',
  },
  pl: {
    input: 'Tytuł lub tekst',
    placeholder: 'Wklej lub wpisz tekst…',
    separator: 'Separator wyrazów',
    hyphen: 'Myślnik (-)',
    underscore: 'Podkreślenie (_)',
    result: 'Slug przyjazny adresom URL',
    copy: 'Kopiuj',
    copied: 'Skopiowano',
    clear: 'Wyczyść',
    copyError: 'Nie udało się skopiować. Sprawdź uprawnienia schowka.',
  },
  es: {
    input: 'Título o texto', placeholder: 'Pega o escribe texto…', separator: 'Separador de palabras',
    hyphen: 'Guion (-)', underscore: 'Guion bajo (_)', result: 'Slug compatible con URL',
    copy: 'Copiar', copied: 'Copiado', clear: 'Borrar',
    copyError: 'No se pudo copiar. Comprueba los permisos del portapapeles.',
  },
  fr: {
    input: 'Titre ou texte', placeholder: 'Collez ou saisissez du texte…', separator: 'Séparateur de mots',
    hyphen: 'Tiret (-)', underscore: 'Tiret bas (_)', result: 'Slug compatible avec les URL',
    copy: 'Copier', copied: 'Copié', clear: 'Effacer',
    copyError: 'Impossible de copier. Vérifiez les autorisations du presse-papiers.',
  },
} as const;

export default function SlugGenerator({ lang, strings }: { lang: Lang; strings: Record<string, string> }) {
  const t = T[lang];
  const [text, setText] = useState('');
  const [separator, setSeparator] = useState<Separator>('-');
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');
  const slug = createSlug(text, separator);

  const copy = async () => {
    if (!slug) return;
    try {
      await navigator.clipboard.writeText(slug);
      setCopied(true);
      setError('');
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setError(t.copyError);
    }
  };

  return (
    <WorkflowStages count={3}>
      <WorkflowStage step={1} title={strings.workflowInput}>
        <div class="field">
          <label class="sr-only" for="slug-input">{t.input}</label>
          <textarea
            id="slug-input"
            value={text}
            placeholder={t.placeholder}
            onInput={(e) => setText((e.currentTarget as HTMLTextAreaElement).value)}
          />
        </div>
      </WorkflowStage>
      <WorkflowStage step={2} title={strings.workflowConfiguration}>
        <div class="field">
          <span class="sr-only" id="slug-separator-label">{t.separator}</span>
          <div class="seg option-buttons slug-separator-options" role="group" aria-labelledby="slug-separator-label">
            {([
              ['-', t.hyphen],
              ['_', t.underscore],
            ] as const).map(([id, label]) => (
              <button type="button" key={id} aria-pressed={separator === id} onClick={() => setSeparator(id)}>{label}</button>
            ))}
          </div>
        </div>
      </WorkflowStage>
      {text.length > 0 && <WorkflowStage step={3} title={strings.workflowOutput}>
        <div class="field">
          <label for="slug-output">{t.result}</label>
          <textarea id="slug-output" spellcheck={false} readOnly value={slug} />
        </div>
        {error && <p class="err" role="alert">{error}</p>}
        <div class="actions">
          <button class="btn btn-quiet" type="button" onClick={() => setText('')}>{t.clear}</button>
          <button class="btn" type="button" disabled={!slug} onClick={copy}>{copied ? t.copied : t.copy}</button>
          <button class="btn btn-quiet" type="button" disabled={!slug} onClick={() => downloadText(slug, 'slugs.txt')}>{strings.download}</button>
        </div>
      </WorkflowStage>}
    </WorkflowStages>
  );
}
