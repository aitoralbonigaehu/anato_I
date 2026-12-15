import { describe, expect, it } from 'vitest';
import { poseAt, type StageSpec } from '@/components/scenes/week14/common';
import { Acinus3D, S26 } from '@/components/scenes/week14/Lung3D';
import { acinusModel, AP0, HERO, type AcinusOpts, type AcinusPose } from '@/components/scenes/week14/acinus-model';
import { week14 } from '@/content/weeks/week14';

const spec = Acinus3D.spec as StageSpec<AcinusPose, AcinusOpts>;
const FULL: AcinusPose = { ...AP0, resp: 1, sacs: 1, caps: 1, open: 1, surf: 1 };
const of = (pose: AcinusPose, key: string) => acinusModel(pose).items.find((i) => i.key === `ac-${key}`);

describe('topic 14: bronchioles and alveoli', () => {
  it('keeps every mesh finite, opaque apart from the film, and within budget', () => {
    for (let t = 0; t <= 1; t += 0.02) {
      const { items, pts } = acinusModel(poseAt(spec, t).pose);
      expect(items.reduce((n, i) => n + i.mesh.idx.length / 3, 0), `t=${t}`).toBeLessThan(82000);
      for (const i of items) {
        expect(i.mesh.pos.every(Number.isFinite) && i.mesh.nrm.every(Number.isFinite), `${i.key} t=${t}`).toBe(true);
        if (i.key !== 'ac-coat') expect(i.opacity ?? 1, i.key).toBe(1);
      }
      for (const [id, p] of Object.entries(pts)) expect(p.every(Number.isFinite), id).toBe(true);
    }
  });

  it('has something to point at for every name a step ends with', () => {
    spec.steps.forEach((st, k) => {
      const { items, pts } = acinusModel(poseAt(spec, (S26[k + 1] ?? 1) - 0.001).pose);
      for (const name of st.names ?? []) {
        const n = typeof name === 'string' ? { id: name } : name;
        if ('until' in n && n.until) continue; // gone by the end
        expect(pts[n.id], `${k}: ${n.id}`).toBeTruthy();
        expect(items.some((i) => i.id === n.id), `${k}: ${n.id}`).toBe(true);
      }
    });
  });

  it('shows the notes’ order: no cartilage on the bronchioles, then the wall thins and the capillaries push in', () => {
    const plates = of(AP0, 'plates')!.mesh.pos;
    for (let i = 1; i < plates.length; i += 3) expect(plates[i]).toBeGreaterThan(2.6);
    expect(of(AP0, 'resp')).toBeUndefined();
    const nearest = (pose: AcinusPose) => {
      const p = of(pose, 'hcaps')!.mesh.pos;
      let m = 9;
      for (let i = 0; i < p.length; i += 3) m = Math.min(m, Math.hypot(p[i] - HERO[0], p[i + 1] - HERO[1], p[i + 2] - HERO[2]));
      return m;
    };
    expect(nearest({ ...FULL, mature: 1 })).toBeLessThan(nearest(FULL) - 0.02);
  });

  it('fills with fluid at birth and drains, and the surfactant stays', () => {
    expect(of({ ...FULL, mature: 1 }, 'fluid')).toBeUndefined();
    const size = (fluid: number) => Math.max(...[...of({ ...FULL, mature: 1, fluid }, 'fluid')!.mesh.pos].filter((_, i) => i % 3 === 0)) - HERO[0];
    expect(size(0.4)).toBeGreaterThan(size(0.8) * 1.4);
    expect(of({ ...FULL, mature: 1, fluid: 1 }, 'fluid')).toBeUndefined();
    expect(of({ ...FULL, mature: 1, fluid: 1 }, 'film')).toBeTruthy();
  });

  it('keeps the steps on the stage’s own times', () => {
    expect(week14.stages.find((s) => s.id === 'albeoloak')!.beats.map((b) => b.at)).toEqual([...S26]);
  });
});
