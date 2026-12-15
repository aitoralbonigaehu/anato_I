import type { BufferAttribute } from 'three';
import { expect, it, vi } from 'vitest';
import { createPoseGeometries } from '@/components/kit/three/gl';
import { blob } from '@/lib/three-d/mesh';

const sphere = () => blob({ center: [0, 0, 0], radii: [1, 1, 1], rings: 4, sides: 6 });

it('scrubs colour and material coordinates in place and uploads only the changed attributes', () => {
  const pool = createPoseGeometries();
  const mesh = sphere();
  const a = { ...mesh, tint: mesh.pos.slice().fill(1), rest: mesh.pos.slice() };
  const b = { ...a, tint: a.tint.slice().fill(0.5), rest: a.rest.slice().fill(2) };
  const g = pool.acquire(a);
  const versions = () => ['position', 'normal', 'uv', 'aTint', 'aRest'].map(
    name => (g.getAttribute(name) as BufferAttribute).version,
  );
  expect(pool.change(a, g, b)).toBe(g);
  expect(g.getAttribute('aTint').array).toBe(b.tint);
  expect(g.getAttribute('aRest').array).toBe(b.rest);
  expect(versions()).toEqual([0, 0, 0, 1, 1]);
  const c = { ...b, uv: b.uv.slice().fill(0.25) };
  expect(pool.change(b, g, c)).toBe(g);
  expect(versions()).toEqual([0, 0, 1, 1, 1]);
  expect(pool.change(c, g, a)).toBe(g);
  expect(g.getAttribute('aTint').array).toBe(a.tint);
  expect(g.getAttribute('aRest').array).toBe(a.rest);
  expect(g.getAttribute('uv').array).toBe(a.uv);
  expect(versions()).toEqual([0, 0, 2, 2, 2]);
  expect(g.index!.version).toBe(0);
  pool.release(a, g);
});

it('rebuilds changed layouts and rejoins an unchanged neighbour on rewind', () => {
  const pool = createPoseGeometries();
  const mesh = sphere();
  const rest = { ...mesh, rest: mesh.pos.slice() };
  const tinted = { ...rest, tint: mesh.pos.slice().fill(1) };
  const padded = { ...tinted, uv: new Float32Array(mesh.uv.length + 2) };
  const neighbour = pool.acquire(mesh);
  const dispose = vi.spyOn(neighbour, 'dispose');
  const a = pool.change(mesh, pool.acquire(mesh), rest);
  expect(a.getAttribute('aRest').array).toBe(rest.rest);
  expect(neighbour.hasAttribute('aRest')).toBe(false);
  const b = pool.change(rest, a, tinted);
  expect(b.getAttribute('aTint').array).toBe(tinted.tint);
  const c = pool.change(tinted, b, padded);
  expect(c.getAttribute('uv').count).toBe(padded.uv.length / 2);
  const d = pool.change(padded, c, tinted);
  const e = pool.change(tinted, d, rest);
  expect(e.hasAttribute('aTint')).toBe(false);
  expect(e.getAttribute('aRest').array).toBe(rest.rest);
  const back = pool.change(rest, e, mesh);
  expect(back).toBe(neighbour);
  expect(back.hasAttribute('aTint')).toBe(false);
  expect(back.hasAttribute('aRest')).toBe(false);
  pool.release(mesh, back);
  expect(dispose).not.toHaveBeenCalled();
  pool.release(mesh, neighbour);
  expect(dispose).toHaveBeenCalledTimes(1);
});
