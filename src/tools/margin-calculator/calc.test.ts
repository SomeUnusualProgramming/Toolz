import { describe, expect, it } from 'vitest';
import { calculate, fromCostAndPrice, parseNum, priceFromMargin, withVat } from './calc';

describe('margin calculator', () => {
  it('computes margin and markup from cost and price', () => {
    const r = fromCostAndPrice(80, 100)!;
    expect(r.profit).toBe(20);
    expect(r.margin).toBeCloseTo(20);
    expect(r.markup).toBeCloseTo(25);
  });

  it('computes the price from a target margin and from a target markup', () => {
    expect(calculate('margin', 80, 20)!.price).toBeCloseTo(100);
    expect(calculate('markup', 80, 25)!.price).toBeCloseTo(100);
  });

  it('rejects impossible input instead of returning nonsense', () => {
    expect(priceFromMargin(80, 100)).toBeNull();
    expect(fromCostAndPrice(-1, 10)).toBeNull();
    expect(fromCostAndPrice(10, 0)).toBeNull();
    expect(calculate('price', NaN, 100)).toBeNull();
  });

  it('has no markup when the cost is zero', () => {
    expect(fromCostAndPrice(0, 50)!.markup).toBeNull();
  });

  it('parses numbers with a decimal comma and spaces', () => {
    expect(parseNum('12,5')).toBe(12.5);
    expect(parseNum('1 200.50')).toBe(1200.5);
    expect(Number.isNaN(parseNum(''))).toBe(true);
    expect(Number.isNaN(parseNum('abc'))).toBe(true);
  });

  it('adds VAT', () => {
    expect(withVat(100, 23)).toBeCloseTo(123);
    expect(withVat(100, -5)).toBeNull();
  });
});
