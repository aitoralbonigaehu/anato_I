import type { V3 } from '@/lib/three-d/math';
import { curve3 } from '@/lib/three-d/mesh';
import { cachedMesh } from '@/lib/three-d/mesh-cache';
import { vessel, type Parts } from '@/lib/three-d/organic';
import { revolveProfile, type F2 } from '@/lib/three-d/profile';
import type { Item3 } from '@/lib/three-d/scene';
import { mixHex } from '@/components/scenes/week10/model3d';
import { circ, clamp01, cut, inter, lerp, putter, q, ss, uni, type Dim } from '@/components/scenes/week23/kit';
import { C24 } from './tones';

/**
 * Topic 22, 2/p3: the RIGHT optic cup whole, in 3D, with its stalk back to the diencephalon (5th–7th week).
 *
 * The cup is turned about its axis, which points lateral (−x): u along the axis (lateral +), v the distance from it.
 * Its two layers (outer, inner) with the intraretinal space between; the lens vesicle in its mouth. Underneath,
 * along the cup and the stalk, the choroid fissure: the hyaloid artery runs in it to the lens. Frame 'trunk' (x the
 * body's left, y cranial, z ventral); the cup's centre at the origin.
 *
 * - `fis` the fissure's half width (radians), 0 = closed (7th week).
 * - `hyal` the hyaloid artery in the fissure, to the lens's back; `flow` its blood moving.
 * - `cut` the cup cut open along its axis (the near half gone) so both layers and the lens show.
 * - `pig` the outer layer pigmented.
 */

export interface CupPose {
  fis: number;
  hyal: number;
  cut: number;
  pig: number;
  flow: number;
}
export const CUP0: CupPose = { fis: 1, hyal: 0, cut: 0, pig: 0, flow: 0 };
export interface CupOpts {
  dim?: Dim;
}

const AX: V3 = [-1, 0, 0];
const REF: V3 = [0, 1, 0];
const LO: [number, number] = [-2.2, 0];
const HI: [number, number] = [0.9, 0.9];
const R = 0.66;
const RD = 0.55;
const DC = 0.12;
const TIN = 0.12;
const W = 0.11;
const D = circ(DC, 0, RD);
const Dg: F2 = (u, v) => D(u, v) - TIN;
/** The inner layer stops short of the outer one: the intraretinal space between them (G wide). */
const G = 0.065;
const DgIn: F2 = (u, v) => D(u, v) - (TIN - G);
const SHELL = cut(circ(0, 0, R), D);
const INNER = inter(SHELL, DgIn);
const OUTER = cut(SHELL, Dg, circ(0, 0, R - W));
/** The stalk: a tube from the cup's back to the diencephalon (medial, −u), outer and inner layers. */
const STALK_OUT = inter((_u, v) => Math.abs(v - 0.19) - 0.045, (u) => Math.max(-2.1 - u, u + R - 0.08));
const STALK_IN = inter((_u, v) => Math.abs(v - 0.09) - 0.04, (u) => Math.max(-2.1 - u, u + R - W - 0.02));
const LENS_C = 0.17;
const LENS = circ(LENS_C, 0, 0.3);

/** A point of the cup's space from (u, v, angle about the axis: 0 cranial, π/2 dorsal, π caudal, 3π/2 ventral). */
const e2: V3 = [AX[1] * REF[2] - AX[2] * REF[1], AX[2] * REF[0] - AX[0] * REF[2], AX[0] * REF[1] - AX[1] * REF[0]];
export const CUPAT = (u: number, v: number, a: number): V3 => {
  const c = Math.cos(a), s = Math.sin(a);
  return [AX[0] * u + v * (c * REF[0] + s * e2[0]), AX[1] * u + v * (c * REF[1] + s * e2[1]), AX[2] * u + v * (c * REF[2] + s * e2[2])];
};
/** The fissure: underneath the cup (−y, the head's lower side). */
const FIS_A = Math.PI;

const turnPart = (key: string, deps: readonly number[], f: F2, a0: number, a1: number, h = 0.012): Parts => {
  const m = cachedMesh(key, [...deps, a0, a1, h], () => revolveProfile(f, LO, HI, h, { axis: AX, ref: REF, a0, a1, seg: 48 }));
  return { mesh: m, hit: m };
};

export function cupModel(pose: CupPose, o: CupOpts) {
  const items: Item3[] = [];
  const pts: Record<string, V3> = {};
  const put = putter(items, o.dim, 'neural');
  const fis = q(clamp01(pose.fis), 16) * 0.42;
  const cutK = q(clamp01(pose.cut), 8);
  const pig = clamp01(pose.pig);
  // Angles about the axis: 0 cranial (REF), π/2 dorsal, π caudal (underneath: the fissure), 3π/2 ventral (towards
  // the face). Kept: all round but the fissure; cut open, only the dorsal half (2π..3π), its cut faces to the front.
  const a0 = FIS_A + fis + 0.001, a1 = FIS_A + 2 * Math.PI - fis - 0.001;
  const lo = lerp(a0, 2 * Math.PI, cutK), hi = a1;
  const c0 = lerp(Math.PI, 2 * Math.PI, cutK), c1 = 3 * Math.PI;
  const dk = [fis, cutK];
  const outerCol = mixHex(mixHex(C24.neural, '#7a6ad8', 0.6), C24.pigment, pig);
  put('outer', 'koparen-kanpoko-geruza', turnPart('cu24-outer', dk, OUTER, lo, hi), outerCol, mixHex(C24.neuralDeep, C24.pigmentDeep, pig), { groups: ['ikusmen-kopa', 'pigmentu-geruza'] });
  put('inner', 'koparen-barneko-geruza', turnPart('cu24-inner', dk, INNER, lo, hi), C24.retina, C24.retinaDeep, { groups: ['ikusmen-kopa', 'erretina'] });
  put('st-out', 'pedikuluaren-kanpoko-geruza', turnPart('cu24-st-out', dk, STALK_OUT, lo, hi), mixHex(C24.neural, '#8a96f0', 0.3), C24.neuralDeep, { groups: ['ikusmen-kopa', 'ikusmen-pedikulua'] });
  put('st-in', 'pedikuluaren-barneko-geruza', turnPart('cu24-st-in', dk, STALK_IN, lo, hi), mixHex(C24.neural, C24.retina, 0.35), C24.neuralDeep, { groups: ['ikusmen-kopa', 'ikusmen-pedikulua'] });
  put('lens', 'kristalino-xixkua', turnPart('cu24-lens', [cutK], cut(LENS, circ(LENS_C, 0, 0.2)), c0, c1), mixHex(C24.lens, '#ffffff', 0.15), C24.lensDeep, { tissue: 'epithelium', groups: ['kristalinoa'] });
  // The intraretinal space, a faint fill between the layers.
  const GAP = inter(circ(0, 0, R - W), (u, v) => -DgIn(u, v), Dg);
  put('gap', 'erretinaren-barrunbea', turnPart('cu24-gap', dk, GAP, lo, hi, 0.01), '#d8d4f4', '#6a6488', { tissue: 'membrane', opacity: 0.5 });
  pts['ikusmen-kopa'] = CUPAT(-0.25, R - 0.02, 2.2 * Math.PI);
  // Where the fissure's lips met: inside the cup wall on the closed seam (the name of the closed fissure sits here).
  pts['ildo-itxia'] = CUPAT(-0.3, R - 0.1, FIS_A);
  pts['koparen-kanpoko-geruza'] = CUPAT(-0.45, R - 0.05, lo + 0.25);
  pts['koparen-barneko-geruza'] = CUPAT(-0.05, RD - DC + 0.08, lo + 0.35);
  pts['erretinaren-barrunbea'] = CUPAT(-0.45, 0.3, lo + 0.15);
  pts['ikusmen-pedikulua'] = CUPAT(-1.4, 0.24, 2.3 * Math.PI);
  // The stalk's medial end is cut across: its layers show there (2/p3 s10).
  pts['pedikuluaren-kanpoko-geruza'] = CUPAT(-2.12, 0.2, 2.25 * Math.PI);
  pts['pedikuluaren-barneko-geruza'] = CUPAT(-2.12, 0.09, 2.6 * Math.PI);
  pts['kristalino-xixkua'] = CUPAT(LENS_C + 0.1, 0.24, c0 + 0.4);
  pts['kristalinoa'] = pts['kristalino-xixkua'];
  if (fis > 0.01) {
    // The fissure is an opening: a faint ghost of the missing wedge shows where it runs (cup and stalk).
    put('fis', 'ildo-koroidea', turnPart('cu24-fis', [fis], uni(OUTER, INNER, STALK_OUT, STALK_IN), FIS_A - fis, FIS_A + fis, 0.008), '#f2e2c8', '#8a7a5a', { tissue: 'membrane', opacity: 0.35, groups: ['ikusmen-kopa'] });
    pts['ildo-koroidea'] = CUPAT(-0.3, R - 0.1, FIS_A);
  }

  // The hyaloid artery: along the stalk's groove, through the fissure, to the lens's back.
  const hy = clamp01(pose.hyal);
  if (hy > 0.02) {
    const path = curve3([CUPAT(-2.15, 0.14, FIS_A), CUPAT(-1.2, 0.14, FIS_A), CUPAT(-0.55, 0.18, FIS_A), CUPAT(-0.3, 0.3, FIS_A), CUPAT(-0.05, 0.12, FIS_A), CUPAT(LENS_C - 0.32, 0.02, FIS_A)], 30);
    const grow = ss(0, 1, hy);
    const n = Math.max(2, Math.round(path.length * grow));
    put('hyal', 'arteria-hialoidea', vessel(path.slice(0, n), { r0: 0.04, r1: 0.032, sides: 10, n }), C24.artery, C24.arteryDeep, { tissue: 'vessel' });
    pts['arteria-hialoidea'] = CUPAT(-1.0, 0.14, FIS_A);
  }
  pts['begia'] = pts['ikusmen-kopa'];
  return { items, pts };
}

/** Landmarks (sites.ts). */
export const CUP = { centre: [0, 0, 0] as V3, lens: CUPAT(LENS_C, 0, 0), stalkEnd: CUPAT(-2.1, 0, 0) } as const;
