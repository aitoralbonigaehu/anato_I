import { mixHex } from '@/components/scenes/week10/model3d';
import { rand } from '@/components/kit';
import { FP0, cordRoot, fetusModel } from '@/components/scenes/week5/fetus-model';
import type { M4, V3 } from '@/lib/three-d/math';
import { blob, curve3, merge, tube, type Mesh } from '@/lib/three-d/mesh';
import { cachedMesh } from '@/lib/three-d/mesh-cache';
import type { Item3 } from '@/lib/three-d/scene';
import { FA, FV } from './placentaSection';

/**
 * The womb with the chorionic sac in it, cut down the middle (notes 1.3–1.5 and 2; the figure with the sac in the
 * decidua and the figure A → B). One body from the sac with villi all round to the womb filled by the amnion.
 *
 * Frame: the page is the cut (x right, y up), z comes to the viewer; what is drawn lies behind z = 0. Every layer of the
 * sac is a number ρ (1 = the sac's outer face) that only depends on θ, the angle from the embryonic pole: the layers
 * keep their order whatever the pose, so none can come through another. The womb's lining is a pear pushed out of the
 * sac's way: when the sac has filled it, lining and sac are one surface, and the womb's cavity is gone.
 */

export interface WombPose {
  /** 0: the sac whole (villi all round, seen from outside); 1: cut with the womb. */
  open: number;
  /** 0..1: the stem villi's branches, large ones (b1) and small ones (b2). */
  b1: number;
  b2: number;
  /** 0..1: the free villi's wall thins (the small ones first). */
  thin: number;
  /** 0..1: the embryo of the 2nd month grows. */
  e: number;
  /** 0..1: the villi of the embryonic pole grow long and dense. */
  frond: number;
  /** 1..0: the villi of the other pole. */
  leu: number;
  /** 1..0: the capsular decidua. */
  cap: number;
  /** 0..1: figure A → figure B. */
  g: number;
  /** 0..1: the amnion fills the chorionic cavity. */
  am: number;
  /** 0..1: the fetal vessels of the chorionic plate and the villi's trunks. */
  ves: number;
  /** 0..1: spiral arteries and veins in the basal decidua. */
  art: number;
}
export const WP0: WombPose = { open: 1, b1: 1, b2: 1, thin: 0, e: 1, frond: 0, leu: 1, cap: 1, g: 0, am: 0, ves: 1, art: 1 };
export interface WombOpts {
  dim?: { ids: readonly string[]; k: number } | null;
  /** The villi are named by their place on the chorion (korion hostotsua, leuna) instead of by their kind. */
  chorion?: boolean;
}

/** Paler than they show: the 3D layer draws a colour about hex^2.2 darker. */
export const WC = {
  muscle: '#dd8d82', muscleCut: '#eeb3a6', parietal: '#f8d5dd', basal: '#ffa9c6', caps: '#ddbdf0', cavity: '#9a7d90',
  shell: '#c0f0c8', villus: '#5cc48c', stem: '#4aa87c', thin: '#ee8494', blood: '#b8334c', meso: '#fcc3a6', chorion: '#cf9c8e',
  amnion: '#e2edff', fluid: '#9dbcf0', yolk: '#ffdc7a', cord: '#f5ead6', artery: '#f2546a', vein: '#7f9ce8',
} as const;

const PI = Math.PI, DEG = PI / 180;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ss = (a: number, b: number, x: number) => {
  const u = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return u * u * (3 - 2 * u);
};
export const smallBranchThin = (thin: number) => ss(0, 0.6, thin);
const mix3 = (a: V3, b: V3, k: number): V3 => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
/** The larger of two, its corner rounded over `w`. */
const smax = (a: number, b: number, w: number) => {
  const h = Math.max(0, w - Math.abs(a - b)) / w;
  return Math.max(a, b) + (h * h * w) / 4;
};

/** The embryonic pole: up and to the right, as in the notes' figure. */
const POLE = 58 * DEG;
const B: V3 = [Math.cos(POLE), Math.sin(POLE), 0];
/** Round the pole's axis, ψ = 0 is the page's right-hand side of it and ψ = π the left; between them, behind the cut. */
const CC: V3 = [Math.sin(POLE), -Math.cos(POLE), 0];

// ———————————————————————————— the sac's frame and layers ————————————————————————————

interface Sac {
  c: V3;
  r: V3;
  cos: number;
  sin: number;
  /** How much of the wall belongs to the embryonic pole at θ (1 there, 0 at the other pole). */
  pole: (th: number) => number;
  /** The same, over a wider border: how much the villi's room narrows. */
  bed: (th: number) => number;
  shellIn: (th: number) => number;
  plateOut: (th: number) => number;
  plateIn: (th: number) => number;
  capOut: (th: number) => number;
  /** A point at (ρ, θ, ψ). */
  at: (rho: number, th: number, ps: number) => V3;
}
/** Where the embryonic pole's part of the wall ends, and over which angles the villi's room narrows to nothing. */
const EDGE = [50 * DEG, 66 * DEG] as const, BED = [34 * DEG, 76 * DEG] as const;

function sacOf(p: WombPose): Sac {
  const g = p.g;
  const c: V3 = [lerp(0, -0.12, g), lerp(0, 0.62, g), 0];
  const r: V3 = [lerp(1, 2, g), lerp(1.02, 2.5, g), lerp(0.98, 1.9, g)];
  const tilt = lerp(0, 11, g) * DEG, cos = Math.cos(tilt), sin = Math.sin(tilt);
  const pole = (th: number) => 1 - ss(EDGE[0], EDGE[1], th), bed = (th: number) => 1 - ss(BED[0], BED[1], th);
  const shell = lerp(0.05, 0.026, g), plate = lerp(0.075, 0.034, g);
  const gapB = lerp(lerp(0.225, 0.31, p.frond), 0.26, g), gapL = 0.225 * p.leu;
  const shellIn = (th: number) => 1 - shell * lerp(lerp(0.35, 1, p.leu), 1, bed(th));
  const plateOut = (th: number) => shellIn(th) - lerp(gapL, gapB, bed(th));
  return {
    c, r, cos, sin, pole, bed, shellIn, plateOut,
    plateIn: (th) => plateOut(th) - plate,
    capOut: (th) => 1 + 0.15 * p.cap * (1 - g * 0.5) * (1 - pole(th)),
    at(rho, th, ps) {
      const s = Math.sin(th), k = Math.cos(th), u = s * Math.cos(ps);
      const x = rho * (k * B[0] + u * CC[0]) * r[0], y = rho * (k * B[1] + u * CC[1]) * r[1];
      return [c[0] + x * cos - y * sin, c[1] + x * sin + y * cos, c[2] - rho * s * Math.sin(ps) * r[2]];
    },
  };
}
/** ρ and θ of a point near the sac. */
function polar(S: Sac, p: V3): { rho: number; th: number } {
  const x = p[0] - S.c[0], y = p[1] - S.c[1];
  const q: V3 = [(x * S.cos + y * S.sin) / S.r[0], (-x * S.sin + y * S.cos) / S.r[1], (p[2] - S.c[2]) / S.r[2]];
  const rho = Math.sqrt(q[0] * q[0] + q[1] * q[1] + q[2] * q[2]) || 1e-6;
  return { rho, th: Math.acos(Math.max(-1, Math.min(1, (q[0] * B[0] + q[1] * B[1]) / rho))) };
}

// ———————————————————————————— meshes ————————————————————————————

export function finish(pos: Float32Array, idx: Uint32Array, uv: Float32Array): Mesh {
  const nrm = new Float32Array(pos.length);
  for (let i = 0; i < idx.length; i += 3) {
    const a = idx[i] * 3, b = idx[i + 1] * 3, c = idx[i + 2] * 3;
    const ux = pos[b] - pos[a], uy = pos[b + 1] - pos[a + 1], uz = pos[b + 2] - pos[a + 2];
    const vx = pos[c] - pos[a], vy = pos[c + 1] - pos[a + 1], vz = pos[c + 2] - pos[a + 2];
    const x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx;
    nrm[a] += x; nrm[a + 1] += y; nrm[a + 2] += z;
    nrm[b] += x; nrm[b + 1] += y; nrm[b + 2] += z;
    nrm[c] += x; nrm[c + 1] += y; nrm[c + 2] += z;
  }
  for (let i = 0; i < nrm.length; i += 3) {
    const l = Math.sqrt(nrm[i] * nrm[i] + nrm[i + 1] * nrm[i + 1] + nrm[i + 2] * nrm[i + 2]) || 1;
    nrm[i] /= l;
    nrm[i + 1] /= l;
    nrm[i + 2] /= l;
  }
  return { pos, nrm, uv, idx };
}
/** A sheet over rows i and columns j, its front towards +(row × column), or turned. */
export function sheet(nu: number, nv: number, at: (u: number, v: number) => V3, flip = false): Mesh {
  const pos = new Float32Array((nu + 1) * (nv + 1) * 3), uv = new Float32Array((nu + 1) * (nv + 1) * 2), idx = new Uint32Array(nu * nv * 6);
  let w = 0, q = 0;
  for (let i = 0; i <= nu; i++)
    for (let j = 0; j <= nv; j++) {
      const p = at(i / nu, j / nv);
      uv[(w / 3) * 2] = i / nu;
      uv[(w / 3) * 2 + 1] = j / nv;
      pos[w++] = p[0];
      pos[w++] = p[1];
      pos[w++] = p[2];
    }
  for (let i = 0; i < nu; i++)
    for (let j = 0; j < nv; j++) {
      const a = i * (nv + 1) + j, b = a + 1, c = a + nv + 1, d = c + 1;
      if (flip) idx.set([a, b, c, b, d, c], q);
      else idx.set([a, c, b, b, c, d], q);
      q += 6;
    }
  return finish(pos, idx, uv);
}
/** A flat band of the cut between two lines, facing the viewer whichever way the lines run. */
function band(n: number, a: (u: number) => V3, b: (u: number) => V3, rows = 1): Mesh {
  const p = a(0.5), q = a(0.5 + 1 / n), r = b(0.5);
  const z = (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]);
  return sheet(n, rows, (u, v) => mix3(a(u), b(u), v), z < 0);
}

/** A layer of the sac: the half behind the cut and, until it is opened, the two lids that close it. */
const layer = (S: Sac, w: number, rho: (th: number) => number, face: 'in' | 'out', nt = 40, np = 26) =>
  sheet(nt, np, (u, v) => { const th = u * PI; return S.at(rho(th), th, lerp(-w, PI + w, v)); }, face === 'in');
/** The cut face between two layers, from θ0 to θ1 on both sides of the pole (as one part). */
const ring = (S: Sac, w: number, r0: (th: number) => number, r1: (th: number) => number, t0: number, t1: number, n = 48) =>
  rims(w, n, (u, v, ps) => { const th = lerp(t0, t1, u); return S.at(lerp(r0(th), r1(th), v), th, ps); });
/** A part's two cut edges, where its lids end (with the sac open, both in the plane of the cut), each facing the gap. */
function rims(w: number, n: number, at: (u: number, v: number, ps: number) => V3): Mesh {
  return merge([-w, PI + w].map((ps) => {
    const p = at(0.5, 0, ps), q = at(0.55, 0, ps), r = at(0.5, 1, ps), o = at(0.5, 0, ps > 0 ? ps + 0.05 : ps - 0.05);
    const a = [q[0] - p[0], q[1] - p[1], q[2] - p[2]], b = [r[0] - p[0], r[1] - p[1], r[2] - p[2]];
    const x = a[1] * b[2] - a[2] * b[1], y = a[2] * b[0] - a[0] * b[2], z = a[0] * b[1] - a[1] * b[0];
    return sheet(n, 1, (u, v) => at(u, v, ps), x * (o[0] - p[0]) + y * (o[1] - p[1]) + z * (o[2] - p[2]) < 0);
  }));
}

// ———————————————————————————— the womb ————————————————————————————

/** The middle line of the womb from the fundus to the outer mouth of the cervix, and the half-width of its outer face. */
const LINE_A: V3[] = [[-0.3, 1.86, 0], [-0.3, 1.25, 0], [-0.24, 0.45, 0], [-0.12, -0.5, 0], [0.1, -1.5, 0], [0.42, -2.45, 0], [0.72, -3.2, 0]];
const LINE_B: V3[] = [[-0.72, 3.5, 0], [-0.62, 2.5, 0], [-0.4, 1.2, 0], [-0.12, -0.1, 0], [0.16, -1.42, 0], [0.44, -2.5, 0], [0.72, -3.2, 0]];
const LN = 60;
const LA = curve3(LINE_A, LN), LB = curve3(LINE_B, LN);
/** s: 0 at the fundus, 1 at the mouth. */
const widthA = (s: number) => 1.96 * Math.sqrt(Math.max(0, 1 - (1 - Math.min(1, s / 0.42)) ** 2.1)) * (1 - 0.62 * ss(0.36, 0.78, s)) + 0.03 * ss(0.84, 0.95, s);
const widthB = (s: number) => 2.45 * Math.sqrt(Math.max(0, 1 - (1 - Math.min(1, s / 0.44)) ** 2.1)) * (1 - 0.7 * ss(0.48, 0.84, s)) + 0.03 * ss(0.84, 0.95, s);

interface Womb {
  /** A point of the surface `inset` in from the outer face, at station s; φ 0 = the right-hand line of the cut, π = the left one. */
  out: (s: number, ph: number) => V3;
  mid: (s: number, ph: number) => V3;
  lin: (s: number, ph: number) => V3;
}
function wombOf(p: WombPose, S: Sac): Womb {
  const g = p.g;
  const mid = (s: number): [V3, V3] => {
    const f = s * (LA.length - 1), i = Math.min(LA.length - 2, Math.floor(f)), k = f - i;
    const q = (j: number) => mix3(LA[j], LB[j], g);
    const a = q(i), b = q(i + 1), a0 = q(Math.max(0, i - 1)), b1 = q(Math.min(LA.length - 1, i + 2));
    const t = mix3([b[0] - a0[0], b[1] - a0[1], 0], [b1[0] - a[0], b1[1] - a[1], 0], k), l = Math.hypot(t[0], t[1]);
    return [mix3(a, b, k), [-t[1] / l, t[0] / l, 0]];
  };
  // Walls: muscle, then decidua. `k`: this surface's share of the outer width; `neck`: what is left of it in the cervix.
  const raw = (s: number, ph: number, k: number, top: number, neck: number): V3 => {
    const W = lerp(widthA(s), widthB(s), g), h = lerp(k * W, neck, ss(0.5, 0.88, s)), [c, n] = mid(lerp(top, 1, s));
    return [c[0] + n[0] * h * Math.cos(ph), c[1] + n[1] * h * Math.cos(ph), -h * 0.94 * Math.sin(ph)];
  };
  const push = (q: V3, f: (rho: number, th: number) => number): V3 => {
    const { rho, th } = polar(S, q), k = f(rho, th) / rho;
    return [S.c[0] + (q[0] - S.c[0]) * k, S.c[1] + (q[1] - S.c[1]) * k, S.c[2] + (q[2] - S.c[2]) * k];
  };
  const dB = lerp(0.2, 0.1, g), dP = lerp(0.13, 0.05, g), dM = lerp(0.5, 0.24, g);
  return {
    out: (s, ph) => push(raw(s, ph, 1, 0, 0.78), (rho, th) => smax(rho, 1 + lerp(dP, dB, S.pole(th)) + dM, 0.12)),
    mid: (s, ph) => push(raw(s, ph, 0.7, 0.09, 0.2), (rho, th) => smax(rho, S.capOut(th) + lerp(dP, dB, S.pole(th)), 0.1)),
    lin: (s, ph) => push(raw(s, ph, 0.61, 0.12, 0.05), (rho, th) => lerp(smax(rho, S.capOut(th) + 0.001, 0.05), 1, 1 - ss(EDGE[0], 74 * DEG, th))),
  };
}
/**
 * Stations evenly spread along the lining: where it leaves the pear to lie on the sac, few even steps of s would cut the
 * corner. `at(u)`: u 0 at the cervix on the left, 0.5 at the fundus, 1 at the cervix on the right.
 */
interface Walk { s: (v: number, side: 0 | 1) => number; at: (f: (s: number, ph: number) => V3) => (u: number) => V3 }
function walk(W: Womb): Walk {
  const N = 160;
  const tab = [PI, 0].map((ph) => {
    const L = [0];
    let p = W.lin(0, ph), q = W.mid(0, ph);
    for (let i = 1; i <= N; i++) {
      const a = W.lin((i / N) ** 2, ph), b = W.mid((i / N) ** 2, ph);
      L.push(L[i - 1] + Math.hypot(a[0] - p[0], a[1] - p[1]) + 0.5 * Math.hypot(b[0] - q[0], b[1] - q[1]));
      p = a;
      q = b;
    }
    return L;
  });
  const find = (v: number, side: 0 | 1) => {
    const L = tab[side], x = v * L[N];
    let lo = 0, hi = N;
    while (hi - lo > 1) {
      const m = (lo + hi) >> 1;
      if (L[m] <= x) lo = m;
      else hi = m;
    }
    return ((lo + (x - L[lo]) / (L[hi] - L[lo] || 1)) / N) ** 2;
  };
  return { s: find, at: (f) => (u) => (u < 0.5 ? f(find(1 - 2 * u, 0), PI) : f(find(2 * u - 1, 1), 0)) };
}

// ———————————————————————————— the villi ————————————————————————————

/**
 * Villous trees, made once in the sac's own coordinates: where each point lies on the sphere (its direction), how high
 * between the chorionic plate (0) and the shell (1), and which branch it grows on. A pose only places them.
 */
interface Trees {
  /** Vertex at the tip of a small free branch facing the cut. */
  sectionTip?: number;
  n: number;
  idx: Uint32Array;
  uv: Float32Array;
  /** Per vertex: the tree; the parent's foot, the branch's foot and the point itself, as (two offsets along the sphere, height). */
  tree: Uint16Array;
  a: Float32Array;
  b: Float32Array;
  x: Float32Array;
  /** Per vertex: the tree's own radius part is kept apart so that thickness does not stretch with the gap. */
  roots: { d: V3; u: V3; v: V3; th: number; ps: number; extra: boolean; seed: number }[];
}
type Gen = 0 | 1 | 2;
const REACH = 0.3;
function grove(rows: readonly number[], gen: Gen, keep: (th: number) => boolean): Trees {
  const roots: Trees['roots'] = [];
  for (const [r, lat] of rows.entries()) {
    const step = 0.215, n = Math.max(3, Math.round((2 * PI * Math.cos(lat)) / step));
    for (let i = 0; i < 2 * n; i++) {
      const seed = r * 211 + i * 7 + 3, extra = i % 2 === 1;
      const az = ((i + (r % 2 ? 0.5 : 0) + 0.35 * (rand(seed) - 0.5)) / (2 * n)) * 2 * PI, la = lat + (extra ? 0.07 : 0) + 0.03 * (rand(seed + 1) - 0.5);
      const d: V3 = [Math.cos(la) * Math.cos(az), Math.cos(la) * Math.sin(az), -Math.sin(la)];
      const th = Math.acos(Math.max(-1, Math.min(1, d[0] * B[0] + d[1] * B[1])));
      if (!keep(th) || (extra && th > BED[1] - 0.08)) continue;
      // Along the sphere: round the page's centre, and towards the viewer (u, v and d turn the right way: a tree's outside is its front).
      const u: V3 = [-Math.sin(az), Math.cos(az), 0], v: V3 = [Math.sin(la) * Math.cos(az), Math.sin(la) * Math.sin(az), Math.cos(la)];
      roots.push({ d, u, v, th, ps: Math.atan2(-d[2], d[0] * CC[0] + d[1] * CC[1]), extra, seed });
    }
  }
  const A: number[] = [], Bb: number[] = [], X: number[] = [], T: number[] = [], I: number[] = [], U: number[] = [];
  /** A tapering twig from p to q (offset, offset, height·REACH), `sides` round. */
  const twig = (t: number, pa: V3, p: V3, q: V3, r0: number, r1: number, sides: number, segs: number, bend: V3) => {
    const base = T.length;
    const dir: V3 = [q[0] - p[0], q[1] - p[1], q[2] - p[2]], L = Math.hypot(...dir) || 1;
    const t0: V3 = [dir[0] / L, dir[1] / L, dir[2] / L];
    const ref: V3 = Math.abs(t0[2]) > 0.8 ? [1, 0, 0] : [0, 0, 1];
    let n: V3 = [t0[1] * ref[2] - t0[2] * ref[1], t0[2] * ref[0] - t0[0] * ref[2], t0[0] * ref[1] - t0[1] * ref[0]];
    const l = Math.hypot(...n);
    n = [n[0] / l, n[1] / l, n[2] / l];
    const m: V3 = [t0[1] * n[2] - t0[2] * n[1], t0[2] * n[0] - t0[0] * n[2], t0[0] * n[1] - t0[1] * n[0]];
    for (let i = 0; i <= segs + 2; i++) {
      const tip = i - segs, s = Math.min(1, i / segs), k = 4 * s * (1 - s);
      const c: V3 = [p[0] + dir[0] * s + bend[0] * k, p[1] + dir[1] * s + bend[1] * k, p[2] + dir[2] * s + bend[2] * k];
      // A rounded tip, a little swollen before it.
      const r = tip > 0 ? r1 * (tip === 1 ? 0.82 : 0.36) : lerp(r0, r1, s) * (1 + 0.25 * Math.sin(PI * s) ** 2);
      const over = tip > 0 ? r1 * (tip === 1 ? 0.6 : 0.95) : 0;
      for (let j = 0; j < sides; j++) {
        const an = (j / sides) * 2 * PI, co = Math.cos(an) * r, si = Math.sin(an) * r;
        A.push(...pa);
        Bb.push(...p);
        X.push(c[0] + n[0] * co + m[0] * si + t0[0] * over, c[1] + n[1] * co + m[1] * si + t0[1] * over, c[2] + n[2] * co + m[2] * si + t0[2] * over);
        T.push(t);
        U.push(s, j / sides);
        if (i < segs + 2) {
          const j1 = (j + 1) % sides, e = base + i * sides;
          I.push(e + j, e + j1, e + sides + j, e + j1, e + sides + j1, e + sides + j);
        }
      }
    }
    const e = base + (segs + 2) * sides;
    for (let j = 1; j < sides - 1; j++) I.push(e, e + j, e + j + 1);
  };
  let sectionTip: number | undefined, nearest = Infinity;
  roots.forEach((R, t) => {
    const r = (i: number) => rand(R.seed * 3.7 + i * 1.31) - 0.5;
    const top: V3 = [0.05 * r(1), 0.05 * r(2), REACH * 1.02];
    const bend: V3 = [0.03 * r(3), 0.03 * r(4), 0];
    const on = (s: number): V3 => [top[0] * s + bend[0] * 4 * s * (1 - s), top[1] * s + bend[1] * 4 * s * (1 - s), top[2] * s];
    if (gen === 0) twig(t, [0, 0, 0], [0, 0, -0.01], top, 0.031, 0.024, 7, 4, bend);
    const n1 = 5;
    for (let i = 0; i < n1 && gen > 0; i++) {
      const s = 0.14 + (0.68 * i) / (n1 - 1), az = i * 2.4 + R.seed, len = 0.098 + 0.03 * r(i + 7);
      const p = on(s), q: V3 = [p[0] + Math.cos(az) * len, p[1] + Math.sin(az) * len, Math.min(REACH * 0.96, p[2] + len * (0.55 + 0.4 * r(i + 20)))];
      const sag: V3 = [0, 0, -0.012];
      if (gen === 1) twig(t, p, p, q, 0.019, 0.02, 6, 2, sag);
      else
        for (const [k, f] of [[0, 0.55], [1, 0.9]] as const) {
          const c = mix3(p, q, f), a2 = az + (k ? -0.9 : 1.1), l2 = 0.055 + 0.02 * r(i * 3 + k + 40);
          const e: V3 = [c[0] + Math.cos(a2) * l2, c[1] + Math.sin(a2) * l2, Math.max(0.03, Math.min(REACH * 0.97, c[2] + l2 * (k ? 0.7 : -0.5)))];
          twig(t, p, c, e, 0.012, 0.0195, 5, 1, [0, 0, 0]);
          // Choose once in the cached grove. Prefer a tip towards the viewer on a first-row tree.
          const distance = Math.abs(R.th - 0.5) + Math.abs(R.ps) + Math.abs(e[2] / REACH - 0.65) * 0.3 - e[1];
          if (!R.extra && distance < nearest) {
            nearest = distance;
            sectionTip = T.length - 1;
          }
        }
    }
  });
  return { n: T.length, idx: new Uint32Array(I), uv: new Float32Array(U), tree: new Uint16Array(T), a: new Float32Array(A), b: new Float32Array(Bb), x: new Float32Array(X), roots, sectionTip };
}
/** Rows of trees by how far behind the cut they stand: those behind the third are out of sight. */
const BACK = [0.045, 0.235, 0.43], FRONT = [-0.17, -0.385, -0.6, -0.815, -1.03, -1.245, -1.46];
const GROVES = new Map<string, Trees>();
const groveOf = (part: 'b' | 'c' | 'f', gen: Gen) => {
  const key = part + gen;
  let g = GROVES.get(key);
  // b: the embryonic pole, c: the rest, f: in front of the cut (only while the sac is whole).
  if (!g) GROVES.set(key, (g = grove(part === 'f' ? FRONT : gen === 2 ? BACK.slice(0, 2) : BACK, gen, (th) => part === 'f' || (part === 'b') === th < BED[1])));
  return g;
};

function villi(key: string, p: WombPose, S: Sac, w: number, part: 'b' | 'c' | 'f', gen: Gen): Mesh | null {
  const g1 = gen ? p.b1 : 1, g2 = gen === 2 ? p.b2 : 1;
  if (g1 < 0.02 || g2 < 0.02 || (part === 'f' && w < 0.01) || (part === 'c' && p.leu < 0.02)) return null;
  return cachedMesh(`w6w-${key}`, [p.g, p.frond, part === 'b' ? 0 : p.leu, w, g1, g2], () => {
    const T = groveOf(part, gen), pos = new Float32Array(T.n * 3);
    // How large each tree is drawn, and the sac's layers under it.
    const size = T.roots.map((R) => {
      // In front of the cut, a tree stands until its lid's edge has come back past it.
      const here = R.ps >= 0 ? 1 : ss(0, 0.2, (w - Math.min(-R.ps, PI + R.ps)) * Math.max(0.15, Math.sin(R.th)));
      const base = R.extra ? p.frond * S.bed(R.th) ** 0.4 : lerp(p.leu, 1, S.bed(R.th) ** 0.5);
      return here * (base < 0.04 ? 0 : base);
    });
    const thick = lerp(1, 0.72, p.g);
    const foot = T.roots.map((R) => [S.plateOut(R.th), S.shellIn(R.th)] as const);
    for (let i = 0; i < T.n; i++) {
      const R = T.roots[T.tree[i]], k = size[T.tree[i]], o = i * 3;
      // The branch grows from its foot, carried by the branch it stands on.
      const u = (T.a[o] + g1 * (T.b[o] - T.a[o] + g2 * (T.x[o] - T.b[o]))) * k * thick;
      const v = (T.a[o + 1] + g1 * (T.b[o + 1] - T.a[o + 1] + g2 * (T.x[o + 1] - T.b[o + 1]))) * k * thick;
      const h = ((T.a[o + 2] + g1 * (T.b[o + 2] - T.a[o + 2] + g2 * (T.x[o + 2] - T.b[o + 2]))) / REACH) * k;
      const [lo, hi] = foot[T.tree[i]], rho = lo + (hi - lo) * h;
      let x = R.d[0] + R.u[0] * u + R.v[0] * v, y = R.d[1] + R.u[1] * u + R.v[1] * v, z = R.d[2] + R.v[2] * v;
      const l = rho / Math.sqrt(x * x + y * y + z * z);
      x *= l * S.r[0];
      y *= l * S.r[1];
      z *= l * S.r[2];
      pos[o] = S.c[0] + x * S.cos - y * S.sin;
      pos[o + 1] = S.c[1] + x * S.sin + y * S.cos;
      pos[o + 2] = S.c[2] + z;
    }
    return finish(pos, T.idx, T.uv);
  });
}

// ———————————————————————————— vessels ————————————————————————————

/** The fetal vessels of the plate: from the cord's root along the inner face, forking towards the rim (θ, ψ). */
const PLATE_V: { p: [number, number][]; r: number }[] = (() => {
  const out: { p: [number, number][]; r: number }[] = [];
  const go = (x: number, y: number, a: number, len: number, r: number, lvl: number, seed: number) => {
    const p: [number, number][] = [[x, y]];
    for (let i = 0; i < 4; i++) {
      a += (rand(seed * 5 + i) - 0.5) * 0.5;
      x += (Math.cos(a) * len) / 4;
      y += (Math.sin(a) * len) / 4;
      p.push([x, y]);
    }
    out.push({ p, r });
    if (lvl < 2) {
      go(x, y, a - 0.5, len * 0.75, r * 0.72, lvl + 1, seed * 2 + 1);
      go(x, y, a + 0.45, len * 0.8, r * 0.72, lvl + 1, seed * 2 + 2);
    }
  };
  for (const [i, a] of [0.16, 0.85, 1.57, 2.3, 2.98].entries()) go(0, 0, a, 0.36, 0.03, 0, i + 11);
  return out;
})();
function plateVessels(S: Sac, side: number, k: number): Mesh {
  return merge(PLATE_V.map(({ p, r }) => {
    const line = curve3(p.map(([x, y], i): V3 => {
      const n = p[Math.min(p.length - 1, i + 1)], m = p[Math.max(0, i - 1)], tx = n[0] - m[0], ty = n[1] - m[1], l = Math.hypot(tx, ty) || 1;
      const X = x - (ty / l) * side * r * 1.1, Y = Math.max(0.025, y + (tx / l) * side * r * 1.1), th = Math.hypot(X, Y), ps = Math.atan2(Y, X);
      return S.at(S.plateIn(th) - 0.006, th, ps);
    }), 6);
    return tube(line, { radius: (u) => r * k * (1 - 0.3 * u) * Math.sqrt(S.r[0]), ref: [0.3, 0.2, 1], sides: 5, capStart: true, capEnd: true });
  }));
}

/** Spiral arteries and veins: from the muscle through the basal decidua, opening between the villi. */
function maternal(S: Sac, mid: (u: number) => V3, kind: 'art' | 'vein'): Mesh {
  const at = kind === 'art' ? [[0.3, PI], [0.62, PI], [0.3, 0], [0.7, 0]] : [[0.05, 0], [0.48, 0], [0.46, PI]];
  const outLine = Array.from({ length: 81 }, (_, i) => mid(0.2 + (0.7 * i) / 80)).map((p) => ({ p, ...polar(S, p) }));
  const right = (p: V3) => (p[0] - S.c[0]) * CC[0] + (p[1] - S.c[1]) * CC[1] > 0;
  return merge(at.map(([th, ps]) => {
    // The muscle's border at this angle, then a little into the muscle.
    let far = 1.4, best = 9;
    for (const q of outLine) if (right(q.p) === (ps === 0) && Math.abs(q.th - th) < best) (best = Math.abs(q.th - th)), (far = q.rho);
    const top = far + 0.26 / S.r[0], foot = S.shellIn(th) - 0.02;
    const size = Math.sqrt(S.r[0]), n = kind === 'art' ? 64 : 14;
    const line = Array.from({ length: n + 1 }, (_, i): V3 => {
      const f = i / n, a = f * 2 * PI * 5, w = kind === 'art' ? 0.05 * Math.sin(PI * Math.min(1, 0.12 + f)) ** 0.5 : 0;
      const d = kind === 'vein' ? 0.045 * Math.sin(f * 7 + th * 9) : 0;
      const p = S.at(lerp(top, foot, f), th, ps);
      const tx = -B[1], ty = B[0];
      return [p[0] + tx * (w * Math.cos(a) + d), p[1] + ty * (w * Math.cos(a) + d), 0.02 + w * Math.sin(a)];
    });
    return tube(line, { radius: (u) => (kind === 'art' ? 0.021 : 0.032 * (1 + 0.5 * (1 - u))) * size, ref: [0, 0, 1], sides: kind === 'art' ? 7 : 10, capStart: true, capEnd: true });
  }));
}

// ———————————————————————————— the model ————————————————————————————

const Q = (x: number, n = 120) => Math.round(x * n) / n;

export function wombModel(pose0: WombPose, opts: WombOpts = {}) {
  const pose = Object.fromEntries(Object.entries(pose0).map(([k, v]) => [k, Q(v as number)])) as unknown as WombPose;
  const S = sacOf(pose), W = wombOf(pose, S), w = ((1 - pose.open) * PI) / 2;
  const items: Item3[] = [];
  const pts: Record<string, V3> = {};
  const { g } = pose;
  const sacDeps = [g, pose.frond, pose.leu, w], wallDeps = [g, pose.cap];
  const add = (key: string, id: string | undefined, mesh: Mesh | null, color: string, tissue: Item3['tissue'], x: Partial<Item3> = {}) => {
    if (mesh && mesh.idx.length && (x.show ?? 1) > 0.01) items.push({ key: `w-${key}`, id, mesh, color, deep: mixHex(color, '#4a0f1e', 0.45), tissue, outline: false, ...x });
  };
  const made = (key: string, deps: readonly number[], b: () => Mesh) => cachedMesh(`w6w-${key}`, deps, b);
  const ground = { ground: true, calm: true };
  const placenta = ['karena'];

  // ———— the womb's wall ————
  const way = walk(W), out = way.at(W.out), mid = way.at(W.mid), lin = way.at(W.lin);
  // Across the back, the stations go over from the left line's to the right one's.
  const turn = (v: number, x: number) => lerp(way.s(v, 1), way.s(v, 0), x);
  add('muscle', undefined, made('muscle', wallDeps, () => sheet(44, 22, (u, v) => W.out(u ** 1.6, v * PI), false)), WC.muscle, 'muscle', { ...ground, outline: true });
  // Each part of the wall runs on a little behind the next one, so that no hairline opens between their edges.
  const under = (p: V3, z: number): V3 => [lerp(p[0], S.c[0], 0.008), lerp(p[1], S.c[1], 0.008), z];
  add('muscle-cut', undefined, made('muscle-cut', wallDeps, () => band(120, (u) => { const p = out(u); return [p[0], p[1], -0.006]; }, (u) => (u < 0.06 || u > 0.94 ? mid(u) : under(mid(u), -0.006)), 3)), WC.muscleCut, 'muscle', ground);
  // The mouth of the cervix, closed.
  add('mouth', undefined, made('mouth', wallDeps, () => sheet(16, 1, (u, v) => mix3(W.out(1, u * PI), W.lin(1, u * PI), v), true)), WC.muscle, 'muscle', ground);
  add('cavity', 'umetoki-barrunbea', made('cavity', wallDeps, () => sheet(56, 24, (u, v) => W.lin(turn(u, v), v * PI), true)), WC.cavity, 'membrane', { calm: true });
  // Where the basal decidua ends on both sides: the line's angle from the pole passes the border.
  const border = (from: number, to: number) => {
    let a = from, b = to;
    for (let i = 0; i < 22; i++) {
      const m = (a + b) / 2;
      if (polar(S, lin(m)).th > (EDGE[0] + EDGE[1]) / 2) a = m;
      else b = m;
    }
    return (a + b) / 2;
  };
  let pole = 0.5, best = 9;
  for (let i = 30; i < 90; i++) {
    const th = polar(S, lin(i / 120)).th;
    if (th < best) (best = th), (pole = i / 120);
  }
  const uL = border(0.2, pole), uR = border(0.94, pole);
  const strip = (a: number, b: number, n: number) => band(n, (u) => mid(lerp(a, b, u)), (u) => { const p = lin(lerp(a, b, u)), q = polar(S, p); return q.rho < S.capOut(q.th) + 0.02 ? under(p, -0.003) : p; }, 2);
  add('parietal', 'paretako-dezidua', made('parietal', wallDeps, () => merge([strip(0, uL, 60), strip(uR, 1, 46)])), WC.parietal, 'mesenchyme', { groups: ['dezidua'] });
  add('basal', 'dezidua-basala', made('basal', wallDeps, () => strip(uL, uR, 60)), WC.basal, 'mesenchyme', { groups: ['dezidua', ...placenta] });

  // ———— the capsular decidua ————
  if (pose.cap > 0.01) {
    const deps = [g, pose.cap];
    add('caps', 'dezidua-kapsularra', made('caps', deps, () => sheet(34, 26, (u, v) => { const th = lerp(EDGE[0] + 0.03, PI, u); return S.at(S.capOut(th), th, v * PI); })), WC.caps, 'mesenchyme', { groups: ['dezidua'] });
    add('caps-cut', 'dezidua-kapsularra', made('caps-cut', deps, () => ring(S, 0, (th) => S.capOut(th), () => 1, EDGE[0] + 0.03, PI, 60)), mixHex(WC.caps, '#ffffff', 0.14), 'mesenchyme', { groups: ['dezidua'] });
  }

  // ———— the chorion ————
  const leuna = opts.chorion ? 'korion-leuna' : undefined;
  const split = (EDGE[0] + EDGE[1]) / 2;
  const own = (a: string, b: string | undefined) => (opts.chorion ? b : a);
  for (const [k, t0, t1, id] of [['b', 0, split, own('kanpoko-zorro-zitotrofoblastikoa', 'korion-hostotsua')], ['c', split, PI, own('kanpoko-zorro-zitotrofoblastikoa', leuna)]] as const)
    add(`shell-${k}`, id, made(`shell-${k}`, sacDeps, () => ring(S, 0, () => 1, S.shellIn, t0, t1)), WC.shell, 'epithelium', { groups: k === 'b' ? placenta : ['mutur-anenbrionarioa', 'mintz-amniokorionikoa'] });
  add('blood', 'biloxka-arteko-espazioa', made('blood', sacDeps, () => layer(S, 0, S.shellIn, 'in', 40, 18)), WC.blood, 'vessel', { calm: true, groups: placenta });
  add('plate-out', own('korion-plaka', 'korion-hostotsua'), made('plate-out', sacDeps, () => layer(S, w, S.plateOut, 'out', 40, w > 0.01 ? 40 : 18)), WC.stem, 'epithelium');
  for (const [k, t0, t1, id] of [['b', 0, split, own('korion-plaka', 'korion-hostotsua')], ['c', split, PI, own('korion-plaka', leuna)]] as const)
    add(`plate-${k}`, id, made(`plate-${k}`, sacDeps, () => ring(S, w, S.plateOut, S.plateIn, t0, t1)), WC.meso, 'mesenchyme', { groups: k === 'b' ? placenta : ['mutur-anenbrionarioa', 'mintz-amniokorionikoa'] });
  add('plate-in', 'korion-barrunbea', made('plate-in', sacDeps, () => layer(S, w, S.plateIn, 'in', 40, w > 0.01 ? 40 : 24)), WC.chorion, 'membrane', { calm: true });

  // ———— the villi ————
  for (const part of ['b', 'c', 'f'] as const)
    for (const gen of [0, 1, 2] as const) {
      const id = opts.chorion ? (part === 'b' ? 'korion-hostotsua' : 'biloxka-sekundarioa') : gen ? 'biloxka-askea' : 'biloxka-enborra';
      // The small branches thin first; the trunks never do.
      const thin = gen === 0 ? 0 : gen === 2 ? smallBranchThin(pose.thin) : ss(0.4, 1, pose.thin);
      const color = mixHex(gen ? mixHex(WC.villus, '#8ff0b4', gen === 2 ? 0.35 : 0.12) : WC.stem, WC.thin, thin);
      add(`villi-${part}${gen}`, id, villi(`villi-${part}${gen}`, pose, S, w, part, gen), color, 'epithelium', { deep: mixHex(color, '#05301f', 0.5), groups: [...(opts.chorion ? ['biloxka-sekundarioa', ...(part === 'b' ? [...placenta, 'mutur-enbrionarioa'] : ['mutur-anenbrionarioa'])] : ['biloxka-tertziarioa', ...(gen && pose.thin > 0.02 ? ['karena-mugaren-meheketa'] : [])])] });
    }

  // ———— amnion, embryo, yolk sac, cord ————
  const root = S.at(S.plateIn(0), 0, 0);
  const ra = lerp(lerp(0.34, 0.43, pose.e), 1.12, g);
  const ca: V3 = (() => {
    const p = S.at(S.plateIn(0) - (ra * 1.06 + lerp(0.07, 0.16, g)) / S.r[1], 0, 0);
    return [p[0], p[1], 0];
  })();
  const amAt = (off: number) => (th: number, ps: number): V3 => {
    const s = Math.sin(th), k = Math.cos(th), u = s * Math.cos(ps), R = ra - off;
    const small: V3 = [ca[0] + (k * B[0] + u * CC[0]) * R, ca[1] + (k * B[1] + u * CC[1]) * R * 1.06, -s * Math.sin(ps) * R];
    return pose.am < 0.001 ? small : mix3(small, S.at(S.plateIn(th) - lerp(0.05, 0.004, pose.am) - off / S.r[0], th, ps), pose.am);
  };
  const amDeps = [...sacDeps, pose.e, pose.am], membrane = lerp(0.022, 0.06, g);
  add('amnion-in', 'amnios-barrunbea', made('am-in', amDeps, () => sheet(36, 26, (u, v) => amAt(membrane)(u * PI, lerp(-w, PI + w, v)), true)), WC.fluid, 'membrane', { calm: true });
  add('amnion-out', 'amniosa', made('am-out', amDeps, () => sheet(36, 22, (u, v) => amAt(0)(u * PI, lerp(-w, PI + w, v)))), WC.amnion, 'membrane');
  add('amnion-cut', 'amniosa', made('am-cut', amDeps, () => rims(w, 40, (u, v, ps) => amAt(membrane * v)(u * PI, ps))), WC.amnion, 'membrane', { groups: ['mintz-amniokorionikoa'] });

  // The body changes shape in small steps of age (its size runs on smoothly): it is the heaviest part to rebuild.
  const week = Math.round(lerp(lerp(9, 10.5, pose.e), 18, g) * 4) / 4, crl = lerp(lerp(0.46, 0.62, pose.e), lerp(1.62, 2.75, pose.am), g), k = crl / 6.6;
  // Seen from its left side, the belly towards the placenta and the head towards the cervix as it grows.
  const face = lerp(POLE, 30 * DEG, g), f: V3 = [Math.cos(face), Math.sin(face), 0], up: V3 = [f[1], -f[0], 0];
  const mate: V3 = mix3([ca[0] - f[0] * ra * 0.16, ca[1] - f[1] * ra * 0.16, 0], [S.c[0] - 0.12, S.c[1] + 0.02, 0], pose.am);
  const M: M4 = new Float32Array([0, 0, k, 0, up[0] * k, up[1] * k, 0, 0, f[0] * k, f[1] * k, 0, 0, mate[0], mate[1], mate[2], 1]);
  const place = (p: V3): V3 => [mate[0] + up[0] * k * p[1] + f[0] * k * p[2], mate[1] + up[1] * k * p[1] + f[1] * k * p[2], k * p[0]];
  for (const it of fetusModel({ ...FP0, week, hernia: 0 }, {}, 'w6').items)
    if (!['zilborrestea', 'lanugoa', 'buruko-ilea', 'bekainak'].includes(it.id ?? '')) items.push({ ...it, id: undefined, groups: undefined, ground: true, matrix: M });

  const belly = place(cordRoot(week)), R = lerp(0.04, 0.085, g) * lerp(1, 1.1, pose.am);
  const bow = lerp(0.07, 0.36, g * pose.am);
  const path = curve3([belly, [lerp(belly[0], root[0], 0.3) + CC[0] * bow, lerp(belly[1], root[1], 0.3) + CC[1] * bow, 0.1 + 0.1 * g], [lerp(belly[0], root[0], 0.72) - CC[0] * bow * 0.5, lerp(belly[1], root[1], 0.72) - CC[1] * bow * 0.5, 0.08], root], 40);
  const cordDeps = [...amDeps];
  const coil = (ph: number, rr: number) => {
    const turns = lerp(1.5, 5, g);
    return tube(path.map((p, i): V3 => {
      const a = path[Math.max(0, i - 1)], b = path[Math.min(path.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
      const n: V3 = [-(b[1] - a[1]) / l, (b[0] - a[0]) / l, 0], an = ph + (i / path.length) * 2 * PI * turns, q = R * 0.86;
      return [p[0] + n[0] * q * Math.cos(an), p[1] + n[1] * q * Math.cos(an), p[2] + q * Math.sin(an)];
    }), { radius: () => rr, ref: [0, 0, 1], sides: 7, capStart: true, capEnd: true });
  };
  const cordId = opts.chorion ? 'zilborrestea' : 'finkapen-pedikulua';
  add('cord', cordId, made('cord', cordDeps, () => tube(path, { radius: (u) => R * (1 + 0.5 * ss(0.88, 1, u)), ref: [0, 0, 1], sides: 14, capStart: true, capEnd: true })), WC.cord, 'membrane', { deep: '#a98a78' });
  add('cord-v', cordId, made('cord-v', cordDeps, () => coil(0, R * 0.42)), FV, 'vessel', { groups: ['zilbor-hodiak', 'zilbor-zainak'] });
  add('cord-a', cordId, made('cord-a', cordDeps, () => merge([coil(2.2, R * 0.3), coil(4.1, R * 0.3)])), FA, 'vessel', { groups: ['zilbor-hodiak', 'zilbor-arteriak'] });

  // Beside the amnion, and smaller as the amnion takes its room.
  const yolk = (1 - ss(0.25, 0.9, g)) * (1 - ss(0.05, 0.4, pose.am));
  if (yolk > 0.02) {
    const ry = 0.095 * lerp(0.35, 1, yolk) * lerp(1, 1.3, g), th = 63 * DEG;
    const y = S.at(S.plateIn(th) - (ry + 0.03) / S.r[0], th, 0.05);
    add('yolk', 'bitelo-zaku-sekundarioa', made('yolk', [ry, ...y], () => blob({ center: y, radii: [ry, ry * 1.08, ry], rings: 16, sides: 22 })), WC.yolk, 'epithelium', { show: ss(0, 0.2, yolk), deep: '#a8700f' });
    const c = path[Math.round(path.length * 0.8)];
    add('duct', 'bitelo-zaku-sekundarioa', made('duct', [ry, ...y, ...c], () => tube(curve3([y, [lerp(y[0], c[0], 0.5) + 0.05, lerp(y[1], c[1], 0.5), 0.05], c], 12), { radius: () => ry * 0.16, ref: [0, 0, 1], sides: 7 })), WC.yolk, 'epithelium', { show: ss(0, 0.2, yolk), deep: '#a8700f' });
    pts['bitelo-zaku-sekundarioa'] = [y[0] + ry * 0.2, y[1] - ry * 0.2, y[2] + ry * 0.95];
  }

  // ———— vessels ————
  if (pose.ves > 0.01) {
    add('plate-v', 'korion-plaka', made('plate-v', sacDeps, () => plateVessels(S, -0.6, 1)), FV, 'vessel', { show: pose.ves, groups: ['enbrioi-kanpoko-zirkulazioa'] });
    add('plate-a', 'korion-plaka', made('plate-a', sacDeps, () => plateVessels(S, 0.8, 0.66)), FA, 'vessel', { show: pose.ves, groups: ['enbrioi-kanpoko-zirkulazioa'] });
  }
  if (pose.art > 0.01) {
    add('spiral', 'arteria-espiralak', made('spiral', [...sacDeps, pose.cap], () => maternal(S, mid, 'art')), WC.artery, 'vessel', { show: pose.art, calm: true });
    add('endo-v', 'endometrio-zainak', made('endo-v', [...sacDeps, pose.cap], () => maternal(S, mid, 'vein')), WC.vein, 'vessel', { show: pose.art, calm: true });
  }

  // ———— where the names point ————
  const Z = 0.004;
  const cut = (rho: number, th: number, ps: number): V3 => { const p = S.at(rho, th, ps); return [p[0], p[1], Z]; };
  const wall = (u: number, v: number): V3 => { const p = mix3(mid(u), lin(u), v); return [p[0], p[1], Z]; };
  pts['dezidua-basala'] = wall(lerp(uL, uR, 0.72), 0.45);
  pts['paretako-dezidua'] = wall(0.27, 0.5);
  pts.umetokia = mix3(out(0.3), mid(0.3), 0.5);
  pts['umetoki-barrunbea'] = W.lin(turn(0.62, 0.62), 0.62 * PI);
  pts['dezidua-kapsularra'] = cut(lerp(1, S.capOut(2.3), 0.5), 2.3, PI);
  pts['kanpoko-zorro-zitotrofoblastikoa'] = cut(lerp(1, S.shellIn(1.7), 0.5), 1.7, PI);
  pts['korion-plaka'] = cut(lerp(S.plateOut(1.25), S.plateIn(1.25), 0.5), 1.25, PI);
  pts['korion-leuna'] = cut(lerp(S.plateOut(2), S.plateIn(2), 0.5), 2, PI);
  pts['mutur-enbrionarioa'] = wall(pole, 0.5);
  pts['mutur-anenbrionarioa'] = cut(lerp(1, S.capOut(PI), 0.5), PI, 0);
  pts['mintz-amniokorionikoa'] = cut(lerp(S.plateOut(2.2), S.plateIn(2.2), 0.6), 2.2, PI);
  // Once the amnion lies on the chorion there is no cavity left to point at.
  if (pose.am < 0.97) pts['korion-barrunbea'] = S.at(S.plateIn(2.3) - 0.01, 2.3, 0.72 * PI);
  pts['amnios-barrunbea'] = amAt(membrane)(2.35, 0.25 * PI);
  pts.amniosa = (() => { const p = amAt(membrane / 2)(1.9, PI); return [p[0], p[1], Z] as V3; })();
  pts['biloxka-arteko-espazioa'] = S.at(S.shellIn(1.06) - 0.01, 1.06, 0.25);
  // On the trunk of a tree of the first row, and on one of its branches.
  const tree = (part: 'b' | 'c', near: number, side: number, h: number, branch = -1): V3 => {
    const T = groveOf(part, branch < 0 ? 0 : 1);
    let i = 0, d = 9;
    T.roots.forEach((r, j) => { const e = Math.abs(r.th - near) + Math.abs(r.ps - side) * 0.6 + (r.extra ? 9 : 0); if (e < d) (d = e), (i = j); });
    const r = T.roots[i], rho = lerp(S.plateOut(r.th), S.shellIn(r.th), h);
    const p = S.at(rho, r.th, r.ps);
    return [p[0], p[1], p[2] + 0.03 * S.r[0]];
  };
  pts['biloxka-enborra'] = tree('c', 1.6, 0, 0.3);
  // One that is in the picture from close by, at its foot (its branches hide it higher up).
  pts['enborra-gertu'] = tree('b', 0.75, PI, 0.16);
  pts['biloxka-tertziarioa'] = tree('b', 0.8, PI, 0.4);
  const tips = !opts.chorion && items.find((item) => item.key === 'w-villi-b2')?.mesh.pos;
  const tip = tips ? groveOf('b', 2).sectionTip : undefined;
  pts['biloxka-askea'] = tips && tip !== undefined
    ? [tips[3 * tip], tips[3 * tip + 1], tips[3 * tip + 2]]
    : tree('b', 0.5, 0, 0.75);
  pts['biloxka-sekundarioa'] = tree('c', 2.2, PI, 0.5);
  pts['korion-hostotsua'] = tree('b', 0.62, 0, 0.5);
  pts.karena = tree('b', 0.3, PI, 0.6);
  pts['karena-mugaren-meheketa'] = pts['biloxka-askea'];
  const onCord = (i: number): V3 => { const p = path[Math.round(i * (path.length - 1))]; return [p[0], p[1], p[2] + R]; };
  pts['finkapen-pedikulua'] = onCord(0.62);
  pts.zilborrestea = onCord(0.6);
  pts['zilbor-hodiak'] = onCord(0.45);
  pts['arteria-espiralak'] = (() => { const p = S.at(S.r[0] > 1.5 ? 1.12 : 1.26, 0.3, PI); return [p[0], p[1], 0.06] as V3; })();
  pts['endometrio-zainak'] = (() => { const p = S.at(S.r[0] > 1.5 ? 1.12 : 1.26, 0.05, 0); return [p[0], p[1], 0.08] as V3; })();
  pts['enbrioi-kanpoko-zirkulazioa'] = S.at(S.plateIn(0.55) - 0.02, 0.55, 0.85);
  pts.enbrioia = place([0.8, 2.2, 0]);
  return { items, pts };
}
