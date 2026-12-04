import { useState } from 'preact/hooks';
import type { Lang } from '../../core/types';
import { calculate, parseNum, withVat, type Mode } from './calc';
import { WorkflowStage, WorkflowStages } from '../../components/WorkflowStages';

const T = {
  en: {
    mode: 'What do you know?',
    price: 'Cost and selling price',
    margin: 'Cost and target margin',
    markup: 'Cost and target markup',
    cost: 'Cost (net)',
    valPrice: 'Selling price (net)',
    valMargin: 'Target margin (%)',
    valMarkup: 'Target markup (%)',
    vat: 'VAT rate (%), optional',
    priceOut: 'Selling price (net)',
    gross: 'Selling price with VAT',
    profit: 'Profit',
    marginOut: 'Margin',
    markupOut: 'Markup',
    empty: 'Enter a cost and a value to see the result.',
    invalid: 'Check the numbers: cost cannot be negative, the price must be above zero and the margin below 100%.',
    invalidNumber: 'Enter a valid decimal number.',
    invalidCost: 'Cost cannot be negative.',
    invalidValue: 'Check the value for this calculation.',
    invalidVat: 'VAT must be zero or greater.',
  },
  pl: {
    mode: 'Co już wiesz?',
    price: 'Koszt i cenę sprzedaży',
    margin: 'Koszt i docelową marżę',
    markup: 'Koszt i docelowy narzut',
    cost: 'Koszt (netto)',
    valPrice: 'Cena sprzedaży (netto)',
    valMargin: 'Docelowa marża (%)',
    valMarkup: 'Docelowy narzut (%)',
    vat: 'Stawka VAT (%), opcjonalnie',
    priceOut: 'Cena sprzedaży (netto)',
    gross: 'Cena sprzedaży z VAT',
    profit: 'Zysk',
    marginOut: 'Marża',
    markupOut: 'Narzut',
    empty: 'Wpisz koszt i wartość, aby zobaczyć wynik.',
    invalid: 'Sprawdź liczby: koszt nie może być ujemny, cena musi być większa od zera, a marża mniejsza niż 100%.',
    invalidNumber: 'Wpisz poprawną liczbę dziesiętną.',
    invalidCost: 'Koszt nie może być ujemny.',
    invalidValue: 'Sprawdź wartość dla tego obliczenia.',
    invalidVat: 'VAT musi być równy zero lub większy.',
  },
  es: {
    mode: '¿Qué dato conoces?', price: 'Coste y precio de venta', margin: 'Coste y margen objetivo', markup: 'Coste y recargo objetivo',
    cost: 'Coste (neto)', valPrice: 'Precio de venta (neto)', valMargin: 'Margen objetivo (%)', valMarkup: 'Recargo objetivo (%)',
    vat: 'Tipo de IVA (%), opcional', priceOut: 'Precio de venta (neto)', gross: 'Precio de venta con IVA',
    profit: 'Beneficio', marginOut: 'Margen', markupOut: 'Recargo',
    empty: 'Introduce un coste y un valor para ver el resultado.',
    invalid: 'Revisa los números: el coste no puede ser negativo, el precio debe ser mayor que cero y el margen inferior al 100 %.',
    invalidNumber: 'Introduce un número decimal válido.', invalidCost: 'El coste no puede ser negativo.',
    invalidValue: 'Revisa el valor de este cálculo.', invalidVat: 'El IVA debe ser cero o superior.',
  },
  fr: {
    mode: 'Quelle donnée connaissez-vous ?', price: 'Coût et prix de vente', margin: 'Coût et taux de marque cible', markup: 'Coût et taux de marge cible',
    cost: 'Coût (HT)', valPrice: 'Prix de vente (HT)', valMargin: 'Taux de marque cible (%)', valMarkup: 'Taux de marge cible (%)',
    vat: 'Taux de TVA (%), facultatif', priceOut: 'Prix de vente (HT)', gross: 'Prix de vente TTC',
    profit: 'Bénéfice', marginOut: 'Taux de marque', markupOut: 'Taux de marge',
    empty: 'Saisissez un coût et une valeur pour afficher le résultat.',
    invalid: 'Vérifiez les nombres : le coût ne peut pas être négatif, le prix doit être supérieur à zéro et le taux inférieur à 100 %.',
    invalidNumber: 'Saisissez un nombre décimal valide.', invalidCost: 'Le coût ne peut pas être négatif.',
    invalidValue: 'Vérifiez la valeur de ce calcul.', invalidVat: 'La TVA doit être supérieure ou égale à zéro.',
  },
} as const;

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
