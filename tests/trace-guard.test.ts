import { describe, expect, test } from 'vitest';
import { contourLoops, traceLoops, traceMirrored, type F2 } from '@/lib/three-d/profile';

type P2 = [number, number];
import { both, cut, ell, circ, path2, shell } from '@/components/scenes/week23/kit';
import { oticModel, OTIC0 } from '@/components/scenes/week23/otic-model';
import { auricleModel, AURICLE0 } from '@/components/scenes/week23/auricle-model';

/**
 * Topics 21–22's outlines are traced by `traceLoops` (hierarchical, pruned) instead of the plain `contourLoops`:
 * it must give the same shapes, and a played frame of the ear's section must stay cheap (before: up to 371 ms a
 * model, and the picture moved in visible steps). Fields must be distance-like (slope ≤ ~1), never step functions.
 */

const area = (loops: P2[][]) => loops.reduce((s, l) => s + l.reduce((a, p, i) => a + (p[0] * l[(i + 1) % l.length][1] - l[(i + 1) % l.length][0] * p[1]), 0) / 2, 0);
const LO: P2 = [-3.1, -2.4], HI: P2 = [3.1, 2.7];

describe('trace guard: traceLoops equals contourLoops', () => {
  const FIELDS: [string, F2][] = [
    ['ellipse', ell(0, 0.1, 2.85, 2.35)],
    ['ring', shell(circ(0.3, 0.2, 1.1), 0.14)],
    ['cut pair', cut(ell(0, 0, 2.6, 2), both(circ(-1.3, 0.2, 0.5)))],
    ['path', path2([[-2.5, -1], [-1, -1.1], [0.4, -0.9]], 0.2)],
  ];
  for (const [name, f] of FIELDS)
    test(name, () => {
      const a = area(contourLoops(f, LO, HI, 0.02)), b = area(traceLoops(f, LO, HI, 0.02));
      expect(Math.abs(a - b)).toBeLessThan(Math.abs(a) * 0.004 + 1e-3);
    });
  test('mirrored trace of a symmetric region equals its whole trace', () => {
    const f = both(ell(-1.4, 0.3, 0.9, 0.6));
    const a = area(traceLoops(f, LO, HI, 0.02)), b = area(traceMirrored(f, LO, HI, 0.02));
    expect(Math.abs(a - b)).toBeLessThan(Math.abs(a) * 0.006 + 1e-3);
  });
});

describe('trace guard: the ear section and the auricle play cheaply', () => {
  test('otic section, every pose moving at once', () => {
    const t0 = performance.now();
    const N = 40;
    for (let i = 0; i < N; i++) {
      const k = (i + 0.37) / N;
      oticModel({ ...OTIC0, pit: 3 * k, cav: 2 * k, meat: k, oss: 2 * k, gang: k, lab: k > 0.8 ? k : 0, plug: k * 0.5, memb: k > 0.6 ? 1 : 0 }, {});
    }
    expect((performance.now() - t0) / N).toBeLessThan(90);
  });
  test('auricle, folding', () => {
    const t0 = performance.now();
    const N = 30;
    for (let i = 0; i < N; i++) auricleModel({ ...AURICLE0, hill: 1, fold: (i + 0.3) / N, vary: (i % 5) / 5 }, {});
    expect((performance.now() - t0) / N).toBeLessThan(60);
  });
});
