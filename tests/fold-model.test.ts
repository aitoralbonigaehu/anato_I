import { describe, expect, it } from 'vitest';
import { FP0, GONE, WHOLE, foldModel, type FoldPose } from '@/components/scenes/week4/fold-model';
import type { V3 } from '@/lib/three-d/math';
import { seenAt } from '@/lib/three-d/occlusion';

/**
 * Topic 4's folding body: every face turned the way it is lit (a face turned round is drawn black or not at all),
 * no broken numbers at any moment, and a sliding cut that leaves the sheets it does not touch as they were.
 */
const fold = (k: number): Partial<FoldPose> => ({ head: k, tail: k, lat: k, neu: k, som: k });
const POSES: [string, Partial<FoldPose>][] = [
  ['flat disc', {}],
  ...[0.25, 0.5, 0.75, 1].flatMap((k): [string, Partial<FoldPose>][] => [
    [`whole ${k}`, fold(k)],
    [`sagittal ${k}`, { ...fold(k), near: GONE }],
    [`transverse ${k}`, { ...fold(k), near: 0.02, far: 0.02 }],
    [`both cuts ${k}`, { ...fold(k), near: 0, far: WHOLE, amn: 0.3 }],
  ]),
  ['mouth and anal pits', { ...fold(1), near: GONE, pits: 1, ves: 0.8 }],
  ['glass body', { ...fold(1), glass: 1, ves: 1 }],
];

describe('topic 4: the folding body', () => {
  for (const plate of [false, true])
    it.each(POSES)(`%s${plate ? ' (neural plate named)' : ''}`, (_, p) => {
      const { items, pts } = foldModel({ ...FP0, ...p }, { plate });
      const bad: string[] = [];
      for (const it of items)
        for (const m of [it.mesh, it.hit]) {
          if (!m) continue;
          if (![...m.pos, ...m.nrm].every(Number.isFinite)) bad.push(`${it.key}: NaN`);
          let area = 0, turned = 0;
          for (let t = 0; t < m.idx.length; t += 3) {
            const [a, b, c] = [m.idx[t] * 3, m.idx[t + 1] * 3, m.idx[t + 2] * 3];
            const u = [0, 1, 2].map((k) => m.pos[b + k] - m.pos[a + k]), v = [0, 1, 2].map((k) => m.pos[c + k] - m.pos[a + k]);
            const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
            const l = Math.hypot(...n);
            area += l;
            if (n.reduce((s, x, k) => s + x * (m.nrm[a + k] + m.nrm[b + k] + m.nrm[c + k]), 0) < 0) turned += l;
          }
          // A bag's outer coat tucks in on itself where it meets the disc's edge, out of sight.
          if (turned > (it.key.endsWith('-out') ? 0.08 : 0.03) * area) bad.push(`${it.key}: ${Math.round((100 * turned) / area)}% turned round`);
        }
      for (const [id, q] of Object.entries(pts)) if (!q.every(Number.isFinite)) bad.push(`name ${id}: NaN`);
      expect(bad).toEqual([]);
    });

  it.each([0.05, 0.15, 0.3, 0.4, 0.5, 0.6, 0.75, 0.9, 1])('folded %s: the whole body is inside the amnion', (k) => {
    const { items } = foldModel({ ...FP0, ...fold(k) });
    const out = new Set<string>();
    // From in front, behind, the side and above, nothing of the body shows in front of the bag.
    for (const eye of [[0, 3, -9], [0, 3, 9], [-9, 3, 0], [-6, 4, -6], [-1, 10, 0]] as V3[])
      for (const it of items.filter((i) => /^(wall|neu-)/.test(i.key)))
        for (let i = 0; i < it.mesh.pos.length; i += 3 * 17) {
          // Where the bag is joined to the body's edge they touch.
          if (Math.abs(it.mesh.uv[(i / 3) * 2] - 0.5) > 0.48) continue;
          const p: V3 = [it.mesh.pos[i], it.mesh.pos[i + 1], it.mesh.pos[i + 2]];
          const seen = seenAt(items, eye, p);
          if (seen && /^(wall|neu-)/.test(seen.key)) out.add(`${seen.key} from ${eye}`);
        }
    expect([...out]).toEqual([]);
  });

  it('a sliding cut keeps the sheets it does not touch', () => {
    const at = (near: number) => new Map(foldModel({ ...FP0, ...fold(0.8), near }).items.map((i) => [i.key, i.mesh]));
    const a = at(0.3), b = at(0.34);
    expect(b.get('wall')).not.toBe(a.get('wall'));
    expect(b.get('gut-aurreko-hestea')).toBe(a.get('gut-aurreko-hestea'));
  });
});
