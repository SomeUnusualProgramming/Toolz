import { describe, expect, it } from 'vitest';
import { ToolError } from '../../core/types';
import { dxfToSvg, parseDxf, svgToDxf, dxfText } from './cad';

const DXF = [
  '0', 'SECTION', '2', 'ENTITIES',
  '0', 'LINE', '10', '1', '20', '2', '11', '9', '21', '4',
  '0', 'CIRCLE', '10', '5', '20', '6', '40', '2',
  '0', 'LWPOLYLINE', '90', '3', '70', '1', '10', '0', '20', '0', '10', '4', '20', '0', '10', '4', '20', '3',
  '0', 'ENDSEC', '0', 'EOF',
].join('\r\n');

describe('basic DXF and SVG conversion', () => {
  it('converts the supported 2D entity subset in both directions', () => {
    expect(parseDxf(DXF)).toHaveLength(3);
    const svg = dxfToSvg(DXF);
    expect(svg).toContain('<line ');
    expect(svg).toContain('<circle ');
    expect(svg).toContain('<polygon ');

    const restored = dxfText(svgToDxf(svg));
    expect(restored).toContain('LWPOLYLINE');
    expect(dxfToSvg(restored)).toContain('<circle ');
  });

  it('rejects unsupported CAD entities rather than silently dropping them', () => {
    const unsupported = DXF.replace('0\r\nLINE', '0\r\nARC');
    expect(() => dxfToSvg(unsupported)).toThrowError(ToolError);
    expect(() => svgToDxf('<svg><path d="M0 0 L1 1"/></svg>')).toThrowError(ToolError);
  });
});
