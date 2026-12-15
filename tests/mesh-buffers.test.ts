import { expect, test } from 'vitest';
import { blob, grid } from '@/lib/three-d/mesh';
import type { V3 } from '@/lib/three-d/math';

test('a grid keeps its UVs and chooses its winding from the current patch', () => {
  const patch = (z: number) => grid(1, 2, (u, v) => [u, v, z], [0, 0, 0]);
  const front = patch(-1);
  const back = patch(1);
  expect(Array.from(front.uv)).toEqual([0, 0, 0, 0.5, 0, 1, 1, 0, 1, 0.5, 1, 1]);
  expect(back.uv).toEqual(front.uv);
  expect(Array.from(front.idx)).toEqual([0, 3, 1, 1, 3, 4, 1, 4, 2, 2, 4, 5]);
  expect(Array.from(back.idx)).toEqual([0, 1, 3, 1, 4, 3, 1, 2, 4, 2, 5, 4]);
  expect(front.nrm[2]).toBe(1);
  expect(back.nrm[2]).toBe(-1);
});

test('editing a generated mesh cannot change peers or future builds at the same resolution', () => {
  const plane = (u: number, v: number): V3 => [u, v, 1];
  for (const build of [
    () => grid(3, 4, plane),
    () => blob({ center: [0, 0, 0], radii: [1, 2, 3], rings: 3, sides: 4 }),
  ]) {
    const first = build();
    const peer = build();
    const expected = structuredClone(first);
    for (const key of ['pos', 'nrm', 'uv', 'idx'] as const) first[key].fill(42);
    expect(peer).toEqual(expected);
    expect(build()).toEqual(expected);
  }
});
