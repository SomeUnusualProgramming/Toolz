import { ToolError } from '../../core/types';

type Point = { x: number; y: number };
type Entity =
  | { type: 'line'; points: [Point, Point] }
  | { type: 'circle'; center: Point; radius: number }
  | { type: 'polyline'; points: Point[]; closed: boolean };

const MAX_CAD_ENTITIES = 10000;
const MAX_COORDINATE = 1e9;
const encoder = new TextEncoder();
const decoder = new TextDecoder();

function invalidCad(): never {
  throw new ToolError('decode_failed');
}

function coordinate(value: string | undefined): number {
  const parsed = Number(value);
  if (value === undefined || !Number.isFinite(parsed) || Math.abs(parsed) > MAX_COORDINATE) invalidCad();
  return parsed;
}

function attribute(source: string, name: string): string | undefined {
  const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return source.match(new RegExp(`(?:^|\\s)${escaped}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, 'i'))?.slice(1).find((value) => value !== undefined);
}

function groups(text: string): Array<[number, string]> {
  const lines = text.replace(/^\uFEFF/, '').split(/\r?\n/);
  while (lines.length > 0 && lines[lines.length - 1]!.trim() === '') lines.pop();
  if (lines.length < 2 || lines.length % 2 !== 0) invalidCad();
  return Array.from({ length: lines.length / 2 }, (_, index) => {
    const code = Number(lines[index * 2]!.trim());
    if (!Number.isInteger(code)) invalidCad();
    return [code, lines[index * 2 + 1]!.trim()];
  });
}

export function parseDxf(text: string): Entity[] {
  if (text.length > 10 * 1024 * 1024) throw new ToolError('unsupported', 'CAD file exceeds 10 MB');
  const records = groups(text);
  let start = -1;
  for (let index = 0; index < records.length - 1; index += 1) {
    if (records[index]![0] === 0 && records[index]![1] === 'SECTION'
      && records[index + 1]![0] === 2 && records[index + 1]![1] === 'ENTITIES') {
      start = index + 2;
      break;
    }
  }
  if (start < 0) invalidCad();
  const entities: Entity[] = [];
  let index = start;
  while (index < records.length && !(records[index]![0] === 0 && records[index]![1] === 'ENDSEC')) {
    if (records[index]![0] !== 0) {
      index += 1;
      continue;
    }
    const type = records[index]![1];
    let end = index + 1;
    while (end < records.length && records[end]![0] !== 0) end += 1;
    const data = records.slice(index + 1, end);
    const values = (code: number) => data.filter((entry) => entry[0] === code).map((entry) => entry[1]);
    if (type === 'LINE') {
      entities.push({
        type: 'line',
        points: [
          { x: coordinate(values(10)[0]), y: coordinate(values(20)[0]) },
          { x: coordinate(values(11)[0]), y: coordinate(values(21)[0]) },
        ],
      });
    } else if (type === 'CIRCLE') {
      const radius = coordinate(values(40)[0]);
      if (radius <= 0) invalidCad();
      entities.push({
        type: 'circle',
        center: { x: coordinate(values(10)[0]), y: coordinate(values(20)[0]) },
        radius,
      });
    } else if (type === 'LWPOLYLINE') {
      const xValues = values(10);
      const yValues = values(20);
      if (xValues.length < 2 || xValues.length > 100000 || xValues.length !== yValues.length) invalidCad();
      entities.push({
        type: 'polyline',
        points: xValues.map((x, pointIndex) => ({ x: coordinate(x), y: coordinate(yValues[pointIndex]) })),
        closed: ((Number(values(70)[0]) || 0) & 1) !== 0,
      });
    } else {
      throw new ToolError('unsupported', `DXF entity ${type} is not in the supported subset`);
    }
    if (entities.length > MAX_CAD_ENTITIES) throw new ToolError('unsupported', 'CAD drawing has too many entities');
    index = end;
  }
  if (entities.length === 0) invalidCad();
  return entities;
}

function bounds(entities: Entity[]): { minX: number; minY: number; maxX: number; maxY: number } {
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  const include = (point: Point) => {
    minX = Math.min(minX, point.x);
    minY = Math.min(minY, point.y);
    maxX = Math.max(maxX, point.x);
    maxY = Math.max(maxY, point.y);
  };
  for (const entity of entities) {
    if (entity.type === 'circle') {
      include({ x: entity.center.x - entity.radius, y: entity.center.y - entity.radius });
      include({ x: entity.center.x + entity.radius, y: entity.center.y + entity.radius });
    } else entity.points.forEach(include);
  }
  return { minX, minY, maxX, maxY };
}

export function dxfToSvg(text: string): string {
  const entities = parseDxf(text);
  const box = bounds(entities);
  const width = Math.max(box.maxX - box.minX, 1);
  const height = Math.max(box.maxY - box.minY, 1);
  const padding = Math.max(width, height) * 0.04;
  const shapes = entities.map((entity) => {
    if (entity.type === 'line') {
      const [a, b] = entity.points;
      return `<line x1="${a.x}" y1="${-a.y}" x2="${b.x}" y2="${-b.y}" />`;
    }
    if (entity.type === 'circle') return `<circle cx="${entity.center.x}" cy="${-entity.center.y}" r="${entity.radius}" />`;
    const points = entity.points.map((point) => `${point.x},${-point.y}`).join(' ');
    return entity.closed
      ? `<polygon points="${points}" />`
      : `<polyline points="${points}" />`;
  }).join('\n  ');
  const viewBox = `${box.minX - padding} ${-box.maxY - padding} ${width + padding * 2} ${height + padding * 2}`;
  return `<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" fill="none" stroke="#1b2928" stroke-width="${Math.max(width, height) / 500}">\n  ${shapes}\n</svg>`;
}

function svgEntities(text: string): Entity[] {
  if (text.length > 10 * 1024 * 1024) throw new ToolError('unsupported', 'CAD file exceeds 10 MB');
  if (!/<svg\b/i.test(text) || /transform\s*=/i.test(text)) invalidCad();
  const entities: Entity[] = [];
  const tagPattern = /<\s*([a-z][\w:-]*)\b([^>]*)>/gi;
  let match: RegExpExecArray | null;
  while ((match = tagPattern.exec(text))) {
    const name = match[1]!.toLowerCase();
    const attrs = match[2]!;
    if (['svg', 'g', 'title', 'desc'].includes(name)) continue;
    if (name === 'line') {
      entities.push({
        type: 'line',
        points: [
          { x: coordinate(attribute(attrs, 'x1')), y: -coordinate(attribute(attrs, 'y1')) },
          { x: coordinate(attribute(attrs, 'x2')), y: -coordinate(attribute(attrs, 'y2')) },
        ],
      });
    } else if (name === 'circle') {
      const radius = coordinate(attribute(attrs, 'r'));
      if (radius <= 0) invalidCad();
      entities.push({
        type: 'circle',
        center: { x: coordinate(attribute(attrs, 'cx')), y: -coordinate(attribute(attrs, 'cy')) },
        radius,
      });
    } else if (name === 'polyline' || name === 'polygon') {
      const rawPoints = attribute(attrs, 'points');
      if (!rawPoints) invalidCad();
      const numbers = rawPoints.trim().split(/[\s,]+/).map((value) => coordinate(value));
      if (numbers.length < 4 || numbers.length > 200000 || numbers.length % 2 !== 0) invalidCad();
      const points = Array.from({ length: numbers.length / 2 }, (_, index) => ({
        x: numbers[index * 2]!,
        y: -numbers[index * 2 + 1]!,
      }));
      entities.push({ type: 'polyline', points, closed: name === 'polygon' });
    } else {
      throw new ToolError('unsupported', `SVG element ${name} is not in the supported CAD subset`);
    }
    if (entities.length > MAX_CAD_ENTITIES) throw new ToolError('unsupported', 'CAD drawing has too many entities');
  }
  if (entities.length === 0) invalidCad();
  return entities;
}

export function svgToDxf(text: string): Uint8Array {
  const entities = svgEntities(text);
  const lines = ['0', 'SECTION', '2', 'ENTITIES'];
  const pair = (code: number, value: string | number) => { lines.push(String(code), String(value)); };
  for (const entity of entities) {
    if (entity.type === 'line') {
      pair(0, 'LINE');
      pair(10, entity.points[0].x);
      pair(20, entity.points[0].y);
      pair(11, entity.points[1].x);
      pair(21, entity.points[1].y);
    } else if (entity.type === 'circle') {
      pair(0, 'CIRCLE');
      pair(10, entity.center.x);
      pair(20, entity.center.y);
      pair(40, entity.radius);
    } else {
      pair(0, 'LWPOLYLINE');
      pair(90, entity.points.length);
      pair(70, entity.closed ? 1 : 0);
      for (const point of entity.points) {
        pair(10, point.x);
        pair(20, point.y);
      }
    }
  }
  lines.push('0', 'ENDSEC', '0', 'EOF');
  return encoder.encode(lines.join('\r\n'));
}

export function dxfText(data: Uint8Array): string {
  return decoder.decode(data);
}
