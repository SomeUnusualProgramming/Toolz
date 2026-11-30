export type UnitCategory = 'length' | 'mass' | 'temperature';

export interface Unit {
  id: string;
  label: { en: string; pl: string };
  factor?: number;
}

export const UNIT_CATEGORIES: Record<UnitCategory, {
  label: { en: string; pl: string };
  units: Unit[];
}> = {
  length: {
    label: { en: 'Length', pl: 'Długość' },
    units: [
      { id: 'm', label: { en: 'Meters (m)', pl: 'Metry (m)' }, factor: 1 },
      { id: 'km', label: { en: 'Kilometers (km)', pl: 'Kilometry (km)' }, factor: 1000 },
      { id: 'cm', label: { en: 'Centimeters (cm)', pl: 'Centymetry (cm)' }, factor: 0.01 },
      { id: 'mm', label: { en: 'Millimeters (mm)', pl: 'Milimetry (mm)' }, factor: 0.001 },
      { id: 'mi', label: { en: 'Miles (mi)', pl: 'Mile (mi)' }, factor: 1609.344 },
      { id: 'ft', label: { en: 'Feet (ft)', pl: 'Stopy (ft)' }, factor: 0.3048 },
      { id: 'in', label: { en: 'Inches (in)', pl: 'Cale (in)' }, factor: 0.0254 },
    ],
  },
  mass: {
    label: { en: 'Mass', pl: 'Masa' },
    units: [
      { id: 'kg', label: { en: 'Kilograms (kg)', pl: 'Kilogramy (kg)' }, factor: 1 },
      { id: 'g', label: { en: 'Grams (g)', pl: 'Gramy (g)' }, factor: 0.001 },
      { id: 'mg', label: { en: 'Milligrams (mg)', pl: 'Miligramy (mg)' }, factor: 0.000001 },
      { id: 'lb', label: { en: 'Pounds (lb)', pl: 'Funty (lb)' }, factor: 0.45359237 },
      { id: 'oz', label: { en: 'Ounces (oz)', pl: 'Uncje (oz)' }, factor: 0.028349523125 },
    ],
  },
  temperature: {
    label: { en: 'Temperature', pl: 'Temperatura' },
    units: [
      { id: 'c', label: { en: 'Celsius (°C)', pl: 'Celsjusz (°C)' } },
      { id: 'f', label: { en: 'Fahrenheit (°F)', pl: 'Fahrenheit (°F)' } },
      { id: 'k', label: { en: 'Kelvin (K)', pl: 'Kelwiny (K)' } },
    ],
  },
};

export function convertUnit(value: number, category: UnitCategory, from: string, to: string): number | null {
  if (!Number.isFinite(value)) return null;

  if (category === 'temperature') {
    let celsius: number;
    if (from === 'c') celsius = value;
    else if (from === 'f') celsius = (value - 32) * 5 / 9;
    else if (from === 'k') celsius = value - 273.15;
    else return null;

    if (celsius < -273.15) return null;
    if (to === 'c') return celsius;
    if (to === 'f') return celsius * 9 / 5 + 32;
    if (to === 'k') return celsius + 273.15;
    return null;
  }

  const units = UNIT_CATEGORIES[category].units;
  const fromFactor = units.find((unit) => unit.id === from)?.factor;
  const toFactor = units.find((unit) => unit.id === to)?.factor;
  if (fromFactor === undefined || toFactor === undefined) return null;

  return value * fromFactor / toFactor;
}
