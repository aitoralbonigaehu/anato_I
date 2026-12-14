// @ts-expect-error three ships this module without typings.
import earcut from 'three/src/extras/lib/earcut.js';
import type { Mesh } from './mesh';
import { surfaceMesh, type SDF } from './sdf';
import type { V3 } from './math';

/**
 * Exact flat cuts and extruded profiles, where a surface grid cannot be trusted:
 *
 * - A thin layer (a meninx, a membrane) meshed straight from its distance field needs a grid finer than its
 *   thickness, or both of its faces fall in one cell and the mesh breaks into dark teeth. Here a layer is built from
 *   its two faces, each the surface of a thick solid, so any grid fits.
 * - A solid cut by a plane (the brain halved, a block of cord) meshed with the cut in its field gets a staircase
 *   along the cut's rim. Here the uncut surface is clipped exactly at the plane, and the cut face is a flat cap
 *   traced on a fine 2D grid and triangulated (earcut).
 * - A prism (anything drawn as a 2D section extruded along z) is built from its outline: straight walls, two caps.
 */

export type F2 = (u: number, v: number) => number;
/**
 * A field made of other fields can say what it comes down to near one place: `near(x, y, r)` is a field equal to it
 * within r of (x, y), without the parts that cannot matter there (`traceLoops` asks block by block: a head's section
 * of thirty shapes is one or two shapes in any small block of it). Optional: a plain function is read as it is.
 */
export type Near2 = F2 & { near?: (x: number, y: number, r: number) => F2 };
type P2 = [number, number];
type MutableV3 = [number, number, number];

/**
 * The closed outlines of the region g < 0 (marching squares over [lo, hi] at step h), each oriented with the region
 * on its left: outer outlines counter-clockwise, holes clockwise. The grid is padded so every outline closes.
 */
export function contourLoops(g: F2, lo: P2, hi: P2, h: number): P2[][] {
  const u0 = lo[0] - h, v0 = lo[1] - h;
  const nu = Math.ceil((hi[0] - lo[0]) / h) + 3, nv = Math.ceil((hi[1] - lo[1]) / h) + 3;
  const val = new Float64Array(nu * nv);
  // Narrow band: a coarse grid first, fine samples only where the outline can be near (a distance-like field).
  const B = 4, cu = Math.ceil((nu - 1) / B) + 1, cv = Math.ceil((nv - 1) / B) + 1;
  const coarse = new Float64Array(cu * cv);
  for (let j = 0; j < cv; j++) for (let i = 0; i < cu; i++) coarse[i + cu * j] = g(u0 + i * B * h, v0 + j * B * h);
  const reach = B * h * 1.9;
  for (let j = 0; j < nv; j++)
    for (let i = 0; i < nu; i++) {
      const c = coarse[Math.round(i / B) + cu * Math.round(j / B)];
      const x = Math.abs(c) > reach ? c : g(u0 + i * h, v0 + j * h);
      const border = i === 0 || j === 0 || i === nu - 1 || j === nv - 1;
      val[i + nu * j] = border ? Math.max(1e-9, Math.abs(x)) : x;
    }
  const V = (i: number, j: number) => val[i + nu * j];
  // Encode each horizontal edge as an even index and each vertical edge as an odd index.
  const Hid = (i: number, j: number) => 2 * (i + nu * j);
  const Vid = (i: number, j: number) => 2 * (i + nu * j) + 1;
  const point = new Map<number, P2>();
  const cross = (id: number): P2 => {
    let p = point.get(id);
    if (p) return p;
    const c = id >> 1, i = c % nu, j = (c - i) / nu;
    const a = V(i, j);
    const b = id & 1 ? V(i, j + 1) : V(i + 1, j);
    const t = a / (a - b);
    p = id & 1 ? [u0 + i * h, v0 + (j + t) * h] : [u0 + (i + t) * h, v0 + j * h];
    point.set(id, p);
    return p;
  };
  const next = new Map<number, number>();
  for (let j = 0; j < nv - 1; j++)
    for (let i = 0; i < nu - 1; i++) {
      // Corners counter-clockwise and the edges between them, in the same order.
      const a = V(i, j), b = V(i + 1, j), c = V(i + 1, j + 1), d = V(i, j + 1);
      const inside = a < 0;
      if ((b < 0) === inside && (c < 0) === inside && (d < 0) === inside) continue;
      const e = [Hid(i, j), Vid(i + 1, j), Hid(i, j + 1), Vid(i, j)];
      const ins = [inside, b < 0, c < 0, d < 0];
      const out: number[] = [], into: number[] = [];
      for (let q = 0; q < 4; q++) {
        if (ins[q] === ins[(q + 1) % 4]) continue;
        (ins[q] ? out : into).push(q);
      }
      if (!out.length) continue;
      if (out.length === 1) {
        next.set(e[out[0]], e[into[0]]);
        continue;
      }
      // A saddle: the centre decides whether the inside corners join (cut the outside corners off) or not.
      const joined = a + b + c + d < 0;
      for (const q of out) {
        let r = q;
        if (joined) {
          do r = (r + 1) % 4;
          while (!into.includes(r));
        } else {
          do r = (r + 3) % 4;
          while (!into.includes(r));
        }
        next.set(e[q], e[r]);
      }
    }
  const loops: P2[][] = [];
  const seen = new Set<number>();
  for (const start of next.keys()) {
    if (seen.has(start)) continue;
    const loop: P2[] = [];
    let id: number | undefined = start;
    while (id !== undefined && !seen.has(id)) {
      seen.add(id);
      loop.push(cross(id));
      id = next.get(id);
    }
    if (id !== start) continue;
    const lean = simplify(loop, h * 0.03);
    if (lean.length >= 3) loops.push(lean);
  }
  return loops;
}

/** Drop the points that lie on the line through their neighbours (straight runs make sliver triangles). */
function simplify(loop: P2[], tol: number): P2[] {
  const out: P2[] = [];
  const n = loop.length;
  for (let i = 0; i < n; i++) {
    const a = out.length ? out[out.length - 1] : loop[n - 1], p = loop[i], b = loop[(i + 1) % n];
    const dx = b[0] - a[0], dy = b[1] - a[1];
    const len = Math.hypot(dx, dy);
    const off = len < 1e-12 ? Math.hypot(p[0] - a[0], p[1] - a[1]) : Math.abs((p[0] - a[0]) * dy - (p[1] - a[1]) * dx) / len;
    if (off > tol) out.push(p);
  }
  return out;
}

// ———————————————————————— the fast tracer (shapes that change while a stage plays) ————————————————————————

let tVal = new Float64Array(0);
let tStamp = new Int32Array(0);
let tNext = new Int32Array(0);
let tMark = new Int32Array(0);
let tRun = 0;

/**
 * The same outlines as `contourLoops`, for shapes re-traced while a stage plays: the field is only read near its
 * outline (blocks of cells are dropped when the value at their middle says no outline can reach them), and
 * each outline keeps only the points it needs to stay within `tol` of the traced one (and no stretch longer than
 * `longest`, where a name's dot looks for a place among the surface's points). 20–60 times faster, with a
 * tenth of the triangles. The field must be distance-like: never steeper than about 1 (a distance, or anything made
 * of distances by min, max and smooth unions).
 */
export function traceLoops(g: F2, lo: P2, hi: P2, h: number, tol = h * 0.05, longest = Infinity): P2[][] {
  const u0 = lo[0] - h, v0 = lo[1] - h;
  const nu = Math.ceil((hi[0] - lo[0]) / h) + 3, nv = Math.ceil((hi[1] - lo[1]) / h) + 3;
  const size = nu * nv;
  if (tVal.length < size) {
    tVal = new Float64Array(size);
    tStamp = new Int32Array(size);
    tNext = new Int32Array(size * 2);
    tMark = new Int32Array(size * 2);
    tRun = 0;
  }
  // `run` marks what this trace wrote in the shared arrays (an edge linked: run, an edge walked: −run).
  const run = ++tRun;
  const val = tVal, stamp = tStamp, next = tNext, mark = tMark;
  // The field as it is in the block being read.
  let f: F2 = g;
  const V = (i: number, j: number) => {
    const c = i + nu * j;
    if (stamp[c] === run) return val[c];
    stamp[c] = run;
    const x = f(u0 + i * h, v0 + j * h);
    return (val[c] = i === 0 || j === 0 || i === nu - 1 || j === nv - 1 ? Math.max(1e-9, Math.abs(x)) : x);
  };
  const starts: number[] = [];
  const link = (a: number, b: number) => {
    next[a] = b;
    mark[a] = run;
    starts.push(a);
  };
  const cell = (i: number, j: number) => {
    const a = V(i, j), b = V(i + 1, j), c = V(i + 1, j + 1), d = V(i, j + 1);
    const code = (a < 0 ? 1 : 0) | (b < 0 ? 2 : 0) | (c < 0 ? 4 : 0) | (d < 0 ? 8 : 0);
    if (code === 0 || code === 15) return;
    // The cell's edges (even: horizontal, odd: vertical): bottom, right, top, left. Linked with the region on the left.
    const o = i + nu * j;
    const e0 = 2 * o, e1 = 2 * (o + 1) + 1, e2 = 2 * (o + nu), e3 = 2 * o + 1;
    switch (code) {
      case 1: return link(e0, e3);
      case 2: return link(e1, e0);
      case 3: return link(e1, e3);
      case 4: return link(e2, e1);
      case 6: return link(e2, e0);
      case 7: return link(e2, e3);
      case 8: return link(e3, e2);
      case 9: return link(e0, e2);
      case 11: return link(e1, e2);
      case 12: return link(e3, e1);
      case 13: return link(e0, e1);
      case 14: return link(e3, e0);
      // Saddles: the middle decides whether the two inside corners join.
      case 5:
        if (a + b + c + d < 0) link(e0, e1), link(e2, e3);
        else link(e0, e3), link(e2, e1);
        return;
      default:
        if (a + b + c + d < 0) link(e1, e2), link(e3, e0);
        else link(e1, e0), link(e3, e2);
    }
  };
  // Blocks of 64, 16 and 4 cells: one no outline can reach is dropped. The outermost ring of samples is forced
  // outside, so a region running past the box is closed along its border: a block there is also read when it is inside.
  const steep = 1.1;
  const block = (g: F2, I: number, J: number, n: number) => {
    const x = u0 + (I + n / 2) * h, y = v0 + (J + n / 2) * h, r = n * h * 0.7072 * steep;
    const d = g(x, y);
    if (d > r || (d < -r && I > 0 && J > 0 && I + n < nu - 2 && J + n < nv - 2)) return;
    const i1 = Math.min(I + n, nu - 1), j1 = Math.min(J + n, nv - 1);
    if (n === 4) {
      f = (g as Near2).near?.(x, y, r) ?? g;
      for (let j = J; j < j1; j++) for (let i = I; i < i1; i++) cell(i, j);
      return;
    }
    const here = (g as Near2).near?.(x, y, r) ?? g;
    const m = n / 4;
    for (let j = J; j < j1; j += m) for (let i = I; i < i1; i += m) block(here, i, j, m);
  };
  for (let J = 0; J < nv - 1; J += 64) for (let I = 0; I < nu - 1; I += 64) block(g, I, J, 64);
  const point = (id: number): P2 => {
    const c = id >> 1, i = c % nu, j = (c - i) / nu;
    const a = val[c], b = id & 1 ? val[c + nu] : val[c + 1];
    const t = a / (a - b);
    return id & 1 ? [u0 + i * h, v0 + (j + t) * h] : [u0 + (i + t) * h, v0 + j * h];
  };
  const loops: P2[][] = [];
  for (const start of starts) {
    if (mark[start] !== run) continue;
    const loop: P2[] = [];
    let id = start;
    while (mark[id] === run) {
      mark[id] = -run;
      loop.push(point(id));
      id = next[id];
    }
    if (id !== start) continue;
    const lean = thin(loop, tol, longest);
    if (lean.length >= 3) loops.push(lean);
  }
  return loops;
}

/**
 * `traceLoops` for a region that is its own mirror image across u = 0: only the side u ≤ 0 is traced, the other is its
 * copy. Where the region crosses the middle, the two sides meet along it (`extrudeProfile` builds no wall there).
 */
export function traceMirrored(g: F2, lo: P2, hi: P2, h: number): P2[][] {
  const side: Near2 = (u, v) => Math.max(g(u, v), u);
  side.near = (u, v, r) => {
    const f = (g as Near2).near?.(u, v, r) ?? g;
    return u < -r ? f : (a, b) => Math.max(f(a, b), a);
  };
  const left = traceLoops(side, lo, [Math.min(hi[0], 2 * h), hi[1]], h);
  for (const l of left) for (const p of l) if (p[0] > -1e-7) p[0] = 0;
  return [...left, ...left.map((l) => l.map(([u, v]): P2 => [u ? -u : 0, v]).reverse())];
}

/**
 * The points a closed outline needs to stay within `tol` of itself: from each kept point, as far as one straight
 * line passes within `tol` of everything skipped (the directions still allowed narrow point by point).
 */
function thin(loop: P2[], tol: number, longest: number): P2[] {
  const n = loop.length;
  if (n < 8) return loop;
  // Start at the corner farthest from the first point, not in the middle of a straight run.
  let s = 0, far = -1;
  for (let i = 0; i < n; i++) {
    const d = (loop[i][0] - loop[0][0]) ** 2 + (loop[i][1] - loop[0][1]) ** 2;
    if (d > far) (far = d), (s = i);
  }
  const at = (k: number) => loop[(s + k) % n];
  const out: P2[] = [at(0)];
  let a = 0;
  while (a < n) {
    const A = at(a);
    // Directions are measured from the first step's, so the angles never wrap.
    const b0 = at(a + 1);
    const base = Math.atan2(b0[1] - A[1], b0[0] - A[0]);
    let lo = -1.2, hi = 1.2, best = a + 1;
    for (let k = a + 1; k <= n; k++) {
      const P = at(k);
      const dx = P[0] - A[0], dy = P[1] - A[1];
      const r = Math.sqrt(dx * dx + dy * dy);
      if (r < 1e-12) {
        if (k > a + 1) break;
        continue;
      }
      let th = Math.atan2(dy, dx) - base;
      if (th > Math.PI) th -= 2 * Math.PI;
      else if (th < -Math.PI) th += 2 * Math.PI;
      if (r > longest && k > a + 1) break;
      if (th >= lo && th <= hi) best = k;
      else if (k > a + 1) break;
      if (r > tol) {
        const w = Math.asin(tol / r);
        lo = Math.max(lo, th - w);
        hi = Math.min(hi, th + w);
        if (lo > hi) break;
      }
    }
    a = best;
    if (a < n) out.push(at(a));
  }
  return out;
}

const area2 = (l: P2[]) => {
  let a = 0;
  for (let i = 0; i < l.length; i++) {
    const p = l[i], q = l[(i + 1) % l.length];
    a += p[0] * q[1] - q[0] * p[1];
  }
  return a / 2;
};
const insideLoop = (l: P2[], p: P2) => {
  let c = false;
  for (let i = 0, j = l.length - 1; i < l.length; j = i++) {
    const a = l[i], b = l[j];
    if (a[1] > p[1] !== b[1] > p[1] && p[0] < ((b[0] - a[0]) * (p[1] - a[1])) / (b[1] - a[1]) + a[0]) c = !c;
  }
  return c;
};

/** The region inside `loops` as triangles, each counter-clockwise: points and index triples. */
export function fillLoops(loops: P2[][]): { pts: P2[]; tris: number[] } {
  const withA = loops.map((l) => ({ l, a: area2(l) }));
  const outers = withA.filter((x) => x.a > 0).sort((a, b) => a.a - b.a);
  const holes = outers.map(() => [] as P2[][]);
  for (const hl of withA.filter((x) => x.a < 0)) {
    const k = outers.findIndex((o) => insideLoop(o.l, hl.l[0]));
    if (k >= 0) holes[k].push(hl.l);
  }
  const pts: P2[] = [], tris: number[] = [];
  outers.forEach((o, k) => {
    const base = pts.length;
    const data: number[] = [], holeIdx: number[] = [];
    const add = (l: P2[]) => l.forEach((p) => (data.push(p[0], p[1]), pts.push(p)));
    add(o.l);
    for (const hl of holes[k]) {
      holeIdx.push(data.length / 2);
      add(hl);
    }
    const t: number[] = earcut(data, holeIdx, 2);
    for (let i = 0; i < t.length; i += 3) {
      const a = pts[base + t[i]], b = pts[base + t[i + 1]], c = pts[base + t[i + 2]];
      const ccw = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) > 0;
      tris.push(base + t[i], base + (ccw ? t[i + 1] : t[i + 2]), base + (ccw ? t[i + 2] : t[i + 1]));
    }
  });
  return { pts, tris };
}

class Builder {
  pos: number[] = [];
  nrm: number[] = [];
  idx: number[] = [];
  v(p: V3, n: V3) {
    this.pos.push(p[0], p[1], p[2]);
    this.nrm.push(n[0], n[1], n[2]);
    return this.pos.length / 3 - 1;
  }
  mesh(): Mesh {
    return { pos: new Float32Array(this.pos), nrm: new Float32Array(this.nrm), uv: new Float32Array((this.pos.length / 3) * 2), idx: new Uint32Array(this.idx) };
  }
}

/**
 * The 2D region d2 < 0 (x, y) extruded from z0 to z1: walls straight along z (normals from the outline, smooth
 * except at sharp corners) and two flat caps. Exact at any thinness: `h` only sets how finely the outline is traced.
 * `trace`: `traceLoops` for a shape that changes while its stage plays.
 */
export function extrudeProfile(d2: F2, lo: P2, hi: P2, h: number, z0: number, z1: number, trace: (g: F2, lo: P2, hi: P2, h: number) => P2[][] = contourLoops): Mesh {
  const loops = trace(d2, lo, hi, h);
  const b = new Builder();
  for (const l of loops) {
    const n = l.length;
    // Each segment's outward normal (the region is on the loop's left, so outward is to the right).
    const sn = l.map((p, i) => {
      const q = l[(i + 1) % n];
      const dx = q[0] - p[0], dy = q[1] - p[1];
      const len = Math.hypot(dx, dy) || 1;
      return [dy / len, -dx / len] as P2;
    });
    // A traced corner is clipped by one small segment: both its turns count as sharp (a smooth outline turns far less).
    const sharp = trace === contourLoops ? 0.6 : 0.88;
    // At a corner (a lining cut in two parts, the midline of a mirrored one) the wall goes on bending as it did: the
    // segment is an arc, so its normal there mirrors the one at its other end. Flat, the joint showed as a crease.
    const bent = (seg: number, first: boolean): V3 => {
      const a = sn[seg], o = sn[(seg + (first ? 1 : n - 1)) % n];
      if (a[0] * o[0] + a[1] * o[1] < sharp) return [a[0], a[1], 0];
      const x = a[0] + o[0], y = a[1] + o[1], len = Math.hypot(x, y) || 1;
      const d = (2 * (x * a[0] + y * a[1])) / len;
      return [d * a[0] - x / len, d * a[1] - y / len, 0];
    };
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      if (trace === traceMirrored && l[i][0] === 0 && l[j][0] === 0) continue;
      // Vertex normals: averaged with the neighbouring segment unless the turn is sharp (then flat).
      const at = (k: number, seg: number): V3 => {
        const other = k === seg ? (seg + n - 1) % n : (seg + 1) % n;
        const a = sn[seg], o = sn[other];
        if (a[0] * o[0] + a[1] * o[1] < sharp) return trace === contourLoops ? [a[0], a[1], 0] : bent(seg, k === seg);
        const x = a[0] + o[0], y = a[1] + o[1], len = Math.hypot(x, y) || 1;
        return [x / len, y / len, 0];
      };
      const ni = at(i, i), nj = at(j, i);
      const A = b.v([l[i][0], l[i][1], z0], ni), B = b.v([l[j][0], l[j][1], z0], nj);
      const C = b.v([l[j][0], l[j][1], z1], nj), D = b.v([l[i][0], l[i][1], z1], ni);
      b.idx.push(A, B, C, A, C, D);
    }
  }
  const { pts, tris } = fillLoops(loops);
  for (const [z, s] of [[z1, 1], [z0, -1]] as const) {
    const base = b.pos.length / 3;
    for (const p of pts) b.v([p[0], p[1], z], [0, 0, s]);
    for (let t = 0; t < tris.length; t += 3)
      if (s > 0) b.idx.push(base + tris[t], base + tris[t + 1], base + tris[t + 2]);
      else b.idx.push(base + tris[t], base + tris[t + 2], base + tris[t + 1]);
  }
  return b.mesh();
}

/**
 * Outlines given point by point (a section drawn from its own formulas: a body's back, a folding plate) extruded from
 * z0 to z1: walls straight along z and two flat caps. Outer outlines in either sense (turned counter-clockwise here),
 * `holes` cut out of them. Wall normals are averaged along a smooth outline and split where it turns by more than
 * `crease` degrees. `front: false` leaves the z1 cap out (a cut face drawn by another mesh, e.g. a cell relief).
 */
export function extrudeLoops(outer: P2[][], z0: number, z1: number, o: { holes?: P2[][]; crease?: number; front?: boolean } = {}): Mesh {
  const clean = (l: P2[], ccw: boolean) => {
    const out: P2[] = [];
    for (const p of l) {
      const last = out[out.length - 1];
      if (!last || Math.hypot(p[0] - last[0], p[1] - last[1]) > 1e-6) out.push(p);
    }
    while (out.length > 2 && Math.hypot(out[0][0] - out[out.length - 1][0], out[0][1] - out[out.length - 1][1]) <= 1e-6) out.pop();
    return area2(out) > 0 === ccw ? out : out.reverse();
  };
  const loops = [...outer.map((l) => clean(l, true)), ...(o.holes ?? []).map((l) => clean(l, false))].filter((l) => l.length > 2);
  const sharp = Math.cos(((o.crease ?? 35) * Math.PI) / 180);
  const b = new Builder();
  for (const l of loops) {
    const n = l.length;
    const sn = l.map((p, i) => {
      const q = l[(i + 1) % n];
      const dx = q[0] - p[0], dy = q[1] - p[1];
      const len = Math.hypot(dx, dy) || 1;
      return [dy / len, -dx / len] as P2;
    });
    const at = (seg: number, other: number): V3 => {
      const a = sn[seg], c = sn[other];
      if (a[0] * c[0] + a[1] * c[1] < sharp) return [a[0], a[1], 0];
      const x = a[0] + c[0], y = a[1] + c[1], len = Math.hypot(x, y) || 1;
      return [x / len, y / len, 0];
    };
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      const ni = at(i, (i + n - 1) % n), nj = at(i, j);
      const A = b.v([l[i][0], l[i][1], z0], ni), B = b.v([l[j][0], l[j][1], z0], nj);
      const C = b.v([l[j][0], l[j][1], z1], nj), D = b.v([l[i][0], l[i][1], z1], ni);
      b.idx.push(A, B, C, A, C, D);
    }
  }
  const { pts, tris } = fillLoops(loops);
  for (const [z, s] of [[z1, 1], [z0, -1]] as const) {
    if (s > 0 && o.front === false) continue;
    const base = b.pos.length / 3;
    for (const p of pts) b.v([p[0], p[1], z], [0, 0, s]);
    for (let t = 0; t < tris.length; t += 3)
      if (s > 0) b.idx.push(base + tris[t], base + tris[t + 1], base + tris[t + 2]);
      else b.idx.push(base + tris[t], base + tris[t + 2], base + tris[t + 1]);
  }
  return b.mesh();
}

/** Keep 1 retains coordinates at or below the cut plane. Keep -1 retains coordinates at or above it. */
export interface Cut {
  axis: 0 | 1 | 2;
  at: number;
  keep: 1 | -1;
}

/** Clip a mesh at a plane exactly: triangles crossing it are cut along it (no saw teeth). */
function clip(m: Mesh, c: Cut): Mesh {
  const P = m.pos, N = m.nrm;
  const b = new Builder();
  const nv = P.length / 3;
  const keepV = new Int32Array(nv).fill(-1);
  const cutV = new Map<number, number>();
  const s = (i: number) => c.keep * (P[i * 3 + c.axis] - c.at);
  const vert = (i: number) => {
    if (keepV[i] < 0)
      keepV[i] = b.v([P[i * 3], P[i * 3 + 1], P[i * 3 + 2]], [N[i * 3], N[i * 3 + 1], N[i * 3 + 2]]);
    return keepV[i];
  };
  const edge = (i: number, j: number) => {
    if (s(i) === 0) return vert(i);
    if (s(j) === 0) return vert(j);
    const key = i < j ? i * nv + j : j * nv + i;
    let k = cutV.get(key);
    if (k === undefined) {
      const t = s(i) / (s(i) - s(j));
      const p: MutableV3 = [0, 0, 0], n: MutableV3 = [0, 0, 0];
      for (let a = 0; a < 3; a++) {
        p[a] = P[i * 3 + a] + (P[j * 3 + a] - P[i * 3 + a]) * t;
        n[a] = N[i * 3 + a] + (N[j * 3 + a] - N[i * 3 + a]) * t;
      }
      p[c.axis] = c.at;
      const l = Math.hypot(n[0], n[1], n[2]) || 1;
      cutV.set(key, (k = b.v(p, [n[0] / l, n[1] / l, n[2] / l])));
    }
    return k;
  };
  for (let t = 0; t < m.idx.length; t += 3) {
    const a = m.idx[t], bb = m.idx[t + 1], cc = m.idx[t + 2];
    const aIn = s(a) <= 0, bIn = s(bb) <= 0, cIn = s(cc) <= 0;
    if (!aIn && !bIn && !cIn) continue;
    if (aIn && bIn && cIn) {
      b.idx.push(vert(a), vert(bb), vert(cc));
      continue;
    }
    // Walk the triangle in order, keeping inside corners and the crossings: a triangle or a quad, same winding.
    const tri = [a, bb, cc], inside = [aIn, bIn, cIn];
    const poly: number[] = [];
    for (let q = 0; q < 3; q++) {
      const a = tri[q], bb = tri[(q + 1) % 3];
      if (inside[q]) poly.push(vert(a));
      if (inside[q] !== inside[(q + 1) % 3]) poly.push(edge(a, bb));
    }
    for (let q = 1; q + 1 < poly.length; q++)
      if (poly[0] !== poly[q] && poly[0] !== poly[q + 1] && poly[q] !== poly[q + 1])
        b.idx.push(poly[0], poly[q], poly[q + 1]);
  }
  return b.mesh();
}

/**
 * Cache a field on a fixed lattice shared by surfaces at different offsets and by their caps.
 * ask for the same points again and again. Points off the lattice are computed as usual.
 */
export function onLattice(f: SDF, lo: V3, hi: V3, h: number): SDF {
  const n = [0, 1, 2].map((a) => Math.max(1, Math.ceil((hi[a] - lo[a]) / h) + 4));
  const memo = new Float32Array(n[0] * n[1] * n[2]).fill(NaN);
  const idx = (x: number, o: number, len: number) => {
    const t = (x - o) / h;
    const i = Math.round(t);
    return Math.abs(t - i) < 1e-6 && i >= 0 && i < len ? i : -1;
  };
  return (x, y, z) => {
    const i = idx(x, lo[0], n[0]), j = idx(y, lo[1], n[1]), k = idx(z, lo[2], n[2]);
    if (i < 0 || j < 0 || k < 0) return f(x, y, z);
    const key = i + n[0] * (j + n[1] * k);
    let v = memo[key];
    if (v !== v) memo[key] = v = f(x, y, z);
    return v;
  };
}

/** Reverse a mesh's faces (an inner face of a layer looks inwards). */
function flipMesh(m: Mesh): Mesh {
  const idx = Uint32Array.from(m.idx);
  for (let t = 0; t < idx.length; t += 3) {
    const s = idx[t + 1];
    idx[t + 1] = idx[t + 2];
    idx[t + 2] = s;
  }
  return { ...m, nrm: m.nrm.map((x) => -x), idx };
}

function mergeMeshes(ms: Mesh[]): Mesh {
  const coordinates = ms.reduce((sum, m) => sum + m.pos.length, 0);
  const pos = new Float32Array(coordinates), nrm = new Float32Array(coordinates);
  const idx = new Uint32Array(ms.reduce((sum, m) => sum + m.idx.length, 0));
  let offset = 0, index = 0;
  for (const m of ms) {
    pos.set(m.pos, offset);
    nrm.set(m.nrm, offset);
    const base = offset / 3;
    for (const i of m.idx) idx[index++] = base + i;
    offset += m.pos.length;
  }
  return { pos, nrm, idx, uv: new Float32Array((coordinates / 3) * 2) };
}

export interface CutSolid {
  /**
   * The faces, each the surface of an uncut field (no cut in it), or a surface already built (reaching past the
   * cuts); an inner face of a layer has `flip`, and `push` moves a face along its normals (a hair, so two layers'
   * faces never coincide).
   */
  faces: (({ f: SDF } | { mesh: Mesh }) & { flip?: boolean; push?: number })[];
  /** The solid's own field (inside < 0), read on the cut planes for the caps. */
  solid: SDF;
  /** The kept box (the faces' grid reaches a little past the cuts). */
  lo: V3;
  hi: V3;
  step: number;
  cuts: Cut[];
  /** The caps' 2D tracing step (fine: it only costs 2D samples). */
  capStep: number;
}

/**
 * A solid (or a layer) cut by planes: its faces from their own fields, clipped exactly at each plane, and a flat
 * cap on each plane where the solid is cut. The cap is traced from the solid's field, so it is exact however thin
 * the layer or sharp the rim.
 */
export function cutSolid(o: CutSolid): Mesh {
  const lo: MutableV3 = [...o.lo], hi: MutableV3 = [...o.hi];
  for (const c of o.cuts) {
    if (c.keep > 0) hi[c.axis] = Math.max(hi[c.axis], c.at + 2 * o.step);
    else lo[c.axis] = Math.min(lo[c.axis], c.at - 2 * o.step);
  }
  const parts: Mesh[] = [];
  for (const face of o.faces) {
    let m = 'mesh' in face ? face.mesh : surfaceMesh(face.f, lo, hi, o.step);
    if (face.push) m = { ...m, pos: m.pos.map((x, i) => x + m.nrm[i] * face.push!) };
    if (face.flip) m = flipMesh(m);
    for (const c of o.cuts) m = clip(m, c);
    parts.push(m);
  }
  for (const c of o.cuts) {
    const [ua, va] = ([0, 1, 2] as const).filter((a) => a !== c.axis) as [0 | 1 | 2, 0 | 1 | 2];
    const others = o.cuts.filter((x) => x !== c);
    const at = (u: number, v: number): V3 => {
      const p: MutableV3 = [0, 0, 0];
      p[c.axis] = c.at;
      p[ua] = u;
      p[va] = v;
      return p;
    };
    // The solid on the plane, inside the other cuts too.
    const g: F2 = (u, v) => {
      const p = at(u, v);
      let d = o.solid(p[0], p[1], p[2]);
      for (const x of others) d = Math.max(d, x.keep * (p[x.axis] - x.at));
      return d;
    };
    const loops = contourLoops(g, [o.lo[ua], o.lo[va]], [o.hi[ua], o.hi[va]], o.capStep);
    const { pts, tris } = fillLoops(loops);
    if (!tris.length) continue;
    const n: MutableV3 = [0, 0, 0];
    n[c.axis] = c.keep;
    const b = new Builder();
    for (const p of pts) b.v(at(p[0], p[1]), n);
    // Wind each triangle to face along the cap's outward normal.
    const ok = (c.axis === 1 ? -1 : 1) === c.keep;
    for (let t = 0; t < tris.length; t += 3) {
      b.idx.push(tris[t], ok ? tris[t + 1] : tris[t + 2], ok ? tris[t + 2] : tris[t + 1]);
    }
    parts.push(b.mesh());
  }
  return mergeMeshes(parts);
}

/**
 * The 2D region d2(u, v) < 0 of a half-plane (u along the axis, v ≥ 0 its distance from it) turned about an axis from
 * angle a0 to a1 (radians, about `axis` from `ref`): an eye, a lens, a cochlea's turn, a cup. Smooth sides (normals
 * from the outline), and where the turn is not whole a flat cap on each cut plane, so an organ turned through half a
 * circle is a solid cut open down its axis. Points of the region at v < 0 are ignored (the axis is its edge).
 */
export function revolveProfile(d2: F2, lo: P2, hi: P2, h: number, o: { center?: V3; axis?: V3; ref?: V3; a0?: number; a1?: number; seg?: number } = {}): Mesh {
  const c = o.center ?? [0, 0, 0];
  const ax = o.axis ?? [0, 0, 1];
  const e1 = o.ref ?? [1, 0, 0];
  const e2: V3 = [ax[1] * e1[2] - ax[2] * e1[1], ax[2] * e1[0] - ax[0] * e1[2], ax[0] * e1[1] - ax[1] * e1[0]];
  const a0 = o.a0 ?? 0, a1 = o.a1 ?? Math.PI * 2;
  const whole = a1 - a0 > Math.PI * 2 - 1e-6;
  const n = o.seg ?? Math.max(8, Math.ceil(((a1 - a0) / (Math.PI * 2)) * 64));
  const half: Near2 = (u, v) => Math.max(d2(u, v), -v);
  half.near = (u, v, r) => {
    const f = (d2 as Near2).near?.(u, v, r) ?? d2;
    return v > r ? f : (x, y) => Math.max(f(x, y), -y);
  };
  const loops = traceLoops(half, [lo[0], Math.max(0, lo[1])], hi, h, undefined, 10 * h);
  const at = (u: number, v: number, a: number): V3 => {
    const cs = Math.cos(a), sn = Math.sin(a);
    return [c[0] + ax[0] * u + v * (cs * e1[0] + sn * e2[0]), c[1] + ax[1] * u + v * (cs * e1[1] + sn * e2[1]), c[2] + ax[2] * u + v * (cs * e1[2] + sn * e2[2])];
  };
  const turns = Array.from({ length: n + 1 }, (_, k) => {
    const a = a0 + ((a1 - a0) * k) / n, cs = Math.cos(a), sn = Math.sin(a);
    return [cs * e1[0] + sn * e2[0], cs * e1[1] + sn * e2[1], cs * e1[2] + sn * e2[2]];
  });
  const b = new Builder();
  for (const l of loops) {
    const m = l.length;
    const sn = l.map((p, i) => {
      const q = l[(i + 1) % m];
      const dx = q[0] - p[0], dy = q[1] - p[1];
      const len = Math.hypot(dx, dy) || 1;
      return [dy / len, -dx / len] as P2;
    });
    // Vertex normals averaged with the segment before unless the turn is sharp.
    const vn = l.map((_, i) => {
      const a = sn[i], p = sn[(i + m - 1) % m];
      if (a[0] * p[0] + a[1] * p[1] < 0.6) return null;
      const x = a[0] + p[0], y = a[1] + p[1], len = Math.hypot(x, y) || 1;
      return [x / len, y / len] as P2;
    });
    // One ring of points per outline point (two where the outline turns sharply: each side keeps its own normal).
    const ring = (p: P2, nn: P2) => {
      const base = b.pos.length / 3;
      for (const d of turns) {
        b.pos.push(c[0] + ax[0] * p[0] + p[1] * d[0], c[1] + ax[1] * p[0] + p[1] * d[1], c[2] + ax[2] * p[0] + p[1] * d[2]);
        b.nrm.push(ax[0] * nn[0] + nn[1] * d[0], ax[1] * nn[0] + nn[1] * d[1], ax[2] * nn[0] + nn[1] * d[2]);
      }
      return base;
    };
    const smooth = l.map((p, i) => (vn[i] ? ring(p, vn[i]!) : -1));
    for (let i = 0; i < m; i++) {
      const j = (i + 1) % m;
      // Along the axis itself there is no side to turn.
      if (l[i][1] < 1e-7 && l[j][1] < 1e-7) continue;
      const A = smooth[i] >= 0 ? smooth[i] : ring(l[i], sn[i]), B = smooth[j] >= 0 ? smooth[j] : ring(l[j], sn[i]);
      for (let k = 0; k < n; k++) b.idx.push(A + k, B + k, B + k + 1, A + k, B + k + 1, A + k + 1);
    }
  }
  if (!whole) {
    const { pts, tris } = fillLoops(loops);
    for (const [a, s] of [[a0, -1], [a1, 1]] as const) {
      const t: V3 = [s * (-Math.sin(a) * e1[0] + Math.cos(a) * e2[0]), s * (-Math.sin(a) * e1[1] + Math.cos(a) * e2[1]), s * (-Math.sin(a) * e1[2] + Math.cos(a) * e2[2])];
      const base = b.pos.length / 3;
      for (const p of pts) b.v(at(p[0], p[1], a), t);
      for (let q = 0; q < tris.length; q += 3)
        if (s > 0) b.idx.push(base + tris[q], base + tris[q + 1], base + tris[q + 2]);
        else b.idx.push(base + tris[q], base + tris[q + 2], base + tris[q + 1]);
    }
  }
  return b.mesh();
}
