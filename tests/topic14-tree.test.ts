import { describe, expect, it } from 'vitest';
import { poseAt, type StageSpec } from '@/components/scenes/week14/common';
import { Acinus3D, S25, SEG_TREE, Tree3D } from '@/components/scenes/week14/Lung3D';
import { LOBES, TP0, segmentalBronchi, treeModel, type TreeOpts, type TreePose } from '@/components/scenes/week14/tree-model';
import { week14 } from '@/content/weeks/week14';

const spec = Tree3D.spec as StageSpec<TreePose, TreeOpts>;

describe('topic 14: the bronchial tree', () => {
  it('keeps every mesh finite, opaque and within budget', () => {
    for (let t = 0; t <= 1; t += 0.02) {
      const { items, pts } = treeModel(poseAt(spec, t).pose);
      expect(items.reduce((n, i) => n + i.mesh.idx.length / 3, 0), `t=${t}`).toBeLessThan(80000);
      for (const i of items) {
        expect(i.mesh.pos.every(Number.isFinite) && i.mesh.nrm.every(Number.isFinite), `${i.key} t=${t}`).toBe(true);
        expect((i.opacity ?? 1) * (i.show ?? 1), i.key).toBe(1);
        if (i.matrix) expect([...i.matrix].every(Number.isFinite), i.key).toBe(true);
      }
      for (const [id, p] of Object.entries(pts)) expect(p.every(Number.isFinite), id).toBe(true);
    }
  });

  it('has 3 secondary bronchi on the right and 2 on the left, each with its lobe', () => {
    expect(LOBES.filter((l) => l.side < 0).length).toBe(3);
    expect(LOBES.filter((l) => l.side > 0).length).toBe(2);
    // The embryo's right is −x: the right lobes' bronchi end there.
    for (const l of LOBES) expect(Math.sign(l.end[0])).toBe(l.side);
    const { items } = treeModel({ ...TP0, bud: 1, primary: 1, secondary: 1, lobes: 1 });
    expect(items.filter((i) => i.key.startsWith('tree-lobe-R')).length).toBe(3);
    expect(items.filter((i) => i.key.startsWith('tree-lobe-L')).length).toBe(2);
    expect(items.filter((i) => i.id === 'eskuineko-birika').length).toBe(6);
    expect(items.filter((i) => i.id === 'ezkerreko-birika').length).toBe(4);
  });

  it('has something to point at for every name a step ends with', () => {
    spec.steps.forEach((st, k) => {
      const { items, pts } = treeModel(poseAt(spec, (S25[k + 1] ?? 1) - 0.001).pose);
      for (const name of st.names ?? []) {
        const n = typeof name === 'string' ? { id: name } : name;
        expect(pts[n.id], `${k}: ${n.id}`).toBeTruthy();
        expect(items.some((i) => i.id === n.id || i.groups?.includes(n.id)), `${k}: ${n.id}`).toBe(true);
      }
      for (const m of st.marks ?? []) if (typeof m.p === 'string') expect(pts[m.p], `${k}: ${m.p}`).toBeTruthy();
    });
  });

  it('keeps the steps on the stage’s own times', () => {
    expect(week14.stages.find((s) => s.id === 'arnas-zuhaitza')!.beats.map((b) => b.at)).toEqual([...S25]);
    expect(spec.steps.length).toBe(S25.length);
  });
  it('lands the passage into the alveoli on a segmental bronchus of the right lower lobe', () => {
    // SEG_TREE is where albeoloak's model sits in the tree (spec26 site): on a built segmental bronchus's axis.
    const d = Math.min(...segmentalBronchi().flatMap((b) => b.line.map((p) => Math.hypot(p[0] - SEG_TREE[0], p[1] - SEG_TREE[1], p[2] - SEG_TREE[2]))));
    expect(d).toBeLessThan(0.02);
    expect(SEG_TREE[0]).toBeLessThan(0); // the embryo's right
    expect(SEG_TREE[1]).toBeLessThan(-0.2); // below the oblique fissure: the lower lobe
    expect((Acinus3D.spec as StageSpec<unknown, never>).site?.key).toBe('acinus14');
  });
});
