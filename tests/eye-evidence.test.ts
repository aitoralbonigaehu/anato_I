import { describe, expect, it } from 'vitest';
import { GLOBE0, globeModel } from '@/components/scenes/week24/globe-model';
import { retinalPoint, retinalVessels } from '@/components/scenes/week24/fundus';
import { STALK0, stalkFibres, stalkModel } from '@/components/scenes/week24/stalk-model';

describe('22. Begia · sections of the eye and optic nerve', () => {
  it('reveals branches only after the trunk has entered the eye and keeps them against the retina', () => {
    for (const side of [1, -1] as const) {
      const early = retinalVessels(side, 0.3, 0).parts!.mesh;
      const full = retinalVessels(side, 1, 0).parts!.mesh;
      expect(full.idx.length).toBeGreaterThan(early.idx.length);
      let minimum = Infinity, maximum = 0, depth = 0;
      for (let i = 0; i < full.pos.length; i += 3) {
        const [x, y, z] = full.pos.subarray(i, i + 3);
        if (x < 0.08) continue;
        const r = Math.hypot(x, y, z);
        minimum = Math.min(minimum, r);
        maximum = Math.max(maximum, r);
        depth = Math.max(depth, x);
      }
      expect(depth).toBeGreaterThan(0.5);
      expect(minimum).toBeGreaterThan(0.89);
      expect(maximum).toBeLessThan(0.96);
    }
  });

  it('lifts only the superior patch, preserves its thickness and keeps the cut facing the viewer', () => {
    const globe = (detach: number) => globeModel({ ...GLOBE0, detach, central: 1 }, {});
    const before = globe(0);
    expect(before.items.some(it => it.key === 'detached')).toBe(false);
    for (const k of [0.25, 0.5, 1]) {
      const { items, pts } = globe(k);
      for (const key of ['pigment', 'choroid', 'sclera', 'crv']) {
        expect(items.find(it => it.key === key)!.mesh).toBe(before.items.find(it => it.key === key)!.mesh);
      }
      const anchor = pts['erretinaren-desprendimendua'];
      expect(Math.hypot(...anchor)).toBeCloseTo(0.985 - 0.18 * k, 5);
      expect(retinalPoint([0, -0.9, -0.4], k)).toEqual([0, -0.9, -0.4]);
      const depth = (radius: number) => Math.hypot(...retinalPoint([0, radius * Math.sin(1.13), -radius * Math.cos(1.13)], k));
      expect(depth(1.025) - depth(0.945)).toBeCloseTo(0.08, 5);
      const { idx, pos, nrm } = items.find(it => it.key === 'detached')!.mesh;
      let faces = 0;
      for (let j = 0; j < idx.length; j += 3) {
        const a = 3 * idx[j], b = 3 * idx[j + 1], c = 3 * idx[j + 2];
        if (nrm[a] > -0.99999) continue;
        const nx = (pos[b + 1] - pos[a + 1]) * (pos[c + 2] - pos[a + 2])
          - (pos[b + 2] - pos[a + 2]) * (pos[c + 1] - pos[a + 1]);
        expect(nx).toBeLessThanOrEqual(0);
        faces++;
      }
      expect(faces).toBeGreaterThan(0);
    }
  });

  it('recruits axons without moving earlier fibres or occupying either vascular channel', () => {
    const early = stalkFibres(0.05, 0, 1);
    expect(early.some(f => f.u < 0)).toBe(true);
    expect(early.some(f => f.u > 0)).toBe(true);
    let previous = early;
    for (const fuse of [0, 0.25, 0.5, 0.75, 1]) {
      const fibres = stalkFibres(0.5 + 0.5 * fuse, fuse, 1 - fuse);
      expect(fibres.length).toBeGreaterThan(previous.length);
      expect(previous.every(p => fibres.some(f => f.u === p.u && f.v === p.v))).toBe(true);
      for (const { u, v, radius } of fibres) {
        expect(Math.hypot(u + 0.11 * fuse, v + 0.38 - 0.26 * fuse)).toBeGreaterThan(radius + 0.13);
        expect(Math.hypot(u - 0.13, v + 0.1)).toBeGreaterThan(radius + 0.12);
      }
      previous = fibres;
    }
  });

  it('closes the lumen and reuses the arterial track beside the vein', () => {
    const stalk = (central: number) => stalkModel({ ...STALK0, fuse: 1, fis: 0, axons: 1, hyal: 1 - central, central }, {});
    const before = stalk(0), after = stalk(1);
    expect(after.pts['erretinaren-erdiko-arteria']).toEqual(before.pts['arteria-hialoidea']);
    expect(after.pts['erretinaren-erdiko-zaina']).toBeDefined();
    expect(after.items.some(it => ['fis', 'lumen', 'hyal'].includes(it.key))).toBe(false);
    expect(stalk(0.5).items.filter(it => ['cra', 'hyal'].includes(it.key))).toHaveLength(1);
  });
});
