import { expect, it } from 'vitest';
import { conceptusModel, CP0 } from '@/components/scenes/week1/conceptus-model';

const morula = (zona: number) => conceptusModel({
  ...CP0, gen: 5, compact: 1, mass: 1, cut: 1, polar: 0, pronuclei: 0, wall: 1, zona,
});

it('opens one side of the coat and clears the morula before fluid appears', () => {
  const covered = morula(1);
  const [mx, my, mz] = covered.pts.morula;
  expect(covered.items.some(i => {
    if (!i.groups?.includes('morula') || !i.matrix) return false;
    const m = i.matrix;
    return Math.abs(Math.hypot(mx - m[12], my - m[13], mz - m[14]) - m[0]) < 0.0001;
  })).toBe(true);
  const cells = (model: typeof covered) => model.items.filter(i => i.groups?.includes('morula')).map(i => [i.key, i.matrix]);
  const coat = (model: typeof covered) => model.items.filter(i => i.id === 'mintz-peluzidoa');
  const triangles = (model: typeof covered) => coat(model).reduce((sum, i) => sum + i.mesh.idx.length / 3, 0);
  let right = Infinity;
  for (const zona of [1, 0.75, 0.5, 0.25, 0.14]) {
    const model = morula(zona);
    expect(cells(model)).toEqual(cells(covered));
    expect(model.pts.morula).toEqual(covered.pts.morula);
    expect(model.pts.blastozelea).toBeUndefined();
    const [skin, , rim] = coat(model);
    const dx = skin.matrix![12];
    const xs = skin.mesh.pos.filter((_, i) => i % 3 === 0);
    expect(Math.max(...xs) + dx).toBeLessThan(right);
    right = Math.max(...xs) + dx;
    expect(Math.min(...xs) + dx).toBeLessThanOrEqual(-1);
    expect(skin.opacity).toEqual(coat(covered)[0].opacity);
    expect(triangles(model)).toBeLessThanOrEqual(triangles(covered));
    const [x, y] = model.pts['mintz-peluzidoa'];
    expect(Math.hypot(x - dx, y)).toBeCloseTo(0.955);
    expect(rim.mesh.pos.some((z, i) => i % 3 === 2 && z < -0.1)).toBe(zona < 1);
  }
  expect(right).toBeLessThan(-0.9);
  expect(coat(morula(0))).toHaveLength(0);
  expect(morula(0).pts['mintz-peluzidoa']).toBeUndefined();
  expect(coat(morula(0.5))[0].mesh).toBe(coat(morula(0.5))[0].mesh);
});
