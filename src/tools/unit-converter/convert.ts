export type UnitCategory = 'length' | 'mass' | 'temperature';

export interface Unit {
  id: string;
  label: { en: string; pl: string; es: string; fr: string };
  factor?: number;
}

export const UNIT_CATEGORIES: Record<UnitCategory, {
  label: { en: string; pl: string; es: string; fr: string };
  units: Unit[];
}> = {
  length: {
    label: { en: 'Length', pl: 'Długość', es: 'Longitud', fr: 'Longueur' },
    units: [
      { id: 'm', label: { en: 'Meters (m)', pl: 'Metry (m)', es: 'Metros (m)', fr: 'Mètres (m)' }, factor: 1 },
      { id: 'km', label: { en: 'Kilometers (km)', pl: 'Kilometry (km)', es: 'Kilómetros (km)', fr: 'Kilomètres (km)' }, factor: 1000 },
      { id: 'cm', label: { en: 'Centimeters (cm)', pl: 'Centymetry (cm)', es: 'Centímetros (cm)', fr: 'Centimètres (cm)' }, factor: 0.01 },
      { id: 'mm', label: { en: 'Millimeters (mm)', pl: 'Milimetry (mm)', es: 'Milímetros (mm)', fr: 'Millimètres (mm)' }, factor: 0.001 },
      { id: 'mi', label: { en: 'Miles (mi)', pl: 'Mile (mi)', es: 'Millas (mi)', fr: 'Milles (mi)' }, factor: 1609.344 },
      { id: 'ft', label: { en: 'Feet (ft)', pl: 'Stopy (ft)', es: 'Pies (ft)', fr: 'Pieds (ft)' }, factor: 0.3048 },
      { id: 'in', label: { en: 'Inches (in)', pl: 'Cale (in)', es: 'Pulgadas (in)', fr: 'Pouces (in)' }, factor: 0.0254 },
    ],
  },
  mass: {
    label: { en: 'Mass', pl: 'Masa', es: 'Masa', fr: 'Masse' },
    units: [
      { id: 'kg', label: { en: 'Kilograms (kg)', pl: 'Kilogramy (kg)', es: 'Kilogramos (kg)', fr: 'Kilogrammes (kg)' }, factor: 1 },
      { id: 'g', label: { en: 'Grams (g)', pl: 'Gramy (g)', es: 'Gramos (g)', fr: 'Grammes (g)' }, factor: 0.001 },
      { id: 'mg', label: { en: 'Milligrams (mg)', pl: 'Miligramy (mg)', es: 'Miligramos (mg)', fr: 'Milligrammes (mg)' }, factor: 0.000001 },
      { id: 'lb', label: { en: 'Pounds (lb)', pl: 'Funty (lb)', es: 'Libras (lb)', fr: 'Livres (lb)' }, factor: 0.45359237 },
      { id: 'oz', label: { en: 'Ounces (oz)', pl: 'Uncje (oz)', es: 'Onzas (oz)', fr: 'Onces (oz)' }, factor: 0.028349523125 },
    ],
  },
  temperature: {
    label: { en: 'Temperature', pl: 'Temperatura', es: 'Temperatura', fr: 'Température' },
    units: [
      { id: 'c', label: { en: 'Celsius (°C)', pl: 'Celsjusz (°C)', es: 'Celsius (°C)', fr: 'Celsius (°C)' } },
      { id: 'f', label: { en: 'Fahrenheit (°F)', pl: 'Fahrenheit (°F)', es: 'Fahrenheit (°F)', fr: 'Fahrenheit (°F)' } },
      { id: 'k', label: { en: 'Kelvin (K)', pl: 'Kelwiny (K)', es: 'Kelvin (K)', fr: 'Kelvin (K)' } },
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
