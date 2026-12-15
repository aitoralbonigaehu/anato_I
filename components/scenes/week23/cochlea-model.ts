import type { V3 } from '@/lib/three-d/math';
import { curve3 } from '@/lib/three-d/mesh';
import { cachedBlob } from '@/lib/three-d/mesh-cache';
import { mergeParts, vessel } from '@/lib/three-d/organic';
import type { F2 } from '@/lib/three-d/profile';
import { polygon2 } from '@/lib/three-d/sdf';
import type { Item3 } from '@/lib/three-d/scene';
import { blobParts, mixHex, routeLength, vesselRouteOf } from '@/components/scenes/week10/model3d';
import { cap2, cellsOf, circ, clamp01, cut, ell, inter, lerp, NONE, path2, prism, putter, q, ss, uni, type Dim } from './kit';
import { C23, G23 } from './tones';

/**
 * Topic 21 (the ear), 2.1.1: the cochlea in two pictures.
 *
 * `turnModel`: one turn of the cochlea cut across (the notes' cochlea figures), seen from the cut: the modiolus
 * (the bony axis) on the viewer's right, the cochlear duct in the middle, the scala vestibuli above it and the scala
 * tympani below. Frame 'trunk', the cut face at z = +T_LEN.
 * - `tri` the duct from round (in its membrane, in cartilage: 2.1.1/p4 s1) to a triangle, apex medially (s7).
 * - `vac` the cartilage round the duct vacuolising (10th week, s4–s5): the two scalae open; `bone` what remains turning
 *   to bone (the bony labyrinth, the modiolus); `memb` the vestibular and basilar membranes named (p5–p7);
 *   `lig` the spiral ligament (p8); `corti` the organ of Corti with its hair cells (p7, p9); `gang` the spiral
 *   ganglion in the modiolus and its axons (p9); `lymph` endolymph in the duct, perilymph in the scalae (p11).
 *
 * `hearModel`: hearing as the notes tell it (2.1.1/p12), the cochlea drawn unrolled: sound down the meatus moves the
 * tympanic membrane, the ossicles in a chain carry it to the oval window's membrane, the perilymph moves,
 * the basilar membrane carries the hair cells, their bundles bend, and the signal passes to the
 * spiral ganglion. Each of `sound`, `drum`, `chain`, `peri`, `memb`, `endo`, `nerve` turns one link on (0..1);
 * `flow` is time.
 */

const L = (kps: readonly V3[], n = 20) => curve3(kps as V3[], n);
const drop = (r = 0.05) => cachedBlob({ center: [0, 0, 0], radii: [r, r, r * 0.7], rings: 6, sides: 8 });
const DROPS = cellsOf(12, 0.04);

// ———————————————————————— one turn, cut across ————————————————————————

export interface TurnPose {
  tri: number;
  vac: number;
  bone: number;
  memb: number;
  lig: number;
  corti: number;
  gang: number;
  lymph: number;
  flow: number;
}
export const TURN0: TurnPose = { tri: 0, vac: 0, bone: 0, memb: 0, lig: 0, corti: 0, gang: 0, lymph: 0, flow: 0 };
export interface TurnOpts {
  dim?: Dim;
}
export const T_LEN = 0.5;
const TF = T_LEN + 0.03;
const TLO: [number, number] = [-2.2, -1.9];
const THI: [number, number] = [2.4, 1.9];

/** The turn's space in the capsule, the modiolus on the right. */
const SPACE = ell(-0.1, 0, 1.45, 1.3);
const MODIOLUS = inter((x) => 0.95 - x, (x) => x - 2.2, (_x, y) => Math.abs(y) - 1.75);
/** The duct: round at first, a triangle later (apex medially, its base on the lateral wall). */
const APEX: [number, number] = [0.62, 0.08];
const TOP: [number, number] = [-1.18, 0.62];
const BOT: [number, number] = [-1.18, -0.3];
const TRI = polygon2([APEX, TOP, BOT]);
const ROUND = ell(-0.55, 0.12, 0.5, 0.42);
/** The two scalae: the space above the vestibular line and below the basilar line. */
const lineSide = (a: [number, number], b: [number, number]): F2 => (x, y) => {
  const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy);
  return ((x - a[0]) * dy - (y - a[1]) * dx) / l;
};
const ABOVE = lineSide(TOP, APEX);
const BELOW = lineSide(APEX, BOT);
/** The bony shelf (the modiolus's reach to the duct's apex: the "columella" holding the duct). */
const SHELF = cap2(APEX[0] - 0.05, APEX[1], 1.05, APEX[1] + 0.02, 0.07, 0.1);
const LIG = inter(ell(-1.38, 0.16, 0.3, 0.62), (x) => x + 1.15, SPACE);
const GANG = ell(1.32, 0.1, 0.22, 0.32);

export function turnModel(pose: TurnPose, o: TurnOpts) {
  const items: Item3[] = [];
  const pts: Record<string, V3> = {};
  const put = putter(items, o.dim, 'cartilage');
  const at = (x: number, y: number): V3 => [x, y, TF];
  const tri = ss(0, 1, clamp01(pose.tri));
  const tq = q(tri, 16);
  const DUCT: F2 = (x, y) => lerp(ROUND(x, y), TRI(x, y), tq);
  const vac = clamp01(pose.vac), vq = q(vac, 16);
  const bone = clamp01(pose.bone);
  // The scalae open from the middle of each out (vacuoles growing, merging).
  const SV = inter(SPACE, ABOVE, circ(-0.25, 0.75, 0.05 + 1.25 * vq));
  const ST = inter(SPACE, BELOW, circ(-0.25, -0.65, 0.05 + 1.25 * vq));
  const SCALAE: F2 = vq > 0.01 ? cut(uni(SV, ST), (x, y) => DUCT(x, y) - 0.06) : NONE;
  // The ground: cartilage, turning to bone, round everything.
  const ROCK = cut(inter((x, y) => Math.max(Math.abs(x - 0.1) - 2.1, Math.abs(y) - 1.8)), (x, y) => DUCT(x, y) - 0.06, SCALAE, GANG);
  const rockC = mixHex(C23.cartilage, G23.bone, bone);
  const modOn = vq > 0.3;
  put('rock', bone > 0.5 ? 'hezurrezko-labirintoa' : 'koklea-kartilagoa', prism('co23-rock', [tq, vq, modOn ? 1 : 0], modOn ? cut(ROCK, MODIOLUS, SHELF) : ROCK, TLO, THI, -T_LEN, T_LEN, 0.02), rockC, mixHex(C23.cartilageDeep, G23.boneDeep, bone), { ground: true, tissue: bone > 0.5 ? 'bone' : 'cartilage' });
  pts['koklea-kartilagoa'] = at(-1.8, -1.2);
  pts['hezurrezko-labirintoa'] = at(-1.8, -1.2);
  // The modiolus and its shelf: bone in the middle of the cochlea.
  if (modOn) {
    const k = ss(0.3, 1, vac);
    put('modiolus', 'modioloa', prism('co23-mod', [tq], cut(uni(MODIOLUS, SHELF), GANG), TLO, THI, -T_LEN, T_LEN, 0.02), mixHex(rockC, G23.bone, k), G23.boneDeep, { tissue: 'bone', groups: ['hezurrezko-labirintoa'] });
    pts['modioloa'] = at(1.75, 1.2);
  }
  // The duct: its membranous wall and its lumen.
  const ductC = C23.cochlea;
  put('duct', 'koklea-hodia', prism('co23-duct', [tq], cut((x, y) => DUCT(x, y) - 0.06, DUCT), TLO, THI, -T_LEN, T_LEN, 0.012), ductC, C23.cochleaDeep, { tissue: 'membrane', groups: ['koklea'] });
  const lymph = clamp01(pose.lymph);
  put('duct-lumen', 'endolinfa', prism('co23-duct-lumen', [tq], DUCT, TLO, THI, -T_LEN, T_LEN - 0.05, 0.012), mixHex(mixHex(ductC, '#ffffff', 0.55), C23.endolymph, lymph), C23.endolymphDeep, { tissue: 'membrane', groups: ['koklea-hodia'] });
  pts['koklea-hodia'] = at(-0.55, 0.12);
  pts['endolinfa'] = at(-0.4, 0.14);
  // The two scalae (perilymph in them).
  if (vq > 0.01) {
    const pc = mixHex('#f4efe4', C23.perilymph, 0.25 + 0.75 * lymph);
    put('sv', 'bestibulu-arrapala', prism('co23-sv', [tq, vq], cut(SV, (x, y) => DUCT(x, y) - 0.06), TLO, THI, -T_LEN, T_LEN - 0.05, 0.012), pc, C23.perilymphDeep, { tissue: 'membrane', groups: ['perilinfa'] });
    put('st', 'tinpano-arrapala', prism('co23-st', [tq, vq], cut(ST, (x, y) => DUCT(x, y) - 0.06), TLO, THI, -T_LEN, T_LEN - 0.05, 0.012), pc, C23.perilymphDeep, { tissue: 'membrane', groups: ['perilinfa'] });
    pts['bestibulu-arrapala'] = at(-0.3, 0.95);
    pts['tinpano-arrapala'] = at(-0.3, -0.85);
    pts['perilinfa'] = at(0.1, 0.9);
  }
  // Follow the existing duct wall from the lateral roof to the medial apex and back along the floor.
  // Only the colour on the cut face advances. The duct stays closed throughout the inspection.
  const memb = clamp01(pose.memb);
  if (memb > 0 && tq > 0.95) {
    const trace = (key: string, id: string, a: typeof TOP, b: typeof TOP, progress: number, radius: number, color: string) => {
      const u = q(clamp01(progress), 48);
      if (!u) return;
      const x = lerp(a[0], b[0], u), y = lerp(a[1], b[1], u);
      // Stagger the two paint surfaces slightly where their rounded ends meet at the apex.
      const z = key === 'vest-m' ? TF - 0.002 : TF;
      const face = prism(`co23-${key}`, [u], cap2(a[0], a[1], x, y, radius), TLO, THI, T_LEN - 0.01, z, 0.01);
      // Automatic callouts also name every visible id in the narration. Expose the specific
      // membrane once the tracing cursor has passed the dot, so the two never travel together.
      const named = u >= 0.6;
      put(key, named ? id : 'koklea-hodia', face, color, C23.cochleaDeep, { tissue: 'membrane', groups: named ? ['koklea-hodia'] : undefined });
      if (named) pts[id] = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, z];
      pts['mintza-trazua'] = [x, y, z];
    };
    trace('vest-m', 'bestibulu-mintza', TOP, APEX, 2 * memb, 0.035, '#ff91c8');
    trace('bas-m', 'oinalde-mintza', APEX, BOT, 2 * memb - 1, 0.045, '#b7489b');
  }
  // The spiral ligament on the lateral side.
  const lig = clamp01(pose.lig);
  if (lig > 0.02) {
    put('lig', 'lotailu-kiribila', prism('co23-lig', [], cut(LIG, (x, y) => TRI(x, y) - 0.06), TLO, THI, -T_LEN, T_LEN + 0.01, 0.012), mixHex(rockC, '#c9a3d8', lig), '#5a3a6a', { tissue: 'tendon' });
    pts['lotailu-kiribila'] = at(-1.32, 0.16);
  }
  // The organ of Corti on the basilar membrane: hair cells in a mound.
  const corti = clamp01(pose.corti);
  if (corti > 0.02 && tq > 0.95) {
    const m = (k: number): [number, number] => [lerp(APEX[0], BOT[0], k), lerp(APEX[1], BOT[1], k)];
    const [mx, my] = m(0.5);
    const MOUND = inter(ell(mx, my + 0.08, 0.36, 0.16 * corti), (x, y) => -BELOW(x, y) - 0.04);
    put('corti', 'corti-erraia', prism('co23-corti', [q(corti, 8)], MOUND, TLO, THI, -T_LEN * 0.6, TF, 0.01), mixHex('#f6d2c8', C23.hair, 0.5), C23.hairDeep, { tissue: 'epithelium' });
    for (let i = 0; i < 4; i++) {
      const [hx, hy] = m(0.36 + i * 0.08);
      put(`hair${i}`, 'zelula-ziliatuak', prism(`co23-hair${i}`, [q(corti, 8)], ell(hx, hy + 0.12 * corti, 0.045, 0.065 * corti), TLO, THI, -T_LEN * 0.4, TF + 0.01, 0.008), C23.hair, C23.hairDeep, { tissue: 'epithelium', groups: ['corti-erraia'] });
    }
    pts['corti-erraia'] = at(mx, my + 0.1);
    // On a hair cell's middle (the third one).
    const h2 = m(0.52);
    pts['zelula-ziliatuak'] = at(h2[0], h2[1] + 0.12 * corti);
  }
  // The spiral ganglion in the modiolus and its axons: to the organ of Corti, and on as the cochlear nerve.
  const gang = clamp01(pose.gang);
  put('gang', gang > 0.3 ? 'gongoil-kiribila' : undefined, prism('co23-gang', [], GANG, TLO, THI, -T_LEN, T_LEN + 0.01, 0.012), mixHex(modOn ? G23.bone : rockC, C23.cochNerve, gang), C23.cochNerveDeep, { tissue: gang > 0.3 ? 'nerve' : 'cartilage' });
  if (gang > 0.02) {
    pts['gongoil-kiribila'] = at(1.32, 0.1);
    const toCorti = L([[1.15, 0.12, TF], [0.6, 0.06, TF], [lerp(APEX[0], BOT[0], 0.48), lerp(APEX[1], BOT[1], 0.48) + 0.04, TF]], 12);
    put('ax-in', 'gongoil-kiribila', vessel(toCorti, { r0: 0.022, r1: 0.016, sides: 8, n: 12 }, gang), C23.cochNerve, C23.cochNerveDeep, { tissue: 'nerve' });
    const out = L([[1.45, 0.05, TF], [1.8, -0.4, TF], [2.15, -1.1, TF], [2.3, -1.7, TF]], 14);
    put('ax-out', 'nerbio-koklearra', vessel(out, { r0: 0.05, r1: 0.07, sides: 10, n: 14 }, gang), C23.cochNerve, C23.cochNerveDeep, { tissue: 'nerve' });
    pts['nerbio-koklearra'] = [2.05, -0.95, TF + 0.04];
  }
  pts['koklea'] = pts['koklea-hodia'];
  return { items, pts };
}

// ———————————————————————— hearing, the cochlea unrolled ————————————————————————

export interface HearPose {
  sound: number;
  drum: number;
  chain: number;
  peri: number;
  memb: number;
  endo: number;
  nerve: number;
  flow: number;
}
export const HEAR0: HearPose = { sound: 0, drum: 0, chain: 0, peri: 0, memb: 0, endo: 0, nerve: 0, flow: 0 };
export interface HearOpts {
  dim?: Dim;
}
const H_LEN = 0.45;
const HF = H_LEN + 0.03;
const HLO: [number, number] = [-5.2, -2.2];
const HHI: [number, number] = [4.6, 2.0];
/** The oval window (sites.ts ties the diagram here). */
export const HEAR_OVAL: V3 = [-1.55, 0.55, 0];
const MEATUS = path2([[-5.4, 0.25], [-3.15, 0.25]], 0.36);
const CAV = ell(-2.35, 0.35, 0.78, 0.95);
const SV_Y = [0.28, 0.95] as const;
/** The oval window's membrane, in the bone's wall at the scala vestibuli's start. */
const OVAL_SLOT: F2 = (x, y) => Math.max(Math.abs(x + 1.515) - 0.045, Math.max(SV_Y[0] - y, y - SV_Y[1]));
/** Where the tympanic membrane stands (it bows only in its middle, inside the meatus' and cavity's hole). */
const TM_SLOT: F2 = (x, y) => Math.max(Math.abs(x + 3.15) - 0.04, Math.abs(y - 0.25) - 0.56);
const DUCT_Y = [-0.04, 0.22] as const;
const ST_Y = [-0.85, -0.1] as const;
const XC = [-1.5, 3.95] as const;
const band = (y0: number, y1: number, x0: number = XC[0], x1: number = XC[1]): F2 => (x, y) => Math.max(y0 - y, y - y1, x0 - x, x - x1);

export function hearModel(pose: HearPose, o: HearOpts) {
  const items: Item3[] = [];
  const pts: Record<string, V3> = {};
  const put = putter(items, o.dim, 'bone');
  const at = (x: number, y: number): V3 => [x, y, HF];
  const t = pose.flow;
  // A shake: 40 frames a cycle (each its own cached mesh), its size each link's own.
  const ph = Math.round((t * 2.2) % 1 * 40) / 40;
  const sh = Math.sin(ph * Math.PI * 2);

  const drum = clamp01(pose.drum), chain = clamp01(pose.chain), memb = q(clamp01(pose.memb), 8);
  const dx = 0.07 * drum * sh;
  const cx = 0.06 * chain * sh;
  // The ground: the head round the meatus (soft), the temporal bone round the middle and inner ear.
  // The tympanic membrane's slot too, so the bone never lies over the membrane.
  const HOLE = uni(MEATUS, CAV, TM_SLOT, OVAL_SLOT, band(ST_Y[0], SV_Y[1], XC[0], XC[1] + 0.05));
  put('soft', 'buruaren-ehun-biguna', prism('he23-soft', [], cut(band(-2.0, 1.8, -5.0, -3.35), HOLE), HLO, HHI, -H_LEN, H_LEN, 0.02), G23.cut, G23.cutDeep, { ground: true, tissue: 'mesenchyme' });
  put('bone', 'hezur-tenporalaren-harkaitza', prism('he23-bone', [], cut(band(-2.0, 1.8, -3.35, 4.4), HOLE), HLO, HHI, -H_LEN, H_LEN, 0.02), G23.bone, G23.boneDeep, { ground: true });
  put('meatus', 'kanpoko-entzumen-hodia', prism('he23-meatus', [], MEATUS, HLO, HHI, -H_LEN, -H_LEN + 0.06, 0.02), mixHex(C23.skin, '#e6a58c', 0.35), C23.skinDeep, { ground: true, tissue: 'skin' });
  put('cav', 'tinpano-kutxa', prism('he23-cav', [], cut(CAV, MEATUS), HLO, HHI, -H_LEN, -H_LEN + 0.06, 0.02), '#ecc4b4', '#7a4a3c', { ground: true, tissue: 'epithelium' });
  pts['kanpoko-entzumen-hodia'] = [-4.3, 0.25, -H_LEN + 0.1];
  pts['tinpano-kutxa'] = [-2.35, -0.3, -H_LEN + 0.1];

  // The tympanic membrane: bows in and out with the sound.
  const kD = [Math.round(dx * 2000)];
  const TM: F2 = (x, y) => Math.max(Math.abs(x - (-3.15 + dx * (1 - ((y - 0.25) / 0.55) ** 2))) - 0.035, Math.abs(y - 0.25) - 0.55);
  put('tm', 'tinpano-mintza', prism('he23-tm', kD, TM, HLO, HHI, -H_LEN, H_LEN, 0.01), '#e9d6c0', '#7a6450', { tissue: 'membrane' });
  pts['tinpano-mintza'] = at(-3.15 + dx * (1 - (0.37 / 0.55) ** 2), -0.12);

  // The ossicles: malleus on the membrane, incus, stapes in the oval window: they shake together.
  const oc = (c: string) => mixHex('#f1e7d2', c, 0.0);
  const kC = [Math.round(cx * 2000)];
  const MAL = uni(path2([[-3.1 + dx, 0.25], [-2.95 + cx, 0.65], [-2.82 + cx, 0.95]], 0.06), circ(-2.72 + cx, 1.02, 0.14));
  const INC = uni(circ(-2.42 + cx, 1.02, 0.13), path2([[-2.38 + cx, 0.95], [-2.22 + cx, 0.7], [-2.1 + cx, 0.58]], 0.055));
  const STA = uni(path2([[-2.06 + cx, 0.58], [-1.62 + cx, 0.7]], 0.03), path2([[-2.06 + cx, 0.52], [-1.62 + cx, 0.4]], 0.03), path2([[-1.58 + cx, 0.3], [-1.58 + cx, 0.8]], 0.04));
  put('mal', 'mailua', prism('he23-mal', [...kC, ...kD], MAL, HLO, HHI, -H_LEN * 0.5, H_LEN, 0.01), oc(C23.archI), '#8a7d62', { groups: ['hezurtxoak'] });
  put('inc', 'ingudea', prism('he23-inc', kC, INC, HLO, HHI, -H_LEN * 0.5, H_LEN, 0.01), oc(C23.archI), '#8a7d62', { groups: ['hezurtxoak'] });
  put('sta', 'ointokia', prism('he23-sta', kC, STA, HLO, HHI, -H_LEN * 0.5, H_LEN, 0.01), oc(C23.archII), '#8a7d62', { groups: ['hezurtxoak'] });
  pts['mailua'] = at(-2.72 + cx, 1.02);
  pts['ingudea'] = at(-2.42 + cx, 1.02);
  pts['ointokia'] = at(-1.85 + cx, 0.64);
  pts['drum-centre'] = at(-3.15 + dx, 0.25);
  pts['chain-joint'] = at(-2.1 + cx, 0.58);
  pts['hezurtxoak'] = pts['ingudea'];
  // The oval window's membrane, at the scala vestibuli's start.
  put('oval', 'leiho-obala', prism('he23-oval', kC, path2([[-1.52 + cx, SV_Y[0] + 0.04], [-1.52 + cx, SV_Y[1] - 0.04]], 0.03), HLO, HHI, -H_LEN, H_LEN, 0.01), C23.perilymph, C23.perilymphDeep, { tissue: 'membrane' });
  pts['leiho-obala'] = at(-1.52 + cx, 0.75);

  // The unrolled cochlea: the scala vestibuli above, the duct, the scala tympani below; joined at the far end.
  const peri = clamp01(pose.peri);
  const pc = mixHex('#f4efe4', C23.perilymph, 0.4 + 0.6 * peri);
  put('sv', 'bestibulu-arrapala', prism('he23-sv', [], band(SV_Y[0], SV_Y[1], XC[0] + 0.03, XC[1]), HLO, HHI, -H_LEN, H_LEN - 0.08, 0.012), pc, C23.perilymphDeep, { tissue: 'membrane', groups: ['perilinfa'] });
  put('st', 'tinpano-arrapala', prism('he23-st', [], uni(band(ST_Y[0], ST_Y[1], XC[0] + 0.03, XC[1]), band(ST_Y[0], SV_Y[1], XC[1] - 0.22, XC[1])), HLO, HHI, -H_LEN, H_LEN - 0.08, 0.012), pc, C23.perilymphDeep, { tissue: 'membrane', groups: ['perilinfa'] });
  pts['bestibulu-arrapala'] = at(1.0, 0.82);
  pts['tinpano-arrapala'] = at(1.0, -0.7);
  pts['perilinfa'] = at(0.2, 0.82);
  // The duct between two membranes that move (a wave along them, both together: a scissor movement).
  const wq = memb > 0.02 ? Math.round(ph * 40) : 0;
  const wave = (x: number) => (memb > 0.02 ? 0.06 * memb * Math.sin((x - XC[0]) * 2.2 - (wq / 40) * Math.PI * 2) * Math.min(1, (x - XC[0]) / 1.2) : 0);
  const DUCT: F2 = (x, y) => Math.max(DUCT_Y[0] + wave(x) - y, y - (DUCT_Y[1] + wave(x)), XC[0] + 0.03 - x, x - (XC[1] - 0.3));
  const kW = [wq, q(memb, 8)];
  const ductC = C23.cochlea;
  put('duct', 'koklea-hodia', prism('he23-duct', kW, DUCT, HLO, HHI, -H_LEN, H_LEN - 0.04, 0.012), mixHex(mixHex(ductC, '#ffffff', 0.55), C23.endolymph, clamp01(pose.endo)), C23.endolymphDeep, { tissue: 'membrane', groups: ['endolinfa', 'koklea'] });
  const VM: F2 = (x, y) => Math.max(Math.abs(y - (DUCT_Y[1] + wave(x))) - 0.03, XC[0] + 0.03 - x, x - (XC[1] - 0.3));
  const BM: F2 = (x, y) => Math.max(Math.abs(y - (DUCT_Y[0] + wave(x))) - 0.04, XC[0] + 0.03 - x, x - (XC[1] - 0.3));
  put('vm', 'bestibulu-mintza', prism('he23-vm', kW, VM, HLO, HHI, -H_LEN, H_LEN, 0.01), mixHex(ductC, '#ffffff', 0.15), C23.cochleaDeep, { tissue: 'membrane', groups: ['koklea-hodia'] });
  put('bm', 'oinalde-mintza', prism('he23-bm', kW, BM, HLO, HHI, -H_LEN, H_LEN, 0.01), mixHex(ductC, '#7a1a52', 0.25), C23.cochleaDeep, { tissue: 'membrane', groups: ['koklea-hodia'] });
  pts['koklea-hodia'] = at(2.6, 0.09);
  pts['endolinfa'] = at(2.2, 0.09);
  pts['bestibulu-mintza'] = at(0.6, DUCT_Y[1] + wave(0.6));
  pts['oinalde-mintza'] = at(0.6, DUCT_Y[0] + wave(0.6));
  // The hair cells (the organ of Corti) along the basilar membrane, riding its wave.
  const HAIR = uni(...[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
    const x = -0.9 + i * 0.6;
    const y = DUCT_Y[0] + wave(x);
    const shear = wave(x) * 0.62;
    return uni(ell(x, y + 0.086, 0.05, 0.054),
      ...[-1, 0, 1].map(j => cap2(x + j * 0.029, y + 0.12, x + j * 0.029 + shear, y + 0.185 + j * 0.012, 0.009)));
  }));
  put('hair', 'corti-erraia', prism('he23-hair', kW, HAIR, HLO, HHI, -H_LEN * 0.4, H_LEN + 0.02, 0.008), C23.hair, C23.hairDeep, { tissue: 'epithelium', groups: ['zelula-ziliatuak'] });
  pts['corti-erraia'] = at(0.9, DUCT_Y[0] + wave(0.9) + 0.08);
  pts['basilar-rest'] = at(0.9, DUCT_Y[0]);
  pts['basilar-now'] = at(0.9, DUCT_Y[0] + wave(0.9));
  // Lower edge of the same ellipsoid drawn above (centre +0.086, radius 0.054).
  pts['hair-base'] = at(0.9, DUCT_Y[0] + wave(0.9) + 0.032);

  // The spiral ganglion below, fibres up to the hair cells, the cochlear nerve on.
  const nerve = clamp01(pose.nerve);
  const G: V3 = [1.0, -1.45, HF];
  put('gang', 'gongoil-kiribila', prism('he23-gang', [], ell(G[0], G[1], 0.42, 0.2), HLO, HHI, -H_LEN, H_LEN + 0.01, 0.012), C23.cochNerve, C23.cochNerveDeep, { tissue: 'nerve' });
  pts['gongoil-kiribila'] = G;
  for (let i = 0; i < 4; i++) {
    const x = -0.3 + i * 0.6;
    const start = at(x, DUCT_Y[0] + wave(x) + 0.032);
    put(`fib${i}`, 'gongoil-kiribila', vessel(L([start, [lerp(x, G[0], 0.5), -0.98, HF], [lerp(x, G[0], 0.85), G[1] + 0.12, HF]], 10), { r0: 0.018, r1: 0.022, sides: 6, n: 10 }), C23.cochNerve, C23.cochNerveDeep, { tissue: 'nerve' });
  }
  const NERVE = L([[G[0] + 0.4, G[1], HF], [2.6, -1.6, HF], [4.4, -1.65, HF]], 12);
  put('nerve', 'nerbio-koklearra', vessel(NERVE, { r0: 0.06, r1: 0.07, sides: 10, n: 12 }), C23.cochNerve, C23.cochNerveDeep, { tissue: 'nerve' });
  pts['nerbio-koklearra'] = [3.4, -1.62, HF + 0.04];

  // Distinguish oscillating fluid from travelling pressure and neural signals.
  const sound = clamp01(pose.sound);
  if (sound > 0.01) {
    const r = vesselRouteOf(L([[-5.6, 0.25, 0.05], [-3.25, 0.25, 0.05]], 10));
    items.push({ key: 'sound', id: 'soinu-uhinak', mesh: cachedBlob({ center: [0, 0, 0], radii: [0.035, 0.26, 0.22], rings: 8, sides: 14 }), color: C23.sound, deep: C23.soundDeep, tissue: 'membrane', stream: { route: r, phase: t * (1.6 / routeLength(r)), grow: sound, ...DROPS } });
    // Still wave fronts in the meatus as well (the moving ones are drawn on the GPU only), so the name has a shape.
    const fronts = mergeParts([-4.9, -4.3, -3.7].map((x) => blobParts({ center: [x, 0.25, HF - 0.12], radii: [0.04, 0.26, 0.1], rings: 8, sides: 14 })));
    put('sound-st', 'soinu-uhinak', fronts, C23.sound, C23.soundDeep, { tissue: 'membrane', opacity: 0.85 * ss(0, 0.3, sound) });
    pts['soinu-uhinak'] = [-4.3, 0.25, HF - 0.02];
  }
  if (peri > 0.01) {
    const r = vesselRouteOf(L([[-1.4, 0.62, HF - 0.1], [1.0, 0.62, HF - 0.1], [3.75, 0.6, HF - 0.1], [3.82, 0.0, HF - 0.1], [3.75, -0.5, HF - 0.1], [1.0, -0.48, HF - 0.1], [-1.4, -0.48, HF - 0.1]], 40));
    items.push({ key: 'peri', id: 'perilinfa', mesh: drop(0.05), color: '#ffefac', deep: C23.perilymphDeep, tissue: 'membrane', stream: { route: r, phase: 0.013 * sh * peri, grow: peri, ...cellsOf(22, 0) } });
  }
  const endo = clamp01(pose.endo);
  if (endo > 0.01) {
    const r = vesselRouteOf(L([[-1.3, 0.09, HF - 0.06], [3.5, 0.09, HF - 0.06]], 20));
    items.push({ key: 'endo', id: 'endolinfa', mesh: drop(0.045), color: '#5fb8e8', deep: C23.endolymphDeep, tissue: 'membrane', stream: { route: r, phase: 0.04 * sh * endo, grow: endo, ...cellsOf(16, 0.02) } });
  }
  if (nerve > 0.01) {
    const r = vesselRouteOf(L([pts['hair-base'], [G[0], G[1] + 0.1, HF + 0.02], [G[0] + 0.4, G[1], HF + 0.02], [2.6, -1.6, HF + 0.02], [4.4, -1.65, HF + 0.02]], 30));
    items.push({ key: 'signal', id: 'nerbio-koklearra', mesh: drop(0.05), color: '#fff2b0', deep: C23.cochNerveDeep, tissue: 'nerve', stream: { route: r, phase: t * (1.4 / routeLength(r)), grow: nerve, ...cellsOf(6, 0.0) } });
  }
  return { items, pts };
}
