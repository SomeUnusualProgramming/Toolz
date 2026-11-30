import { useState } from 'preact/hooks';
import type { Lang } from '../../core/types';
import { convertUnit, UNIT_CATEGORIES, type UnitCategory } from './convert';
import { WorkflowStage, WorkflowStages } from '../../components/WorkflowStages';

const T = {
  en: {
    category: 'Unit type',
    value: 'Value',
    from: 'From',
    to: 'To',
    swap: 'Swap units',
    result: 'Result',
    invalid: 'Enter a valid number and a temperature at or above absolute zero.',
  },
  pl: {
    category: 'Rodzaj jednostki',
    value: 'Wartość',
    from: 'Z',
    to: 'Na',
    swap: 'Zamień jednostki',
    result: 'Wynik',
    invalid: 'Wpisz poprawną liczbę i temperaturę nie niższą niż zero bezwzględne.',
  },
} as const;

export default function UnitConverter({ lang, strings }: { lang: Lang; strings: Record<string, string> }) {
  const t = T[lang];
  const [category, setCategory] = useState<UnitCategory>('length');
  const [value, setValue] = useState('1');
  const [from, setFrom] = useState('m');
  const [to, setTo] = useState('km');
  const units = UNIT_CATEGORIES[category].units;
  const parseValue = (raw: string) => {
    const normalized = lang === 'pl' && !raw.includes('.') ? raw.replace(',', '.') : raw;
    return normalized.trim() === '' ? Number.NaN : Number(normalized);
  };
  const result = convertUnit(parseValue(value), category, from, to);
  const number = new Intl.NumberFormat(lang === 'pl' ? 'pl-PL' : 'en-US', { maximumFractionDigits: 8 });

  const changeCategory = (next: UnitCategory) => {
    setCategory(next);
    const nextUnits = UNIT_CATEGORIES[next].units;
    setFrom(nextUnits[0].id);
    setTo(nextUnits[1].id);
  };

  const categoryOptions: { id: UnitCategory; icon: string }[] = [
    { id: 'length', icon: '↔' },
    { id: 'mass', icon: '⚖' },
    { id: 'temperature', icon: '°' },
  ];

  return (
    <WorkflowStages count={3}>
      <WorkflowStage step={1} title={strings.workflowInput}>
        <div class="field">
          <label for="uc-value">{t.value}</label>
          <input
            id="uc-value"
            type="text"
            inputMode="decimal"
            autoComplete="off"
            value={value}
            aria-invalid={result === null ? 'true' : 'false'}
            aria-describedby={result === null ? 'uc-value-error' : undefined}
            onInput={(e) => setValue((e.currentTarget as HTMLInputElement).value)}
          />
        </div>
      </WorkflowStage>
      <WorkflowStage step={2} title={strings.workflowConfiguration}>
        <div class="field">
          <span class="field-label" id="uc-category-label">{t.category}</span>
          <div class="category-options" role="group" aria-labelledby="uc-category-label">
            {categoryOptions.map(({ id, icon }) => (
              <button
                type="button"
                aria-pressed={category === id}
                class={category === id ? 'is-active' : ''}
                key={id}
                onClick={() => changeCategory(id)}
              >
                <span class="category-icon" aria-hidden="true">{icon}</span>
                <span>{UNIT_CATEGORIES[id].label[lang]}</span>
              </button>
            ))}
          </div>
        </div>
        <div class="opts" style={{ marginTop: '0.75rem' }}>
          {category === 'temperature' ? (
            <>
              {[
                { id: 'uc-from', label: t.from, value: from, setValue: setFrom },
                { id: 'uc-to', label: t.to, value: to, setValue: setTo },
              ].map(({ id, label, value, setValue }) => (
                <div class="field" key={id}>
                  <span class="field-label" id={`${id}-label`}>{label}</span>
                  <div class="seg option-buttons" role="group" aria-labelledby={`${id}-label`}>
                    {units.map((unit) => (
                      <button type="button" key={unit.id} aria-pressed={value === unit.id} onClick={() => setValue(unit.id)}>
                        {unit.label[lang]}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </>
          ) : (
            <>
              <div class="field">
                <label for="uc-from">{t.from}</label>
                <select id="uc-from" value={from} onChange={(e) => setFrom((e.currentTarget as HTMLSelectElement).value)}>
                  {units.map((unit) => <option value={unit.id} key={unit.id}>{unit.label[lang]}</option>)}
                </select>
              </div>
              <div class="field">
                <label for="uc-to">{t.to}</label>
                <select id="uc-to" value={to} onChange={(e) => setTo((e.currentTarget as HTMLSelectElement).value)}>
                  {units.map((unit) => <option value={unit.id} key={unit.id}>{unit.label[lang]}</option>)}
                </select>
              </div>
            </>
          )}
        </div>
        <div class="actions">
          <button class="btn btn-quiet" type="button" onClick={() => { setFrom(to); setTo(from); }}>{t.swap}</button>
        </div>
      </WorkflowStage>
      <WorkflowStage step={3} title={strings.workflowOutput}>
        <div aria-live="polite">
          {result === null ? (
            <p id="uc-value-error" class="err" role="alert">{t.invalid}</p>
          ) : (
            <dl class="out">
              <dt>{t.result}</dt>
              <dd>{number.format(result)} {units.find((unit) => unit.id === to)?.label[lang]}</dd>
            </dl>
          )}
        </div>
      </WorkflowStage>
    </WorkflowStages>
  );
}
