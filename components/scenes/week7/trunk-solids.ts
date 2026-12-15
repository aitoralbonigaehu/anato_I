import type { Mesh } from '@/lib/three-d/mesh';
import { fillLoops } from '@/lib/three-d/profile';

/**
 * Solids built from flat outlines (x = the embryo's left, z = ventral) stacked along y: topic 7's trunk is made of
 * its own transverse section, so every part is an outline going down from the cut. Light enough to rebuild while it
 * grows: a few hundred points each, no distance fields.
 */

export type P2 = [number, number];
export interface Level {
  y: number;
  pts: P2[];
}

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const area2 = (p: readonly (readonly [number, number])[]) => {
  let s = 0;
  for (let i = 0; i < p.length; i++) {
    const a = p[i], b = p[(i + 1) % p.length];
    s += a[0] * b[1] - b[0] * a[1];
  }
  return s / 2;
};
export const ccw = (p: P2[]) => (area2(p) > 0 ? p : [...p].reverse());
export const ring2 = (c: P2, rx: number, rz = rx, n = 24): P2[] => Array.from({ length: n }, (_, i) => [c[0] + rx * Math.cos((i / n) * 2 * Math.PI), c[1] + rz * Math.sin((i / n) * 2 * Math.PI)]);

export class Builder7 {
  private pos: number[] = [];
  private idx: number[] = [];
  v(x: number, y: number, z: number) {
    this.pos.push(x, y, z);
    return this.pos.length / 3 - 1;
  }
  t(a: number, b: number, c: number) {
    this.idx.push(a, b, c);
  }
  /** Corners a–b below, c–d above (or any strip): `f` picks the side that is seen, (b − a) × (c − a) when true. */
  quad(a: number, b: number, c: number, d: number, f: boolean) {
    if (f) this.idx.push(a, b, c, b, d, c);
    else this.idx.push(a, c, b, b, c, d);
  }
  mesh(): Mesh {
    const p = new Float32Array(this.pos), n = new Float32Array(p.length), id = this.idx;
    for (let i = 0; i < id.length; i += 3) {
      const a = id[i] * 3, b = id[i + 1] * 3, c = id[i + 2] * 3;
      const ux = p[b] - p[a], uy = p[b + 1] - p[a + 1], uz = p[b + 2] - p[a + 2];
      const vx = p[c] - p[a], vy = p[c + 1] - p[a + 1], vz = p[c + 2] - p[a + 2];
      const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
      for (let j = 0; j < 3; j++) {
        const k = id[i + j] * 3;
        n[k] += nx;
        n[k + 1] += ny;
        n[k + 2] += nz;
      }
    }
    for (let i = 0; i < n.length; i += 3) {
      const l = Math.hypot(n[i], n[i + 1], n[i + 2]) || 1;
      n[i] /= l;
      n[i + 1] /= l;
      n[i + 2] /= l;
    }
    return { pos: p, nrm: n, uv: new Float32Array((p.length / 3) * 2), idx: new Uint32Array(id) };
  }
}

/** Flat faces over `loops` (outer anticlockwise, holes clockwise) at a height; `up` = the side that is seen. */
export function plate(b: Builder7, loops: P2[][], y: number, up = true) {
  const { pts, tris } = fillLoops(loops);
  const k = pts.map((q) => b.v(q[0], y, q[1]));
  for (let i = 0; i < tris.length; i += 3) {
    if (up) b.t(k[tris[i]], k[tris[i + 2]], k[tris[i + 1]]);
    else b.t(k[tris[i]], k[tris[i + 1]], k[tris[i + 2]]);
  }
}

/** Outlines stacked into a solid (same number of points at every level, from the bottom up), its ends closed. */
export function solid(levels: Level[], o: { top?: boolean; bottom?: boolean; holes?: P2[][] } = {}): Mesh {
  const b = new Builder7(), n = levels[0].pts.length;
  const out = area2(levels[0].pts) < 0;
  const rows = levels.map((l) => l.pts.map((q) => b.v(q[0], l.y, q[1])));
  for (let j = 0; j < rows.length - 1; j++)
    for (let i = 0; i < n; i++) b.quad(rows[j][i], rows[j][(i + 1) % n], rows[j + 1][i], rows[j + 1][(i + 1) % n], out);
  const end = levels[levels.length - 1];
  if (o.top !== false) plate(b, [ccw(end.pts), ...(o.holes ?? []).map((h) => [...ccw(h)].reverse())], end.y);
  if (o.bottom) plate(b, [ccw(levels[0].pts)], levels[0].y, false);
  return b.mesh();
}

/**
 * A layer lying on a wall: from line `a` (on the wall) to line `c` (its free face), each point with its own heights.
 * Only what can be seen is built: the free face, which looks towards `facing`, and the cut edges above and below.
 */
export function layer(a: readonly P2[], c: readonly P2[], lo: (i: number) => number, hi: (i: number) => number, facing: P2, rows = 1, closed = false): Mesh {
  const b = new Builder7(), n = a.length, N = closed ? n : n - 1;
  const m = Math.min(N - 1, Math.floor(n / 2)), q = c[m], r = c[(m + 1) % n];
  const s = -(r[1] - q[1]) * (facing[0] - q[0]) + (r[0] - q[0]) * (facing[1] - q[1]) > 0;
  const face = Array.from({ length: rows + 1 }, (_, j) => c.map((w, i) => b.v(w[0], lerp(lo(i), hi(i), j / rows), w[1])));
  for (let j = 0; j < rows; j++) for (let i = 0; i < N; i++) b.quad(face[j][i], face[j][(i + 1) % n], face[j + 1][i], face[j + 1][(i + 1) % n], s);
  for (const [h, f] of [[hi, s], [lo, !s]] as const) {
    const p = c.map((w, i) => b.v(w[0], h(i), w[1])), u = a.map((w, i) => b.v(w[0], h(i), w[1]));
    for (let i = 0; i < N; i++) b.quad(p[i], p[(i + 1) % n], u[i], u[(i + 1) % n], f);
  }
  return b.mesh();
}

const within = (poly: readonly P2[], x: number, z: number) => {
  let k = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const a = poly[i], b = poly[j];
    if (a[1] > z !== b[1] > z && x < ((b[0] - a[0]) * (z - a[1])) / (b[1] - a[1]) + a[0]) k = !k;
  }
  return k;
};

/** A layer whose free face `c` must look away from the solid `body` it covers: turned round if it was built the other way. */
export function outwards(m: Mesh, c: readonly P2[], body: readonly P2[] = c): Mesh {
  let inn = 0;
  for (let k = 0; k < c.length; k += 3) inn += within(body, c[k][0] + m.nrm[k * 3] * 0.012, c[k][1] + m.nrm[k * 3 + 2] * 0.012) ? 1 : -1;
  if (inn <= 0) return m;
  const idx = new Uint32Array(m.idx.length);
  for (let i = 0; i < idx.length; i += 3) {
    idx[i] = m.idx[i];
    idx[i + 1] = m.idx[i + 2];
    idx[i + 2] = m.idx[i + 1];
  }
  return { ...m, nrm: m.nrm.map((v) => -v), idx };
}

/** An upright tube cut across: its wall, and its hollow seen going down from the cut. */
export function pipe(c: (y: number) => P2, r: number, lumen: number, y0: number, y1: number): { wall: Mesh; hole: Mesh } {
  const ys = Array.from({ length: 9 }, (_, i) => lerp(y0, y1, i / 8));
  const top = ring2(c(y1), lumen);
  const wall = solid(ys.map((y) => ({ y, pts: ring2(c(y), r) })), { holes: [top], bottom: true });
  const b = new Builder7(), n = top.length;
  const p = top.map((q) => b.v(q[0], y1, q[1])), q = top.map((w) => b.v(w[0], y1 - 0.1, w[1]));
  for (let i = 0; i < n; i++) b.quad(q[i], q[(i + 1) % n], p[i], p[(i + 1) % n], true);
  plate(b, [ccw(top)], y1 - 0.1);
  return { wall, hole: b.mesh() };
}
