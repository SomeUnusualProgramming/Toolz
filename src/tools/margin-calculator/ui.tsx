import { useState } from 'preact/hooks';
import type { Lang } from '../../core/types';
import { T } from '../../i18n/tools/margin-calculator';
import { calculate, parseNum, withVat, type Mode } from './calc';
import { WorkflowStage, WorkflowStages } from '../../components/WorkflowStages';

export default function MarginCalculator({ lang, strings }: { lang: Lang; strings: Record<string, string> }) {
  const t = T[lang];
  const [mode, setMode] = useState<Mode>('price');
  const [cost, setCost] = useState('');
  const [value, setValue] = useState('');
  const [vat, setVat] = useState(lang === 'pl' ? '23' : '');
  const number = new Intl.NumberFormat(strings.locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const percent = (n: number | null) =>
    n === null ? '—' : new Intl.NumberFormat(strings.locale, { style: 'percent', maximumFractionDigits: 2 }).format(n / 100);

  const touched = cost.trim() !== '' && value.trim() !== '';
  const costNum = parseNum(cost);
  const valueNum = parseNum(value);
  const vatNum = parseNum(vat);
  const costInvalid = cost.trim() !== '' && (!Number.isFinite(costNum) || costNum < 0);
  const valueInvalid = value.trim() !== '' && (
    !Number.isFinite(valueNum)
    || (mode === 'price' && valueNum <= 0)
    || (mode === 'margin' && valueNum >= 100)
    || (mode === 'markup' && valueNum <= -100)
  );
  const vatInvalid = vat.trim() !== '' && (!Number.isFinite(vatNum) || vatNum < 0);
  const result = touched ? calculate(mode, parseNum(cost), parseNum(value)) : null;
  const gross = result ? withVat(result.price, parseNum(vat)) : null;
  const valueLabel = mode === 'price' ? t.valPrice : mode === 'margin' ? t.valMargin : t.valMarkup;

  return (
    <WorkflowStages count={2}>
      <WorkflowStage step={1} title={strings.workflowConfiguration}>
        <div class="opts">
          <div class="field">
            <label for="mc-cost">{t.cost}</label>
            <input id="mc-cost" type="text" inputMode="decimal" autoComplete="off" value={cost}
              aria-invalid={costInvalid ? 'true' : 'false'}
              aria-describedby={costInvalid ? 'mc-cost-error' : undefined}
              onInput={(e) => setCost((e.currentTarget as HTMLInputElement).value)} />
            {costInvalid && <p id="mc-cost-error" class="field-error" role="alert">{t.invalidCost}</p>}
          </div>
          <div class="field">
            <label for="mc-value">{valueLabel}</label>
            <input id="mc-value" type="text" inputMode="decimal" autoComplete="off" value={value}
              aria-invalid={valueInvalid ? 'true' : 'false'}
              aria-describedby={valueInvalid ? 'mc-value-error' : undefined}
              onInput={(e) => setValue((e.currentTarget as HTMLInputElement).value)} />
            {valueInvalid && <p id="mc-value-error" class="field-error" role="alert">{t.invalidValue}</p>}
          </div>
        </div>
        <div class="opts">
          <div class="field">
            <span class="field-label" id="mc-mode-label">{t.mode}</span>
            <div class="seg option-buttons" role="group" aria-labelledby="mc-mode-label">
              {([
                ['price', t.price],
                ['margin', t.margin],
                ['markup', t.markup],
              ] as const).map(([id, label]) => (
                <button type="button" key={id} aria-pressed={mode === id} onClick={() => setMode(id)}>{label}</button>
              ))}
            </div>
          </div>
          <div class="field">
            <label for="mc-vat">{t.vat}</label>
            <input id="mc-vat" type="text" inputMode="decimal" autoComplete="off" value={vat}
              aria-invalid={vatInvalid ? 'true' : 'false'}
              aria-describedby={vatInvalid ? 'mc-vat-error' : undefined}
              onInput={(e) => setVat((e.currentTarget as HTMLInputElement).value)} />
            {vatInvalid && <p id="mc-vat-error" class="field-error" role="alert">{t.invalidVat}</p>}
          </div>
        </div>
      </WorkflowStage>
      {(result || (touched && !result)) && <WorkflowStage step={2} title={strings.workflowOutput}>
        <div aria-live="polite">
          {touched && !result && <p class="err" role="alert">{t.invalid}</p>}
          {result && (
            <dl class="out">
              <dt>{t.priceOut}</dt>
              <dd>{number.format(result.price)}</dd>
              {gross !== null && parseNum(vat) > 0 && (
                <>
                  <dt>{t.gross}</dt>
                  <dd>{number.format(gross)}</dd>
                </>
              )}
              <dt>{t.profit}</dt>
              <dd>{number.format(result.profit)}</dd>
              <dt>{t.marginOut}</dt>
              <dd>{percent(result.margin)}</dd>
              <dt>{t.markupOut}</dt>
              <dd>{percent(result.markup)}</dd>
            </dl>
          )}
        </div>
      </WorkflowStage>}
    </WorkflowStages>
  );
}
