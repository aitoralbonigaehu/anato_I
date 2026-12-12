import type { V3 } from '@/lib/three-d/math';
import { cachedBlob, cachedMerge, cachedTube } from '@/lib/three-d/mesh-cache';
import { travelled } from '@/components/kit/three/MotionPath';
import type { F2 } from '@/lib/three-d/profile';
import type { Item3 } from '@/lib/three-d/scene';
import { mixHex } from '@/components/scenes/week10/model3d';
import { cap2, circ, clamp01, cut, len, lerp, onPlane, path2, planeSlab, prism, putter, q, ss, uni, type Basis, type Dim } from '@/components/scenes/week23/kit';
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
  longitudinal: number;
}
export const STALK0: StalkPose = { fis: 1, axons: 0.05, fuse: 0, hyal: 1, central: 0, longitudinal: 0 };
export interface StalkOpts {
  dim?: Dim;
}

const BS: Basis = { o: [0, 0, 0], e1: [0, 0, 1], e2: [0, 1, 0] };
const HALF = 0.55;
const P = (u: number, v: number, w = HALF + 0.05): V3 => onPlane(BS, u, v, w);
const LO: [number, number] = [-1.3, -1.3];
const HI: [number, number] = [1.3, 1.3];
const R_OUT = 1.0;
const arterialSite = (fuse: number): [number, number] => [-0.11 * fuse, lerp(-0.38, -0.12, fuse)];
const veinSite: [number, number] = [0.13, -0.1];

// These are sites in one transverse section, fixed throughout the sequence.
// The first pair flanks the hyaloid artery. Later fibres appear over a
// broader arc of the inner layer and finally throughout the fused nerve.
const arteryPath = cap2(...arterialSite(0), ...arterialSite(1), 0.136);
const veinPath = circ(...veinSite, 0.126);
const sites = Array.from({ length: 108 }, (_, i) => {
  const first = i < 2;
  const r = first ? 0.45 : Math.sqrt(lerp(0.29 ** 2, 0.935 ** 2, (i - 2) / 105));
  const a = first ? (i ? -0.68 : 0.68) : i * Math.PI * (3 - Math.sqrt(5));
  const u = r * Math.sin(a), v = -r * Math.cos(a);
  const phi = Math.abs(Math.atan2(u, -v));
  return { i, u, v, r, phi, radius: 0.044 + 0.007 * Math.cos(i * 3.78), first };
}).filter(({ u, v, radius, first }) =>
  arteryPath(u, v) > radius && veinPath(u, v) > radius &&
  (first || len(Math.abs(u) - 0.283, v + 0.35) > 0.11));

// Three adjacent profiles on the near side of the inner layer. Follow their
// actual shafts through both cut faces, from the retina (−x) towards the brain.
const bundle = sites.filter(s => [6, 11, 14].includes(s.i)).map(site => {
  const { u, v } = site;
  const y = site.i === 14 ? 1.06 : site.i === 6 ? 0.66 : -0.84;
  const origin: V3 = [-1.57 - 0.38 * y * y, y, u];
  const path: V3[] = [
    origin, [origin[0] + 0.14, 0.83 * y, u], [-1.45, lerp(y, v, 0.64), u],
    [-1.29, lerp(y, v, 0.91), u], [-1.07, v, u],
    P(u, v, HALF), P(u, v, -HALF), [2.28, v, u],
  ];
  return { ...site, origin, path };
});

const growth = (axons: number) => clamp01((axons - STALK0.axons) / (0.5 - STALK0.axons));
export const fasciclePath = (axons: number) => travelled(bundle[0].path, growth(axons));
const retinaProfile = uni(...[-1, 1].map(sign => path2(
  Array.from({ length: 14 }, (_, i) => {
    const y = sign * (0.4 + 0.075 * i);
    return [-1.41 - 0.38 * y * y, y] as const;
  }), 0.15,
)));

export function stalkFibres(axons: number, fuse: number, fis: number) {
  const gap = lerp(0.52, 0.72, fuse);
  const fibres: { u: number; v: number; radius: number }[] = [];
  for (const { u, v, r, phi, radius, first } of sites) {
    const onset = first ? 0 : r < 0.515 ? 0.055 + 0.36 * phi / Math.PI : 0.47 + 0.44 * (r - 0.51) / 0.43;
    const recruited = ss(onset, onset + (first ? 0.05 : 0.085), axons);
    const tissue = r < 0.72 ? ss(0, radius, gap - r) : ss(0.66, 0.94, fuse);
    const lip = fis ? ss(0, radius, r * (phi - 0.42 * fis)) : 1;
    const size = radius * recruited * tissue * lip;
    if (size > 0.003) fibres.push({ u, v, radius: size });
  }
  return fibres;
}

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
  const side = pose.longitudinal;
  // One arterial track throughout the handover, never two overlapping arteries.
  const [au, av] = arterialSite(fuse);
  const [vu, vv] = veinSite;
  const rA = 0.13 * hyal + 0.1 * central;
  const rV = 0.12 * central;
  const artery = circ(au, av, rA);
  const vein = circ(vu, vv, rV);
  const a = 0.42 * fis;

  // The layers: outer (0.72..1.0), the lumen between (closing as they fuse), inner (0.2..0.52), all notched underneath.
  const gapIn = lerp(0.52, 0.72, fuse);
  const OUTER = cut(notched(R_OUT, a), circ(0, 0, 0.72));
  const INNER = cut(notched(gapIn, a), circ(0, 0, 0.22 * (1 - fuse)), artery, vein);
  const LUMEN = cut(notched(0.72, a), circ(0, 0, gapIn));
  const fused = mixHex(C24.retina, C24.nerve, 0.48);
  put('outer', 'pedikuluaren-kanpoko-geruza', slab('out', [fis], OUTER), mixHex(C24.neural, fused, ss(0.55, 1, fuse)), C24.neuralDeep, { groups: ['ikusmen-pedikulua', 'nerbio-optikoa'] });
  put('inner', 'pedikuluaren-barneko-geruza', slab('in', [fis, fuse, rA, rV], INNER), mixHex(C24.retina, fused, fuse), C24.retinaDeep, { groups: ['ikusmen-pedikulua', 'nerbio-optikoa'] });
  if (fuse < 0.98) {
    put('lumen', 'pedikuluaren-barrunbea', slab(`lu${fis}${fuse}`, [], LUMEN, 0.01), '#d8d4f4', '#6a6488', { tissue: 'membrane', opacity: 0.5 * (1 - fuse) });
    pts['pedikuluaren-barrunbea'] = P(-0.3 * (0.72 + gapIn), 0.4 * (0.72 + gapIn));
  }
  pts['pedikuluaren-kanpoko-geruza'] = P(0.85, 0.24);
  pts['pedikuluaren-barneko-geruza'] = P(-0.3, 0.3 + 0.1 * fuse);
  pts['ikusmen-pedikulua'] = P(0, 0.86);
  // The fissure, and the hyaloid artery in it.
  if (a > 0.01) {
    // The fissure itself: the wedge left open underneath, a faint fill so it reads as a gap.
    const WEDGE = cut(circ(0, 0, R_OUT), notched(R_OUT + 0.05, a), artery);
    put('fis', 'ildo-koroidea', slab('fis', [fis, fuse, rA], WEDGE, 0.008), '#f2e2c8', '#8a7a5a', { tissue: 'membrane', opacity: 0.35 });
    pts['ildo-koroidea'] = P(0, -0.86);
  }
  if (rA > 0.005) {
    const id = central > hyal ? 'erretinaren-erdiko-arteria' : 'arteria-hialoidea';
    put(central > hyal ? 'cra' : 'hyal', id, slab('artery', [fuse, rA], artery, 0.01, 0.02), C24.artery, C24.arteryDeep, { tissue: 'vessel' });
    pts[id] = P(au, av);
  }
  if (rV > 0.005) {
    put('crv', 'erretinaren-erdiko-zaina', slab('crv', [rV], vein, 0.01, 0.02), C24.vein, C24.veinDeep, { tissue: 'vessel' });
    pts['erretinaren-erdiko-zaina'] = P(vu, vv);
  }

  const progress = growth(pose.axons);
  if (side > 0) {
    // Keep the original section in place as a translucent landmark.
    for (const item of items) {
      if (item.tissue !== 'vessel') item.opacity = (item.opacity ?? 1) * (1 - 0.84 * side);
    }
    const retina = prism('st24-retina', [], retinaProfile, [-2.4, -1.6], [-1.1, 1.6], -0.25, 0.3, 0.02);
    put('retina-section', undefined, retina, C24.retina, C24.retinaDeep, { opacity: side });
    const cells = cachedMerge(bundle.map(({ origin }) => cachedBlob({ center: origin, radii: [0.12, 0.14, 0.115] })));
    put('ganglion-cells', undefined, { mesh: cells, hit: cells }, C24.ganglion, C24.ganglionDeep, { opacity: side });
    if (progress > 0.001) {
      // Once through, the cut owns the shaft between its faces. Only the two
      // external lengths fade away on the return to the transverse view.
      const mesh = cachedMerge(bundle.flatMap(({ path, radius }) => {
        const segments = progress < 1 ? [travelled(path, progress)] : [path.slice(0, -2), path.slice(-2)];
        return segments.map((segment, i) => cachedTube(segment, {
          ref: [0, 0, 1], radius: () => radius, sides: 10, capEnd: i === segments.length - 1,
        }));
      }));
      put('fascicle', 'axoiak', { mesh, hit: mesh }, C24.nerve, C24.nerveDeep,
        { tissue: 'nerve', opacity: side, groups: ['nerbio-optikoa'] });
    }
  }
  const fibres = stalkFibres(axons, fuse, fis).filter(f => !side || progress === 1 || !bundle.some(b => b.u === f.u));
  if (fibres.length) {
    // Leave a shallow bevel at both cut faces, with a continuous shaft
    // between them. The rounded vessel caps would protrude like beads.
    const mesh = cachedMerge(fibres.map(({ u, v, radius }) => cachedTube(
      [-HALF - 0.012, -HALF - 0.004, HALF + 0.004, HALF + 0.012].map(w => P(u, v, w)),
      { ref: [0, 1, 0], radius: t => t === 0 || t === 1 ? 0.001 : radius, sides: 10 },
    )));
    put('ax', 'axoiak', { mesh, hit: mesh }, C24.nerve, C24.nerveDeep, { tissue: 'nerve', groups: ['nerbio-optikoa'] });
    pts['axoiak'] = side > 0.5 && pose.axons > 0.06 ? fasciclePath(pose.axons).at(-1)! : P(fibres[0].u, fibres[0].v, HALF + 0.012);
    if (axons > 0.5) pts['nerbio-optikoa'] = P(0.35, 0.3);
  }
  return { items, pts };
}

/** Landmarks (sites.ts). */
export const STALK_MID: V3 = [0, 0, 0];
