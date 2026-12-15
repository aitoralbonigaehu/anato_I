import { expect, it } from 'vitest';
import { conceptusModel, CP0 } from '@/components/scenes/week1/conceptus-model';
import type { Item3 } from '@/lib/three-d/scene';
import { apply4 } from '@/lib/three-d/math';

const morula = { ...CP0, gen: 5, compact: 1, mass: 1, cut: 1, polar: 0, pronuclei: 0 };
const cells = (items: Item3[]) => items.filter(i => /^(cell|icm|tile)-/.test(i.key));
const profiles = (items: Item3[]) => items.filter(i => i.key.startsWith('profiles-'));

function front(item: Item3) {
  const m = item.matrix!, p = item.mesh.pos;
  let z = -Infinity;
  for (let i = 0; i < p.length; i += 3) {
    z = Math.max(z, m[2] * p[i] + m[6] * p[i + 1] + m[10] * p[i + 2] + m[14]);
  }
  return z;
}

it('retains the compact cells and flattens their contacts without enlarging the zona', () => {
  const whole = conceptusModel({ ...morula, cut: 0 }).items;
  expect(cells(whole)).toHaveLength(32);
  expect(profiles(whole)).toHaveLength(0);
  for (const cell of cells(whole)) {
    const p = cell.mesh.pos, m = cell.matrix!;
    let min = Infinity, max = 0;
    for (let j = 0; j < p.length; j += 3) {
      min = Math.min(min, Math.hypot(p[j], p[j + 1], p[j + 2]));
      max = Math.max(max, Math.hypot(m[12] + m[0] * p[j], m[13] + m[5] * p[j + 1], m[14] + m[10] * p[j + 2]));
    }
    expect(min).toBeLessThan(0.95);
    expect(max).toBeLessThan(0.91);
  }
});

it('cuts even oblique tiles on the same plane as the inner cells and the zona', () => {
  for (const blast of [0, 0.2, 0.43, 0.62, 1]) {
    const cut = cells(conceptusModel({ ...morula, zona: 0, blast }).items);
    expect(Math.max(...cut.map(front))).toBeCloseTo(0, 6);
    expect(cut.every(i => i.hit === i.mesh)).toBe(true);
    expect(cut.some(i => i.id === 'enbrioblastoa' && Math.abs(front(i)) < 1e-6)).toBe(true);
  }
});

it('batches nuclear profiles by selectable mass and reuses them throughout coat loss and rewind', () => {
  const first = conceptusModel(morula).items;
  const nuclei = profiles(first);
  expect(nuclei.map(i => i.id).sort()).toEqual(['enbrioblastoa', 'trofoblastoa']);
  const late = conceptusModel({ ...morula, zona: 0, blast: 1 }).items;
  expect(profiles(late).map(i => i.id)).toEqual(['enbrioblastoa']);
  const rewind = conceptusModel({ ...morula, zona: 0.4 }).items;
  for (const item of [...cells(first), ...nuclei]) {
    expect(rewind.find(i => i.key === item.key)?.mesh).toBe(item.mesh);
  }
});

it('keeps the trophoblast continuous and thicker over cells than at their junctions', () => {
  for (const blast of [0.2, 0.4, 0.62, 0.8, 1]) {
    const { items } = conceptusModel({ ...morula, zona: 0, blast });
    const { pos: rim, uv } = items.find(i => i.key === 'troph-rim')!.mesh;
    const inner = items.find(i => i.key === 'troph-in')!.mesh.pos;
    const thickness = [];
    // At each azimuth the lip runs from v=0 (inside) to v=1 (outside).
    const stride = 3 * (uv.indexOf(1) + 1) / 2;
    const innerStride = inner.length / (rim.length / stride);
    for (let j = 0; j < rim.length; j += stride) {
      const end = (j / stride + 1) * innerStride;
      expect(rim.slice(j, j + 3)).toEqual(inner.slice(end - 3, end));
      thickness.push(Math.hypot(rim[j + stride - 3], rim[j + stride - 2]) - Math.hypot(rim[j], rim[j + 1]));
    }
    expect(Math.min(...thickness)).toBeGreaterThan(0);
    expect(Math.max(...thickness)).toBeGreaterThan(Math.min(...thickness) + 0.001);
  }
});

it('keeps the widening cells attached and the joined liquid against the inside of the wall', () => {
  const section = (blast: number) => conceptusModel({
    ...morula, zona: 0, blast, fluid: Math.min(1, 0.5 + blast / 1.24),
  }).items;
  const outer = section(0.06).find(i => i.key === 'troph-mid')!.mesh;
  for (const blast of [0.14, 0.24, 0.34, 0.401, 0.54, 0.62, 0.8]) {
    const items = section(blast);
    expect(items.find(i => i.key === 'troph-mid')!.mesh).toBe(outer);
    const rim = items.find(i => i.key === 'troph-rim')!;
    const radii = [];
    for (let j = 0; j < rim.mesh.pos.length; j += 3) {
      radii.push(Math.hypot(rim.mesh.pos[j], rim.mesh.pos[j + 1]) * rim.matrix![0]);
    }
    const inner = Math.min(...radii), outside = Math.max(...radii);
    for (const tile of items.filter(i => i.key.startsWith('tile-'))) {
      const p = tile.mesh.pos;
      const touches = p.some((x, i) => {
        if (i % 3) return false;
        const [px, py, pz] = apply4(tile.matrix!, [x, p[i + 1], p[i + 2]]);
        const radius = Math.hypot(px, py, pz);
        return radius >= inner && radius <= outside;
      });
      expect(touches, tile.key).toBe(true);
    }
    const water = items.find(i => i.key === 'fluid-section')!;
    const p = water.mesh.pos, m = water.matrix!;
    let reach = 0, bottom = 0;
    for (let j = 0; j < p.length; j += 3) {
      const [x, y] = apply4(m, [p[j], p[j + 1], p[j + 2]]);
      reach = Math.max(reach, Math.hypot(x, y));
      bottom = Math.min(bottom, y);
    }
    expect(reach).toBeLessThan(outside);
    if (blast >= 0.4) {
      expect(reach).toBeLessThanOrEqual(inner + 0.001);
      expect(-bottom).toBeGreaterThan(0.99 * inner);
    }
  }
});
