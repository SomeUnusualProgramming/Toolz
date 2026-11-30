export type Mode = 'lower' | 'upper' | 'title' | 'sentence' | 'alternating' | 'inverse';

function titleCase(text: string): string {
  return text.toLowerCase().replace(/(^|[\s([{])([\p{L}\p{N}])/gu, (_, before, character) => before + character.toUpperCase());
}

function sentenceCase(text: string): string {
  const lower = text.toLowerCase();
  return lower.replace(/(^\s*|[.!?…]\s+)([\p{L}])/gu, (_, before, character) => before + character.toUpperCase());
}

function alternatingCase(text: string): string {
  let uppercase = true;
  return Array.from(text, (character) => {
    if (!/[\p{L}]/u.test(character)) return character;
    uppercase = !uppercase;
    return uppercase ? character.toUpperCase() : character.toLowerCase();
  }).join('');
}

function inverseCase(text: string): string {
  return Array.from(text, (character) => {
    if (!/[\p{L}]/u.test(character)) return character;
    return character === character.toUpperCase()
      ? character.toLowerCase()
      : character.toUpperCase();
  }).join('');
}

export function convert(text: string, mode: Mode): string {
  if (mode === 'lower') return text.toLowerCase();
  if (mode === 'upper') return text.toUpperCase();
  if (mode === 'title') return titleCase(text);
  if (mode === 'sentence') return sentenceCase(text);
  if (mode === 'alternating') return alternatingCase(text);
  return inverseCase(text);
}
