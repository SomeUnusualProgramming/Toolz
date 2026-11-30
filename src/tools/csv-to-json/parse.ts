export interface CsvParseOptions {
  parseNumbers: boolean;
  parseJson: boolean;
  skipEmptyFields: boolean;
  nullAsNull: boolean;
  transpose: boolean;
}

export const DEFAULT_PARSE_OPTIONS: CsvParseOptions = {
  parseNumbers: false,
  parseJson: false,
  skipEmptyFields: false,
  nullAsNull: false,
  transpose: false,
};

/** Minimal RFC-style CSV parser with quoted fields and doubled quotes. */
export function parseCsv(text: string, delimiter: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let quoted = false;
  const source = text.replace(/^\uFEFF/, '');

  const pushField = () => {
    row.push(field);
    field = '';
  };
  const pushRow = () => {
    if (row.length === 1 && row[0] === '' && rows.length > 0) {
      row = [];
      return;
    }
    rows.push(row);
    row = [];
  };

  for (let i = 0; i < source.length; i += 1) {
    const character = source[i]!;
    if (quoted) {
      if (character === '"') {
        if (source[i + 1] === '"') {
          field += '"';
          i += 1;
        } else {
          quoted = false;
        }
      } else {
        field += character;
      }
    } else if (character === '"' && field === '') {
      quoted = true;
    } else if (character === delimiter) {
      pushField();
    } else if (character === '\n') {
      pushField();
      pushRow();
    } else if (character !== '\r') {
      field += character;
    }
  }
  if (quoted) throw new Error('Unclosed quoted field');
  pushField();
  if (row.length > 1 || row[0] !== '' || rows.length === 0) pushRow();
  return rows;
}

export function parseMarkdownTable(text: string): string[][] {
  const lines = text.split(/\r?\n/).filter((line) => line.trim().startsWith('|'));
  const rows = lines
    .map((line) => {
      const trimmed = line.trim().replace(/^\|/, '').replace(/\|$/, '').replace(/\\\|/g, '\u0000');
      return trimmed.split('|').map((cell) => cell.replace(/\u0000/g, '|').trim());
    })
    .filter((row) => !row.every((cell) => /^:?-{3,}:?$/.test(cell)));
  return rows;
}

export function detectDelimiter(sample: string): string {
  const line = sample.replace(/^\uFEFF/, '').split(/\r?\n/).find((item) => item.trim()) ?? '';
  const counts: Record<string, number> = { ',': 0, ';': 0, '\t': 0 };
  let inQuotes = false;
  for (const character of line) {
    if (character === '"') inQuotes = !inQuotes;
    else if (!inQuotes && character in counts) counts[character]! += 1;
  }
  const best = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
  return best && best[1] > 0 ? best[0] : ',';
}

function transposeRows(rows: string[][]): string[][] {
  const width = Math.max(0, ...rows.map((row) => row.length));
  return Array.from({ length: width }, (_, column) => rows.map((row) => row[column] ?? ''));
}

function parseValue(value: string, options: CsvParseOptions): unknown {
  if (value === '' && options.nullAsNull) return null;
  if (options.parseJson) {
    try {
      return JSON.parse(value);
    } catch {
      // Keep ordinary text values unchanged.
    }
  }
  if (options.parseNumbers && value.trim() !== '' && /^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(value.trim())) {
    const number = Number(value);
    if (Number.isFinite(number)) return number;
  }
  return value;
}

export function rowsToObjects(
  inputRows: string[][],
  options: CsvParseOptions = DEFAULT_PARSE_OPTIONS,
): Record<string, unknown>[] {
  const rows = options.transpose ? transposeRows(inputRows) : inputRows;
  if (rows.length === 0) return [];
  const width = Math.max(0, ...rows.map((row) => row.length));
  const used = new Set<string>();
  const headers = Array.from({ length: width }, (_, index) => {
    const original = rows[0]![index]?.trim() || `column_${index + 1}`;
    let header = original;
    for (let suffix = 2; used.has(header); suffix += 1) header = `${original}_${suffix}`;
    used.add(header);
    return header;
  });
  return rows.slice(1).filter((row) => row.some((cell) => cell.trim() !== '')).map((row) => {
    const object: Record<string, unknown> = {};
    headers.forEach((header, index) => {
      const value = row[index] ?? '';
      if (options.skipEmptyFields && value === '') return;
      object[header] = parseValue(value, options);
    });
    return object;
  });
}

export function objectsToCsv(value: unknown, delimiter = ','): string {
  if (!Array.isArray(value)) throw new Error('Expected a JSON array');
  if (value.length === 0) return '';
  if (!value.every((item) => item !== null && typeof item === 'object' && !Array.isArray(item))) {
    throw new Error('Expected an array of JSON objects');
  }

  const records = value as Record<string, unknown>[];
  const headers = Array.from(new Set(records.flatMap((record) => Object.keys(record))));
  const encode = (cell: unknown): string => {
    const text = cell === null || cell === undefined
      ? ''
      : typeof cell === 'object'
        ? JSON.stringify(cell)
        : String(cell);
    return text.includes('"') || text.includes(delimiter) || /[\r\n]/.test(text)
      ? `"${text.replace(/"/g, '""')}"`
      : text;
  };
  return [headers, ...records.map((record) => headers.map((header) => record[header] ?? ''))]
    .map((row) => row.map(encode).join(delimiter))
    .join('\r\n');
}
