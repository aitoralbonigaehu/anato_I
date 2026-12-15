import type { V3 } from '@/lib/three-d/math';
import type { F2 } from '@/lib/three-d/profile';
import type { Item3 } from '@/lib/three-d/scene';
import { mixHex } from '@/components/scenes/week10/model3d';
import { both, cap2, circ, clamp01, cut, ell, grown, inter, len, lerp, NONE, path2, prism2, putter, q, seg, shell, ss, sunion, uni, type Dim } from '@/components/scenes/week23/kit';
import { FORE_LEN } from './common';
import { C24, G24 } from './tones';

/**
 * Topic 22 (the eye): the embryo's head cut across at the forebrain (diencephalon), both sides, seen from the cranial
 * side (dorsal up, the body's right on the viewer's left). The right side is the one the stages follow.
 *
 * Frame 'block' (x the body's left, y dorsal, z cranial); the cut faces at z = ±FORE_LEN.
 *
 * - `ves` (1/p4): 0..0.35 the optic grooves bulge from the forebrain's sides (22nd day); then they swell into the
 *   optic vesicles, reaching the surface ectoderm. The vesicle's cavity opens into the brain's.
 * - `lens` (1/p4, 2.1/p3): 0..1 the lens placode thickens in the ectoderm facing the vesicle; 1..2 it sinks in (the
 *   lens pit); 2..3 the pit closes and leaves the ectoderm: the lens vesicle (5th week), inside the cup.
 * - `inv` (1/p4 s6): the vesicle's lateral wall folds in with the lens: the optic cup, two layers (outer, inner) with
 *   the intraretinal space between (2/p3). Its narrow tie to the diencephalon is the optic stalk (1/p4 s7).
 * - `fibre` (2.1/p4): the posterior wall's cells lengthen forwards, the primary lens fibres, until the vesicle's
 *   cavity is full (7th week); `sec` secondary fibres added round them all life long (2.1/p5); `cat` a cataract.
 * - `pig` the outer layer gaining pigment (brown, 3.1/p3); `fuse` the inner layer thickening until the intraretinal
 *   space is gone (9th week, 3.1/p4); `coat` the mesenchyme round the cup condensing (choroid, sclera).
 */

export interface ForePose {
  ves: number;
  lens: number;
  inv: number;
  fibre: number;
  sec: number;
  cat: number;
  pig: number;
  fuse: number;
  coat: number;
}
export const FORE0: ForePose = { ves: 0, lens: 0, inv: 0, fibre: 0, sec: 0, cat: 0, pig: 0, fuse: 0, coat: 0 };
/** The 5th week: the cup and the lens vesicle inside it. */
export const FORE_CUP: ForePose = { ...FORE0, ves: 1, lens: 3, inv: 1 };
export interface ForeOpts {
  dim?: Dim;
}

const LO: [number, number] = [-3.05, -2.3];
const HI: [number, number] = [3.05, 2.5];
const Z0 = -FORE_LEN;
const Z1 = FORE_LEN;
const FACE = FORE_LEN + 0.03;

const HEAD = ell(0, 0.1, 2.85, 2.3);
const ECTO_W = 0.09;
const PROS_OUT = ell(0, 0.6, 0.95, 1.25);
const PROS_IN = ell(0, 0.6, 0.6, 0.92);
/** The vesicle's centre and radius once grown (sites.ts ties the cup here). */
export const CUP_C: [number, number] = [-1.95, -0.05];
const R_CUP = 0.66;
const W_WALL = 0.11;
/** The carving that folds the vesicle into a cup: its circle, lateral of the vesicle's centre. */
const R_D = 0.55;
const D_IN = 0.12;
/** The lens vesicle, once in. */
const LENS_C: [number, number] = [-2.2, -0.05];
const R_LENS = 0.26;
const W_LENS = 0.1;

/** A ring (radius r, w thick) open towards −x by the half angle `half` (radians). */
function openRing(c: [number, number], r: number, w: number, half: number): F2 {
  return (x, y) => {
    const dx = x - c[0], dy = y - c[1];
    const d = len(dx, dy);
    const ring = Math.abs(d - r) - w / 2;
    if (half <= 0.001) return ring;
    const phi = Math.acos(Math.max(-1, Math.min(1, -dx / (d || 1))));
    return Math.max(ring, d * Math.sin(half - phi));
  };
}

export function foreModel(pose: ForePose, o: ForeOpts) {
  const items: Item3[] = [];
  const pts: Record<string, V3> = {};
  const put = putter(items, o.dim, 'mesenchyme');
  const at = (x: number, y: number): V3 => [x, y, FACE];
  const ves = q(clamp01(pose.ves), 24);
  const inv = q(clamp01(pose.inv), 24);
  const lens = q(Math.max(0, Math.min(3, pose.lens)), 36);
  const fuse = q(clamp01(pose.fuse), 12);
  const fibre = q(clamp01(pose.fibre), 16);
  const sec = q(clamp01(pose.sec), 8);
  const cat = clamp01(pose.cat);
  const pig = clamp01(pose.pig);
  const coat = q(clamp01(pose.coat), 8);
  const prs = (key: string, deps: readonly number[], f: F2, h = 0.012) => prism2(`fo24-${key}`, deps, f, LO, HI, Z0, Z1, h);

  // ———— the optic vesicle → cup (right side, mirrored) ————
  const grow = ss(0, 1, ves);
  const cx = lerp(-1.05, CUP_C[0], grow);
  const R = lerp(0.18, R_CUP, ss(0.15, 1, ves));
  const C: [number, number] = [cx, CUP_C[1]];
  const B = circ(C[0], C[1], R);
  const dk = lerp(R + R_D + 0.05, 0.12, ss(0, 1, inv));
  const D = circ(C[0] - dk, C[1], R_D);
  const tIn = lerp(D_IN, 0.21, fuse);
  const Dg: F2 = (x, y) => D(x, y) - tIn;
  const stalkR = lerp(0.2, 0.17, inv);
  const OUT_R = sunion(0.18, PROS_OUT, cap2(-0.8, C[1], C[0] + R * 0.5, C[1], stalkR), B);
  const LUM_R = sunion(0.08, PROS_IN, cap2(-0.55, C[1], C[0] + R * 0.5, C[1], lerp(0.08, 0.05, fuse)), circ(C[0], C[1], Math.max(0.01, R - W_WALL)));
  const WALL_R = cut(OUT_R, LUM_R, D);
  const CUPZONE = circ(C[0], C[1], R + 0.02);
  const INNER_R = inter(WALL_R, Dg, CUPZONE);
  const OUTER_R = cut(inter(WALL_R, CUPZONE), Dg);
  const STALK_R = inter(cut(WALL_R, CUPZONE), (x) => x + 0.86);
  const BRAIN = cut(WALL_R, CUPZONE, inter((x) => x + 0.86, (x) => -0.6 - x));
  const k = `${ves}|${inv}|${fuse}`;
  const bothK = (f: F2) => both(f);
  put('brain', 'dientzefaloa', prs(`brain${k}`, [], bothK(cut(BRAIN, STALK_R))), C24.neural, C24.neuralDeep, { tissue: 'neural', groups: ['prosentzefaloa'] });
  pts['dientzefaloa'] = at(0, 1.62);
  pts['prosentzefaloa'] = pts['dientzefaloa'];
  const vesId = inv < 0.35 ? (ves < 0.35 ? 'ikusmen-ildoak' : 'ikusmen-xixkua') : 'ikusmen-kopa';
  const layered = ss(0.3, 0.8, inv);
  put('outer', inv < 0.35 ? vesId : 'koparen-kanpoko-geruza', prs(`outer${k}`, [], bothK(OUTER_R)), mixHex(mixHex(C24.neural, '#7a6ad8', layered), C24.pigment, pig), mixHex(C24.neuralDeep, C24.pigmentDeep, pig), { tissue: 'neural', groups: ['ikusmen-kopa', 'ikusmen-xixkua', 'pigmentu-geruza', 'ikusmen-ildoak'] });
  if (layered > 0.02) put('inner', 'koparen-barneko-geruza', prs(`inner${k}`, [], bothK(INNER_R)), mixHex(C24.neural, C24.retina, layered), C24.retinaDeep, { tissue: 'neural', groups: ['ikusmen-kopa', 'erretina'] });
  put('stalk', inv < 0.35 ? vesId : 'ikusmen-pedikulua', prs(`stalk${k}`, [], bothK(STALK_R)), mixHex(C24.neural, '#8a96f0', 0.3 * inv), C24.neuralDeep, { tissue: 'neural', groups: ['ikusmen-kopa', 'ikusmen-xixkua', 'ikusmen-ildoak'] });
  if (ves < 0.35) pts['ikusmen-ildoak'] = at(-1.0, C[1] + 0.12);
  else if (inv < 0.35) pts['ikusmen-xixkua'] = at(C[0] + R * 0.55, C[1] + R * 0.55);
  if (inv >= 0.35) {
    pts['ikusmen-kopa'] = at(C[0] + R * 0.6, C[1] + R * 0.62);
    pts['koparen-kanpoko-geruza'] = at(C[0] + R * 0.86, C[1] + R * 0.2);
    pts['koparen-barneko-geruza'] = at(C[0] - dk + (R_D + tIn * 0.5) * 0.71, C[1] + (R_D + tIn * 0.5) * 0.71);
    pts['ikusmen-pedikulua'] = at(-1.05, C[1] + 0.02);
    if (pig > 0.3) pts['pigmentu-geruza'] = pts['koparen-kanpoko-geruza'];
    if (layered > 0.3) pts['erretina'] = pts['koparen-barneko-geruza'];
  }
  // The intraretinal space (the vesicle's cavity between the two layers): a dim fill so the gap reads.
  if (inv > 0.35 && fuse < 0.98) {
    const GAP = inter(circ(C[0], C[1], R - W_WALL), (x, y) => -Dg(x, y), CUPZONE);
    put('gap', 'erretinaren-barrunbea', prs(`gap${k}`, [], bothK(GAP), 0.01), G24.cavity, G24.cavityDeep, { tissue: 'membrane', opacity: 0.55 });
    const a = 0.62;
    pts['erretinaren-barrunbea'] = at(C[0] + (R - W_WALL - 0.03) * Math.cos(a), C[1] + (R - W_WALL - 0.03) * Math.sin(a));
  }

  // ———— the lens: placode → pit → vesicle → fibres ————
  const plac = seg(0, 1, lens), k1 = ss(1, 2, lens), k2 = ss(2, 3, lens);
  const lc: [number, number] = [lerp(lerp(-2.98, -2.42, k1), LENS_C[0], k2), LENS_C[1]];
  const half = lens < 2 ? lerp(1.75, 0.8, k1) : lerp(0.8, 0, k2);
  let LENS_WALL: F2 | null = null;
  let PLAC: F2 | null = null;
  if (lens > 0.02 && lens <= 1) PLAC = inter(cap2(-2.78, -0.42, -2.78, 0.32, lerp(0.05, 0.15, plac)), HEAD);
  if (lens > 1) {
    const ring = openRing(lc, R_LENS, W_LENS, half);
    // The pit's rims reach back to the surface until it closes.
    const rimA = lc[0] - R_LENS * Math.cos(half), rimY = R_LENS * Math.sin(half);
    const join = k2 < 0.6 ? uni(cap2(rimA, lc[1] + rimY, -2.8, lc[1] + rimY + 0.08, W_LENS / 2), cap2(rimA, lc[1] - rimY, -2.8, lc[1] - rimY - 0.08, W_LENS / 2)) : NONE;
    LENS_WALL = inter(uni(ring, join), HEAD);
  }
  const lensHole = lens > 1 && k2 < 0.75 ? circ(lc[0] - 0.1, lc[1], R_LENS * 0.95) : null;
  const ECTO = cut(shell(HEAD, ECTO_W), ...(lensHole ? [lensHole] : []), ...(PLAC ? [PLAC] : []), ...(LENS_WALL ? [LENS_WALL] : []));
  put('ecto', 'azaleko-ektodermoa', prs(`ecto${lens}`, [], both(ECTO)), C24.ecto, C24.ectoDeep, { tissue: 'skin' });
  pts['azaleko-ektodermoa'] = at(-1.4, 2.05);
  const lensCol = mixHex(C24.lens, '#ffffff', 0.15);
  if (PLAC) {
    put('placode', 'kristalinoaren-plaka', prs(`plac${lens}`, [], both(PLAC)), lensCol, C24.lensDeep, { tissue: 'epithelium' });
    pts['kristalinoaren-plaka'] = at(-2.72, 0.2);
  }
  // Fibres: the posterior (medial) wall's cells lengthening forwards through the cavity.
  const IN_L = circ(lc[0], lc[1], R_LENS - W_LENS / 2 + 0.005);
  const xf = lerp(lc[0] + R_LENS, lc[0] - R_LENS + 0.05, fibre);
  pts['lens-surface'] = at(-2.78, lc[1]);
  pts['lens-pole'] = at(lc[0] + R_LENS, lc[1]);
  pts['fibre-base'] = at(lc[0] + R_LENS - W_LENS / 2, lc[1]);
  pts['fibre-edge'] = at(Math.min(xf, pts['fibre-base'][0]), lc[1]);
  const FIB = fibre > 0.01 && lens >= 2.9 ? inter(IN_L, (x) => xf - x) : null;
  if (LENS_WALL) {
    const id = k2 < 0.85 ? 'kristalinoaren-hobitxoa' : 'kristalino-xixkua';
    put('lens', id, prs(`lens${lens}`, [], both(LENS_WALL)), lensCol, C24.lensDeep, { tissue: 'epithelium', groups: ['kristalinoa', 'kristalino-xixkua', 'kristalinoaren-hobitxoa'] });
    pts[id] = k2 < 0.85 ? at(lc[0] - 0.05, lc[1] + R_LENS + 0.02) : at(lc[0] - 0.1, lc[1] + R_LENS);
    if (k2 >= 0.85) pts['kristalinoa'] = pts[id];
  }
  if (lens >= 2.9 && fibre < 0.95) {
    // The vesicle's still-empty inside, ahead of the fibres: a dim fill so it reads.
    const CAV = inter(circ(lc[0], lc[1], R_LENS - W_LENS / 2 - 0.005), (x) => x - xf);
    put('lcav', 'kristalinoaren-barrunbea', prs(`lcav${fibre}`, [], both(CAV), 0.01), mixHex(C24.vitreous, '#ffffff', 0.4), C24.vitreousDeep, { tissue: 'membrane', opacity: 0.6, calm: true });
    pts['kristalinoaren-barrunbea'] = at(lerp(lc[0] - R_LENS, xf, 0.5) + 0.02, lc[1]);
  }
  // The fibres, the secondary fibres' rings and the cataract's cloud are cut out of each other: one prism per
  // place, no coincident cut faces (they all run the full slab depth). The cloud takes the centre; the outer ring
  // stays visible round it.
  const nSec = sec > 0.02 && FIB ? Math.max(1, Math.round(sec * 3)) : 0;
  const CAT = cat > 0.02 && FIB ? circ(lc[0] + 0.02, lc[1], 0.165) : null;
  const SEC_RAW = nSec ? inter(uni(...[0.07, 0.13, 0.19].slice(0, nSec).map((r) => shell(circ(lc[0] + 0.02, lc[1], r), 0.014))), IN_L) : null;
  const SEC_S = SEC_RAW && CAT ? cut(SEC_RAW, CAT) : SEC_RAW;
  const fKey = `${fibre}-${nSec}-${CAT ? 1 : 0}`;
  if (FIB) {
    // Each fibre a long cell along x; they meet the anterior wall when fibre = 1.
    const lines = [-0.16, -0.08, 0, 0.08, 0.16].map((y) => path2([[xf, lc[1] + y], [lc[0] + R_LENS, lc[1] + y * 1.1]], 0.012));
    const minus = [SEC_RAW, CAT].filter((f): f is F2 => !!f);
    const FIB_S = minus.length ? cut(FIB, uni(...minus)) : FIB;
    put('fibre', 'kristalino-zuntzak', prs(`fibre${fKey}`, [], both(FIB_S)), C24.fibre, C24.lensDeep, { tissue: 'epithelium', groups: ['kristalinoa'] });
    put('fibre-l', 'kristalino-zuntzak', prs(`fibrel${fKey}`, [], both(inter(uni(...lines), FIB_S)), 0.008), mixHex(C24.lens, '#2a5a8a', 0.25), C24.lensDeep, { tissue: 'epithelium', groups: ['kristalinoa'], calm: true });
    pts['kristalino-zuntzak'] = at(lerp(xf, lc[0] + R_LENS, 0.5), lc[1] + 0.04);
  }
  if (SEC_S) {
    put('sec', 'zuntz-sekundarioak', prs(`sec${nSec}-${CAT ? 1 : 0}`, [], both(SEC_S)), mixHex(C24.fibre, '#5a9ad8', 0.35), C24.lensDeep, { tissue: 'epithelium', groups: ['kristalinoa'] });
    // On the middle ring; with the cloud, on the outer ring above it.
    pts['zuntz-sekundarioak'] = CAT ? at(lc[0] + 0.02, lc[1] + 0.19) : at(lc[0] + 0.02, lc[1] + 0.13);
  }
  if (CAT) {
    // Solid from the start, the fibres' colour clouding over: no hole while it fades in.
    put('cat', 'katarata', prs('cat2', [], both(CAT), 0.01), mixHex(C24.fibre, '#c9c4bc', ss(0, 1, cat)), mixHex(C24.lensDeep, '#6a645a', ss(0, 1, cat)), { tissue: 'membrane' });
    pts['katarata'] = at(lc[0] + 0.02, lc[1] - 0.06);
  }

  // ———— the mesenchyme round the cup condensing (choroid inside, sclera outside) ————
  if (coat > 0.02) {
    const front = (x: number) => -2.45 - x;
    const CHO = inter(shell(circ(C[0], C[1], R + 0.1), 0.08 * coat), front);
    const SCL = inter(shell(circ(C[0], C[1], R + 0.22), 0.1 * coat), (x) => -2.5 - x);
    put('cho', 'koroidea', prs(`cho${coat}${ves}`, [], both(cut(CHO, OUT_R))), C24.choroid, C24.choroidDeep, { tissue: 'vessel' });
    put('scl', 'esklerotika', prs(`scl${coat}${ves}`, [], both(cut(SCL, OUT_R))), C24.sclera, C24.scleraDeep, { tissue: 'tendon' });
    pts['koroidea'] = at(C[0] + (R + 0.1) * 0.5, C[1] - (R + 0.1) * 0.86);
    pts['esklerotika'] = at(C[0] + (R + 0.22) * 0.34, C[1] - (R + 0.22) * 0.94);
  }

  // ———— the mesenchyme (ground) ————
  const solids: F2[] = [OUT_R, LUM_R];
  if (PLAC) solids.push(PLAC);
  if (LENS_WALL) solids.push(LENS_WALL, circ(lc[0], lc[1], R_LENS));
  if (inv > 0.2) solids.push(inter(D, CUPZONE));
  if (coat > 0.02) solids.push(inter(circ(C[0], C[1], R + 0.22 + 0.05 * coat), (x) => -2.5 - x));
  const MES = cut(grown(HEAD, -ECTO_W), both(uni(...solids)));
  put('mes', 'mesenkima', prs(`mes${k}${lens}`, [], MES, 0.016), G24.mes, G24.mesDeep, { tissue: 'mesenchyme', ground: true });
  pts['mesenkima'] = at(-0.9, -1.4);
  // The cup's cavity (where the vitreous will be) between the lens and the inner layer.
  if (inv > 0.5) {
    const VIT = cut(inter(D, CUPZONE), Dg, circ(lc[0], lc[1], R_LENS + W_LENS / 2));
    put('vit', 'koparen-barrunbea', prs(`vit${k}${lens}`, [], both(VIT), 0.012), mixHex(C24.vitreous, G24.mes, 0.3), C24.vitreousDeep, { tissue: 'membrane', opacity: 0.6, calm: true });
  }
  pts['begia'] = at(C[0], C[1]);
  return { items, pts };
}

/** Landmarks (sites.ts): the cup's centre and the lens, on the front face. */
export const FORE = {
  cup: [CUP_C[0], CUP_C[1], 0] as V3,
  lens: [LENS_C[0], LENS_C[1], 0] as V3,
  face: FACE,
} as const;
