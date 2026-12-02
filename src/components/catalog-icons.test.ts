import { describe, expect, it } from 'vitest';
import { listedTools } from '../core/registry';
import { CATALOG_ICONS, catalogIconFor } from './catalog-icons';

describe('sidebar tool icons', () => {
  it('maps every listed catalog tool and no hidden standalone tools', () => {
    expect(Object.keys(CATALOG_ICONS).sort()).toEqual(
      listedTools().map((tool) => tool.id).sort(),
    );
  });

  it('rejects tools without a semantic sidebar icon', () => {
    expect(() => catalogIconFor('unknown-tool')).toThrow('Missing sidebar icon');
  });
});
