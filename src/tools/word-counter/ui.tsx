import { useState } from 'preact/hooks';
import type { Lang } from '../../core/types';
import { countText } from './count';
import { WorkflowStage, WorkflowStages } from '../../components/WorkflowStages';

const T = {
  en: {
    input: 'Your text',
    placeholder: 'Paste or type text…',
    chars: 'Characters',
    charsNo: 'Characters (no spaces)',
    words: 'Words',
    sentences: 'Sentences',
    paragraphs: 'Paragraphs',
    lines: 'Lines',
    reading: 'Reading time',
    minutes: '{n} min',
    clear: 'Clear',
  },
  pl: {
    input: 'Twój tekst',
    placeholder: 'Wklej lub wpisz tekst…',
    chars: 'Znaki',
    charsNo: 'Znaki (bez spacji)',
    words: 'Słowa',
    sentences: 'Zdania',
    paragraphs: 'Akapity',
    lines: 'Linie',
    reading: 'Czas czytania',
    minutes: '{n} min',
    clear: 'Wyczyść',
  },
  es: {
    input: 'Tu texto', placeholder: 'Pega o escribe texto…', chars: 'Caracteres', charsNo: 'Caracteres (sin espacios)',
    words: 'Palabras', sentences: 'Frases', paragraphs: 'Párrafos', lines: 'Líneas',
    reading: 'Tiempo de lectura', minutes: '{n} min', clear: 'Borrar',
  },
  fr: {
    input: 'Votre texte', placeholder: 'Collez ou saisissez du texte…', chars: 'Caractères', charsNo: 'Caractères (sans espaces)',
    words: 'Mots', sentences: 'Phrases', paragraphs: 'Paragraphes', lines: 'Lignes',
    reading: 'Temps de lecture', minutes: '{n} min', clear: 'Effacer',
  },
} as const;

export default function WordCounter({ lang, strings }: { lang: Lang; strings: Record<string, string> }) {
  const t = T[lang];
  const [text, setText] = useState('');
  const stats = countText(text);
  const number = new Intl.NumberFormat(strings.locale);

  return (
    <WorkflowStages count={3}>
      <WorkflowStage step={1} title={strings.workflowInput}>
        <div class="field">
          <label class="sr-only" for="wc-input">{t.input}</label>
          <textarea
            id="wc-input"
            value={text}
            onInput={(e) => setText((e.currentTarget as HTMLTextAreaElement).value)}
            placeholder={t.placeholder}
          />
        </div>
      </WorkflowStage>
      <WorkflowStage step={3} title={strings.workflowOutput}>
        <dl class="out">
          <dt>{t.words}</dt>
          <dd>{number.format(stats.words)}</dd>
          <dt>{t.chars}</dt>
          <dd>{number.format(stats.chars)}</dd>
          <dt>{t.charsNo}</dt>
          <dd>{number.format(stats.charsNoSpaces)}</dd>
          <dt>{t.sentences}</dt>
          <dd>{number.format(stats.sentences)}</dd>
          <dt>{t.paragraphs}</dt>
          <dd>{number.format(stats.paragraphs)}</dd>
          <dt>{t.lines}</dt>
          <dd>{number.format(stats.lines)}</dd>
          <dt>{t.reading}</dt>
          <dd>{t.minutes.replace('{n}', number.format(stats.readingMinutes))}</dd>
        </dl>
        <div class="actions">
          <button class="btn btn-quiet" type="button" onClick={() => setText('')}>{t.clear}</button>
        </div>
      </WorkflowStage>
    </WorkflowStages>
  );
}
