import { useEffect, useRef, useState } from 'preact/hooks';
import type { ComponentType } from 'preact';
import { ToolError, type Lang, type OptionValues, type ToolDefinition } from '../core/types';
import { validateFiles, type FileIssue } from '../core/validation';
import { format, formatSize } from '../core/format';
import { track } from '../core/analytics';
import Dropzone from './Dropzone';
import { WorkflowStage, WorkflowStages } from './WorkflowStages';

// Lazy: only the definition of the tool on this page is downloaded, not the whole catalogue.
const loaders = import.meta.glob<{ default: ToolDefinition }>('../tools/*/tool.ts');

type Strings = Record<string, string>;
type Status = 'idle' | 'running' | 'done';
interface Result { name: string; size: number; url: string }
type CustomUi = ComponentType<{ lang: Lang; strings: Strings }>;

const ISSUE_KEY: Record<FileIssue['reason'], string> = {
  type: 'err_unsupported',
  size: 'err_size',
  empty: 'err_empty',
  count: 'err_count',
};

export default function ToolRunner({ toolId, lang, strings }: { toolId: string; lang: Lang; strings: Strings }) {
  const [def, setDef] = useState<ToolDefinition | null>(null);
  const [Custom, setCustom] = useState<CustomUi | null>(null);
  const [options, setOptions] = useState<OptionValues>({});
  const [files, setFiles] = useState<File[]>([]);
  const [status, setStatus] = useState<Status>('idle');
  const [progress, setProgress] = useState({ done: 0, total: 0 });
  const [results, setResults] = useState<Result[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [errorStage, setErrorStage] = useState<'input' | 'configuration' | 'output'>('input');
  const abort = useRef<AbortController | null>(null);
  const urls = useRef<string[]>([]);

  const releaseResults = () => {
    urls.current.forEach((u) => URL.revokeObjectURL(u));
    urls.current = [];
    setResults([]);
  };

  useEffect(() => {
    const load = loaders[`../tools/${toolId}/tool.ts`];
    setDef(null);
    setCustom(null);
    setFiles([]);
    setStatus('idle');
    setError(null);
    releaseResults();
    if (!load) {
      setError(strings.err_unknown);
      setErrorStage('input');
      return;
    }
    let cancelled = false;
    load()
      .then(async (module) => {
        const d = module.default;
        const customUi = d.ui ? (await d.ui()).default : null;
        if (cancelled) return;
        setOptions(Object.fromEntries((d.options ?? []).map((o) => [o.key, o.default])));
        if (customUi) setCustom(() => customUi);
        setDef(d);
        track('tool_view', { tool: toolId });
      })
      .catch(() => {
        setError(strings.err_unknown);
        setErrorStage('input');
      });
    return () => {
      cancelled = true;
      abort.current?.abort();
      urls.current.forEach((u) => URL.revokeObjectURL(u));
      urls.current = [];
    };
  }, [toolId]);

  if (!def) {
    return (
      <div class="runner" aria-busy={!error}>
        <p class={error ? 'err' : 'muted'} role={error ? 'alert' : undefined}>{error ?? strings.loading}</p>
      </div>
    );
  }

  if (Custom) {
    return (
      <div class="runner">
        <Custom lang={lang} strings={strings} />
      </div>
    );
  }

  const input = def.input!;

  const addFiles = (picked: File[]) => {
    const merged = input.multiple ? [...files, ...picked] : picked;
    const { ok, issues } = validateFiles(merged, input);
    setFiles(ok);
    setError(issues.length ? issues.map((i) => format(strings[ISSUE_KEY[i.reason]], { file: i.file, size: input.maxSizeMB })).join(' ') : null);
    setErrorStage('input');
    releaseResults();
    setStatus('idle');
  };

  const start = async () => {
    if (!def.load || files.length === 0) return;
    releaseResults();
    setError(null);
    setErrorStage('output');
    setStatus('running');
    setProgress({ done: 0, total: files.length });
    const controller = new AbortController();
    abort.current = controller;
    track('run_start', { tool: def.id, files: files.length });
    try {
      const { run } = await def.load();
      const result = await run(files, options, {
        lang,
        signal: controller.signal,
        progress: (done, total) => setProgress({ done, total }),
      });
      if (result.files.length === 0) throw new ToolError('encode_failed');
      const out = result.files.map((f) => {
        const url = URL.createObjectURL(f.blob);
        urls.current.push(url);
        return { name: f.name, size: f.blob.size, url };
      });
      setResults(out);
      setStatus('done');
      track('run_ok', { tool: def.id });
    } catch (e) {
      const code = e instanceof ToolError ? e.code : 'unknown';
      const detail = e instanceof ToolError ? (e.detail ?? '') : '';
      setError(format(strings[`err_${code}`] ?? strings.err_unknown, { file: detail }));
      setStatus('idle');
      track('run_error', { tool: def.id, code });
    }
  };

  const setOption = (key: string, value: string | number) =>
    setOptions((prev) => ({ ...prev, [key]: value }));
  const running = status === 'running';

  return (
    <div class="runner">
      <WorkflowStages count={3}>
        <WorkflowStage step={1} title={strings.workflowInput}>
          <Dropzone input={input} lang={lang} strings={strings} disabled={running} onFiles={addFiles} />
          {files.length > 0 && (
            <ul class="files">
              {files.map((file, index) => (
                <li key={`${file.name}-${index}`}>
                  <span>{file.name} <span class="muted">({formatSize(file.size)})</span></span>
                  <button class="btn btn-quiet" type="button" disabled={running} onClick={() => setFiles(files.filter((_, i) => i !== index))}>
                    {strings.remove}
                  </button>
                </li>
              ))}
            </ul>
          )}
          {error && errorStage === 'input' && <p class="err" role="alert">{error}</p>}
        </WorkflowStage>

        <WorkflowStage step={2} title={strings.workflowConfiguration}>
          {def.options && (
            <div class="opts">
              {def.options.map((o) => (
                <div class={`field option-field option-field-${o.type}${o.key.toLowerCase().includes('format') ? ' option-field-format' : ''}`} key={o.key}>
                  <label for={`opt-${o.key}`}>
                    {o.label[lang]}
                    {o.type === 'range' && <>: <output>{String(options[o.key])}</output></>}
                  </label>
                  {o.type === 'select' ? (
                    o.choices && o.choices.length <= 4 ? (
                      <div class="seg option-buttons" role="group" aria-label={o.label[lang]}>
                        {o.choices.map((choice) => (
                          <button
                            type="button"
                            key={choice.value}
                            aria-pressed={String(options[o.key]) === choice.value}
                            onClick={() => setOption(o.key, choice.value)}
                          >
                            {choice.label[lang]}
                          </button>
                        ))}
                      </div>
                    ) : (
                      <select id={`opt-${o.key}`} value={String(options[o.key])} onChange={(e) => setOption(o.key, (e.currentTarget as HTMLSelectElement).value)}>
                        {o.choices?.map((c) => <option value={c.value} key={c.value}>{c.label[lang]}</option>)}
                      </select>
                    )
                  ) : (
                    <input
                      id={`opt-${o.key}`}
                      type="range"
                      min={o.min}
                      max={o.max}
                      step={o.step}
                      value={Number(options[o.key])}
                      onInput={(e) => setOption(o.key, Number((e.currentTarget as HTMLInputElement).value))}
                    />
                  )}
                </div>
              ))}
            </div>
          )}
          {error && errorStage === 'configuration' && <p class="err" role="alert">{error}</p>}
          <div class="actions">
            <button class="btn" type="button" disabled={files.length === 0 || running} onClick={start}>
              {def.meta[lang].action}
            </button>
            {running && (
              <button class="btn btn-quiet" type="button" onClick={() => abort.current?.abort()}>{strings.cancel}</button>
            )}
          </div>
        </WorkflowStage>

        <WorkflowStage step={3} title={strings.workflowOutput}>
          {error && errorStage === 'output' && <p class="err" role="alert">{error}</p>}
          {running && (
            <p class="status">
              <progress max={progress.total || 1} value={progress.done} />
              <span>{format(strings.working, { done: progress.done, total: progress.total })}</span>
            </p>
          )}
          {status === 'done' ? (
            <div role="status">
              <p><strong>{strings.done}</strong></p>
              <ul class="files">
                {results.map((r) => (
                  <li key={r.url}>
                    <span>{r.name} <span class="muted">({formatSize(r.size)})</span></span>
                    <a class="btn" href={r.url} download={r.name}>{strings.download}</a>
                  </li>
                ))}
              </ul>
            </div>
          ) : !running && !error ? (
            <p class="workflow-output-placeholder">{strings.workflowOutputEmpty}</p>
          ) : null}
        </WorkflowStage>
      </WorkflowStages>
    </div>
  );
}
