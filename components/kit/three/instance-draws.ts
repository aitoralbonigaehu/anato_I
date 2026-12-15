import type { GLItem } from './gl';
import type { M4 } from '@/lib/three-d/math';
import type { Mesh } from '@/lib/three-d/mesh';

type Copy = GLItem & { matrix: M4 };
export type Draw = GLItem & { copies?: Copy[] };

// Three uses the largest column length to transform a bounding sphere.
// That bound holds for rotated, scaled frames, but can miss a sheared
// surface. A stream also moves its geometry in the shader. Both stay drawn.
export function rigidBounds(it: Draw): boolean {
  if (it.stream || it.copies || it.mesh.pos.length === 0) return false;
  const m = it.matrix;
  if (!m) return true;
  const xy = m[0]*m[4] + m[1]*m[5] + m[2]*m[6];
  const xz = m[0]*m[8] + m[1]*m[9] + m[2]*m[10];
  const yz = m[4]*m[8] + m[5]*m[9] + m[6]*m[10];
  const scale = m[0]**2 + m[1]**2 + m[2]**2 + m[4]**2 + m[5]**2 + m[6]**2 + m[8]**2 + m[9]**2 + m[10]**2;
  return Math.max(Math.abs(xy), Math.abs(xz), Math.abs(yz)) <= scale * 1e-7;
}

// A single WebGL draw has one winding. Mirrored, singular and clipped
// instances need their original independent slots. Neither translucent
// objects nor moving blood streams can safely share a depth sort.
function canGroup(it: GLItem): it is Copy {
  const m = it.matrix;
  if (!it.instanceGroup || !m || it.opacity !== 1 || it.clip || it.stream) return false;
  const det = m[0] * (m[5] * m[10] - m[6] * m[9])
    - m[4] * (m[1] * m[10] - m[2] * m[9])
    + m[8] * (m[1] * m[6] - m[2] * m[5]);
  return det > 1e-14;
}

function sameMaterial(a: GLItem, b: GLItem) {
  return a.instanceGroup === b.instanceGroup && a.color === b.color && a.deep === b.deep &&
    a.tissue === b.tissue && a.outline === b.outline && a.state === b.state &&
    a.thin === b.thin && a.quiet === b.quiet && a.soft === b.soft;
}

/**
 * Renderer only. The scene, hit tests, keyboard navigation, animations and
 * SVG fallback retain each individual cell and its original key. A change
 * of fate, selection or colour always separates the corresponding cells.
 */
export function instanceDraws(items: GLItem[]): Draw[] {
  if (!items.some(it => it.instanceGroup)) return items;
  const indexed = new Map<Mesh, Copy[][]>();
  const first = new Map<Copy, Copy[]>();
  const members = new Set<Copy>();
  for (const it of items) {
    if (!canGroup(it)) continue;
    let bins = indexed.get(it.mesh);
    if (!bins) indexed.set(it.mesh, bins = []);
    let bin = bins.find(b => sameMaterial(b[0], it));
    if (!bin) bins.push(bin = []);
    bin.push(it);
    if (bin.length === 3) {
      first.set(bin[0], bin);
      members.add(bin[1]);
    }
    if (bin.length >= 3) members.add(it);
  }
  if (!first.size) return items;
  const out: Draw[] = [];
  for (const it of items) {
    if (members.has(it as Copy)) continue;
    const copies = first.get(it as Copy);
    out.push(copies ? { ...it, matrix: undefined, copies, key: 'copies/' + it.key } : it);
  }
  return out;
}

// Grow occasionally, never per birth. Only upload changed poses. The
// underlying mesh is read-only and can also be used by a non-instanced slot.
export const instanceCapacity = (n: number) => 2 ** Math.ceil(Math.log2(Math.max(8, n)));
export function copyTransforms(copies: readonly Copy[], dest: Float32Array) {
  let changed = false;
  for (let i = 0; i < copies.length; i++) {
    const m = copies[i].matrix;
    for (let j = 0; j < 16; j++) {
      if (dest[16 * i + j] === m[j]) continue;
      dest[16 * i + j] = m[j];
      changed = true;
    }
  }
  return changed;
}
