import { expect, it } from 'vitest';
import { implantModel, IP0 } from '@/components/scenes/week2/implant-model';
import type { Mesh } from '@/lib/three-d/mesh';

function frame(ys2: number) {
  const { items } = implantModel({
    ...IP0, day: 13, split: 1, layers: 1, amnion: 1, heuser: 1, meso: 1, coelom: 1, ys2,
  });
  return Object.fromEntries(items.map(item => [item.key, item]));
}

function point(mesh: Mesh, index: number) {
  return Array.from(mesh.pos.subarray(index * 3, index * 3 + 3));
}

it('reveals one batch of nuclei behind the advancing hypoblast and retains them as the sac shrinks', () => {
  expect(frame(0)['ys2-nuclei']).toBeUndefined();
  const early = frame(0.16), full = frame(0.4), late = frame(1);
  const first = early['ys2-nuclei'].mesh.pos;
  const all = full['ys2-nuclei'].mesh.pos;
  expect(first.length).toBeLessThan(all.length);
  expect(all.slice(0, first.length)).toEqual(first);
  expect(late['ys2-nuclei'].mesh.pos.length).toBe(all.length);
  for (const f of [early, full, late]) {
    const layer = f['ys2-rim'], nuclei = f['ys2-nuclei'];
    expect(nuclei.id).toBe(layer.id);
    expect(nuclei.groups).toEqual(layer.groups);
    // Both sides begin at the disc. No nucleus may outrun the lower edge.
    const minY = (m: Mesh) => Math.min(...m.pos.filter((_, i) => i % 3 === 1));
    expect(minY(nuclei.mesh)).toBeGreaterThan(minY(layer.mesh));
  }
});

it('keeps both edges of each irregular membrane on its neck until separation', () => {
  for (const progress of [0.65, 0.76, 0.84]) {
    const f = frame(progress);
    for (let i = 0; i < 3; i++) {
      const neck = f['cyst-neck-' + i].mesh;
      const wall = f[i ? 'cysts-' + i : 'cysts'].mesh;
      const rim = f['cyst-rim-' + i].mesh;
      // The final neck row meets the first outer wall row at both cut edges.
      for (const side of [0, 1]) {
        const edge = point(rim, side * rim.pos.length / 6);
        expect(point(neck, 8 * 13 + side * 12)).toEqual(edge);
        expect(point(wall, side * 16)).toEqual(edge);
      }
    }
  }
});
