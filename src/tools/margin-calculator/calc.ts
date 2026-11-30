export type Mode = 'price' | 'margin' | 'markup';

export interface Outcome {
  price: number;
  profit: number;
  /** Profit as % of the selling price. */
  margin: number;
  /** Profit as % of the cost. null when the cost is 0. */
  markup: number | null;
}

/** Accepts "12,5", "1 200.50" and empty input (NaN). */
export function parseNum(text: string): number {
  const t = text.trim().replace(/\s/g, '').replace(',', '.');
  return t === '' ? NaN : Number(t);
}

export function priceFromMargin(cost: number, marginPct: number): number | null {
  if (!Number.isFinite(cost) || !Number.isFinite(marginPct) || cost < 0 || marginPct >= 100) return null;
  return cost / (1 - marginPct / 100);
}

export function priceFromMarkup(cost: number, markupPct: number): number | null {
  if (!Number.isFinite(cost) || !Number.isFinite(markupPct) || cost < 0 || markupPct <= -100) return null;
  return cost * (1 + markupPct / 100);
}

export function fromCostAndPrice(cost: number, price: number): Outcome | null {
  if (!Number.isFinite(cost) || !Number.isFinite(price) || cost < 0 || price <= 0) return null;
  const profit = price - cost;
  return { price, profit, margin: (profit / price) * 100, markup: cost > 0 ? (profit / cost) * 100 : null };
}

/** `value` is a price, a margin % or a markup %, depending on the mode. Returns null for invalid input. */
export function calculate(mode: Mode, cost: number, value: number): Outcome | null {
  const price = mode === 'price' ? value : mode === 'margin' ? priceFromMargin(cost, value) : priceFromMarkup(cost, value);
  return price === null ? null : fromCostAndPrice(cost, price);
}

export function withVat(net: number, ratePct: number): number | null {
  if (!Number.isFinite(net) || !Number.isFinite(ratePct) || ratePct < 0) return null;
  return net * (1 + ratePct / 100);
}
