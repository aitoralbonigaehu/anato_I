import { expect, it } from 'vitest';
import { DC, DP0, discModel } from '@/components/scenes/week3/disc-model';

const frame = (flow: number, endo: number, meso: number) =>
  discModel({ ...DP0, streak: 1, groove: 1, bottle: 1, flow, endo, meso });

it.each(['endo', 'meso'] as const)('keeps the %s leaders on screen from surface to layer', wave => {
  const meso = wave === 'meso';
  const frames = Array.from({ length: 101 }, (_, i) => meso
    ? frame(0.75 + i / 400, 1, (i + 1) / 101)
    : frame(Math.min(0.45, (i + 1) * 0.015), Math.max(0, i - 30) / 70, 0));
  for (const side of [-1, 1]) {
    const key = `${meso ? 'me' : 'en'}-${side}-0`;
    const cells = frames.map(({ items }) => items.find(cell => cell.key === key)!);
    const points = frames.map(({ pts }) => pts[`${wave}-front-${side}`]);
    expect(cells[0].id).toBe('epiblastoa');
    expect(points[0][0] * side).toBeGreaterThan(0.35);
    expect(points[0][1]).toBeGreaterThan(0.12);
    const bottle = meso ? 21 : 29;
    expect(points[bottle][0] * side).toBeCloseTo(0.024);
    expect(cells[bottle].matrix![5]).toBeGreaterThan(2 * cells[0].matrix![5]);
    points.forEach(([x, y, z], i) => {
      const matrix = cells[i].matrix!;
      expect(matrix[12]).toBeCloseTo(x);
      expect(matrix[13]).toBeCloseTo(y);
      expect(matrix[14] + 0.021).toBeCloseTo(z);
      if (meso) expect(y).toBeGreaterThan(0);
      if (i) {
        const [px, py, pz] = points[i - 1];
        expect(Math.hypot(x - px, y - py, z - pz)).toBeLessThan(0.05);
      }
    });
    expect(cells[100].id).toBe(meso ? 'mesodermo-intraenbrionarioa' : 'endodermoa');
    expect(cells[100].color).toBe(DC[wave]);
    expect(points[100][1]).toBeLessThan(frames[100].pts.epiblastoa[1]);
    if (!meso) expect(points[100][1]).toBeCloseTo(frames[100].pts.hipoblastoa[1]);
  }
});
