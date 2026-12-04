import type { V3 } from '@/lib/three-d/math';
import { curve3 } from '@/lib/three-d/mesh';
import { vessel } from '@/lib/three-d/organic';
import type { F2 } from '@/lib/three-d/profile';
import { polygon2 } from '@/lib/three-d/sdf';
import type { Item3 } from '@/lib/three-d/scene';
import { blobParts, mixHex } from '@/components/scenes/week10/model3d';
import { cut, ell, lerp, onPlane, path2, planeSlab, putter, q, ss, uni, clamp01, type Basis, type Dim } from './kit';
import { C23 } from './tones';

/**
 * Topic 21 (the ear), 4.1: the auricle forming, on the RIGHT side of the head and neck, seen from the side.
 *
 * At first the first pharyngeal cleft runs between arch I (above, orange) and arch II (below, blue); six hillocks
 * rise on the arches' ectoderm round it, three on each (4.1/p3). `fold` (0..1) they grow, move and fold together
 * into the auricle, round the cleft's outer end (the external acoustic meatus's opening); `arch` keeps the
 * hillocks in their arches' colours; `vary` the auricle a little different (no two are the same).
 *
 * Frame 'trunk', the head's side as a plane facing lateral (−x): u forward (ventral, +z), v up (+y).
 */

export interface AuriclePose {
  hill: number;
  fold: number;
  arch: number;
  vary: number;
}
export const AURICLE0: AuriclePose = { hill: 0, fold: 0, arch: 1, vary: 0 };
export interface AuricleOpts {
  dim?: Dim;
}

const B: Basis = { o: [0, 0, 0], e1: [0, 0, 1], e2: [0, 1, 0] };
const P = (u: number, v: number, w = 0): V3 => onPlane(B, u, v, w);
const LO: [number, number] = [-2.6, -2.1];
const HI: [number, number] = [2.6, 2.3];

const SKIN = ell(0, 0.1, 2.5, 2.1);
const ARCH_I = ell(0.35, 0.78, 2.1, 0.56);
const ARCH_II = ell(0.1, -0.62, 1.95, 0.5);
const CLEFT = path2([[-1.7, 0.1], [0.5, 0.08], [1.9, 0.02]], 0.12);
const MEATUS: [number, number] = [0.42, 0.06];

/** The six hillocks: where they rise (1–3 on arch I, front to back; 4–6 on arch II, back to front) and where they end. */
const HILLS: { from: [number, number]; to: [number, number]; r: number; arch: 'I' | 'II' }[] = [
  { from: [0.95, 0.32], to: [0.86, 0.06], r: 0.2, arch: 'I' },
  { from: [0.3, 0.38], to: [0.48, 0.62], r: 0.2, arch: 'I' },
  { from: [-0.35, 0.34], to: [-0.12, 1.12], r: 0.22, arch: 'I' },
  { from: [-0.35, -0.3], to: [-0.72, 0.62], r: 0.24, arch: 'II' },
  { from: [0.3, -0.34], to: [-0.2, 0.18], r: 0.22, arch: 'II' },
  { from: [0.95, -0.3], to: [0.3, -0.52], r: 0.22, arch: 'II' },
];
/** The grown auricle's outline (u, v), round the meatus. */
const OUT: [number, number][] = [[0.95, -0.05], [1.0, 0.5], [0.75, 1.05], [0.25, 1.45], [-0.35, 1.5], [-0.85, 1.15], [-1.05, 0.55], [-0.95, -0.1], [-0.7, -0.6], [-0.35, -1.0], [0.05, -1.05], [0.3, -0.75], [0.6, -0.4]];

export function auricleModel(pose: AuriclePose, o: AuricleOpts) {
  const items: Item3[] = [];
  const pts: Record<string, V3> = {};
  const put = putter(items, o.dim, 'skin');
  const hill = clamp01(pose.hill);
  const fold = ss(0, 1, clamp01(pose.fold));
  const fq = q(fold, 20);
  const arch = clamp01(pose.arch);
  const vary = clamp01(pose.vary);

  // The neck's side: skin; the arches drawn in it while they are there, the cleft between them.
  const archK = 1 - ss(0.2, 0.8, fq);
  const groove = cut(CLEFT, ell(MEATUS[0], MEATUS[1], 0.3, 0.3));
  const HOLE = uni(fq < 0.95 ? (u, v) => groove(u, v) + 0.12 * fq : () => 1, ell(MEATUS[0], MEATUS[1], 0.14 + 0.08 * fq, 0.2 + 0.08 * fq));
  put('skin', 'azaleko-ektodermoa', planeSlab('au23-skin', [fq], B, cut(SKIN, HOLE), LO, HI, 0.15, 0.03), mixHex(C23.ecto, C23.skin, fq), mixHex(C23.ectoDeep, C23.skinDeep, fq), { ground: true });
  if (archK > 0.02) {
    const tI = mixHex(mixHex(C23.ecto, C23.skin, fq), C23.archI, 0.75 * archK), tII = mixHex(mixHex(C23.ecto, C23.skin, fq), C23.archII, 0.75 * archK);
    put('arch-i', 'lehen-arkua', planeSlab('au23-ai', [fq], { ...B, o: P(0, 0, 0.04 * archK) }, cut(ARCH_I, HOLE), LO, HI, 0.13, 0.03), tI, C23.archIDeep, { tissue: 'skin' });
    put('arch-ii', 'bigarren-arkua', planeSlab('au23-aii', [fq], { ...B, o: P(0, 0, 0.04 * archK) }, cut(ARCH_II, HOLE), LO, HI, 0.13, 0.03), tII, C23.archIIDeep, { tissue: 'skin' });
    pts['lehen-arkua'] = P(-1.2, 1.0, 0.2);
    pts['bigarren-arkua'] = P(-1.1, -0.85, 0.2);
    // The cleft's floor between the arches, so the groove itself can be pointed at.
    put('cleft', 'lehen-arraildura', planeSlab('au23-cleft', [fq], { ...B, o: P(0, 0, 0.06) }, groove, LO, HI, 0.04, 0.02), mixHex(C23.ecto, '#8a5a4a', 0.35), C23.ectoDeep, { tissue: 'skin', opacity: archK });
    pts['lehen-arraildura'] = P(-1.25, 0.1, 0.1);
  }
  put('meatus', 'kanpoko-entzumen-hodia', planeSlab('au23-meat', [fq], { ...B, o: P(0, 0, -0.16) }, ell(MEATUS[0], MEATUS[1], 0.3, 0.36), LO, HI, 0.02, 0.03), '#7a4a3c', '#3a201a', { ground: true });
  if (fq > 0.4) pts['kanpoko-entzumen-hodia'] = P(MEATUS[0], MEATUS[1] - 0.08, 0);

  // The auricle's body: it rises from the hillocks as they fold together.
  const body = ss(0.45, 1, fq);
  if (body > 0.02) {
    const sv = 1 + 0.12 * vary, su = 1 - 0.06 * vary;
    const out = OUT.map(([u, v]) => [MEATUS[0] + (u - MEATUS[0] + 0.25) * su * (0.6 + 0.4 * body) - 0.25 * su, MEATUS[1] + (v - MEATUS[1]) * sv * (0.6 + 0.4 * body)] as [number, number]);
    const BODY: F2 = cut(polygon2(out), ell(MEATUS[0] + 0.05, MEATUS[1], 0.32, 0.4));
    put('body', 'belarriaren-pabiloia', planeSlab('au23-body', [q(body, 12), q(vary, 6)], { ...B, o: P(0, 0, 0.14 * body) }, BODY, LO, HI, 0.08, 0.03), C23.skin, C23.skinDeep, { tissue: 'skin', calm: true });
    const rim = curve3(out.slice(1, 10).map(([u, v]) => P(lerp(u, MEATUS[0], 0.06), lerp(v, MEATUS[1], 0.06), 0.24 * body)), 40);
    put('helix', 'belarriaren-pabiloia', vessel(rim, { r0: 0.1 * body, r1: 0.12 * body, sides: 12, n: 40 }), C23.skin, C23.skinDeep, { tissue: 'skin', calm: true });
    pts['belarriaren-pabiloia'] = P(out[4][0] + 0.15, out[4][1] - 0.15, 0.3);
  }
  // The six hillocks.
  if (hill > 0.02) {
    HILLS.forEach((h, i) => {
      const [u, v] = [lerp(h.from[0], h.to[0], fq), lerp(h.from[1], h.to[1], fq)];
      const r = h.r * hill * lerp(1, 0.75, fq);
      const c = mixHex(C23.skin, h.arch === 'I' ? C23.archI : C23.archII, arch * lerp(0.9, 0.55, fq));
      const deep = h.arch === 'I' ? C23.archIDeep : C23.archIIDeep;
      put(`hill${i + 1}`, 'belarriaren-goraguneak', blobParts({ center: P(u, v, 0.1 + 0.18 * fq), radii: [r * 0.7, r * 1.1, r], rings: 10, sides: 14, axes: [[-1, 0, 0], [0, 1, 0], [0, 0, 1]] }), c, deep, { tissue: 'skin', groups: [h.arch === 'I' ? 'goraguneak-i' : 'goraguneak-ii'] });
    });
    const c = (i: number) => {
      const h = HILLS[i];
      return P(lerp(h.from[0], h.to[0], fq), lerp(h.from[1], h.to[1], fq), 0.3 + 0.18 * fq);
    };
    pts['belarriaren-goraguneak'] = c(1);
    pts['goraguneak-i'] = c(1);
    pts['goraguneak-ii'] = c(4);
  }
  return { items, pts };
}

/** The auricle's middle on the neck's side (sites.ts ties it to the adult's auricle). */
export const AURICLE_MID: V3 = P(0.1, 0.25, 0);
