export interface PasswordOptions {
  length: number;
  uppercase: boolean;
  lowercase: boolean;
  numbers: boolean;
  symbols: boolean;
  excludeAmbiguous: boolean;
  allowedCharacters: string;
  requiredCharacters: string;
  forbiddenCharacters: string;
}

export const CHARACTER_SETS = {
  uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  lowercase: 'abcdefghijklmnopqrstuvwxyz',
  numbers: '0123456789',
  symbols: '!@#$%^&*()-_=+[]{};:,.?',
};

function secureIndex(max: number): number {
  if (max <= 0 || max > 0x100000000) throw new Error('Invalid character set size');
  const limit = Math.floor(0x100000000 / max) * max;
  const values = new Uint32Array(1);
  do crypto.getRandomValues(values);
  while (values[0] >= limit);
  return values[0] % max;
}

export function randomCharacter(characters: string): string {
  if (!characters) throw new Error('Character set is empty');
  return characters[secureIndex(characters.length)];
}

export function shuffle<T>(items: T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = secureIndex(i + 1);
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export function generatePassword(options: PasswordOptions): string {
  const length = Math.max(4, Math.min(128, Math.floor(options.length)));
  const clean = (characters: string) =>
    options.excludeAmbiguous ? characters.replace(/[Il1O0]/g, '') : characters;

  const groups: string[][] = [];
  if (options.uppercase) groups.push(Array.from(clean(CHARACTER_SETS.uppercase)));
  if (options.lowercase) groups.push(Array.from(clean(CHARACTER_SETS.lowercase)));
  if (options.numbers) groups.push(Array.from(clean(CHARACTER_SETS.numbers)));
  if (options.symbols) groups.push(Array.from(clean(CHARACTER_SETS.symbols)));

  const hasCustomPool = options.allowedCharacters.length > 0;
  const selectedGroups = hasCustomPool ? [] : groups.filter((group) => group.length > 0);
  if (!hasCustomPool && selectedGroups.length === 0) throw new Error('no-character-types');

  const forbidden = new Set(Array.from(options.forbiddenCharacters));
  const pool = Array.from(new Set(Array.from(clean(
    hasCustomPool ? options.allowedCharacters : groups.flat().join(''),
  )))).filter((character) => !forbidden.has(character));
  const required = Array.from(new Set(Array.from(options.requiredCharacters)));
  if (pool.length === 0) throw new Error('empty-character-pool');
  if (required.some((character) => !pool.includes(character))) throw new Error('required-not-allowed');
  if (required.length > length) throw new Error('too-many-required');
  if (length < selectedGroups.length) throw new Error('length-too-short');

  const result = [...required];
  for (const group of selectedGroups) {
    if (!result.some((character) => group.includes(character))) {
      const available = group.filter((character) => pool.includes(character));
      if (available.length === 0) throw new Error('selected-type-unavailable');
      result.push(randomCharacter(available.join('')));
    }
  }
  while (result.length < length) result.push(randomCharacter(pool.join('')));
  return shuffle(result).join('');
}

export function passwordPoolSize(options: PasswordOptions): number {
  const clean = (characters: string) =>
    options.excludeAmbiguous ? characters.replace(/[Il1O0]/g, '') : characters;
  const characters = options.allowedCharacters.length > 0
    ? clean(options.allowedCharacters)
    : [
        options.uppercase ? clean(CHARACTER_SETS.uppercase) : '',
        options.lowercase ? clean(CHARACTER_SETS.lowercase) : '',
        options.numbers ? clean(CHARACTER_SETS.numbers) : '',
        options.symbols ? clean(CHARACTER_SETS.symbols) : '',
      ].join('');
  const forbidden = new Set(Array.from(options.forbiddenCharacters));
  return new Set(Array.from(characters).filter((character) => !forbidden.has(character))).size;
}
