import { expect, it } from 'vitest';
import { poseAt, type StageSpec } from '@/components/scenes/week14/common';
import { Hernia3D } from '@/components/scenes/week14/Midgut3D';
import { Stomach3D } from '@/components/scenes/week14/Foregut3D';
import type { ForeOpts, ForePose } from '@/components/scenes/week14/foregut-model';
import { loopRecapAngle } from '@/components/scenes/week14/LoopRotation';
import { midModel, returnPoint, type MidOpts, type MidPose } from '@/components/scenes/week14/midgut-model';
import { Acinus3D } from '@/components/scenes/week14/Lung3D';
import { acinusModel, type AcinusOpts, type AcinusPose } from '@/components/scenes/week14/acinus-model';

const abdomen = Hernia3D.spec as StageSpec<MidPose, MidOpts>;
const alveolus = Acinus3D.spec as StageSpec<AcinusPose, AcinusOpts>;

it('replays the two phases of the loop while the stomach keeps its final orientation', () => {
  const stomach = Stomach3D.spec as StageSpec<ForePose, ForeOpts>;
  const [start, end] = stomach.steps[4].study!;
  expect([start, 0.649, 0.652, end].map(loopRecapAngle)).toEqual([0, 90, 90, 270]);
  for (const t of [end, 0.66, 0.65, start]) {
    const { pose } = poseAt(stomach, t);
    expect([pose.rotL, pose.rotAP]).toEqual([1, 1]);
    expect(stomach.section!(t, pose, null)?.show).toBe(1);
  }
});

it('retains the jejunal focus, tube geometry and colours as the limbs acquire names', () => {
  const { pose, opts } = poseAt(abdomen, 0.4374);
  const pieces = (parts: number) => midModel({ ...pose, parts }, { ...opts, dim: { ids: ['jejunoa'], k: 1 } })
    .items.filter((it) => it.key.startsWith('mg-'));
  const before = pieces(0.499999), after = pieces(0.500001);
  expect(before.map((it) => it.key)).toEqual(after.map((it) => it.key));
  expect(after.filter((it) => it.id === 'ileona')).toHaveLength(2);
  expect(after.find((it) => it.id === 'jejunoa')?.opacity).toBe(1);
  before.forEach((it, i) => {
    expect(it.opacity).toBe(after[i].opacity);
    expect(it.mesh.pos.every((v, j) => Math.abs(v - after[i].mesh.pos[j]) < 0.00001)).toBe(true);
    for (const k of [1, 3, 5]) {
      const channel = (hex: string) => parseInt(hex.slice(k, k + 2), 16);
      expect(Math.abs(channel(it.color) - channel(after[i].color))).toBeLessThanOrEqual(1);
    }
  });
});

it('keeps the trace on the active landmark even when seeking backwards', () => {
  for (const t of [0.71, 0.6, 0.54, 0.53, 0.437, 0.38]) {
    const id = t < 0.54 ? 'jejunoa' : 'kolon-itsua';
    const { pose, opts } = poseAt(abdomen, t);
    const { pts } = midModel(pose, { ...opts, dim: { ids: [id], k: 1 } });
    expect(returnPoint(pose, id)).toEqual(pts[id]);
  }
});

it('drains the last pool with the droplets and leaves the surfactant film intact', () => {
  const pose = poseAt(alveolus, 1).pose;
  const at = (fluid: number) => acinusModel({ ...pose, fluid });
  let span = Infinity;
  for (const progress of [0.45, 0.68, 0.8, 0.88, 0.91]) {
    const { items, pts } = at(progress);
    const pos = items.find((it) => it.key === 'ac-fluid')!.mesh.pos;
    const xs = pos.filter((_, i) => i % 3 === 0);
    const width = Math.max(...xs) - Math.min(...xs);
    expect(width).toBeLessThan(span);
    expect(pts['albeoloetako-likidoa'][0]).toBeGreaterThan(Math.min(...xs));
    expect(pts['albeoloetako-likidoa'][0]).toBeLessThan(Math.max(...xs));
    span = width;
  }
  expect(span).toBeLessThan(0.01);
  for (const progress of [0.92, 1]) {
    const { items, pts } = at(progress);
    expect(items.some((it) => it.id === 'albeoloetako-likidoa')).toBe(false);
    expect(pts['albeoloetako-likidoa']).toBeUndefined();
    expect(items.find((it) => it.key === 'ac-film')?.id).toBe('surfaktantea');
    expect(pts.surfaktantea).toBeDefined();
  }
});
