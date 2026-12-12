import type { Mesh } from './mesh';
import { perfCount } from '@/lib/perf';

/**
 * A section through a layer of columnar cells. The source strip has two
 * vertices per station, one on either side of the layer. The relief is
 * fitted to those edges, so a curved epithelium and its nuclei fold as one.
 * The original triangles close the intercellular clefts and remain the hit
 * surface. One buffer, one draw, including the nuclear profiles.
 */
const cache = new WeakMap<Mesh, Map<number, Mesh>>();
const SIDES = 8;
const level = [0.39, 0.53, 0.83, 0.995];
const value = [0.46, 1.16, 1.06, 0.76];
const depth = [0.98, 1, 0.84, 0.04];
const slope = [0.065, 0.03, 0.19, 0.73];
const count = 1 + SIDES * level.length;
const rings = level.map((r, i) => Array.from({ length: SIDES }, (_, j) => {
  const x = Math.cos(2 * Math.PI * j / SIDES);
  const y = Math.sin(2 * Math.PI * j / SIDES);
  const square = i < 2 ? 1 : (x ** 4 + y ** 4) ** -0.25;
  return { x, y, u: 0.5 * r * x * square, v: 0.5 * r * y * square * (i < 2 ? 0.82 : 1) };
}));

export function sectionRelief(strip: Mesh, cells: number, sagittal = false): Mesh {
  const key = sagittal ? -cells : cells;
  const previous = cache.get(strip);
  const hit = previous?.get(key);
  if (hit) return hit;
  const rows = strip.pos.length / 6 - 1;
  if (rows < 1 || rows % 1 || cells <= 0 || !strip.idx.length) return strip;
  const v0 = strip.pos.length / 3;
  const pos = new Float32Array((v0 + count * cells) * 3);
  const nrm = new Float32Array(pos.length);
  const tint = new Float32Array(pos.length);
  const uv = new Float32Array((v0 + count * cells) * 2);
  const idx = new Uint32Array(strip.idx.length + cells * (2 * level.length - 1) * SIDES * 3);
  pos.set(strip.pos);
  nrm.set(strip.nrm);
  uv.set(strip.uv);
  idx.set(strip.idx);
  tint.fill(0.7, 0, strip.pos.length);
  const p = strip.pos;
  const nx = sagittal ? -1 : strip.nrm[0], ny = sagittal ? 0 : strip.nrm[1], nz = sagittal ? 0 : strip.nrm[2];
  const edge = (u: number, out: Float64Array) => {
    const row = Math.min(rows - 1, Math.floor(u));
    for (let j = 0; j < 6; j++) {
      const k = 6 * row + j;
      out[j] = p[k] + (p[k + 6] - p[k]) * (u - row);
    }
  };
  let a = new Float64Array(6), b = new Float64Array(6);
  edge(0, a);
  let dst = v0, k = strip.idx.length;
  for (let i = 0; i < cells; i++) {
    edge(rows * (i + 1) / cells, b);
    const ux = (b[0] + b[3] - a[0] - a[3]) / 2, uy = (b[1] + b[4] - a[1] - a[4]) / 2, uz = (b[2] + b[5] - a[2] - a[5]) / 2;
    const vx = (a[3] - a[0] + b[3] - b[0]) / 2, vy = (a[4] - a[1] + b[4] - b[1]) / 2, vz = (a[5] - a[2] + b[5] - b[2]) / 2;
    const w = Math.sqrt(ux * ux + uy * uy + uz * uz), h = Math.sqrt(vx * vx + vy * vy + vz * vz);
    const dot = (uy * vz - uz * vy) * nx + (uz * vx - ux * vz) * ny + (ux * vy - uy * vx) * nz;
    if (w > 0.001 && h > 0.001 && Math.abs(dot) > 0.24 * w * h) {
      const high = Math.min(0.0048, 0.2 * w, 0.13 * h);
      const add = (u: number, v: number, dz: number, x: number, y: number, bright: number, nucleus: boolean) => {
        const d = 3 * dst;
        const l = (1 - u) * (1 - v), r = u * (1 - v), t = (1 - u) * v, e = u * v;
        pos[d] = a[0] * l + b[0] * r + a[3] * t + b[3] * e + dz * nx;
        pos[d + 1] = a[1] * l + b[1] * r + a[4] * t + b[4] * e + dz * ny;
        pos[d + 2] = a[2] * l + b[2] * r + a[5] * t + b[5] * e + dz * nz;
        nrm[d] = nx + ux * x + vx * y;
        nrm[d + 1] = ny + uy * x + vy * y;
        nrm[d + 2] = nz + uz * x + vz * y;
        tint[d] = bright * (nucleus ? 0.83 : 1);
        tint[d + 1] = bright * (nucleus ? 0.85 : 1);
        tint[d + 2] = bright * (nucleus ? 1.4 : 1);
        uv[2 * dst] = (i + u) / cells;
        uv[2 * dst + 1] = v;
        dst++;
      };
      const tri = (u: number, v: number, w: number) => {
        idx[k++] = u;
        idx[k++] = dot > 0 ? v : w;
        idx[k++] = dot > 0 ? w : v;
      };
      const c = dst;
      const shift = 0.086 * Math.sin(i * 3.74);
      add(0.5, 0.5 + shift, high, 0, 0, 0.72, true);
      for (let row = 0; row < level.length; row++) {
        const first = dst;
        for (let j = 0; j < SIDES; j++) {
          const s = rings[row][j];
          add(0.5 + s.u, 0.5 + s.v + (row < 2 ? shift : 0), high * depth[row], s.x * slope[row] / w,
            s.y * slope[row] / h, value[row], row === 0);
          const m = first + j, next = first + (j + 1) % SIDES;
          if (!row) tri(c, m, next);
          else {
            tri(m - SIDES, m, next);
            tri(m - SIDES, next, next - SIDES);
          }
        }
      }
    }
    const tmp = a; a = b; b = tmp;
  }
  const visible = pos.subarray(0, 3 * dst);
  const result = { pos: visible, nrm: nrm.subarray(0, 3 * dst), tint: tint.subarray(0, 3 * dst),
    rest: visible, uv: uv.subarray(0, 2 * dst), idx: idx.subarray(0, k) };
  perfCount('meshBuild');
  perfCount('meshVerts', dst);
  const entries = previous ?? new Map<number, Mesh>();
  entries.set(key, result);
  if (!previous) cache.set(strip, entries);
  return result;
}
