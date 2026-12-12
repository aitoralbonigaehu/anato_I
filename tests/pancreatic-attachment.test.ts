import { BufferAttribute, BufferGeometry, DoubleSide, Mesh, MeshBasicMaterial, Raycaster } from 'three';
import { expect, it } from 'vitest';
import { poseAt, type StageSpec } from '@/components/scenes/week14/common';
import { Pancreas3D } from '@/components/scenes/week14/Foregut3D';
import { foreModel, type ForeOpts, type ForePose } from '@/components/scenes/week14/foregut-model';
import type { Mesh as Surface } from '@/lib/three-d/mesh';
import { mix3, project, viewOf } from '@/lib/three-d/math';
import { seenOwn, visibleAnchor } from '@/lib/three-d/occlusion';

const spec = Pancreas3D.spec as StageSpec<ForePose, ForeOpts>;

function frame(t: number) {
  const { pose, opts } = poseAt(spec, t);
  const { items, pts } = foreModel(pose, opts);
  return { pts, mesh: (key: string) => items.find(i => i.key === key)!.mesh };
}

// A vertex inside the other mesh crosses an odd number of faces on its way out.
function overlaps(bud: Surface, host: Surface) {
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new BufferAttribute(host.pos, 3));
  geometry.setIndex(new BufferAttribute(host.idx, 1));
  const target = new Mesh(geometry, new MeshBasicMaterial({ side: DoubleSide }));
  const probe = new Raycaster();
  probe.ray.direction.set(1, 0.32, 0.17).normalize();
  for (let i = 0; i < bud.pos.length; i += 3) {
    probe.ray.origin.fromArray(bud.pos, i);
    if (probe.intersectObject(target).length % 2) return true;
  }
  return false;
}

it('grows the ventral bud from the bile duct and the dorsal bud from the duodenum', () => {
  for (const t of [0.205, 0.21, 0.22, 0.25, 0.275, 0.3, 0.325, 0.38]) {
    const { mesh } = frame(t);
    expect.soft(overlaps(mesh('pv'), mesh('cbd')), `ventral at ${t}`).toBe(true);
    expect.soft(overlaps(mesh('pd-arearen-atzeko-hastapena'), mesh('duo10')), `dorsal at ${t}`).toBe(true);
  }
});

it('keeps the buds attached throughout the turn and brings them together behind the duodenum', () => {
  let z = Infinity;
  for (let i = 0; i <= 20; i++) {
    const t = 0.38 + i * 0.012;
    const { mesh, pts } = frame(t);
    const ventral = mesh('pv'), dorsal = mesh('pd-arearen-atzeko-hastapena');
    expect(overlaps(ventral, mesh('cbd')) || overlaps(ventral, mesh('duo10')), `ventral at ${t}`).toBe(true);
    expect(overlaps(dorsal, mesh('duo10')), `dorsal at ${t}`).toBe(true);
    const centre = pts['ventral-centre'];
    expect(centre[2]).toBeLessThanOrEqual(z);
    z = centre[2];
    if (i === 0 || i === 10 || i === 20) expect(overlaps(ventral, dorsal)).toBe(i === 20);
  }
});

it('gives the ventral contribution and its hook distinct visible anchors after fusion', () => {
  const { pose, opts } = poseAt(spec, 1);
  const step = spec.steps[4];
  const { items, pts } = foreModel(pose, { ...opts, dim: { ids: step.dim!, k: 1 } });
  const view = viewOf({ ...step.cam, eye: mix3(step.cam.target, step.cam.eye, spec.near ?? 0.82) });
  const anchor = (id: string) => {
    expect(pts[id]).toBeDefined();
    const q = visibleAnchor(items, view.eye, pts[id], id);
    expect(seenOwn(items, view.eye, q, id)).toBe(true);
    return project(view, q);
  };
  const head = anchor('arearen-aurreko-hastapena');
  const hook = anchor('apofisi-untziformea');
  expect(Math.hypot(head.x - hook.x, head.y - hook.y)).toBeGreaterThan(15);
});
