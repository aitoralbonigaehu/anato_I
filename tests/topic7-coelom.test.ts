import { describe, expect, it } from 'vitest';
import { COELOM, Coelom3D, sliced } from '@/components/scenes/week7/Coelom3D';
import { PERITO, Peritoneum3D, staged } from '@/components/scenes/week7/Peritoneum3D';
import { CO0, coelomModel, type CoelomPose } from '@/components/scenes/week7/coelom-model';
import { peritoneumModel, type PeritoPose } from '@/components/scenes/week7/peritoneum-model';
import { Septum3D } from '@/components/scenes/week7/Trunk3D';
import { poseAt } from '@/components/scenes/week14/common';
import { week7 } from '@/content/weeks/week7';
import type { V3 } from '@/lib/three-d/math';

/** Topic 7's first stage and its peritoneum, in 3D: one slice that folds shut, becomes the trunk, and holds the abdomen. */
type Model = ReturnType<typeof peritoneumModel>;
const coelomAt = (t: number): Model => coelomModel(sliced(poseAt(COELOM, t).pose as CoelomPose));
const peritoAt = (t: number): Model => peritoneumModel(staged(poseAt(PERITO, t).pose as PeritoPose));
const STAGES = [['zeloma', Coelom3D, COELOM.S, coelomAt], ['peritoneo-barrunbea', Peritoneum3D, PERITO.S, peritoAt]] as const;
const stageOf = (id: string) => week7.stages.find((s) => s.id === id)!;
const gap = (a: V3, b: V3) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);

describe('topic 7: from the disc to the trunk, and the peritoneum', () => {
  for (const [id, scene, S, at] of STAGES) {
    it(`${id}: no broken numbers on the way, and light enough to rebuild while it plays`, () => {
      for (let t = 0; t <= 1.0001; t += 0.0125) {
        const m = at(t);
        let tris = 0;
        for (const it of m.items) {
          const where = `${it.key} at ${t.toFixed(3)}`;
          expect(it.mesh.pos.every(Number.isFinite), `${where}: positions`).toBe(true);
          expect(it.mesh.nrm.every(Number.isFinite), `${where}: normals`).toBe(true);
          expect(it.mesh.idx.every((i) => i < it.mesh.pos.length / 3), `${where}: indices`).toBe(true);
          tris += it.mesh.idx.length / 3;
        }
        for (const [k, p] of Object.entries(m.pts)) expect(p.every(Number.isFinite), `${k} at ${t.toFixed(3)}: point`).toBe(true);
        expect(tris).toBeLessThan(40000);
      }
    });

    it(`${id}: one 3D view from its first step to its last, on the stage's own steps`, () => {
      const stage = stageOf(id);
      expect(stage.views[0]).toMatchObject({ id: '3d', scene });
      expect(stage.beats.map((b) => b.at)).toEqual([...S]);
      for (const b of stage.beats) expect(b.view ?? '3d').toBe('3d');
    });
  }

  it('the coelom is open to the chorionic cavity until the sides meet, then shut off', () => {
    const open = coelomModel({ ...CO0, split: 1, fold: 0.24 }).pts, shut = coelomModel({ ...CO0, split: 1, fold: 0.9, shut: 1 }).pts;
    expect(open.gate[0]).toBeGreaterThan(0.7);
    // The two edges have met at the front, on the midline.
    expect(Math.abs(shut.edge[0])).toBeLessThan(0.02);
    expect(shut.edge[2]).toBeGreaterThan(0.6);
  });

  it('ends on the picture the septum starts from', () => {
    const end = poseAt(COELOM, 1).pose as unknown as Record<string, number>;
    const { spec } = Septum3D as unknown as { spec: { pose: Record<string, number>; steps: { cam: unknown }[] } };
    for (const [k, v] of Object.entries(spec.pose)) expect(end[k], k).toBeCloseTo(v, 6);
    expect(COELOM.steps.at(-1)!.cam).toEqual(spec.steps[0].cam);
  });

  it('shares the topic’s camera, and never shows a disc as tall as the trunk when one is run on into it', () => {
    const { spec } = Septum3D as unknown as { spec: { site: { key: string } } };
    expect(COELOM.site!.key).toBe(spec.site.key);
    const back = sliced({ ...(poseAt(COELOM, 0).pose as CoelomPose), tb: 1.12, tf: 0.1, bb: -1.15, bf: -0.1 });
    expect(back.tb - back.bb).toBeLessThan(0.3);
    // The abdomen is another model (a section), so the trunk's pose does not run on into it.
    expect(PERITO.site!.key).not.toBe(spec.site.key);
    expect(PERITO.site!.cut).toHaveLength(1);
  });

  it('kidneys and great vessels stay where they are; the colons hang in the cavity, then lie on the back wall', () => {
    const [hang, fused] = [peritoAt(PERITO.S[4] - 0.001).pts, peritoAt(PERITO.S[6]).pts];
    for (const id of ['giltzurruna', 'aorta', 'beheko-kaba-zaina']) expect(gap(hang[id], fused[id]), id).toBeLessThan(0.01);
    for (const id of ['goranzko-kolona', 'beheranzko-kolona']) expect(fused[id][2], id).toBeLessThan(hang[id][2] - 0.15);
    // The ascending colon on the embryo's right, the descending one on its left; the vena cava right of the aorta.
    expect(hang['goranzko-kolona'][0]).toBeLessThan(0);
    expect(hang['beheranzko-kolona'][0]).toBeGreaterThan(0);
    expect(hang['beheko-kaba-zaina'][0]).toBeLessThan(hang.aorta[0]);
  });

  it('the colons are inside organs until they fuse, and behind ones after', () => {
    const groups = (m: Model) => m.items.find((i) => i.id === 'goranzko-kolona')!.groups;
    expect(groups(peritoAt(PERITO.S[5]))).toEqual(['peritoneo-barruko-egiturak']);
    expect(groups(peritoAt(1))).toEqual(['peritoneo-atzeko-egiturak']);
  });
});
