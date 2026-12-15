import { deepStrictEqual } from 'node:assert';
import { describe, expect, it } from 'vitest';
import { CP0, cloacaModel } from '@/components/scenes/week14/cloaca-model';
import { clearMeshCache } from '@/lib/three-d/mesh-cache';

const divided = { ...CP0, sept: 1, split: 1 };
const pit = { ...divided, procto: 1, origins: 1 };

describe('cloaca mesh reuse', () => {
  it('keeps the lumen through the colour change while updating selectable tissues', () => {
    const before = cloacaModel({ ...CP0, sept: 1 });
    const after = cloacaModel(divided);
    const wall = (model: typeof before) => model.items.find(item => item.key === 'sinu-urogenitala')!;
    expect(wall(before).mesh).toBe(wall(after).mesh);
    expect(wall(before).color).not.toBe(wall(after).color);
    expect(wall(before).id).toBe('kloaka');
    expect(wall(after).id).toBe('sinu-urogenitala');
    expect(wall(after).groups).toContain('sinu-urogenitala');
  });

  it('reuses the dorsal canal while the ventral wall remodels', () => {
    const before = cloacaModel({ ...pit, open: 1 });
    const after = cloacaModel({ ...pit, open: 1, bladder: 1 });
    const mesh = (model: typeof before, key: string) => model.items.find(item => item.key === key)!.mesh;
    expect(mesh(before, 'hodi-anoerrektala')).toBe(mesh(after, 'hodi-anoerrektala'));
    expect(mesh(before, 'sinu-urogenitala')).not.toBe(mesh(after, 'gernu-maskuria'));
  });

  it('matches a fresh build after scrubbing across each movement', () => {
    const poses = [
      CP0, { ...CP0, sept: 0.6 }, { ...CP0, sept: 1 }, { ...divided, split: 0.4 }, divided,
      { ...divided, procto: 0.5 }, pit, { ...pit, open: 0.6 }, { ...pit, open: 1 },
      { ...pit, open: 1, bladder: 0.4 }, { ...pit, open: 1, bladder: 1 },
    ];
    clearMeshCache();
    const played = poses.map(pose => cloacaModel(pose));
    for (let i = poses.length - 1; i >= 0; i--) {
      clearMeshCache();
      deepStrictEqual(played[i], cloacaModel(poses[i]));
    }
  });
});
