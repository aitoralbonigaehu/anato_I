import type { V3 } from '@/lib/three-d/math';
import { curve3 } from '@/lib/three-d/mesh';
import { cachedBlob, cachedMesh } from '@/lib/three-d/mesh-cache';
import { mergeParts, vessel, type Parts } from '@/lib/three-d/organic';
import { revolveProfile, type F2 } from '@/lib/three-d/profile';
import { polygon2 } from '@/lib/three-d/sdf';
import type { Item3 } from '@/lib/three-d/scene';
import { blobParts, mixHex, routeLength, vesselRouteOf } from '@/components/scenes/week10/model3d';
import { cap2, cellsOf, circ, clamp01, cut, inter, len, lerp, path2, planeSlab, putter, q, ss, uni, type Basis, type Dim } from '@/components/scenes/week23/kit';
import { retinalSection, retinalVessels, vitreousSection } from './fundus';
import { C24, G24 } from './tones';

/**
 * Topic 22's root: the RIGHT eyeball cut in half along its axis (a sagittal cut), the medial half kept, seen from
 * the lateral side: the cornea on the viewer's right, the optic nerve on the left. Turned from one 2D profile
 * (u along the optical axis, forward; v the distance from it), so every layer is a ring in 3D and its cut shows.
 *
 * Frame 'trunk' (x the body's left, y cranial, z ventral = forward); about 1 cm per unit (the globe ~2.4 units).
 *
 * - `layers` the three layers in their colours (retina, choroid, sclera; 1/p5, 3/p3).
 * - `hyal` the hyaloid artery along the axis to the lens (1) or, gone, the hyaloid canal left in the vitreous (0).
 * - `antC` the anterior chamber opening in the mesenchyme in front of the lens (0..1, 3.3.2); `pm` the pupillary
 *   membrane still across the pupil (1) or degenerated (0).
 * - `lids` the eyelids: 0..1 two folds grow from above and below, 1..2 they meet and fuse (10th week),
 *   2..3 they open again (26th week).
 * - `pupil` the pupil's radius (0 narrow, 1 wide: the iris's muscles); `focus` the lens rounder (0, the ciliary muscle
 *   pulling less) or thinner (1, pulling on the ligament); `aqueous` the aqueous humour's flow (`flow` is time);
 *   `light` rays through the transparent front to the retina; `press` the episode of raised pressure;
 *   `relief` the subsequent improvement in drainage, independent of the ganglion cells already lost.
 */

export interface GlobePose {
  layers: number;
  hyal: number;
  antC: number;
  pm: number;
  lids: number;
  pupil: number;
  focus: number;
  aqueous: number;
  light: number;
  press: number;
  relief: number;
  /** The retina's central artery and vein in the optic nerve, branching over the retina (after the hyaloid artery). */
  central: number;
  /** The extrinsic muscles (on the sclera), shown. */
  ext: number;
  /** A patch of the retina pulled off the choroid (retinal detachment). */
  detach: number;
  /** Each part in the colour of its origin (1/p7–p14): neuroectoderm, surface ectoderm, neural crest, mesoderm. */
  origin: number;
  flow: number;
}
/** The grown eye. */
export const GLOBE0: GlobePose = { layers: 0, hyal: 0, antC: 1, pm: 0, lids: 3, pupil: 0.45, focus: 0.5, aqueous: 0, light: 0, press: 0, relief: 0, central: 0, ext: 0, detach: 0, origin: 0, flow: 0 };
export interface GlobeOpts {
  dim?: Dim;
  /** Follow production and outflow separately in the chambers lesson. */
  drainage?: boolean;
}

const L = (kps: readonly V3[], n = 20) => curve3(kps as V3[], n);
/** A point of the cut face (u forward along the axis, v up), a hair in front of it. */
export const EYE = (u: number, v: number, off = -0.03): V3 => [off, v, u];
const LO: [number, number] = [-2.3, 0];
const HI: [number, number] = [1.4, 1.3];
/** Revolved half a turn about the axis (z), the kept half at x > 0 (medial): its cut faces the viewer at −x (`lift`: standing that proud of the others' cut). */
const turn = (key: string, deps: readonly number[], f: F2, h = 0.012, lift = 0, lo = LO, hi = HI): Parts => {
  const m = cachedMesh(key, [...deps, h, lift], () => revolveProfile(f, lo, hi, h, { center: [-lift, 0, 0], axis: [0, 0, 1], ref: [0, -1, 0], a0: 0, a1: Math.PI, seg: 40 }));
  return { mesh: m, hit: m };
};

const r = len;
const ring = (rm: number, w: number): F2 => (u, v) => Math.abs(r(u, v) - rm) - w;
const below = (u0: number): F2 => (u) => u - u0;
const above = (u0: number): F2 => (u) => u0 - u;
/** Everywhere but the optic nerve's way out: behind u0 and within v0 of the axis. (A distance, as the tracer needs: never a step.) */
const notBehind = (u0: number, v0: number): F2 => (u, v) => Math.min(u0 - u, v0 - v);
/** The cornea's sphere (centre on the axis at u = 0.3): it meets the sclera at the limbus (u ≈ 0.89). */
const CORNEA_C = 0.3;
const R_CORNEA = 0.925;
const LIMBUS_U = 0.87;
const SCLERA = inter(ring(1.16, 0.045), below(LIMBUS_U), notBehind(-1.05, 0.17));
const CORNEA = inter((u, v) => Math.abs(r(u - CORNEA_C, v) - R_CORNEA) - 0.035, above(LIMBUS_U - 0.02));
const CHOROID = inter(ring(1.08, 0.035), below(0.62), notBehind(-0.9, 0.2));
const NERVE_HOLE = notBehind(-0.85, 0.19);
const RETINA = inter(ring(0.985, 0.04), below(0.55), NERVE_HOLE);
/** The pigment layer (the cup's outer layer), between the retina and the choroid. */
const PIGMENT = inter(ring(1.035, 0.01), below(0.6), NERVE_HOLE);
/** The blind retina: the cup's front fifth, over the ciliary body. */
const RETINA_BLIND = inter(ring(1.0, 0.025), above(0.55), below(0.74));
/** Inside the sclera's inner face: the uvea (ciliary body, iris) never runs into the sclera. */
const IN_SCL: F2 = (u, v) => r(u, v) - 1.115;
/** The ciliary body: the choroid's front, thickened, from the blind retina out to the sclera; the iris root at its front. */
const CILIARY = cut(inter(polygon2([[0.62, 1.2], [0.813, 1.2], [0.813, 0.64], [0.78, 0.6], [0.7, 0.7], [0.62, 0.84]]), IN_SCL), RETINA_BLIND);
/** The ciliary muscle: the ciliary body's outer band, against the sclera. */
const CIL_MUSCLE = inter(ring(1.09, 0.025), above(0.64), CILIARY);
const SCHLEMM = (u: number, v: number) => r(u - 0.855, v - 0.84) - 0.04;
const OPTIC_NERVE = inter((_u, v) => v - 0.2, (u) => Math.max(-2.25 - u, u + 1.0));
const NERVE_SHEATH = inter((_u, v) => Math.abs(v - 0.22) - 0.03, (u) => Math.max(-2.25 - u, u + 1.12));

/** The lens: an ellipse, rounder or thinner with `focus`; its centre on the axis. */
const LENS_U = 0.6;
const lensOf = (focus: number): F2 => {
  const a = lerp(0.235, 0.17, focus), b = lerp(0.39, 0.43, focus);
  return (u, v) => (r((u - LENS_U) / a, v / b) - 1) * Math.min(a, b);
};
const IRIS_U = 0.835;
export const pupilRadius = (pupil: number) => lerp(0.14, 0.34, q(clamp01(pupil), 12));
/** Half the pupil disc's thickness (wider than the iris, so it reads and can be pointed at). */
const PUPIL_W = 0.035;
const RAY_HEIGHT = 0.12;
const RAY_WIDTH = 0.016;
const LIGHT_CELLS = cellsOf(8, 0);
const irisOf = (pupil: number): F2 => inter((u) => Math.abs(u - IRIS_U) - 0.022, (_u, v) => v - 0.8, (_u, v) => pupilRadius(pupil) - v, IN_SCL);
/** Inside the cornea, in front of the iris and the lens. */
const ANT_ALL: F2 = inter((u, v) => r(u - CORNEA_C, v) - (R_CORNEA - 0.04), (u) => IRIS_U + 0.022 - u);
const LIDS_B: Basis = { o: [0.55, 0, 0], e1: [0, 0, 1], e2: [0, 1, 0] };
const DROPS = cellsOf(9, 0.004);
// The arrow and the moving droplets share a route through the pupil. The
// second part runs along the inner face of the cornea to the chamber angle.
export const aqueousPath = L([
  EYE(0.76, 0.61, -0.07), EYE(0.77, 0.43, -0.07), EYE(0.8, 0.25, -0.07),
  EYE(IRIS_U, 0.19, -0.07), EYE(0.95, 0.22, -0.07), EYE(1.02, 0.39, -0.07),
  EYE(0.95, 0.56, -0.07), EYE(0.87, 0.68, -0.07), EYE(0.855, 0.84, -0.07),
], 48);
const aqueousRoute = vesselRouteOf(aqueousPath);
const dropsAlongPath = aqueousPath.filter((_, i) => i % 6 === 1);
const dropParts = dropsAlongPath.map(center =>
  blobParts({ center, radii: [0.016, 0.016, 0.016], rings: 6, sides: 8 }));
const stationaryDrops = mergeParts(dropParts);
// The last quarter approaches the chamber angle. Keep the canal anatomically
// intact: the number of drops passing this point represents the outflow.
export const chamberPath = aqueousPath.slice(0, 37);
const chamberRoute = vesselRouteOf(chamberPath);
const outletRoute = vesselRouteOf(aqueousPath.slice(chamberPath.length - 1));
const chamberCells = cellsOf(7, 0.004);
const outletCells = cellsOf(3, 0.004);
const chamberDrops = mergeParts(dropParts.slice(0, 6));
const outletDrops = mergeParts(dropParts.slice(6));
export const drainageLoss = (p: GlobePose) => ss(0, 0.35, p.press) * (1 - ss(0, 0.85, p.relief));

export function globeModel(pose: GlobePose, o: GlobeOpts) {
  const items: Item3[] = [];
  const pts: Record<string, V3> = {};
  const put = putter(items, o.dim, 'membrane');
  const layers = clamp01(pose.layers);
  const focus = q(clamp01(pose.focus), 12);
  const pupil = q(clamp01(pose.pupil), 12);
  const LENS = lensOf(focus);
  const org = clamp01(pose.origin);
  /** A part's colour towards its origin's (1/p8–p14). */
  const O = (col: string, origin: string) => (org > 0.001 ? mixHex(col, origin, org) : col);
  const NE = C24.neural, SE = C24.ecto, NC = C24.crest, CM = mixHex(C24.crest, '#e88aa0', 0.5);
  const IRIS = irisOf(pupil);

  // The three layers.
  const scl = mixHex(C24.sclera, '#ffffff', 0.1);
  put('sclera', 'esklerotika', turn('gl24-sclera', [], cut(SCLERA, SCHLEMM)), O(scl, CM), C24.scleraDeep, { tissue: 'tendon' });
  put('cornea', 'kornea', turn('gl24-cornea', [], cut(CORNEA, SCHLEMM)), O(C24.cornea, mixHex(NC, SE, 0.5)), C24.corneaDeep, { tissue: 'membrane', opacity: 0.8, groups: ['esklerotika'] });
  put('choroid', 'koroidea', turn('gl24-choroid', [], CHOROID), O(mixHex(C24.choroid, '#e6a8a0', 0.25 * (1 - layers)), NC), C24.choroidDeep, { tissue: 'vessel', groups: ['ubea'] });
  const det = q(clamp01(pose.detach), 8);
  // Loss follows impaired drainage and remains when the pressure is relieved.
  const damage = q(ss(0.3, 1, pose.press), 8);
  const PATCH = damage > 0.02 ? inter(RETINA, (u, v) => r(u + 0.55, v - 0.82) - 0.32 * damage) : null;
  const retina = turn('gl24-retina', [damage], PATCH ? cut(RETINA, PATCH) : RETINA);
  const { attached, detached, anchor } = retinalSection(retina.mesh, det);
  put('retina', 'erretina', { mesh: attached, hit: attached }, O(C24.retina, NE), C24.retinaDeep, { tissue: 'neural', groups: ['ikusmen-erretina'] });
  if (detached && anchor) {
    put('detached', 'erretinaren-desprendimendua', { mesh: detached, hit: detached }, mixHex(C24.retina, '#8a7a9a', 0.35 * det), C24.retinaDeep, { tissue: 'neural', groups: ['erretina'] });
    pts['erretinaren-desprendimendua'] = anchor;
  }
  put('pigment', 'pigmentu-geruza', turn('gl24-pig', [], PIGMENT, 0.006), O(C24.pigment, NE), C24.pigmentDeep, { tissue: 'epithelium' });
  pts['pigmentu-geruza'] = EYE(-0.922, 0.47);
  put('retina-blind', 'erretina-itsua', turn('gl24-retina-b', [], RETINA_BLIND), O(mixHex(C24.retina, '#d8c8e8', 0.4), NE), C24.retinaDeep, { tissue: 'neural', groups: ['erretina'] });
  if (PATCH) {
    put('patch', 'zelula-ganglionarrak', turn('gl24-patch', [damage], PATCH, 0.01), '#4a4458', '#1a1820', { tissue: 'neural' });
    pts['zelula-ganglionarrak'] = EYE(-0.55, 0.817);
  }
  pts['esklerotika'] = EYE(-0.45, 1.13);
  pts['kornea'] = EYE(1.18, 0.42);
  pts['koroidea'] = EYE(-0.2, 1.08);
  pts['erretina'] = EYE(-0.8, 0.6);
  pts['ikusmen-erretina'] = pts['erretina'];
  pts['erretina-itsua'] = EYE(0.59, 0.805);
  // The uvea's front: the ciliary body and its muscle, the iris.
  put('ciliary', 'gorputz-ziliarra', turn('gl24-cb', [], cut(CILIARY, CIL_MUSCLE, SCHLEMM)), O(C24.ciliary, NC), C24.ciliaryDeep, { tissue: 'vessel', groups: ['ubea'] });
  put('cil-muscle', 'muskulu-ziliarra', turn('gl24-cm', [], cut(CIL_MUSCLE, SCHLEMM)), O(mixHex(C24.ciliary, '#a03a2a', 0.5 + 0.4 * focus), NC), C24.ciliaryDeep, { tissue: 'muscle', groups: ['ubea', 'gorputz-ziliarra'] });
  put('iris', 'irisa', turn('gl24-iris', [pupil], IRIS), O(C24.iris, NC), C24.irisDeep, { tissue: 'muscle', groups: ['ubea', 'begi-niniaren-muskuluak'] });
  pts['gorputz-ziliarra'] = EYE(0.77, 0.66);
  pts['muskulu-ziliarra'] = EYE(0.7, Math.sqrt(1.09 ** 2 - 0.7 ** 2));
  pts['irisa'] = EYE(IRIS_U, 0.62);
  pts['begi-niniaren-muskuluak'] = EYE(IRIS_U, lerp(0.14, 0.34, pupil) + 0.1);
  pts['ubea'] = EYE(0.35, 1.04);
  // The iris stays fixed. The dark, pickable opening and the remaining rim
  // share one boundary. Trace the thin rim in a small, finer window.
  const radius = pupilRadius(pupil);
  const opening = radius * (1 - q(clamp01(pose.pm), 6));
  const PUPIL: F2 = cut(inter((u) => Math.abs(u - IRIS_U) - PUPIL_W, (_u, v) => v - radius), LENS);
  const pupilPart = (key: string, field: F2) => {
    const deps = [pupil, focus, opening];
    if (opening === radius || !opening) return turn(key, deps, field, 0.006);
    const h = Math.min(0.006, opening / 2, (radius - opening) / 2);
    return turn(key, deps, field, h, 0, [0.79, 0], [0.88, 0.35]);
  };
  if (opening > 0) {
    const clear = opening === radius ? PUPIL : inter(PUPIL, (_u, v) => v - opening);
    put('pupil', 'begi-ninia', pupilPart('gl24-pupil', clear), '#2a2838', '#0e0d16', { tissue: 'membrane', opacity: 0.55 });
    pts['begi-ninia'] = EYE(IRIS_U, Math.min(0.035, opening / 2));
  }
  if (opening < radius) {
    const membrane = inter(PUPIL, (_u, v) => opening - v);
    put('pm', 'begi-niniaren-mintza', pupilPart('gl24-pm', membrane), mixHex(G24.mes, C24.artery, 0.3), G24.mesDeep, { tissue: 'membrane' });
    pts['begi-niniaren-mintza'] = EYE(IRIS_U, (opening + radius) / 2);
  }
  // The lens and its suspensory ligament.
  put('lens', 'kristalinoa', turn('gl24-lens', [focus], LENS), O(mixHex(C24.lens, '#ffffff', 0.45), SE), C24.lensDeep, { tissue: 'membrane', opacity: 0.92 });
  pts['kristalinoa'] = EYE(LENS_U, 0.18);
  const eq = lerp(0.39, 0.43, focus);
  // Relaxed zonules bow slightly. Under tension they straighten while the
  // equator widens and the anterior and posterior lens surfaces flatten.
  const sag = 0.04 * (1 - focus);
  const zonule = (u: number, v: number, x: number, y: number) =>
    path2([[u, v], [lerp(u, x, 0.5) - sag, lerp(v, y, 0.5)], [x, y]], u === LENS_U ? 0.021 : 0.012);
  const LIG = uni(zonule(LENS_U, eq - 0.02, 0.7, 0.8), zonule(LENS_U + 0.06, eq - 0.05, 0.78, 0.8), zonule(LENS_U - 0.06, eq - 0.05, 0.66, 0.83));
  put('lig', 'euspen-lotailua', turn('gl24-lig', [focus], cut(LIG, CILIARY), 0.008), C24.ligament, '#8a7a4a', { tissue: 'tendon' });
  pts['euspen-lotailua'] = EYE(lerp(LENS_U, 0.7, 0.5) - sag, lerp(eq - 0.02, 0.8, 0.5), 0);

  // The chambers: anterior (green), posterior (yellow), the vitreous (pale).
  const antC = clamp01(pose.antC);
  const ANT = cut(ANT_ALL, LENS, IRIS, PUPIL);
  const POST = cut(inter((u) => Math.max(0.62 - u, u - (IRIS_U - 0.022)), (_u, v) => v - 0.84), LENS, CILIARY, IRIS, LIG, PUPIL);
  const VIT = cut(inter((u, v) => r(u, v) - 0.945, below(0.62)), LENS, CILIARY, LIG, POST);
  if (antC < 0.98) {
    const MES = cut(ANT, (u, v) => r(u - 0.98, v - 0.3) - 0.5 * antC);
    put('ant-mes', 'mesenkima', turn('gl24-ant-mes', [q(antC, 12), pupil, focus], MES), G24.mes, G24.mesDeep, { tissue: 'mesenchyme' });
    pts['mesenkima'] = EYE(1.02, 0.55);
  }
  if (antC > 0.02) {
    const A = antC < 0.98 ? inter(ANT, (u, v) => r(u - 0.98, v - 0.3) - 0.5 * antC) : ANT;
    put('ant', 'aurreko-ganbara', turn('gl24-ant', [q(antC, 12), pupil, focus], A, 0.01), C24.ant, C24.antDeep, { tissue: 'membrane', opacity: 0.75 });
    pts['aurreko-ganbara'] = EYE(1.0, 0.3);
  }
  put('post', 'atzeko-ganbara', turn('gl24-post', [pupil, focus], POST, 0.01), C24.post, C24.postDeep, { tissue: 'membrane', opacity: 0.75 });
  pts['atzeko-ganbara'] = EYE(0.76, 0.5);
  const vitreous = turn('gl24-vit', [focus, pupil], VIT, 0.02).mesh;
  const gel = det ? cachedMesh('gl24-vit-detached', [focus, pupil, det], () => vitreousSection(vitreous, det)) : vitreous;
  const vesselView = o.dim?.ids.includes('erretinaren-erdiko-arteria') ? o.dim.k : 0;
  put('vit', 'gorputz-beirakara', { mesh: gel, hit: gel }, C24.vitreous, C24.vitreousDeep, { tissue: 'membrane', opacity: lerp(0.55, 0.15, vesselView), ground: true });
  pts['gorputz-beirakara'] = EYE(-0.3, 0.45);
  const loss = o.drainage ? drainageLoss(pose) : 0;
  put('schlemm', 'schlemm-hodia', turn('gl24-schlemm', [], SCHLEMM, 0.006), loss ? mixHex(C24.vein, '#ffb257', loss) : C24.vein, C24.veinDeep, { tissue: 'vessel' });
  pts['schlemm-hodia'] = EYE(0.855, 0.84);

  // The hyaloid artery (embryo) or the hyaloid canal it leaves in the vitreous (adult).
  const hyal = clamp01(pose.hyal);
  if (hyal > 0.02) {
    // Solid all the way: it withdraws from the lens back to the disc (shorter line), a dissolve only at the very end.
    const hl = L([[-0.04, 0, -2.2], [-0.04, 0, -1.0], [-0.04, 0.0, 0.0], [-0.04, 0, LENS_U - 0.2]], 20);
    const hg = q(hyal, 16);
    put('hyal', 'arteria-hialoidea', vessel(hl, { r0: 0.035, r1: 0.03, sides: 10, n: 20, ref: [0, 1, 0] }, hg), C24.artery, C24.arteryDeep, { tissue: 'vessel', opacity: ss(0.02, 0.15, hyal) });
    // The dot rides the withdrawing tip, inside the artery.
    pts['arteria-hialoidea'] = hyal > 0.98 ? [-0.04, 0, -0.4] : hl[Math.max(1, Math.floor((hl.length - 1) * 0.62 * hg))];
  }
  if (hyal < 0.98) {
    const CANAL = inter((_u, v) => v - 0.055, (u) => Math.max(-0.9 - u, u - (LENS_U - 0.21)));
    put('canal', 'hodi-hialoidea', turn('gl24-canal', [focus], CANAL, 0.008, 0.012), mixHex(C24.vitreous, '#b8c8d8', 0.6), C24.vitreousDeep, { tissue: 'membrane', opacity: 1 - hyal });
    pts['hodi-hialoidea'] = EYE(-0.35, 0.04);
  }

  // The optic nerve, with the retina's central artery and vein inside it.
  put('nerve', 'nerbio-optikoa', turn('gl24-nerve', [], OPTIC_NERVE), O(C24.nerve, NE), C24.nerveDeep, { tissue: 'nerve', });
  put('sheath', 'nerbio-optikoa', turn('gl24-sheath', [], NERVE_SHEATH, 0.008), mixHex(C24.sclera, C24.nerve, 0.3), C24.scleraDeep, { tissue: 'tendon' });
  pts['nerbio-optikoa'] = EYE(-1.75, 0.12);
  const central = clamp01(pose.central) * (1 - hyal);
  if (central > 0.02) {
    const growth = q(central, 16);
    const art = retinalVessels(1, growth, det);
    const vein = retinalVessels(-1, growth, det);
    put('cra', 'erretinaren-erdiko-arteria', art.parts, C24.artery, C24.arteryDeep, { tissue: 'vessel', opacity: ss(0.02, 0.15, central) });
    put('crv', 'erretinaren-erdiko-zaina', vein.parts, C24.vein, C24.veinDeep, { tissue: 'vessel', opacity: ss(0.02, 0.15, central) });
    pts['erretinaren-erdiko-arteria'] = art.anchor;
    pts['erretinaren-erdiko-zaina'] = vein.anchor;
  }

  // The extrinsic muscles: on the sclera, back towards the orbit's apex (above and below the cut, the medial half).
  const ext = clamp01(pose.ext);
  if (ext > 0.02) {
    const eg = q(ext, 16);
    for (const s of [1, -1]) {
      // From the orbit's apex forward to the insertion on the sclera, solid (it grows, it does not fade in).
      const m = L([[0.12, s * 0.62, -2.1], [0.16, s * 1.18, -0.9], [0.18, s * 1.3, -0.2], [0.18, s * 1.18, 0.42]], 20);
      put(`ext${s}`, 'begiaren-kanpoko-muskuluak', vessel(m, { r0: 0.07, r1: 0.1, sides: 10, n: 20 }, eg), '#c0504a', '#5a1a14', { tissue: 'muscle', opacity: ss(0.02, 0.15, ext) });
    }
    const up = L([[0.12, 0.62, -2.1], [0.16, 1.18, -0.9], [0.18, 1.3, -0.2], [0.18, 1.18, 0.42]], 20);
    pts['begiaren-kanpoko-muskuluak'] = ext > 0.98 ? [0.05, 1.34, -0.3] : up[Math.max(1, Math.floor((up.length - 1) * Math.min(0.7, eg)))];
  }

  // The eyelids, in front of the cornea.
  const lids = Math.max(0, Math.min(3, pose.lids));
  if (lids > 0.02) {
    const grow = ss(0, 1, lids), meet = ss(1, 2, lids), open = ss(2, 3, lids);
    const tip = lerp(lerp(1.15, 0.45, grow), 0.0, meet) + 0.45 * open;
    const lid = (s: number): F2 => path2([[0.75, s * 1.35], [1.25, s * 1.05], [1.42, s * Math.max(tip, 0.06)]], 0.09);
    const LIDS = uni(lid(1), lid(-1));
    put('lids', 'betazala', planeSlab('gl24-lids', [q(lids, 24)], LIDS_B, LIDS, [0.5, -1.6], [1.7, 1.6], 0.55, 0.02), C24.skin, C24.skinDeep, { tissue: 'skin' });
    pts['betazala'] = EYE(1.35, 1.0 * 0.0 + Math.max(tip, 0.06) + 0.25, -0.05);
  }

  // Flows: the aqueous humour, light.
  const aq = clamp01(pose.aqueous);
  if (aq > 0.01) {
    const drop = cachedBlob({ center: [0, 0, 0], radii: [0.016, 0.016, 0.016], rings: 6, sides: 8 });
    const stream = (key: string, route: Float32Array, cells: typeof DROPS, dots: Parts | null, strength = 1) => {
      put(`${key}-drops`, 'humore-urtsua', dots, '#3aa0e0', '#14506a', { tissue: 'membrane', opacity: 0.75 * ss(0, 0.15, aq) * strength });
      items.push({ key, id: 'humore-urtsua', mesh: drop, color: '#3aa0e0', deep: '#14506a', tissue: 'membrane', stream: { route, phase: pose.flow * (0.6 / routeLength(route)), grow: aq * strength, ...cells } });
    };
    if (o.drainage) {
      stream('aq', chamberRoute, chamberCells, chamberDrops);
      stream('aq-out', outletRoute, outletCells, outletDrops, 1 - 0.82 * loss);
    } else stream('aq', aqueousRoute, DROPS, stationaryDrops);
    pts['humore-urtsua'] = dropsAlongPath[4];
  }
  // Let even the outer edge of both rays clear the membrane before any
  // light crosses. The clearance uses the same radius as the visible cut.
  const light = clamp01(pose.light) * ss(RAY_HEIGHT + RAY_WIDTH, Math.min(radius, 0.18), opening);
  if (light > 0.02) {
    for (const [k, y] of [[0, RAY_HEIGHT], [1, -RAY_HEIGHT]] as const) {
      const ray = L([[-0.05, y, 3.0], [-0.05, y, 1.25], [-0.05, y * 0.6, LENS_U], [-0.05, -y * 0.3, -0.95]], 20);
      const route = vesselRouteOf(ray);
      put(`ray${k}`, 'argi-izpiak', vessel(ray, { r0: RAY_WIDTH, r1: RAY_WIDTH, sides: 8, n: 20, ref: [0, 1, 0] }), C24.light, C24.lightDeep, { tissue: 'membrane', opacity: 0.6 * light });
      items.push({ key: `light${k}`, id: 'argi-izpiak', mesh: cachedBlob({ center: [0, 0, 0], radii: [0.03, 0.03, 0.09], rings: 6, sides: 8 }), color: C24.light, deep: C24.lightDeep, tissue: 'membrane', stream: { route, phase: pose.flow * (1.2 / routeLength(route)), grow: light, ...LIGHT_CELLS } });
    }
    pts['argi-izpiak'] = [-0.05, RAY_HEIGHT, 2.2];
  }
  pts['begia'] = pts['erretina'];
  return { items, pts };
}

/** Landmarks (sites.ts). */
export const GLOBE = {
  centre: [0, 0, 0] as V3,
  lens: [0.05, 0, LENS_U] as V3,
  retina: [0.05, 0.99, -0.1] as V3,
  cupRim: [0.05, 0.85, 0.7] as V3,
  stalk: [0.05, 0, -1.6] as V3,
  cornea: [0.05, 0.4, 1.15] as V3,
} as const;
