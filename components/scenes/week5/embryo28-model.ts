import { mixHex } from '@/components/scenes/week10/model3d';
import { add, cross, dot, mul, norm, sub, type V3 } from '@/lib/three-d/math';
import { curve3, grid, merge, tube, type Mesh } from '@/lib/three-d/mesh';
import { cachedMesh } from '@/lib/three-d/mesh-cache';
import { geoOf, geoSlot } from '@/lib/three-d/offthread';
import type { Item3 } from '@/lib/three-d/scene';
import { ellipsoid, partition, polygon2, smin, surfaceAlong, surfaceMesh, type SDF } from '@/lib/three-d/sdf';
import { earlyGeom } from './EarlyEmbryo';
import { spineAt } from './skin';

/**
 * The embryo of days 28–32 in 3D. It is the same embryo as the side view (EarlyEmbryo, traced from the two figures of
 * the notes) given its width: every outline, bulge and placode comes from `earlyGeom`, so the two views match.
 * The skin is one mesh, built on day 32 and carried onto the day-28 body, so it grows without a cut.
 *
 * Frame: x to the embryo's left (towards the viewer of the side view), y up (cranial), z ventral.
 */

export interface E28Pose {
  /** 0 = day 28, 1 = day 32. */
  day: number;
  /** Somite pairs counted so far (−1: not counting). */
  count: number;
}
export const E28P0: E28Pose = { day: 0, count: -1 };
export interface E28Opts {
  dim?: { ids: readonly string[]; k: number } | null;
}

export const EC5 = { skin: '#f0c6ba', heart: '#dd9a94', atrium: '#e4aba3', arch: '#f6d6ca', bud: '#f5d3c7', ridge: '#f3cfc2', somite: '#fbdccb', counted: '#ffb35c', plate: '#fff0e2', pit: '#5c2430', groove: '#8a3a3c', v4: '#c9736f', cord: '#efc3b4', cut: '#f7d3c4', artery: '#4f5fd0', vein: '#dc3342' } as const;

const PI = Math.PI;
const U = 80;
export type P2 = readonly number[];
/** A point of the side view (its pixels) in the midline plane. */
const to3 = (p: P2, x = 0): V3 => [x, (345 - p[1]) / U, (530 - p[0]) / U];
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const mix3 = (a: V3, b: V3, k: number): V3 => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
const ss = (a: number, b: number, x: number) => {
  const u = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return u * u * (3 - 2 * u);
};

const T4 = [[1, -1, -1], [-1, -1, 1], [-1, 1, -1], [1, 1, 1]] as const;
/** The outward direction of a field from four samples (the central differences take six). */
export function slope(f: SDF, p: V3, e = 0.008): V3 {
  let x = 0, y = 0, z = 0;
  for (const q of T4) {
    const d = f(p[0] + q[0] * e, p[1] + q[1] * e, p[2] + q[2] * e);
    x += q[0] * d;
    y += q[1] * d;
    z += q[2] * d;
  }
  return norm([x, y, z]);
}
/** A point set on a skin near it: the skin's point and its outward direction. */
export function settle(f: SDF, at: V3): { p: V3; n: V3 } {
  let p = at, n = slope(f, p), moved = 0;
  for (let k = 0; k < 8; k++) {
    const d = f(p[0], p[1], p[2]);
    if (Math.abs(d) < 0.003) break;
    const s = Math.max(-0.15, Math.min(0.15, d));
    p = add(p, mul(n, -s));
    moved += Math.abs(s);
    // Far enough for the direction to have turned.
    if (moved > 0.06) [n, moved] = [slope(f, p), 0];
  }
  return { p, n: slope(f, p) };
}
/** A rounded cone between two points, as sdf.ts's capsule; the plain square root makes it several times quicker here. */
export function cone(a: V3, b: V3, ra: number, rb = ra): SDF {
  const bx = b[0] - a[0], by = b[1] - a[1], bz = b[2] - a[2], l2 = bx * bx + by * by + bz * bz, ax = a[0], ay = a[1], az = a[2];
  return (x, y, z) => {
    const px = x - ax, py = y - ay, pz = z - az, h = Math.max(0, Math.min(1, (px * bx + py * by + pz * bz) / l2));
    const qx = px - bx * h, qy = py - by * h, qz = pz - bz * h;
    return Math.sqrt(qx * qx + qy * qy + qz * qz) - (ra + (rb - ra) * h);
  };
}
/** A tapering rope of rounded cones, blended over `k`; those that cannot come nearer are skipped. */
export function rope(pts: V3[], r: number[], k: number): SDF {
  const caps = pts.slice(1).map((p, i) => cone(pts[i], p, r[i], r[i + 1]));
  const balls = pts.slice(1).map((p, i) => [...mix3(pts[i], p, 0.5), Math.hypot(...sub(p, pts[i])) / 2 + Math.max(r[i], r[i + 1]) + k]);
  return (x, y, z) => {
    let d = 1e9;
    for (let i = 0; i < caps.length; i++) {
      const b = balls[i], far = d + b[3];
      if (far > 0 && (x - b[0]) ** 2 + (y - b[1]) ** 2 + (z - b[2]) ** 2 < far * far) d = smin(d, caps[i](x, y, z), k);
    }
    return d;
  };
}

/** An ellipse of the side view, as a solid: half-width `w`, `k` times its size. */
function ell(e: P2, w: number, k = 1, x = 0): SDF {
  const r = ((e[4] ?? 0) * PI) / 180, c = Math.cos(r), s = Math.sin(r);
  return ellipsoid(to3(e, x), [w, (e[2] * k) / U, (e[3] * k) / U], [[1, 0, 0], [0, -s, -c], [0, -c, s]]);
}
const chain = (pts: V3[], r: (u: number) => number, k = 0.06): SDF => {
  const caps = pts.slice(1).map((p, i) => cone(pts[i], p, r(i / (pts.length - 1)), r((i + 1) / (pts.length - 1))));
  return (x, y, z) => {
    let d = 1e9;
    for (const c of caps) d = smin(d, c(x, y, z), k);
    return d;
  };
};

export const SOMITES = 36;
/** Along the back: the 28 pairs of day 28, then the small ones the tail adds. */
const somU = (i: number) => (i < 28 ? 0.1 + (0.76 * i) / 27 : 0.885 + (0.085 * (i - 28)) / 7);

type Geom = ReturnType<typeof earlyGeom>;
const zy = (p: P2): P2 => [(530 - p[0]) / U, (345 - p[1]) / U];
const rim = (e: P2) => Array.from({ length: 8 }, (_, i): P2 => {
  const t = (i * PI) / 4, r = ((e[4] ?? 0) * PI) / 180, x = Math.cos(t) * e[2], y = Math.sin(t) * e[3];
  return [e[0] + x * Math.cos(r) - y * Math.sin(r), e[1] + x * Math.sin(r) + y * Math.cos(r)];
});
/** What corresponds on the two days: the outline, the head, the heart, the arches. */
const marks = (g: Geom): P2[] => [
  ...g.spine.filter((_, i) => i % 2 === 0), g.spine[g.spine.length - 1], g.inner[7], g.inner[g.inner.length - 1],
  ...rim(g.cran).slice(2, 7), g.face, ...rim(g.face).slice(1, 5), ...rim(g.heart), [g.ear[0], g.ear[1]],
  ...g.bars.flatMap((x) => [x.top, x.bot]),
];
/** The side view of day 32 carried to day 28. */
const warp = (a: Geom, b: Geom, more: (g: Geom) => P2[] = () => []) => thinPlate([...marks(b), ...more(b)].map(zy), [...marks(a), ...more(a)].map(zy));

/**
 * The side view's geometry. On day 28 the arm bud, the atrium and the mesonephric ridge take the place on the body they have on
 * day 32 (the same somite level, dorsal to the heart bulge), smaller: they grow where they are.
 */
function geomOf(day: number): Geom {
  const g = earlyGeom(day);
  if (day > 31.9) return g;
  const z = earlyGeom(32), w = warp(g, z);
  const at = (p: P2) => { const q = w(...(zy(p) as [number, number])); return [530 - q[0] * U, 345 - q[1] * U] as [number, number]; };
  return { ...g, arm: [...at(z.arm), z.arm[2] * 0.6, z.arm[3] * 0.68, 0], atrium: at(z.atrium), meso: z.meso.map((p) => at(p)) } as Geom;
}

function bodyOf(day: number) {
  const g = geomOf(day);
  const outline = [...g.spine, ...[...g.inner].reverse()].map((p) => [p[0] / U, p[1] / U] as const);
  const deep = polygon2(outline);
  // The trunk's axis: circles that fit inside the side view's outline.
  const axis: { p: V3; r: number }[] = [];
  const n = 30;
  for (let i = 0; i <= n; i++) {
    const u = lerp(0.1, 0.985, i / n);
    const s = spineAt(g.S, u).p;
    const v = ((u - 0.1) / 0.9) * (g.inner.length - 1), j = Math.min(g.inner.length - 2, Math.floor(v));
    const q = [lerp(g.inner[j][0], g.inner[j + 1][0], v - j), lerp(g.inner[j][1], g.inner[j + 1][1], v - j)];
    // Along the line across the body, the point deepest inside.
    let best = [s[0], s[1]], bd = 0;
    for (let k = 1; k < 24; k++) {
      const c = [lerp(s[0], q[0], k / 24), lerp(s[1], q[1], k / 24)], d = -deep(c[0] / U, c[1] / U);
      if (d > bd) [best, bd] = [c, d];
    }
    if (bd > 0.05) axis.push({ p: to3(best), r: Math.min(bd, 1.12) });
  }
  const W = 1.16, line = rope(axis.map((a) => a.p), axis.map((a) => a.r), 0.08);
  const trunk: SDF = (x, y, z) => line(x * W, y, z);
  const cran = ell(g.cran, (Math.min(g.cran[2], g.cran[3]) / U) * 0.92);
  const hind = ell(g.hind, (g.hind[2] / U) * 1.02);
  const face = ell(g.face, (g.face[2] / U) * 1.02);
  const heart = ell(g.heart, 0.96);
  const neck = chain([to3(g.hind), to3([g.bars[1].top[0], g.bars[1].top[1] + 18]), to3([g.heart[0] + 8, g.heart[1] - 8])], () => 0.62, 0.2);
  const jaw = chain([to3(g.cran), to3(g.hind)], () => 0.66, 0.2);
  const base: SDF = (x, y, z) => {
    let d = trunk(x, y, z);
    d = smin(d, smin(neck(x, y, z), jaw(x, y, z), 0.25), 0.3);
    d = smin(d, hind(x, y, z), 0.35);
    d = smin(d, cran(x, y, z), 0.3);
    d = smin(d, face(x, y, z), 0.22);
    return smin(d, heart(x, y, z), 0.14);
  };
  /** On the left side of the body, at a point of the side view. */
  const side = (f: SDF, p: P2) => surfaceAlong(f, to3(p), [1, 0, 0], 4);
  /** A ridge lying on the side, along points of the side view; `up` = how much stands out. */
  const ridge = (pts: P2[], r: (u: number) => number, up: number): SDF => {
    const line = curve3(pts.map((p, i) => {
      const { p: q, n: m } = side(base, p);
      return add(q, mul(m, -r(i / (pts.length - 1)) * (1 - up)));
    }), 18);
    const caps = line.slice(1).map((p, i) => cone(line[i], p, r(i / (line.length - 1)), r((i + 1) / (line.length - 1))));
    const c = line[line.length >> 1], R = Math.max(...line.map((q) => Math.hypot(...sub(q, c)))) + 0.25;
    return (x, y, z) => {
      // Far off: no nearer than its ball (the caller's blend is narrower than that).
      const far = Math.hypot(x - c[0], y - c[1], z - c[2]) - R;
      if (far > 0.15) return far;
      let d = 1e9;
      for (const f of caps) d = Math.min(d, f(x, y, z));
      return d;
    };
  };
  const arches = g.bars.map((b) => {
    const at = (k: number): P2 => [lerp(b.top[0], b.bot[0], k) - 5 * Math.sin(k * PI) - 6 * k * k, lerp(b.top[1], b.bot[1], k)];
    return ridge([0, 0.25, 0.5, 0.75, 1].map(at), (u) => (b.w / U) * 0.54 * (0.86 + 0.2 * Math.sin(u * PI)), 0.62);
  });
  // A limb bud: a flat paddle leaning on the body wall, `out` = how far it stands off it.
  const bud = (e: P2, lean: V3, thick: number, out: number): SDF => {
    const { p, n: m } = side(base, e);
    const tip = norm(add(mul(m, 0.62), lean)), a = norm(cross(tip, m)), b = cross(a, tip);
    return ellipsoid(add(p, mul(m, out)), [(e[2] * 1.12) / U, (e[3] * 1.02) / U, thick], [tip, a, b]);
  };
  const k = ss(28, 32, day);
  const arm = bud(g.arm, [0, -0.42, 0.66], lerp(0.15, 0.25, k), lerp(0.03, 0.15, k));
  // It comes two or three days after the arm's: none yet on day 28.
  const leg = bud(g.leg, [0, 0.45, 0.6], lerp(0.1, 0.25, k), lerp(0.0, 0.13, k));
  const meso = ridge(curve3(g.meso.map((p) => to3(p)), 8).map((q) => [530 - q[2] * U, 345 - q[1] * U]), (u) => lerp(0.11, 0.14, k) * (0.6 + 0.4 * Math.sin(PI * Math.min(1, u * 1.1))), 0.42);
  const atr = ell([g.atrium[0], g.atrium[1], g.heart[2] * 0.46, g.heart[3] * 0.36, -25], 0.36, 1, side(base, g.atrium).p[0] - 0.2);
  const atrK = 1 - k;
  const field: SDF = (x, y, z) => {
    const ax = Math.abs(x);
    let d = base(x, y, z);
    if (d > 0.9) return d - 0.35;
    if (d < -0.75) return d;
    d = smin(d, meso(ax, y, z), 0.1);
    for (const a of arches) d = smin(d, a(ax, y, z), 0.05);
    d = smin(d, arm(ax, y, z), 0.12);
    if (k > 0.01) d = smin(d, leg(ax, y, z), 0.12);
    if (atrK > 0.01) d = smin(d, atr(ax, y, z) + 0.12 * (1 - atrK), 0.1);
    return d;
  };
  /** The somites' frames on the left side: centre, outwards, along the body. */
  const som = Array.from({ length: SOMITES }, (_, i) => {
    const u = somU(i), sp = spineAt(g.S, u), s = to3(sp.p);
    let c = axis[0];
    for (const a of axis) if (Math.hypot(a.p[1] - s[1], a.p[2] - s[2]) - a.r * 0.2 < Math.hypot(c.p[1] - s[1], c.p[2] - s[2]) - c.r * 0.2) c = a;
    const r = Math.max(0.1, Math.min(c.r, 0.62)), back = norm(sub(c.p, s)), from = add(s, mul(back, r));
    const { p, n: m } = surfaceAlong(base, from, norm(add(mul(back, -0.75), [0.78, 0, 0])), 3);
    const along = to3([sp.p[0] + sp.t[0] * 10, sp.p[1] + sp.t[1] * 10]);
    const t0 = sub(along, s), t = norm(sub(t0, mul(m, dot(t0, m))));
    return { p, n: m, t, r: lerp(1, 0.42, ss(0.2, 1, u)) };
  });
  /** Half the body's width at a point of the side view. */
  const reach = (y: number, z: number, from: number) => {
    let x = from;
    while (x < 1.75 && field(x, y, z) < 0.02) x += 0.15;
    for (let i = 0; i < 30; i++) {
      const d = field(x, y, z);
      if (d < 0.003) break;
      x = Math.max(0, x - d * 0.7);
    }
    return x;
  };
  return { g, base, field, reach, side: (p: P2) => side(field, p), arches, arm, leg, meso, heart, atr, axis, som, cran };
}
type Body = ReturnType<typeof bodyOf>;

// ———————————————————————————— the skin, from day 32 back to day 28 ————————————————————————————

/** The smoothest map of the plane that takes each `from` (nearly) to its `to`. */
function thinPlate(from: P2[], dest: P2[]) {
  const n = from.length, N = n + 3;
  const phi = (dx: number, dy: number) => { const r2 = dx * dx + dy * dy; return r2 < 1e-12 ? 0 : r2 * Math.log(r2); };
  const M = Array.from({ length: N }, (_, i) => {
    const row = new Float64Array(N + 2);
    for (let j = 0; j < N; j++)
      row[j] = i < n && j < n ? phi(from[i][0] - from[j][0], from[i][1] - from[j][1]) + (i === j ? 0.02 : 0)
        : i < n ? [1, from[i][0], from[i][1]][j - n] : j < n ? [1, from[j][0], from[j][1]][i - n] : 0;
    if (i < n) [row[N], row[N + 1]] = [dest[i][0], dest[i][1]];
    return row;
  });
  for (let c = 0; c < N; c++) {
    let p = c;
    for (let r = c + 1; r < N; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r;
    [M[c], M[p]] = [M[p], M[c]];
    for (let r = 0; r < N; r++) {
      if (r === c) continue;
      const f = M[r][c] / M[c][c];
      if (f) for (let j = c; j < N + 2; j++) M[r][j] -= f * M[c][j];
    }
  }
  const w = M.map((row, i) => [row[N] / row[i], row[N + 1] / row[i]]);
  return (z: number, y: number): [number, number] => {
    const o: [number, number] = [0, 0];
    for (let i = 0; i < N; i++) {
      const b = i < n ? phi(z - from[i][0], y - from[i][1]) : [1, z, y][i - n];
      o[0] += b * w[i][0];
      o[1] += b * w[i][1];
    }
    return o;
  };
}
interface Part5 { mesh: Mesh; pos0: Float32Array; nrm0: Float32Array }
const REGIONS = ['arch', 'arm', 'leg', 'atrium', 'heart', 'tail', 'meso', 'mid', 'skin'] as const;
type Region = (typeof REGIONS)[number];
export interface Embryo28 {
  parts: Record<Region, Part5>;
  /** What lies on the skin, and where the names point, on day 28 and on day 32. */
  on: [Detail, Detail];
}

function build(): Embryo28 {
  const a = bodyOf(28), b = bodyOf(32);
  const skin = surfaceMesh(b.field, [-1.75, -3.75, -3.05], [1.75, 3.75, 2.9], 0.065);
  const ctl = warp(a.g, b.g, (g) => [...rim(g.arm), ...rim(g.leg)]);
  const tailP = to3(spineAt(b.g.S, 0.93).p);
  const mc = to3([b.g.cran[0] + 4, b.g.cran[1] - b.g.cran[3] * 0.55]);
  const heartRim = ell(b.g.heart, 4, 0.95);
  const mid = ellipsoid(mc, [1.4, 0.72, 0.95]);
  const own: Record<Exclude<Region, 'skin'>, (p: V3) => boolean> = {
    arch: (p) => b.arches.some((f) => f(Math.abs(p[0]), p[1], p[2]) < 0.012),
    arm: (p) => b.arm(Math.abs(p[0]), p[1], p[2]) < 0.02,
    leg: (p) => b.leg(Math.abs(p[0]), p[1], p[2]) < 0.02,
    atrium: (p) => b.atr(Math.abs(p[0]), p[1], p[2]) < 0.05,
    // Within its outline in the side view, so its edge stays even when it is carried.
    heart: (p) => b.heart(...p) < 0.04 && heartRim(0, p[1], p[2]) < 0,
    tail: (p) => Math.hypot(p[1] - tailP[1], p[2] - tailP[2]) < 0.42 && Math.abs(p[0]) < 0.5,
    meso: (p) => b.meso(Math.abs(p[0]), p[1], p[2]) < 0.015,
    mid: (p) => mid(...p) < 0,
  };
  const carry = (m: Mesh): Part5 => {
    const pos0 = new Float32Array(m.pos.length), nrm0 = new Float32Array(m.pos.length);
    for (let i = 0; i < pos0.length; i += 3) {
      const q: V3 = [m.pos[i], m.pos[i + 1], m.pos[i + 2]];
      const [z, y] = ctl(q[2], q[1]);
      let p: V3 = [q[0], y, z];
      // On the sides: straight in or out to the skin of day 28 (the relief keeps its points); elsewhere the nearest skin.
      const flank = ss(0.15, 0.6, m.nrm[i] * Math.sign(q[0]));
      if (flank > 0 && a.field(0, y, z) < 0) p = [lerp(q[0], a.reach(y, z, Math.abs(q[0])) * Math.sign(q[0]), flank), y, z];
      const on = settle(a.field, p);
      pos0.set(on.p, i);
      nrm0.set(on.n, i);
    }
    return { mesh: m, pos0, nrm0 };
  };
  const parts = {} as Record<Region, Part5>;
  let rest = skin;
  for (const k of REGIONS) {
    if (k === 'skin') parts.skin = carry(rest);
    else {
      const [mine, others] = partition(rest, own[k]);
      parts[k] = carry(mine);
      rest = others;
    }
  }
  return { parts, on: [detail(a, 0), detail(b, 1)] };
}
export const EMBRYO28 = geoSlot('embryo28', build);

/** One mesh between its two ends. */
export function between(key: string, a: { pos: Float32Array; nrm: Float32Array }, b: Mesh, k: number): Mesh {
  if (k > 0.999) return b;
  return cachedMesh(`w5-${key}`, [k], () => {
    const pos = new Float32Array(b.pos.length), nrm = new Float32Array(b.pos.length);
    for (let i = 0; i < pos.length; i++) {
      pos[i] = a.pos[i] + (b.pos[i] - a.pos[i]) * k;
      nrm[i] = a.nrm[i] + (b.nrm[i] - a.nrm[i]) * k;
    }
    return { pos, nrm, uv: b.uv, idx: b.idx };
  });
}

/** A low cushion on the skin: its centre, outwards, along; half-length, half-width, height. */
export const cushion = (c: V3, n: V3, t: V3, l: number, w: number, h: number, sides = 14, rings = 7, e = 3): Mesh => {
  const b = cross(n, t);
  return grid(sides, rings, (u, v) => {
    const a = 2 * PI * u, f = (v * PI) / 2, s = Math.sin(f);
    // e = 2: round; 3: squarish, as a somite.
    const q = (Math.abs(Math.cos(a)) ** e + Math.abs(Math.sin(a)) ** e) ** (-1 / e);
    return add(c, add(add(mul(t, Math.cos(a) * q * s * l), mul(b, Math.sin(a) * q * s * w)), mul(n, h * Math.cos(f) - 0.02)));
  }, add(c, mul(n, 3)));
};
const flip = (p: V3): V3 => [-p[0], p[1], p[2]];
export const both = (f: (m: (p: V3) => V3) => Mesh) => merge([f((p) => p), f(flip)]);
export const disc = (q: { p: V3; n: V3 }, r: number, h: number, r2 = r) => both((m) => cushion(m(q.p), m(q.n), norm(cross(m(q.n), [0, 0, 1])), r, r2, h, 24, 8, 2));
export const ringOn = (q: { p: V3; n: V3 }, r: number, rad: number) => both((m) => {
  const n = m(q.n), a = norm(cross(n, [0, 0, 1])), b = cross(n, a);
  return tube(Array.from({ length: 33 }, (_, i): V3 => add(add(m(q.p), mul(n, 0.015)), add(mul(a, r * Math.cos((i * PI) / 16)), mul(b, r * Math.sin((i * PI) / 16))))), { radius: () => rad, ref: n, sides: 8 });
});
/** A line lying on the left and the right side, through points of the side view. */
export const lineOn = (B: { side: (p: P2) => { p: V3; n: V3 } }, pts: P2[], rad: number, lift: number, n = 6) => both((m) => tube(curve3(pts.map((p) => {
  const q = B.side(p);
  return m(add(q.p, mul(q.n, lift)));
}), n), { radius: (u) => rad * (0.35 + 0.65 * Math.sin(PI * Math.min(0.97, Math.max(0.03, u)))), ref: [1, 0, 0], sides: 8, capStart: true, capEnd: true }));

interface Detail {
  mesh: Record<string, Mesh>;
  somites: Mesh[];
  som: V3[];
  pts: Record<string, V3>;
}
/** The parts on the skin, built with the same points on both days, so each runs from one to the other. */
function detail(B: Body, day: 0 | 1): Detail {
  const { g } = B;
  const eye = B.side(g.eye), ear = B.side(g.ear), nose = B.side(g.nose);
  const cleft = (i: number): P2[] => {
    const p = g.bars[i], q = g.bars[i + 1];
    return [0.1, 0.4, 0.75].map((u) => [(p.top[0] + q.top[0]) / 2 - 6 * u * u - 3 * Math.sin(u * PI) - u * 4, lerp((p.top[1] + q.top[1]) / 2, Math.min(p.bot[1], q.bot[1]), u)]);
  };
  const last = g.bars[3];
  const sinus: P2[] = [0.05, 0.5, 0.95].map((u) => [last.top[0] + 15 - 5 * u + 3 * Math.sin(u * PI), last.top[1] + (last.bot[1] - last.top[1]) * u]);
  // The thin roof of the fourth ventricle: a diamond astride the midline, laid on the skin point by point.
  const hind = to3(g.hind), roof = surfaceAlong(B.field, hind, norm(sub(to3([g.hind[0] + 18, g.hind[1] - 60]), hind)), 3);
  const rt = norm(cross([1, 0, 0], roof.n));
  const v4 = grid(32, 8, (u, v) => {
    const a = 2 * PI * u, s = surfaceAlong(B.field, add(add(hind, mul(rt, 0.47 * Math.cos(a) * v)), [0.38 * Math.sin(a) * v, 0, 0]), roof.n, 3);
    return add(s.p, mul(s.n, 0.014 * (1 - v ** 4) - 0.004));
  }, add(roof.p, mul(roof.n, 3)));
  // The cord, cut: two arteries and a vein.
  const r = g.cord[4] / U, tip = to3(g.cordTip), dir = norm(sub(tip, to3(g.cordRoot))), root = add(to3(g.cordRoot), mul(dir, -0.5)), cv = cross(dir, [1, 0, 0]);
  const onCut = (x: number, y: number) => add(tip, add([x * r, 0, 0], mul(cv, y * r)));
  const hole = (x: number, y: number, rad: number) => cushion(onCut(x, y), dir, [1, 0, 0], rad * r, rad * r, 0.045, 18, 5, 2);

  const pts: Record<string, V3> = {};
  const on = (id: string, p: P2, lift = 0.01) => {
    const q = B.side(p);
    pts[id] = add(q.p, mul(q.n, lift));
  };
  on('mesentzefaloa', [g.cran[0] + 4, g.cran[1] - g.cran[3] * 0.5]);
  on('bihotz-goragunea', [g.heart[0] - 6, g.heart[1] + 10]);
  on('ezkerreko-bentrikulua', [g.heart[0] - 4, g.heart[1] + g.heart[3] * 0.45]);
  on('ezkerreko-aurikula', g.atrium);
  on('faringe-arkuak', [(g.bars[0].top[0] + g.bars[0].bot[0]) / 2 - 5, (g.bars[0].top[1] + g.bars[0].bot[1]) / 2]);
  on('arrialdura-brankialak', cleft(1)[1], 0.03);
  on('lepoko-sinua', sinus[1], 0.05);
  on('mesonefros-gandorra', g.meso[1]);
  on('goiko-gorputz-adarraren-hasikina', g.arm);
  on('beheko-gorputz-adarraren-hasikina', g.leg);
  const onTop = (id: string, q: { p: V3; n: V3 }) => (pts[id] = add(q.p, mul(q.n, 0.05)));
  onTop('kristalinoaren-plaka', eye);
  onTop('kristalinoaren-hobitxoa', eye);
  onTop('entzumen-plaka', ear);
  onTop('sudur-plaka', nose);
  pts['laugarren-bentrikulua'] = add(roof.p, [0.12, 0.012, 0]);
  pts.zilborrestea = add(mix3(root, tip, 0.78), [r * 0.96, 0, 0]);
  const tail = B.axis[B.axis.length - 2].p;
  on('goragune-kaudala', [530 - tail[2] * U, 345 - tail[1] * U]);
  // The crown–rump length: from the vertex to the rump.
  pts.erpina = surfaceAlong(B.field, to3(g.cran), norm([0, 1, -0.3]), 4).p;
  pts.koxisa = to3(spineAt(g.S, 0.72).p);
  pts['luzera-zefalokaudala'] = mix3(pts.erpina, pts.koxisa, 0.5);

  return {
    mesh: {
      lens: disc(eye, 0.15, 0.06),
      'pit-ring': ringOn(eye, 0.13, 0.045),
      pit: disc(eye, 0.115, 0.035),
      otic: disc(ear, 0.15, 0.06, 0.13),
      nose: disc(nose, 0.17, 0.06, 0.12),
      clefts: merge([0, 1, 2].map((i) => lineOn(B, cleft(i), 0.034, day ? 0 : 0.014))),
      sinus: lineOn(B, sinus, 0.058, -0.012),
      v4,
      cord: tube(curve3([root, mix3(root, tip, 0.45), add(mix3(root, tip, 0.75), [0, 0.03, 0]), tip], 20), { radius: (u) => r * (1.12 - 0.2 * ss(0, 0.6, u)), ref: [1, 0, 0], sides: 28, capStart: true }),
      'cord-cut': grid(28, 5, (u, w) => add(onCut(0.93 * w * Math.cos(2 * PI * u), 0.93 * w * Math.sin(2 * PI * u)), mul(dir, 0.02 * (1 - w ** 4))), add(tip, mul(dir, 3))),
      'cord-v': hole(0, 0.36, 0.3),
      'cord-a': merge([hole(0.4, -0.28, 0.2), hole(-0.4, -0.28, 0.2)]),
    },
    // 28 pairs; the tail's last ones are still to come on day 28.
    somites: B.som.map((q, i) => {
      const next = B.som[Math.min(SOMITES - 1, i + 1)].p, here = B.som[Math.min(SOMITES - 2, i)].p, z = i < 28 || day ? 1 : 0.05;
      return both((m) => cushion(m(q.p), m(q.n), m(q.t), Math.min(0.125, Math.hypot(...sub(next, here)) * 0.42) * z, 0.21 * q.r * z, 0.08 * q.r * z));
    }),
    som: B.som.map((q) => add(q.p, mul(q.n, 0.06))),
    pts,
  };
}

export function embryo28Model(pose: E28Pose, _o: E28Opts = {}) {
  const k = Math.round(pose.day * 80) / 80;
  const { parts, on: [A, Z] } = geoOf(EMBRYO28);
  const items: Item3[] = [];
  const groups = ['enbrioia'];
  const skin = (r: Region, color: string, id?: string, x: Partial<Item3> = {}) =>
    items.push({ key: `e-${r}`, id, mesh: between(r, { pos: parts[r].pos0, nrm: parts[r].nrm0 }, parts[r].mesh, k), color, deep: mixHex(color, '#7a2a2c', 0.45), tissue: 'skin', calm: true, groups, outline: false, ...x });
  skin('skin', EC5.skin, undefined, { ground: true });
  skin('mid', EC5.skin, 'mesentzefaloa');
  skin('tail', EC5.skin, 'goragune-kaudala');
  skin('heart', EC5.heart, 'bihotz-goragunea', { groups: [...groups, 'ezkerreko-bentrikulua'] });
  skin('atrium', mixHex(EC5.atrium, EC5.skin, k), k < 0.5 ? 'ezkerreko-aurikula' : undefined);
  skin('arch', EC5.arch, 'faringe-arkuak');
  skin('meso', EC5.ridge, 'mesonefros-gandorra');
  skin('arm', EC5.bud, 'goiko-gorputz-adarraren-hasikina');
  skin('leg', mixHex(EC5.skin, EC5.bud, ss(0.1, 0.6, k)), 'beheko-gorputz-adarraren-hasikina');

  const small = (key: string, id: string, color: string, show = 1, deep = mixHex(color, '#5c1f22', 0.5), mesh = between(key, A.mesh[key], Z.mesh[key], k)) => {
    if (show > 0.01) items.push({ key, id, mesh, color, deep, tissue: 'mesenchyme', show, calm: true, groups, outline: false });
  };
  const c = Math.max(0, Math.min(28, Math.round(pose.count)));
  const somites = (from: number, to: number) => cachedMesh('w5-som', [from, to, k], () => {
    const [a, z] = [A, Z].map((d) => merge(d.somites.slice(from, to)));
    return k < 0.001 ? a : between(`som-${from}-${to}`, a, z, k);
  });
  if (c > 0) small('som-c', 'somitak', EC5.counted, 1, '#a85a1c', somites(0, c));
  small('som', 'somitak', EC5.somite, 1, '#b56a58', somites(c, SOMITES));

  const pit = ss(0.5, 0.9, k);
  small('lens', 'kristalinoaren-plaka', EC5.plate, 1 - ss(0.45, 0.8, k));
  small('pit-ring', 'kristalinoaren-hobitxoa', EC5.plate, pit);
  small('pit', 'kristalinoaren-hobitxoa', EC5.pit, pit);
  small('otic', 'entzumen-plaka', EC5.plate, 1 - ss(0.4, 0.75, k));
  small('nose', 'sudur-plaka', EC5.plate, ss(0.6, 0.95, k));
  small('clefts', 'arrialdura-brankialak', EC5.groove);
  small('sinus', 'lepoko-sinua', EC5.groove, ss(0.2, 0.9, k));
  small('v4', 'laugarren-bentrikulua', EC5.v4);
  small('cord', 'zilborrestea', EC5.cord);
  small('cord-cut', 'zilborrestea', EC5.cut);
  small('cord-v', 'zilborrestea', EC5.vein);
  small('cord-a', 'zilborrestea', EC5.artery);

  const pts: Record<string, V3> = {};
  for (const id of Object.keys(Z.pts)) pts[id] = mix3(A.pts[id], Z.pts[id], k);
  const si = c > 0 && c < 28 ? c - 1 : 17;
  pts.somitak = mix3(A.som[si], Z.som[si], k);
  return { items, pts };
}
