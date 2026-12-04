import { useState } from 'preact/hooks';
import type { Lang } from '../../core/types';
import { convertUnit, UNIT_CATEGORIES, type UnitCategory } from './convert';
import { WorkflowStage, WorkflowStages } from '../../components/WorkflowStages';

const T = {
  en: {
    category: 'Unit type',
    value: 'Value',
    decrease: 'Decrease value',
    increase: 'Increase value',
    from: 'From',
    to: 'To',
    swap: 'Swap units',
    result: 'Result',
    invalid: 'Enter a valid number and a temperature at or above absolute zero.',
  },
  pl: {
    category: 'Rodzaj jednostki',
    value: 'Wartość',
    decrease: 'Zmniejsz wartość',
    increase: 'Zwiększ wartość',
    from: 'Z',
    to: 'Na',
    swap: 'Zamień jednostki',
    result: 'Wynik',
    invalid: 'Wpisz poprawną liczbę i temperaturę nie niższą niż zero bezwzględne.',
  },
  es: {
    category: 'Tipo de unidad', value: 'Valor', decrease: 'Reducir el valor', increase: 'Aumentar el valor',
    from: 'De', to: 'A', swap: 'Intercambiar unidades', result: 'Resultado',
    invalid: 'Introduce un número válido y una temperatura igual o superior al cero absoluto.',
  },
  fr: {
    category: 'Type d’unité', value: 'Valeur', decrease: 'Diminuer la valeur', increase: 'Augmenter la valeur',
    from: 'De', to: 'À', swap: 'Inverser les unités', result: 'Résultat',
    invalid: 'Saisissez un nombre valide et une température supérieure ou égale au zéro absolu.',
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
    const normalized = raw.trim().replace(/\s/g, '').replace(',', '.');
    return normalized === '' ? Number.NaN : Number(normalized);
  };
  const result = convertUnit(parseValue(value), category, from, to);
  const number = new Intl.NumberFormat(strings.locale, { maximumFractionDigits: 8 });

  const changeCategory = (next: UnitCategory) => {
    setCategory(next);
    const nextUnits = UNIT_CATEGORIES[next].units;
    setFrom(nextUnits[0].id);
    setTo(nextUnits[1].id);
  };

  const stepValue = (amount: number) => {
    const current = parseValue(value);
    setValue(String(Number.isFinite(current) ? current + amount : amount));
  };

  const swapUnits = () => {
    setFrom(to);
    setTo(from);
  };

  const swapButton = (
    <button class="unit-swap-button" type="button" aria-label={t.swap} onClick={swapUnits}>
      <span aria-hidden="true">⇄</span>
    </button>
  );

  const categoryOptions: UnitCategory[] = ['length', 'mass', 'temperature'];

  return (
    <WorkflowStages count={3}>
      <WorkflowStage step={1} title={strings.workflowInput}>
        <div class="unit-converter-controls">
          <div class="field unit-converter-value">
            <label class="sr-only" for="uc-value">{t.value}</label>
            <div class="unit-value-control">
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
              <div class="unit-value-stepper">
                <button type="button" aria-label={t.increase} onClick={() => stepValue(1)}>▲</button>
                <button type="button" aria-label={t.decrease} onClick={() => stepValue(-1)}>▼</button>
              </div>
            </div>
            {result === null && <p id="uc-value-error" class="field-error" role="alert">{t.invalid}</p>}
          </div>
          <div class="category-options" role="group" aria-labelledby="uc-category-label">
            <span class="sr-only" id="uc-category-label">{t.category}</span>
            {categoryOptions.map((id) => (
              <button
                type="button"
                aria-pressed={category === id}
                class={category === id ? 'is-active' : ''}
                key={id}
                onClick={() => changeCategory(id)}
              >
                <span>{UNIT_CATEGORIES[id].label[lang]}</span>
              </button>
            ))}
          </div>
        </div>
      </WorkflowStage>
      <WorkflowStage step={2} title={strings.workflowConfiguration}>
        <div class="unit-converter-pair" style={{ marginTop: '0.75rem' }}>
          {category === 'temperature' ? (
            <>
              <div class="field">
                <span class="field-label" id="uc-from-label">{t.from}</span>
                <div class="seg option-buttons" role="group" aria-labelledby="uc-from-label">
                  {units.map((unit) => (
                    <button type="button" key={unit.id} aria-pressed={from === unit.id} onClick={() => setFrom(unit.id)}>
                      {unit.label[lang]}
                    </button>
                  ))}
                </div>
              </div>
              {swapButton}
              <div class="field">
                <span class="field-label" id="uc-to-label">{t.to}</span>
                <div class="seg option-buttons" role="group" aria-labelledby="uc-to-label">
                  {units.map((unit) => (
                    <button type="button" key={unit.id} aria-pressed={to === unit.id} onClick={() => setTo(unit.id)}>
                      {unit.label[lang]}
                    </button>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <>
              <div class="field">
                <label for="uc-from">{t.from}</label>
                <select id="uc-from" value={from} onChange={(e) => setFrom((e.currentTarget as HTMLSelectElement).value)}>
                  {units.map((unit) => <option value={unit.id} key={unit.id}>{unit.label[lang]}</option>)}
                </select>
              </div>
              {swapButton}
              <div class="field">
                <label for="uc-to">{t.to}</label>
                <select id="uc-to" value={to} onChange={(e) => setTo((e.currentTarget as HTMLSelectElement).value)}>
                  {units.map((unit) => <option value={unit.id} key={unit.id}>{unit.label[lang]}</option>)}
                </select>
              </div>
            </>
          )}
        </div>
      </WorkflowStage>
      {result !== null && <WorkflowStage step={3} title={strings.workflowOutput}>
        <div aria-live="polite">
          <dl class="out">
            <dt>{t.result}</dt>
            <dd>{number.format(result)} {units.find((unit) => unit.id === to)?.label[lang]}</dd>
          </dl>
        </div>
      </WorkflowStage>}
    </WorkflowStages>
  );
}
