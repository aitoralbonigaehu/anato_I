import { expect, it, vi } from 'vitest';
import { Day8_3D } from '@/components/scenes/week2/Implant3D';
import { implantModel, IP0, type ImplantOpts, type ImplantPose } from '@/components/scenes/week2/implant-model';
import { poseAt, type StageSpec } from '@/components/scenes/week14/common';
import type { V3 } from '@/lib/three-d/math';
import type { Mesh } from '@/lib/three-d/mesh';

const spec = Day8_3D.spec as StageSpec<ImplantPose, ImplantOpts>;
function frame(t: number) {
  const { pose, opts } = poseAt(spec, t);
  const { pts, items } = implantModel(pose, opts);
  return { pose, pts, point: pts['fusion-nucleus'], item: (key: string) => items.find(i => i.key === key)! };
}

// On this lane the nearest unrelated nucleus is more than a cell width away.
function atSite(mesh: Mesh, point: V3) {
  const { pos } = mesh;
  let count = 0;
  for (let i = 0; i < pos.length; i += 3) {
    if (Math.hypot(pos[i] - point[0], pos[i + 1] - point[1], pos[i + 2] - point[2]) < 0.025) count++;
  }
  return count;
}

it('keeps one sister in the ring and hands the other nucleus to the syncytium exactly once', () => {
  const start = frame(0.12), split = frame(0.15), transit = frame(0.17), fused = frame(0.195), stop = frame(0.21);
  const ring = start.item('cyto-nuclei').mesh, before = start.item('syn-nuclei').mesh;
  expect(atSite(ring, start.point)).toBeGreaterThan(0);
  expect(stop.item('cyto-nuclei').mesh).toBe(ring);
  expect(split.point[1]).toBeGreaterThan(start.point[1]);
  expect(transit.point[1]).toBeGreaterThan(split.point[1]);
  expect(fused.point).toEqual(stop.point);
  expect(fused.point[1]).toBeGreaterThan(transit.point[1]);
  expect(split.item('fusing').opacity).toBe(1);
  expect(transit.item('fusing').opacity).toBeLessThan(1);
  expect(fused.item('fusing')).toBeUndefined();
  for (const f of [split, transit, fused]) {
    const nucleus = f.item('fusing-nucleus');
    expect(nucleus.opacity).toBe(1);
    expect(Array.from(nucleus.matrix!.slice(12, 15))).toEqual(f.point.map(Math.fround));
    expect(nucleus.mesh).toBe(split.item('fusing-nucleus').mesh);
    expect(f.item('syn-nuclei').mesh).toBe(before);
  }
  expect(fused.item('fusing-nucleus').id).toBe('sinzitiotrofoblastoa');
  expect(stop.item('fusing-nucleus')).toBeUndefined();
  const after = stop.item('syn-nuclei').mesh;
  expect(atSite(before, stop.point)).toBe(0);
  expect(atSite(after, stop.point)).toBeGreaterThan(0);
  expect(after.pos.length - before.pos.length).toBe(3 * atSite(after, stop.point));
  const rewind = frame(0.17);
  expect(rewind.item('syn-nuclei').mesh).toBe(before);
  expect(rewind.item('fusing-nucleus').matrix).toEqual(transit.item('fusing-nucleus').matrix);
  expect(rewind.item('fusing').opacity).toBe(transit.item('fusing').opacity);
});

it('projects only the tracked nucleus during day 8 step 2, including the reading hold', () => {
  for (const t of [0.119, 0.12, 0.17, 0.21, 0.24, 0.45]) {
    const { pose, pts, point } = frame(t);
    const at = vi.fn(() => ({ x: 500, y: 200, z: 0 }));
    spec.over!(t, at, pose, pts);
    if (t >= 0.12 && t < 0.24) expect(at).toHaveBeenCalledWith(point);
    else expect(at).not.toHaveBeenCalled();
  }
  for (const day of [9, 11.5, 13]) {
    const { pts, items } = implantModel({ ...IP0, day, split: 1, fuse: 1, layers: 1 });
    expect(pts['fusion-nucleus']).toBeUndefined();
    expect(items.some(i => i.key.startsWith('fusing'))).toBe(false);
  }
});
