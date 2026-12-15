import { expect, test } from 'vitest';
import { nephronModel, NP0 } from '@/components/scenes/week15/nephron-model';
import { canalSection, DP0, ductModel } from '@/components/scenes/week16/duct-model';
import { ARC_MOTOR, CP0, cordModel, reflexResponse } from '@/components/scenes/week19/cord-model';
import { pituitaryGrowth, pituitarySection } from '@/components/scenes/week19/brain-model';
import type { Item3 } from '@/lib/three-d/scene';
import type { V3 } from '@/lib/three-d/math';

function vertices(items: Item3[], key: string): V3[] {
  const pos = items.find((item) => item.key === key)!.mesh.pos;
  expect(pos.every(Number.isFinite)).toBe(true);
  return Array.from({ length: pos.length / 3 }, (_, i) => [pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]]);
}

function distance(points: V3[], [x, y, z]: V3) {
  return Math.min(...points.map(([a, b, c]) => Math.hypot(a - x, b - y, c - z)));
}

test('the renal branch precedes the tuft and both arterioles meet the loops inside the cup', () => {
  const corpuscle = (g: number) => nephronModel({ ...NP0, cap: 1, vesicle: 1, tubule: 1, fuse: 1, glom: g, bowman: g }).items;
  const first = corpuscle(0.18).map((i) => i.key);
  expect(first).toContain('aff0');
  expect(first).not.toContain('glo0');
  expect(corpuscle(0.62).map((i) => i.key)).not.toContain('eff0');
  const items = corpuscle(1);
  const tuft = vertices(items, 'glo0');
  for (const key of ['aff0', 'eff0']) {
    const vessel = vertices(items, key);
    expect(Math.min(...vessel.map((p) => distance(tuft, p)))).toBeLessThan(0.025);
  }
  const cup = vertices(items, 'bow0');
  expect(Math.min(...tuft.map((p) => distance(cup, p)))).toBeGreaterThan(0.005);
});

test('caudal canals meet before their septum disappears, with the two cranial ends still apart', () => {
  expect(canalSection(0.5, 0).gap).toBeGreaterThan(0);
  expect(canalSection(0.5, 0.41).gap).toBe(0);
  expect(canalSection(0.5, 0.41).inside).toBeGreaterThan(0);
  expect(canalSection(0.5, 1).inside).toBe(0);
  expect(canalSection(0, 1).inside).toBeGreaterThan(0);
  const cut = (fuse: number) => ductModel({ ...DP0, female: 1, fuse }, { section: 1 }).items;
  const midline = (fuse: number) => vertices(cut(fuse), 'canal-lining').filter(([x, y]) => Math.abs(x) < 0.001 && y < -0.8);
  expect(midline(0.41)).toHaveLength(0);
  expect(midline(1).length).toBeGreaterThan(0);
});

test('the motor ending contacts the belly before shortening, and the same contraction replays', () => {
  const belly = (motor: number) => vertices(cordModel({ ...CP0, ends: 1, motor }).items, 'muscle');
  const extent = (ps: V3[], i: number) => Math.max(...ps.map((p) => p[i])) - Math.min(...ps.map((p) => p[i]));
  const resting = belly(0.92), active = belly(1);
  expect(distance(resting, ARC_MOTOR.at(-1)!)).toBeLessThan(0.09);
  expect(extent(active, 0)).toBeLessThan(0.8 * extent(resting, 0));
  expect(extent(active, 2)).toBeGreaterThan(extent(resting, 2));
  expect(reflexResponse(0.92)).toBe(0);
  expect(reflexResponse(1, 0.9)).toBe(0);
  expect(reflexResponse(1, 1)).toBeCloseTo(1);
});

test('the oral neck closes and separates while the infundibulum remains attached', () => {
  const contact = pituitarySection(0.5), detached = pituitarySection(0.8);
  expect(pituitaryGrowth(0.5).mouth).toBeGreaterThan(0);
  expect(pituitaryGrowth(0.625).mouth).toBe(0);
  expect(pituitarySection(0.625).base).toBeCloseTo(contact.base);
  expect(detached.base).toBeGreaterThan(contact.base + 0.2);
  expect(pituitaryGrowth(0.8).descending).toEqual(pituitaryGrowth(0.5).descending);
  expect(detached.parts('wall').mesh).toBe(pituitarySection(0.8).parts('wall').mesh);
});
