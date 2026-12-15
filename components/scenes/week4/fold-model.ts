import type { V3 } from '@/lib/three-d/math';
import { blob, type Mesh } from '@/lib/three-d/mesh';
import { sectionRelief } from '@/lib/three-d/section-relief';
import { cachedMesh } from '@/lib/three-d/mesh-cache';
import type { Item3, Tissue3 } from '@/lib/three-d/scene';
import { mixHex } from '@/components/scenes/week10/model3d';
import { C } from '@/lib/sim/palette';

/**
 * Topic 4 in 3D: one embryo for the whole topic. Topic 3's trilaminar disc folds into the C-shaped body (notes
 * figures 1, 2 and 9) while its neural plate closes into the tube (figure 3).
 *
 * The folding. A point of the disc keeps its material place (x across, z along, r = 1 at the edge). Every layer is
 * a cap of an ellipsoid that closes: the point sits at the polar angle r · Θ from the back. Θ small is the flat disc,
 * Θ near π the closed body whose edge has shrunk to the umbilical ring. Head, tail and sides have their own Θ, and
 * they all close AT THE SAME TIME, as the notes say. What lay at the cranial edge (buccopharyngeal membrane,
 * pericardial area) is carried under the head by the same rule, and the cloacal membrane, allantois and stalk under
 * the tail. The ectoderm's cap stays wide; the endoderm's becomes the slender gut; the coelom is what is between.
 *
 * The cuts. Each half of the body (x < 0 near the viewer, x > 0 far) is cut away caudal to its own station (`near`,
 * `far`), and every cut shows its true face. Near half gone: the sagittal section of figure 2. Both cut at one
 * station: the transverse section of figure 9. Near half cut at the middle: both sections on one block.
 *
 * Frame, as topic 3's disc: x across, y dorsal, z caudal (cranial at −z). Points are worked out straight and the
 * body's C bend is applied last (`bend`), so a transverse plane stays a plane.
 */

export interface FoldPose {
  /** 0..1: the head fold, the tail fold and the side folds. */
  head: number;
  tail: number;
  lat: number;
  /** 0..1: the neural plate closing (0 flat plate, ~0.4 groove with raised folds, 1 tube closed from end to end). */
  neu: number;
  /** 0..1: the three brain vesicles. */
  ves: number;
  /** Stations (−1 cranial … 1 caudal) the near and far halves are cut at: what is caudal to them is taken away. */
  near: number;
  far: number;
  /** 0..1: how much of the amnion is kept (1 whole, 0.3 a rim: "amnios moztua"). */
  amn: number;
  /** 0..1: somites formed. */
  som: number;
  /** 0..1: neural crest cells leaving the edges. */
  crest: number;
  /** 0..1: stomodeum and proctodeum deepening. */
  pits: number;
  /** 0..1: the body wall turned to glass round the whole neural tube. */
  glass: number;
  /** 0..1: the notochord's signal rising to the ectoderm above it (nothing shows at 0 and 1). */
  ind: number;
}

/** Stations that cut nothing and everything. */
export const WHOLE = 1.3;
export const GONE = -1.3;

export const FP0: FoldPose = { head: 0, tail: 0, lat: 0, neu: 0.12, ves: 0, near: WHOLE, far: WHOLE, amn: 1, som: 0, crest: 0, pits: 0, glass: 0, ind: 0 };

export interface FoldOpts {
  /** The neural plate's own names (plate, groove, folds) instead of one neural tube. */
  plate?: boolean;
  dim?: { ids: readonly string[]; k: number } | null;
}

export const FC = {
  ecto: '#7da5f6',
  neural: '#6288f5',
  fold: '#a2c6ff',
  groove: '#294dbf',
  nface: '#89a8ff',
  par: '#ffb9ae',
  vis: '#f78f88',
  axial: '#f7a79c',
  somite: '#e8636a',
  endo: '#fad777',
  fore: '#f7c254',
  hind: '#f0b04c',
  yolk: '#f8dfa0',
  extra: '#f8c3ab',
  amnion: '#a3bdf6',
  noto: '#b57bfa',
  heart: '#dd4a58',
  stalk: '#f3c4b0',
  crest: '#3fe0cb',
  aorta: C.artery,
} as const;

const PI = Math.PI;
const clamp01 = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ss = (a: number, b: number, x: number) => {
  const u = clamp01((x - a) / (b - a));
  return u * u * (3 - 2 * u);
};
const gauss = (d: number, w: number) => {
  const k = (d / w) * (d / w);
  return k > 14 ? 0 : Math.exp(-k);
};
/** Math.hypot, at a tenth of its cost (this runs for every point of every layer while the body folds). */
const hyp = (a: number, b: number, c = 0) => Math.sqrt(a * a + b * b + c * c);
const darker = (c: string, k = 0.5) => mixHex(c, '#000000', k);
const q = (x: number, n = 500) => Math.round(x * n) / n;

/** Where things lie on the disc (r from the centre to the edge, on the midline). */
export const R_MOUTH = 0.625;
export const R_CLOACA = 0.8;
const R_HEART = 0.81;
/** The neural plate's ends. */
const Z_CR = -0.54;
const Z_CA = 0.6;
/** Fusion starts here, at the future neck, and zips both ways. */
export const Z_NECK = -0.16;

const T_E = 0.035;
const T_P = 0.034;
const T_V = 0.03;
const T_N = 0.036;

type Out = [number, number, number];

/** Everything measured from one pose: the caps, the neural arcs, the bend. */
export function shapeOf(p: FoldPose, tabulate = true) {
  const long = (p.head + p.tail) / 2;
  const f = (long + p.lat) / 2;
  const TX = lerp(0.24, 2.74, p.lat);
  const TH = lerp(0.24, 2.97, p.head);
  const TT = lerp(0.24, 2.97, p.tail);
  const TL = (TH + TT) / 2;
  const TM = (TX + TL) / 2;
  const kap = 0.72 * Math.pow(long, 1.5);
  // The two caps: the body wall and the gut.
  const E = { x: lerp(0.95, 1.16, p.lat) / TX, y: lerp(1, 1.26, f) / TM, z: lerp(1.25, 5.4, Math.pow(long, 1.2)) / TL, top: 0.15, n: lerp(2, 2.5, f) };
  const g = Math.pow(f, 1.35);
  const N = { x: lerp(0.95, 0.3, g) / TX, y: lerp(1, 0.32, g) / TM, z: lerp(1.25, 4.7, Math.pow(long, 1.2)) / TL, top: lerp(-0.07, -0.33, ss(0.1, 0.9, f)), n: lerp(2, 2.9, f) };
  const theta = (c2: number, s: number) => c2 * TX + (1 - c2) * (s < 0 ? TH : TT);
  /** The body's girth along it: the big head, the tapering tail. */
  const girth = (zn: number) => 1 + f * (0.36 * gauss(zn + 0.78, 0.34) - 0.34 * ss(0.35, 1, zn));
  const ratio = (zn: number, n: number) => {
    const a = Math.min(0.9995, Math.abs(zn));
    return Math.pow(1 - Math.pow(a, n), 1 / n) / Math.sqrt(1 - a * a);
  };
  // Tabulated along the body: this is read for every point of every layer.
  const TN = 400;
  const table = (n: number, body: boolean) => {
    const t = new Float64Array(TN + 2);
    for (let i = 0; i <= TN + 1; i++) {
      const zn = (i / TN) * 2 - 1;
      t[i] = ratio(zn, n) * (body ? girth(zn) : 1);
    }
    return t;
  };
  const tE = tabulate && table(E.n, true), tN = tabulate && table(N.n, false);
  const along = (zn: number, body: boolean) => {
    if (!tE || !tN || zn > 0.975 || zn < -0.975) return ratio(zn, body ? E.n : N.n) * (body ? girth(zn) : 1);
    const g = (zn + 1) * 0.5 * TN, i = g | 0, t = body ? tE : tN;
    return t[i] + (t[i + 1] - t[i]) * (g - i);
  };
  const cap = (S: typeof E, x: number, z: number, body: boolean, o: Out, gut?: Out) => {
    const r = hyp(x, z);
    const c = r > 1e-6 ? x / r : 1, s = r > 1e-6 ? z / r : 0;
    const al = r * theta(c * c, s);
    const sa = Math.sin(al), ca = Math.cos(al), zn = sa * s;
    const k = along(zn, body);
    o[0] = S.x * sa * c * k;
    o[1] = S.top - S.y + S.y * ca * k;
    o[2] = S.z * zn;
    // Both layers use the same disc angle. Reuse its direction at every vertex.
    if (gut) {
      const inner = along(zn, false);
      gut[0] = N.x * sa * c * inner;
      gut[1] = N.top - N.y + N.y * ca * inner;
      gut[2] = N.z * zn;
    }
  };
  const e0: Out = [0, 0, 0], n0: Out = [0, 0, 0];
  const pitK = 0.16 + 0.2 * p.pits;
  /** The body wall (outer face) and the gut (lumen face) at a disc point; `E` and `N` meet at the two membranes. */
  const pair = (x: number, z: number, e: Out, n: Out) => {
    cap(E, x, z, true, e0, n0);
    const wm = Math.max(gauss(hyp(x, z + R_MOUTH), 0.085), gauss(hyp(x, z - R_CLOACA), 0.075));
    // The heart's swelling pushes the wall out.
    const hb = 0.2 * f * gauss(hyp(x * 0.8, z + R_HEART), 0.13);
    const dx = n0[0] - e0[0], dy = n0[1] - e0[1], dz = n0[2] - e0[2];
    const L = hyp(dx, dy, dz) || 1;
    const a = pitK * wm * f - hb / L;
    const b = lerp(1, a + (T_E + T_N) / L, wm);
    e[0] = e0[0] + dx * a; e[1] = e0[1] + dy * a; e[2] = e0[2] + dz * a;
    n[0] = e0[0] + dx * b; n[1] = e0[1] + dy * b; n[2] = e0[2] + dz * b;
  };
  /** The C bend of the whole body, from straight coordinates to the picture's. */
  const bend = (o: Out) => {
    if (kap < 1e-4) return;
    const R = 1 / kap, a = o[2] * kap, r = R + o[1];
    o[1] = r * Math.cos(a) - R;
    o[2] = r * Math.sin(a);
  };
  const bent = (x: number, y: number, z: number): V3 => {
    const o: Out = [x, y, z];
    bend(o);
    return o;
  };

  // ———— the neural plate ————
  /** Half-width of the plate on the disc: broad at the head, narrow along the trunk. */
  const plateW = (z: number) => {
    if (z <= Z_CR || z >= Z_CA) return 0;
    const cap0 = Math.sqrt(1 - clamp01((Z_CR + 0.22 - z) / 0.22) ** 2);
    const cap1 = Math.sqrt(1 - clamp01((z - Z_CA + 0.2) / 0.2) ** 2);
    return (0.13 + 0.17 * (1 - ss(-0.42, -0.02, z))) * cap0 * cap1;
  };
  /** Arc of the half plate once it is a tube (π × the lumen's radius), with the three vesicles. */
  const tubeArc = (z: number) => {
    const cap0 = Math.sqrt(1 - clamp01((Z_CR + 0.045 - z) / 0.045) ** 2);
    const cap1 = Math.sqrt(1 - clamp01((z - Z_CA + 0.16) / 0.16) ** 2);
    const brain = 1 - ss(-0.36, -0.1, z);
    const v = p.ves;
    const three = 0.1 * gauss(z + 0.46, 0.07) + 0.066 * gauss(z + 0.315, 0.055) + 0.088 * gauss(z + 0.175, 0.08) - 0.03 * gauss(z + 0.385, 0.026) - 0.034 * gauss(z + 0.25, 0.026);
    const full = PI * (0.05 + brain * 0.055 * (1 - v) + three * v * 0.85);
    return { full, l: full * cap0 * cap1 };
  };
  /** How far closed the plate is at z: groove everywhere first, then fusion from the neck both ways. */
  const closed = (z: number) => {
    const base = 0.56 * ss(0.06, 0.42, p.neu) * (1 - 0.35 * ss(0.15, 0.6, z));
    const d = z < Z_NECK ? (Z_NECK - z) / (Z_NECK - Z_CR) : 1.12 * (z - Z_NECK) / (Z_CA - Z_NECK);
    // At the last two dorsal stops the rostral lips meet while a gap
    // remains at the tail. Only the caudal end then has further to travel.
    const advance = z <= Z_NECK || p.neu <= 0.86 ? p.neu
      : p.neu <= 0.95 ? lerp(0.86, 0.88, (p.neu - 0.86) / 0.09)
      : lerp(0.88, 1, (p.neu - 0.95) / 0.05);
    const front = clamp01((advance - 0.4) / 0.6) * 1.6;
    return lerp(base, 1, ss(0, 0.46, front - d));
  };
  const arcOf = (z: number) => {
    const w = plateW(z);
    if (w <= 0) return null;
    // Width of the disc's units here.
    cap(E, 1e-4, z, true, e0);
    const sx = e0[0] / 1e-4;
    const c = closed(z);
    const om = Math.max(0.02, c * PI);
    const T = tubeArc(z);
    // At closure the *outside* of the neural wall must fit below the skin.
    // The shallow trunk also needs space for the notochord ventrally. Blend
    // back to the full calibre as the body folds, leaving the brain alone.
    const trunk = ss(-0.2, -0.06, z) * (1 - ss(0.48, 0.64, z));
    const shallow = trunk * ss(0.82, 1, c) * (1 - ss(0.36, 0.78, p.lat));
    const l = lerp(w * sx, T.l, ss(0.1, 0.95, c)) * (1 - 0.42 * shallow);
    const rad = l / om;
    const lipX = rad * Math.sin(om);
    const lift = 0.1 * Math.sin(PI * Math.min(1, c * 1.02)) * Math.min(1, w / 0.1) - ss(0.82, 1, c) * (T_E + 0.012) - 0.047 * shallow;
    const lipY = rad * (1 - Math.cos(om));
    const wall = lerp(0.055, 0.05, c) * Math.min(1, l / 0.1) * (1 - 0.48 * shallow);
    // A closed end rounds off about the tube's axis, not along the skin.
    const sink = ((T.full - T.l) / PI) * ss(0.7, 1, c);
    return { w, sx, c, om, rad, lipX, lift, base: lift - lipY - sink, wall, l };
  };
  // The meshers ask for one station many times in a row.
  let lastZ = NaN;
  let lastA: ReturnType<typeof arcOf> = null;
  const arcAt = (z: number) => {
    if (z !== lastZ) {
      lastA = arcOf(z);
      lastZ = z;
    }
    return lastA;
  };
  return { p, f, long, TX, TH, TT, E, N, kap, theta, girth, ratio, cap, pair, bend, bent, plateW, closed, arcAt, tubeArc };
}
type Shape = ReturnType<typeof shapeOf>;

/** Track the same piece of tissue in successive sagittal sections. This only
 * samples the analytic surfaces, without tessellating a second embryo. */
export function foldLandmark(p: FoldPose, head: boolean): V3 {
  // A single landmark needs two evaluations, not the 804 samples of a whole mesh.
  const shape = shapeOf(p, false);
  const e: Out = [0, 0, 0], n: Out = [0, 0, 0];
  // Midpoint of the heart tube (heartAt(0.5)), or the cloacal membrane.
  shape.pair(0, head ? lerp(-0.71, -0.925, 0.5) : R_CLOACA, e, n);
  const share = head ? 0.44 : 0.5;
  return shape.bent(-0.008, lerp(e[1], n[1], share), lerp(e[2], n[2], share));
}

// ———————————————————————————— the mesher: half a sheet, mirrored, cut at each half's station ————————————————————————————

interface Cut { near: number; far: number }
type At = (u: number, v: number, o: Out) => void;

const P = { map: new Int32Array(0), vp: new Float32Array(0), vn: new Float32Array(0), vu: new Float32Array(0), idx: new Uint32Array(0), hit: new Uint32Array(0) };

/**
 * The last uncut half of each sheet, by the sheet's name: while only a cut slides, the body under it is the same and
 * just the clipping is redone (and a sheet the cut does not touch stays the very same mesh).
 */
interface Grid { sig: string; pos: Float32Array; nrm: Float32Array; z: Float32Array; lo: number; hi: number; whole: Map<string, Mesh> }
const GRIDS = new Map<string, Grid>();
/** The sheet being built: its name, and what its points depend on (the pose without its cuts). */
const asked = { key: '', sig: '' };

/** Index patterns and uvs of whole grids: the same arrays for every pose. `step` 2: the coarse copy for pointing. */
const WHOLE_IDX = new Map<string, { idx: Uint32Array; hit: Uint32Array; uv: Float32Array }>();
function wholeGrid(nu: number, nv: number, halves: readonly (1 | -1)[], flip: boolean) {
  const key = `${nu},${nv},${halves.join()},${flip}`;
  let g = WHOLE_IDX.get(key);
  if (g) return g;
  const rows = nv + 1, n = (nu + 1) * rows;
  const tris = (step: number) => {
    const out: number[] = [];
    halves.forEach((side, h) => {
      const turn = (side < 0) !== flip, o = h * n;
      for (let i = 0; i < nu; i += step)
        for (let j = 0; j < nv; j += step) {
          const i1 = Math.min(nu, i + step), j1 = Math.min(nv, j + step);
          const a = o + i * rows + j, b = o + i * rows + j1, c = o + i1 * rows + j, d = o + i1 * rows + j1;
          if (turn) out.push(a, b, c, b, d, c);
          else out.push(a, c, b, b, c, d);
        }
    });
    return new Uint32Array(out);
  };
  const uv = new Float32Array(n * 2 * halves.length);
  for (let k = 0; k < n * halves.length; k++) {
    const m = k % n;
    uv[k * 2] = Math.floor(m / rows) / nu;
    uv[k * 2 + 1] = (m % rows) / nv;
  }
  g = { idx: tris(1), hit: tris(nu > 12 && nv > 5 ? 2 : 1), uv };
  WHOLE_IDX.set(key, g);
  return g;
}
/** The outer face of a thin wall, from its inner one: the same points a little further out, turned round. */
const TURNED = new WeakMap<Uint32Array, Uint32Array>();
function coat(m: Mesh, off: number): Mesh {
  const turn = (idx: Uint32Array) => {
    let t = TURNED.get(idx);
    if (!t) {
      t = new Uint32Array(idx.length);
      for (let i = 0; i < idx.length; i += 3) {
        t[i] = idx[i];
        t[i + 1] = idx[i + 2];
        t[i + 2] = idx[i + 1];
      }
      TURNED.set(idx, t);
    }
    return t;
  };
  const pos = new Float32Array(m.pos.length), nrm = new Float32Array(m.pos.length);
  for (let i = 0; i < pos.length; i++) {
    nrm[i] = -m.nrm[i];
    pos[i] = m.pos[i] + nrm[i] * off;
  }
  const out: Mesh = { pos, nrm, uv: m.uv, idx: turn(m.idx) };
  const hit = HITS.get(m);
  if (hit) HITS.set(out, { ...out, idx: turn(hit.idx) });
  return out;
}

/** Cut lip of an open amnion or yolk sac in a complete median section.
 * Reuse the very same inner and outer edge vertices, including at the
 * transition from the vitelline duct into the sac. */
function cutLip(inner: Mesh, outer: Mesh, steps: number): Mesh {
  const pos = new Float32Array(2 * (steps + 1) * 2 * 3);
  const nrm = new Float32Array(pos.length);
  const uv = new Float32Array(pos.length * 2 / 3);
  const idx = new Uint32Array(steps * 2 * 6);
  let dst = 0, count = 0;
  for (const start of [0, inner.pos.length - 3 * (steps + 1)]) {
    const tri = (a: number, b: number, c: number) => {
      const area = (pos[3*b+1] - pos[3*a+1]) * (pos[3*c+2] - pos[3*a+2])
        - (pos[3*b+2] - pos[3*a+2]) * (pos[3*c+1] - pos[3*a+1]);
      idx[count++] = a;
      idx[count++] = area < 0 ? b : c;
      idx[count++] = area < 0 ? c : b;
    };
    for (let i = 0; i <= steps; i++) {
      const base = start + i * 3;
      for (const edge of [inner, outer]) {
        pos.set(edge.pos.subarray(base, base + 3), dst * 3);
        nrm[dst * 3] = -1;
        uv[dst * 2] = i / steps;
        uv[dst * 2 + 1] = edge === inner ? 0 : 1;
        dst++;
      }
      if (i) {
        tri(dst - 4, dst - 3, dst - 2);
        tri(dst - 2, dst - 3, dst - 1);
      }
    }
  }
  return { pos, nrm, uv, idx };
}

/** The coarse copy of an uncut sheet (same points, a quarter of the triangles): pointing and the names' dots. */
const HITS = new WeakMap<Mesh, Mesh>();

/**
 * A sheet given on its x ≥ 0 half (straight coordinates; `bend` bends it), both halves in one mesh, each without what
 * is caudal to its station. `flip` turns its front. `one`: only the x = given side (a face lying on the midline).
 */
function sheet(S: Shape, nu: number, nv: number, at: At, cut: Cut, o: { flip?: boolean; raw?: boolean; face?: boolean; from?: number } = {}): Mesh {
  const rows = nv + 1, n = (nu + 1) * rows;
  if (P.map.length < n) {
    P.map = new Int32Array(n);
    // Both halves, with room for the points added along the cuts.
    const cap = n * 3 + 4000;
    P.vp = new Float32Array(cap * 3);
    P.vn = new Float32Array(cap * 3);
    P.vu = new Float32Array(cap * 2);
    P.idx = new Uint32Array(n * 14 + 12000);
    P.hit = new Uint32Array(n * 14 + 12000);
  }
  const G0 = gridOf(S, nu, nv, at, o);
  const { pos, nrm, z, lo: zLo, hi: zHi } = G0;
  const state = (c: number) => (zHi <= c ? 1 : zLo >= c ? -1 : 0);
  const fs = state(cut.far), ns = o.face ? (cut.near <= zLo ? -1 : 0) : state(cut.near);
  if (fs && ns) {
    const halves: (1 | -1)[] = [];
    if (fs > 0) halves.push(1);
    if (ns > 0) halves.push(-1);
    const same = G0.whole.get(halves.join());
    if (same) return same;
    const G = wholeGrid(nu, nv, halves, !!o.flip);
    const oP = new Float32Array(n * 3 * halves.length), oN = new Float32Array(n * 3 * halves.length);
    halves.forEach((side, h) => {
      const at0 = h * n * 3;
      oP.set(pos.subarray(0, n * 3), at0);
      oN.set(nrm.subarray(0, n * 3), at0);
      if (side < 0)
        for (let k = at0; k < at0 + n * 3; k += 3) {
          oP[k] = -oP[k];
          oN[k] = -oN[k];
        }
    });
    const m: Mesh = { pos: oP, nrm: oN, uv: G.uv, idx: G.idx };
    if (G.hit.length < G.idx.length) HITS.set(m, { ...m, idx: G.hit });
    G0.whole.set(halves.join(), m);
    return m;
  }
  const { vp, vn, vu, idx, map, hit } = P;
  let nvtx = 0, ni = 0, nh = 0;
  const step = nu > 12 && nv > 5 ? 2 : 1;
  const half = (side: 1 | -1, zCut: number, zFrom: number) => {
    const lo = zFrom, hi = zCut;
    // What is kept goes over first; the cut adds its own points after.
    for (let i = 0, k = 0; i <= nu; i++)
      for (let j = 0; j < rows; j++, k++) {
        if (z[k] > hi || z[k] < lo) {
          map[k] = -1;
          continue;
        }
        const v = nvtx++, o3 = v * 3, k3 = k * 3;
        map[k] = v;
        vp[o3] = pos[k3] * side; vp[o3 + 1] = pos[k3 + 1]; vp[o3 + 2] = pos[k3 + 2];
        vn[o3] = nrm[k3] * side; vn[o3 + 1] = nrm[k3 + 1]; vn[o3 + 2] = nrm[k3 + 2];
        vu[v * 2] = i / nu;
        vu[v * 2 + 1] = j / nv;
      }
    const mid = (a: number, b: number, h: number) => {
      const k = clamp01((h - z[a]) / (z[b] - z[a] || 1));
      const i = nvtx++;
      for (let c = 0; c < 3; c++) {
        const m = c === 0 ? side : 1;
        vp[i * 3 + c] = lerp(pos[a * 3 + c], pos[b * 3 + c], k) * m;
        vn[i * 3 + c] = lerp(nrm[a * 3 + c], nrm[b * 3 + c], k) * m;
      }
      vu[i * 2] = lerp(Math.floor(a / rows), Math.floor(b / rows), k) / nu;
      vu[i * 2 + 1] = lerp(a % rows, b % rows, k) / nv;
      return i;
    };
    const turn = (side < 0) !== !!o.flip;
    const emit = (i: number, j: number, k: number) => {
      idx[ni++] = i;
      idx[ni++] = turn ? k : j;
      idx[ni++] = turn ? j : k;
    };
    const tri = (a: number, b: number, c: number) => {
      if (map[a] >= 0 && map[b] >= 0 && map[c] >= 0) {
        emit(map[a], map[b], map[c]);
        return;
      }
      const top = Math.max(z[a], z[b], z[c]), low = Math.min(z[a], z[b], z[c]);
      if (low >= hi || top <= lo) return;
      // Cut at whichever station the triangle crosses (never both: stations are far apart next to a cell).
      const h = top > hi ? hi : lo;
      const keep = (k: number) => map[k] >= 0;
      const V = [a, b, c];
      const poly: number[] = [];
      for (let e = 0; e < 3; e++) {
        const s0 = V[e], s1 = V[(e + 1) % 3];
        if (keep(s0)) poly.push(map[s0]);
        if (keep(s0) !== keep(s1)) poly.push(mid(s0, s1, h));
      }
      for (let e = 1; e + 1 < poly.length; e++) emit(poly[0], poly[e], poly[e + 1]);
    };
    for (let i = 0; i < nu; i += step)
      for (let j = 0; j < nv; j += step) {
        const i1 = Math.min(nu, i + step), j1 = Math.min(nv, j + step), from = ni;
        for (let p = i; p < i1; p++)
          for (let r = j; r < j1; r++) {
            const a = p * rows + r, b = a + 1, c = a + rows, d = c + 1;
            const A = map[a], B = map[b], C0 = map[c], D = map[d];
            if (A >= 0 && B >= 0 && C0 >= 0 && D >= 0) {
              idx[ni] = A; idx[ni + 1] = turn ? B : C0; idx[ni + 2] = turn ? C0 : B;
              idx[ni + 3] = B; idx[ni + 4] = turn ? D : C0; idx[ni + 5] = turn ? C0 : D;
              ni += 6;
            } else if (z[a] < hi || z[b] < hi || z[c] < hi || z[d] < hi) {
              tri(a, c, b);
              tri(b, c, d);
            }
          }
        if (step === 1 || ni === from) continue;
        // The coarse copy for pointing: one square where the cut is not, the cut pieces as they are.
        const a = i * rows + j, b = i * rows + j1, c = i1 * rows + j, d = i1 * rows + j1;
        if (ni - from === (i1 - i) * (j1 - j) * 6 && map[a] >= 0 && map[b] >= 0 && map[c] >= 0 && map[d] >= 0) {
          const A = map[a], B = map[b], C0 = map[c], D = map[d];
          hit[nh] = A; hit[nh + 1] = turn ? B : C0; hit[nh + 2] = turn ? C0 : B;
          hit[nh + 3] = B; hit[nh + 4] = turn ? D : C0; hit[nh + 5] = turn ? C0 : D;
          nh += 6;
        } else for (let k = from; k < ni; k++) hit[nh++] = idx[k];
      }
  };
  if (o.face) half(1, cut.far, Math.max(cut.near, o.from ?? -9));
  else {
    half(1, cut.far, -9);
    half(-1, cut.near, -9);
  }
  const m: Mesh = { pos: vp.slice(0, nvtx * 3), nrm: vn.slice(0, nvtx * 3), uv: vu.slice(0, nvtx * 2), idx: idx.slice(0, ni) };
  if (nh) HITS.set(m, { ...m, idx: hit.slice(0, nh) });
  return m;
}

/** A sheet's uncut half: its points bent, their normals, and their straight stations. */
function gridOf(S: Shape, nu: number, nv: number, at: At, o: { flip?: boolean; raw?: boolean; face?: boolean }): Grid {
  const rows = nv + 1, n = (nu + 1) * rows;
  const sig = `${asked.sig}|${nu},${nv}`;
  const old = GRIDS.get(asked.key);
  if (old?.sig === sig) return old;
  const fits = old && old.z.length === n;
  const pos = fits ? old.pos : new Float32Array(n * 3), nrm = fits ? old.nrm : new Float32Array(n * 3), z = fits ? old.z : new Float32Array(n);
  let lo = Infinity, hi = -Infinity;
  const t: Out = [0, 0, 0];
  for (let i = 0; i <= nu; i++)
    for (let j = 0; j <= nv; j++) {
      const k = i * rows + j;
      at(i / nu, j / nv, t);
      z[k] = t[2];
      if (t[2] < lo) lo = t[2];
      if (t[2] > hi) hi = t[2];
      if (!o.raw) S.bend(t);
      pos[k * 3] = t[0];
      pos[k * 3 + 1] = t[1];
      pos[k * 3 + 2] = t[2];
    }
  const s = o.flip ? -1 : 1;
  for (let i = 0; i <= nu; i++)
    for (let j = 0; j <= nv; j++) {
      const a = ((i ? i - 1 : 0) * rows + j) * 3, b = ((i < nu ? i + 1 : nu) * rows + j) * 3;
      const c = (i * rows + (j ? j - 1 : 0)) * 3, d = (i * rows + (j < nv ? j + 1 : nv)) * 3;
      const ux = pos[b] - pos[a], uy = pos[b + 1] - pos[a + 1], uz = pos[b + 2] - pos[a + 2];
      const vx = pos[d] - pos[c], vy = pos[d + 1] - pos[c + 1], vz = pos[d + 2] - pos[c + 2];
      let x = uy * vz - uz * vy, y = uz * vx - ux * vz, w = ux * vy - uy * vx;
      const k = (i * rows + j) * 3;
      // On the midline the two halves share one normal.
      if (!o.face && Math.abs(pos[k]) < 1e-4) x = 0;
      // At a pole the row is one point: take the turn of the row beside it.
      if (x * x + y * y + w * w < 1e-18) {
        const jj = j > nv / 2 ? j - 1 : j + 1;
        const a1 = (Math.max(0, i - 1) * rows + jj) * 3, b1 = (Math.min(nu, i + 1) * rows + jj) * 3;
        const px = pos[b1] - pos[a1], py = pos[b1 + 1] - pos[a1 + 1], pz = pos[b1 + 2] - pos[a1 + 2];
        x = py * vz - pz * vy;
        y = pz * vx - px * vz;
        w = px * vy - py * vx;
      }
      const l = (Math.sqrt(x * x + y * y + w * w) || 1) * s;
      nrm[k] = x / l;
      nrm[k + 1] = y / l;
      nrm[k + 2] = w / l;
    }
  const g: Grid = { sig, pos, nrm, z, lo, hi, whole: new Map() };
  GRIDS.set(asked.key, g);
  return g;
}

// ———————————————————————————— the model ————————————————————————————

// Densities belong to the tissue, not the camera. The two halves always
// have the same number of columns even while a section or a fold moves.
const sagittalRows: Record<string, number> = {
  's-ecto': 90, 's-endo-f': 21, 's-endo-y': 16, 's-endo-m': 25, 's-endo-h': 30,
  's-floor': 55, 's-roof': 55, 's-par': 13, 's-vis': 13,
  'heart-f1': 11, 'heart-f-1': 11, 'alla-f1': 16, 'alla-f-1': 16,
};
const transverseRows: Record<string, number> = { ecto: 32, endo: 24, neu: 12, som: 15, vis: 16, par: 16 };

export function foldModel(raw: FoldPose, opts: FoldOpts = {}) {
  const pose = Object.fromEntries(Object.entries(raw).map(([k, v]) => [k, q(v as number)])) as unknown as FoldPose;
  const S = shapeOf(pose);
  const { f, E, N } = S;
  const items: Item3[] = [];
  const pts: Record<string, V3> = {};
  const base = [pose.head, pose.tail, pose.lat, pose.neu, pose.ves, pose.som, pose.pits];
  /** The body's half-length (straight), and the cuts' stations in it. */
  const half = E.z * Math.sin(Math.min(PI / 2, (S.TH + S.TT) / 2));
  const zs = (k: number) => (k >= WHOLE - 0.01 ? 99 : k <= GONE + 0.01 ? -99 : k * half);
  const cut: Cut = { near: zs(pose.near), far: zs(pose.far) };
  const tube: Cut = pose.glass > 0.02 ? { near: 99, far: 99 } : cut;
  const deps = [...base, cut.near, cut.far];
  const sig = [...base, pose.amn, +!!opts.plate].join();
  const mesh = (key: string, d: readonly number[], b: () => Mesh) =>
    cachedMesh(`w4f-${key}`, d, () => {
      asked.key = key;
      asked.sig = sig;
      return b();
    });
  const glass = 1 - pose.glass;
  /** The skin left round the neural tube. */
  const veil = 1 - 0.74 * pose.glass;
  const add = (key: string, id: string | undefined, m: Mesh, color: string, tissue: Tissue3, x: Partial<Item3> = {}) => {
    if (!m.idx.length || (x.opacity ?? 1) <= 0.01) return;
    const transverse = key.startsWith('tn-') || key.startsWith('tf-');
    // A sliding cut can have cropped, incomplete edge rows. Keep their
    // original surface until the whole median section is exposed.
    const cells = transverse ? transverseRows[key.slice(3)] : cut.near < -90 && cut.far > 90 ? sagittalRows[key] : 0;
    const surface = cells ? sectionRelief(m, cells, !transverse) : m;
    items.push({ key, id, mesh: surface, hit: surface !== m ? m : HITS.get(m), color,
      deep: darker(color, /^(s-|t[fn]-)/.test(key) ? 0.2 : 0.45), tissue, ...x });
  };
  const e: Out = [0, 0, 0], n: Out = [0, 0, 0];
  const sagittal = cut.near < cut.far;
  const wallId = opts.plate ? 'azaleko-ektodermoa' : 'ektodermoa';
  const shut = pose.neu > 0.62;
  const tubeId = opts.plate && !shut ? 'plaka-neurala' : 'hodi-neurala';

  /** A point `h` under the midline of the body wall at disc station z (negative h: above it). */
  const under = (z: number, h: number, o: Out) => {
    if (z !== ax.z) {
      S.pair(0, z, ax.e, ax.n);
      ax.L = hyp(ax.n[1] - ax.e[1], ax.n[2] - ax.e[2]) || 1;
      ax.z = z;
    }
    o[0] = 0;
    o[1] = ax.e[1] + ((ax.n[1] - ax.e[1]) / ax.L) * h;
    o[2] = ax.e[2] + ((ax.n[2] - ax.e[2]) / ax.L) * h;
    return ax.L;
  };
  // Asked several times in a row for one station.
  const ax = { z: NaN, L: 1, e: [0, 0, 0] as Out, n: [0, 0, 0] as Out };
  const tmp: Out = [0, 0, 0];

  // ———— the body wall's ectoderm, with the folds' lips at its inner edge ————
  /** Rows of the wall: most of them along the somites, whose swellings need them. */
  const rowZ = (u: number) => (u < 0.22 ? lerp(-1, -0.42, Math.sin((u / 0.22) * (PI / 2))) : u < 0.86 ? lerp(-0.42, 0.52, (u - 0.22) / 0.64) : lerp(0.52, 1, 1 - Math.cos(((u - 0.86) / 0.14) * (PI / 2))));
  /** With the dorsal names: the heart's swelling on both sides of the head, as figure 3 shows it from day 22. */
  const swell = opts.plate ? ss(0.5, 0.84, pose.neu) : 0;
  const HEART = { x: 0.43, z: -0.44, r: 0.2 }, OTIC = { x: 0.205, z: -0.22, r: 0.058 };
  const swellAt = (x: number, z: number) => (swell > 0 ? 0.15 * swell * gauss(hyp(x - HEART.x, (z - HEART.z) * 0.85), HEART.r * 0.62) : 0);
  const wallX = (z: number, v: number, a: ReturnType<Shape['arcAt']>) => {
    const xe = Math.sqrt(Math.max(0, 1 - z * z));
    const w = a ? Math.min(a.w, xe) : 0;
    const x0 = lerp(w, xe, v ** 1.35);
    if (!a) return x0;
    const pull = 1 - ss(0, 1, (x0 - a.w) / Math.max(0.02, Math.min(xe - a.w, 2.6 * a.w)));
    return x0 - (a.w - a.lipX / a.sx) * pull;
  };
  const somiteRelief = (z: number, d: number, c: number) => {
    const sm = somiteAt(z);
    if (!sm) return 0;
    const dx = d - lerp(0.2, 0.15, c);
    return sm * gauss(dx * dx, 0.007);
  };
  const wallAt = (off: number): At => (u, v, o) => {
    const z = rowZ(u);
    const a = S.arcAt(z);
    const x = wallX(z, v, a);
    let up = 0;
    if (a) {
      up = a.lift > 0 ? a.lift * gauss((x - a.lipX / a.sx) * a.sx, 0.13) : 0;
      up += 0.06 * somiteRelief(z, x * a.sx - a.lipX, a.c);
    }
    up += swellAt(x, z);
    S.pair(x, z, e, n);
    const dx = n[0] - e[0], dy = n[1] - e[1], dz = n[2] - e[2];
    const L = hyp(dx, dy, dz) || 1, h = (off - up) / L;
    o[0] = Math.max(0, e[0] + dx * h);
    o[1] = e[1] + dy * h;
    o[2] = e[2] + dz * h;
  };
  const N_SOM = 10;
  const Z_S0 = -0.13, Z_S1 = 0.47;
  const somiteAt = (z: number) => {
    const g = ((z - Z_S0) / (Z_S1 - Z_S0)) * N_SOM;
    if (g < 0 || g > N_SOM * pose.som) return 0;
    const i = Math.floor(g);
    return ss(0.03, 0.75, Math.sin(PI * (g - i))) * clamp01(N_SOM * pose.som - i);
  };
  const wall = mesh('wall', [...deps, +!!opts.plate], () => {
    const m = sheet(S, opts.plate ? 148 : 124, 18, wallAt(0), cut);
    if (!opts.plate || m.tint) return m;
    // Keep the light on the actual free edge. As each pair of lips meets,
    // the highlight dies away locally, leaving no stripe across fused skin.
    const tint = new Float32Array(m.pos.length).fill(1);
    for (let i = 0, j = 0; i < m.pos.length; i += 3, j += 2) {
      if (Math.abs(m.pos[i]) > 0.65) continue;
      const z = rowZ(m.uv[j]);
      const a = S.arcAt(z);
      if (!a) continue;
      const d = wallX(z, m.uv[j + 1], a) * a.sx - a.lipX;
      if (d > 0.34) continue;
      const lip = ss(0.16, 0.4, a.c) * ss(0, 0.025, a.lipX) * gauss(d, 0.034);
      const relief = somiteRelief(z, d, a.c);
      tint[i] += 1.65 * lip + 0.72 * relief;
      tint[i + 1] += 1.18 * lip + 0.58 * relief;
      tint[i + 2] += 0.34 * lip + 0.27 * relief;
    }
    m.tint = tint;
    return m;
  });
  add('wall', wallId, wall, mixHex(FC.ecto, '#f3ddd2', ss(0.5, 1, pose.glass)), 'epithelium', { outline: false, calm: true, opacity: veil, groups: ['tolestura-kraneokaudala', 'tolestura-laterala'] });

  if (swell > 0.02) {
    /** A round piece of the skin, `dome` higher in its middle than at its edge. */
    const spot = (c: typeof HEART, dome: number, long: number): At => (u, v, o) => {
      const a = u * 2 * PI, k = Math.max(1e-3, v), x = c.x + c.r * k * Math.cos(a), z = c.z + c.r * long * k * Math.sin(a);
      S.pair(x, z, e, n);
      const L = hyp(n[0] - e[0], n[1] - e[1], n[2] - e[2]) || 1, h = -(swellAt(x, z) + 0.006 + dome * (1 - k * k) ** 1.5 - 0.012 * ss(0.8, 1, k)) / L;
      o[0] = e[0] + (n[0] - e[0]) * h;
      o[1] = e[1] + (n[1] - e[1]) * h;
      o[2] = e[2] + (n[2] - e[2]) * h;
    };
    const on = (c: typeof HEART, id: string) => {
      S.pair(c.x, c.z, e, n);
      const L = hyp(n[0] - e[0], n[1] - e[1], n[2] - e[2]) || 1, h = -(swellAt(c.x, c.z) + (c === OTIC ? 0.024 * swell : 0) + 0.009) / L;
      pts[id] = S.bent(-(e[0] + (n[0] - e[0]) * h), e[1] + (n[1] - e[1]) * h, e[2] + (n[2] - e[2]) * h);
    };
    // Both are the skin itself: lit and dimmed with it.
    const skin = [wallId, 'tolestura-kraneokaudala', 'tolestura-laterala'];
    if (Math.min(cut.near, cut.far) > OTIC.z * half + 0.2) {
      add('bulge', 'bihotz-goragunea', mesh('bulge', [...deps, 1], () => sheet(S, 36, 10, spot(HEART, 0, 1.15), cut)), mixHex(FC.ecto, FC.heart, 0.09 * swell), 'epithelium', { outline: false, calm: true, opacity: veil, groups: skin });
      add('otic', 'entzumen-plakoda', mesh('otic', [...deps, 1], () => sheet(S, 28, 8, spot(OTIC, 0.024 * swell, 0.8), cut)), mixHex(FC.ecto, '#e3ecff', 0.45 * swell), 'epithelium', { outline: false, calm: true, groups: skin });
      on(HEART, 'bihotz-goragunea');
      on(OTIC, 'entzumen-plakoda');
    }
  }

  // ———— the neural plate or tube: the face towards the amnion (then the lumen), and its outer face ————
  /** Rows of the neural plate: close together at its two rounded ends. */
  const plateZ = (u: number) => lerp(Z_CR + 1e-5, Z_CA - 1e-5, u < 0.12 ? 0.07 * (1 - Math.cos((u / 0.12) * (PI / 2))) : u > 0.9 ? 1 - 0.08 * (1 - Math.cos(((1 - u) / 0.1) * (PI / 2))) : lerp(0.07, 0.92, (u - 0.12) / 0.78));
  const mid = { z: NaN, L: 1, y: 1, w: 0, p: [0, 0, 0] as Out };
  const neuralAt = (a0: number, a1: number, outer: boolean): At => (u, v, o) => {
    const z = plateZ(u);
    const A = S.arcAt(z);
    const t = lerp(a0, a1, v);
    if (!A) {
      under(z, 0, o);
      return;
    }
    const an = A.om * t, r = A.rad + (outer ? A.wall : 0);
    const X = r * Math.sin(an), Y = A.base + A.rad - r * Math.cos(an);
    // Near the axis a flat plate still follows the wall's curve, and the lips always sit on the wall's.
    const k = Math.max(1 - ss(0.1, 0.7, A.c), t * t * t * t);
    if (z !== mid.z) {
      mid.L = under(z, 0, mid.p);
      mid.y = (ax.e[1] - ax.n[1]) / mid.L;
      mid.w = (ax.e[2] - ax.n[2]) / mid.L;
      mid.z = z;
    }
    if (k < 0.002) {
      o[0] = Math.max(0, X);
      o[1] = mid.p[1] + mid.y * Y;
      o[2] = mid.p[2] + mid.w * Y;
      return;
    }
    S.pair(Math.max(0, X) / A.sx, z, e, n);
    const dx = e[0] - n[0], dy = e[1] - n[1], dz = e[2] - n[2], l = hyp(dx, dy, dz) || 1;
    o[0] = Math.max(0, lerp(X, e[0] + (dx / l) * Y, k));
    o[1] = lerp(mid.p[1] + mid.y * Y, e[1] + (dy / l) * Y, k);
    o[2] = lerp(mid.p[2] + mid.w * Y, e[2] + (dz / l) * Y, k);
  };
  /** Rows where the neuropores' pieces begin. */
  const U_P0 = 0.26, U_P1 = 0.8;
  const bands: [string, string, number, number, string][] = opts.plate
    ? [['groove', shut ? tubeId : 'ildo-neurala', 0, 0.3, FC.groove], ['mid', tubeId, 0.3, 0.68, FC.neural], ['fold', shut ? tubeId : 'tolesdura-neuralak', 0.68, 1, FC.fold]]
    : [['mid', tubeId, 0, 1, FC.neural]];
  for (const [k, id, a0, a1, color] of bands)
    add(`neu-${k}`, id, mesh(`neu-${k}`, [...deps, tube.near, +!!opts.plate], () => {
      const at = neuralAt(a0, a1, false);
      return sheet(S, opts.plate ? 80 : 96, opts.plate ? 6 : 12, opts.plate ? (u, v, o) => at(lerp(U_P0, U_P1, u), v, o) : at, tube);
    }), color, 'neural', { outline: false, calm: true, groups: ['plaka-neurala', 'hodi-neurala'] });
  // The plate's two ends close last: the neuropores.
  if (opts.plate)
    ([['neuroporo-kraneala', 0, U_P0], ['neuroporo-kaudala', U_P1, 1]] as const).forEach(([id, u0, u1], i) => {
      bands.forEach(([k, own, a0, a1, color]) =>
        add(`pore${i}-${k}`, shut ? id : own, mesh(`pore${i}-${k}`, [...deps, tube.near], () => {
          const at = neuralAt(a0, a1, false);
          return sheet(S, 34, 6, (u, v, o) => at(lerp(u0, u1, u), v, o), tube);
        }), color, 'neural', { outline: false, calm: true, groups: ['plaka-neurala', 'hodi-neurala'] }));
    });

  // The tube's outer face, in the brain's named parts.
  if (pose.glass > 0.02) {
    const PARTS: [string, number, number, string][] = [
      ['prosentzefaloa', 0, 0.2, '#4f8df0'],
      ['mesentzefaloa', 0.2, 0.36, '#58b4e8'],
      ['erronbentzefaloa', 0.36, 0.52, '#8a7cf0'],
      ['ornomuina', 0.52, 1, FC.neural],
    ];
    const zTo = (z: number) => {
      // The row parameter whose station is z (neuralAt's spacing).
      let lo = 0, hi = 1;
      for (let i = 0; i < 24; i++) {
        const m = (lo + hi) / 2;
        if (plateZ(m) < z) lo = m;
        else hi = m;
      }
      return lo;
    };
    const B = [0, zTo(-0.385), zTo(-0.25), zTo(-0.08), 1];
    PARTS.forEach(([id, , , color], i) => {
      const at = neuralAt(0, 1, true);
      const surface = mesh(`tube-${i}`, [...deps, tube.near, +!!opts.plate], () => {
        const m = sheet(S, i === 3 ? 48 : 22, 16, (u, v, o) => at(lerp(B[i], B[i + 1], u), v, o), tube, { flip: true });
        if (!opts.plate || m.tint || (S.closed(plateZ(B[i])) === 1 && S.closed(plateZ(B[i + 1])) === 1)) return m;
        // The dorsal view sees the outer wall through translucent ectoderm.
        // Bring out its turning edge while the lumen stays in shadow.
        const tint = new Float32Array(m.pos.length).fill(1);
        for (let k = 0, j = 0; k < m.pos.length; k += 3, j += 2) {
          if (m.uv[j + 1] < 0.72) continue;
          const a = S.arcAt(plateZ(lerp(B[i], B[i + 1], m.uv[j])));
          if (!a) continue;
          const lip = ss(0, 0.025, a.lipX) * ss(0.72, 1, m.uv[j + 1]);
          tint[k] += 1.75 * lip;
          tint[k + 1] += 1.22 * lip;
          tint[k + 2] += 0.26 * lip;
        }
        m.tint = tint;
        return m;
      });
      add(`tube-${i}`, pose.ves > 0.4 ? id : tubeId, surface, opts.plate ? '#83baff' : mixHex(FC.neural, color, pose.ves), 'neural', { calm: true, groups: ['hodi-neurala'], outline: i === 3 });
    });
    ([['prosentzefaloa', -0.46], ['mesentzefaloa', -0.32], ['erronbentzefaloa', -0.18], ['ornomuina', 0.2]] as const).forEach(([id, z]) => {
      const A = S.arcAt(z);
      if (!A) return;
      const r = A.rad + A.wall;
      under(z, -(A.base + A.rad), tmp);
      pts[id] = S.bent(-r, tmp[1], tmp[2]);
    });
  }

  // ———— the gut's lining and the coelom's two layers ————
  const gutU = (u: number) => -Math.cos(PI * u);
  const Z_F = -0.3, Z_H = 0.34;
  const gutAt = (z0: number, z1: number, off: number): At => (u, v, o) => {
    const z = gutU(lerp(Math.acos(-z0) / PI, Math.acos(-z1) / PI, u));
    const x = Math.sqrt(Math.max(0, 1 - z * z)) * v;
    S.pair(x, z, e, n);
    const L = hyp(e[0] - n[0], e[1] - n[1], e[2] - n[2]) || 1, h = off / L;
    o[0] = n[0] + (e[0] - n[0]) * h;
    o[1] = n[1] + (e[1] - n[1]) * h;
    o[2] = n[2] + (e[2] - n[2]) * h;
  };
  const gutNamed = f > 0.3;
  const GUT: [string, number, number, string][] = [
    ['aurreko-hestea', -1, Z_F, FC.fore],
    ['erdiko-hestea', Z_F, Z_H, FC.endo],
    ['atzeko-hestea', Z_H, 1, FC.hind],
  ];
  for (const [id, z0, z1, color] of GUT)
    add(`gut-${id}`, gutNamed ? id : 'endodermoa', mesh(`gut-${id}`, deps, () => sheet(S, 30, 12, gutAt(z0, z1, 0), cut, { flip: true })), mixHex(FC.endo, color, ss(0.2, 0.6, f)), 'epithelium', { outline: false, calm: true, groups: ['endodermoa'], opacity: glass });

  /** The coelom's inner border on the disc: far from the axis along the trunk, round the cranial rim (the pericardial horseshoe). */
  const coelom = (u: number) => {
    const ph = lerp(-PI / 2, PI * 0.36, u);
    const c = Math.cos(ph), s = Math.sin(ph);
    const cranial = ss(0.35, 1, -s);
    const r0 = lerp(0.4, 0.7, cranial) + 0.5 * ss(0.45, 0.9, s);
    const r1 = 1 - 0.06 * ss(0.8, 1, -s);
    return { c, s, r0: Math.min(r0, r1 - 0.01), r1 };
  };
  const liningAt = (gut: boolean): At => (u, v, o) => {
    const k = coelom(u);
    const r = lerp(k.r0, k.r1, v);
    S.pair(r * k.c, r * k.s, e, n);
    const L = hyp(e[0] - n[0], e[1] - n[1], e[2] - n[2]) || 1;
    const h = gut ? 1 - (T_N + T_V) / L : (T_E + T_P) / L;
    o[0] = Math.max(0, e[0] + (n[0] - e[0]) * h);
    o[1] = e[1] + (n[1] - e[1]) * h;
    o[2] = e[2] + (n[2] - e[2]) * h;
  };
  // With no transverse cut only the pericardial end of the cavity is open to view.
  const open = [cut.near, cut.far].some((c) => c > -90 && c < 90);
  const seen = open ? 1 : 0.36, nL = open ? 44 : 18;
  const part = (at: At): At => (u, v, o) => at(u * seen, v, o);
  add('par', 'paretako-orria', mesh('par', deps, () => sheet(S, nL, 12, part(liningAt(false)), cut, { flip: true })), FC.par, 'membrane', { outline: false, calm: true, opacity: glass, groups: ['enbrioi-barruko-zeloma', 'tolestura-laterala'] });
  add('vis', 'errai-orria', mesh('vis', deps, () => sheet(S, nL, 12, part(liningAt(true)), cut)), FC.vis, 'membrane', { outline: false, calm: true, opacity: glass, groups: ['enbrioi-barruko-zeloma'] });

  // The cavity's two ends: the tissue by the axis (and the dorsal mesentery), and the septum at the cranial rim.
  const endAt = (outer: boolean): At => (u, v, o) => {
    const k = coelom(outer ? u * 0.3 : u);
    const r = outer ? k.r1 : k.r0;
    S.pair(r * k.c, r * k.s, e, n);
    const L = hyp(e[0] - n[0], e[1] - n[1], e[2] - n[2]) || 1, h = lerp(T_E / L, 1 - T_N / L, v);
    o[0] = Math.max(0, e[0] + (n[0] - e[0]) * h);
    o[1] = e[1] + (n[1] - e[1]) * h;
    o[2] = e[2] + (n[2] - e[2]) * h;
  };
  add('mes', 'mesodermo-intraenbrionarioa', mesh('mes', deps, () => sheet(S, nL, 4, part(endAt(false)), cut)), FC.axial, 'mesenchyme', { outline: false, calm: true, opacity: glass, groups: ['mesenterio-dortsala'] });
  add('sept', 'mesodermo-intraenbrionarioa', mesh('sept', deps, () => sheet(S, 20, 3, endAt(true), cut, { flip: true })), FC.axial, 'mesenchyme', { outline: false, calm: true, opacity: glass });

  // ———— amnion, yolk sac ————
  let rPh = NaN, rBody = false;
  const rOut: Out = [0, 0, 0];
  const ring = (ph: number, body: boolean, o: Out) => {
    if (ph === rPh && body === rBody) {
      o[0] = rOut[0]; o[1] = rOut[1]; o[2] = rOut[2];
      return;
    }
    S.pair(Math.cos(ph), Math.sin(ph), e, n);
    const s = body ? e : n;
    o[0] = s[0]; o[1] = s[1]; o[2] = s[2];
    S.bend(o);
    rPh = ph;
    rBody = body;
    rOut[0] = o[0]; rOut[1] = o[1]; rOut[2] = o[2];
  };
  const flatY = E.top - E.y + E.y * Math.cos(S.TX);
  const AM = { t: lerp(PI / 2, 2.86, ss(0, 0.9, f)), x: lerp(0.95, 0.92, f), y: lerp(0.62, 1.02, f), z: lerp(1.25, 1.72, f), cy: lerp(flatY, -0.5, ss(0, 0.85, f)) };
  // The body lengthens before it bends: the amnion is always roomy enough for all of it (the head never comes through).
  {
    const body: V3[] = [];
    for (let i = 0; i < 24; i++)
      for (const r of [0.3, 0.5, 0.7, 0.85, 0.93]) {
        const ph = -PI / 2 + (PI * i) / 23;
        S.pair(r * Math.cos(ph), r * Math.sin(ph), e, n);
        body.push(S.bent(e[0], e[1], e[2]));
      }
    const room = 1 - 0.1 * ss(0, 0.35, f);
    AM.z = Math.max(AM.z, Math.max(...body.map((b) => Math.abs(b[2]))) / room);
    const full = Math.sqrt(Math.max(...body.map((b) => (b[0] / AM.x) ** 2 + ((b[1] - AM.cy) / AM.y) ** 2 + (b[2] / AM.z) ** 2))) / room;
    const k = Math.max(1, lerp(1, full, ss(0, 0.2, f)));
    AM.x *= k;
    AM.y *= k;
    AM.z *= k;
  }
  const YK = { t: lerp(PI / 2, 3.0, ss(0.05, 0.9, f)), x: lerp(0.95, 0.5, f), y: lerp(0.95, 0.52, f), z: lerp(1.25, 0.56, f), cy: lerp(N.top - 0.1, -1.98, ss(0.1, 1, f)), cz: -0.2 * f };
  const bag = (A: { t: number; x: number; y: number; z: number; cy: number; cz?: number }, body: boolean, off: number, v1: number, v0 = 0): At => (u, v, o) => {
    const ph = lerp(-PI / 2, PI / 2, u);
    const w = lerp(v0, v1, v);
    // A straight neck first (the cord's cover, the vitelline duct), then the bag.
    const nk = (body ? 0.12 : 0.26) * f;
    const al = A.t * (1 - clamp01((w - nk) / (1 - nk)) ** (1 + 0.35 * f)), sg = body ? 1 : -1;
    const px = (A.x + off) * Math.sin(al) * Math.cos(ph), py = A.cy + sg * (A.y + off) * Math.cos(al), pz = (A.cz ?? 0) + (A.z + off) * Math.sin(al) * Math.sin(ph);
    const fall = 1 - ss(0, body ? 0.3 : 0.42, w);
    const bx = A.x * Math.sin(A.t) * Math.cos(ph), by = A.cy + sg * A.y * Math.cos(A.t), bz = (A.cz ?? 0) + A.z * Math.sin(A.t) * Math.sin(ph);
    ring(ph, body, tmp);
    o[0] = Math.max(0, px + (tmp[0] - bx) * fall);
    o[1] = py + (tmp[1] - by) * fall;
    o[2] = pz + (tmp[2] - bz) * fall;
  };
  const coatWithLip = (key: string, id: string, surface: Mesh, depth: number, steps: number, group: string, values = deps) => {
    const outer = mesh(key + '-out', values, () => coat(surface, depth));
    const groups = [group];
    add(key + '-out', id, outer, FC.extra, 'membrane', { calm: true, thin: 0.58, opacity: glass, groups, outline: false });
    if (cut.near < -90 && cut.far > 90) {
      add(key + '-lip', id, mesh(key + '-lip', values, () => cutLip(surface, outer, steps)),
        key === 'amn' ? '#e5c4ba' : '#f7cb97', 'membrane', { calm: true, groups, outline: false, opacity: glass });
    }
  };
  const am = clamp01(pose.amn);
  const amDeps = [...deps, pose.amn];
  if (am > 0.02) {
    const amnIn = mesh('amn-in', amDeps, () => sheet(S, 36, 34, bag(AM, true, 0, am), cut, { raw: true }));
    add('amn-in', 'amnios-barrunbea', amnIn, '#a8c9fc', 'membrane', { outline: false, thin: 0.74, calm: true, opacity: glass });
    coatWithLip('amn', 'enbrioi-kanpoko-mesodermoa', amnIn, 0.022, 34, 'amnios-barrunbea', amDeps);
    if (am < 0.98) {
      const a = bag(AM, true, 0, am, am), b = bag(AM, true, 0.022, am, am);
      add('amn-rim', 'amnios-barrunbea', mesh('amn-rim', amDeps, () => sheet(S, 36, 1, (u, v, o) => (v < 0.5 ? a : b)(u, 0, o), cut, { raw: true })), '#f1eee8', 'membrane', { outline: false, calm: true });
    }
  }
  const neck = 0.3;
  const ductOn = f > 0.5;
  const ductIn = mesh('duct-in', deps, () => sheet(S, 36, 8, bag(YK, false, 0, neck), cut, { raw: true, flip: true }));
  const yolkIn = mesh('yolk-in', deps, () => sheet(S, 36, 16, bag(YK, false, 0, 1, neck), cut, { raw: true, flip: true }));
  add('duct-in', ductOn ? 'hodi-onfalomesenterikoa' : 'bitelo-zaku-sekundarioa', ductIn, mixHex(FC.yolk, FC.fore, ss(0.5, 0.8, f)), 'epithelium', { outline: false, calm: true, opacity: glass });
  add('yolk-in', 'bitelo-zaku-sekundarioa', yolkIn, '#f4d28d', 'epithelium', { outline: false, thin: 0.34, calm: true, opacity: glass });
  coatWithLip('duct', ductOn ? 'hodi-onfalomesenterikoa' : 'enbrioi-kanpoko-mesodermoa', ductIn, 0.024, 8,
    ductOn ? 'hodi-onfalomesenterikoa' : 'bitelo-zaku-sekundarioa');
  coatWithLip('yolk', 'enbrioi-kanpoko-mesodermoa', yolkIn, 0.024, 16, 'bitelo-zaku-sekundarioa');

  // ———— the sagittal faces ————
  const floorH = (z: number) => {
    const A = S.arcAt(z);
    return A ? { h: -A.base, w: A.wall, c: A.c, A } : null;
  };
  if (sagittal) {
    const band = (key: string, id: string | undefined, z0: number, z1: number, h: (z: number, L: number) => [number, number], color: string, tissue: Tissue3, nu = 90, x: Partial<Item3> = {}, lift = 0.0015) =>
      add(key, id, mesh(key, deps, () => sheet(S, nu, 1, (u, v, o) => {
        const z = lerp(z0, z1, u);
        const L = under(z, 0, o);
        const [a, b] = h(z, L);
        under(z, Math.min(L, v < 0.5 ? a : Math.max(a, b)), o);
        o[0] = -lift;
      }, cut, { face: true, flip: true })), color, tissue, { outline: false, calm: true, opacity: glass, ...x });
    const roofed = (z: number) => {
      const k = floorH(z);
      return k ? ss(0.965, 0.995, k.c) : 1;
    };
    // Everything solid between wall and gut, then what lies in it.
    band('s-axial', 'mesodermo-intraenbrionarioa', -0.7, 1, (z, L) => {
      const k = floorH(z);
      return [k ? k.h + k.w * 0.5 : T_E * 0.6, L - T_N * 0.6];
    }, FC.axial, 'mesenchyme', 120, {}, 0);
    band('s-septum', 'mesodermo-intraenbrionarioa', -1, -0.935, (_, L) => [T_E * 0.6, L - T_N * 0.6], FC.axial, 'mesenchyme', 10, {}, 0);
    band('s-ecto', wallId, -1, 1, (z) => [0, T_E * roofed(z)], FC.ecto, 'epithelium', 160);
    band('s-endo-f', gutNamed ? 'aurreko-hestea' : 'endodermoa', -R_MOUTH, Z_F, (_, L) => [L - T_N, L], FC.fore, 'epithelium', 60, { groups: ['endodermoa'] });
    band('s-endo-y', gutNamed ? 'aurreko-hestea' : 'endodermoa', -1, -R_MOUTH, (_, L) => [L - T_N, L], FC.fore, 'epithelium', 40, { groups: ['endodermoa'] });
    band('s-endo-m', gutNamed ? 'erdiko-hestea' : 'endodermoa', Z_F, Z_H, (_, L) => [L - T_N, L], FC.endo, 'epithelium', 50, { groups: ['endodermoa'] });
    band('s-endo-h', gutNamed ? 'atzeko-hestea' : 'endodermoa', Z_H, 1, (_, L) => [L - T_N, L], FC.hind, 'epithelium', 60, { groups: ['endodermoa'] });
    band('s-par', 'barrunbe-perikardikoa', -0.94, -0.695, () => [T_E, T_E + T_P], FC.par, 'membrane', 24);
    band('s-vis', 'barrunbe-perikardikoa', -0.94, -0.695, (_, L) => [L - T_N - T_V, L - T_N], FC.vis, 'membrane', 24);
    band('s-floor', tubeId, Z_CR + 0.004, Z_CA - 0.004, (z) => {
      const k = floorH(z)!;
      return [k.h, k.h + k.w];
    }, FC.nface, 'neural', 110, { groups: ['hodi-neurala', 'plaka-neurala'] }, 0.003);
    band('s-roof', tubeId, Z_CR + 0.004, Z_CA - 0.004, (z) => {
      const k = floorH(z)!;
      const top = -(k.A.base + k.A.rad * (1 - Math.cos(k.A.om)));
      return [top - k.w * roofed(z), top];
    }, FC.nface, 'neural', 110, { groups: ['hodi-neurala', 'plaka-neurala'] }, 0.003);
    band('s-noto', 'notokorda', -0.5, 0.56, (z) => {
      const k = floorH(z)!;
      return [k.h + k.w + 0.006, k.h + k.w + 0.042];
    }, FC.noto, 'cartilage', 90, {}, 0.004);
    if (pose.pits > 0.05) {
      band('s-stom', 'estomodeoa', -R_MOUTH - 0.085, -R_MOUTH + 0.085, () => [-0.006, T_E], '#9cc0ff', 'epithelium', 14, { groups: [wallId] }, 0.004);
      band('s-prok', 'proktodeoa', R_CLOACA - 0.075, R_CLOACA + 0.075, () => [-0.006, T_E], '#9cc0ff', 'epithelium', 14, { groups: [wallId] }, 0.004);
      band('s-kloaka', 'kloaka', 0.64, R_CLOACA - 0.04, (_, L) => [L - T_N, L + 0.004], '#d98a1c', 'epithelium', 14, { groups: ['atzeko-hestea', 'endodermoa'] }, 0.004);
    }
    // The two membranes: ectoderm on endoderm, nothing between.
    const both = (z0: number, z1: number, key: string, id: string) => band(key, id, z0, z1, (_, L) => [-0.004, L + 0.004], '#f08bd0', 'membrane', 8, {}, 0.005);
    both(-R_MOUTH - 0.045, -R_MOUTH + 0.045, 's-mouth', 'mintz-bukofaringeoa');
    both(R_CLOACA - 0.042, R_CLOACA + 0.042, 's-cloaca', 'kloaka-mintza');
  }

  // ———— the heart in the pericardial cavity; allantois and stalk ————
  const rod = (key: string, id: string, path: (u: number, o: Out) => void, r: (u: number) => number, color: string, tissue: Tissue3, o: { raw?: boolean; lumen?: number; hollow?: number; inner?: string; nu?: number; groups?: string[]; lift?: number } = {}) => {
    const a: Out = [0, 0, 0], b: Out = [0, 0, 0];
    const fr = { u: NaN, y: 0, z: 0, ny: 0, nz: 0, r: 0 };
    const frame = (u: number) => {
      if (u === fr.u) return fr;
      path(Math.max(0, u - 0.02), a);
      path(Math.min(1, u + 0.02), b);
      const ty = b[1] - a[1], tz = b[2] - a[2], l = hyp(ty, tz) || 1;
      path(u, a);
      fr.u = u; fr.y = a[1]; fr.z = a[2]; fr.ny = tz / l; fr.nz = -ty / l; fr.r = r(u);
      return fr;
    };
    const nu = o.nu ?? 30;
    const skin = (k: number): At => (u, v, out) => {
      const F = frame(u), an = PI * v, R = F.r * k;
      out[0] = R * Math.sin(an);
      out[1] = F.y + F.ny * R * Math.cos(an);
      out[2] = F.z + F.nz * R * Math.cos(an);
    };
    add(key, id, mesh(key, deps, () => sheet(S, nu, 12, skin(1), cut, { raw: o.raw })), color, tissue, { calm: true, opacity: glass, groups: o.groups });
    // Where a transverse cut crosses it, its solid end.
    if (o.raw)
      for (const side of [1, -1] as const) {
        const zc = side > 0 ? cut.far : cut.near;
        let u0 = -1;
        for (let i = 0; i < 60 && u0 < 0; i++) if (frame(i / 60).z <= zc && frame((i + 1) / 60).z > zc) u0 = (i + 0.5) / 60;
        if (u0 < 0) continue;
        const F = frame(u0), cy = F.y, R = fr.r, ry = R / Math.max(0.3, Math.abs(F.ny));
        add(`${key}-end${side}`, id, mesh(`${key}-end${side}`, deps, () => flat(S, side, zc, 16, 1, (u, v, out) => {
          out[0] = R * v * Math.sin(PI * u);
          out[1] = cy + ry * v * Math.cos(PI * u);
        }, true)), mixHex(color, '#ffffff', 0.12), tissue, { outline: false, calm: true, opacity: glass });
      }
    if (!sagittal) return;
    const L = o.lumen ?? 0;
    if (L) add(`${key}-in`, id, mesh(`${key}-in`, deps, () => sheet(S, nu, 12, skin(L), cut, { raw: o.raw, flip: true })), o.inner ?? darker(color, 0.3), tissue, { outline: false, calm: true, groups: o.groups, opacity: glass });
    // Its lumen on a face that covers it (the allantois in the stalk): a dark strip.
    if (o.hollow)
      add(`${key}-h`, id, mesh(`${key}-h`, deps, () => sheet(S, nu, 1, (u, v, out) => {
        const F = frame(u), h = lerp(-1, 1, v) * r(u) * o.hollow!;
        out[0] = -(o.lift ?? 0.003) - 0.003;
        out[1] = F.y + F.ny * h;
        out[2] = F.z + F.nz * h;
      }, cut, { face: true, raw: o.raw })), darker(color, 0.55), tissue, { outline: false, calm: true, groups: o.groups, opacity: glass });
    for (const s of L ? [1, -1] : [0])
      add(`${key}-f${s}`, id, mesh(`${key}-f${s}`, deps, () => sheet(S, nu, 1, (u, v, out) => {
        const F = frame(u), R = r(u);
        const h = s ? s * lerp(L, 1, v) * R : lerp(-1, 1, v) * R;
        out[0] = -(o.lift ?? 0.003);
        out[1] = F.y + F.ny * h;
        out[2] = F.z + F.nz * h;
      }, cut, { face: true, raw: o.raw, flip: s < 0 })), mixHex(color, '#ffffff', 0.12), tissue, { outline: false, calm: true, groups: o.groups, opacity: glass });
  };
  const heartAt = (u: number, o: Out) => {
    const z = lerp(-0.71, -0.925, u);
    const L = under(z, 0, o);
    under(z, L * (0.5 - 0.06 * Math.sin(PI * u)), o);
  };
  const hL = under(-R_HEART, 0, tmp);
  const hr = Math.max(0.016, Math.min(0.15, (hL - T_E - T_P - T_N - T_V) * 0.36));
  rod('heart', 'bihotz-hodia', heartAt, (u) => hr * (0.72 + 0.28 * Math.sin(PI * u)) * Math.sqrt(Math.max(0, 1 - (2 * u - 1) ** 6)), FC.heart, 'muscle', { lumen: 0.5, inner: '#c9525e' });

  const tailRing: Out = [0, 0, 0];
  S.pair(0, 1, e, n);
  tailRing[1] = (e[1] + n[1]) / 2;
  tailRing[2] = (e[2] + n[2]) / 2;
  S.bend(tailRing);
  // It leaves the disc's caudal edge backwards, and swings under the body with the tail fold.
  const dir = (k: number): [number, number] => {
    const an = lerp(0.16, -1.2, ss(0, 1, pose.tail) * k);
    return [Math.sin(an), Math.cos(an)];
  };
  const d1 = dir(0.95), d2 = dir(1);
  const K1: V3 = [0, tailRing[1] + 0.5 * d1[0], tailRing[2] + 0.5 * d1[1]];
  const K2: V3 = [0, K1[1] + lerp(0.5, 0.85, f) * d2[0], K1[2] + lerp(0.5, 0.85, f) * d2[1]];
  const stalkAt = (u: number, o: Out) => {
    const a = (1 - u) ** 2, b = 2 * u * (1 - u), c = u * u;
    o[0] = 0;
    o[1] = a * tailRing[1] + b * K1[1] + c * K2[1];
    o[2] = a * tailRing[2] + b * K1[2] + c * K2[2];
  };
  rod('stalk', 'finkapen-pedikulua', stalkAt, (u) => (0.105 + 0.034 * u + 0.012 * Math.sin(2.4 * PI * u)) * (1 - 0.11 * ss(0.94, 1, u)), FC.stalk, 'mesenchyme', { raw: true, groups: ['hasierako-zilbor-hestea'] });
  if (sagittal || pose.near < WHOLE) rod('alla', 'alantoidea', (u, o) => stalkAt(u * 0.55, o), (u) => 0.045 * Math.sqrt(Math.max(0, 1 - u ** 5)), '#e79a2c', 'epithelium', { raw: true, hollow: 0.4, lift: 0.008 });

  // ———— the transverse faces ————
  const face = (side: 1 | -1, zc: number) => {
    const SE = section(S, E, zc, true), SN = section(S, N, zc, false);
    if (!SE || !SN) return;
    const tag = side > 0 ? 'f' : 'n';
    const d = [...deps, side];
    const A = S.arcAt(SE.z1);
    const th0 = A ? Math.asin(clamp01(A.lipX / SE.rx)) : 0;
    const uc = SE.coelom(coelomIn), un = SN.coelom(coelomIn);
    const eAt = (t: number, o: Out) => {
      const th = t * SE.th;
      o[0] = SE.rx * Math.sin(th);
      o[1] = SE.cy + SE.ry * Math.cos(th);
      if (A && A.lift > 0) o[1] += A.lift * gauss(o[0] - A.lipX, 0.13) * (th < 1.4 ? 1 : 0);
    };
    const nAt = (t: number, o: Out) => {
      const th = t * SN.th;
      o[0] = SN.rx * Math.sin(th);
      o[1] = SN.cy + SN.ry * Math.cos(th);
    };
    const a: Out = [0, 0, 0], b: Out = [0, 0, 0];
    /** A strip of the face: from wall point `te` and gut point `tn`, between two depths (from the wall if ≥ 0 `w`, else from the gut). */
    const strip = (key: string, id: string | undefined, nu: number, te: (u: number) => number, tn: (u: number) => number, h: (L: number) => [number, number], color: string, tissue: Tissue3, lift = 0.001, groups?: string[]) =>
      add(`t${tag}-${key}`, id, mesh(`t${tag}-${key}`, d, () => flat(S, side, zc + lift, nu, 1, (u, v, o) => {
        eAt(te(u), a);
        nAt(tn(u), b);
        const L = hyp(b[0] - a[0], b[1] - a[1]) || 1;
        const [h0, h1] = h(L);
        const k = (v < 0.5 ? h0 : h1) / L;
        o[0] = Math.max(0, lerp(a[0], b[0], k));
        o[1] = lerp(a[1], b[1], k);
      })), color, tissue, { outline: false, calm: true, groups, opacity: glass });
    const t0 = th0 / SE.th;
    strip('axial', 'mesodermo-intraenbrionarioa', 30, (u) => u * uc, (u) => u * un, (L) => [T_E * 0.6, L - T_N * 0.6], FC.axial, 'mesenchyme', 0);
    strip('par', 'paretako-orria', 44, (u) => lerp(uc, 1, u), (u) => lerp(un, 1, u), () => [T_E, T_E + T_P], FC.par, 'mesenchyme', 0.001, ['tolestura-laterala']);
    strip('vis', 'errai-orria', 44, (u) => lerp(uc, 1, u), (u) => lerp(un, 1, u), (L) => [L - T_N - T_V, L - T_N], FC.vis, 'mesenchyme');
    strip('ecto', wallId, 60, (u) => lerp(t0, 1, u), (u) => lerp(t0, 1, u), () => [0, T_E], FC.ecto, 'epithelium', 0.002, ['tolestura-laterala']);
    const gid = !gutNamed ? 'endodermoa' : SE.z1 < Z_F ? 'aurreko-hestea' : SE.z1 > Z_H ? 'atzeko-hestea' : 'erdiko-hestea';
    strip('endo', gid, 44, (u) => u, (u) => u, (L) => [L - T_N, L], FC.endo, 'epithelium', 0.002, ['endodermoa']);
    const top = SE.cy + SE.ry;
    if (A) {
      add(`t${tag}-neu`, tubeId, mesh(`t${tag}-neu`, d, () => flat(S, side, zc + 0.004, 40, 1, (u, v, o) => {
        const r = A.rad + (v < 0.5 ? 0 : A.wall), an = A.om * u;
        const X = r * Math.sin(an);
        const fl = Math.max(1 - ss(0.1, 0.7, A.c), u ** 4);
        o[0] = Math.max(0, X);
        o[1] = lerp(top, SE.cy + SE.ry * Math.cos(Math.asin(clamp01(X / SE.rx))), fl) + A.base + A.rad - r * Math.cos(an);
      })), FC.nface, 'neural', { outline: false, calm: true, groups: ['hodi-neurala', 'plaka-neurala', ...(opts.plate && !shut ? ['ildo-neurala', 'tolesdura-neuralak'] : [])] });
      // The lumen, dark behind.
      const bot = top + A.base - A.wall;
      const disc = (key: string, id: string | undefined, cx: number, cy: number, rx: number, ry: number, color: string, tissue: Tissue3, r0 = 0, lift = 0.005, half = false) =>
        add(`t${tag}-${key}`, id, mesh(`t${tag}-${key}`, [...d], () => flat(S, side, zc + lift, 28, 1, (u, v, o) => {
          const an = half ? PI * u : 2 * PI * u, k = v < 0.5 ? r0 : 1;
          o[0] = Math.max(0, cx + rx * k * Math.sin(an));
          o[1] = cy + ry * k * Math.cos(an);
        })), color, tissue, { outline: false, calm: true, opacity: glass });
      // Behind a closed wall the canal must read as a space. Otherwise
      // the pink mesenchyme of the axial face shows through the tube.
      if (A.c > 0.994) disc('canal', tubeId, 0, top + A.base + A.rad, A.rad, A.rad,
        '#263f83', 'membrane', 0, 0.002, true);
      disc('noto', 'notokorda', 0, bot - 0.028, 0.024, 0.022, '#c090fa', 'cartilage', 0, 0.006, true);
      const sx = A.lipX + lerp(0.2, 0.17, A.c);
      const gy = SN.cy + SN.ry + T_N;
      const wallY = (x: number) => SE.cy + SE.ry * Math.cos(Math.asin(clamp01(x / SE.rx))) - T_E;
      const room = wallY(sx) - Math.min(gy, wallY(sx) - 0.06);
      // Leave a corridor along the inner face of the ectoderm as the tube
      // closes. A dorsolateral cell must pass over the somite, not through it.
      const corridor = Math.min(0.038, room * 0.25) * ss(0.82, 1, A.c);
      const ry = Math.min(0.085, (room - corridor) * 0.42);
      const somiteY = wallY(sx) - corridor - (room - corridor) * 0.46;
      const somiteX = lerp(0.1, 0.082, A.c);
      // A paired paraxial condensation becomes organised only as the
      // segmenting front reaches this station, not at neural induction.
      const region = (SE.z1 - Z_S0) / (Z_S1 - Z_S0);
      const maturity = ss(region - 0.07, region + 0.06, pose.som);
      if (maturity > 0.01) {
        disc('som', 'somitak', sx, somiteY, somiteX * maturity, ry * maturity, '#f58991', 'mesenchyme', 0.27, 0.003);
        disc('som-centre', 'somitak', sx, somiteY, 0.27 * somiteX * maturity, 0.27 * ry * maturity,
          '#af5365', 'mesenchyme', 0, 0.002);
      } else {
        disc('paraxial', 'mesodermo-paraxiala', sx, somiteY, somiteX, ry,
          '#e78d94', 'mesenchyme', 0, 0.002);
      }
      const ar = Math.min(0.026, 0.16 * room);
      disc('aorta', 'aorta-dortsalak', lerp(0.11, 0.065, f), gy + ar * 1.5, ar, ar, FC.aorta, 'vessel', 0.5, 0.006);
      if (side < 0) {
        const put = (id: string, x: number, y: number) => (pts[id] = S.bent(-x, y, zc + 0.007));
        put(maturity > 0.01 ? 'somitak' : 'mesodermo-paraxiala', sx + 0.55 * somiteX * maturity, somiteY);
        put('notokorda', 0.008, bot - 0.028);
        put('aorta-dortsalak', lerp(0.11, 0.065, f) + ar * 0.75, gy + ar * 1.5);
        const an = A.om * 0.55, r = A.rad + A.wall / 2;
        put(tubeId, r * Math.sin(an), top + A.base + A.rad - r * Math.cos(an));
        if (opts.plate) {
          const lp = A.om * 0.93;
          put('tolesdura-neuralak', r * Math.sin(lp), top + A.base + A.rad - r * Math.cos(lp));
          put('ildo-neurala', 0.01, top + A.base - A.wall / 2);
        }
      }
    }
    if (side < 0) {
      const put = (id: string, te: number, tn: number, h: (L: number) => number, lift = 0.004) => {
        eAt(te, a);
        nAt(tn, b);
        const L = hyp(b[0] - a[0], b[1] - a[1]) || 1, k = h(L) / L;
        pts[id] = S.bent(-lerp(a[0], b[0], k), lerp(a[1], b[1], k), zc + lift);
      };
      put('paretako-orria', lerp(uc, 1, 0.5), lerp(un, 1, 0.5), () => T_E + T_P / 2);
      put('errai-orria', lerp(uc, 1, 0.45), lerp(un, 1, 0.45), (L) => L - T_N - T_V / 2);
      put(wallId, lerp(t0, 1, 0.45), lerp(t0, 1, 0.45), () => T_E / 2);
      put('tolestura-laterala', 0.93, 0.93, () => T_E / 2);
      put(gid, 0.4, 0.4, (L) => L - T_N / 2);
      put('endodermoa', 0.6, 0.6, (L) => L - T_N / 2);
      put('mesodermo-intraenbrionarioa', uc * 0.82, un * 0.82, (L) => L * 0.5);
      pts['enbrioi-barruko-zeloma'] = pts['paretako-orria'];
    }
  };
  const coelomIn = (r: number, c: number, s: number) => {
    const ph = Math.atan2(s, c);
    const u = (ph + PI / 2) / (PI * 0.86);
    if (u > 1) return false;
    const k = coelom(u);
    return r > k.r0 && r < k.r1 + 0.02;
  };
  const inside = (z: number) => Math.abs(z) < half * 0.96;
  if (inside(cut.near)) face(-1, cut.near);
  if (inside(cut.far)) face(1, cut.far);

  // ———— the notochord's signal ————
  if (pose.ind > 0.01 && pose.ind < 0.99 && cut.near > -90 && cut.near < 90) {
    const dot = cachedMesh('w4f-cell', [], () => blob({ center: [0, 0, 0], radii: [1, 1, 1], rings: 8, sides: 10 }));
    const SE = section(S, E, cut.near, true), A = SE && S.arcAt(SE.z1);
    if (SE && A)
      for (let i = 0; i < 15; i++) {
        const k = (pose.ind * 3 + i / 15) % 1, sp = ((i * 7) % 15) / 14 - 0.5;
        const y0 = SE.cy + SE.ry + A.base - A.wall - 0.02;
        const c = S.bent(sp * lerp(0.03, 0.26, k), y0 + k * (A.wall + 0.012), cut.near + 0.012);
        const m = 0.0075 * Math.sin(PI * k) * Math.min(1, pose.ind * 8, (1 - pose.ind) * 8);
        items.push({ key: `ind-${i}`, id: 'notokorda', instanceGroup: 'induction', mesh: dot, matrix: new Float32Array([m, 0, 0, 0, 0, m, 0, 0, 0, 0, m, 0, c[0], c[1], c[2], 1]), color: '#d9b4ff', deep: FC.noto, tissue: 'epithelium', outline: false });
      }
  }

  // ———— crest cells ————
  if (pose.crest > 0.01) {
    // The local +x axis follows the migration front. Keep a broader leading
    // edge and a tapered tail, even when the colour key is hidden.
    const cell = cachedMesh('w4f-crest-cell', [], () => blob({
      center: [0, 0, 0], radii: [1.32, 0.84, 0.92], rings: 8, sides: 10,
      shape: ([x, y]) => 1 + 0.18 * x + 0.09 * Math.sin(5 * y + x),
    }));
    // One section per cut plane, shared by every migrating cell.
    const nearSection = inside(cut.near) ? section(S, E, cut.near, true) : null;
    const farSection = cut.near === cut.far ? nearSection : inside(cut.far) ? section(S, E, cut.far, true) : null;
    for (let i = 0; i < 26; i++) {
      const h1 = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1, h2 = Math.abs(Math.sin(i * 78.233) * 12543.123) % 1;
      const side = i % 2 ? 1 : -1;
      const g = clamp01(pose.crest * 1.5 - h1 * 0.5);
      if (g <= 0.02) continue;
      const zc = side < 0 ? cut.near : cut.far;
      const SE = side < 0 ? nearSection : farSection;
      if (!SE) continue;
      const A = S.arcAt(SE.z1);
      if (!A) break;
      const top = SE.cy + SE.ry;
      const dors = i % 4 < 2;
      // Distribute followers down each branch, instead of piling several
      // cells on the same point. The first pair on each side leads.
      const rank = Math.floor(i / 4);
      const run = ss(0.3, 1, g) * (1 - rank / (dors ? 7 : 6));
      // From the roof of the tube: under the ectoderm (dorsolateral) or down between tube and somite (ventral).
      const R = A.rad + A.wall + 0.018;
      const roof = top + A.base + A.rad;
      const point = (u: number) => {
        const an = PI * (0.97 - 0.1 * h2) - (dors ? 0 : u * 1.75);
        const x = R * Math.sin(an) + (dors ? u * 0.36 : 0);
        let y = roof - R * Math.cos(an);
        if (dors) {
          const skin = SE.cy + SE.ry * Math.sqrt(1 - clamp01(x / SE.rx) ** 2);
          y = lerp(y, skin - T_E - 0.014, ss(0, 0.25, u));
        }
        return S.bent(side * x, y, zc + 0.008);
      };
      const s = 0.0155 * ss(0, 0.2, g);
      const c = point(run);
      const next = point(run + 0.002);
      const angle = Math.atan2(next[1] - c[1], next[0] - c[0]);
      const a = s * Math.cos(angle), b = s * Math.sin(angle);
      items.push({ key: `crest-${i}`, id: 'gandor-neurala', instanceGroup: 'crest', mesh: cell, matrix: new Float32Array([a, b, 0, 0, -b, a, 0, 0, 0, 0, s, 0, c[0], c[1], c[2], 1]), color: FC.crest, deep: darker(FC.crest), tissue: 'mesenchyme', outline: false });
      if (rank === 0 && side > 0) {
        const branch = dors ? 'dorsal' : 'ventral';
        for (let j = 0; j <= 10; j++) pts[`crest-${branch}-${j}`] = point(run * j / 10);
      }
      if (side < 0 && (!pts['gandor-neurala'] || i === 10)) pts['gandor-neurala'] = [c[0], c[1], c[2] + s];
    }
  }

  // ———— where the names point, on the midline face or on the outside ————
  const onMid = (id: string, z: number, h: (L: number) => number, lift = 0.006) => {
    const L = under(z, 0, tmp);
    under(z, h(L), tmp);
    if (tmp[2] > cut.near && tmp[2] < cut.far) pts[id] = S.bent(-lift, tmp[1], tmp[2]);
  };
  if (sagittal) {
    onMid('mintz-bukofaringeoa', -R_MOUTH, (L) => L / 2, 0.007);
    onMid('kloaka-mintza', R_CLOACA, (L) => L / 2, 0.007);
    onMid('aurreko-hestea', -0.46, (L) => L - T_N / 2);
    onMid('erdiko-hestea', 0.06, (L) => L - T_N / 2);
    onMid('atzeko-hestea', 0.52, (L) => L - T_N / 2);
    if (!gutNamed) onMid('endodermoa', 0.3, (L) => L - T_N / 2);
    onMid('notokorda', 0.12, () => { const k = floorH(0.12)!; return k.h + k.w + 0.024; });
    onMid(tubeId, 0.18, () => { const k = floorH(0.18)!; return k.h + k.w / 2; });
    onMid('mesodermo-intraenbrionarioa', 0.68, (L) => L * 0.5);
    if (cut.near < -90) {
      onMid(wallId, 0.3, () => T_E / 2);
      heartAt(0.5, tmp);
      pts['bihotz-hodia'] = S.bent(-0.008, tmp[1] + hr * 0.75, tmp[2]);
      onMid('barrunbe-perikardikoa', -0.75, () => T_E + T_P / 2);
      onMid('estomodeoa', -R_MOUTH - 0.02, () => 0.004, 0.01);
      onMid('proktodeoa', R_CLOACA + 0.015, () => 0.004, 0.01);
      onMid('kloaka', 0.7, (L) => L - T_N / 2);
      onMid('tolestura-kraneokaudala', -0.56, () => T_E / 2);
    }
    stalkAt(0.3, tmp);
    pts['alantoidea'] = [-0.012, tmp[1] + 0.028, tmp[2]];
    stalkAt(0.72, tmp);
    pts['finkapen-pedikulua'] = [-0.006, tmp[1], tmp[2]];
  } else {
    stalkAt(0.6, tmp);
    pts['finkapen-pedikulua'] = [-0.12, tmp[1], tmp[2]];
  }
  // The folds' edges seen from outside.
  const outside = (id: string, x: number, z: number, lift = 0.004) => {
    S.pair(x, z, e, n);
    const L = hyp(n[0] - e[0], n[1] - e[1], n[2] - e[2]) || 1, k = -lift / L;
    pts[id] = S.bent(-(e[0] + (n[0] - e[0]) * k), e[1] + (n[1] - e[1]) * k, e[2] + (n[2] - e[2]) * k);
  };
  if (!pts['tolestura-kraneokaudala']) outside('tolestura-kraneokaudala', 0.06, -0.8);
  if (!pts['tolestura-laterala']) outside('tolestura-laterala', 0.88, -0.1);
  if (!pts[wallId]) outside(wallId, 0.5, -0.2);
  const bagPt = (id: string, A: typeof AM & { cz?: number }, body: boolean, u: number, v: number, off = 0) => {
    bag(A, body, off, v, v)(u, 0, tmp);
    pts[id] = [tmp[0], tmp[1], tmp[2]];
  };
  bagPt('amnios-barrunbea', AM, true, 0.4, am < 0.98 ? am * 0.6 : 0.55);
  bagPt('bitelo-zaku-sekundarioa', YK as typeof AM, false, 0.55, 0.7);
  bagPt('hodi-onfalomesenterikoa', YK as typeof AM, false, 0.5, 0.16);
  bagPt('enbrioi-kanpoko-mesodermoa', YK as typeof AM, false, 0.4, 0.8, 0.024);
  if (opts.plate && !pts['plaka-neurala'] && !shut) outside('plaka-neurala', 0.12, -0.4);
  if (opts.plate && cut.near === 99 && cut.far === 99) {
    // The full dorsal view has no cut face to supply the groove and fold anchors.
    const surface = (id: string, fraction: number, row: number) => {
      neuralAt(0, 1, false)(row, fraction, tmp);
      pts[id] = S.bent(tmp[0], tmp[1], tmp[2]);
    };
    if (!shut) {
      surface('tolesdura-neuralak', 0.9, 0.42);
      surface('ildo-neurala', 0.08, 0.53);
    } else if (pose.neu <= 0.76) surface('hodi-neurala', 0.92, 0.7);
  }
  const pore = (id: string, z: number) => {
    const A = S.arcAt(z);
    if (!A) return;
    under(z, -(A.base + 0.004), tmp);
    pts[id] = S.bent(0, tmp[1], tmp[2]);
  };
  if (!pts[tubeId] && pts.ornomuina) {
    // The tube under the glass skin, seen from above.
    const A = S.arcAt(0.05)!;
    under(0.05, -(A.base + 2 * A.rad + A.wall), tmp);
    pts[tubeId] = S.bent(0, tmp[1], tmp[2]);
  }
  pore('neuroporo-kraneala', -0.46);
  pore('neuroporo-kaudala', 0.5);
  if (opts.plate && pose.neu >= 0.84 && pose.glass > 0) {
    // The pair of magnified sections samples the very same luminal wall
    // as pore0 and pore1, near their tips and well clear of the rounded caps.
    const inner = neuralAt(0, 1, false);
    for (const [end, u] of [['cranial', 0.075], ['caudal', 0.94]] as const) {
      for (let i = 0; i <= 20; i++) {
        inner(u, i / 20, tmp);
        pts[`pore-${end}-${i}`] = S.bent(tmp[0], tmp[1], tmp[2]);
      }
    }
  }
  if (opts.plate && pose.neu >= 0.12 && pose.neu <= 0.76 && pose.crest === 0) {
    // Sample the plate's inner surface at the neck for the live transverse
    // section. Invert the central, linear part of plateZ to use the exact row.
    const row = 0.12 + ((Z_NECK - Z_CR - 1e-5) / (Z_CA - Z_CR - 2e-5) - 0.07) * 0.78 / 0.85;
    const inner = neuralAt(0, 1, false);
    for (let i = 0; i <= 20; i++) {
      inner(row, i / 20, tmp);
      pts[`neck-section-${i}`] = S.bent(tmp[0], tmp[1], tmp[2]);
    }
  }
  if (opts.plate && pose.neu >= 0.4 && pose.neu <= 0.76 && pose.crest === 0) {
    // Trace the advancing fusion fronts on the dorsal surface. The two sides
    // use the same closure function as the neural folds, including the caudal lag.
    const dorsal = (z: number) => {
      under(z, -0.015, tmp);
      return S.bent(0, tmp[1], tmp[2]);
    };
    pts['fusion-neck'] = dorsal(Z_NECK);
    for (const end of [Z_CR, Z_CA]) {
      let a = Z_NECK, b = end;
      for (let i = 0; i < 12; i++) {
        const z = (a + b) / 2;
        if (S.closed(z) > 0.9) a = z;
        else b = z;
      }
      pts[end === Z_CR ? 'fusion-head' : 'fusion-tail'] = dorsal(a);
    }
  }
  return { items, pts };
}

// ———————————————————————————— transverse section helpers ————————————————————————————

/** A cap cut at straight station zc: its ring (radii, centre), how far round it goes before the disc's edge, its midline station. */
function section(S: Shape, K: { x: number; y: number; z: number; top: number; n: number }, zc: number, body: boolean) {
  const zn = zc / K.z;
  if (Math.abs(zn) > 0.985) return null;
  const k2 = Math.sqrt(1 - zn * zn);
  const g = S.ratio(zn, K.n) * (body ? S.girth(zn) : 1);
  const mat = (th: number) => {
    const x = k2 * Math.sin(th), y = k2 * Math.cos(th);
    const al = Math.acos(Math.max(-1, Math.min(1, y)));
    const h = hyp(x, zn) || 1e-9;
    const c = x / h, s = zn / h;
    return { r: al / S.theta(c * c, s), c, s };
  };
  let lo = 0, hi = PI;
  if (mat(PI).r > 1) {
    for (let i = 0; i < 30; i++) {
      const m = (lo + hi) / 2;
      if (mat(m).r < 1) lo = m;
      else hi = m;
    }
  } else lo = PI;
  const th = lo;
  const m0 = mat(0);
  return {
    rx: K.x * k2 * g,
    ry: K.y * k2 * g,
    cy: K.top - K.y,
    th,
    /** The disc station on the dorsal midline. */
    z1: m0.r * Math.sign(zn || 1),
    coelom(inside: (r: number, c: number, s: number) => boolean) {
      for (let i = 1; i < 120; i++) {
        const m = mat((i / 120) * th);
        if (inside(m.r, m.c, m.s)) return i / 120;
      }
      return 1;
    },
  };
}

/** A flat piece of a transverse face at straight station z, on one side, facing caudally. */
function flat(S: Shape, side: 1 | -1, z: number, nu: number, nv: number, at: At, raw = false): Mesh {
  const n = (nu + 1) * (nv + 1);
  const pos = new Float32Array(n * 3), nrm = new Float32Array(n * 3), uv = new Float32Array(n * 2);
  const idx = new Uint32Array(nu * nv * 6);
  const t: Out = [0, 0, 0];
  const a = raw ? 0 : z * S.kap;
  let c = 0;
  for (let i = 0; i <= nu; i++)
    for (let j = 0; j <= nv; j++, c++) {
      at(i / nu, j / nv, t);
      t[2] = z;
      if (!raw) S.bend(t);
      pos.set([t[0] * side, t[1], t[2]], c * 3);
      nrm.set([0, -Math.sin(a), Math.cos(a)], c * 3);
      uv.set([i / nu, j / nv], c * 2);
    }
  let k = 0;
  for (let i = 0; i < nu; i++)
    for (let j = 0; j < nv; j++) {
      const A = i * (nv + 1) + j, B = A + 1, D = A + nv + 1, F = D + 1;
      for (const [x, y, w] of [[A, D, B], [B, D, F]]) {
        // Each triangle turned to face caudally, whichever way its strip runs.
        const ux = pos[y * 3] - pos[x * 3], uy = pos[y * 3 + 1] - pos[x * 3 + 1];
        const vx = pos[w * 3] - pos[x * 3], vy = pos[w * 3 + 1] - pos[x * 3 + 1];
        const ok = ux * vy - uy * vx >= 0;
        idx[k++] = x;
        idx[k++] = ok ? y : w;
        idx[k++] = ok ? w : y;
      }
    }
  return { pos, nrm, uv, idx };
}
