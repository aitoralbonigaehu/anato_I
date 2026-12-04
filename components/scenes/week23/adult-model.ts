import type { V3 } from '@/lib/three-d/math';
import { curve3 } from '@/lib/three-d/mesh';
import { cachedBlob } from '@/lib/three-d/mesh-cache';
import { mergeParts, vessel } from '@/lib/three-d/organic';
import type { F2 } from '@/lib/three-d/profile';
import { polygon2 } from '@/lib/three-d/sdf';
import type { Item3 } from '@/lib/three-d/scene';
import { blobParts, mixHex, routeLength, vesselRouteOf } from '@/components/scenes/week10/model3d';
import { add3, cellsOf, clamp01, cut, ell, inter, lerp, path2, planeSlab, prism, putter, shell, uni, type Dim } from './kit';
import { LAB_DONE, U as LAB_U, labyrinthModel, type LabPose } from './labyrinth-model';
import { C23, G23 } from './tones';

/**
 * Topic 21's root: the adult RIGHT ear cut coronally and seen from the front (the body's right on the viewer's
 * left): the auricle outside, the external acoustic meatus through the soft tissue and the temporal bone to the
 * tympanic membrane, the tympanic cavity with the three ossicles, the auditory (Eustachian) tube down to the
 * pharynx, and the inner ear in the petrous part of the temporal bone, its VIII nerve going medially. The back half
 * of the head is the ground; each hollow is a recess in it, so the parts inside lie in depth.
 *
 * Frame 'trunk' (x the body's left = medial here, y cranial, z ventral); a schematic scale (about 5 mm a unit; the
 * middle and inner ears drawn larger than the auricle, as the notes' figures do). The labyrinth is
 * labyrinth-model.ts itself, carried here by a matrix (`LAB_K` adult units per labyrinth unit).
 *
 * - `tint` the three parts in their colours (1.Sarrera): external orange, middle yellow, inner teal.
 * - `bony` the bony labyrinth round the inner ear; `sound` sound waves along the meatus (`flow` moves them).
 */

export interface AdultPose {
  tint: number;
  bony: number;
  sound: number;
  flow: number;
  /** The ossicles in their arches' colours (I orange, II blue) instead of bone. */
  arch: number;
}
export const ADULT0: AdultPose = { tint: 0, bony: 0, sound: 0, flow: 0, arch: 0 };
export interface AdultOpts {
  dim?: Dim;
  /** The labyrinth's own pose, when a stage wants more of it than the grown default (its nerves, its lymph). */
  lab?: Partial<LabPose>;
}

const L = (kps: readonly V3[], n = 24) => curve3(kps as V3[], n);

/** Adult units per labyrinth unit, and where the utricle lies. */
export const LAB_K = 0.22;
export const ULAB: V3 = [-0.6, 0.55, -0.1];
const LAB_M = (() => {
  const m = new Float32Array(16);
  m[0] = m[5] = m[10] = LAB_K;
  m[15] = 1;
  m[12] = ULAB[0] - LAB_U[0] * LAB_K;
  m[13] = ULAB[1] - LAB_U[1] * LAB_K;
  m[14] = ULAB[2] - LAB_U[2] * LAB_K;
  return m;
})();
export const labToAdult = (p: V3): V3 => [ULAB[0] + (p[0] - LAB_U[0]) * LAB_K, ULAB[1] + (p[1] - LAB_U[1]) * LAB_K, ULAB[2] + (p[2] - LAB_U[2]) * LAB_K];

/** Landmarks (also the sites' anchors, sites.ts). */
export const ADULT = {
  utricle: ULAB,
  meatus: [-3.4, 0.15, -0.15] as V3,
  tympanum: [-2.1, -0.05, -0.1] as V3,
  cavity: [-1.65, 0.3, -0.35] as V3,
  ovalWindow: [-1.24, 0.2, -0.1] as V3,
  auricle: [-5.25, 0.5, -0.2] as V3,
} as const;

// ———————————————————————— the cut block (2D in x, y; extruded along z) ————————————————————————

const LO: [number, number] = [-5.0, -3.8];
const HI: [number, number] = [3.2, 2.7];
const Z_BACK = -1.5;
/** The head round the ear, cut coronally: the temporal squama high laterally, the petrous ridge lower medially. */
const HEAD: F2 = (x, y) => {
  const box = Math.max(Math.abs(x + 0.9) - 3.9, Math.abs(y + 0.6) - 3.0);
  const top = y - (2.4 - 0.85 * Math.min(1, Math.max(0, (x + 0.6) / 1.8)));
  return Math.max(box, top);
};
const CANAL_LINE: [number, number][] = [[-5.2, 0.15], [-4.4, 0.25], [-3.6, 0.2], [-3.0, 0.05], [-2.5, -0.04], [-2.14, -0.07]];
const CANAL: F2 = path2(CANAL_LINE, 0.33);
const CAVITY: F2 = uni(ell(-1.65, 0.2, 0.42, 0.8), ell(-1.58, 0.95, 0.4, 0.34));
const NICHE: F2 = ell(-0.42, 0.3, 0.76, 0.98);
const IAM: F2 = path2([[-0.05, 0.28], [1.2, 0.26], [3.3, 0.2]], 0.2);
const TUBE_LINE: V3[] = L([[-1.52, -0.5, -0.25], [-1.05, -1.3, -0.15], [-0.15, -2.2, 0.05], [0.95, -3.0, 0.2], [1.9, -3.75, 0.3]], 30);
const TUBE: F2 = (x, y) => {
  let d = Infinity;
  for (let i = 1; i < TUBE_LINE.length; i++) {
    const a = TUBE_LINE[i - 1], b = TUBE_LINE[i];
    const dx = b[0] - a[0], dy = b[1] - a[1], l2 = dx * dx + dy * dy || 1;
    const h = Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / l2));
    const r = lerp(0.14, 0.3, (i - 1 + h) / (TUBE_LINE.length - 1));
    d = Math.min(d, Math.hypot(x - a[0] - dx * h, y - a[1] - dy * h) - r);
  }
  return d;
};
const HOLLOW = uni(CANAL, CAVITY, NICHE, IAM, TUBE);
/** The soft tissue laterally (skin, the cartilaginous meatus), the bone medially. */
const SOFT_X = -3.1;
const soft: F2 = (x, y) => x - SOFT_X + 0.12 * Math.sin(y * 2.1);
const bone: F2 = (x, y) => -soft(x, y);
const SKIN: F2 = (x, y) => Math.max(HEAD(x, y), -(HEAD(x, y) + 0.07), x + 4.4);

// ———————————————————————— the auricle ————————————————————————

/** Its plane: standing out from the head's side, turned 30° forward; u forward (along e1), v up. */
const AUR_B = { o: [-5.15, 0.45, -0.35] as V3, e1: [0.26, 0, 0.966] as V3, e2: [0, 1, 0] as V3 };
const AUR_OUT: [number, number][] = [[0.55, -0.15], [0.62, 0.55], [0.45, 1.3], [0.05, 1.85], [-0.6, 2.0], [-1.15, 1.6], [-1.35, 0.9], [-1.25, 0.1], [-1.0, -0.6], [-0.75, -1.25], [-0.35, -1.55], [0.05, -1.4], [0.25, -0.85]];
const AURICLE = polygon2(AUR_OUT);
const HELIX = L(AUR_OUT.slice(1, 10).map(([u, v]) => [u * 0.92, v * 0.95, 0.12] as V3), 40);

const DROPS = cellsOf(8, 0.08);

export function adultModel(pose: AdultPose, o: AdultOpts) {
  const items: Item3[] = [];
  const pts: Record<string, V3> = {};
  const put = putter(items, o.dim, 'bone');
  const tint = clamp01(pose.tint);
  const OUTER = (c: string) => mixHex(c, C23.outer, 0.75 * tint);
  const MIDDLE = (c: string) => mixHex(c, C23.middle, 0.7 * tint);

  // The ground: the head's back half, cut at z = 0; the hollows recessed into it.
  const solid = cut(HEAD, HOLLOW);
  put('bone', 'hezur-tenporalaren-harkaitza', prism('ad23-bone', [], inter(solid, bone), LO, HI, Z_BACK, 0, 0.02), G23.bone, G23.boneDeep, { ground: true, tissue: 'bone' });
  put('soft', 'buruaren-ehun-biguna', prism('ad23-soft', [], inter(solid, soft), LO, HI, Z_BACK, 0, 0.02), G23.cut, G23.cutDeep, { ground: true, tissue: 'mesenchyme' });
  put('skin', undefined, prism('ad23-skin', [], cut(SKIN, CANAL), LO, HI, Z_BACK, 0.004, 0.02), C23.skin, C23.skinDeep, { ground: true, tissue: 'skin', calm: true });
  // The hollows' floors, each at its depth.
  put('niche', undefined, prism('ad23-niche', [], inter(NICHE, HEAD), LO, HI, Z_BACK, -1.0, 0.02), mixHex(G23.bone, '#b9ac90', 0.4), G23.boneDeep, { ground: true, tissue: 'bone' });
  put('iam', undefined, prism('ad23-iam', [], cut(inter(IAM, HEAD), NICHE), LO, HI, Z_BACK, -0.45, 0.02), mixHex(G23.bone, '#b9ac90', 0.4), G23.boneDeep, { ground: true, tissue: 'bone' });
  // The meatus: its lining is skin; the floor of its groove too.
  const meatusC = OUTER(mixHex(C23.skin, '#e6a58c', 0.35));
  put('meatus', 'kanpoko-entzumen-hodia', prism('ad23-meatus', [], inter(CANAL, HEAD), LO, HI, Z_BACK, -0.42, 0.02), meatusC, C23.skinDeep, { tissue: 'skin', groups: ['kanpoko-belarria'] });
  put('meatus-rim', 'kanpoko-entzumen-hodia', prism('ad23-meatus-rim', [], inter(shell(CANAL, 0.06), HEAD), LO, HI, -0.42, 0.006, 0.012), meatusC, C23.skinDeep, { tissue: 'skin', groups: ['kanpoko-belarria'] });
  pts['kanpoko-entzumen-hodia'] = [-3.6, 0.2, -0.4];
  // The tympanic cavity and the tube: a mucosa from the first pouch's endoderm.
  const mucosa = MIDDLE('#e9b8a6');
  put('cavity', 'tinpano-kutxa', prism('ad23-cavity', [], inter(CAVITY, HEAD), LO, HI, Z_BACK, -0.7, 0.02), mucosa, '#7a4a3c', { tissue: 'epithelium', groups: ['tarteko-belarria'] });
  put('cavity-rim', 'tinpano-kutxa', prism('ad23-cavity-rim', [], cut(inter(shell(CAVITY, 0.05), HEAD), NICHE, CANAL), LO, HI, -0.7, 0.006, 0.012), mucosa, '#7a4a3c', { tissue: 'epithelium', groups: ['tarteko-belarria'] });
  pts['tinpano-kutxa'] = [-1.62, -0.35, -0.65];
  put('tube', 'eustakioren-tronpa', prism('ad23-tube', [], cut(inter(TUBE, HEAD), CAVITY), LO, HI, Z_BACK, -0.5, 0.02), mucosa, '#7a4a3c', { tissue: 'epithelium', groups: ['tarteko-belarria'] });
  put('tube-rim', 'eustakioren-tronpa', prism('ad23-tube-rim', [], cut(inter(shell(TUBE, 0.05), HEAD), CAVITY), LO, HI, -0.5, 0.006, 0.012), mucosa, '#7a4a3c', { tissue: 'epithelium', groups: ['tarteko-belarria'] });
  pts['eustakioren-tronpa'] = [-0.15, -2.2, -0.45];
  pts['hezur-tenporalaren-harkaitza'] = [0.9, 1.0, 0];
  pts['buruaren-ehun-biguna'] = [-4.0, -1.6, 0];

  // The tympanic membrane: thin, at the meatus's end, facing out and down.
  const n: V3 = [-0.9, -0.42, 0];
  const tm = blobParts({ center: ADULT.tympanum, radii: [0.035, 0.42, 0.38], rings: 14, sides: 22, axes: [[0.906, -0.423, 0], [0.423, 0.906, 0], [0, 0, 1]] });
  put('tympanum', 'tinpano-mintza', tm, mixHex('#e9d6c0', C23.outer, 0.55 * tint), '#7a6450', { tissue: 'membrane', thin: 0.6 });
  pts['tinpano-mintza'] = add3(ADULT.tympanum, [n[0] * 0.05, -0.28, 0.12]);

  // The ossicles: a chain from the membrane to the oval window.
  const arch = clamp01(pose.arch);
  const boneC = '#f1e7d2';
  const cI = MIDDLE(mixHex(boneC, C23.archI, arch)), cII = MIDDLE(mixHex(boneC, C23.archII, arch));
  const dI = mixHex('#8a7d62', C23.archIDeep, arch), dII = mixHex('#8a7d62', C23.archIIDeep, arch);
  put('malleus', 'mailua', mergeParts([blobParts({ center: [-1.78, 0.95, -0.15], radii: [0.15, 0.19, 0.15], rings: 12, sides: 16 }), vessel(L([[-1.8, 0.84, -0.14], [-1.94, 0.42, -0.12], [-2.05, -0.02, -0.1]], 10), { r0: 0.07, r1: 0.045, sides: 10, n: 10 })]), cI, dI, { groups: ['tarteko-belarria', 'hezurtxoak'] });
  put('incus', 'ingudea', mergeParts([blobParts({ center: [-1.52, 0.97, -0.2], radii: [0.14, 0.17, 0.14], rings: 12, sides: 16 }), vessel(L([[-1.5, 1.0, -0.22], [-1.34, 1.02, -0.36]], 6), { r0: 0.06, r1: 0.035, sides: 8, n: 6 }), vessel(L([[-1.5, 0.86, -0.2], [-1.45, 0.45, -0.15], [-1.49, 0.22, -0.11]], 10), { r0: 0.055, r1: 0.04, sides: 10, n: 10 })]), cI, dI, { groups: ['tarteko-belarria', 'hezurtxoak'] });
  put('stapes', 'ointokia', mergeParts([blobParts({ center: [-1.48, 0.2, -0.1], radii: [0.07, 0.07, 0.07], rings: 8, sides: 10 }), vessel(L([[-1.47, 0.22, -0.1], [-1.36, 0.31, -0.1], [-1.25, 0.31, -0.1]], 8), { r0: 0.022, r1: 0.022, sides: 8, n: 8 }), vessel(L([[-1.47, 0.18, -0.1], [-1.36, 0.09, -0.1], [-1.25, 0.09, -0.1]], 8), { r0: 0.022, r1: 0.022, sides: 8, n: 8 }), blobParts({ center: [-1.24, 0.2, -0.1], radii: [0.025, 0.14, 0.1], rings: 8, sides: 14 })]), cII, dII, { groups: ['tarteko-belarria', 'hezurtxoak'] });
  pts['mailua'] = [-1.8, 1.08, -0.05];
  pts['ingudea'] = [-1.5, 1.08, -0.1];
  pts['ointokia'] = [-1.49, 0.2, -0.12];
  pts['hezurtxoak'] = pts['ingudea'];
  pts['leiho-obala'] = [-1.22, 0.2, -0.02];

  // The auricle: a plate turned forward, its helix a rolled rim, the concha leading into the meatus.
  const aurC = OUTER(C23.skin);
  put('auricle', 'belarriaren-pabiloia', planeSlab('ad23-auricle', [], AUR_B, AURICLE, [-1.6, -1.8], [0.9, 2.3], 0.09, 0.03), aurC, C23.skinDeep, { tissue: 'skin', groups: ['kanpoko-belarria'], calm: true });
  put('helix', 'belarriaren-pabiloia', vessel(HELIX.map(([u, v, w]) => planePt(u, v, w)), { r0: 0.11, r1: 0.12, sides: 12, n: 40 }), aurC, C23.skinDeep, { tissue: 'skin', groups: ['kanpoko-belarria'], calm: true });
  put('concha', 'belarriaren-pabiloia', vessel(L([planePt(-0.25, 0.25, 0.1), [-4.95, 0.22, -0.12], [-4.75, 0.17, -0.12]], 10), { r0: 0.36, r1: 0.34, sides: 14, n: 10 }), aurC, C23.skinDeep, { tissue: 'skin', groups: ['kanpoko-belarria'], calm: true });
  pts['belarriaren-pabiloia'] = planePt(-0.55, 1.55, 0.2);
  pts['kanpoko-belarria'] = pts['belarriaren-pabiloia'];

  // The inner ear: the labyrinth model itself, in the petrous bone's niche.
  const lab = labyrinthModel({ ...LAB_DONE, bony: clamp01(pose.bony), ...o.lab }, { dim: o.dim });
  for (const it of lab.items) {
    const c = tint > 0.01 ? mixHex(it.color, C23.inner, 0.6 * tint) : it.color;
    items.push({ ...it, key: `lab-${it.key}`, matrix: LAB_M, color: c, groups: [...(it.groups ?? []), 'barneko-belarria'] });
  }
  for (const [k, p] of Object.entries(lab.pts)) pts[k] = labToAdult(p);
  pts['barneko-belarria'] = labToAdult([0.3, 4.0, -1.2]);
  pts['tarteko-belarria'] = pts['tinpano-kutxa'];
  // The VIII nerve on, through the internal acoustic meatus, to the brainstem.
  const viii = labToAdult([4.3, -0.4, 0.3]);
  put('viii-on', 'nerbio-estatoakustikoa', vessel(L([viii, [1.4, 0.25, -0.1], [3.1, 0.2, -0.15]], 12), { r0: 0.045, r1: 0.06, sides: 10, n: 12 }), C23.nerve, C23.nerveDeep, { tissue: 'nerve' });
  pts['nerbio-estatoakustikoa'] = [1.6, 0.25, -0.05];

  // Sound waves down the meatus to the membrane.
  const sound = clamp01(pose.sound);
  if (sound > 0.01) {
    const route = vesselRouteOf(L([[-6.0, 0.3, -0.05], ...CANAL_LINE.slice(1).map(([x, y]) => [x, y, -0.1] as V3)], 30));
    const wave = cachedBlob({ center: [0, 0, 0], radii: [0.035, 0.24, 0.24], rings: 8, sides: 14 });
    items.push({ key: 'sound', id: 'soinu-uhinak', mesh: wave, color: C23.sound, deep: C23.soundDeep, tissue: 'membrane', stream: { route, phase: pose.flow * (1.2 / routeLength(route)), grow: sound, ...DROPS } });
    pts['soinu-uhinak'] = [-4.2, 0.6, 0];
  }
  return { items, pts };
}

/** A point of the auricle's plane. */
function planePt(u: number, v: number, w: number): V3 {
  const b = AUR_B;
  const nx = b.e1[1] * b.e2[2] - b.e1[2] * b.e2[1], ny = b.e1[2] * b.e2[0] - b.e1[0] * b.e2[2], nz = b.e1[0] * b.e2[1] - b.e1[1] * b.e2[0];
  return [b.o[0] + u * b.e1[0] + v * b.e2[0] + w * nx, b.o[1] + u * b.e1[1] + v * b.e2[1] + w * ny, b.o[2] + u * b.e1[2] + v * b.e2[2] + w * nz];
}
