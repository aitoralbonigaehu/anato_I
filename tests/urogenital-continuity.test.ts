import { expect, test } from 'vitest';
import { kidneyModel, KP0 } from '@/components/scenes/week15/kidney-model';
import { descentModel, DS0 } from '@/components/scenes/week16/descent-model';
import { sub, type V3 } from '@/lib/three-d/math';
import { arcLengths } from '@/lib/three-d/organic';

const kidney = (growth: number) => kidneyModel({
  ...KP0, enter: 1, wrap: 1, amp: 1, pelvis: 1, major: 1, minor: growth, coll: growth, bean: growth,
}).items;

const descent = (down: number) => {
  const { items, pts } = descentModel({ ...DS0, down, pv: 1, layers: 1 });
  const cord = items.find(item => item.key === 'gub')!.mesh.pos;
  // Opposite points along x give the centre of each sagittal ring, skipping the proximal cap.
  const line = Array.from({ length: 20 }, (_, i): V3 => {
    const j = (4 + i) * 16 * 3;
    return [(cord[j] + cord[j + 24]) / 2, cord[j + 1], cord[j + 2]];
  });
  return { line, length: arcLengths(line).at(-1)!, testis: sub(pts.barrabila, [0.3, 0.2, 0.15]), label: pts.gubernakulua };
};

test('each cap stays visible while sharing its volume between daughter tips', () => {
  for (const growth of [0, 0.06, 0.4, 0.45, 0.7, 0.75, 0.81, 1]) {
    const caps = kidney(growth).filter(item => item.key.startsWith('caps'));
    expect(caps.reduce((sum, item) => sum + item.opacity!, 0)).toBeCloseTo(0.62);
    if ([0.06, 0.45, 0.75].includes(growth)) expect(caps).toHaveLength(2);
    for (const { mesh } of caps) {
      // North and south poles of every 7 × 9 cap, including the first frame of the split.
      for (let i = 0; i < mesh.pos.length; i += 8 * 10 * 3) {
        expect(mesh.pos[i + 1] - mesh.pos[i + 7 * 10 * 3 + 1]).toBeGreaterThanOrEqual(2 * 0.075 / Math.cbrt(2) - 1e-6);
      }
    }
  }
});

test('both daughters of every collecting duct carry blastema at the moving end', () => {
  for (const growth of [0.75, 1, 0.86]) {
    const items = kidney(growth);
    const caps = items.find(item => item.key === 'caps3')!.mesh.pos;
    const ducts = items.find(item => item.key === 'coll')!.mesh.pos;
    expect(caps).toHaveLength(36 * 80 * 3);
    for (let i = 0; i < 36; i++) {
      const pole = i * 80 * 3;
      // Last centreline ring after the 18 seven-sided parents. Each tube has 20 rings and two rounded ends.
      const ring = (18 * 28 * 7 + (i * 28 + 23) * 6) * 3;
      const delta = [0, 1, 2].map(axis =>
        (caps[pole + axis] + caps[pole + 210 + axis] - ducts[ring + axis] - ducts[ring + 9 + axis]) / 2);
      expect(Math.hypot(...delta)).toBeLessThan(0.04);
    }
  }
});

test('the gubernaculum shortens from the lower pole with its distal end fixed to the scrotal skin', () => {
  let length = Infinity;
  for (let i = 0; i <= 30; i++) {
    const pose = descent(i / 30);
    expect(pose.length).toBeLessThan(length);
    expect(Math.hypot(...sub(pose.line[0], pose.testis))).toBeCloseTo(0.36, 5);
    expect(Math.hypot(...sub(pose.line.at(-1)!, [0.9, -3.71, 1.45]))).toBeLessThan(1e-6);
    length = pose.length;
  }
});

test('the testis and cord travel continuously across and between old sample boundaries in either direction', () => {
  for (const down of [0.5, 0.72, 39.5 / 49, 0.98]) {
    const a = descent(down);
    const b = descent(down + 0.0001);
    for (const key of ['testis', 'label'] as const) {
      const step = Math.hypot(...sub(b[key], a[key]));
      expect(step).toBeGreaterThan(0.0001);
      expect(step).toBeLessThan(0.001);
    }
    expect(descent(down)).toEqual(a);
  }
});
