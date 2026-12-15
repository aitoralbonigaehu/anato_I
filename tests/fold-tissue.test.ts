import { expect, it } from 'vitest';
import { foldModel, FP0 } from '@/components/scenes/week4/fold-model';

const dorsal = { ...FP0, head: 0.36, tail: 0.3, lat: 0.34, amn: 0.26, som: 1, crest: 1, glass: 0.45 };

it('lights the open lips in step with the two live sections, including on rewind', () => {
  for (const neu of [0.86, 0.95, 1, 0.95]) {
    const { items, pts } = foldModel({ ...dorsal, neu }, { plate: true });
    for (const [part, end] of [['tube-0', 'cranial'], ['tube-3', 'caudal']] as const) {
      const { mesh } = items.find(item => item.key === part)!;
      const open = pts[`pore-${end}-20`][0] > 0.001;
      expect(mesh.tint?.some(value => value > 1) ?? false).toBe(open);
    }
  }
});

it('keeps the relief of paired somites after closure without drawing a seam or tinting the next scene', () => {
  const pose = { ...dorsal, neu: 1 };
  const wall = foldModel(pose, { plate: true }).items.find(item => item.key === 'wall')!.mesh;
  const raised = new Set<number>();
  let midline = 1;
  for (let i = 0; i < wall.pos.length; i += 3) {
    const x = wall.pos[i], light = wall.tint![i];
    if (Math.abs(x) < 0.001) midline = Math.max(midline, light);
    if (light > 1.1) raised.add(Math.sign(x));
  }
  expect(midline).toBeCloseTo(1, 4);
  expect(raised).toEqual(new Set([-1, 1]));
  const other = foldModel(pose).items.filter(item => item.key === 'wall' || item.key.startsWith('tube-'));
  expect(other.every(item => !item.mesh.tint)).toBe(true);
});
