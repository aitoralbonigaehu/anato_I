import { expect, it } from 'vitest';
import { CUT_Z, DP0, discModel } from '@/components/scenes/week3/disc-model';

it('keeps the relief facing dorsally as the cut clips the last row', () => {
  for (const cut of [0, 0.3, 0.4, 0.9, 1]) {
    const { items } = discModel({ ...DP0, streak: 1, groove: 1, node: 1, cut });
    const { pos: p, idx } = items.find(item => item.key === 'epi-top')!.mesh;
    let minArea = Infinity;
    for (let i = 0; i < idx.length; i += 3) {
      const a = 3 * idx[i], b = 3 * idx[i + 1], c = 3 * idx[i + 2];
      const area = (p[b + 2] - p[a + 2]) * (p[c] - p[a]) - (p[b] - p[a]) * (p[c + 2] - p[a + 2]);
      minArea = Math.min(minArea, area);
    }
    expect(minArea).toBeGreaterThanOrEqual(0);
  }
});

it('resolves both lips above the floor of the groove on the cut itself', () => {
  const { items } = discModel({ ...DP0, streak: 1, groove: 1, node: 1 });
  const sheet = items.find(item => item.key === 'epi-top')!.mesh;
  const floor = items.find(item => item.key === 'groove')!.mesh;
  const height = (mesh: typeof sheet, x: number) => {
    let best = Infinity, y = NaN;
    for (let i = 0; i < mesh.pos.length; i += 3) {
      const d = Math.hypot(mesh.pos[i] - x, mesh.pos[i + 2] - CUT_Z);
      if (d < best) {
        best = d;
        y = mesh.pos[i + 1];
      }
    }
    expect(best).toBeLessThan(0.01);
    return y;
  };
  const mid = height(floor, 0);
  expect(mid).toBeGreaterThan(height(sheet, 0));
  for (const side of [-1, 1]) expect(height(sheet, side * 0.06) - mid).toBeGreaterThan(0.035);
});

it('shares the cut profiles and keeps the lower row selectable by its actual fate', () => {
  const { items } = discModel({ ...DP0, streak: 1, groove: 1, node: 1, bottle: 1, flow: 1, endo: 1, meso: 1, ecto: 1 });
  const columns = items.filter(item => /^epi-\d+$/.test(item.key) && Math.abs(item.matrix![12]) > 0.13);
  expect(columns.length).toBeGreaterThan(20);
  expect(new Set(columns.map(item => item.mesh)).size).toBeLessThanOrEqual(3);
  expect(columns.every(item => item.id === 'ektodermoa' && item.mesh.tint?.length === item.mesh.pos.length)).toBe(true);
  const lower = items.find(item => item.key === 'en-1-0')!;
  const lateral = items.find(item => item.key === 'hy-1-0')!;
  expect(lower.mesh).toBe(lateral.mesh);
  expect(lower.id).toBe('endodermoa');
  expect(lateral.id).toBe('hipoblastoa');
});
