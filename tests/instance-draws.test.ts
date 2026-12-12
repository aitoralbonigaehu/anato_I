import { expect, it } from 'vitest';
import { copyTransforms, instanceCapacity, instanceDraws, rigidBounds } from '@/components/kit/three/instance-draws';
import type { GLItem } from '@/components/kit/three/gl';
import { identity } from '@/lib/three-d/math';
import { DP0, discModel } from '@/components/scenes/week3/disc-model';

const poses = discModel({ ...DP0, streak: 1, groove: 1, node: 1, bottle: 1, flow: 1, endo: 1, meso: 1, ecto: 1 }).items;
const cell = (i: number, patch: Partial<GLItem> = {}): GLItem => {
  const matrix = identity();
  matrix[12] = i / 37;
  return { key: 'p' + i, matrix, instanceGroup: 'epi', mesh: poses[0].mesh, opacity: 1, state: 'idle',
    tissue: 'epithelium', color: '#94a4f6', outline: false, quiet: false, thin: 0, ...patch };
};

it('only rejects off-camera geometry using a valid rigid bounding sphere', () => {
  const a = cell(1), b = cell(2), c = cell(3);
  expect(rigidBounds(a)).toBe(true);
  expect(rigidBounds(instanceDraws([a,b,c])[0])).toBe(false);
  expect(rigidBounds({ ...a, stream: {} as GLItem['stream'] })).toBe(false);
  const m = identity();
  m[4] = 0.35;
  expect(rigidBounds({ ...a, matrix:m })).toBe(false);
  m[4] = 0;
  m[0] = 0.07;
  m[5] = 2;
  expect(rigidBounds({ ...a, matrix:m })).toBe(true);
});

it('uses fewer opaque draws for the section without removing cells from the anatomical model', () => {
  const source = poses.map((it, i) => cell(i, { ...it, matrix: it.matrix, instanceGroup: it.instanceGroup,
    opacity: it.opacity ?? 1, outline: it.outline ?? true, tissue: it.tissue ?? 'skin', quiet: !!it.quiet, thin: it.thin ?? 0 }));
  const keys = source.map(it => it.key);
  const draws = instanceDraws(source);
  expect(draws.length).toBeLessThan(source.length * 0.6);
  expect(draws.flatMap(it => it.copies?.map(c => c.key) ?? [it.key]).sort()).toEqual([...keys].sort());
  expect(source.map(it => it.key)).toEqual(keys);
  for (const draw of draws) {
    if (!draw.copies) continue;
    expect(draw.matrix).toBeUndefined();
    expect(draw.copies.every(c => c.mesh === draw.mesh && c.color === draw.color)).toBe(true);
  }
});

it('preserves independent draws for small sets, selections, different tissues, transparency and clipping', () => {
  const flipped = identity();
  flipped[0] = -1;
  const patches: Partial<GLItem>[] = [
    { opacity: 0.99 }, { clip: { o: [0, 0, 0] } }, { matrix: flipped }, { matrix: new Float32Array(16) },
    { state: 'active' }, { instanceGroup: 'another' }, { instanceGroup: undefined }, { outline: true },
    { tissue: 'membrane' }, { thin: 1 }, { deep: '#42f' }, { soft: 1 }, { mesh: poses[1].mesh },
  ];
  const extra = patches.map((p, i) => cell(i + 3, p));
  const two = [cell(0), cell(1)];
  expect(instanceDraws(two)).toBe(two);
  const out = instanceDraws([two[0], ...extra, two[1], cell(2)]);
  expect(out[0].copies?.map(it => it.key)).toEqual(['p0', 'p1', 'p2']);
  expect(out.slice(1)).toEqual(extra);
});

it('can scrub backwards and update only changed poses within reusable buffers', () => {
  const cells = Array.from({ length: 11 }, (_, i) => cell(i));
  const copies = instanceDraws(cells)[0].copies!;
  const dest = new Float32Array(16 * instanceCapacity(copies.length));
  expect(dest.length).toBe(16 * 16);
  expect(copyTransforms(copies, dest)).toBe(true);
  expect(copyTransforms(copies, dest)).toBe(false);
  expect(copyTransforms(copies.slice(3, 8).reverse(), dest)).toBe(true);
  expect(dest[12]).toBe(copies[7].matrix[12]);
  expect(copyTransforms(copies, dest)).toBe(true);
  expect(dest[12]).toBe(0);
});
