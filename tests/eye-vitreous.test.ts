import { expect, it } from 'vitest';
import { GLOBE0, globeModel } from '@/components/scenes/week24/globe-model';

it('keeps the vitreous cut continuous and facing out as the retina detaches', () => {
  let previousArea = Infinity;
  let originalRim: Set<string> | undefined;
  for (let step = 0; step <= 8; step++) {
    const { items } = globeModel({ ...GLOBE0, detach: step / 8 }, {});
    const { pos, nrm, idx } = items.find(it => it.key === 'vit')!.mesh;
    let area = 0;
    const rim = new Set<string>();
    for (let i = 0; i < idx.length; i += 3) {
      const a = 3 * idx[i], b = 3 * idx[i + 1], c = 3 * idx[i + 2];
      if (nrm[a] > -0.99999 || pos[a + 1] + pos[b + 1] + pos[c + 1] <= 0) continue;
      const twiceArea = (pos[b + 2] - pos[a + 2]) * (pos[c + 1] - pos[a + 1])
        - (pos[b + 1] - pos[a + 1]) * (pos[c + 2] - pos[a + 2]);
      expect(twiceArea).toBeGreaterThanOrEqual(0);
      area += twiceArea / 2;
      // Interior edges cancel in pairs. Only the original cut rim should remain.
      for (const [u, v] of [[a, b], [b, c], [c, a]]) {
        if (!rim.delete(`${v}:${u}`)) rim.add(`${u}:${v}`);
      }
    }
    originalRim ??= rim;
    expect(rim).toEqual(originalRim);
    expect(area).toBeGreaterThan(0);
    expect(area).toBeLessThan(previousArea);
    previousArea = area;
  }
});
