import type { V3 } from '@/lib/three-d/math';
import type { F2 } from '@/lib/three-d/profile';
import type { Item3 } from '@/lib/three-d/scene';
import { mixHex } from '@/components/scenes/week10/model3d';
import { circ, clamp01, cut, inter, len, lerp, NONE, onPlane, planeSlab, putter, q, ss, uni, type Basis, type Dim } from '@/components/scenes/week23/kit';
import { C24 } from './tones';

/**
 * Topic 22, 2/p3 s10 and 6: the optic stalk cut across (a short length of it), its cut face to the viewer.
 *
 * At first (`fis` 1) the stalk is a tube with the choroid fissure underneath: in the cut, the outer layer, the inner
 * layer (folded in along the fissure) and, in the fissure, the hyaloid artery, with a few axons round it. As the
 * ganglion cells grow, more and more axons come along the inner layer (`axons`), the layers fuse (`fuse`) and the
 * stalk is full of axons: the optic nerve. When the hyaloid artery has gone (`hyal` 0) the central artery and vein of
 * the retina (`central`) run in the same place, inside the nerve.
 *
 * Plane basis: u to the viewer's right (+z, ventral... the face), v up (+y); normal −x (the cut face towards −x).
 */

export interface StalkPose {
  fis: number;
  axons: number;
  fuse: number;
  hyal: number;
  central: number;
}
export const STALK0: StalkPose = { fis: 1, axons: 0.05, fuse: 0, hyal: 1, central: 0 };
export interface StalkOpts {
  dim?: Dim;
}

const BS: Basis = { o: [0, 0, 0], e1: [0, 0, 1], e2: [0, 1, 0] };
const HALF = 0.55;
const P = (u: number, v: number, w = HALF + 0.05): V3 => onPlane(BS, u, v, w);
const LO: [number, number] = [-1.3, -1.3];
const HI: [number, number] = [1.3, 1.3];
const R_OUT = 1.0;
const ART: [number, number] = [0, -0.38];

/** A disc with a wedge cut out underneath (the fissure), half angle `a` (radians) about −v. */
const notched = (r: number, a: number): F2 => (u, v) => {
  const d = len(u, v);
  if (a <= 0.001) return d - r;
  const phi = Math.acos(Math.max(-1, Math.min(1, -v / (d || 1e-6))));
  return Math.max(d - r, -(d * Math.sin(Math.min(phi - a, Math.PI / 2))));
};

export function stalkModel(pose: StalkPose, o: StalkOpts) {
  const items: Item3[] = [];
  const pts: Record<string, V3> = {};
  const put = putter(items, o.dim, 'neural');
  const slab = (key: string, deps: readonly number[], f: F2, h = 0.012, lift = 0) => planeSlab(`st24-${key}`, deps, BS, f, LO, HI, HALF + lift, h);
  const fis = q(clamp01(pose.fis), 12);
  const fuse = q(clamp01(pose.fuse), 12);
  const axons = q(clamp01(pose.axons), 12);
  const hyal = q(clamp01(pose.hyal), 12);
  const central = q(clamp01(pose.central), 12);
  // The vessels stay solid: the hyaloid artery narrows away, the central vessels widen in (a short dissolve only at the very end).
  const rH = 0.13 * lerp(0.4, 1, hyal);
  const kC = lerp(0.4, 1, central);
  const a = 0.42 * fis;

  // The layers: outer (0.72..1.0), the lumen between (closing as they fuse), inner (0.2..0.52), all notched underneath.
  const gapIn = lerp(0.52, 0.72, fuse);
  const OUTER = cut(notched(R_OUT, a), circ(0, 0, 0.72));
  const INNER = cut(notched(gapIn, a), circ(0, 0, lerp(0.22, 0.02, fuse)));
  const LUMEN = cut(notched(0.72, a), circ(0, 0, gapIn));
  put('outer', 'pedikuluaren-kanpoko-geruza', slab(`out${fis}`, [], OUTER), mixHex(mixHex(C24.neural, '#7a6ad8', 0.5), C24.nerve, ss(0.6, 1, axons) * fuse), C24.neuralDeep, { groups: ['ikusmen-pedikulua', 'nerbio-optikoa'] });
  put('inner', 'pedikuluaren-barneko-geruza', slab(`in${fis}${fuse}`, [], INNER), mixHex(C24.retina, C24.nerve, ss(0.4, 1, axons) * 0.6), C24.retinaDeep, { groups: ['ikusmen-pedikulua', 'nerbio-optikoa'] });
  if (fuse < 0.98) {
    put('lumen', 'pedikuluaren-barrunbea', slab(`lu${fis}${fuse}`, [], LUMEN, 0.01), '#d8d4f4', '#6a6488', { tissue: 'membrane', opacity: 0.5 * (1 - fuse) });
    pts['pedikuluaren-barrunbea'] = P(-0.44, (0.72 + gapIn) / 2 * 0.9);
  }
  pts['pedikuluaren-kanpoko-geruza'] = P(0.6, 0.62);
  pts['pedikuluaren-barneko-geruza'] = P(-0.3, 0.3 + 0.1 * fuse);
  pts['ikusmen-pedikulua'] = P(0, 0.86);
  // The fissure, and the hyaloid artery in it.
  if (a > 0.01) {
    // The fissure itself: the wedge left open underneath, a faint fill so it reads as a gap.
    const WEDGE = cut(circ(0, 0, R_OUT), notched(R_OUT + 0.05, a), circ(ART[0], ART[1], hyal > 0.02 ? rH + 0.02 : 0));
    put('fis', 'ildo-koroidea', slab(`fis${fis}h${hyal}`, [], WEDGE, 0.008), '#f2e2c8', '#8a7a5a', { tissue: 'membrane', opacity: 0.35 });
    pts['ildo-koroidea'] = P(0, -0.86);
  }
  if (hyal > 0.02) {
    put('hyal', 'arteria-hialoidea', slab(`hyal${hyal}`, [], circ(ART[0], ART[1], rH), 0.01, 0.02), C24.artery, C24.arteryDeep, { tissue: 'vessel', opacity: ss(0.02, 0.3, hyal) });
    pts['arteria-hialoidea'] = P(ART[0], ART[1]);
  }
  if (central > 0.02) {
    put('cra', 'erretinaren-erdiko-arteria', slab(`cra${central}`, [], circ(-0.11, -0.12, 0.1 * kC), 0.01, 0.02), C24.artery, C24.arteryDeep, { tissue: 'vessel', opacity: ss(0.02, 0.3, central) });
    put('crv', 'erretinaren-erdiko-zaina', slab(`crv${central}`, [], circ(0.13, -0.1, 0.12 * kC), 0.01, 0.02), C24.vein, C24.veinDeep, { tissue: 'vessel', opacity: ss(0.02, 0.3, central) });
    pts['erretinaren-erdiko-arteria'] = P(-0.11, -0.12);
    pts['erretinaren-erdiko-zaina'] = P(0.13, -0.1);
  }
  // Axons: dots in the inner layer at first, round the artery; then filling the stalk.
  if (axons > 0.02) {
    const n = Math.round(lerp(6, 90, axons));
    const dots: F2[] = [];
    const centres: [number, number, number][] = [];
    for (let i = 0; i < n; i++) {
      const t = (i * 0.618034) % 1;
      const rr = lerp(0.24, lerp(0.5, 0.95, fuse), Math.sqrt(((i * 0.381966) % 1)));
      const ang = -Math.PI / 2 + (t - 0.5) * 2 * Math.PI * lerp(0.25, 1, axons);
      const u = Math.cos(ang) * rr, v = Math.sin(ang) * rr;
      if (Math.abs(Math.atan2(u, -v)) < a + 0.08 && rr > 0.2) continue;
      dots.push(circ(u, v, 0.045));
      centres.push([u, v, rr]);
    }
    const allIn = uni(INNER, fuse > 0.5 ? OUTER : NONE);
    put('ax', 'axoiak', slab(`ax${axons}${fuse}${fis}`, [], inter(uni(...dots), allIn), 0.008, 0.015), C24.nerve, C24.nerveDeep, { tissue: 'nerve', groups: ['nerbio-optikoa'] });
    // On one axon, the one lying most clear of the layer's edges and of its neighbours.
    const inR = lerp(0.22, 0.02, fuse), outR = fuse > 0.5 ? 0.95 : gapIn;
    const clear = (c: [number, number, number]) => Math.min(c[2] - inR, outR - c[2], ...centres.filter((d) => d !== c).map((d) => Math.hypot(d[0] - c[0], d[1] - c[1]) - 0.09));
    const best = centres.reduce((a, c) => (clear(c) > clear(a) ? c : a), centres[0]);
    pts['axoiak'] = best ? P(best[0], best[1]) : P(-0.18, -0.4);
    if (axons > 0.5) pts['nerbio-optikoa'] = P(0.35, 0.3);
  }
  return { items, pts };
}

/** Landmarks (sites.ts). */
export const STALK_MID: V3 = [0, 0, 0];
