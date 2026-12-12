import type { V3 } from '@/lib/three-d/math';
import { curve3 } from '@/lib/three-d/mesh';
import { cachedBlob } from '@/lib/three-d/mesh-cache';
import { deformBy } from '@/lib/three-d/sdf';
import type { F2 } from '@/lib/three-d/profile';
import type { Item3 } from '@/lib/three-d/scene';
import { mixHex, routeLength, vesselRouteOf } from '@/components/scenes/week10/model3d';
import { OTIC_LEN } from './common';
import { both, cap2, cellsOf, circ, clamp01, cut, ell, grown, inter, len, lerp, NONE, path2, prism, prism2, putter, q, shell, ss, sunion, uni, type Dim } from './kit';
import { C23, G23 } from './tones';

/**
 * Topic 21 (the ear): the embryo's head cut across at the hindbrain, both sides, seen from the cranial side (dorsal
 * up, the body's right on the viewer's left). The right side is the one the stages follow; the left is its mirror.
 *
 * Frame 'block' (x the body's left, y dorsal, z cranial); the cut faces at z = ±OTIC_LEN. The parts are regions of
 * the section extruded through the block, so the front face reads as the notes' drawings.
 *
 * - `pit` (2.1/p3): 0..1 the otic placode thickens in the surface ectoderm beside the hindbrain (22nd day); 1..2 it
 *   sinks into the mesenchyme as the otic pit, its mouth narrowing; 2..3 the pit closes, leaves the ectoderm and
 *   moves in as the otic vesicle.
 * - `gang` (2.1/p4–p6): cells leaving the vesicle's medial wall and neural crest cells gather into the
 *   stato-acoustic ganglion; `flow` moves them.
 * - `lab` the vesicle drawn as the utricle above and the saccule below (the inner ear of the later stages).
 * - `oss` (3/p3–p5): the ossicles condense in the mesenchyme between the vesicle and the first pouch (malleus and
 *   incus from arch I, orange; the stapes from arch II, blue), then (1..2) take their shapes.
 * - `cav` (3.1/p3, p8): 0..1 the first pouch reaches out and its end widens (the primitive tympanic cavity); 1..2
 *   the 8th month: the mesenchyme round the ossicles dies and the cavity spreads round them. The pouch's stem is
 *   the auditory tube.
 * - `meat` the first cleft deepening into the external acoustic meatus; `plug` the meatal plug filling its end,
 *   `open` the plug's cells dying (apoptosis) so the meatus opens. `memb` the tympanic membrane's three layers.
 */

export interface OticPose {
  pit: number;
  gang: number;
  flow: number;
  lab: number;
  oss: number;
  cav: number;
  meat: number;
  plug: number;
  open: number;
  memb: number;
  chain: number;
}
export const OTIC0: OticPose = { pit: 0, gang: 0, flow: 0, lab: 0, oss: 0, cav: 0, meat: 0, plug: 0, open: 0, memb: 0, chain: 0 };
/** The fetal ear's section, ready for the middle ear (3): vesicle in, the labyrinth's chambers, the ganglion. */
export const OTIC_FETAL: OticPose = { ...OTIC0, pit: 3, gang: 1, lab: 1 };
export interface OticOpts {
  dim?: Dim;
}

const LO: [number, number] = [-3.1, -2.4];
const HI: [number, number] = [3.1, 2.7];
const Z0 = -OTIC_LEN;
const Z1 = OTIC_LEN;
const FACE = OTIC_LEN + 0.03;

// ———————————————————————— the fixed parts (right side; `both` mirrors them) ————————————————————————

/** The head, with the arch region swelling out at each side where the first cleft and the meatus sink in (so they have depth). */
const HEAD_K = 0.35;
/** As `sunion(HEAD_K, ell(0, 0.15, 2.85, 2.35), both(ell(-2.45, -0.95, 0.45, 0.55)))`, written out: it is sampled a lot. */
const HEAD0: F2 = (x, y) => {
  const a = (len(x / 2.85, (y - 0.15) / 2.35) - 1) * 2.35;
  const b = (len((Math.abs(x) - 2.45) / 0.45, (y + 0.95) / 0.55) - 1) * 0.45;
  if (b >= a + HEAD_K) return a;
  if (a >= b + HEAD_K) return b;
  const h = 0.5 + (0.5 * (b - a)) / HEAD_K;
  return b + (a - b) * h - HEAD_K * h * (1 - h);
};
const TUBE_OUT = ell(0, 1.15, 0.62, 0.86);
const TUBE_IN = ell(0, 1.12, 0.14, 0.58);
const NOTO = circ(0, 0.02, 0.14);
const PHAR_IN = ell(0, -1.2, 1.25, 0.26);
/** The placode's place on the surface, and the way in. */
const SURF: [number, number] = [-2.72, 0.85];
/** Straight out of the head there. */
const OUT: [number, number] = [-0.935, 0.354];
/** The vesicle once in (sites.ts ties the labyrinth here). */
export const VES: [number, number] = [-1.62, 0.85];
const R_VES = 0.4;
const W_VES = 0.14;
/** The ganglion's place: medial to the vesicle, ventral. */
const GANG: [number, number] = [-1.02, 0.32];

/** The ossicles' line (malleus handle at the membrane → stapes footplate at the vesicle). */
const MALLEUS: [number, number][] = [[-2.17, -0.74], [-2.1, -0.5], [-2.04, -0.32]];
const INCUS: [number, number][] = [[-1.84, -0.28], [-1.74, -0.04]];
const STAPES: [number, number][] = [[-1.76, 0.02], [-1.82, 0.28], [-1.88, 0.47]];
/** The membrane's place: between the meatus's end (lateral) and the pouch's end (medial). */
const MEMB_X = [-2.42, -2.18] as const;
const MEMB_Y = [-1.2, -0.72] as const;
const layerX = [MEMB_X[0] + 0.035, (MEMB_X[0] + MEMB_X[1]) / 2, MEMB_X[1] - 0.035];
const at = (x: number, y: number): V3 => [x, y, FACE];

/** Follow the ventral rims of the cleft and pouch into the two epithelia.
 * The middle trace stays in the intervening mesenchyme. All three are read together. */
export const tympanicLayers = [
  { color: C23.ecto, rim: [at(-2.72, -1.18), at(-2.58, -1.175), at(-2.5, -1.16), at(-2.42, -1.13)] },
  { color: C23.meso, rim: [at(-2.3, -1.37), at(-2.3, MEMB_Y[0])] },
  { color: C23.endo, rim: [at(-1.78, -1.2), at(-1.9, -1.24), at(-2.0, -1.24), at(-2.12, -1.22), at(-2.21, -1.19)] },
].map(({ color, rim }, i) => ({
  color, rim: [...rim, at(layerX[i], -1.1)], end: at(layerX[i], -0.81),
}));

const L = (kps: readonly V3[], n = 20) => curve3(kps as V3[], n);
const CELLS = cellsOf(10, 0.05);
const cellMesh = (r = 0.055) => cachedBlob({ center: [0, 0, 0], radii: [r, r, r * 0.7], rings: 6, sides: 8 });

/** `a` with `b` taken out, the edge between them rounded by `k` (a smooth cut). */
const hollowed = (a: F2, b: F2, k: number): F2 => (x, y) => {
  const d = a(x, y), e = -b(x, y);
  const h = clamp01(0.5 + (0.5 * (d - e)) / k);
  return e + (d - e) * h + k * h * (1 - h);
};

export function oticModel(pose: OticPose, o: OticOpts) {
  const items: Item3[] = [];
  const pts: Record<string, V3> = {};
  const put = putter(items, o.dim, 'mesenchyme');

  const pit = clamp01(pose.pit / 3) * 3;
  const pq = q(pit, 36);
  // ——— the otic placode → pit → vesicle: one sheet all along ———
  // The hollow (HOLLOW) is a ball coming in from outside and the neck behind it. The wall is whatever of the head
  // lies within `w` of it: a lens under the skin before the ball touches it (the placode), a cup whose lips run on
  // into the ectoderm (the pit), a closed ring (the vesicle), its stalk thinning until it lets go.
  const thick = ss(0, 1, pq), sink = ss(1, 2, pq), close = ss(2, 2.4, pq), leave = ss(2.3, 3, pq);
  const ballR = lerp(0.42, R_VES - W_VES / 2, sink);
  const w = pq <= 1 ? lerp(0.02, 0.23, thick) : lerp(0.23, W_VES, sink);
  const PIT_IN: [number, number] = [SURF[0] + 0.56, SURF[1] - 0.06];
  const vesC: [number, number] = [
    lerp(lerp(SURF[0] + OUT[0] * ballR, PIT_IN[0], sink), VES[0], leave),
    lerp(lerp(SURF[1] + OUT[1] * ballR, PIT_IN[1], sink), VES[1], leave),
  ];
  const MOUTH: [number, number] = [SURF[0] + OUT[0] * 0.5, SURF[1] + OUT[1] * 0.5];
  // The neck's half width: as wide as the ball at first, narrowing to the mouth, then shut.
  const neck = lerp(lerp(ballR * 0.9, 0.12, ss(1.3, 2, pq)), -0.03, close);
  pts['pit-surface'] = at(...SURF);
  pts['pit-floor'] = at(vesC[0] - OUT[0] * ballR, vesC[1] - OUT[1] * ballR);
  const stalk = neck + w * (1 - ss(2.35, 2.7, pq));
  const BALL = circ(vesC[0], vesC[1], ballR);
  const HOLLOW = neck > -0.02 ? sunion(0.1, BALL, cap2(vesC[0], vesC[1], MOUTH[0], MOUTH[1], neck)) : BALL;
  const AROUND = stalk > 0.004 ? sunion(0.12, circ(vesC[0], vesC[1], ballR + w), cap2(vesC[0], vesC[1], MOUTH[0], MOUTH[1], stalk)) : circ(vesC[0], vesC[1], ballR + w);

  // ——— the first cleft → external acoustic meatus; the first pouch → cavity and tube ———
  const meat = clamp01(pose.meat);
  const tipX = lerp(-2.75, MEMB_X[0] - 0.16, meat);
  const CLEFT = path2([[-3.3, -1.0], [tipX, -0.98]], lerp(0.13, 0.16, meat));
  const cav = clamp01(pose.cav / 2) * 2;
  const cq = q(cav, 24);
  const reach = ss(0, 1, cq);
  const pouchTip = lerp(-1.95, MEMB_X[1] + 0.13, reach);
  const POUCH = path2([[-1.0, -1.15], [-1.6, -1.02], [pouchTip, -0.97]], 0.13);
  const widen = ss(0, 1, cq);
  const around = ss(1, 2, cq);
  const CAVITY = inter(
    uni(ell(lerp(-1.95, -2.0, widen), -0.95, 0.06 + 0.24 * widen, 0.05 + 0.2 * widen), around > 0.01 ? ell(-1.98, -0.38, 0.12 + 0.34 * around, 0.1 + 0.62 * around) : NONE),
    (x) => MEMB_X[1] - x,
  );
  const PHAR0 = sunion(0.22, PHAR_IN, POUCH);
  const PHAR = cq > 0.01 ? sunion(0.12, PHAR0, CAVITY) : PHAR0;
  const PHAR_WALL = cut(grown(PHAR, 0.09), PHAR);

  const lab = clamp01(pose.lab);
  const WHOLE = cut(HEAD0, both(CLEFT));
  const pitOpen = pq > 1 && neck > -0.02;
  // The head with the pit's hollow open to the outside, its lips rounded.
  const HEAD = pitOpen ? hollowed(WHOLE, both(HOLLOW), 0.1) : WHOLE;
  const VES_LUMEN = pq > 1 && lab < 0.02 ? (pitOpen ? inter(BALL, HEAD0) : BALL) : NONE;
  const VES_WALL = lab < 0.02 && pq > 0.02 ? (pitOpen ? inter(AROUND, HEAD) : cut(inter(AROUND, HEAD), pq > 1 ? HOLLOW : NONE)) : NONE;
  // The labyrinth's chambers (utricle above, saccule below) instead of the vesicle.
  const U: [number, number] = [lerp(VES[0], -1.6, lab), lerp(VES[1], 1.1, lab)];
  const S: [number, number] = [lerp(VES[0], -1.72, lab), lerp(VES[1], 0.58, lab)];
  const rU = lerp(R_VES, 0.27, lab), rS = lerp(R_VES, 0.22, lab);

  // The meatal plug: the meatus's inner end filled with ectoderm cells.
  const plug = clamp01(pose.plug) * (1 - ss(0, 1, clamp01(pose.open)));
  const PLUG = plug > 0.02 ? inter(both(path2([[-2.62, -0.98], [MEMB_X[0] - 0.14, -0.98]], 0.15 * plug)), HEAD0) : NONE;
  // The tympanic membrane, once meatus and pouch meet: three layers.
  const memb = clamp01(pose.memb);
  const MEMB_ALL = memb > 0.02 ? both(inter((x) => Math.max(MEMB_X[0] - x, x - MEMB_X[1]), (_x, y) => Math.max(MEMB_Y[0] - y, y - MEMB_Y[1]))) : NONE;
  // The surface ectoderm: a skin over the head, open at the pit's mouth, lining the cleft.
  const ECTO = cut(shell(HEAD, 0.07), both(VES_WALL), PLUG, MEMB_ALL);
  const MEMB_OUT = inter((x) => Math.max(MEMB_X[0] - x, x - (MEMB_X[0] + 0.07)), (_x, y) => Math.max(MEMB_Y[0] - y, y - MEMB_Y[1]));
  const MEMB_MID = inter((x) => Math.max(MEMB_X[0] + 0.07 - x, x - (MEMB_X[1] - 0.07)), (_x, y) => Math.max(MEMB_Y[0] - y, y - MEMB_Y[1]));
  const MEMB_IN = inter((x) => Math.max(MEMB_X[1] - 0.07 - x, x - MEMB_X[1]), (_x, y) => Math.max(MEMB_Y[0] - y, y - MEMB_Y[1]));

  // The ossicles: condensations, then shapes.
  const oss = clamp01(pose.oss / 2) * 2;
  const grow = ss(0, 1, oss), shape = ss(1, 2, oss);
  const osR = (r: number) => r * lerp(1.9, 1, shape) * grow;
  const MAL = oss > 0.02 ? path2(MALLEUS, osR(0.07)) : NONE;
  const MAL_HEAD = oss > 0.02 ? circ(-2.03, -0.3, osR(0.13)) : NONE;
  const INC = oss > 0.02 ? uni(circ(-1.84, -0.26, osR(0.12)), path2(INCUS, osR(0.06))) : NONE;
  const STA = oss > 0.02 ? uni(path2(STAPES, osR(0.05)), cap2(-1.95, 0.44, -1.8, 0.54, osR(0.04))) : NONE;
  const OSS = uni(MAL, MAL_HEAD, INC, STA);

  // ——— the ground: mesenchyme between everything ———
  const gang = clamp01(pose.gang);
  const GANG_R = gang > 0.02 ? ell(GANG[0], GANG[1], 0.08 + 0.2 * gang, 0.07 + 0.16 * gang) : NONE;
  const PARTS = uni(TUBE_OUT, NOTO, both(PHAR_WALL), both(PHAR), both(VES_WALL), both(VES_LUMEN), lab > 0.02 ? both(uni(circ(U[0], U[1], rU + 0.07), circ(S[0], S[1], rS + 0.07))) : NONE, both(GANG_R), both(OSS), both(PLUG), memb > 0.02 ? both(uni(MEMB_OUT, MEMB_MID, MEMB_IN)) : NONE);
  const kG = [pq, cq, q(meat, 12), q(oss, 16), q(gang, 12), q(lab, 12), q(plug, 12), memb > 0.02 ? 1 : 0];
  const MES = cut(grown(HEAD, -0.07), PARTS);
  put('mes', 'mesenkima', prism2('ot23-mes', kG, MES, LO, HI, Z0, Z1, 0.02), G23.mes, G23.mesDeep, { ground: true });
  // Cavities (the cleft, the meatus, the pharynx's and pouch's lumen) stay open: a darker floor far behind.
  put('void', undefined, prism2('ot23-void', [q(meat, 12), cq], uni(both(inter(CLEFT, HEAD0)), both(PHAR)), LO, HI, Z0, Z0 + 0.05, 0.02), G23.cavity, G23.cavityDeep, { ground: true });

  // The ectoderm lining the cleft (then the meatus): its own part, so the groove can be pointed at.
  const LINING = inter(ECTO, both(path2([[-3.4, -1.0], [tipX + 0.1, -0.98]], lerp(0.13, 0.16, meat) + 0.09)));
  const kE = [pq, q(meat, 12), q(plug, 12), memb > 0.02 ? 1 : 0];
  put('ecto', 'azaleko-ektodermoa', prism2('ot23-ecto', kE, cut(ECTO, LINING), LO, HI, Z0, Z1, 0.012), C23.ecto, C23.ectoDeep, { tissue: 'epithelium' });
  const cleftId = meat > 0.3 ? 'kanpoko-entzumen-hodia' : 'lehen-arraildura';
  put('cleft', cleftId, prism2('ot23-cleft', kE, LINING, LO, HI, Z0, Z1, 0.012), mixHex(C23.ecto, '#c98a6a', 0.25), C23.ectoDeep, { tissue: 'epithelium', groups: ['lehen-arraildura', 'kanpoko-entzumen-hodia', 'azaleko-ektodermoa'] });
  pts['azaleko-ektodermoa'] = at(-0.9, 2.42);
  // The hindbrain and the notochord.
  put('tube', 'erronbentzefaloa', prism2('ot23-tube', [], cut(TUBE_OUT, TUBE_IN), LO, HI, Z0, Z1), C23.tube, C23.tubeDeep, { tissue: 'neural' });
  pts['erronbentzefaloa'] = at(-0.42, 1.2);
  put('noto', 'notokorda', prism2('ot23-noto', [], NOTO, LO, HI, Z0, Z1), C23.notochord, '#4a5568', { tissue: 'cartilage' });
  pts['notokorda'] = at(0, 0.02);
  // The pharynx's endoderm, its first pouch, the tympanic cavity and the tube.
  const endoC = C23.endo;
  put('phar', 'faringea', prism2('ot23-phar', [cq, memb > 0.02 ? 1 : 0], inter(both(PHAR_WALL), (x) => Math.abs(x) - 1.0), LO, HI, Z0, Z1), endoC, C23.endoDeep, { tissue: 'epithelium' });
  pts['faringea'] = at(0, -1.52);
  const pouchWall = cut(inter(both(PHAR_WALL), (x) => 0.988 - Math.abs(x)), MEMB_ALL);
  const cavIds = cq > 1.02 ? 'tinpano-kutxa' : 'hasierako-tinpano-kutxa';
  if (cq < 0.05) {
    put('pouch', 'lehen-poltsa', prism2('ot23-pouch', [cq, memb > 0.02 ? 1 : 0], pouchWall, LO, HI, Z0, Z1), endoC, C23.endoDeep, { tissue: 'epithelium' });
    pts['lehen-poltsa'] = at(-1.6, -0.86);
  } else {
    // The stem (the auditory tube) and the widened end (the cavity): one lining, two names.
    put('pouch', 'eustakioren-tronpa', prism2('ot23-pouch-stem', [cq, memb > 0.02 ? 1 : 0], inter(pouchWall, (x) => Math.abs(x) - 1.78), LO, HI, Z0, Z1), endoC, C23.endoDeep, { tissue: 'epithelium', groups: ['lehen-poltsa'] });
    put('cavity', cavIds, prism2('ot23-pouch-end', [cq, memb > 0.02 ? 1 : 0], inter(pouchWall, (x) => 1.78 - Math.abs(x)), LO, HI, Z0, Z1), endoC, C23.endoDeep, { tissue: 'epithelium', groups: ['lehen-poltsa', 'tinpano-kutxa', 'hasierako-tinpano-kutxa'] });
    pts['eustakioren-tronpa'] = at(-1.4, -0.92);
    pts['lehen-poltsa'] = pts['eustakioren-tronpa'];
    pts[cavIds] = around > 0.3 ? at(-2.3, -0.3) : at(-2.0, -0.78);
  }
  // The cleft / meatus: its lining is the ectoderm; named where the groove is.
  // On the cleft's lining (its lower wall), not in the groove's empty middle.
  const wallY = -0.99 - (lerp(0.13, 0.16, meat) + 0.045);
  // The early cleft: named on the lining round its floor; once it sinks as the meatus, on its lower wall.
  pts['lehen-arraildura'] = meat > 0.05 ? at(-2.72, wallY) : at(tipX + 0.13 + 0.035, -0.98);
  if (meat > 0.05) pts['kanpoko-entzumen-hodia'] = at(lerp(-2.78, -2.62, meat), wallY);

  // The placode, pit or vesicle.
  const vesKey = [pq, q(lab, 12)];
  if (pq <= 1) {
    put('vesicle', 'entzumen-plakoda', prism2('ot23-ves', vesKey, both(VES_WALL), LO, HI, Z0, Z1, 0.012), mixHex(C23.ecto, C23.vesicle, thick), C23.vesicleDeep, { tissue: 'epithelium', groups: ['azaleko-ektodermoa'] });
    pts['entzumen-plakoda'] = at(SURF[0] - OUT[0] * 0.12, SURF[1] - OUT[1] * 0.12);
  } else if (lab < 0.02) {
    const id = pq < 2.3 ? 'entzumen-hobitxoa' : 'entzumen-xixkua';
    put('vesicle', id, prism2('ot23-ves', vesKey, both(VES_WALL), LO, HI, Z0, Z1, 0.012), C23.vesicle, C23.vesicleDeep, { tissue: 'epithelium', groups: ['entzumen-plakoda', 'entzumen-hobitxoa', 'entzumen-xixkua'] });
    // Open to the outside, the pit is a groove through the block; once shut, its own fluid fills it.
    const fill = ss(2.25, 2.75, pq);
    if (fill > 0.01) put('ves-lumen', undefined, prism2('ot23-ves-lumen', vesKey, both(VES_LUMEN), LO, HI, Z0, lerp(Z0 + 0.06, Z1 - 0.06, q(fill, 12)), 0.012), mixHex(C23.endolymph, '#ffffff', 0.2), C23.endolymphDeep, { tissue: 'membrane', ground: true });
    // On the wall's inner (medial) side: never over the mouth.
    pts[id] = at(vesC[0] + (ballR + w / 2) * 0.8, vesC[1] - (ballR + w / 2) * 0.6);
  } else {
    const UTR = shell(circ(U[0], U[1], rU + 0.07), 0.13);
    const SAC = cut(shell(circ(S[0], S[1], rS + 0.07), 0.13), circ(U[0], U[1], rU + 0.07));
    put('utricle', 'utrikulua', prism2('ot23-utr', vesKey, both(UTR), LO, HI, Z0, Z1, 0.012), mixHex(C23.vesicle, C23.utricle, lab), C23.utricleDeep, { tissue: 'epithelium', groups: ['entzumen-xixkua', 'barneko-belarria', 'mintzezko-labirintoa'] });
    put('saccule', 'sakulua', prism2('ot23-sac', vesKey, both(SAC), LO, HI, Z0, Z1, 0.012), mixHex(C23.vesicle, C23.saccule, lab), C23.sacculeDeep, { tissue: 'epithelium', groups: ['entzumen-xixkua', 'barneko-belarria', 'mintzezko-labirintoa'] });
    put('lab-lumen', undefined, prism2('ot23-lab-lumen', vesKey, both(uni(circ(U[0], U[1], rU - 0.06), cut(circ(S[0], S[1], rS - 0.06), circ(U[0], U[1], rU + 0.07)))), LO, HI, Z0, Z1 - 0.06, 0.012), mixHex(C23.endolymph, '#ffffff', 0.2), C23.endolymphDeep, { tissue: 'membrane', ground: true });
    pts['utrikulua'] = at(U[0], U[1] + rU);
    pts['sakulua'] = at(S[0] - rS - 0.02, S[1] - 0.06);
    pts['entzumen-xixkua'] = pts['utrikulua'];
    pts['barneko-belarria'] = pts['utrikulua'];
  }

  // ——— the ganglion and the cells that make it ———
  if (gang > 0.02) {
    put('gang', 'gongoil-estatoakustikoa', prism2('ot23-gang', [q(gang, 12)], both(GANG_R), LO, HI, Z0, Z1, 0.012), C23.ganglion, C23.ganglionDeep, { tissue: 'nerve', groups: ['gandor-neuraleko-zelulak', 'xixkuko-zelulak'] });
    pts['gongoil-estatoakustikoa'] = at(GANG[0], GANG[1]);
  }
  const show = clamp01(pose.gang * 3) * (1 - ss(0.85, 1, pose.gang));
  if (show > 0.02) {
    const crest = vesselRouteOf(L([[-0.5, 1.95, FACE], [-0.85, 1.4, FACE], [-0.98, 0.85, FACE], [GANG[0], GANG[1] + 0.05, FACE]], 18));
    const ves = vesselRouteOf(L([[VES[0] + R_VES - 0.02, VES[1] - 0.1, FACE], [-1.18, 0.6, FACE], [GANG[0] - 0.05, GANG[1] + 0.05, FACE]], 14));
    items.push({ key: 'crest-cells', id: 'gandor-neuraleko-zelulak', mesh: cellMesh(), color: C23.crest, deep: C23.crestDeep, tissue: 'skin', stream: { route: crest, phase: pose.flow * (0.7 / routeLength(crest)), grow: show, ...CELLS } });
    items.push({ key: 'ves-cells', id: 'xixkuko-zelulak', mesh: cellMesh(), color: C23.vesicle, deep: C23.vesicleDeep, tissue: 'skin', stream: { route: ves, phase: pose.flow * (0.5 / routeLength(ves)), grow: show, ...CELLS } });
    // The same cells held still along their way (the flat picture has no stream), a dotted trail.
    const centres = (line: readonly [number, number][], n: number) =>
      Array.from({ length: n - 1 }, (_, j) => {
        const u = ((j + 1) / n) * (line.length - 1), k = Math.min(line.length - 2, Math.floor(u)), f = u - k;
        return [lerp(line[k][0], line[k + 1][0], f), lerp(line[k][1], line[k + 1][1], f)] as [number, number];
      });
    const cC = centres([[-0.5, 1.95], [-0.85, 1.4], [-0.98, 0.85], [GANG[0], GANG[1] + 0.05]], 9);
    const cV = centres([[VES[0] + R_VES - 0.02, VES[1] - 0.1], [-1.18, 0.6], [GANG[0] - 0.05, GANG[1] + 0.05]], 6);
    const dots = (cs: [number, number][]) => uni(...cs.map(([x, y]) => circ(x, y, 0.06)));
    // Standing a little proud of the cut face, so they are what the eye (and the pointer) meets there.
    const op = 0.85 * ss(0, 0.3, show);
    put('crest-trail', 'gandor-neuraleko-zelulak', prism('ot23-crest-trail', [], dots(cC), LO, HI, Z1 - 0.12, Z1 + 0.025, 0.01), C23.crest, C23.crestDeep, { tissue: 'skin', opacity: op });
    put('ves-trail', 'xixkuko-zelulak', prism('ot23-ves-trail', [], dots(cV), LO, HI, Z1 - 0.12, Z1 + 0.025, 0.01), C23.vesicle, C23.vesicleDeep, { tissue: 'skin', opacity: op });
    pts['gandor-neuraleko-zelulak'] = at(...cC[2]);
    pts['xixkuko-zelulak'] = at(...cV[2]);
  } else if (gang > 0.5) {
    // Arrived: the cells are the ganglion now.
    pts['gandor-neuraleko-zelulak'] = at(GANG[0] - 0.06, GANG[1] + 0.08);
    pts['xixkuko-zelulak'] = at(GANG[0] + 0.06, GANG[1] - 0.06);
  }

  // ——— the ossicles ———
  if (oss > 0.02) {
    const cI = mixHex(G23.mes, C23.archI, 0.35 + 0.65 * grow), cII = mixHex(G23.mes, C23.archII, 0.35 + 0.65 * grow);
    const ids = shape > 0.4;
    const kO = [q(oss, 16)];
    // Keep the chain just proud of the opened cavity's cut face. Otherwise its lining
    // hides the footplate and the coplanar joints flicker under the moving trace.
    const relief = cq === 2 ? 0.004 : 0;
    put('malleus', ids ? 'mailua' : 'hezurtxoen-metaketak', prism2('ot23-mal', kO, both(uni(MAL, MAL_HEAD)), LO, HI, Z0 * 0.6, Z1 + relief, 0.012), cI, C23.archIDeep, { tissue: 'cartilage', groups: ['hezurtxoak', 'hezurtxoen-metaketak', 'mailua'] });
    put('incus', ids ? 'ingudea' : 'hezurtxoen-metaketak', prism2('ot23-inc', kO, both(INC), LO, HI, Z0 * 0.6, Z1 + 2 * relief, 0.012), cI, C23.archIDeep, { tissue: 'cartilage', groups: ['hezurtxoak', 'hezurtxoen-metaketak', 'ingudea'] });
    put('stapes', ids ? 'ointokia' : 'hezurtxoen-metaketak', prism2('ot23-sta', kO, both(STA), LO, HI, Z0 * 0.6, Z1 + 3 * relief, 0.012), cII, C23.archIIDeep, { tissue: 'cartilage', groups: ['hezurtxoak', 'hezurtxoen-metaketak', 'ointokia'] });
    pts['mailua'] = at(-2.06, -0.28);
    pts['ingudea'] = at(-1.82, -0.24);
    pts['ointokia'] = at(-1.8, 0.2);
    pts['hezurtxoak'] = pts['ingudea'];
    pts['hezurtxoen-metaketak'] = pts['ingudea'];
  }

  // ——— the meatal plug and the tympanic membrane ———
  if (plug > 0.02) {
    put('plug', 'meato-tapoia', prism2('ot23-plug', [q(plug, 12)], PLUG, LO, HI, Z0, Z1, 0.012), mixHex(C23.ecto, '#ffffff', 0.25), C23.ectoDeep, { tissue: 'epithelium' });
    pts['meato-tapoia'] = at(-2.5, -0.98);
  }
  const open = clamp01(pose.open);
  if (open > 0.02 && open < 0.98) {
    // The plug's cells dying: small fragments drifting out of the meatus.
    const r = vesselRouteOf(L([[-2.45, -0.98, FACE], [-2.7, -1.0, FACE], [-3.05, -1.02, FACE]], 10));
    items.push({ key: 'apoptosis', id: 'meato-tapoia', mesh: cellMesh(0.04), color: '#c9d6ea', deep: C23.ectoDeep, tissue: 'skin', stream: { route: r, phase: pose.flow * (0.5 / routeLength(r)), grow: Math.sin(open * Math.PI), ...CELLS } });
  }
  if (memb > 0.02) {
    const g = (c: string) => mixHex('#e9d6c0', c, memb);
    put('memb-out', 'tinpano-kanpoko-epitelioa', prism2('ot23-memb-o', [], both(MEMB_OUT), LO, HI, Z0, Z1, 0.01), g(C23.ecto), C23.ectoDeep, { tissue: 'membrane', groups: ['tinpano-mintza'] });
    put('memb-mid', 'tinpano-tarteko-geruza', prism2('ot23-memb-m', [], both(MEMB_MID), LO, HI, Z0, Z1, 0.01), g(C23.meso), C23.mesoDeep, { tissue: 'membrane', groups: ['tinpano-mintza'] });
    put('memb-in', 'tinpano-barneko-epitelioa', prism2('ot23-memb-i', [], both(MEMB_IN), LO, HI, Z0, Z1, 0.01), g(C23.endo), C23.endoDeep, { tissue: 'membrane', groups: ['tinpano-mintza'] });
    // Stagger the layer anchors and reserve a separate point for the membrane as a whole.
    pts['tinpano-kanpoko-epitelioa'] = at(layerX[0], -1.1);
    pts['tinpano-tarteko-geruza'] = at(layerX[1], -0.96);
    pts['tinpano-barneko-epitelioa'] = at(layerX[2], -0.82);
    pts['tinpano-mintza'] = at(layerX[0], -0.78);
  }
  if (cq === 2 && oss === 2 && memb === 1) {
    // At the stapes footplate. Keep its callout clear of the arrow's point of contact.
    const oval = cap2(-2, 0.48, -1.82, 0.6, 0.034);
    put('oval', 'leiho-obala', prism2('ot23-oval', [], both(oval), LO, HI, Z1 - 0.08, Z1 + 0.018, 0.01), C23.perilymph, C23.perilymphDeep, { tissue: 'membrane' });
    pts['oval-rim'] = at(-1.995, 0.483);
    pts['leiho-obala'] = at(-1.91, 0.54);
    pts['drum-centre'] = pts['tinpano-tarteko-geruza'];
    pts['malleus-handle'] = at(...MALLEUS[0]);
    // The automatic group label can appear alongside the three individual names.
    pts['hezurtxoak'] = at(...MALLEUS[1]);
    pts['chain-joint'] = at(...INCUS[1]);

    // Two slow oscillations on the side under study. The arrow shows transmission,
    // while the linked parts rock together and return to rest at the reading stop.
    if (pose.chain > 0 && pose.chain < 1) {
      const angle = 0.04 * Math.sin(4 * Math.PI * pose.chain);
      const c = Math.cos(angle), s = Math.sin(angle);
      const rock = (p: V3): V3 => {
        if (p[0] > 0) return p;
        const x = p[0] + 2.3, y = p[1] + 0.1;
        return [c * x - s * y - 2.3, s * x + c * y - 0.1, p[2]];
      };
      const anchors = new Set(['drum-centre', 'malleus-handle', 'chain-joint', 'oval-rim']);
      for (const item of items) {
        if (item.key !== 'oval' && !item.groups?.some(id => id === 'hezurtxoak' || id === 'tinpano-mintza')) continue;
        item.mesh = item.hit = deformBy(item.mesh, [angle], rock, 'otic-chain');
        if (item.id) anchors.add(item.id);
        item.groups?.forEach(id => anchors.add(id));
      }
      for (const id of anchors) pts[id] = rock(pts[id]);
    }
  }
  pts['mesenkima'] = at(-1.0, -0.42);
  return { items, pts };
}
