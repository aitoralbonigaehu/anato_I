import { add, mix3, type V3 } from '@/lib/three-d/math';
import { curve3 } from '@/lib/three-d/mesh';
import type { Item3 } from '@/lib/three-d/scene';
import { blobParts, mixHex, tubeParts } from '@/components/scenes/week10/model3d';
import { bean, vessel, wallSlab, type VesselOptions } from '@/lib/three-d/organic';
import { T } from '@/components/scenes/week10/common';
import { C } from '@/lib/sim/palette';
import { G16 } from '@/components/scenes/week16/tones';

/**
 * Topic 15's posterior body wall seen from the front (the notes' figures of the three kidney systems and of
 * the kidneys' ascent): the intermediate mesoderm along both sides of the aorta, the pronephros at the neck,
 * the mesonephros in the thoracic–lumbar region with its duct (Wolff) down to the cloaca, the ureteric bud and
 * the metanephric blastema in the sacral region; later the definitive kidney climbing to the lumbar region,
 * the ureter lengthening, the suprarenal gland staying where it forms and the gonads going down.
 *
 * Axes as every model of topics 10–14: x towards the embryo's LEFT, y cranial, z ventral. Seen from the
 * front the embryo's left is on the viewer's right. The body is drawn straight (as the notes' figures).
 *
 * Colour = what it is, kept through topics 15 and 16 (the notes draw the mesonephric duct dark purple and the
 * nephrons pink): pronephros pink, mesonephric tubules orange, mesonephric (Wolff) duct dark purple, the
 * ureteric bud and everything it gives (ureter, pelvis, calyces, collecting tubules) lilac, the metanephric
 * blastema and the nephrons magenta-pink, endoderm yellow, intermediate mesoderm coral.
 */

export const UC = {
  inter: C.mesoIntermediate,
  interDeep: '#8a3020',
  pro: '#f472b6',
  proDeep: '#9d1f62',
  meso: '#fb923c',
  mesoDeep: '#9a4a0e',
  ridge: '#fcd2a8',
  ridgeDeep: '#a06a3a',
  wolff: '#7c3aed',
  wolffDeep: '#3b1580',
  bud: '#c4b5fd',
  budDeep: '#5b4aa8',
  blast: '#ec4899',
  blastDeep: '#8a1650',
  kidney: '#d9467a',
  kidneyDeep: '#6e1638',
  gonad: '#2dd4bf',
  /** Topic 16: the paramesonephric (Müller) duct and what it leaves (the notes draw its vestiges orange). */
  muller: '#f59e0b',
  mullerDeep: '#8a5200',
  germ: '#fde047',
  gonadDeep: '#0f6b60',
  adrenal: '#f5b041',
  adrenalDeep: '#8a5a10',
  aorta: '#dc2626',
  aortaDeep: '#7f1d1d',
  glom: '#ef4444',
  endo: T.endo,
  endoDeep: T.endoDeep,
  somite: C.mesoParaxial,
  neural: '#3a5fd9',
  skin: '#f0c9b4',
  skinDeep: '#a07060',
  /**
   * The posterior body wall the structures lie on and its cut: the urogenital system's one ground (topic 16's
   * palette, week16/tones.ts), light enough that an unlit part still stands out of it. The 3D layer shows a hex
   * about hex^2.2 darker: the old '#7d6660' read near black, and an unlit part on it was dark on dark.
   */
  wall: G16.wall,
  wallDeep: G16.wallDeep,
  wallCut: G16.cut,
  wallCutDeep: G16.cutDeep,
  /** A body cavity (the coelom on a section's cut face): a blue-grey recess, never a black hole. */
  cavity: G16.cavity,
  cavityDeep: G16.cavityDeep,
} as const;

export interface UroPose {
  /** Intermediate mesoderm cords along both sides (0..1). */
  im: number;
  /** Pronephros: nephrotomes → tubules (0..1), their lateral ends joined into the pronephric duct (0..1), gone cranial → caudal (0..1). */
  pro: number;
  proDuct: number;
  proGone: number;
  /** Mesonephros: the ridges and their tubules, cranial → caudal (0..1); its duct (Wolff) down to the cloaca (0..1); degenerating (0..1). */
  meso: number;
  wolff: number;
  mesoGone: number;
  /** The urogenital ridge splits: the gonadal ridge medially (0..1). */
  gonadal: number;
  /** Metanephros: the ureteric bud (0..1), the metanephric blastema (0..1), the definitive kidney (0..1). */
  bud: number;
  blast: number;
  kidney: number;
  /** The kidneys' ascent from the sacral to the lumbar region (0..1). */
  ascend: number;
  /** The suprarenal gland (0..1); the gonads going down (0..1). */
  adrenal: number;
  gonadDown: number;
  /** The cloaca → the bladder (0..1). */
  bladder: number;
  /** Topic 16: the paramesonephric (Müller) duct growing down (0..1), its caudal ends brought together at the sinus (0..1). */
  muller?: number;
  mullerJoin?: number;
  /** Topic 16: the primordial germ cells on their way from the yolk sac to the gonadal ridges (0..1). */
  germ?: number;
}

export const UP0: UroPose = { im: 1, pro: 0, proDuct: 0, proGone: 0, meso: 0, wolff: 0, mesoGone: 0, gonadal: 0, bud: 0, blast: 0, kidney: 0, ascend: 0, adrenal: 0, gonadDown: 0, bladder: 0, muller: 0, mullerJoin: 0, germ: 0 };

export interface UroOpts {
  /** The body glass, the somites, the neural tube (0..1). */
  body?: number;
  /**
   * The posterior body wall as a solid cut-away block the structures lie on (0..1, default 1): the vertebral
   * column's ridge in the midline, the gutters beside it where the kidneys lie, the somites' segments. It
   * replaces the see-through body glass (the somites stand out of it; the neural tube is inside it).
   */
  wall?: number;
  /** Hindgut, cloaca and allantois (0..1). */
  gut?: number;
  /** Glomeruli and their branches off the aorta (0..1). */
  glom?: number;
  /** The common iliac arteries (0..1). */
  iliac?: number;
  /** The yolk sac and its stalk (0..1, topic 16's germ cells). */
  yolk?: number;
  dim?: { ids: readonly string[]; k: number } | null;
  /**
   * Where the mesonephric duct and the ureter end, when another model draws the cloaca and the bladder (the
   * study room's whole-topic map places the pelvis model there): each side's opening point. Default: the
   * wall model's own cloaca.
   */
  sink?: { wolff?: (s: number) => V3; ureter?: (s: number) => V3 };
  /** The wall's own colours (topic 16 draws all its grounds in one lighter tone); default `UC`'s. */
  tone?: { wall: string; wallDeep: string; cut: string; cutDeep: string };
}

const clamp01 = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const darker = (c: string) => mixHex(c, '#000000', 0.55);
const L = (kps: readonly V3[], n = 20) => curve3(kps as V3[], n);
/** The wall is drawn 1.55× wider than it is (as the notes' figures): every sided point goes through X. */
const XS = 1.55;
const X = (s: number, p: V3): V3 => [s * p[0] * XS, p[1], p[2]];
/** 0 → 1 as x goes a → b (smooth). */
const ss = (a: number, b: number, x: number) => {
  const u = clamp01((x - a) / (b - a));
  return u * u * (3 - 2 * u);
};

/**
 * The posterior wall's front surface (z at x, y): the vertebral column's ridge in the midline (the aorta lies on
 * it), the paravertebral gutters where the kidneys lie, the lateral wall curving forward.
 */
const wallFront = (x: number, y: number) => {
  const ax = Math.abs(x);
  const ridge = 0.3 * Math.exp(-((x / 0.6) ** 2));
  const gutter = -0.26 * Math.exp(-(((ax - 1.55) / 0.55) ** 2));
  const side = 0.42 * ss(1.95, 2.7, ax);
  // The ends curve back a little (the block is cut out of a curved embryo).
  const ends = -0.18 * (ss(3.6, 4.8, y) + ss(-4.2, -5.3, y));
  return -1.0 + ridge + gutter + side + ends;
};
const WALL = () => wallSlab({ key: 'uro-wall-v2', x: [-3.8, 3.8], y: [-5.35, 4.75], back: -1.75, front: wallFront, nx: 70, ny: 80 });

/** Levels (y) of the regions along the posterior wall. */
export const LV = { neck: 3.0, thorax: 1.0, lumbar: -1.2, sacral: -3.5, cloaca: -4.75 } as const;
/** The pronephric units' levels: the last one just above the top of the mesonephric duct (y 2.25), which the pronephric duct runs on into. */
const PRO_Y = Array.from({ length: 8 }, (_, i) => 3.8 - i * 0.2);
const MESO_Y = Array.from({ length: 12 }, (_, i) => 2.0 - i * 0.4);
const IM_X = 0.8;
/** The pronephric duct's line (the tubules' lateral ends), straight on into the mesonephric duct below. */
const PRO_DX = 1.08;
const WOLFF_X = 1.1;

/** The mesonephric duct of one side: down the ridge's lateral edge, then medially into the cloaca. */
export const wolffLine = (s: number) => L([X(s, [WOLFF_X, 2.25, -0.42]), X(s, [WOLFF_X, 0.0, -0.4]), X(s, [WOLFF_X, -2.8, -0.38]), X(s, [0.92, -3.85, -0.12]), X(s, [0.42, -4.55, 0.15])], 40);
/** The same duct ending at a given opening (the study room's map, where the pelvis model draws the cloaca). */
const wolffTo = (s: number, end: V3) => L([X(s, [WOLFF_X, 2.25, -0.42]), X(s, [WOLFF_X, 0.0, -0.4]), X(s, [WOLFF_X, -2.8, -0.38]), X(s, [0.92, -3.85, -0.12]), end], 40);
/** The ascent's stages at which the kidney takes a new artery (the first from the common iliac). */
const RENAL_LEVELS = [0, 0.45, 1];
/** The kidney's centre during the ascent. */
export const kidneyAt = (s: number, a: number): V3 => mix3(X(s, [0.95, -3.4, -0.82]), X(s, [1.08, -0.7, -0.95]), a);
export const gonadAt = (s: number, down: number): V3 => mix3(X(s, [0.5, -0.5, -0.12]), X(s, [0.62, -3.7, -0.05]), down);

export interface UroModel {
  items: Item3[];
  pts: Record<string, V3>;
}

export function uroModel(pose: UroPose, o: UroOpts = {}): UroModel {
  const items: Item3[] = [];
  const pts: Record<string, V3> = {};
  const dim = o.dim;
  const fade = (id: string, groups?: readonly string[]) => (!dim || dim.k <= 0.001 || dim.ids.includes(id) || (groups ?? []).some((g) => dim.ids.includes(g)) ? 1 : 1 - 0.78 * dim.k);
  const tube = (key: string, id: string | undefined, line: V3[], color: string, r: number | ((u: number) => number), op = 1, extra: Partial<Item3> = {}, sides = 12) => {
    if (op <= 0.01 || line.length < 2) return;
    items.push({ key, id, ...tubeParts(line, { radius: typeof r === 'number' ? () => r : r, ref: [0, 0, 1], sides, capStart: true, capEnd: true }), color, deep: darker(color), tissue: 'epithelium', opacity: op * (id ? fade(id, extra.groups) : 1), ...extra });
  };
  const ball = (key: string, id: string | undefined, c: V3, r: V3, color: string, op = 1, extra: Partial<Item3> = {}, rings = 10, sides = 14) => {
    if (op <= 0.01) return;
    items.push({ key, id, ...blobParts({ center: c, radii: r, rings, sides }), color, deep: darker(color), tissue: 'epithelium', opacity: op * (id ? fade(id, extra.groups) : 1), ...extra });
  };
  // An organic duct (lib/three-d/organic): a radius profile, grown by arc length (g), its growing tip leading.
  const vess = (key: string, id: string | undefined, line: V3[], color: string, prof: VesselOptions, g = 1, op = 1, extra: Partial<Item3> = {}) => {
    if (op <= 0.01) return;
    const parts = vessel(line, prof, g);
    if (!parts) return;
    items.push({ key, id, ...parts, color, deep: darker(color), tissue: 'epithelium', opacity: op * (id ? fade(id, extra.groups) : 1), ...extra });
  };

  // ———— context: the posterior wall (or the body glass), the neural tube and somites, the aorta ————
  const body = o.body ?? 1;
  const wall = (o.wall ?? 1) * body;
  if (wall > 0.01) {
    const { surface, cut } = WALL();
    items.push({ key: 'wall', ...surface, color: o.tone?.wall ?? UC.wall, deep: o.tone?.wallDeep ?? UC.wallDeep, tissue: 'membrane', opacity: wall, quiet: true, outline: false, ground: true });
    items.push({ key: 'wallcut', ...cut, color: o.tone?.cut ?? UC.wallCut, deep: o.tone?.cutDeep ?? UC.wallCutDeep, tissue: 'mesenchyme', opacity: wall, quiet: true, outline: true, ground: true });
  }
  if (body > 0.01) {
    if (wall < 0.99) {
      ball('body', undefined, [0, -0.35, -0.25], [2.75, 5.3, 1.45], UC.skin, 0.09 * body * (1 - wall), { tissue: 'skin', outline: false, quiet: true, deep: UC.skinDeep }, 16, 22);
      tube('neural', 'hodi-neurala', L([[0, 4.4, -1.35], [0, 0, -1.4], [0, -4.3, -1.35]], 20), UC.neural, 0.15, 0.45 * body * (1 - wall), { quiet: true, outline: false });
    }
    pts['hodi-neurala'] = [0.12, 3.3, -1.35];
    // In front of the wall the somites stand out of it, solid (through the glass they were see-through).
    for (let i = 0; i < 24; i++) {
      const y = 4.05 - i * 0.37;
      for (const s of [-1, 1]) ball(`som${i}${s}`, 'somitak', X(s, [0.42, y, -1.05]), [0.19, 0.14, 0.2], UC.somite, lerp(0.42, 1, wall) * body, { quiet: true, outline: false, tissue: 'mesenchyme' }, 8, 10);
    }
    pts['somitak'] = [0.5, 3.3, -0.88];
  }
  // The aorta down the midline, in front of the vertebral level; its two common iliac arteries at the sacral level.
  const AO = L([[0, 4.3, -0.62], [0, 1.0, -0.62], [0, -1.8, -0.64], [0, -3.15, -0.62]], 30);
  tube('aorta', 'aorta-dortsalak', AO, UC.aorta, 0.14, 1, { tissue: 'vessel' });
  pts['aorta-dortsalak'] = [0, 1.6, -0.5];
  const il = o.iliac ?? 0;
  for (const s of [-1, 1]) tube(`iliac${s}`, 'arteria-iliako-primitiboak', L([[0, -3.1, -0.62], X(s, [0.5, -3.6, -0.6]), X(s, [1.05, -4.5, -0.45]), X(s, [1.25, -5.1, -0.3])], 14), UC.aorta, 0.1, il, { tissue: 'vessel' });
  if (il > 0.01) pts['arteria-iliako-primitiboak'] = X(1, [0.62, -3.75, -0.55]);

  // ———— the hindgut, the cloaca → bladder, the allantois ————
  const gut = o.gut ?? 1;
  const bl = clamp01(pose.bladder);
  if (gut > 0.01) {
    tube('hindgut', 'atzeko-hestea', L([[0, -2.9, 0.15], [0, -3.9, 0.12], [0, -4.6, 0.0]], 12), UC.endo, 0.15, 0.55 * gut, { quiet: true });
    pts['atzeko-hestea'] = [0.12, -3.3, 0.18];
    ball('cloaca', bl > 0.5 ? 'gernu-maskuria' : 'kloaka', [0, lerp(-4.75, -4.35, bl), lerp(0.22, 0.5, bl)], [lerp(0.45, 0.42, bl), lerp(0.38, 0.55, bl), lerp(0.42, 0.38, bl)], UC.endo, 0.85 * gut, { groups: ['kloaka'], deep: UC.endoDeep });
    pts['kloaka'] = [0.42, -4.75, 0.3];
    pts['gernu-maskuria'] = [0.4, -4.3, 0.55];
    tube('allantois', 'alantoidea', L([[0, lerp(-4.5, -3.9, bl), 0.55], [0, -3.7, 1.25], [0, -2.7, 1.55]], 12), UC.endo, 0.08, 0.7 * gut, { deep: UC.endoDeep });
    pts['alantoidea'] = [0.08, -3.3, 1.45];
  }

  // ———— the intermediate mesoderm: a cord on each side of the aorta, neck to sacrum ————
  if (pose.im > 0.01)
    for (const s of [-1, 1]) tube(`im${s}`, 'bitarteko-mesodermoa', L([X(s, [IM_X, 4.1, -0.52]), X(s, [IM_X, 0, -0.52]), X(s, [IM_X, -4.2, -0.52])], 24), UC.inter, 0.12, 0.55 * pose.im, { tissue: 'mesenchyme', outline: false });
  pts['bitarteko-mesodermoa'] = X(1, [IM_X, -1.6, -0.45]);

  // ———— pronephros: 7–10 pairs of nephrotomes at the neck → tubules joined laterally into the pronephric duct ————
  const pro = clamp01(pose.pro);
  const proGone = clamp01(pose.proGone);
  /** A unit is gone (0..1) as the front passes its level: the cranial ones first. */
  const unitGone = (i: number) => ss(i / PRO_Y.length - 0.02, (i + 1.6) / PRO_Y.length, proGone);
  if (pro > 0.01) {
    PRO_Y.forEach((y, i) => {
      // A degenerating unit shrinks as it fades (on the light wall a see-through unit alone read as a dark ghost).
      const gone = unitGone(i);
      // Each unit grows out of the cord (solid soon, so it is seen and pointed at as itself, not the cord).
      const grow = ss(i * 0.06, i * 0.06 + 0.35, pro);
      const op = (1 - ss(0.35, 1, gone)) * ss(0, 0.25, grow);
      if (op <= 0.01) return;
      const k = (1 - 0.55 * gone) * lerp(0.45, 1, grow);
      const tub = ss(0.35, 0.85, pro);
      for (const s of [-1, 1]) {
        // The nephrotome: a cell cluster that hollows into a vesicle; it stays a bulge in the middle of the
        // tubule it elongates into (wider than the tubule, so it is seen and pointed at as itself).
        ball(`neph${i}${s}`, 'nefrotomak', X(s, [IM_X, y, -0.45]), [0.15 * k, 0.11 * k, 0.13 * k], UC.pro, op, { groups: ['pronefrosa'] }, 10, 12);
        // The medial end opens towards the coelom (a small funnel: the nephrostome), the lateral end runs on to the duct.
        if (tub > 0.01) vess(`ptub${i}${s}`, 'hodixka-pronefrikoak', L([X(s, [IM_X, y, -0.5]), X(s, [0.62, y - 0.02, -0.28]), X(s, [0.52, y - 0.04, -0.08])], 8), UC.pro, { r0: 0.05 * k, r1: 0.04 * k, flare: 0.4, cup: 0.7 * tub, cupLen: 0.1, bulb: 0.5 * (1 - tub), sides: 8, n: 10 }, tub, op, { groups: ['pronefrosa'] });
        if (tub > 0.01) vess(`plat${i}${s}`, 'hodixka-pronefrikoak', L([X(s, [IM_X, y, -0.5]), X(s, [PRO_DX, y, -0.48])], 6), UC.pro, { r0: 0.05 * k, r1: 0.042 * k, flare: 0.4, bulb: 0.5 * (1 - tub), sides: 8, n: 8 }, tub, op, { groups: ['pronefrosa'] });
      }
    });
    // The names point at what is left: below the gone front (the cranial units go first), going down with it.
    const yAt = (i: number) => PRO_Y[0] - Math.min(7, i) * (PRO_Y[0] - PRO_Y[1]);
    // The first unit still standing, and one `k` below it.
    const first = PRO_Y.findIndex((_, i) => unitGone(i) < 0.6);
    const live = (min: number, k: number) => yAt(Math.max(min, (first < 0 ? 7 : first) + k));
    // Each name on its own part of a unit still standing: the tubule's lateral run at the top, the nephrotome's
    // bulge lower down (their lines do not cross the duct's, between them), the unit.
    pts['hodixka-pronefrikoak'] = X(1, [0.97, live(3, 0), -0.48]);
    pts['nefrotomak'] = X(1, [IM_X, live(2, 2), -0.36]);
    pts['pronefrosa'] = X(1, [IM_X, live(4, 1), -0.36]);
  }
  if (pose.proDuct > 0.01) {
    // The lateral ends of the tubules join one to the next, cranial → caudal: the longitudinal pronephric duct,
    // running on caudally into the top of the mesonephric (Wolff) duct. Cranially it goes with its units.
    const topLeft = PRO_Y.findIndex((_, i) => unitGone(i) < 0.6);
    const yTop = topLeft < 0 ? PRO_Y[7] : PRO_Y[topLeft] + 0.06;
    const op = 1 - ss(0.82, 1, proGone);
    for (const s of [-1, 1]) {
      const line = L([X(s, [PRO_DX, PRO_Y[0] + 0.06, -0.48]), X(s, [PRO_DX, 3.0, -0.48]), X(s, [PRO_DX + 0.01, PRO_Y[7], -0.46]), X(s, [WOLFF_X, 2.25, -0.42])], 30);
      const keep = line.filter((q) => q[1] <= yTop);
      if (keep.length >= 2) vess(`pduct${s}`, 'hodi-pronefrikoa', keep, UC.pro, { r0: 0.065, r1: 0.06, bulb: 0.45 * (1 - ss(0.85, 1, pose.proDuct)), sides: 12, n: 24 }, pose.proDuct, op, { groups: ['pronefrosa'] });
    }
    // On the duct between two units (not at a tubule's end, where the name would land on the tubule).
    const mid = Math.min(6, Math.max(topLeft < 0 ? 6 : topLeft, 4));
    pts['hodi-pronefrikoa'] = X(1, [PRO_DX, (PRO_Y[mid] + PRO_Y[mid + 1]) / 2, -0.44]);
  }

  // ———— mesonephros: the nephrogenic cords (urogenital ridges), their tubules, glomeruli and duct ————
  const meso = clamp01(pose.meso);
  const gonadal = clamp01(pose.gonadal);
  if (meso > 0.01) {
    for (const s of [-1, 1]) {
      // The ridge bulging into the coelom; with the gonadal ridge apart it is the urinary ridge.
      const g = ss(0, 0.3, meso);
      ball(`ridge${s}`, 'mesonefrosa', X(s, [0.86, -0.4, -0.3]), [lerp(0.12, 0.34, g) * (1 - 0.15 * gonadal), lerp(1.2, 2.55, g) * (1 - 0.3 * clamp01(pose.mesoGone)), lerp(0.14, 0.4, g)], UC.ridge, 0.3 * (1 - 0.6 * clamp01(pose.mesoGone)), { groups: ['kordoi-nefrogenoa', 'gandor-urogenitala', 'gernu-gandorra'], outline: false, deep: UC.ridgeDeep, tissue: 'mesenchyme' }, 14, 18);
      MESO_Y.forEach((y, j) => {
        const show = ss(j / MESO_Y.length, (j + 2) / MESO_Y.length, meso);
        // Degeneration: the cranial tubules first; the caudal few stay (for the male genital ducts).
        const gone = j < 9 ? ss(j / 12, (j + 3) / 12, pose.mesoGone) : 0;
        const op = show * (1 - gone);
        if (op <= 0.01) return;
        const lat = X(s, [WOLFF_X - 0.04, y, -0.4]);
        const cup = X(s, [0.63, y + 0.02, -0.3]);
        // An S-shaped tubule, a little different at each level (tissue, not a stamped pattern), its medial end
        // opening into Bowman's cup round the glomerulus; it grows from the duct medially as the mesonephros forms.
        const w = Math.sin(j * 2.17 + s) * 0.05, v = Math.cos(j * 1.37) * 0.04;
        const tub = L([lat, X(s, [1.0 + v, y + 0.11 + w, -0.2]), X(s, [0.87, y - 0.07 - w, -0.12 + v]), X(s, [0.75 - v, y + 0.09, -0.26]), cup], 16);
        vess(`mtub${j}${s}`, 'hodixka-mesonefrikoak', tub, UC.meso, { r0: 0.052, r1: 0.045, flare: 0.5, flareLen: 0.08, cup: 0.9, cupLen: 0.1, sides: 9, n: 18 }, ss(0, 0.7, show), ss(0, 0.2, show) * (1 - gone), { groups: ['mesonefrosa'] });
        // Bowman's capsule round the glomerulus (a cup), the glomerulus inside it from the aorta.
        ball(`mcap${j}${s}`, 'kapsula-glomerularra', add(cup, X(s, [-0.05, 0, 0])), [0.1, 0.1, 0.1], UC.meso, 0.55 * op, { groups: ['mesonefrosa', 'korpuskulua'], thin: 0.6 }, 8, 10);
        const gl = o.glom ?? 1;
        if (gl > 0.01) {
          ball(`mglo${j}${s}`, 'glomeruluak', add(cup, X(s, [-0.06, 0, 0])), [0.065, 0.065, 0.065], UC.glom, op * gl, { groups: ['korpuskulua'], tissue: 'vessel' }, 8, 10);
          tube(`mbr${j}${s}`, 'glomeruluak', L([[0, y, -0.6], X(s, [0.3, y, -0.45]), add(cup, X(s, [-0.1, 0, 0]))], 8), UC.aorta, 0.025, op * gl, { tissue: 'vessel', groups: ['korpuskulua'] }, 6);
        }
      });
    }
    pts['mesonefrosa'] = X(1, [1.12, -1.2, -0.12]);
    pts['kordoi-nefrogenoa'] = pts['mesonefrosa'];
    pts['gandor-urogenitala'] = X(1, [1.0, 0.3, -0.05]);
    pts['gernu-gandorra'] = X(1, [1.14, -0.9, -0.15]);
    pts['hodixka-mesonefrikoak'] = X(1, [0.86, MESO_Y[3] - 0.05, -0.15]);
    pts['kapsula-glomerularra'] = X(1, [0.6, MESO_Y[5], -0.22]);
    pts['glomeruluak'] = X(1, [0.4, MESO_Y[6], -0.42]);
    pts['korpuskulua'] = pts['kapsula-glomerularra'];
  }
  if (pose.wolff > 0.01)
    for (const s of [-1, 1]) {
      const line = o.sink?.wolff ? wolffTo(s, o.sink.wolff(s)) : wolffLine(s);
      // Growing caudally to the cloaca: its tip leads, a little swollen, and it widens where it opens into the cloaca.
      vess(`wolff${s}`, 'hodi-mesonefrikoa', line, UC.wolff, { r0: 0.068, r1: 0.06, bulb: 0.4 * (1 - ss(0.9, 1, pose.wolff)), bulbLen: 0.25, cup: 0.5 * ss(0.95, 1, pose.wolff), cupLen: 0.25, sides: 12, n: 40 }, pose.wolff, 1, { deep: UC.wolffDeep });
      // Named high on its course, between two tubules (lower down it met the metanephros' name and blastema).
      if (s > 0) pts['hodi-mesonefrikoa'] = line.reduce((a, b) => (Math.abs(b[1] - (MESO_Y[4] + MESO_Y[5]) / 2) < Math.abs(a[1] - (MESO_Y[4] + MESO_Y[5]) / 2) ? b : a));
    }

  // The gonadal ridge: medial to the urinary ridge (the genital part of the urogenital ridge); later the gonads go down.
  if (gonadal > 0.01) {
    const down = clamp01(pose.gonadDown);
    for (const s of [-1, 1]) {
      const c = gonadAt(s, down);
      ball(`gonad${s}`, down > 0.3 ? 'gonadak' : 'gonada-gandorra', c, [0.15 * gonadal, lerp(1.05, 0.42, down) * gonadal, 0.2 * gonadal], UC.gonad, 0.95, { groups: ['gonadak', 'gonada-gandorra', 'gandor-urogenitala'], deep: UC.gonadDeep });
      if (s > 0) {
        pts['gonada-gandorra'] = add(c, [0.02, 0.2, 0.18]);
        pts['gonadak'] = add(c, [0.04, 0, 0.18]);
      }
    }
  }

  // ———— metanephros: the ureteric bud from the mesonephric duct, the metanephric blastema capping it ————
  const asc = clamp01(pose.ascend);
  const kid = clamp01(pose.kidney);
  for (const s of [-1, 1]) {
    const K = kidneyAt(s, asc);
    const root = X(s, [0.84, -3.95, -0.16]);
    if (pose.bud > 0.01) {
      // Before the kidney: the bud from the duct up into the blastema. After: the ureter from the hilum down to the bladder.
      const hilum = add(K, X(s, [-0.28, -0.05, 0.08]));
      const end = o.sink?.ureter ? o.sink.ureter(s) : mix3(root, X(s, [0.32, -4.15, 0.32]), bl);
      const budLine = L([root, X(s, [0.9, -3.75, -0.5]), add(kidneyAt(s, 0), X(s, [-0.05, -0.1, 0.05]))], 12);
      const ureter = L([hilum, add(mix3(hilum, end, 0.5), X(s, [0.05, 0, -0.1])), end], 20);
      const id = kid < 0.5 ? 'ureter-kimua' : 'ureterra';
      // The bud: out of the duct (flared root), its tip the ampulla that pushes into the blastema. The ureter:
      // widening into the pelvis at the hilum, narrow down to the bladder.
      if (kid < 0.5) vess(`bud${s}`, id, budLine, UC.bud, { r0: 0.06, r1: 0.065, flare: 0.5, bulb: 0.9, bulbLen: 0.22, sides: 12, n: 16 }, pose.bud, 1, { groups: ['ureter-kimua', 'sistema-biltzailea'], deep: UC.budDeep });
      else vess(`bud${s}`, id, ureter, UC.bud, { r0: 0.11, r1: 0.05, flare: 0.8, flareLen: 0.25, sides: 12, n: 22 }, 1, 1, { groups: ['ureter-kimua', 'sistema-biltzailea'], deep: UC.budDeep });
      if (s > 0) {
        pts['ureter-kimua'] = budLine[6];
        pts['ureterra'] = ureter[12];
      }
    }
    if (pose.blast > 0.01 || kid > 0.01) {
      // The blastema cap, then the bean-shaped kidney (its size grows with the nephrons).
      const r: V3 = [lerp(0.24, 0.32, kid), lerp(0.24, 0.56, kid), lerp(0.22, 0.25, kid)];
      const id = kid > 0.5 ? 'giltzurruna' : 'blastema-metanefrikoa';
      // A bean once it is a kidney: its hilum faces forward at first and turns medially as it climbs (the kidneys
      // rotate 90° during the ascent).
      const rr = r.map((v) => v * Math.max(0.3, clamp01(pose.blast + kid))) as unknown as V3;
      const turn = (Math.PI / 2) * asc;
      const hil: V3 = [-s * Math.sin(turn), 0, Math.cos(turn)];
      items.push({ key: `kid${s}`, id, ...bean({ center: K, radii: rr, rings: 16, sides: 22, hilum: hil, dent: 0.3 * ss(0.3, 1, kid), lobes: 0.03 * ss(0.5, 1, kid) }), color: kid > 0.5 ? UC.kidney : UC.blast, deep: kid > 0.5 ? UC.kidneyDeep : UC.blastDeep, tissue: 'epithelium', opacity: 0.92 * fade(id, ['metanefrosa', 'blastema-metanefrikoa']), groups: ['metanefrosa', 'blastema-metanefrikoa'] });
      if (s > 0) {
        pts['blastema-metanefrikoa'] = add(K, [0.22, 0.05, 0.12]);
        pts['giltzurruna'] = add(K, [0.25, 0.15, 0.1]);
        pts['metanefrosa'] = pts['blastema-metanefrikoa'];
      }
      // Its arteries (notes: "on the way they take new renal arteries"): the first from the common iliac, below
      // the bifurcation; as the kidney climbs, a new one sprouts from the aorta at each level it reaches and the
      // one below withers, left behind. Each reaches the kidney while it serves it.
      if (kid > 0.5) {
        const il = o.iliac ?? 0;
        const hilumAt = (a: number) => add(kidneyAt(s, a), X(s, [-0.24, 0.05, 0.02]));
        let named: V3 | null = null;
        RENAL_LEVELS.forEach((la, i) => {
          const last = i === RENAL_LEVELS.length - 1;
          const on = i === 0 ? 1 : ss(la - 0.3, la - 0.08, asc);
          const off = last ? 0 : ss(la + 0.12, la + 0.42, asc);
          const vis = on * (1 - off) * ss(0.5, 0.8, kid);
          if (vis <= 0.01) return;
          const ay = kidneyAt(s, la)[1] + 0.05;
          const from: V3 = i === 0 ? mix3([0, -3.1, -0.62], X(s, [0.5, -3.6, -0.6]), il) : [0, ay, -0.62];
          // Attached to the kidney while it serves it; withering, it stays where the kidney was.
          const to = mix3(add(K, X(s, [-0.24, 0.05, 0.02])), hilumAt(la), off);
          const mid = mix3(from, to, 0.5);
          tube(`renal${s}${i}`, 'giltzurrun-arteriak', L([from, add(mid, X(s, [0, 0, -0.1])), to], 10), UC.aorta, 0.045 * (1 - 0.6 * off), vis, { tissue: 'vessel' }, 8);
          if (on > 0.5 && off < 0.5) named = add(mid, X(s, [0, 0, -0.08]));
        });
        if (s > 0 && named) pts['giltzurrun-arteriak'] = named;
        // Where it has been: faint ghosts of the kidney at the levels it has left (gone once the climb is told).
        const ghostK = ss(0.05, 0.25, asc) * (1 - ss(0, 0.6, pose.gonadDown));
        if (ghostK > 0.01)
          for (const g of [0, 0.5]) {
            const gk = ghostK * ss(g + 0.12, g + 0.3, asc);
            if (gk <= 0.01) continue;
            items.push({ key: `kidghost${s}${g}`, ...bean({ center: kidneyAt(s, g), radii: r, rings: 12, sides: 16, hilum: X(s, [-1, 0, 0.6]), dent: 0.3, lobes: 0 }), color: mixHex(UC.kidney, '#ffffff', 0.35), deep: UC.kidneyDeep, tissue: 'epithelium', opacity: 0.2 * gk, outline: false, quiet: true });
          }
      }
    }
    // The suprarenal gland: where it forms (it does not move), the kidney climbs up under it.
    if (pose.adrenal > 0.01) {
      const A = X(s, [0.98, 0.15, -0.9]);
      ball(`adr${s}`, 'giltzurrun-gaineko-guruinak', A, [0.27 * pose.adrenal, 0.22 * pose.adrenal, 0.2 * pose.adrenal], UC.adrenal, 0.95, { deep: UC.adrenalDeep });
      if (s > 0) pts['giltzurrun-gaineko-guruinak'] = add(A, [0.22, 0.12, 0.1]);
    }
  }
  // ———— topic 16: the paramesonephric (Müller) duct, lateral to the mesonephric duct, then across it to the midline ————
  const mu = clamp01(pose.muller ?? 0);
  if (mu > 0.01)
    for (const s of [-1, 1]) {
      const line = mullerLine(s, clamp01(pose.mullerJoin ?? 0));
      // Its cranial end a funnel open to the coelom (the root, flared), its caudal tip leading as it grows down.
      vess(`muller${s}`, 'hodi-paramesonefrikoa', line, UC.muller, { r0: 0.06, r1: 0.058, flare: 0.9, flareLen: 0.12, bulb: 0.45 * (1 - ss(0.9, 1, mu)), bulbLen: 0.22, sides: 12, n: 40 }, mu, 1, { deep: UC.mullerDeep });
      // Its cranial end opens into the coelom: a small funnel.
      ball(`mfun${s}`, 'hodi-paramesonefrikoa', line[0], [0.11, 0.09, 0.11], UC.muller, ss(0, 0.2, mu), { deep: UC.mullerDeep, thin: 0.4 }, 8, 10);
      if (s > 0) {
        pts['hodi-paramesonefrikoa'] = line[10];
        pts['muller-sarrera'] = add(line[0], [0.12, 0.12, 0.1]);
      }
    }
  const tub = ss(0.4, 1, pose.mullerJoin ?? 0) * ss(0.6, 1, mu);
  if (tub > 0.01) {
    // The paramesonephric tubercle: the small elevation on the sinus's back wall where the two ducts end together.
    ball('mtub', 'tuberkulu-paramesonefrikoa', [0, -4.38, 0.02], [0.2 * tub, 0.1 * tub, 0.12 * tub], mixHex(UC.endo, UC.muller, 0.35), 1, { deep: UC.endoDeep }, 8, 12);
    pts['tuberkulu-paramesonefrikoa'] = [0.22, -4.42, 0.12];
  }

  // ———— topic 16: the yolk sac (ventral, its stalk to the gut) and the germ cells' way to the gonadal ridges ————
  const yolk = o.yolk ?? 0;
  if (yolk > 0.01) {
    tube('yolkstalk', 'hodi-onfalomesenterikoa', L([[0, -2.1, 0.5], [0, -2.5, 1.3], [0, -2.9, 1.9]], 10), UC.endo, 0.07, 0.7 * yolk, { deep: UC.endoDeep });
    ball('yolk', 'bitelo-zaku-sekundarioa', [0, -3.35, 2.35], [0.62, 0.6, 0.6], UC.endo, 0.55 * yolk, { deep: UC.endoDeep, outline: false });
    pts['bitelo-zaku-sekundarioa'] = [0.5, -3.1, 2.6];
    pts['hodi-onfalomesenterikoa'] = [0.1, -2.5, 1.3];
  }
  const germ = pose.germ ?? 0;
  if (germ > 0.001)
    for (const s of [-1, 1]) {
      for (let k = 0; k < 7; k++) {
        // Each cell starts a little later; they bunch at the ridge as they arrive.
        const p = germAt(s, germ, k);
        const j: V3 = [Math.sin(k * 2.3 + s) * 0.06, Math.cos(k * 1.9) * 0.07, Math.sin(k * 3.1) * 0.05];
        ball(`germ${s}${k}`, 'hasierako-hozi-zelulak', add(p, j), [0.075, 0.075, 0.075], UC.germ, 1, { tissue: 'vessel' }, 6, 8);
      }
      if (s > 0) {
        pts['hasierako-hozi-zelulak'] = add(germAt(s, germ, 3), [0.1, 0.1, 0.12]);
      }
    }
  return { items, pts };
}

/** The paramesonephric duct of one side: from its coelomic opening at the top of the mesonephros, down lateral to the
 * mesonephric duct, across it ventrally and medially to the sinus's back wall (`join`: the two ends side by side). */
export const mullerLine = (s: number, join: number) =>
  L([X(s, [1.3, 2.45, -0.18]), X(s, [1.3, 0.2, -0.15]), X(s, [1.24, -2.4, -0.1]), X(s, [1.0, -3.45, 0.12]), X(s, [lerp(0.4, 0.12, join), -4.05, 0.12]), X(s, [lerp(0.25, 0.05, join), -4.32, 0.04])], 40);

/** The germ cells' way: the yolk sac's wall near the allantois → the hindgut's wall → the dorsal mesentery → the gonadal ridge. */
const germPath = (s: number) => L([[0, -3.0, 1.85], [0, -3.75, 0.85], [0, -3.85, 0.32], [0, -3.2, 0.05], [0, -2.0, -0.2], [0, -1.2, -0.38], X(s, [0.25, -0.75, -0.3]), X(s, [0.5, -0.55, -0.12])], 40);

const germRoutes = [germPath(-1), germPath(1)];
function germAt(s: number, progress: number, cell: number): V3 {
  const path = germRoutes[s > 0 ? 1 : 0];
  const u = clamp01(progress * 1.35 - cell * 0.05) * (path.length - 1);
  const i = Math.min(Math.floor(u), path.length - 2);
  return mix3(path[i], path[i + 1], u - i);
}

/** Follow the middle of the cohort, just like its label. */
export function germTrail(s: number, progress: number): V3[] {
  const path = germRoutes[s > 0 ? 1 : 0];
  const end = Math.ceil(clamp01(progress * 1.35 - 0.15) * (path.length - 1));
  return [...path.slice(0, end), germAt(s, progress, 3)];
}
