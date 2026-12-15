import { perfCount } from '@/lib/perf';
import { add, cross, dot, mul, norm, perp, rotate, sub, type V3 } from './math';

/**
 * Triangle meshes for the 3D views, built procedurally from the scene's own parameters (so a limb
 * bends or a membrane grows as a function of `t`, like the 2D drawings). Every generator can build a
 * coarse version too: the SVG layer projects that one for pointing, naming and the no-WebGL fallback.
 */
export interface Mesh {
  pos: Float32Array;
  nrm: Float32Array;
  /** u: along the shape (0..1), v: around it (0..1). Drives the tissue texture direction (fibres). */
  uv: Float32Array;
  idx: Uint32Array;
  /** Optional (field-surface.ts): per-vertex colour multiplier (rgb), for a colour melting into the next region's. */
  tint?: Float32Array;
  /** Optional, with `tint` (field-surface.ts): the point each vertex's fine texture is sampled at, so it stays on the tissue. */
  rest?: Float32Array;
}

/** A frame along a curve: tangent t, and two normals n (reference side) and b. */
interface Frame {
  p: V3;
  t: V3;
  n: V3;
  b: V3;
}

/**
 * Rotation-minimising frames along a polyline. `ref` fixes which way the first normal points
 * (e.g. the flexor side of a limb), so a side of the tube can be named and coloured.
 */
export function frames(path: readonly V3[], ref: V3): Frame[] {
  const out: Frame[] = [];
  const tan = (i: number) => norm(sub(path[Math.min(path.length - 1, i + 1)], path[Math.max(0, i - 1)]));
  let t = tan(0);
  let n = perp(ref, t);
  for (let i = 0; i < path.length; i++) {
    const ti = tan(i);
    // Carry the normal over by the rotation that takes the previous tangent onto this one.
    const ax = cross(t, ti);
    const s = Math.hypot(ax[0], ax[1], ax[2]);
    if (s > 1e-6) n = rotate(n, mul(ax, 1 / s), Math.atan2(s, dot(t, ti)));
    n = perp(n, ti);
    t = ti;
    out.push({ p: path[i], t: ti, n, b: cross(ti, n) });
  }
  return out;
}

export interface TubeOptions {
  /** Radius at u (0..1 along the path); may vary around via `around`. */
  radius: (u: number) => number;
  /** Squash around the tube: radius multiplier at angle a (0 = the reference side `n`). */
  around?: (a: number, u: number) => number;
  /** Which way angle 0 points (perpendicular to the path at its start). */
  ref: V3;
  /** Angular range drawn, radians from the reference side: [-π, π] is the whole tube. */
  from?: number;
  to?: number;
  sides?: number;
  /** Rounded ends (whole tubes only). */
  capStart?: boolean;
  capEnd?: boolean;
}

/** A tube (or a part of one, e.g. its flexor half) swept along a path. */
export function tube(path: readonly V3[], o: TubeOptions): Mesh {
  const fr = frames(path, o.ref);
  const a0 = o.from ?? -Math.PI;
  const a1 = o.to ?? Math.PI;
  const whole = a1 - a0 >= Math.PI * 2 - 1e-6;
  const sides = o.sides ?? 18;
  const cols = whole ? sides : sides + 1;
  const capRows = 4;
  // Where the path bends tighter than the tube is thick, neighbouring rings would cross on the inside of
  // the bend and the wall fold through itself (a dark crease where its outline shows through). The inner
  // side is drawn in instead, never reaching the centre of the bend: what a real bent tube does.
  const bend = fr.map((f, i): V3 => {
    const a = fr[Math.max(0, i - 1)];
    const b = fr[Math.min(fr.length - 1, i + 1)];
    const ds = Math.hypot(b.p[0] - a.p[0], b.p[1] - a.p[1], b.p[2] - a.p[2]);
    return ds > 1e-9 ? mul(sub(b.t, a.t), 1 / ds) : [0, 0, 0];
  });
  // Each column's angle, cosine and sine, once (not once per ring).
  const ang = new Float64Array(cols);
  const cs = new Float64Array(cols);
  const sn = new Float64Array(cols);
  for (let j = 0; j < cols; j++) {
    ang[j] = a0 + ((a1 - a0) * j) / sides;
    cs[j] = Math.cos(ang[j]);
    sn[j] = Math.sin(ang[j]);
  }
  const caps = o.capStart && whole ? capRows : 0;
  const capsEnd = o.capEnd && whole ? capRows : 0;
  const nRows = caps + fr.length + capsEnd;
  const pos = new Float32Array(nRows * cols * 3);
  const uv = new Float32Array(nRows * cols * 2);
  let w = 0;
  let wu = 0;
  // One ring of points written straight into the arrays (plain numbers: this runs for every vertex of every
  // tube rebuilt while a shape changes). The arithmetic is the vector form's, in the same order.
  const ring = (f: Frame, u: number, scale: number, push: number, kv: V3) => {
    const r = o.radius(u) * scale;
    const [nx, ny, nz] = f.n;
    const [bx, by, bz] = f.b;
    const tx = f.t[0] * push, ty = f.t[1] * push, tz = f.t[2] * push;
    for (let j = 0; j < cols; j++) {
      const k = o.around?.(ang[j], u) ?? 1;
      const cr = cs[j] * r * k, sr = sn[j] * r * k;
      let dx = nx * cr + bx * sr, dy = ny * cr + by * sr, dz = nz * cr + bz * sr;
      // How far towards the bend's centre, as a share of the bend's radius (1 = reaching it).
      const x = dx * kv[0] + dy * kv[1] + dz * kv[2];
      if (x > 0.7) {
        const s = (0.7 + 0.25 * Math.tanh((x - 0.7) / 0.25)) / x;
        dx *= s;
        dy *= s;
        dz *= s;
      }
      pos[w++] = f.p[0] + dx + tx;
      pos[w++] = f.p[1] + dy + ty;
      pos[w++] = f.p[2] + dz + tz;
      uv[wu++] = u;
      uv[wu++] = j / sides;
    }
  };
  for (let c = caps; c >= 1; c--) {
    const th = (c / capRows) * (Math.PI / 2);
    ring(fr[0], 0, Math.cos(th), -Math.sin(th) * o.radius(0), bend[0]);
  }
  for (let i = 0; i < fr.length; i++) ring(fr[i], i / (fr.length - 1), 1, 0, bend[i]);
  for (let c = 1; c <= capsEnd; c++) {
    const th = (c / capRows) * (Math.PI / 2);
    ring(fr[fr.length - 1], 1, Math.max(0.02, Math.cos(th)), Math.sin(th) * o.radius(1), bend[fr.length - 1]);
  }
  const span = whole ? cols : cols - 1;
  const idx = new Uint32Array(Math.max(0, nRows - 1) * span * 6);
  let wi = 0;
  for (let i = 0; i < nRows - 1; i++)
    for (let j = 0; j < span; j++) {
      const j1 = (j + 1) % cols;
      const a = i * cols + j;
      const b = i * cols + j1;
      const c = (i + 1) * cols + j;
      const d = (i + 1) * cols + j1;
      // Counter-clockwise seen from outside: around (b = t × n) × along gives the outward normal.
      idx[wi++] = a;
      idx[wi++] = b;
      idx[wi++] = c;
      idx[wi++] = b;
      idx[wi++] = d;
      idx[wi++] = c;
    }
  return finish(pos, uv, idx);
}

export interface BlobOptions {
  center: V3;
  /** Semi-axes along the three directions. */
  radii: V3;
  /** Orientation: the three unit axes (default world x, y, z). */
  axes?: [V3, V3, V3];
  /** Radius multiplier for a unit direction (local frame) — bumps, bulges, flattening. */
  shape?: (d: V3) => number;
  rings?: number;
  sides?: number;
}

/**
 * The unit directions, uv and triangles of a blob's sphere at one resolution, made once: a moving or growing
 * blob is rebuilt every frame, and only its points change.
 */
const spheres = new Map<string, { dir: Float64Array; uv: Float32Array; idx: Uint32Array }>();
const SPHERE_BUDGET = 2 * 1024 * 1024;
let sphereBytes = 0;
function sphereOf(rings: number, sides: number) {
  const key = `${rings}:${sides}`;
  const s = spheres.get(key);
  if (s) return s;
  const dir = new Float64Array((rings + 1) * (sides + 1) * 3);
  const uv: number[] = [];
  let k = 0;
  for (let i = 0; i <= rings; i++) {
    const th = (i / rings) * Math.PI;
    for (let j = 0; j <= sides; j++) {
      const ph = (j / sides) * Math.PI * 2;
      dir[k++] = Math.sin(th) * Math.cos(ph);
      dir[k++] = Math.cos(th);
      dir[k++] = Math.sin(th) * Math.sin(ph);
      uv.push(i / rings, j / sides);
    }
  }
  const idx: number[] = [];
  for (let i = 0; i < rings; i++)
    for (let j = 0; j < sides; j++) {
      const a = i * (sides + 1) + j;
      const b = a + 1;
      const c = a + sides + 1;
      const d = c + 1;
      if (i > 0) idx.push(a, b, c);
      if (i < rings - 1) idx.push(b, d, c);
    }
  const sphere = { dir, uv: new Float32Array(uv), idx: new Uint32Array(idx) };
  const bytes = dir.byteLength + sphere.uv.byteLength + sphere.idx.byteLength;
  if (bytes <= SPHERE_BUDGET) {
    for (const [oldKey, old] of spheres) {
      if (sphereBytes + bytes <= SPHERE_BUDGET) break;
      spheres.delete(oldKey);
      sphereBytes -= old.dir.byteLength + old.uv.byteLength + old.idx.byteLength;
    }
    spheres.set(key, sphere);
    sphereBytes += bytes;
  }
  return sphere;
}

/** An ellipsoid, optionally deformed: heads, bulges, paddles. */
export function blob(o: BlobOptions): Mesh {
  const { dir, uv, idx } = sphereOf(o.rings ?? 18, o.sides ?? 24);
  const [ax, ay, az] = o.axes ?? [
    [1, 0, 0],
    [0, 1, 0],
    [0, 0, 1],
  ];
  const [r0, r1, r2] = o.radii;
  const c = o.center;
  const pos = new Float32Array(dir.length);
  // The same arithmetic, in the same order, as centre + ax·l0 + ay·l1 + az·l2 with l = d · radii · shape(d).
  for (let i = 0; i < dir.length; i += 3) {
    const k = o.shape ? o.shape([dir[i], dir[i + 1], dir[i + 2]]) : 1;
    const l0 = dir[i] * r0 * k, l1 = dir[i + 1] * r1 * k, l2 = dir[i + 2] * r2 * k;
    pos[i] = c[0] + (ax[0] * l0 + ay[0] * l1 + az[0] * l2);
    pos[i + 1] = c[1] + (ax[1] * l0 + ay[1] * l1 + az[1] * l2);
    pos[i + 2] = c[2] + (ax[2] * l0 + ay[2] * l1 + az[2] * l2);
  }
  // Only the template is shared. A scene can edit or transfer every buffer of its mesh.
  return finish(pos, uv.slice(), idx.slice());
}

/**
 * A surface patch over a (u, v) grid in 0..1 × 0..1 — walls of an opened chamber, flaps. `facing`: the
 * point the front side looks towards (a chamber seen from inside faces its own centre), so pointing and
 * the flat fallback find it from there.
 */
export function grid(nu: number, nv: number, at: (u: number, v: number) => V3, facing?: V3): Mesh {
  const vertices = (nu + 1) * (nv + 1);
  const pos = new Float32Array(vertices * 3);
  const uv = new Float32Array(vertices * 2);
  let w = 0, wu = 0;
  for (let i = 0; i <= nu; i++) {
    const u = i / nu;
    for (let j = 0; j <= nv; j++) {
      const v = j / nv;
      const p = at(u, v);
      pos[w++] = p[0];
      pos[w++] = p[1];
      pos[w++] = p[2];
      uv[wu++] = u;
      uv[wu++] = v;
    }
  }
  // Which way round the triangles go: their normal towards `facing` at the middle of the patch.
  let flip = false;
  if (facing) {
    const P = (i: number, j: number) => at(i / nu, j / nv);
    const mi = Math.floor(nu / 2);
    const mj = Math.floor(nv / 2);
    const a = P(mi, mj);
    const n = cross(sub(P(mi + 1, mj), a), sub(P(mi, mj + 1), a));
    flip = dot(n, sub(facing, a)) < 0;
  }
  const idx = new Uint32Array(nu * nv * 6);
  let wi = 0;
  for (let i = 0; i < nu; i++)
    for (let j = 0; j < nv; j++) {
      const a = i * (nv + 1) + j;
      const b = a + 1;
      const c = a + nv + 1;
      const d = c + 1;
      idx[wi++] = a;
      idx[wi++] = flip ? b : c;
      idx[wi++] = flip ? c : b;
      idx[wi++] = b;
      idx[wi++] = flip ? d : c;
      idx[wi++] = flip ? c : d;
    }
  return finish(pos, uv, idx);
}

/** finish's scratch tables, grown as needed and reused (a stamp per hash slot marks the slots of the current call). */
const W0 = { q: new Int32Array(0), table: new Int32Array(0), stamp: new Uint32Array(0), group: new Int32Array(0), acc: new Float64Array(0), gen: 0 };
function weld(n: number, size: number) {
  if (W0.q.length < n * 3) {
    const cap = Math.max(n * 3, W0.q.length * 2);
    W0.q = new Int32Array(cap);
    W0.acc = new Float64Array(cap);
    W0.group = new Int32Array(cap / 3 + 1);
  }
  if (W0.stamp.length < size) {
    W0.table = new Int32Array(size);
    W0.stamp = new Uint32Array(size);
    W0.gen = 0;
  }
  W0.gen = (W0.gen + 1) >>> 0;
  if (W0.gen === 0) {
    W0.stamp.fill(0);
    W0.gen = 1;
  }
  return W0;
}

/** Smooth vertex normals from the triangles (seams of open parts keep their own). */
function finish(p: Float32Array, uv: Float32Array, idx: Uint32Array): Mesh {
  perfCount('meshBuild');
  perfCount('meshVerts', p.length / 3);
  const n = new Float32Array(p.length);
  // Face normals added to their corners (area-weighted); plain numbers, no arrays: this runs for every
  // triangle of every mesh built while a shape changes.
  for (let i = 0; i < idx.length; i += 3) {
    const a = idx[i] * 3;
    const b = idx[i + 1] * 3;
    const c = idx[i + 2] * 3;
    const ux = p[b] - p[a], uy = p[b + 1] - p[a + 1], uz = p[b + 2] - p[a + 2];
    const vx = p[c] - p[a], vy = p[c + 1] - p[a + 1], vz = p[c + 2] - p[a + 2];
    const fx = uy * vz - uz * vy, fy = uz * vx - ux * vz, fz = ux * vy - uy * vx;
    n[a] += fx; n[a + 1] += fy; n[a + 2] += fz;
    n[b] += fx; n[b + 1] += fy; n[b + 2] += fz;
    n[c] += fx; n[c + 1] += fy; n[c + 2] += fz;
  }
  // Coincident vertices (a closed tube's seam, the poles of a blob) share one normal: vertices on the same
  // point of a 1e-4 grid are found through a hash table of the grid's integers (no strings: this runs for
  // every vertex of every mesh built while a shape changes). The tables are kept between calls, and a slot
  // counts as empty unless it was written in this call (no clearing).
  const N = p.length / 3;
  let size = 1;
  while (size < N * 2) size <<= 1;
  const W = weld(N, size);
  const { q, table, stamp, group, acc } = W;
  const gen = W.gen;
  for (let i = 0; i < p.length; i++) q[i] = Math.round(p[i] * 1e4);
  for (let v = 0; v < N; v++) {
    const i = v * 3;
    let h = (Math.imul(q[i], 73856093) ^ Math.imul(q[i + 1], 19349663) ^ Math.imul(q[i + 2], 83492791)) & (size - 1);
    for (;;) {
      if (stamp[h] !== gen) {
        stamp[h] = gen;
        table[h] = v;
        group[v] = v;
        acc[i] = n[i];
        acc[i + 1] = n[i + 1];
        acc[i + 2] = n[i + 2];
        break;
      }
      const w = table[h];
      if (q[w * 3] === q[i] && q[w * 3 + 1] === q[i + 1] && q[w * 3 + 2] === q[i + 2]) {
        group[v] = w;
        const g = w * 3;
        acc[g] += n[i];
        acc[g + 1] += n[i + 1];
        acc[g + 2] += n[i + 2];
        break;
      }
      h = (h + 1) & (size - 1);
    }
  }
  for (let v = 0; v < N; v++) {
    const i = v * 3;
    const g = group[v] * 3;
    const l = Math.hypot(acc[g], acc[g + 1], acc[g + 2]) || 1;
    n[i] = acc[g] / l;
    n[i + 1] = acc[g + 1] / l;
    n[i + 2] = acc[g + 2] / l;
  }
  return { pos: p, nrm: n, uv, idx };
}

/** Points of a smooth path through key points (Catmull-Rom), n samples. */
export function curve3(keys: readonly V3[], n = 24): V3[] {
  const k = keys;
  const out: V3[] = [];
  const at = (i: number) => k[Math.max(0, Math.min(k.length - 1, i))];
  for (let s = 0; s < n; s++) {
    const g = (s / (n - 1)) * (k.length - 1);
    const i = Math.min(k.length - 2, Math.floor(g));
    const u = g - i;
    const p0 = at(i - 1);
    const p1 = at(i);
    const p2 = at(i + 1);
    const p3 = at(i + 2);
    const u2 = u * u;
    const u3 = u2 * u;
    const c = (j: number) => 0.5 * (2 * p1[j] + (-p0[j] + p2[j]) * u + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * u2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * u3);
    out.push([c(0), c(1), c(2)]);
  }
  return out;
}

/** Several meshes as one (e.g. the five digits of a hand, coloured and named together). */
export function merge(ms: readonly Mesh[]): Mesh {
  perfCount('meshMerge');
  const nv = ms.reduce((s, m) => s + m.pos.length, 0);
  const ni = ms.reduce((s, m) => s + m.idx.length, 0);
  const pos = new Float32Array(nv);
  const nrm = new Float32Array(nv);
  const uv = new Float32Array((nv / 3) * 2);
  const idx = new Uint32Array(ni);
  let o = 0;
  let oi = 0;
  for (const m of ms) {
    pos.set(m.pos, o);
    nrm.set(m.nrm, o);
    uv.set(m.uv, (o / 3) * 2);
    for (let i = 0; i < m.idx.length; i++) idx[oi + i] = m.idx[i] + o / 3;
    o += m.pos.length;
    oi += m.idx.length;
  }
  return { pos, nrm, uv, idx };
}
