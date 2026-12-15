import { expect, it } from 'vitest';
import { poseAt, type StageSpec } from '@/components/scenes/week14/common';
import { GutParts3D } from '@/components/scenes/week14/Early3D';
import { gutModel } from '@/components/scenes/week14/gut3d';
import { Hernia3D, Loop3D } from '@/components/scenes/week14/Midgut3D';
import { midModel, type MidOpts, type MidPose } from '@/components/scenes/week14/midgut-model';
import { cross, dot, norm, sub, type V3 } from '@/lib/three-d/math';
import type { Mesh } from '@/lib/three-d/mesh';
import type { Item3 } from '@/lib/three-d/scene';

const vertex = ({ pos }: Mesh, i: number): V3 => [pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]];

function expectAttached(items: Item3[], direction: V3) {
  const axis = norm(direction);
  const duct = items.find((item) => item.id === 'hodi-onfalomesenterikoa')!;
  const sac = items.find((item) => item.id === 'bitelo-zaku-sekundarioa')!;
  for (const layer of ['mesh', 'hit'] as const) {
    const tube = duct[layer]!, yolk = sac[layer]!;
    let tip = vertex(tube, 0);
    for (let i = 1; i < tube.pos.length / 3; i++) {
      const p = vertex(tube, i);
      if (dot(p, axis) > dot(tip, axis)) tip = p;
    }
    let near = Infinity;
    for (let i = 0; i < yolk.pos.length / 3; i++) near = Math.min(near, dot(vertex(yolk, i), axis));
    expect(dot(tip, axis) - near, layer).toBeGreaterThan(0);

    // Projection alone can hide a lateral gap. The tip must be inside every face of the convex sac.
    let outside = -Infinity;
    for (let i = 0; i < yolk.idx.length; i += 3) {
      const a = vertex(yolk, yolk.idx[i]), b = vertex(yolk, yolk.idx[i + 1]), c = vertex(yolk, yolk.idx[i + 2]);
      const normal = norm(cross(sub(b, a), sub(c, a)));
      outside = Math.max(outside, dot(normal, sub(tip, a)));
    }
    expect(outside, layer).toBeLessThan(0);
  }
}

it.each([0.62, 0.69, 0.72, 0.74, 0.7622, 0.7649, 0.8, 1])('keeps the narrowing duct in the sac at t=%s', (t) => {
  const { pose, opts } = poseAt(GutParts3D.spec as StageSpec, t);
  expectAttached(gutModel(pose, { ...opts, body: 0 }).items, [0, -0.4, 0.55]);
});

for (const [name, stage, times] of [
  ['loop', Loop3D, [0, 0.08, 0.74, 0.81, 0.85, 0.89, 0.93, 0.97, 1]],
  ['return', Hernia3D, [0, 0.1449, 0.24, 0.28, 0.3249, 0.36, 0.4, 0.43]],
] as const) {
  for (const t of times) {
    it(`keeps the duct in the sac during ${name} at t=${t}`, () => {
      const { pose, opts } = poseAt(stage.spec as StageSpec<MidPose, MidOpts>, t);
      expectAttached(midModel(pose, opts).items, [0, -0.12, 0.3]);
    });
  }
}
