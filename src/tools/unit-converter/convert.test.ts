import { describe, expect, it } from 'vitest';
import { convertUnit } from './convert';

describe('unit converter', () => {
  it('converts length and mass with standard factors', () => {
    expect(convertUnit(1, 'length', 'mi', 'km')).toBeCloseTo(1.609344);
    expect(convertUnit(1, 'mass', 'lb', 'kg')).toBeCloseTo(0.45359237);
  });

  it('converts temperatures between scales', () => {
    expect(convertUnit(0, 'temperature', 'c', 'f')).toBe(32);
    expect(convertUnit(32, 'temperature', 'f', 'k')).toBeCloseTo(273.15);
  });

  it('rejects invalid units and temperatures below absolute zero', () => {
    expect(convertUnit(5, 'length', 'm', 'c')).toBeNull();
    expect(convertUnit(-274, 'temperature', 'c', 'k')).toBeNull();
  });
});
