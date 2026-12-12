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
  /** 0..1: read across the cells left above. They stay in place. */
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
  const front = 0.12 + nMeso * MESO_SP;
  const opening = GAP * ss(0.18, 0.31, p.meso);
  const dist = (x: number, z: number) => Math.hypot(x, Math.max(0, tip - z) * 1.5, Math.max(0, z - Z_TAIL) * 1.5);
  const gap = (x: number, z: number) => opening * ss(0, 1, (front - dist(x, z)) / 0.1 + 0.5);
  const top = (x: number, z: number) => gap(x, z) + EPI_T + ridge(x, z) - groove(x, z) + bump(x, z) - pit(x, z);
  return { tip, inStreak, gap, top };
}

// ———————————————————————————— the cells in the section ————————————————————————————

const CW = 0.046;
const CH = 0.052;
const N_E = 12;
const N_M = 8;
const HW_CUT = hw(CUT_Z);
const MESO_SP = (HW_CUT - 0.12) / N_M;
/** Arrival of the side's m-th cell of a wave (0..1), staggered through the wave's 0..1. */
const arrival = (v: number, m: number, n: number) => ss(0, 1, v * (n + 0.8) - m);
// Reserve the start of the second wave for following its leading pair
// to the groove and down. Only then do the remaining cells fan out.
// The first pair takes an entire beat to enter, giving students time to
// follow it. The later pairs then replace most of the lower row.
const endoArrival = (v: number, m: number) => m === 0
  ? ss(0, 0.19, v)
  : arrival((v - 0.19) / 0.81, m - 1, N_E - 1);

const mesoArrival = (v: number, m: number) => m === 0
  ? ss(0.22, 0.46, v)
  : arrival((v - 0.46) / 0.54, m - 1, N_M - 1);
const mesoArrived = (v: number, from = 0) => {
  let s = 0;
  for (let m = from; m < N_M; m++) s += mesoArrival(v, m);
  return s;
};
// A descending cell only displaces its neighbour as it enters the lower row.
// The same front controls the tissue boundary and all the older cells.
const insertion = (a: number) => ss(0.18, 0.74, a);
const inserted = (e: number, from = 0) => {
  let count = 0;
  for (let m = from; m < N_E; m++) count += insertion(endoArrival(e, m));
  return count;
};

/** The surface cells that slide to the midline (seen from above): start x share, z, delay. */
const FLOWERS = Array.from({ length: 18 }, (_, k) => ({
  side: k % 2 ? 1 : -1,
  x: 0.32 + 0.5 * hash(k + 1),
  z: lerp(0.12, CUT_Z - 0.04, hash(k + 21)),
  d: hash(k + 41),
}));

// ———————————————————————————— meshes ————————————————————————————

const UNIT = () => cachedMesh('w3d-unit', [], () => blob({ center: [0, 0, 0], radii: [1, 1, 1], rings: 8, sides: 12 }));
// Concentric rings on the section itself. The nuclear profile and cytoplasm
// share the same triangles, picking id and highlight. Only the cut face has it.
const sectionCell = (column: boolean, variant: number) => cachedMesh('w3d-section-cell', [+column, variant], () => {
  const yN = column ? -0.15 + 0.09 * (variant - 1) : 0;
  const rings = [0, 0.36, 0.46, 0.53, 0.8, 0.95, 1, 0.95, 0];
  const shade = [0.91, 0.62, 0.48, 1.24, 1.12, 0.97, 0.8, 0.65, 0.65];
  const mesh = grid(rings.length - 1, 16, (u, v) => {
    const i = Math.round(u * (rings.length - 1)), r = rings[i];
    const a = 2 * Math.PI * v;
    const x = Math.cos(a), y = Math.sin(a);
    // An ovoid nucleus surrounded by a rounded, closely packed cell outline.
    const edge = ss(0.46, 1, r);
    const square = (x ** 4 + y ** 4) ** -0.25;
    const z = i > 6 ? -0.25 : Math.sqrt(1 - r ** 4);
    return [r * x * lerp(1, square, edge),
      yN * (1 - edge) + r * y * lerp(column ? 0.64 : 0.91, square, edge), z];
  }, [0, 0, 4]);
  const tint = new Float32Array(mesh.pos.length);
  for (let i = 0; i < tint.length; i += 3) {
    const level = shade[Math.floor(i / (17 * 3))];
    tint.fill(level, i, i + 3);
  }
  return { ...mesh, tint, rest: mesh.pos };
});
// Apical constriction narrows the neck while the basal part widens.
const bottleCell = (amount: number) => {
  const k = Math.round(amount * 32) / 32;
  return cachedMesh('w3d-bottle', [k], () => grid(14, 12, (u, v) => {
    const h = Math.PI * (u - 0.5), y = Math.sin(h);
    const radius = Math.cos(h) * (1 + k * (0.29 - 0.97 * ss(-0.25, 0.44, y)));
    return [radius * Math.cos(v * Math.PI * 2), y, radius * Math.sin(v * Math.PI * 2)];
  }, [-4, 0, 0]));
};
// A stellate migrating cell. The nucleus stays ovoid as thin, unequal
// processes extend from the cytoplasm. The section through it faces +z.
const stellate = (spread: number, variant: number) => {
  const k = q(spread, 12);
  return cachedMesh('w3d-migrating', [k, variant], () => {
    const rings = [0, 0.25, 0.39, 0.47, 0.61, 0.8, 0.95, 1, 0.86, 0.5, 0];
    const z = [1.01, 1, 0.94, 0.9, 0.79, 0.55, 0.29, 0, -0.49, -0.85, -1];
    const tone = [0.72, 0.56, 0.45, 1.12, 1.04, 0.98, 1.12, 1.27, 0.9, 0.75, 0.72];
    const sides = 24;
    const tint = new Float32Array(rings.length * (sides + 1) * 3);
    const mesh = grid(rings.length - 1, sides, (u, v) => {
      const row = Math.round(u * (rings.length - 1));
      const a = v * 2 * Math.PI;
      const r = rings[row];
      const soft = ss(0.39, 1, r) * k;
      const phase = a * (4 + variant % 2) + 0.68 * Math.sin(3 * a + variant) + 0.28 * Math.sin(a);
      const arm = (0.5 + 0.5 * Math.cos(phase)) ** 3;
      const ext = lerp(1, 0.74 + (0.61 + 0.18 * Math.sin(2 * a + variant)) * arm, soft);
      const j = (row * (sides + 1) + Math.round(v * sides)) * 3;
      tint[j] = tone[row];
      tint[j + 1] = tone[row] * (row <= 2 ? 0.76 : 1.25);
      tint[j + 2] = tone[row] * (row <= 2 ? 1.81 : 1.35);
      return [r * Math.cos(a) * ext, r * Math.sin(a) * ext * 0.98, z[row] * (1 - 0.58 * soft * arm)];
    }, [0, 0, 4]);
    return { ...mesh, tint, rest: mesh.pos };
  });
};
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

const NV = 48;
const Z0 = -L;
// Keep the same rows on the sheet, rim and amnion. Moving the section
// trims only the last row, so an apical profile never swims along the disc.
const rowsToCut = () => Math.ceil((ZC - Z0) / (CW / 2));
const rowZ = (u: number) => u === 1 ? ZC : Z0 + Math.round(u * rowsToCut()) * CW / 2;
// Low relief on one continuous sheet. Stagger the apical centres, with
// closer sampling at the midline to resolve the groove and the nodal pit.
const epithelium = (deps: number[], top: (x: number, z: number) => number) =>
  cm('w3d-epi-top', deps, () => {
    const rows = rowsToCut(), cols = 96;
    const tint = new Float32Array((rows + 1) * (cols + 1) * 3);
    const mesh = grid(rows, cols, (u, v) => {
      const i = Math.round(u * rows), j = Math.round(v * cols);
      const index = i * (cols + 1) + j;
      const centre = i % 2 === 0 && (j + i / 2) % 2 === 0;
      const ux = v * 2 - 1;
      const baseZ = rowZ(u);
      const interior = ss(0.08, 0.23, Math.abs(ux)) * ss(1, 0.91, Math.abs(ux)) * ss(L, L - 0.16, Math.abs(baseZ));
      const z = baseZ + ss(0, CW / 2, ZC - baseZ) * interior * 0.008 * (hash(index) - 0.5);
      const x = hw(z) * (ux * (0.48 + 0.52 * ss(0, 0.28, Math.abs(ux))) +
        interior * 0.009 * (hash(index + 71) - 0.5));
      const height = centre ? 0.0019 + hash(index + 231) * 0.001 : 0;
      const light = 1 + interior * (centre ? 0.13 : -0.062);
      tint.fill(light, index * 3, index * 3 + 3);
      return [x, top(x, z) + height * interior, z];
    }, [0, 10, 0]);
    return { ...mesh, tint, rest: mesh.pos };
  });
/** A surface over the disc (z from the cranial pole to the cut, x across), lifted by f. */
const sheet = (key: string, deps: number[], f: (x: number, z: number) => number, face: number) =>
  cm(key, deps, () =>
    grid(rowsToCut(), NV, (u, v) => {
      const z = rowZ(u);
      const x = lerp(-1, 1, v) * hw(z);
      return [x, f(x, z), z];
    }, [0, face * 10, 0]),
  );
/** The disc's side edge, both sides, between two heights. */
const rim = (key: string, deps: number[], y0: (x: number, z: number) => number, y1: (x: number, z: number) => number) =>
  cm(key, deps, () =>
    merge([1, -1].map((s) =>
      grid(rowsToCut(), 2, (u, v) => {
        const z = rowZ(u);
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
    grid(rowsToCut(), 40, (u, v) => {
      const z = rowZ(u);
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
  const ectoId = pose.ecto > 0 ? 'ektodermoa' : 'epiblastoa';
  const tri = pose.meso > 0.3;
  const discGroups = [tri ? 'hiru-orriko-diskoa' : 'bi-orriko-diskoa'];
  const hypoId = 'hipoblastoa';

  // ———— the layers beyond the cut ————
  const qs = { ...pose, streak: deps[0], groove: deps[1], node: deps[2], meso: deps[3] / 1 };
  const Sq = shapeOf(qs as DiscPose);
  items.push({ key: 'epi-top', id: ectoId, groups: discGroups, mesh: epithelium(deps, Sq.top), color: DC.epiTop, deep: darker(DC.epi, 0.4), tissue: 'epithelium', calm: true });
  items.push({ key: 'epi-rim', id: ectoId, groups: discGroups, mesh: rim('w3d-epi-rim', deps, Sq.gap, Sq.top), color: DC.epi, deep: darker(DC.epi), tissue: 'epithelium' });
  items.push({ key: 'hyp-rim', id: hypoId, groups: discGroups, mesh: rim('w3d-hyp-rim', [], () => -HYP_T, () => 0), color: DC.hypo, deep: darker(DC.hypo), tissue: 'epithelium' });
  items.push({ key: 'hyp-bottom', id: hypoId, groups: discGroups, mesh: sheet('w3d-hyp-bot', [], () => -HYP_T, -1), color: DC.hypo, deep: darker(DC.hypo), tissue: 'epithelium', outline: false });
  if (pose.meso > 0.01) items.push({ key: 'meso-rim', id: 'mesodermo-intraenbrionarioa', groups: ['hiru-orriko-diskoa'], mesh: rim('w3d-meso-rim', deps, () => 0, (x, z) => Math.max(0.0005, Sq.gap(x, z))), color: DC.meso, deep: darker(DC.meso), tissue: 'mesenchyme' });

  // The streak, its groove, the node and its pit as their own surfaces just over the top (to light and point at).
  const streakStrip = (key: string, half: number, lift: number) =>
    cm(key, deps, () => grid(64, 24, (u, v) => {
      const z = lerp(Math.max(Sq.tip - 0.04, Z_NODE + 0.02), Math.min(ZC, Z_TAIL + 0.08), u);
      const taper = 0.35 + 0.65 * Sq.inStreak(z);
      const x = lerp(-half, half, v) * taper;
      return [x, Sq.top(x, z) + lift, z];
    }, [0, 10, 0]));
  if (pose.streak > 0.02 && S.tip < ZC - 0.02) {
    items.push({ key: 'streak', id: 'lerro-primitiboa', mesh: streakStrip('w3d-streak', 0.13, 0.005), color: DC.streak, deep: darker(DC.streak, 0.35), tissue: 'epithelium', opacity: clamp01(pose.streak * 2), outline: false, calm: true });
    pts['lerro-primitiboa'] = [0.085, S.top(0.085, 0.42) + 0.006, 0.42];
  }
  if (pose.groove > 0.02 && S.tip < ZC - 0.02) {
    items.push({ key: 'groove', id: 'ildo-primitiboa', mesh: streakStrip('w3d-groove', 0.034, 0.008), color: DC.groove, deep: darker(DC.groove), tissue: 'epithelium', opacity: clamp01(pose.groove * 2), outline: false, calm: true });
    pts['ildo-primitiboa'] = [0, S.top(0, 0.36) + 0.008, 0.36];
  }
  if (pose.node > 0.02) {
    const disc = (key: string, r0: number, r1: number, lift: number) =>
      cm(key, deps, () => grid(48, 9, (u, v) => {
        const a = u * Math.PI * 2;
        const r = lerp(r0, r1, v);
        const x = Math.cos(a) * r, z = Z_NODE + Math.sin(a) * r;
        return [x, Sq.top(x, z) + lift, z];
      }, [0, 10, 0]));
    items.push({ key: 'node', id: 'nodo-primitiboa', mesh: disc('w3d-node', 0.045, 0.13, 0.006), color: DC.streak, deep: darker(DC.streak), tissue: 'epithelium', opacity: clamp01(pose.node * 2), outline: false, calm: true });
    items.push({ key: 'pit', id: 'hobitxo-primitiboa', mesh: disc('w3d-pit', 0, 0.045, 0.01), color: DC.groove, deep: darker(DC.groove, 0.6), tissue: 'epithelium', opacity: clamp01(pose.node * 2), outline: false, calm: true });
    pts['nodo-primitiboa'] = [0.09, S.top(0.09, Z_NODE) + 0.006, Z_NODE];
    pts['hobitxo-primitiboa'] = [0, S.top(0, Z_NODE) + 0.006, Z_NODE];
  }

  // A line on the uncut surface shows exactly where the transverse
  // section will be taken. Its projected curve follows the real groove.
  if (pose.node > 0.6 && !section) {
    for (let i = 0; i <= 32; i++) {
      const x = (i / 16 - 1) * HW_CUT;
      pts['cut-guide-' + i] = [x, S.top(x, CUT_Z) + 0.012, CUT_Z];
    }
  }

  // ———— the cut face: the layers behind, their cells on it ————
  const unit = UNIT();
  const gapC = (x: number) => S.gap(x, CUT_Z);
  const topC = (x: number) => S.top(x, CUT_Z);
  items.push({ key: 'face-epi', id: ectoId, groups: discGroups, mesh: face('w3d-face-epi', deps, (x) => Sq.gap(x, ZC), (x) => Sq.top(x, ZC)), color: darker(DC.epi, 0.3), deep: darker(DC.epi, 0.6), tissue: 'epithelium', outline: false });
  const e = clamp01(pose.endo);
  const nSide = inserted(e);
  const front = section ? q(nSide * CH, 500) : 0;
  // Split the cut surface at the cell boundary. The original uninterrupted
  // hypoblast behind the yellow cells could still be picked at the midline.
  const lower = (key: string, id: string, x0: number, x1: number, color: string) => {
    items.push({ key, id, groups: discGroups, mesh: face('w3d-' + key, [front], () => -HYP_T, () => 0, x0, x1),
      color: darker(color, 0.3), deep: darker(color, 0.6), tissue: 'epithelium', outline: false });
  };
  if (front > 0) {
    lower('face-hyp-left', hypoId, -hw(ZC), -front, DC.hypo);
    lower('face-endo', 'endodermoa', -front, front, DC.endo);
  }
  lower('face-hyp', hypoId, front || -hw(ZC), hw(ZC), DC.hypo);

  const gl = ['gastrulazioa'];
  if (section) {
  // Epiblast columns (bottle cells in the groove lean in and narrow).
  const nEpi = Math.floor((2 * HW_CUT) / CW);
  const bot = clamp01(pose.bottle);
  // Follow the apical edge on either side of the groove. A light passes
  // over the stationary columns, leaving their colour and shape intact.
  const scan = lerp(0.12, HW_CUT - 2 * CW, clamp01(pose.ecto));
  const light = ss(0, 0.08, pose.ecto) * (1 - ss(0.92, 1, pose.ecto));
  if (pose.ecto > 0) {
    for (const side of [-1, 1]) {
      const edge = (x: number): V3 => [side * x, topC(side * x) - 0.015, CUT_Z + 0.021];
      pts[`ecto-start-${side}`] = edge(0.12);
      pts[`ecto-cursor-${side}`] = edge(scan);
    }
  }
  for (let i = 0; i < nEpi; i++) {
    const x = -HW_CUT + (i + 0.5) * (2 * HW_CUT) / nEpi;
    const y0 = gapC(x) + 0.004, y1 = topC(x) - 0.004;
    const near = Math.exp(-((x / 0.06) ** 2)) * bot;
    const highlight = light * (1 - ss(0.02, 0.1, Math.abs(Math.abs(x) - scan)));
    const w = CW * 0.47 * (1 - 0.14 * near);
    const lean = -Math.sign(x) * 0.5 * near;
    items.push({
      key: `epi-${i}`, id: ectoId, instanceGroup: ectoId, groups: [...discGroups, ...(near > 0.3 ? ['ildo-primitiboa'] : [])],
      mesh: near > 0.03 ? bottleCell(near) : sectionCell(true, Math.floor(hash(i) * 3)),
      matrix: placed([x, (y0 + y1) / 2 - near * 0.01, CUT_Z], [w, (y1 - y0) / 2, 0.02], lean),
      color: mixHex('#87bcff', '#c7e4ff', Math.max(near, highlight)), deep: darker(DC.epi, 0.27),
      tissue: 'epithelium', calm: true, outline: false,
    });
  }
  pts[ectoId] = [HW_CUT * 0.55, (gapC(HW_CUT * 0.55) + topC(HW_CUT * 0.55)) / 2, CUT_Z + 0.021];

  // Each cell keeps its key through the surface, bottle, descent and insertion.
  // The trailing cells approach as the preceding pair leaves the groove.
  const startY = (x: number) => gapC(x) + EPI_T * 0.35;
  pts['streak-entry'] = [0, topC(0), CUT_Z + 0.021];
  const mv = clamp01(pose.meso);
  for (const wave of ['endo', 'meso'] as const) {
    const meso = wave === 'meso';
    const fate = meso ? 'mesodermo-intraenbrionarioa' : 'endodermoa';
    const progress = (m: number) => meso ? mesoArrival(mv, m) : endoArrival(e, m);
    for (let m = 0; m < (meso ? N_M : N_E); m++) {
      const a = progress(m);
      const approach = m > 0 ? progress(m - 1) : meso ? ss(0, 0.22, mv) : ss(0, 0.45, pose.flow);
      if (a === 0 && approach === 0) break;
      const down = ss(0, 0.62, a);
      const across = ss(0.38, 1, a);
      const bottle = ss(0.75, 1, approach) * (1 - down);
      const slot = meso ? 0.06 + (mesoArrived(mv, m + 1) + 0.5) * MESO_SP : (inserted(e, m + 1) + 0.5) * CH;
      const x0 = m === 0 ? 0.39 : 0.22;
      const x = lerp(lerp(x0, 0.024, approach), slot, across);
      // Avoid a long grey transition that reads as hypoblast on the cut.
      const col = mixHex('#a2c6ff', DC[wave], ss(0.18, 0.38, a));
      const r = 0.026 + 0.006 * hash(m + 3);
      const spread = meso ? across : 0;
      const mesh = bottle > 0 ? bottleCell(bottle) : spread > 0 ? stellate(spread, m % 3) : !meso && a === 1 ? sectionCell(false, 0) : unit;
      for (const side of [1, -1]) {
        const target = meso ? GAP * (0.5 + 0.18 * (hash(m * 7 + side) - 0.5)) : -HYP_T / 2;
        const y = lerp(topC(x) + 0.006 - 0.063 * ss(0.75, 1, approach), target, down);
        const z = CUT_Z + 0.022 * (1 - across);
        const radii: V3 = [lerp(CH * 0.47 - 0.005 * bottle, r * 1.18, spread),
          lerp(0.017 + 0.042 * bottle, meso ? r * 0.91 : HYP_T / 2, down), 0.02];
        const point: V3 = [side * x, y, z + 0.021];
        if (m === 0) {
          pts[`${wave}-front-${side}`] = point;
          pts[`${wave}-origin-${side}`] = [side * x0, EPI_T + 0.006, CUT_Z + 0.043];
          if (meso && side === 1 && a > 0.6) pts[fate] = point;
        }
        items.push({
          key: `${meso ? 'me' : 'en'}-${side}-${m}`, id: a > 0.5 ? fate : ectoId, instanceGroup: wave,
          groups: meso ? [...gl, fate, 'hiru-orriko-diskoa'] : [...gl, fate],
          mesh, matrix: placed([side * x, y, z], radii, spread * (hash(m + 9) - 0.5) * 1.1),
          color: col, deep: darker(col, 0.32), tissue: spread > 0 ? 'mesenchyme' : 'epithelium',
          calm: true, outline: a < 0.4,
          opacity: a > 0 ? 1 : ss(0, 0.08, approach),
        });
      }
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
      if (j === 0) {
        pts[`hypo-start-${side}`] = [side * CH / 2, -HYP_T / 2, CUT_Z + 0.021];
        pts[`hypo-front-${side}`] = [x, -HYP_T / 2, CUT_Z + 0.021];
      }
      items.push({ key: `hy-${side}-${j}`, id: hypoId, instanceGroup: hypoId, groups: discGroups, mesh: sectionCell(false, 0), matrix: placed([x, -HYP_T / 2, CUT_Z], [CH * 0.46, HYP_T * 0.5, 0.02]), color: DC.hypo, deep: darker(DC.hypo, 0.28), tissue: 'epithelium', calm: true, outline: false });
      if (side === -1 && j === 0) hypPt = [x, -HYP_T / 2, CUT_Z + 0.021];
    }
  }
  if (hypPt) pts['hipoblastoa'] = hypPt;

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
      items.push({ key: `fl-${k}`, id: ectoId, instanceGroup: ectoId, groups: [...gl, 'ildo-primitiboa'], mesh: unit, matrix: placed([x, y, c.z], [r, r * 0.4, r * 1.3]), color: '#8fb2f6', deep: darker(DC.epi), tissue: 'epithelium', outline: false, calm: true });
    });
  }

  // ———— the amnion (cut near its edge) and the yolk sac ————
  const amn = (key: string, off: number, facing: (s: number) => V3) =>
    cm(key, deps, () => merge([1, -1].map((side) => grid(rowsToCut(), 10, (u, v) => {
      const z = rowZ(u);
      return amnionPt(side, z, v * AMN_A, off, Sq.top);
    }, facing(side)))));
  items.push({ key: 'amn-in', id: 'amnios-barrunbea', groups: ['amnioblastoak'], mesh: amn('w3d-amn-in', 0, () => [0, 0.3, 0]), color: DC.amnion, deep: darker(DC.amnion), tissue: 'membrane', calm: true });
  items.push({ key: 'amn-out', id: 'enbrioi-kanpoko-mesodermoa', mesh: amn('w3d-amn-out', 0.02, (s) => [s * 10, 0.3, 0]), color: DC.extra, deep: darker(DC.extra), tissue: 'membrane', calm: true });
  const amnEdge = cm('w3d-amn-edge', deps, () => merge([1, -1].map((side) => grid(rowsToCut(), 1, (u, v) => {
    const z = rowZ(u);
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
