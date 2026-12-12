import { expect, test } from 'vitest';
import { poseAt } from '@/components/scenes/week14/common';
import { specVol31 } from '@/components/scenes/week19/Body19';
import { bodyModel } from '@/components/scenes/week19/body-model';
import { len, mix3, sub, type V3 } from '@/lib/three-d/math';
import type { Mesh } from '@/lib/three-d/mesh';

// poseStage applies steady travel for reading to every step.
const spec = { ...specVol31, steps: specVol31.steps.map(step => ({ ...step, steady: true })) };
const frame = (t: number) => bodyModel(poseAt(spec, t).pose);
const item = (f: ReturnType<typeof frame>, key: string) => f.items.find(i => i.key === key)!;
const point = (mesh: Mesh, i: number): V3 => [mesh.pos[i], mesh.pos[i + 1], mesh.pos[i + 2]];
const dist = (a: V3, b: V3) => len(sub(a, b));
function nearest(mesh: Mesh, target: V3) {
  let d = Infinity;
  for (let i = 0; i < mesh.pos.length; i += 3) d = Math.min(d, dist(point(mesh, i), target));
  return d;
}

test('21 · borondatezko-mugimenduak: the order arrives before flexion, and the hand and nerves stay together', () => {
  const start = frame(0.78);
  const hand0 = start.pts.larruazala;
  const elbow: V3 = [1.03, 1.4, -0.24];
  const radius = dist(hand0, elbow);
  expect(start.items.some(i => i.key === 'palm')).toBe(false);
  const resting = item(frame(0.89), 'muscle').mesh;
  const restingLength = dist(point(resting, 0), point(resting, resting.pos.length - 3));
  expect(frame(0.9).pts.larruazala).toEqual(hand0);
  let last = hand0;
  let previousLength = Infinity;
  for (const t of [0.9, 0.91, 0.92, 0.93, 0.94, 0.95, 0.96, 0.97, 0.98, 1]) {
    const f = frame(t);
    const hand = f.pts.larruazala;
    expect(dist(hand, elbow)).toBeCloseTo(radius, 6);
    expect(hand[1]).toBeGreaterThanOrEqual(last[1]);
    expect(dist(hand, last)).toBeLessThan(0.52);
    last = hand;
    const muscle = item(f, 'muscle').mesh;
    const a = point(muscle, 0), b = point(muscle, muscle.pos.length - 3);
    expect(dist(a, point(resting, 0))).toBeLessThan(1e-6);
    expect(dist(mix3(a, b, 0.5), f.pts['muskulu-ildaskatuak'])).toBeLessThan(1e-6);
    expect(dist(a, b)).toBeLessThanOrEqual(previousLength);
    previousLength = dist(a, b);
    for (const key of ['sens', 'n-brach', 'skin-pt', 'palm']) {
      expect(nearest(item(f, key).mesh, hand)).toBeLessThan(0.06);
      expect(nearest(item(f, key).hit!, hand)).toBeLessThan(0.06);
    }
    if (hand[1] > hand0[1]) expect(nearest(item(f, 'motor').mesh, f.pts['muskulu-ildaskatuak'])).toBeLessThan(0.06);
  }
  expect(previousLength).toBeLessThan(0.93 * restingLength);
  expect(last[1] - hand0[1]).toBeGreaterThan(0.5);
  const end = frame(1);
  expect(item(end, 'palm').id).toBe('larruazala');
  expect(item(end, 'hand-ghost').id).toBeUndefined();
  expect(nearest(item(end, 'hand-ghost').mesh, hand0)).toBeLessThan(0.06);
  expect(nearest(item(end, 'hand-trace').mesh, last)).toBeLessThan(0.03);
  expect(nearest(item(end, 'hand-trace').mesh, hand0)).toBeLessThan(0.03);
  expect(nearest(item(end, 'ground-cut').mesh, last)).toBeLessThan(0.15);
  expect(nearest(item(end, 'ground-cut').mesh, hand0)).toBeGreaterThan(0.25);
  expect(nearest(item(end, 'hand-start').mesh, hand0)).toBeLessThan(0.06);
  expect(frame(0.78).pts.larruazala).toEqual(hand0);
  expect(frame(0.98).pts.larruazala).toEqual(last);
}, 20000);
