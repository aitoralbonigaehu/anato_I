import { add, identity, mul, type M4, type V3 } from '@/lib/three-d/math';
import { blob, grid, merge, type Mesh } from '@/lib/three-d/mesh';
import { cachedMesh } from '@/lib/three-d/mesh-cache';
import type { Item3 } from '@/lib/three-d/scene';
import { mixHex } from '@/components/scenes/week10/model3d';
import { C } from '@/lib/sim/palette';

/**
 * Topic 3 in 3D: the germ disc through gastrulation (notes 1, the figures "Hensen-en nodulua / marra primitiboa" and
 * "Amniosaren ertz moztua"): the disc seen from above with the amnion cut near its edge, the yolk sac beneath, and a
 * transverse cut through the primitive streak whose face shows the cells, as the notes' block figure does.
 *
 * - Bilaminar disc: epiblast (tall columnar cells) over hypoblast (small cuboidal cells).
 * - The primitive streak thickens along the caudal midline, its groove deepens, the node rises at its cranial end
 *   with the pit in it.
 * - Epiblast cells slide to the midline (seen from above), become bottle cells in the groove and leave the layer:
 *   the first ones go down to the hypoblast and push it aside (endoderm), the next stay between the layers and
 *   spread as star-shaped cells (intra-embryonic mesoderm); those that stay above are the ectoderm.
 *
 * Frame: x to the right (the embryo's left–right), y dorsal (the amnion's side), z caudal (the cranial end at −z).
 * The camera looks from the caudal side and above, at the cut face (z = CUT_Z), as the notes' figure.
 */

export interface DiscPose {
  /** 0..1: the primitive streak's thickening (grows from the caudal end towards the centre). */
  streak: number;
  /** 0..1: its groove. */
  groove: number;
  /** 0..1: the node and its pit. */
  node: number;
  /** 0..1: epiblast cells sliding to the midline on the surface (and sinking into the groove). */
  flow: number;
  /** 0..1: bottle cells in the groove. */
  bottle: number;
  /** 0..1: the first wave (endoderm) going down and pushing the hypoblast aside. */
  endo: number;
  /** 0..1: the second wave (mesoderm) between the layers. */
  meso: number;
  /** 0..1: the cells left above are named ectoderm. */
  ecto: number;
  /** 0..1: the transverse cut through the streak (0: the disc whole, as seen from above). */
  cut: number;
}

export const DP0: DiscPose = { streak: 0, groove: 0, node: 0, flow: 0, bottle: 0, endo: 0, meso: 0, ecto: 0, cut: 1 };

export interface DiscOpts {
  dim?: { ids: readonly string[]; k: number } | null;
}

export const DC = {
  epi: C.epiblast,
  epiTop: '#6f9cf2',
  streak: '#4f80e2',
  groove: '#3561c4',
  hypo: '#efe3c2',
  endo: C.endoderm,
  meso: C.mesoIntra,
  extra: C.mesoExtra,
  amnion: C.amnioblast,
} as const;

const clamp01 = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ss = (a: number, b: number, x: number) => {
  const u = clamp01((x - a) / (b - a));
  return u * u * (3 - 2 * u);
};
const hash = (n: number) => {
  const v = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return v - Math.floor(v);
};
const darker = (c: string, k = 0.5) => mixHex(c, '#000000', k);
const q = (x: number, n = 40) => Math.round(clamp01(x) * n) / n;

// ———————————————————————————— the disc's shape ————————————————————————————

/** Half-length (cranio-caudal) and half-width of the oval disc. */
export const L = 1.25;
export const W = 0.95;
/** The transverse cut (through the streak's middle); everything caudal to it is cut away. */
export const CUT_Z = 0.55;
/** The node (the streak's cranial end) and the streak's caudal end. */
export const Z_NODE = 0.05;
const Z_TAIL = 1.05;
/** Layer thicknesses and the space the mesoderm opens between epiblast and hypoblast. */
const EPI_T = 0.13;
const HYP_T = 0.045;
const GAP = 0.085;

const hw = (z: number) => W * Math.sqrt(Math.max(0, 1 - (z / L) ** 2));

/** The disc's surfaces, for one pose (a closure over its numbers). */
function shapeOf(p: DiscPose) {
  const tip = lerp(Z_TAIL, Z_NODE, clamp01(p.streak));
  const inStreak = (z: number) => ss(tip - 0.06, tip + 0.06, z) * (1 - ss(Z_TAIL - 0.02, Z_TAIL + 0.14, z));
  const ridge = (x: number, z: number) => 0.045 * clamp01(p.streak * 1.4) * Math.exp(-((x / 0.13) ** 2)) * inStreak(z);
  const groove = (x: number, z: number) => 0.065 * clamp01(p.groove) * Math.exp(-((x / 0.038) ** 2)) * inStreak(z);
  const nd = (x: number, z: number) => (x * x + (z - Z_NODE) ** 2);
  const bump = (x: number, z: number) => 0.05 * clamp01(p.node) * Math.exp(-nd(x, z) / 0.095 ** 2);
  const pit = (x: number, z: number) => 0.055 * clamp01(p.node) * Math.exp(-nd(x, z) / 0.032 ** 2);
  // The mesoderm's front (how far from the streak it has spread), as the section's cells set it.
  const nMeso = mesoArrived(p.meso);
  const front = nMeso > 0.01 ? 0.06 + nMeso * MESO_SP + 0.06 : -1;
  const dist = (x: number, z: number) => Math.hypot(x, Math.max(0, tip - z) * 1.5, Math.max(0, z - Z_TAIL) * 1.5);
  const gap = (x: number, z: number) => (front < 0 ? 0 : GAP * ss(0, 1, (front - dist(x, z)) / 0.1 + 0.5));
  const top = (x: number, z: number) => gap(x, z) + EPI_T + ridge(x, z) - groove(x, z) + bump(x, z) - pit(x, z);
  return { tip, inStreak, gap, top };
}

// ———————————————————————————— the cells in the section ————————————————————————————

const CW = 0.046;
const CH = 0.052;
const N_E = 5;
const N_M = 8;
const HW_CUT = hw(CUT_Z);
const MESO_SP = (HW_CUT - 0.12) / N_M;
/** Arrival of the side's m-th cell of a wave (0..1), staggered through the wave's 0..1. */
const arrival = (v: number, m: number, n: number) => ss(0, 1, v * (n + 0.8) - m);
const sumArr = (v: number, n: number, from = 0) => {
  let s = 0;
  for (let m = from; m < n; m++) s += arrival(v, m, n);
  return s;
};
const mesoArrived = (v: number) => sumArr(v, N_M);

/** The surface cells that slide to the midline (seen from above): start x share, z, delay. */
const FLOWERS = Array.from({ length: 22 }, (_, k) => ({
  side: k % 2 ? 1 : -1,
  x: 0.32 + 0.5 * hash(k + 1),
  z: lerp(0.12, CUT_Z - 0.04, hash(k + 21)),
  d: hash(k + 41),
}));

// ———————————————————————————— meshes ————————————————————————————

const UNIT = () => cachedMesh('w3d-unit', [], () => blob({ center: [0, 0, 0], radii: [1, 1, 1], rings: 12, sides: 16 }));
const STAR = () =>
  cachedMesh('w3d-star', [], () =>
    blob({ center: [0, 0, 0], radii: [1, 1, 1], rings: 14, sides: 18, shape: (d) => 1 + 0.28 * Math.sin(6 * d[0] + 2 * d[1]) * Math.cos(5 * d[2] + 3 * d[1]) }),
  );
const placed = (c: V3, r: V3, ang = 0): M4 => {
  const m = identity();
  const cs = Math.cos(ang), sn = Math.sin(ang);
  m[0] = cs * r[0];
  m[1] = sn * r[0];
  m[4] = -sn * r[1];
  m[5] = cs * r[1];
  m[10] = r[2];
  m[12] = c[0];
  m[13] = c[1];
  m[14] = c[2];
  return m;
};

/** Where the disc is cut this frame (caudal pole = whole): the meshes below are built to it. */
let ZC = CUT_Z;
const cm = (key: string, deps: readonly number[], build: () => Mesh) => cachedMesh(key, [...deps, ZC], build);

const NU = 64;
const NV = 48;
const Z0 = -L;
/** A surface over the disc (z from the cranial pole to the cut, x across), lifted by f. */
const sheet = (key: string, deps: number[], f: (x: number, z: number) => number, face: number) =>
  cm(key, deps, () =>
    grid(NU, NV, (u, v) => {
      const z = lerp(Z0, ZC, Math.sin((u * Math.PI) / 2) ** 0.7);
      const x = lerp(-1, 1, v) * hw(z);
      return [x, f(x, z), z];
    }, [0, face * 10, 0]),
  );
/** The disc's side edge, both sides, between two heights. */
const rim = (key: string, deps: number[], y0: (x: number, z: number) => number, y1: (x: number, z: number) => number) =>
  cm(key, deps, () =>
    merge([1, -1].map((s) =>
      grid(NU, 2, (u, v) => {
        const z = lerp(Z0, ZC, Math.sin((u * Math.PI) / 2) ** 0.7);
        const x = s * hw(z);
        return [x, lerp(y0(x, z), y1(x, z), v), z];
      }, [s * 10, 0, 0]),
    )),
  );
/** A strip of the cut face (z = CUT_Z) between two heights, across the disc. */
const face = (key: string, deps: number[], y0: (x: number) => number, y1: (x: number) => number, x0 = -hw(ZC), x1 = hw(ZC)) =>
  cm(key, deps, () => grid(48, 2, (u, v) => {
    const x = lerp(x0, x1, u);
    return [x, lerp(y0(x), y1(x), v), ZC - 0.002];
  }, [0, 0, 10]));

// The yolk sac and the amnion: half-ellipsoid walls under and over the disc, cut by the same plane.
const YR = 0.95;
const yolkWall = (key: string, k: number, facing: V3) =>
  cm(key, [], () =>
    grid(56, 40, (u, v) => {
      const z = lerp(Z0, ZC, Math.sin((u * Math.PI) / 2) ** 0.7);
      const s = Math.sqrt(Math.max(0, 1 - (z / L) ** 2));
      const a = v * Math.PI;
      return [Math.cos(a) * W * s * k, -HYP_T - Math.sin(a) * YR * s * k, z * (k > 1 ? 1 + (k - 1) * 0.3 : 1)];
    }, facing),
  );
const yolkCut = () =>
  cm('w3d-yolk-cut', [], () => {
    const s = Math.sqrt(Math.max(0, 1 - (ZC / L) ** 2));
    const ring = (k0: number, k1: number) => grid(48, 1, (u, v) => {
      const a = u * Math.PI;
      const k = lerp(k0, k1, v);
      return [Math.cos(a) * W * s * k, -HYP_T - Math.sin(a) * YR * s * k, ZC * (k > 1 ? 1 + (k - 1) * 0.3 : 1) - 0.001];
    }, [0, -0.4, 10]);
    return merge([ring(1, 1.012)]);
  });
const yolkCutOut = () =>
  cm('w3d-yolk-cut-out', [], () => {
    const s = Math.sqrt(Math.max(0, 1 - (ZC / L) ** 2));
    return grid(48, 1, (u, v) => {
      const a = u * Math.PI;
      const k = lerp(1.012, 1.03, v);
      return [Math.cos(a) * W * s * k, -HYP_T - Math.sin(a) * YR * s * k, ZC * (1 + (k - 1) * 0.3) - 0.001];
    }, [0, -0.4, 10]);
  });
const AMN_A = 1.05;
const AMN_H = 0.42;
const amnionPt = (side: number, z: number, a: number, off: number, topAt: (x: number, z: number) => number): V3 => {
  const s = Math.sqrt(Math.max(0, 1 - (z / L) ** 2));
  const xe = side * hw(z);
  const y0 = topAt(xe, z);
  const x = side * (hw(z) - 0.22 * s * (1 - Math.cos(a)) + off * Math.cos(a));
  return [x, y0 + AMN_H * s * Math.sin(a) + off * Math.sin(a) * 0.5, z];
};

// ———————————————————————————— the model ————————————————————————————

export function discModel(pose: DiscPose, o: DiscOpts = {}) {
  void o;
  const items: Item3[] = [];
  const pts: Record<string, V3> = {};
  const cutK = ss(0, 1, clamp01(pose.cut));
  ZC = Math.round(lerp(L - 0.001, CUT_Z, cutK) * 200) / 200;
  const section = cutK > 0.97;
  const S = shapeOf(pose);
  const deps = [q(pose.streak), q(pose.groove), q(pose.node), q(pose.meso, 60)];
  const ectoId = pose.ecto > 0.5 ? 'ektodermoa' : 'epiblastoa';
  const tri = pose.meso > 0.3;
  const discGroups = [tri ? 'hiru-orriko-diskoa' : 'bi-orriko-diskoa'];
  const hypoId = 'hipoblastoa';

  // ———— the layers beyond the cut ————
  const qs = { ...pose, streak: deps[0], groove: deps[1], node: deps[2], meso: deps[3] / 1 };
  const Sq = shapeOf(qs as DiscPose);
  items.push({ key: 'epi-top', id: ectoId, groups: discGroups, mesh: sheet('w3d-epi-top', deps, Sq.top, 1), color: DC.epiTop, deep: darker(DC.epi, 0.55), tissue: 'epithelium', calm: true });
  items.push({ key: 'epi-rim', id: ectoId, groups: discGroups, mesh: rim('w3d-epi-rim', deps, Sq.gap, Sq.top), color: DC.epi, deep: darker(DC.epi), tissue: 'epithelium' });
  items.push({ key: 'hyp-rim', id: hypoId, groups: discGroups, mesh: rim('w3d-hyp-rim', [], () => -HYP_T, () => 0), color: DC.hypo, deep: darker(DC.hypo), tissue: 'epithelium' });
  items.push({ key: 'hyp-bottom', id: hypoId, groups: discGroups, mesh: sheet('w3d-hyp-bot', [], () => -HYP_T, -1), color: DC.hypo, deep: darker(DC.hypo), tissue: 'epithelium', outline: false });
  if (pose.meso > 0.01) items.push({ key: 'meso-rim', id: 'mesodermo-intraenbrionarioa', groups: ['hiru-orriko-diskoa'], mesh: rim('w3d-meso-rim', deps, () => 0, (x, z) => Math.max(0.0005, Sq.gap(x, z))), color: DC.meso, deep: darker(DC.meso), tissue: 'mesenchyme' });

  // The streak, its groove, the node and its pit as their own surfaces just over the top (to light and point at).
  const streakStrip = (key: string, half: number, lift: number) =>
    cm(key, deps, () => grid(40, 6, (u, v) => {
      const z = lerp(Math.max(Sq.tip - 0.04, Z_NODE + 0.02), Math.min(ZC, Z_TAIL + 0.08), u);
      const x = lerp(-half, half, v);
      return [x, Sq.top(x, z) + lift, z];
    }, [0, 10, 0]));
  if (pose.streak > 0.02 && S.tip < ZC - 0.02) {
    items.push({ key: 'streak', id: 'lerro-primitiboa', mesh: streakStrip('w3d-streak', 0.13, 0.003), color: DC.streak, deep: darker(DC.streak), tissue: 'epithelium', opacity: clamp01(pose.streak * 2), outline: false });
    pts['lerro-primitiboa'] = [0.085, S.top(0.085, 0.42) + 0.006, 0.42];
  }
  if (pose.groove > 0.02 && S.tip < ZC - 0.02) {
    items.push({ key: 'groove', id: 'ildo-primitiboa', mesh: streakStrip('w3d-groove', 0.034, 0.005), color: DC.groove, deep: darker(DC.groove), tissue: 'epithelium', opacity: clamp01(pose.groove * 2), outline: false });
    pts['ildo-primitiboa'] = [0, S.top(0, 0.36) + 0.008, 0.36];
  }
  if (pose.node > 0.02) {
    const disc = (key: string, r0: number, r1: number, lift: number) =>
      cm(key, deps, () => grid(32, 4, (u, v) => {
        const a = u * Math.PI * 2;
        const r = lerp(r0, r1, v);
        const x = Math.cos(a) * r, z = Z_NODE + Math.sin(a) * r;
        return [x, Sq.top(x, z) + lift, z];
      }, [0, 10, 0]));
    items.push({ key: 'node', id: 'nodo-primitiboa', mesh: disc('w3d-node', 0.045, 0.13, 0.003), color: DC.streak, deep: darker(DC.streak), tissue: 'epithelium', opacity: clamp01(pose.node * 2), outline: false });
    items.push({ key: 'pit', id: 'hobitxo-primitiboa', mesh: disc('w3d-pit', 0, 0.045, 0.004), color: DC.groove, deep: darker(DC.groove, 0.6), tissue: 'epithelium', opacity: clamp01(pose.node * 2), outline: false });
    pts['nodo-primitiboa'] = [0.09, S.top(0.09, Z_NODE) + 0.006, Z_NODE];
    pts['hobitxo-primitiboa'] = [0, S.top(0, Z_NODE) + 0.006, Z_NODE];
  }

  // ———— the cut face: the layers behind, their cells on it ————
  const unit = UNIT();
  const gapC = (x: number) => S.gap(x, CUT_Z);
  const topC = (x: number) => S.top(x, CUT_Z);
  items.push({ key: 'face-epi', id: ectoId, groups: discGroups, mesh: face('w3d-face-epi', deps, (x) => Sq.gap(x, CUT_Z), (x) => Sq.top(x, CUT_Z)), color: darker(DC.epi, 0.3), deep: darker(DC.epi, 0.6), tissue: 'epithelium', outline: false });
  items.push({ key: 'face-hyp', id: hypoId, groups: discGroups, mesh: face('w3d-face-hyp', [], () => -HYP_T, () => 0), color: darker(DC.hypo, 0.3), deep: darker(DC.hypo, 0.6), tissue: 'epithelium', outline: false });

  const gl = ['gastrulazioa'];
  if (section) {
  // Epiblast columns (bottle cells in the groove lean in and narrow).
  const nEpi = Math.floor((2 * HW_CUT) / CW);
  const bot = clamp01(pose.bottle);
  for (let i = 0; i < nEpi; i++) {
    const x = -HW_CUT + (i + 0.5) * (2 * HW_CUT) / nEpi;
    const y0 = gapC(x) + 0.004, y1 = topC(x) - 0.004;
    const near = Math.exp(-((x / 0.06) ** 2)) * bot;
    const w = CW * 0.47 * (1 - 0.45 * near);
    const lean = -Math.sign(x) * 0.5 * near;
    items.push({ key: `epi-${i}`, id: ectoId, groups: [...discGroups, ...(near > 0.3 ? ['ildo-primitiboa'] : [])], mesh: unit, matrix: placed([x, (y0 + y1) / 2 - near * 0.01, CUT_Z], [w, (y1 - y0) / 2, 0.02], lean), color: DC.epi, deep: darker(DC.epi), tissue: 'epithelium' });
  }
  pts[ectoId] = [HW_CUT * 0.55, (gapC(HW_CUT * 0.55) + topC(HW_CUT * 0.55)) / 2, CUT_Z + 0.021];

  // The first wave: cells down to the hypoblast's level, in at the middle, pushing the hypoblast aside.
  const e = clamp01(pose.endo);
  const nSide = sumArr(e, N_E);
  const startY = (x: number) => gapC(x) + EPI_T * 0.35;
  for (const side of [1, -1]) {
    for (let m = 0; m < N_E; m++) {
      const a = arrival(e, m, N_E);
      if (a <= 0.001) continue;
      const slot = side * (sumArr(e, N_E, m + 1) + 0.5) * CH;
      const down = ss(0, 0.55, a), across = ss(0.45, 1, a);
      const x = lerp(side * 0.01, slot, across);
      const y = lerp(startY(0), -HYP_T / 2, down);
      const col = mixHex(DC.epi, DC.endo, ss(0.05, 0.45, a));
      const id = a > 0.5 ? 'endodermoa' : ectoId;
      items.push({ key: `en-${side}-${m}`, id, groups: [...gl, 'endodermoa'], mesh: unit, matrix: placed([x, y, CUT_Z], [CH * 0.47, a > 0.9 ? HYP_T * 0.5 : lerp(0.035, HYP_T * 0.5, down), 0.02]), color: col, deep: darker(col), tissue: 'epithelium' });
    }
  }
  if (e > 0.3) pts['endodermoa'] = [CH * 0.5 + (nSide - 0.5) * CH * 0.5, -HYP_T / 2, CUT_Z + 0.021];
  // Hypoblast cells, shifted out by the endoderm cells come in at the middle.
  const nHyp = Math.floor(HW_CUT / CH);
  let hypPt: V3 | null = null;
  for (const side of [1, -1]) {
    for (let j = 0; j < nHyp; j++) {
      const x = side * ((j + 0.5) * CH + nSide * CH);
      if (Math.abs(x) > HW_CUT - CH * 0.3) continue;
      items.push({ key: `hy-${side}-${j}`, id: hypoId, groups: discGroups, mesh: unit, matrix: placed([x, -HYP_T / 2, CUT_Z], [CH * 0.46, HYP_T * 0.5, 0.02]), color: DC.hypo, deep: darker(DC.hypo), tissue: 'epithelium' });
      if (side === -1 && !hypPt && Math.abs(x) > HW_CUT * 0.62) hypPt = [x, -HYP_T / 2, CUT_Z + 0.021];
    }
  }
  if (hypPt) pts['hipoblastoa'] = hypPt;

  // The second wave: star-shaped cells between the layers, spreading out from the streak.
  const mv = clamp01(pose.meso);
  const star = STAR();
  for (const side of [1, -1]) {
    for (let m = 0; m < N_M; m++) {
      const b = arrival(mv, m, N_M);
      if (b <= 0.001) continue;
      const target = side * (0.06 + (sumArr(mv, N_M, m + 1) + 0.5) * MESO_SP);
      const down = ss(0, 0.45, b), across = ss(0.35, 1, b);
      const x = lerp(side * 0.012, target, across);
      const yT = GAP * (0.5 + 0.18 * (hash(m * 7 + side) - 0.5));
      const y = lerp(startY(0), yT, down);
      const col = mixHex(DC.epi, DC.meso, ss(0.05, 0.4, b));
      const r = 0.026 + 0.006 * hash(m + 3);
      items.push({ key: `me-${side}-${m}`, id: b > 0.4 ? 'mesodermo-intraenbrionarioa' : ectoId, groups: [...gl, 'mesodermo-intraenbrionarioa', 'hiru-orriko-diskoa'], mesh: star, matrix: placed([x, y, CUT_Z], [r * 1.25, r * 0.8, 0.018], hash(m + 9) * 2), color: col, deep: darker(col), tissue: 'mesenchyme' });
      if (side === 1 && m === 0 && b > 0.6) pts['mesodermo-intraenbrionarioa'] = [x, y, CUT_Z + 0.02];
    }
  }
  if (e > 0.05 || mv > 0.05) pts['gastrulazioa'] = [0, startY(0) - 0.02, CUT_Z + 0.022];
  }

  // ———— the surface cells sliding to the midline (seen from above) ————
  const f = clamp01(pose.flow);
  if (f > 0.001) {
    FLOWERS.forEach((c, k) => {
      const pr = clamp01(f * 1.7 - c.d * 0.7);
      if (pr <= 0 || pr >= 1) return;
      const x0 = c.side * c.x * hw(c.z);
      const x = lerp(x0, 0, ss(0, 0.85, pr));
      const sink = ss(0.8, 1, pr);
      const y = S.top(x, c.z) + 0.012 - sink * 0.05;
      const r = 0.022 * (1 - 0.6 * sink);
      items.push({ key: `fl-${k}`, id: ectoId, groups: [...gl, 'ildo-primitiboa'], mesh: unit, matrix: placed([x, y, c.z], [r, r * 0.4, r * 1.3]), color: '#8fb2f6', deep: darker(DC.epi), tissue: 'epithelium', outline: false, calm: true });
    });
  }

  // ———— the amnion (cut near its edge) and the yolk sac ————
  const amn = (key: string, off: number, facing: (s: number) => V3) =>
    cm(key, deps, () => merge([1, -1].map((side) => grid(NU, 10, (u, v) => {
      const z = lerp(Z0, ZC, Math.sin((u * Math.PI) / 2) ** 0.7);
      return amnionPt(side, z, v * AMN_A, off, Sq.top);
    }, facing(side)))));
  items.push({ key: 'amn-in', id: 'amnios-barrunbea', groups: ['amnioblastoak'], mesh: amn('w3d-amn-in', 0, () => [0, 0.3, 0]), color: DC.amnion, deep: darker(DC.amnion), tissue: 'membrane', calm: true });
  items.push({ key: 'amn-out', id: 'enbrioi-kanpoko-mesodermoa', mesh: amn('w3d-amn-out', 0.02, (s) => [s * 10, 0.3, 0]), color: DC.extra, deep: darker(DC.extra), tissue: 'membrane', calm: true });
  const amnEdge = cm('w3d-amn-edge', deps, () => merge([1, -1].map((side) => grid(NU, 1, (u, v) => {
    const z = lerp(Z0, ZC, Math.sin((u * Math.PI) / 2) ** 0.7);
    return amnionPt(side, z, AMN_A, v * 0.02, Sq.top);
  }, [0, 10, 0]))));
  items.push({ key: 'amn-edge', id: 'amnios-barrunbea', groups: ['amnioblastoak'], mesh: amnEdge, color: '#f1eee8', deep: darker(DC.amnion), tissue: 'membrane', outline: false, calm: true });
  pts['amnios-barrunbea'] = amnionPt(-1, 0.05, AMN_A * 0.55, -0.004, S.top);

  items.push({ key: 'yolk-in', id: 'bitelo-zaku-sekundarioa', mesh: yolkWall('w3d-yolk-in', 1, [0, -0.3, 0]), color: DC.hypo, deep: darker(DC.hypo, 0.55), tissue: 'epithelium', calm: true });
  items.push({ key: 'yolk-out', id: 'enbrioi-kanpoko-mesodermoa', mesh: yolkWall('w3d-yolk-out', 1.03, [0, -10, 0]), color: DC.extra, deep: darker(DC.extra), tissue: 'membrane', calm: true });
  items.push({ key: 'yolk-cut', id: 'bitelo-zaku-sekundarioa', mesh: yolkCut(), color: DC.hypo, deep: darker(DC.hypo), tissue: 'epithelium', outline: false, calm: true });
  items.push({ key: 'yolk-cut-out', id: 'enbrioi-kanpoko-mesodermoa', mesh: yolkCutOut(), color: DC.extra, deep: darker(DC.extra), tissue: 'membrane', outline: false, calm: true });
  if (section) {
    const sY = Math.sqrt(1 - ((CUT_Z - 0.3) / L) ** 2);
    const a = Math.PI * 0.62;
    pts['bitelo-zaku-sekundarioa'] = [Math.cos(a) * W * sY * 0.995, -HYP_T - Math.sin(a) * YR * sY * 0.995, CUT_Z - 0.3];
    const s = Math.sqrt(1 - (CUT_Z / L) ** 2);
    const b = Math.PI * 0.22;
    pts['enbrioi-kanpoko-mesodermoa'] = [Math.cos(b) * W * s * 1.021, -HYP_T - Math.sin(b) * YR * s * 1.021, CUT_Z + 0.002];
  }
  // The disc as a whole: on its top, cranial and to the left (clear of the streak).
  pts[tri ? 'hiru-orriko-diskoa' : 'bi-orriko-diskoa'] = [-0.42, S.top(-0.42, -0.45) + 0.004, -0.45];
  void add;
  void mul;
  return { items, pts };
}
