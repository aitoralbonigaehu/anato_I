import type { BufferGeometry } from 'three';
import { expect, it, vi } from 'vitest';
import { createPoseGeometries } from '@/components/kit/three/gl';
import { conceptusModel, FERT0 } from '@/components/scenes/week1/conceptus-model';
import { blob } from '@/lib/three-d/mesh';

function bytes(g: BufferGeometry) {
  return Object.values(g.attributes).reduce((n, a) => n + a.array.byteLength, g.index!.array.byteLength);
}

it('shares the repeated cells in the fertilisation pose within a layer and releases each geometry once', () => {
  const pool = createPoseGeometries();
  const { items } = conceptusModel(FERT0);
  const geometries = items.map(i => pool.acquire(i.mesh, i.stream));
  const distinct = [...new Set(geometries)];
  const before = geometries.reduce((n, g) => n + bytes(g), 0);
  const after = distinct.reduce((n, g) => n + bytes(g), 0);
  // FERT0 originally used 2,189,568 bytes of attributes across 187 geometries.
  // Its 16 distinct geometries need 769,600 bytes. Allow room for model changes.
  expect(after).toBeLessThan(before / 2);
  const disposed = vi.fn();
  distinct.forEach(g => g.addEventListener('dispose', disposed));
  items.forEach((item, i) => pool.release(item.mesh, geometries[i]));
  expect(disposed).toHaveBeenCalledTimes(distinct.length);
  const fresh = pool.acquire(items[0].mesh);
  expect(fresh).not.toBe(geometries[0]);
  pool.release(items[0].mesh, fresh);
});

const sphere = (rings = 4) => blob({ center: [0, 0, 0], radii: [1, 1, 1], rings, sides: 6 });

it('detaches a changing cell without replacing its neighbours or losing private buffer reuse', () => {
  const pool = createPoseGeometries();
  const a = sphere(), b = sphere(), c = sphere(6);
  b.pos[0] += 2;
  const first = pool.acquire(a);
  const second = pool.acquire(a);
  expect(first).toBe(second);
  first.computeBoundingSphere();
  const dispose = vi.spyOn(first, 'dispose');
  const moved = pool.change(a, first, b);
  expect(moved.boundingSphere).toEqual(first.boundingSphere);
  expect(moved.getAttribute('position').array).toBe(b.pos);
  expect(second.getAttribute('position').array).toBe(a.pos);
  expect(pool.change(b, moved, a)).toBe(moved);
  pool.release(a, moved);
  expect(dispose).not.toHaveBeenCalled();
  const resized = pool.change(a, second, c);
  expect(dispose).toHaveBeenCalledTimes(1);
  expect(resized.index!.array).toBe(c.idx);
  pool.release(c, resized);
});

it('keeps instance data and independent WebGL layers isolated', () => {
  const pool = createPoseGeometries(), other = createPoseGeometries();
  const mesh = sphere();
  const stream = { cells: new Float32Array(4), gates: new Float32Array(1), route: new Float32Array(3), phase: 0, grow: 1 };
  const plain = pool.acquire(mesh);
  const elsewhere = other.acquire(mesh);
  const instances = pool.acquire(mesh, stream);
  expect(plain).not.toBe(elsewhere);
  expect(plain.hasAttribute('aCell')).toBe(false);
  expect(instances.getAttribute('aCell').array).toBe(stream.cells);
  pool.release(mesh, instances);
  pool.release(mesh, plain);
  other.release(mesh, elsewhere);
});
