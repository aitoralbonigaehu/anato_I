import type { V3 } from '@/lib/three-d/math';
import { curve3, type Mesh } from '@/lib/three-d/mesh';
import { cachedBlob, cachedMesh } from '@/lib/three-d/mesh-cache';
import { mergeParts, resample, vessel, type Parts } from '@/lib/three-d/organic';
import type { F2 } from '@/lib/three-d/profile';
import { polygon2 } from '@/lib/three-d/sdf';
import type { Clip3, Item3 } from '@/lib/three-d/scene';
import { blobParts, mixHex, routeLength, vesselRouteOf } from '@/components/scenes/week10/model3d';
import { add3, cellsOf, clamp01, cross3, l3, lerp, norm3, onPlane, planeSlab, putter, q, seg, ss, type Basis, type Dim } from './kit';
import { C23 } from './tones';

/**
 * Topic 21 (the ear), section 2: the RIGHT otic vesicle becoming the membranous labyrinth, in 3D.
 *
 * Frame 'trunk' (x the body's left = medial for this right ear, y cranial, z ventral); about 1 mm per unit for the
 * grown labyrinth (the vesicle is drawn at the same size: the stages' sizes are not to scale). Lateral is −x.
 *
 * - `form`: 0 the otic vesicle (22nd–24th day); 1 the 28th–29th day: the endolymphatic appendage grown from its
 *   dorsal end, the vesicle divided into a utricular part (dorsal) and a saccular part (ventral); 2 the 30th–31st
 *   day: the utricle and the saccule, the narrow utriculosaccular duct between them, the endolymphatic duct and,
 *   at its end, the endolymphatic sac (2.1/p7).
 * - `coch`: the cochlear duct grown out of the saccule's lower end (6th week) and coiled two and a half turns round
 *   one axis by the 8th week (2.1.1/p3), joined to the saccule by the saccular-cochlear duct (0..1).
 * - `canal`: the semicircular canals (2.1.2/p3–p4): 0..1 flat evaginations grow out of the utricle; 1..2 their walls
 *   come together in the middle (a thin fused sheet) while the rims stay hollow tubes; 2..3 the fused sheet
 *   degenerates from the middle out, leaving three canals: anterior (superior), posterior and lateral, at right
 *   angles, the first two sharing a common crus. `amp` the ampulla at one end of each.
 * - `bony` the bony labyrinth round the membranous one (translucent); `lymph` endolymph inside (pale blue cores
 *   through the membranous walls) and perilymph between the two labyrinths (pale yellow).
 * - `gang`: 0..1 the stato-acoustic ganglion gathering on the medial side (neural crest cells and cells leaving the
 *   vesicle's medial wall, `flow` moving them); 1..2 it divides: the vestibular ganglion (balance) and the spiral
 *   ganglion (hearing, along the cochlea's axis). `nerve` the vestibular and cochlear nerves joining as the VIII.
 */

export interface LabPose {
  form: number;
  coch: number;
  canal: number;
  amp: number;
  bony: number;
  lymph: number;
  /** The membranous walls see-through without the fluid (to show the ganglion and nerves behind them), 0..1. */
  see: number;
  gang: number;
  nerve: number;
  flow: number;
  /** Perilymph between the two labyrinths (0..1); endolymph drained through the duct into the sac (0..1 shows). */
  peri: number;
  drain: number;
  /** The maculae: one on the utricle's floor, one on the saccule's wall (0..1). */
  mac: number;
  /** The membranous parts tinted by origin: utricular part teal, saccular part violet (0..1, from `form` 1 on). */
  parts: number;
}
export const LAB0: LabPose = { form: 0, coch: 0, canal: 0, amp: 0, bony: 0, lymph: 0, see: 0, gang: 0, nerve: 0, flow: 0, peri: 0, drain: 0, mac: 0, parts: 1 };
/** The grown labyrinth (the stages after the canals). */
export const LAB_DONE: LabPose = { ...LAB0, form: 2, coch: 1, canal: 3, amp: 1 };

export interface LabOpts {
  dim?: Dim;
}

const L = (kps: readonly V3[], n = 24) => curve3(kps as V3[], n);

// ———————————————————————— the parts' places ————————————————————————

/** The utricle and the saccule (centres and semi-axes). */
export const U: V3 = [0, 0.9, -0.3];
const UR: V3 = [0.9, 0.75, 1.4];
export const S: V3 = [0.25, -0.85, 0.55];
const SR: V3 = [0.55, 0.65, 0.55];
/** The vesicle before it divides. */
const VC: V3 = [0.12, 0.1, 0.12];
const VR: V3 = [0.85, 1.35, 1.0];
/** Where the utriculosaccular duct meets the endolymphatic duct. */
const J: V3 = [0.42, 0.05, 0.2];
const USD = L([[0.32, 0.4, 0.0], J, [0.32, -0.32, 0.45]], 12);
const ENDO_GROWN: V3[] = [J, [0.75, 1.2, -0.5], [1.05, 2.4, -1.3], [1.25, 3.2, -1.8]];
const ENDO_EMB: V3[] = [[0.3, 0.95, -0.05], [0.72, 1.9, -0.6], [1.0, 2.75, -1.3], [1.22, 3.4, -1.8]];
export const SAC: V3 = [1.3, 3.65, -2.0];

/** The cochlea: its base centre, its axis (base → apex: lateral, down and forward) and its spiral. */
const AX = norm3([-0.35, -0.55, 0.75]);
const C0: V3 = [0.55, -2.35, 1.35];
const R0 = 1.35;
const H = 1.6;
const TURNS = 2.5;
const B1 = (() => {
  const d: V3 = [S[0] - C0[0], S[1] - C0[1], S[2] - C0[2]];
  const k = d[0] * AX[0] + d[1] * AX[1] + d[2] * AX[2];
  return norm3([d[0] - k * AX[0], d[1] - k * AX[1], d[2] - k * AX[2]]);
})();
const B2 = cross3(AX, B1);
/** A point of the spiral at share u (0 base, 1 apex), at `rk` of its radius. */
export const spiralAt = (u: number, rk = 1, along = 0): V3 => {
  const th = u * TURNS * Math.PI * 2;
  const r = R0 * (1 - 0.68 * Math.pow(u, 0.85)) * rk;
  const h = H * u + along;
  return [C0[0] + r * (Math.cos(th) * B1[0] + Math.sin(th) * B2[0]) + h * AX[0], C0[1] + r * (Math.cos(th) * B1[1] + Math.sin(th) * B2[1]) + h * AX[1], C0[2] + r * (Math.cos(th) * B1[2] + Math.sin(th) * B2[2]) + h * AX[2]];
};
const SPIRAL = Array.from({ length: 121 }, (_, i) => spiralAt(i / 120));
const REUNIENS = L([[0.25, -1.35, 0.62], [0.05, -1.6, 1.15], SPIRAL[0]], 10);
/** The duct's whole way: the saccular-cochlear duct, then the spiral (the share where the spiral starts). */
const COCH_PATH: V3[] = [...REUNIENS, ...SPIRAL.slice(1)];
const COCH_SPLIT = REUNIENS.length / COCH_PATH.length;
// Count only the spiral, excluding the straight connection from the saccule.
export function cochlearGrowth(g: number) {
  const tip = Math.max(1, Math.round(clamp01(g) * (COCH_PATH.length - 1)));
  const index = Math.max(0, tip - (REUNIENS.length - 1));
  return { tip, centre: COCH_PATH[tip], index, turns: TURNS * index / (SPIRAL.length - 1) };
}
export const axialSpiral = SPIRAL.map(p => {
  const project = (b: V3) => (p[0] - C0[0]) * b[0] + (p[1] - C0[1]) * b[1] + (p[2] - C0[2]) * b[2];
  return [project(B1) / R0, project(B2) / R0] as const;
});
export const COCH_APEX = SPIRAL[SPIRAL.length - 1];

/** The canals: each drawn in its own plane (2D points: u along e1, v along e2). */
const K = add3(U, [0.5, 0, -0.9]);
const UP: V3 = [0, 1, 0];
interface Canal {
  id: string;
  b: Basis;
  arc: [number, number][];
  /** The ampulla's centre (2D) on the arc, near its utricular end. */
  amp: [number, number];
}
const smooth2 = (pts: [number, number][], n: number): [number, number][] => curve3(pts.map(([u, v]) => [u, v, 0] as V3), n).map((p) => [p[0], p[1]] as [number, number]);
const CANALS: Canal[] = [
  {
    id: 'aurreko-hodi-erdizirkularra',
    b: { o: K, e1: UP, e2: norm3([-1, 0, 1]) },
    arc: smooth2([[0, 0], [1.4, 0], [2.4, 0.3], [2.9, 1.2], [2.6, 2.2], [1.7, 2.7], [0.75, 2.5], [0.3, 1.9]], 40),
    amp: [0.5, 2.28],
  },
  {
    id: 'atzeko-hodi-erdizirkularra',
    b: { o: K, e1: UP, e2: norm3([-1, 0, -1]) },
    arc: smooth2([[0, 0], [1.4, 0], [2.2, 0.6], [2.0, 1.7], [1.0, 2.5], [-0.3, 2.6], [-1.2, 1.8], [-1.3, 0.8], [-0.45, -0.25]], 44),
    amp: [-0.95, 0.3],
  },
  {
    id: 'alboko-hodi-erdizirkularra',
    b: { o: U, e1: [-1, 0, 0], e2: [0, 0, -1] },
    arc: smooth2([[0.85, -0.7], [1.7, -0.9], [2.6, -0.4], [2.9, 0.7], [2.4, 1.7], [1.3, 2.0], [0.7, 1.4], [0.5, 0.9]], 40),
    amp: [1.2, -0.86],
  },
];
const CANAL_R = 0.17;
/** The bony labyrinth's centre, the way away from the viewer (the stages look from −x, −z) and a side across it. */
const BONY_C: V3 = [0.12, 0.05, 0.1];
const BONY_AWAY: V3 = norm3([0.906, -0.17, 0.423]);
const BONY_SIDE: V3 = norm3([-0.423, 0, 0.906]);
const scale3 = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k];
/** Each canal's flat evagination: its region (the arc closed through the utricle), its centre and how deep its middle lies. */
const FANS = CANALS.map((c) => {
  const d = polygon2(c.arc);
  let lo: [number, number] = [Infinity, Infinity], hi: [number, number] = [-Infinity, -Infinity];
  for (const [u, v] of c.arc) {
    lo = [Math.min(lo[0], u), Math.min(lo[1], v)];
    hi = [Math.max(hi[0], u), Math.max(hi[1], v)];
  }
  const m: [number, number] = [(c.arc[0][0] + c.arc[c.arc.length - 1][0]) / 2, (c.arc[0][1] + c.arc[c.arc.length - 1][1]) / 2];
  let deep = 0;
  for (let i = 0; i <= 24; i++) for (let j = 0; j <= 24; j++) deep = Math.min(deep, d(lerp(lo[0], hi[0], i / 24), lerp(lo[1], hi[1], j / 24)));
  return { d, lo: [lo[0] - 0.3, lo[1] - 0.3] as [number, number], hi: [hi[0] + 0.3, hi[1] + 0.3] as [number, number], m, deep: -deep };
});
export const CANAL_LINES = CANALS.map((c) => c.arc.map(([u, v]) => onPlane(c.b, u, v)));
const AMPULLAE = CANALS.map(c => onPlane(c.b, ...c.amp));
/** The lateral canal runs in the opposite direction. Read each line from its
 * undilated opening to the centre of its ampulla, never past it. */
export const canalGuides = CANALS.map(({ b, id }, i) => {
  const { lo, hi } = FANS[i];
  const plane = [onPlane(b, lo[0], lo[1]), onPlane(b, hi[0], lo[1]),
    onPlane(b, hi[0], hi[1]), onPlane(b, lo[0], hi[1])];
  const line = CANAL_LINES[i].slice();
  if (i === 2) line.reverse();
  const amp = AMPULLAE[i];
  const distance = ([x, y, z]: V3) => Math.hypot(x - amp[0], y - amp[1], z - amp[2]);
  const end = line.reduce((best, p, j) => distance(p) < distance(line[best]) ? j : best, 0);
  return { id, plane, path: [...line.slice(0, end), amp] };
});

/** The ganglia and the nerves. */
const G0: V3 = [1.3, -0.25, 0.3];
const GV: V3 = [1.05, 0.4, 0.1];
const NJ: V3 = [1.45, -0.55, 0.4];
const VIII = L([NJ, [2.6, -0.5, 0.35], [4.3, -0.4, 0.3]], 16);
const CREST_IN = L([[2.8, 2.6, 0.2], [2.4, 1.2, 0.35], G0], 20);
/** From the vesicle's medial wall out round the young ganglion's front (towards the camera, so the cells are seen) and in. */
const VES_OUT = L([[0.85, -0.05, 0.28], [1.02, -0.1, -0.2], [1.25, -0.2, -0.35], G0], 12);
const COCH_NERVE = L([spiralAt(0.15, 0.2, 0.2), add3(C0, [0.3, 0.5, -0.2]), [1.1, -1.2, 0.6], NJ], 16);
const SPIRAL_G = Array.from({ length: 61 }, (_, i) => spiralAt((i / 60) * 0.92, 0.42, 0.04));

const DROPS = cellsOf(9, 0.06);
const drop = () => cachedBlob({ center: [0, 0, 0], radii: [0.07, 0.07, 0.07], rings: 6, sides: 8 });

/**
 * Only the faces left by a `grow` cut (all three corners kept): the pointing and covering tests read the `hit`
 * mesh without the cut, so a cut-open shell's hit mesh must already be cut, or the part cut away still hides
 * what lies inside it.
 */
function keptBy(m: Mesh, o: V3, dir: V3, cos: number): Mesh {
  const P = m.pos;
  const keep = (i: number) => {
    const x = P[i * 3] - o[0], y = P[i * 3 + 1] - o[1], z = P[i * 3 + 2] - o[2];
    const l = Math.hypot(x, y, z) || 1;
    return (x * dir[0] + y * dir[1] + z * dir[2]) / l >= cos;
  };
  const out: number[] = [];
  for (let t = 0; t < m.idx.length; t += 3) if (keep(m.idx[t]) && keep(m.idx[t + 1]) && keep(m.idx[t + 2])) out.push(m.idx[t], m.idx[t + 1], m.idx[t + 2]);
  return { ...m, idx: Uint32Array.from(out) };
}

/** A mesh with its faces reversed (its inner face looks outwards). */
function insideOut(m: Mesh): Mesh {
  const idx = Uint32Array.from(m.idx);
  for (let t = 0; t < idx.length; t += 3) {
    const s = idx[t + 1];
    idx[t + 1] = idx[t + 2];
    idx[t + 2] = s;
  }
  return { ...m, nrm: m.nrm.map((x) => -x), idx };
}

export function labyrinthModel(pose: LabPose, o: LabOpts) {
  const items: Item3[] = [];
  const pts: Record<string, V3> = {};
  const put = putter(items, o.dim, 'epithelium');
  const form = Math.max(0, Math.min(2, pose.form));
  const f1 = q(ss(0, 1, form), 16), f2 = q(ss(1, 2, form), 16);
  const lymph = clamp01(pose.lymph);
  // With the endolymph in, the walls turn see-through (the fluid inside is what is pointed at).
  const wallOp = lerp(1, 0.42, Math.max(ss(0, 0.7, lymph), ss(0, 1, clamp01(pose.see ?? 0))));
  const parts = clamp01(pose.parts) * ss(0.3, 1, form);
  const uCol = mixHex(C23.vesicle, C23.utricle, parts), uDeep = mixHex(C23.vesicleDeep, C23.utricleDeep, parts);
  const sCol = mixHex(C23.vesicle, C23.saccule, parts), sDeep = mixHex(C23.vesicleDeep, C23.sacculeDeep, parts);
  const core = (p: Parts | null, key: string, id: string) => {
    if (lymph > 0.01 && p) put(key, id, p, C23.endolymph, C23.endolymphDeep, { opacity: lymph, groups: ['mintzezko-labirintoa'], tissue: 'membrane', outline: false });
  };

  // ———— the vesicle and its two parts ————
  // Keep the sac through the hold at the end of day 28. Only the next
  // movement narrows the waist into the utriculosaccular duct.
  if (form <= 1) {
    // Before the 28th day one sac; then its dorsal and ventral ends swell into the two parts.
    const uC = l3(add3(VC, [0, 0.45, -0.05]), l3(U, VC, 0.25), f1);
    const sC = l3(add3(VC, [0, -0.45, 0.05]), l3(S, VC, 0.3), f1);
    const uR = l3([0.82, 0.95, 0.95], [0.85, 0.8, 1.15], f1);
    const sR = l3([0.82, 0.95, 0.95], [0.62, 0.78, 0.66], f1);
    const id = f1 < 0.3 ? 'entzumen-xixkua' : 'utrikulu-atala';
    put('ves-u', id, blobParts({ center: uC, radii: uR, rings: 20, sides: 26 }), uCol, uDeep, { groups: ['entzumen-xixkua'], opacity: wallOp });
    put('ves-s', f1 < 0.3 ? 'entzumen-xixkua' : 'sakulu-atala', blobParts({ center: sC, radii: sR, rings: 20, sides: 26 }), sCol, sDeep, { groups: ['entzumen-xixkua'], opacity: wallOp });
    pts['entzumen-xixkua'] = add3(VC, [-0.8, 0.1, 0.25]);
    if (f1 >= 0.3) {
      pts['utrikulu-atala'] = add3(uC, [-uR[0] * 0.92, 0.2, 0.2]);
      pts['sakulu-atala'] = add3(sC, [-sR[0] * 0.9, -0.15, 0.2]);
    }
  } else {
    // From the 30th day: the utricle above, the saccule below, the narrow duct between them.
    const k = f2;
    const uC = l3(l3(U, VC, 0.25), U, k), sC = l3(l3(S, VC, 0.3), S, k);
    const uR = l3([0.85, 0.8, 1.15], UR, k), sR = l3([0.62, 0.78, 0.66], SR, k);
    const uP = blobParts({ center: uC, radii: uR, rings: 22, sides: 28 });
    const sP = blobParts({ center: sC, radii: sR, rings: 18, sides: 24 });
    // The waist between them narrows into the utriculosaccular duct.
    const waist = 1 - k;
    const neck = vessel(USD, { r0: lerp(0.62, 0.11, k), r1: lerp(0.55, 0.11, k), sides: 14, n: 12 });
    put('utricle', k > 0.5 ? 'utrikulua' : 'utrikulu-atala', uP, uCol, uDeep, { groups: ['mintzezko-labirintoa', 'utrikulua', 'utrikulu-atala'], opacity: wallOp });
    put('saccule', k > 0.5 ? 'sakulua' : 'sakulu-atala', sP, sCol, sDeep, { groups: ['mintzezko-labirintoa', 'sakulua', 'sakulu-atala'], opacity: wallOp });
    put('usd', 'hodi-utrikulusakularra', neck, mixHex(uCol, sCol, 0.5), mixHex(uDeep, sDeep, 0.5), { groups: ['mintzezko-labirintoa'], opacity: wallOp });
    if (waist > 0.02) put('waist', 'sakulu-atala', blobParts({ center: l3(uC, sC, 0.5), radii: [0.55 * waist + 0.1, 0.5, 0.55 * waist + 0.1], rings: 12, sides: 16 }), sCol, sDeep, { opacity: wallOp });
    core(blobParts({ center: uC, radii: [uR[0] * 0.7, uR[1] * 0.7, uR[2] * 0.75], rings: 14, sides: 18 }), 'u-core', 'endolinfa');
    core(blobParts({ center: sC, radii: [sR[0] * 0.7, sR[1] * 0.7, sR[2] * 0.7], rings: 12, sides: 16 }), 's-core', 'endolinfa');
    pts['utrikulua'] = add3(uC, [-uR[0] * 0.9, 0.25, 0.35]);
    pts['sakulua'] = add3(sC, [-sR[0] * 0.92, -0.1, 0.1]);
    pts['utrikulu-atala'] = pts['utrikulua'];
    pts['sakulu-atala'] = pts['sakulua'];
    pts['hodi-utrikulusakularra'] = USD[4];
    pts['mintzezko-labirintoa'] = pts['utrikulua'];
    if (lymph > 0.01) pts['endolinfa'] = add3(uC, [-0.2, 0.05, 0.1]);
  }

  // ———— the endolymphatic appendage, then the duct and the sac ————
  if (form > 0.02) {
    const line = L(ENDO_EMB.map((p, i) => l3(p, ENDO_GROWN[i], f2)), 20);
    const g = Math.min(1, form / 0.85);
    const r = lerp(0.24, 0.12, f2);
    const id = f2 > 0.5 ? 'endolinfa-hodia' : 'endolinfa-luzakina';
    put('endo', id, vessel(line, { r0: r * 1.25, r1: r, sides: 14, n: 20, flare: 0.5 }, g), C23.endoDuct, C23.endoDuctDeep, { groups: ['mintzezko-labirintoa', 'endolinfa-luzakina'], opacity: wallOp });
    pts[id] = line[11];
    if (f2 > 0.02) {
      put('sac', 'endolinfa-zakua', blobParts({ center: l3(line[line.length - 1], SAC, f2), radii: [0.3 * f2 + 0.05, 0.75 * f2 + 0.1, 0.5 * f2 + 0.08], rings: 14, sides: 18, axes: [[1, 0, 0], norm3([0.2, 1, -0.45]), norm3([0, 0.45, 1])] }), C23.endoDuct, C23.endoDuctDeep, { groups: ['mintzezko-labirintoa', 'endolinfa-luzakina'], opacity: wallOp });
      pts['endolinfa-zakua'] = add3(SAC, [-0.3, 0.3, 0.1]);
    }
    if (f2 > 0.5) pts['endolinfa-luzakina'] = pts['endolinfa-hodia'];
  }

  // ———— the cochlear duct ————
  const coch = clamp01(pose.coch);
  if (coch > 0.005) {
    const [reun, spiral] = vesselPiecesOf(coch);
    put('reuniens', 'hodi-sakulokoklearra', reun, mixHex(sCol, C23.cochlea, 0.45), mixHex(sDeep, C23.cochleaDeep, 0.45), { groups: ['mintzezko-labirintoa', 'koklea-hodia'], opacity: wallOp });
    put('cochlea', 'koklea-hodia', spiral, C23.cochlea, C23.cochleaDeep, { groups: ['mintzezko-labirintoa', 'koklea'], opacity: wallOp });
    const { tip } = cochlearGrowth(coch);
    pts['koklea-hodia'] = coch > COCH_SPLIT + 0.1 ? spiralAt(Math.min(0.45, (coch - COCH_SPLIT) / (1 - COCH_SPLIT)) * 0.5, 1, 0.05) : COCH_PATH[Math.max(1, tip - 1)];
    if (coch > COCH_SPLIT) pts['hodi-sakulokoklearra'] = REUNIENS[5];
    if (coch > 0.9) pts['koklea'] = spiralAt(0.62, 1.2);
    if (lymph > 0.01 && coch > 0.99) core(vessel(COCH_PATH, { r0: 0.12, r1: 0.08, sides: 10, n: 100 }), 'c-core', 'endolinfa');
  }

  // ———— the semicircular canals ————
  const canal = Math.max(0, Math.min(3, pose.canal));
  if (canal > 0.005) {
    const cq = q(canal, 24);
    CANALS.forEach((c, i) => {
      const F = FANS[i];
      const col = uCol, deep = uDeep;
      if (cq < 1) {
        // The flat evagination growing out of the utricle (scaled from its utricular chord).
        const s = lerp(0.2, 1, ss(0, 1, cq));
        const f: F2 = (u, v) => F.d(F.m[0] + (u - F.m[0]) / s, F.m[1] + (v - F.m[1]) / s) * s;
        put(`fan-${i}`, 'ebaginazio-zapalak', planeSlab(`lab23-fan-${i}`, [cq], c.b, f, F.lo, F.hi, CANAL_R, 0.035), col, deep, { groups: ['mintzezko-labirintoa', c.id, 'utrikulua'], opacity: wallOp });
        if (i === 0) pts['ebaginazio-zapalak'] = onPlane(c.b, 1.9, 1.3, 0.1);
        return;
      }
      // The rims stay hollow: the canals.
      const line = CANAL_LINES[i];
      put(`canal-${i}`, c.id, vessel(line, { r0: CANAL_R, r1: CANAL_R, sides: 14, n: line.length, capStart: false, capEnd: false }), col, deep, { groups: ['mintzezko-labirintoa', 'hodi-erdizirkularrak'], opacity: wallOp });
      core(vessel(line, { r0: 0.09, r1: 0.09, sides: 8, n: line.length }), `canal-core-${i}`, 'endolinfa');
      pts[c.id] = onPlane(c.b, ...pick(c.arc, 0.45), 0);
      // Their middles: the walls come together (a thin sheet), then the sheet goes, from the middle out.
      const fuse = seg(1, 2, cq), gone = seg(2, 3, cq);
      if (gone < 0.999) {
        const half = lerp(CANAL_R * 0.95, 0.045, ss(0, 1, fuse));
        const hole = lerp(F.deep + 0.1, CANAL_R + 0.02, gone);
        const f: F2 = (u, v) => {
          const d = F.d(u, v);
          return Math.max(d + CANAL_R * 0.9, -(d + hole));
        };
        const sheet = mixHex(col, '#ffffff', 0.35 * fuse);
        put(`sheet-${i}`, fuse > 0.3 ? 'itsatsitako-hormak' : 'ebaginazio-zapalak', planeSlab(`lab23-sheet-${i}`, [q(half, 12), q(hole, 16)], c.b, f, F.lo, F.hi, half, 0.035), sheet, deep, { groups: ['mintzezko-labirintoa', 'utrikulua'], opacity: wallOp * lerp(1, 0.75, fuse), thin: 0.4 * fuse });
        if (i === 0) {
          pts[fuse > 0.3 ? 'itsatsitako-hormak' : 'ebaginazio-zapalak'] = onPlane(c.b, ...ringIn(c.arc, F.m, 0.55), 0);
        }
      }
    });
    if (cq > 1) {
      // The common crus: the stretch the anterior and posterior canals share (their u 0..1.4 on the shared axis).
      put('crus', 'hodi-komuna', vessel(L([onPlane(CANALS[0].b, 0.08, 0), onPlane(CANALS[0].b, 0.7, 0), onPlane(CANALS[0].b, 1.32, 0)], 8), { r0: CANAL_R + 0.025, r1: CANAL_R + 0.025, sides: 14, n: 8 }), mixHex(uCol, '#ffd9a0', 0.35), uDeep, { groups: ['mintzezko-labirintoa', 'hodi-erdizirkularrak'], opacity: wallOp });
      pts['hodi-komuna'] = onPlane(CANALS[0].b, 0.75, 0, 0);
    }
    if (cq > 1) pts['hodi-erdizirkularrak'] = pts['aurreko-hodi-erdizirkularra'];
  }

  // ———— the ampullae ————
  const amp = clamp01(pose.amp);
  if (amp > 0.01) {
    const blobs = AMPULLAE.map(center => blobParts({ center, radii: [0.34 * amp + 0.1, 0.34 * amp + 0.1, 0.34 * amp + 0.1], rings: 12, sides: 16 }));
    put('amp', 'anpuluak', mergeParts(blobs), mixHex(uCol, '#ffffff', 0.12), uDeep, { groups: ['mintzezko-labirintoa', 'hodi-erdizirkularrak'], opacity: wallOp });
    pts['anpuluak'] = add3(AMPULLAE[2], [-0.15, 0.3, 0.2]);
  }

  // ———— the bony labyrinth and the perilymph ————
  const bony = clamp01(pose.bony);
  if (bony > 0.01) {
    const shellKey = [canal >= 2.9 ? 1 : 0, coch > 0.99 ? 1 : 0];
    const build = (k: number) =>
      mergeParts([
        blobParts({ center: [0.12, 0.05, 0.1], radii: [1.3 * k, 1.95 * k, 1.85 * k], rings: 20, sides: 26 }),
        ...(canal >= 2.9 ? CANAL_LINES.map((line) => vessel(line, { r0: 0.4 * k, r1: 0.4 * k, sides: 14, n: line.length })) : []),
        canal >= 2.9 ? blobParts({ center: onPlane(CANALS[0].b, 0.6, 0), radii: [0.45 * k, 0.9 * k, 0.45 * k], rings: 10, sides: 12 }) : null,
        coch > 0.99 ? vessel(SPIRAL, { r0: 0.62 * k, r1: 0.36 * k, sides: 16, n: 90 }) : null,
      ])!;
    // Cut open, the shell shows its inside: WebGL draws both faces, but the flat picture and pointing read the
    // `hit` mesh's facing triangles only, so that one is turned inside out (the cradle's inner face looks at us).
    const shellOf = (k: number, cos: number): Parts => ({
      // Two-sided (only front faces are drawn): the outer face for a turned view, the inner one for the cut-open cradle.
      mesh: cachedMesh('lab23-shell-2s', [k, ...shellKey], () => { const m = build(k).mesh; return mergeParts([{ mesh: m, hit: m }, { mesh: insideOut(m), hit: m }])!.mesh; }),
      hit: cachedMesh('lab23-shell-in-cut', [k, cos, ...shellKey], () => keptBy(insideOut(build(k).hit ?? build(k).mesh), BONY_C, BONY_AWAY, cos)),
    });
    // Cut open towards the viewer (the side the stages look from): the far half a cradle round the labyrinth.
    // Solid bone, not glass: it arrives by wrapping round from the far side (the cut grows from a cap to the half),
    // so bone / perilymph / membranous labyrinth read as three nested layers on the cut.
    const cosOf = (k: number) => q(lerp(0.97, 0, ss(0, 1, k)), 16);
    const openTo = (k: number): Clip3 => ({ o: BONY_C, grow: { dir: BONY_AWAY, cos: cosOf(k) } });
    put('bony', 'hezurrezko-labirintoa', shellOf(1, cosOf(bony)), C23.bone, C23.boneDeep, { opacity: ss(0, 0.12, bony), tissue: 'bone', outline: true, thin: 0.3, clip: openTo(bony) });
    // In the band between the bony wall's rim and the perilymph's, on the cut.
    pts['hezurrezko-labirintoa'] = add3(BONY_C, add3(scale3(BONY_SIDE, 1.62), scale3(BONY_AWAY, 0.12)));
    const peri = clamp01(pose.peri);
    if (peri > 0.01) {
      put('peri', 'perilinfa', shellOf(0.9, cosOf(peri)), C23.perilymph, C23.perilymphDeep, { opacity: ss(0, 0.12, peri) * bony, tissue: 'membrane', outline: false, clip: openTo(peri) });
      pts['perilinfa'] = add3(BONY_C, add3(scale3(BONY_SIDE, 1.38), scale3(BONY_AWAY, 0.12)));
    }
  }

  // ———— the maculae ————
  const mac = clamp01(pose.mac);
  if (mac > 0.01 && form > 1.5) {
    put('mac-u', 'makulak', blobParts({ center: add3(U, [-0.15, -0.62, 0.35]), radii: [0.42, 0.1, 0.55], rings: 10, sides: 16 }), C23.hair, C23.hairDeep, { opacity: mac, groups: ['utrikulua'], tissue: 'epithelium' });
    put('mac-s', 'makulak', blobParts({ center: add3(S, [-0.5, 0.05, 0.05]), radii: [0.1, 0.42, 0.34], rings: 10, sides: 16 }), C23.hair, C23.hairDeep, { opacity: mac, groups: ['sakulua'], tissue: 'epithelium' });
    pts['makulak'] = add3(S, [-0.62, 0.05, 0.05]);
  }

  // ———— endolymph drained into the sac ————
  const drain = clamp01(pose.drain);
  if (drain > 0.01 && form > 1.9) {
    const route = vesselRouteOf(L([add3(U, [0.2, -0.3, 0.3]), ...USD.slice(3, 5), ...ENDO_GROWN.slice(1), SAC], 24));
    items.push({ key: 'drain', id: 'endolinfa', mesh: drop(), color: C23.endolymph, deep: C23.endolymphDeep, tissue: 'skin', stream: { route, phase: pose.flow * (0.8 / routeLength(route)), grow: drain, ...DROPS } });
  }

  // ———— the stato-acoustic ganglion and the VIII nerve ————
  const gang = Math.max(0, Math.min(2, pose.gang));
  if (gang > 0.01) {
    const g1 = ss(0, 1, gang), g2 = ss(1, 2, gang);
    // Its cells gather: neural crest cells from above, cells leaving the vesicle's medial wall.
    const moving = 1 - g2;
    if (moving > 0.01) {
      const show = ss(0, 0.35, gang) * moving;
      const crest = { route: vesselRouteOf(CREST_IN), rate: 0.9 / routeLength(vesselRouteOf(CREST_IN)) };
      const ves = { route: vesselRouteOf(VES_OUT), rate: 0.9 / routeLength(vesselRouteOf(VES_OUT)) };
      items.push({ key: 'crest-cells', id: 'gandor-neuraleko-zelulak', mesh: drop(), color: C23.crest, deep: C23.crestDeep, tissue: 'skin', stream: { route: crest.route, phase: pose.flow * crest.rate, grow: show, ...DROPS } });
      items.push({ key: 'ves-cells', id: 'xixkuko-zelulak', mesh: drop(), color: C23.vesicle, deep: C23.vesicleDeep, tissue: 'skin', stream: { route: ves.route, phase: pose.flow * ves.rate, grow: show, ...DROPS } });
      // The same cells held still along their way (the flat picture has no stream), a dotted trail.
      const trail = (line: readonly V3[], step: number, rad = 0.09) => mergeParts(line.filter((_, i) => i % step === step - 1 && i < line.length - 2).map((c) => blobParts({ center: c, radii: [rad, rad, rad], rings: 6, sides: 8 })));
      put('crest-trail', 'gandor-neuraleko-zelulak', trail(CREST_IN, 3), C23.crest, C23.crestDeep, { opacity: 0.7 * show, tissue: 'skin' });
      put('ves-trail', 'xixkuko-zelulak', trail(VES_OUT, 2, 0.1), C23.vesicle, C23.vesicleDeep, { opacity: 0.7 * show, tissue: 'skin' });
      pts['gandor-neuraleko-zelulak'] = CREST_IN[8];
      pts['xixkuko-zelulak'] = VES_OUT[5];
    }
    if (g2 < 0.999) {
      put('g0', 'gongoil-estatoakustikoa', blobParts({ center: l3(G0, l3(GV, NJ, 0.5), g2), radii: [(0.38 * g1 + 0.02) * (1 - g2), (0.45 * g1 + 0.02) * (1 - g2), (0.38 * g1 + 0.02) * (1 - g2)], rings: 14, sides: 18 }), C23.ganglion, C23.ganglionDeep, { tissue: 'nerve' });
      pts['gongoil-estatoakustikoa'] = add3(G0, [0.1, 0.42 * g1, 0.25]);
    }
    if (g2 > 0.01) {
      // The one ganglion DIVIDES: it stays opaque and shrinks away while the vestibular ganglion grows out of it
      // (it starts hidden inside the parent), instead of two glass blobs cross-fading. Rest poses (gang 1, 2) unchanged.
      const gvK = lerp(0.2, 1, g2);
      put('gv', 'gongoil-bestibularra', blobParts({ center: l3(G0, GV, g2), radii: [0.3 * gvK, 0.26 * gvK, 0.3 * gvK], rings: 12, sides: 16 }), mixHex(C23.ganglion, C23.vestib, 0.35), C23.vestibDeep, { groups: ['gongoil-estatoakustikoa'], tissue: 'nerve' });
      put('gs', 'gongoil-kiribila', vessel(SPIRAL_G, { r0: 0.1, r1: 0.07, sides: 8, n: 60 }, g2), mixHex(C23.ganglion, C23.cochNerve, 0.35), C23.cochNerveDeep, { groups: ['gongoil-estatoakustikoa'], tissue: 'nerve' });
      // The dot rides the growing ganglion (inside it all the way), and lands where it was at rest (gvK = 1).
      pts['gongoil-bestibularra'] = add3(l3(G0, GV, g2), [0.1 * gvK, 0.08 * gvK, 0.27 * gvK]);
      pts['gongoil-kiribila'] = SPIRAL_G[14];
      pts['gongoil-estatoakustikoa'] = pts['gongoil-bestibularra'];
    }
  }
  const nerve = clamp01(pose.nerve);
  if (nerve > 0.01) {
    // The vestibular nerve: from the ampullae, the utricle and the saccule, through its ganglion.
    const twigs = [...CANALS.map((c) => onPlane(c.b, c.amp[0], c.amp[1])), add3(U, [0.35, -0.35, 0.45]), add3(S, [0.35, 0.25, 0])].map((p) => L([p, l3(p, GV, 0.55), GV], 10));
    put('vest-n', 'nerbio-bestibularra', mergeParts([...twigs.map((t) => vessel(t, { r0: 0.045, r1: 0.06, sides: 8, n: 10 }, nerve)), vessel(L([GV, l3(GV, NJ, 0.5), NJ], 10), { r0: 0.11, r1: 0.12, sides: 10, n: 10 }, nerve)]), C23.vestib, C23.vestibDeep, { tissue: 'nerve', groups: ['nerbio-estatoakustikoa'] });
    put('coch-n', 'nerbio-koklearra', vessel(COCH_NERVE, { r0: 0.08, r1: 0.12, sides: 10, n: 16 }, nerve), C23.cochNerve, C23.cochNerveDeep, { tissue: 'nerve', groups: ['nerbio-estatoakustikoa'] });
    const joined = ss(0.5, 1, nerve);
    if (joined > 0.01) put('viii', 'nerbio-estatoakustikoa', vessel(VIII, { r0: 0.2, r1: 0.18, sides: 14, n: 16 }, joined), C23.nerve, C23.nerveDeep, { tissue: 'nerve' });
    pts['nerbio-bestibularra'] = l3(GV, NJ, 0.5);
    pts['nerbio-koklearra'] = COCH_NERVE[10];
    if (joined > 0.01) pts['nerbio-estatoakustikoa'] = VIII[9];
  }
  return { items, pts };
}

/** The cochlear duct grown to `g`: the saccular-cochlear duct and the spiral, one radius running across the join. */
function vesselPiecesOf(g: number): [Parts | null, Parts | null] {
  const n = COCH_PATH.length;
  const total = cochlearGrowth(g).tip + 1;
  const pathG = COCH_PATH.slice(0, total);
  const rAt = (i: number) => (i < REUNIENS.length ? 0.13 : lerp(0.22, 0.15, (i - REUNIENS.length) / (n - REUNIENS.length)));
  const cutAt = Math.min(total, REUNIENS.length + 1);
  const a = pathG.slice(0, cutAt);
  const b = total > REUNIENS.length ? pathG.slice(REUNIENS.length - 1) : null;
  const ra = vessel(a.length > 1 ? resample(a, Math.max(3, a.length)) : a, { r0: 0.13, r1: 0.14, sides: 12, n: Math.max(3, a.length), capEnd: total <= REUNIENS.length });
  const rb = b && b.length > 1 ? vessel(b, { r0: rAt(REUNIENS.length), r1: rAt(total - 1), sides: 14, n: b.length, capStart: false }) : null;
  return [ra, rb];
}

/** A point at share `u` along a 2D arc. */
function pick(arc: readonly [number, number][], u: number): [number, number] {
  const i = Math.max(0, Math.min(arc.length - 1, Math.round(u * (arc.length - 1))));
  return arc[i];
}
/** A point between an arc's middle and its chord centre (inside the evagination). */
function ringIn(arc: readonly [number, number][], m: readonly [number, number], k: number): [number, number] {
  const p = pick(arc, 0.5);
  return [lerp(m[0], p[0], k), lerp(m[1], p[1], k)];
}
