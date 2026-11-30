export interface LineOptions {
  trim: boolean;
  removeEmpty: boolean;
  unique: boolean;
  sort: boolean;
  reverse: boolean;
}

export function processLines(text: string, options: LineOptions, locale: string): string {
  let lines = text.split(/\r\n?|\n/);

  if (options.trim) lines = lines.map((line) => line.trim());
  if (options.removeEmpty) lines = lines.filter((line) => line.length > 0);
  if (options.unique) {
    const seen = new Set<string>();
    lines = lines.filter((line) => {
      if (seen.has(line)) return false;
      seen.add(line);
      return true;
    });
  }
  if (options.sort) {
    const collator = new Intl.Collator(locale, { numeric: true, sensitivity: 'base' });
    lines.sort((a, b) => collator.compare(a, b));
  }
  if (options.reverse) lines.reverse();

  return lines.join('\n');
}
