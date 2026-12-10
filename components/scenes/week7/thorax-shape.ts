import { lerp, type Pt } from '@/components/kit';
import { morph, offset, resample, spline } from './common';

/**
 * The outlines of topic 7's transverse section of the thorax (notes 2.2), as numbers: the 2D section (Thorax.tsx) draws
 * them and the 3D trunk (trunk-model.ts) raises them, so both views are the same drawing. Dorsal at the top.
 */

export const BODY = spline(
  [
    [500, 50], [640, 62], [742, 116], [792, 214], [798, 330], [774, 440], [706, 530], [604, 580], [500, 590], [396, 580], [294, 530], [226, 440],
    [202, 330], [208, 214], [258, 116], [360, 62],
  ],
  8,
  true,
);

/** Inner wall of the thoracic cavity, left half: from the ventral midline round to the dorsal midline. */
const WALL_L = spline(
  [[500, 560], [420, 550], [340, 514], [284, 450], [260, 362], [270, 278], [306, 212], [366, 186], [424, 200], [458, 228], [500, 236]],
  10,
);
export const WALL_L_R = resample(WALL_L, 241);
export const mirror = (p: Pt): Pt => [1000 - p[0], p[1]];
export const WALL = [...WALL_L, ...[...WALL_L].reverse().slice(1, -1).map(mirror)];
/** Point and stretch of the left wall between fractions u0..u1 (0 = ventral midline, 1 = dorsal midline). */
export const wallAt = (u: number): Pt => WALL_L_R[Math.round(Math.max(0, Math.min(1, u)) * 240)];
export const wallCut = (u0: number, u1: number): Pt[] => {
  const a = Math.round(u0 * 240);
  const b = Math.round(u1 * 240);
  return a <= b ? WALL_L_R.slice(a, b + 1) : WALL_L_R.slice(b, a + 1).reverse();
};

/** Mesenchyme round the oesophagus (dorsal midline), where the membranes fuse. */
export const MEDIA = spline([[452, 228], [500, 238], [548, 228], [552, 280], [536, 322], [500, 336], [464, 322], [448, 280]], 8, true);
export const ESO: Pt = [500, 272];
export const FUSE: Pt = [500, 338];
export const AORTA: Pt = [500, 206];
export const HEART: Pt = [500, 444];

// Left lung (viewer's left), key shapes: bud, growing lobe, crescent round the pericardium.
const LUNG_A = spline([[470, 264], [458, 268], [452, 280], [458, 292], [472, 294], [480, 282]], 6, true);
const LUNG_B = spline([[456, 246], [410, 222], [352, 232], [314, 268], [312, 302], [350, 318], [410, 314], [446, 298], [462, 274]], 6, true);
const LUNG_C = spline(
  [[448, 236], [392, 196], [318, 214], [278, 278], [272, 362], [292, 446], [342, 508], [404, 534], [394, 488], [380, 440], [384, 394], [414, 356], [446, 330], [454, 284]],
  6,
  true,
);

/** The lung once it fills its pleural cavity (the cavity is then a virtual space). */
const LUNG_D = spline(
  [[446, 234], [390, 192], [314, 208], [272, 276], [266, 362], [290, 450], [344, 514], [414, 544], [406, 500], [398, 452], [400, 404], [424, 368], [452, 338], [452, 284]],
  6,
  true,
);

function area(pts: readonly Pt[]) {
  let s = 0;
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i];
    const b = pts[(i + 1) % pts.length];
    s += a[0] * b[1] - b[0] * a[1];
  }
  return s / 2;
}

/** A closed outline moved inward by d. */
export function inset(pts: Pt[], d: number): Pt[] {
  const a = offset(pts, d, true);
  return Math.abs(area(a)) < Math.abs(area(pts)) ? a : offset(pts, -d, true);
}

/** A closed outline moved outward by d. */
export function outset(pts: Pt[], d: number): Pt[] {
  const a = offset(pts, d, true);
  return Math.abs(area(a)) > Math.abs(area(pts)) ? a : offset(pts, -d, true);
}

export interface Geo {
  base: Pt;
  tip: Pt;
  mem: Pt[];
  peri: Pt[];
  pleura: Pt[];
  lung: Pt[];
}

/** How far the section has grown: each 0..1. */
export interface Growth {
  /** The lungs: bud → lobe, then lobe → crescent round the pericardium. */
  g1: number;
  g2: number;
  /** The membranes: there, how far in towards the midline, and how far forward their bases have been carried. */
  m: number;
  p: number;
  d: number;
  /** The cavities closing to virtual spaces. */
  virt: number;
}

/** Section geometry for the left half (the right is its mirror). */
export function thoraxAt({ g1, g2, p, d, virt }: Growth): Geo & { ub: number } {
  const ub = lerp(0.46, 0.105, d);
  const base = wallAt(ub);
  // The membrane: from its base on the wall to its tip, which reaches the oesophageal mesenchyme (FUSE).
  const start: Pt = [base[0] + 18, base[1] - 4];
  const tip: Pt = [lerp(start[0], FUSE[0], p), lerp(start[1], FUSE[1], p)];
  const mid0: Pt = [(base[0] + tip[0]) / 2, (base[1] + tip[1]) / 2 + 8];
  const mid: Pt = [lerp(mid0[0], 408, d), lerp(mid0[1], 432, d)];
  const mem = spline([base, mid, tip], 14);
  // Pericardial region: both membranes + the ventral wall between their bases.
  const memR = mem.map(mirror);
  // Round the ventral wall: right base → ventral midline → left base (one pass, no doubling back).
  const peri = [...mem, ...[...memR].reverse(), ...wallCut(ub, 0).map(mirror).slice(1), ...wallCut(0, ub).slice(1, -1)];
  // Left pleural region: wall from the base round to the dorsal midline, the mediastinum, the membrane back.
  const pleura = [...wallCut(ub, 1), ...resample(MEDIA, 60).filter((q) => q[0] <= 500 && q[1] > 236).reverse(), ...[...mem].reverse()];
  const lung0 = g2 > 0 ? morph(LUNG_B, LUNG_C, g2, 80) : morph(LUNG_A, LUNG_B, g1, 80);
  const lung = virt > 0 ? morph(lung0, LUNG_D, virt, 80) : lung0;
  return { base, tip, mem, peri, pleura, lung, ub };
}

/** Outline of the ventricles cut across: a rounded oval with the interventricular groove underneath. */
export function heartPts(s: number): Pt[] {
  const [x, y] = HEART;
  return Array.from({ length: 36 }, (_, k) => {
    const a = (k / 36) * Math.PI * 2;
    const groove = 7 * Math.exp(-((a - 1.75) ** 2) / 0.02) + 4 * Math.exp(-((a - 4.6) ** 2) / 0.03);
    const r = 1 - groove / 60;
    return [x + Math.cos(a) * 66 * s * r, y + 4 * s + Math.sin(a) * 54 * s * r] as Pt;
  });
}
/**
 * The membrane as the fold it is (the notes' "tolestura pleuroperikardikoa"): an outline round its centre
 * line that starts inside the body wall, flares where it leaves the wall and ends in a rounded tip. Filled
 * with the wall's own tissue, and with the cavity lining run round it, it reads as the wall folding in.
 */
export function foldPts(mem: Pt[], extra = 0, root = 18): Pt[] {
  const base = mem[0];
  const nx = mem[1][0] - base[0];
  const ny = mem[1][1] - base[1];
  const L = Math.hypot(nx, ny) || 1;
  const c = resample([[base[0] - (nx / L) * root, base[1] - (ny / L) * root], ...mem], 40);
  const hw = (q: Pt) => 7 + extra + 10 * Math.exp(-((q[0] - base[0]) ** 2 + (q[1] - base[1]) ** 2) / (2 * 13 * 13));
  const norm = (i: number): Pt => {
    const a = c[Math.max(0, i - 1)];
    const b = c[Math.min(c.length - 1, i + 1)];
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l];
  };
  const left = c.map((q, i) => [q[0] + norm(i)[0] * hw(q), q[1] + norm(i)[1] * hw(q)] as Pt);
  const right = c.map((q, i) => [q[0] - norm(i)[0] * hw(q), q[1] - norm(i)[1] * hw(q)] as Pt);
  const T = c[c.length - 1];
  const n = norm(c.length - 1);
  const d: Pt = [n[1], -n[0]];
  const r = hw(T);
  const cap = Array.from({ length: 9 }, (_, k) => {
    const f = (k / 8) * Math.PI;
    return [T[0] + (n[0] * Math.cos(f) + d[0] * Math.sin(f)) * r, T[1] + (n[1] * Math.cos(f) + d[1] * Math.sin(f)) * r] as Pt;
  });
  return [...left, ...cap.slice(1, -1), ...right.reverse()];
}

export const along = (pts: Pt[], u: number): Pt => resample(pts, 101)[Math.round(u * 100)];

export function inside(pts: readonly Pt[], [x, y]: Pt) {
  let c = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const [xi, yi] = pts[i];
    const [xj, yj] = pts[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
}
