import { expect, it } from 'vitest';
import { conceptusModel, CP0 } from '@/components/scenes/week1/conceptus-model';
import { implantModel, IP0 } from '@/components/scenes/week2/implant-model';
import { discModel, DP0 } from '@/components/scenes/week3/disc-model';
import { foldModel, FP0, type FoldOpts, type FoldPose } from '@/components/scenes/week4/fold-model';
import { Neurulation3D } from '@/components/scenes/week4/Fold3D4';
import { NeurulationDorsal, NeurulationTransverse } from '@/components/scenes/week4/Neurulation';
import { poseAt, type StageSpec } from '@/components/scenes/week14/common';
import type { Mesh } from '@/lib/three-d/mesh';

/** Count connected surfaces, ignoring unused vertices. */
function components(mesh: Mesh) {
  const parent = Array.from({ length: mesh.pos.length / 3 }, (_, i) => i);
  const root = (i: number): number => {
    while (parent[i] !== i) i = parent[i];
    return i;
  };
  for (let i = 0; i < mesh.idx.length; i += 3) {
    const r = root(mesh.idx[i]);
    parent[root(mesh.idx[i + 1])] = r;
    parent[root(mesh.idx[i + 2])] = r;
  }
  return new Set(Array.from(mesh.idx, root)).size;
}

it('joins the fluid spaces on the visible cut and retraces the same topology on rewind', () => {
  const section = (fluid: number) => conceptusModel({
    ...CP0, gen: 5, compact: 1, mass: 1, polar: 0, zona: 0, cut: 1,
    fluid, blast: (fluid - 0.5) * 1.24,
  });
  const { items, pts } = section(0.5);
  const pockets = items.filter(i => i.key?.startsWith('pocket-'));
  expect(pockets.length).toBeGreaterThan(1);
  expect(pockets.some(i => Math.abs(i.matrix![12] - pts.blastozelea[0]) < 0.001 &&
    Math.abs(i.matrix![13] - pts.blastozelea[1]) < 0.001)).toBe(true);
  const field = (fluid: number) => section(fluid).items.find(i => i.key === 'fluid-section')!.mesh;
  const joining = field(0.55);
  expect(components(joining)).toBeGreaterThan(1);
  expect(components(field(1))).toBe(1);
  expect(field(0.55)).toBe(joining);
});

it('extends a cellular column outward from a fixed base and keeps the sheath outside the core', () => {
  const section = (villi: number) => implantModel({ ...IP0, split: 1, day: 12.2, villi });
  const early = section(0.2), late = section(1);
  const base = early.pts['villus-base'];
  expect(late.pts['villus-base']).toEqual(base);
  const distance = ({ pts }: typeof late) => Math.hypot(
    pts['biloxka-primarioa'][0] - base[0], pts['biloxka-primarioa'][1] - base[1]);
  expect(distance(late)).toBeGreaterThan(distance(early));
  const cells = ({ items }: typeof late) => components(items.find(i => i.key === 'villi-core')!.mesh);
  expect(cells(late)).toBeGreaterThan(cells(early));
  const [x, y] = late.pts['villus-x'];
  const radius = ([px, py]: readonly number[]) => Math.hypot(px - x, py - y);
  const edge = radius(late.pts['villus-x-syn']);
  const core = late.items.find(i => i.key === 'villi-x-cyto')!.mesh.pos;
  const r = [];
  for (let i = 0; i < core.length; i += 3) r.push(radius([core[i], core[i + 1]]));
  expect(Math.max(...r.filter(d => d < 0.2))).toBeLessThan(edge);
});

it('moves the first hypoblast cell aside and changes which tissue occupies the midline', () => {
  const at = (endo: number) => discModel({ ...DP0, streak: 1, groove: 1, endo });
  const before = at(0), after = at(1);
  for (const side of [-1, 1]) {
    const key = `hypo-front-${side}`;
    expect(before.pts[key]).toEqual(after.pts[`hypo-start-${side}`]);
    expect(after.pts[key][1]).toBeCloseTo(after.pts[`endo-front-${side}`][1]);
    expect(side * after.pts[key][0]).toBeGreaterThan(side * after.pts[`endo-front-${side}`][0]);
  }
  const cut = after.items.filter(i => i.key?.startsWith('face-hyp'));
  for (const { mesh } of cut) {
    expect(mesh.pos.every((v, i) => i % 3 !== 0 || Math.abs(v) > 0.01)).toBe(true);
  }
  expect(after.items.find(i => i.key === 'face-endo')?.id).toBe('endodermoa');
});

it('keeps the caudal opening through rostral closure, on one clock in all three views', () => {
  const section = (t: number) => {
    const frame = poseAt(Neurulation3D.spec as StageSpec<FoldPose, FoldOpts>, t);
    const { pts } = foldModel(frame.pose, frame.opts);
    const gap = (end: string) => 2 * pts[`pore-${end}-20`][0];
    return [gap('cranial'), gap('caudal')];
  };
  const open = section(.92), first = section(.95), last = section(.995);
  expect(open[0]).toBeGreaterThan(.01);
  expect(open[1]).toBeGreaterThan(.01);
  expect(first[0]).toBeCloseTo(0, 5);
  expect(first[1]).toBeGreaterThan(.01);
  expect(last[0]).toBeCloseTo(0, 5);
  expect(last[1]).toBeCloseTo(0, 5);
  expect(section(.92)).toEqual(open);
  for (const scene of [Neurulation3D, NeurulationTransverse, NeurulationDorsal]) {
    expect(scene.modelDay(.95)).toBeCloseTo(25);
    expect(scene.modelDay(.995)).toBeCloseTo(28);
  }
});

it('keeps the neural tube beneath the skin and traces both branches to actual crest cells', () => {
  const { items, pts } = foldModel({ ...FP0, head: 0.3, tail: 0.24, lat: 0.34, neu: 0.82,
    som: 0.7, near: 0, far: 0, crest: 1 }, { plate: true });
  const dorsal = pts['crest-dorsal-10'], ventral = pts['crest-ventral-10'];
  expect(dorsal[0]).toBeGreaterThan(Math.abs(pts.somitak[0]));
  expect(ventral[0]).toBeLessThan(Math.abs(pts.somitak[0]));
  expect(ventral[1]).toBeLessThan(dorsal[1]);
  for (const tip of [dorsal, ventral]) {
    expect(items.some(i => i.id === 'gandor-neurala' &&
      tip.every((v, j) => Math.abs(i.matrix![12 + j] - v) < 1e-5))).toBe(true);
  }
  const roof = items.find(i => i.key === 'tn-neu')!.mesh.pos.filter((_, i) => i % 3 === 1);
  const somite = items.find(i => i.key === 'tf-som')!.mesh.pos.filter((_, i) => i % 3 === 1);
  const overSomite = Array.from({ length: 11 }, (_, i) => pts[`crest-dorsal-${i}`])
    .sort((a, b) => Math.abs(a[0] + pts.somitak[0]) - Math.abs(b[0] + pts.somitak[0]))[0];
  expect(overSomite[1]).toBeGreaterThan(Math.max(...somite));
  const skin = items.find(i => i.key === 'tn-ecto')!.mesh.pos;
  expect(Math.max(...roof)).toBeLessThan(pts['crest-dorsal-0'][1]);
  expect(pts['crest-dorsal-0'][1]).toBeLessThan(Math.min(skin[1], skin[4]));
});
