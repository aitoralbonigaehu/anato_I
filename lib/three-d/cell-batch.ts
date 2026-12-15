import type { V3 } from './math';
import { blob, type Mesh } from './mesh';
import { cachedMesh } from './mesh-cache';
import { perfCount } from '@/lib/perf';

/** Many small ellipsoids as one mesh (cells, plates on the cut face). Each: centre, the in-plane angle, radii. */
export type Bit = { c: V3; a: number; r: V3 };
// All cells of a row have the same topology. Transform one sphere directly into the
// final buffers, including inverse-transpose normals for the flattened section cells.
export function bitsMesh(bits: readonly Bit[], rings = 6, sides = 10, section = false, column = 0): Mesh | null {
  if (!bits.length) return null;
  // For magnified sections spend vertices around the visible contour (xy)
  // instead of through the almost flat depth of the specimen.
  const unit = cachedMesh('cell-batch-unit', [rings, sides, +section], () => blob({
    center: [0, 0, 0], radii: [1, 1, 1], rings, sides,
    axes: section ? [[1, 0, 0], [0, 0, 1], [0, -1, 0]] : undefined,
  }));
  // Stretch the surface to a rounded box for a section through epithelial
  // columns. Shape one shared unit, including its analytic gradient, once.
  const shape = column === 0 ? unit : cachedMesh('cell-batch-column', [rings, sides, +section, column], () => {
    const pos = unit.pos.slice(), nrm = new Float32Array(pos.length);
    const p = 2 + 2.8 * column;
    for (let i = 0; i < pos.length; i += 3) {
      const r = (Math.abs(pos[i]) ** p + Math.abs(pos[i + 1]) ** p + Math.abs(pos[i + 2]) ** p) ** (1 / p);
      for (let j = i; j < i + 3; j++) {
        pos[j] /= r;
        nrm[j] = pos[j] * Math.abs(pos[j]) ** (p - 2);
      }
    }
    return { ...unit, pos, nrm };
  });
  const pos = new Float32Array(bits.length * unit.pos.length), nrm = new Float32Array(pos.length);
  const uv = new Float32Array(bits.length * unit.uv.length), idx = new Uint32Array(bits.length * unit.idx.length);
  perfCount('meshBuild');
  perfCount('meshVerts', pos.length / 3);
  bits.forEach(({ a, c, r }, j) => {
    const cs = Math.cos(a), sn = Math.sin(a), offset = j * unit.pos.length;
    const rx = 1 / Math.max(r[0], 1e-8), ry = 1 / Math.max(r[1], 1e-8), rz = 1 / Math.max(r[2], 1e-8);
    for (let i = 0; i < unit.pos.length; i += 3) {
      const x = shape.pos[i], y = shape.pos[i + 1], z = shape.pos[i + 2], k = offset + i;
      pos[k] = c[0] + cs * x * r[0] - sn * y * r[1];
      pos[k + 1] = c[1] + sn * x * r[0] + cs * y * r[1];
      pos[k + 2] = c[2] + z * r[2];
      const nx = (column ? shape.nrm[i] : x) * rx, ny = (column ? shape.nrm[i + 1] : y) * ry, nz = (column ? shape.nrm[i + 2] : z) * rz;
      const inv = 1 / Math.sqrt(nx * nx + ny * ny + nz * nz);
      nrm[k] = (cs * nx - sn * ny) * inv;
      nrm[k + 1] = (sn * nx + cs * ny) * inv;
      nrm[k + 2] = nz * inv;
    }
    uv.set(unit.uv, j * unit.uv.length);
    for (let i = 0; i < unit.idx.length; i++) idx[j * unit.idx.length + i] = offset / 3 + unit.idx[i];
  });
  return { pos, nrm, uv, idx };
}
