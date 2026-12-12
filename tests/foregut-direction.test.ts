import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it } from 'vitest';
import { poseAt, type StageSpec } from '@/components/scenes/week14/common';
import { Gallbladder3D, Liver3D, PancreasDucts3D } from '@/components/scenes/week14/Foregut3D';
import { duodenumLine, FC, foreModel, pancreaticDucts, type ForeOpts, type ForePose } from '@/components/scenes/week14/foregut-model';
import { dot, len, mix3, norm, project, sub, viewOf, type V3 } from '@/lib/three-d/math';

type Spec = StageSpec<ForePose, ForeOpts>;
const frame = (spec: Spec, t: number) => {
  const { pose, opts } = poseAt(spec, t);
  const { items, pts } = foreModel(pose, opts);
  return { pose, pts, item: (key: string) => items.find(i => i.key === key) };
};

it('dissolves the location reference in place and grows the hepatic bud from the gut into the septum', () => {
  const liver = (t: number) => frame(Liver3D.spec as Spec, t);
  const start = liver(0.19), early = liver(0.23);
  expect(start.item('livbud')).toBeUndefined();
  expect(early.item('liver')!.mesh).toBe(start.item('liver')!.mesh);
  expect(early.item('liver')!.opacity).toBeLessThan(start.item('liver')!.opacity!);
  const dl = duodenumLine(start.pose);
  const root = mix3(dl[12], dl[23], 0.6);
  let distance = 0;
  for (const t of [0.215, 0.23, 0.25, 0.27, 0.29, 0.31, 0.345]) {
    const { item, pts } = liver(t);
    const stem = item('livbud')!.mesh;
    expect(stem.pos.every(Number.isFinite) && stem.nrm.every(Number.isFinite)).toBe(true);
    const next = len(sub(pts['gibel-hastapena'], root));
    expect(next).toBeGreaterThan(distance);
    distance = next;
  }
  expect(distance).toBeGreaterThan(0.8);
  expect(liver(0.27).item('lb0')).toBeUndefined();
  expect(liver(0.345).item('lb0')).toBeDefined();
  expect(liver(0.345).item('liver')).toBeUndefined();
  expect(liver(0.23).pts).toEqual(early.pts);
});

it('keeps every cystic duct ring in order and the moving tip inside the gallbladder', () => {
  const bile = (t: number) => frame(Gallbladder3D.spec as Spec, t);
  const end = bile(0.28);
  const axis = norm(sub(end.pts['behazun-xixkua'], end.pts['hodi-zistikoa']));
  const depths = (pos: Float32Array) => Array.from({ length: pos.length / 3 }, (_, i) =>
    dot([pos[3 * i], pos[3 * i + 1], pos[3 * i + 2]], axis));
  let previous = -Infinity;
  for (const t of [0.06, 0.08, 0.1, 0.12, 0.14, 0.16, 0.18, 0.2, 0.26]) {
    const { item } = bile(t);
    const duct = depths(item('cystic')!.mesh.pos);
    // One vertex per ten-sided ring, including the rounded caps.
    const rings = duct.filter((_, i) => i % 10 === 0);
    expect(rings).toEqual([...rings].sort((a, b) => a - b));
    const tip = Math.max(...duct) - 0.03;
    expect(tip).toBeGreaterThanOrEqual(previous);
    previous = tip;
    if (t >= 0.1) {
      const sac = depths(item('gall')!.mesh.pos);
      expect(Math.min(...sac)).toBeLessThan(tip);
      expect(Math.max(...sac)).toBeGreaterThan(tip);
    }
  }
});

it('traces Wirsung across the junction, then Santorini from it to the other papilla on the same tubes', () => {
  const spec = PancreasDucts3D.spec as Spec;
  const view = viewOf(spec.steps[1].cam);
  const at = (p: V3) => project(view, p);
  const trace = (t: number) => {
    const { pose, pts, item } = frame(spec, t);
    return { item, html: renderToStaticMarkup(spec.over!(t, at, pose, pts)) };
  };
  const marker = (p: V3) => `translate(${at(p).x} ${at(p).y})`;
  const dl = duodenumLine(spec.pose);
  const { wir, san, fork } = pancreaticDucts(dl);
  expect(wir[fork]).toEqual(san[0]);
  expect(len(sub(wir.at(-1)!, dl[23]))).toBeLessThan(1e-6);
  expect(len(sub(san.at(-1)!, dl[18]))).toBeLessThan(1e-6);
  const dorsal = trace(0.24), main = trace(0.33), accessory = trace(0.52);
  expect(dorsal.html).toContain(FC.pancD);
  expect(dorsal.html).not.toContain(FC.pancV);
  expect(main.html).toContain(FC.pancV);
  expect(main.html).toContain(marker(wir.at(-1)!));
  expect(trace(0.39).html).toContain(marker(san[0]));
  expect(accessory.html).toContain(marker(san.at(-1)!));
  for (const key of ['wirsung', 'santorini']) expect(dorsal.item(key)!.mesh).toBe(accessory.item(key)!.mesh);
  expect(trace(0.56).html).toBe('');
  expect(trace(0.24).html).toBe(dorsal.html);
});
