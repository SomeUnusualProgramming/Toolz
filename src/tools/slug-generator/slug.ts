const transliterations: Record<string, string> = {
  ł: 'l',
  đ: 'd',
  ø: 'o',
  æ: 'ae',
  œ: 'oe',
  ß: 'ss',
  þ: 'th',
};

export type Separator = '-' | '_';

export function createSlugLine(text: string, separator: Separator = '-'): string {
  const transliterated = Array.from(text.toLowerCase(), (character) => transliterations[character] ?? character).join('');
  return transliterated
    .normalize('NFKD')
    .replace(/\p{M}/gu, '')
    .replace(/[^a-z0-9]+/g, separator)
    .replace(new RegExp(`^\\${separator}+|\\${separator}+$`, 'g'), '');
}

export function createSlug(text: string, separator: Separator = '-'): string {
  return text
    .split(/\r?\n/)
    .map((line) => createSlugLine(line, separator))
    .filter((slug) => slug.length > 0)
    .join('\n');
}
