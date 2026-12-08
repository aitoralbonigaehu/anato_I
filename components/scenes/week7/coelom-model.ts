import { mixHex } from '@/components/scenes/week10/model3d';
import { C } from '@/components/kit';
import { identity, type V3 } from '@/lib/three-d/math';
import type { Mesh } from '@/lib/three-d/mesh';
import { cachedMesh } from '@/lib/three-d/mesh-cache';
import type { Item3 } from '@/lib/three-d/scene';
import { P } from './common';
import { NG, NL, NM, T, evenly, foldAt, type FoldGeo } from './coelom-shape';
import { AORTA, ESO, wallCut } from './thorax-shape';
import { MID, TC, TR0, column, half, lerp, q3, ss, steps, to, towards, trunkModel, type TrunkOpts, type TrunkPose } from './trunk-model';
import { Builder7 as B, ccw, layer, pipe, plate, ring2, solid, type P2 } from './trunk-solids';

/**
 * Where topic 7's trunk comes from (notes 1): a slice of the flat disc, cut across and looked at from above like the
 * thorax two stages later. Small spaces appear in the lateral mesoderm, join into the coelom and part its two layers;
 * the sides fold forward and meet; and the closed slice, which now has the trunk's own outline, grows up and down into
 * that trunk. Each layer is raised from its line in the section (coelom-shape.ts); every space has its own floor, so the
 * coelom can be seen to be open to the chorionic cavity at first, and shut off from it at the end.
 *
 * Frame: the trunk's (x = the embryo's left, y = cranial, z = ventral).
 */
export interface CoelomPose extends TrunkPose {
  /** 0 the flat disc … 0.9 the walls at the vitelline duct. */
  fold: number;
  /** 0..1: the walls meet, the gut is a closed tube and the amnion goes all round. */
  shut: number;
  /** 0..1: spaces appear in the lateral mesoderm (to 0.5), then join into one cavity. */
  split: number;
  /** 0..1: the gut's link to the back kept broad. */
  broad: number;
  /** 1 = the slice, with what lies round the embryo; 0 = the trunk alone (the slice grown up and down). */
  slice: number;
  /** 0..1: the heart on its way in, from above and in front. */
  come: number;
}
/** The slice's cut face, and how deep the spaces are. */
export const CUT7 = -0.44;
export const DEEP7 = 0.24;
export const CO0: CoelomPose = { ...TR0, sept: 0, two: 0, heart: 0, tb: CUT7, tf: CUT7, bb: CUT7 - DEEP7, bf: CUT7 - DEEP7, fold: 0, shut: 0, split: 0, broad: 0, slice: 1, come: 1 };

/** Colours of this section: the germ layers', and topic 7's own for the cavity and the layer on the gut. */
export const CC = {
  ecto: TC.ecto, lateral: '#f2707c', parietal: '#ff7f93', visceral: '#ff9a52', endo: '#f6d04e', somite: '#e0444f', inter: '#ffb3a0',
  noto: C.notochord, amnion: '#a9c2f7', extra: '#f3b295', amnSpace: '#5b7fbd', chorion: '#626b86', yolk: '#94793a',
} as const;

const mir = (l: readonly P2[]) => l.map(([x, y]): P2 => [-x, y]);
/** A line of the embryo's left half and its mirror, as one line from the right edge over the midline to the left. */
const both = (l: readonly P2[]): P2[] => [...mir(l).reverse(), ...(Math.abs(l[0][0]) < 0.01 ? l.slice(1) : l)];

/** A layer between two lines, raised from y0 to y1: its cut face on top, and both its sides. */
export function band(A: readonly P2[], D: readonly P2[], y0: number, y1: number, ends = false): Mesh {
  const b = new B(), n = Math.min(A.length, D.length);
  let turned = 0;
  const area = (i: number) => {
    const p = A[i], q = A[i + 1], r = D[i + 1], s = D[i];
    return (r[0] - p[0]) * (s[1] - q[1]) - (r[1] - p[1]) * (s[0] - q[0]);
  };
  for (let i = 0; i < n - 1; i++) turned += area(i);
  const up = turned < 0;
  const top = [A, D].map((l) => l.slice(0, n).map((q) => b.v(q[0], y1, q[1])));
  for (let i = 0; i < n - 1; i++) b.quad(top[0][i], top[0][i + 1], top[1][i], top[1][i + 1], up);
  for (const [l, f] of [[A, !up], [D, up]] as const) {
    const lo = l.slice(0, n).map((q) => b.v(q[0], y0, q[1])), hi = l.slice(0, n).map((q) => b.v(q[0], y1, q[1]));
    for (let i = 0; i < n - 1; i++) b.quad(lo[i], lo[i + 1], hi[i], hi[i + 1], !f);
  }
  if (ends) for (const [i, f] of [[0, up], [n - 1, !up]] as const) {
    const q = [A[i], D[i]], lo = q.map((w) => b.v(w[0], y0, w[1])), hi = q.map((w) => b.v(w[0], y1, w[1]));
    b.quad(lo[0], lo[1], hi[0], hi[1], f);
  }
  return b.mesh();
}

/** The floor between two lines. */
export function floor(A: readonly P2[], D: readonly P2[], y: number): Mesh {
  const b = new B(), n = Math.min(A.length, D.length);
  const p = A.map((q) => b.v(q[0], y, q[1])), r = D.map((q) => b.v(q[0], y, q[1]));
  for (let i = 0; i < n - 1; i++) {
    // Each piece faces up, whichever way its two lines run there.
    const [a, c, d, e] = [A[i], A[i + 1], D[i], D[i + 1]];
    const s1 = (c[0] - a[0]) * (d[1] - a[1]) - (c[1] - a[1]) * (d[0] - a[0]), s2 = (e[0] - c[0]) * (d[1] - c[1]) - (e[1] - c[1]) * (d[0] - c[0]);
    if (s1 < 0) b.t(p[i], p[i + 1], r[i]);
    else if (s1 > 0) b.t(p[i], r[i], p[i + 1]);
    if (s2 < 0) b.t(p[i + 1], r[i + 1], r[i]);
    else if (s2 > 0) b.t(p[i + 1], r[i], r[i + 1]);
  }
  return b.mesh();
}

/** A region of the cut face with its sides. */
export const raised = (loop: P2[], y0: number, y1: number, holes: P2[][] = []) => solid([{ y: y0, pts: loop }, { y: y1, pts: loop }], { holes });
export const flatAt = (loops: P2[][], y: number) => {
  const b = new B();
  for (const l of loops) plate(b, [ccw(l)], y);
  return b.mesh();
};

/** The lining of the body cavity, all the way round, between the wall's two cut edges. */
const front = (z: number) => ss(-0.22, 0.3, z);
export const ends = (s: TrunkPose) => ({ hi: (z: number) => lerp(s.tb, s.tf, front(z)), lo: (z: number) => lerp(s.bb, s.bf, front(z)) });
export const LINE = half(wallCut(0, 1).filter((_, i, l) => i % 3 === 0 || i === l.length - 1).map(to), 1);
export function lining(s: TrunkPose): Mesh {
  const { hi, lo } = ends(s);
  const b: Mesh[] = [1, -1].map((e) => {
    const a = half(LINE, e), c = a.map((q) => towards(q, 0.024));
    return layer(a, c, (i) => lo(a[i][1]) - 0.003, (i) => hi(a[i][1]) + 0.003, MID, 8);
  });
  return join(b);
}
export function join(l: Mesh[]): Mesh {
  const n = l.reduce((s, m) => s + m.pos.length, 0), k = l.reduce((s, m) => s + m.idx.length, 0);
  const out = { pos: new Float32Array(n), nrm: new Float32Array(n), uv: new Float32Array((n / 3) * 2), idx: new Uint32Array(k) };
  let a = 0, c = 0;
  for (const m of l) {
    out.pos.set(m.pos, a);
    out.nrm.set(m.nrm, a);
    for (let i = 0; i < m.idx.length; i++) out.idx[c + i] = m.idx[i] + a / 3;
    a += m.pos.length;
    c += m.idx.length;
  }
  return out;
}

export function coelomModel(pose: CoelomPose, opts: TrunkOpts = {}) {
  const s = Object.fromEntries(Object.entries(pose).map(([k, v]) => [k, q3(v)])) as unknown as CoelomPose;
  return s.slice > 0.999 || s.shut < 0.999 ? sliceModel(s) : grownModel(s, opts);
}

type Add = (key: string, id: string | undefined, mesh: Mesh, color: string, tissue: Item3['tissue'], x?: Partial<Item3>) => void;
const adder = (items: Item3[]): Add => (key, id, mesh, color, tissue, x = {}) =>
  void items.push({ key: `co-${key}`, id, mesh, color, deep: mixHex(color, '#2a0a1c', 0.55), tissue, ...x });

let lastGeo: { k: string; g: FoldGeo } | null = null;
const geoOf = (s: CoelomPose) => {
  const k = [s.fold, s.shut, s.split, s.broad].join();
  if (lastGeo?.k !== k) lastGeo = { k, g: foldAt(s) };
  return lastGeo.g;
};

// ———————————————————————————— the slice ————————————————————————————

/** The sides of the slice, outside its cut face: what its neighbours in the next stages show there. */
function sliceModel(s: CoelomPose) {
  const items: Item3[] = [], pts: Record<string, V3> = {}, add = adder(items);
  const g = geoOf(s), K = [s.fold, s.shut, s.split, s.broad, s.tb, s.bb];
  const y1 = s.tb, y0 = s.bb, yF = y0 + 0.002;
  const M = (name: string, f: () => Mesh) => cachedMesh(`co-${name}`, K, f);
  const t = (l: readonly P2[]) => l.map(T);
  const closed = ss(0.55, 0.95, s.shut);
  const named = ss(0.5, 0.8, s.split);

  // ———— the embryo: skin, the tissue of the back and the wall, the parietal layer ————
  const skin = both(t(g.skin)), skinIn = both(t(g.skinIn)), parOut = t(g.parOut), parIn = t(g.parIn);
  add('skin', 'ektodermoa', M('skin', () => band(skin, skinIn, y0, y1, s.shut < 1)), CC.ecto, 'epithelium', { outline: false });
  const close = t(g.close), link = t(g.link), endoOut = t(g.endoOut), visOut = t(g.visOut);
  // The back's tissue ends where the gut's link leaves it.
  const roof = endoOut.slice(0, g.root + 1), end = close[close.length - 1];
  const under = roof.map(([x, z]): P2 => [Math.min(x, end[0]), Math.min(z, end[1])]);
  const inner = [...evenly([...under, ...[...close].reverse()], NM), ...parOut.slice(1)];
  add('tissue', 'gorputz-pareta', M('tissue', () => band(skinIn, both(inner), y0, y1)), TC.wall, 'mesenchyme', { ground: true, quiet: true, outline: false });
  const hang = ss(0.62, 0.8, g.ff);
  add('link', hang > 0.5 ? 'mesenterio-dortsala' : 'gorputz-pareta', M('link', () => {
    const a = evenly([...under, ...link], 40), c = evenly(roof, 40);
    return join([...[1, -1].map((e) => floor(half(a, e), half(c, e), y1 + 0.001)), ...[1, -1].map((e) => band(half(link, e), half(link, e).map(([x, z]): P2 => [x * 0.9, z]), y0, y1))]);
  }), mixHex(TC.wall, TC.mesentery, hang), 'membrane', { quiet: hang < 0.5, ground: hang < 0.5, outline: false });

  const par = mixHex(CC.lateral, CC.parietal, named), vis = mixHex(CC.lateral, CC.visceral, named);
  const two = s.split > 0.02;
  const groups = ['alboko-mesodermoa'];
  add('par', two ? 'paretako-orria' : 'alboko-mesodermoa', M('par', () => join([1, -1].map((e) => band(half(parOut, e), half(parIn, e), y0, y1 + 0.004, true)))), mixHex(par, TC.coelom, closed), 'epithelium', { outline: false, groups });
  add('vis', two ? 'errai-orria' : 'alboko-mesodermoa', M('vis', () => join([1, -1].map((e) => band(half(visOut.slice(g.root), e), half(endoOut.slice(g.root), e), y0, y1 + 0.004, true)))), vis, 'epithelium', { outline: false, groups });
  // As the body closes, the lining goes on over the back wall and down both sides of the gut's link.
  if (hang > 0.01) {
    const w = 0.026 * hang, side = (l: P2[], e: 1 | -1) => l.map((q, i): P2 => {
      const a = l[Math.max(0, i - 1)], c = l[Math.min(l.length - 1, i + 1)], dx = c[0] - a[0], dz = c[1] - a[1], n = Math.hypot(dx, dz) || 1;
      return [q[0] - (e * dz * w) / n, q[1] + (e * dx * w) / n];
    });
    // It starts from the parietal layer's own edge, so the two are one.
    const back = side(close, -1).map((q, i): P2 => (i ? q : parIn[0]));
    add('par-back', 'paretako-orria', M('parb', () => join([1, -1].map((e) => band(half(close, e), half(back, e), y0, y1 + 0.004)))), mixHex(par, TC.coelom, closed), 'epithelium', { outline: false, show: hang });
    add('vis-link', 'errai-orria', M('visl', () => join([1, -1].map((e) => band(half(link, e), half(link, e).map(([x, z]): P2 => [x + e * w, z]), y0, y1 + 0.004)))), vis, 'epithelium', { outline: false, show: hang });
  }
  const tube = g.ff > 0.72;
  add('endo', tube ? 'erdiko-hestea' : 'endodermoa', M('endo', () => band(both(endoOut), both(t(g.endo)), y0, y1 + 0.004, true)), CC.endo, 'epithelium', { outline: false });

  // ———— in the back ————
  const cyl = (name: string, id: string, c: P2, rx: number, rz: number, color: string, tissue: Item3['tissue'], x: Partial<Item3> = {}, rot = 0, h = 0.006) =>
    add(name, id, cachedMesh(`co-${name}`, [...c, rx, rz, rot, y0, y1], () => join((c[0] ? [1, -1] : [1]).map((e) => raised(ring2([0, 0], rx, rz, 32).map(([u, w]): P2 => [c[0] * e + u * Math.cos(rot * e) - w * Math.sin(rot * e), c[1] + u * Math.sin(rot * e) + w * Math.cos(rot * e)]), y1 - 0.05, y1 + h)))), color, tissue, { outline: false, ...x });
  const deep = ss(0.4, 1, g.ff);
  const hT = (d: number) => T(g.at(0, d));
  add('neural', 'hodi-neurala', cachedMesh('co-neural', [y0, y1], () => raised(ring2(hT(50), 0.085, 0.11, 32), y1 - 0.05, y1 + 0.008, [ring2(hT(50), 0.013, 0.05, 18)])), C.neural, 'neural', { outline: false });
  cyl('neural-in', 'hodi-neurala', hT(50), 0.015, 0.052, '#1a2668', 'neural', {}, 0, 0.005);
  const som = T(g.at(84, 54)), a0 = T(g.at(80, 54)), a1 = T(g.at(88, 54)), tilt = Math.atan2(a1[1] - a0[1], a1[0] - a0[0]);
  cyl('somite', 'somitak', som, 0.118, 0.1, CC.somite, 'mesenchyme', {}, tilt, 0.007);
  cyl('somite-in', 'somitak', som, 0.045, 0.034, '#7a1822', 'mesenchyme', {}, tilt, 0.009);
  // The cord between the somite and the lateral mesoderm.
  const im = T(g.at(lerp(131, 138, deep), lerp(52, 66, deep)));
  cyl('inter', 'bitarteko-mesodermoa', im, 0.046, 0.066, CC.inter, 'mesenchyme', {}, tilt, 0.007);
  const nt = hT(lerp(106, 112, deep));
  cyl('noto', 'notokorda', nt, 0.034, 0.034, CC.noto, 'cartilage', {}, 0, 0.008);
  // The two aortae come together into the trunk's one as the body closes.
  const ao = T([lerp(46, 0.01, ss(0.5, 1, s.shut)), lerp(g.at(46, 112)[1], (AORTA[1] - 50), ss(0.35, 1, g.ff))]);
  cyl('aorta', 'aorta-dortsalak', ao, 0.044, 0.044, P.aorta, 'vessel', {}, 0, 0.007);
  cyl('aorta-in', 'aorta-dortsalak', ao, 0.025, 0.025, '#5a0d18', 'vessel', {}, 0, 0.009);

  // ———— round the embryo: amnion, yolk sac, and the chorionic cavity ————
  const [aI, aM, aO] = g.amn.map(t), [yI, yM, yO] = g.sac.map(t);
  const amnLine = (l: P2[]) => both([...l].reverse());
  add('amn', 'amnios-barrunbea', M('amn', () => band(amnLine(aI), amnLine(aM), y0, y1, s.shut < 1)), CC.amnion, 'membrane', { outline: false });
  add('amn-coat', 'enbrioi-kanpoko-mesodermoa', M('amnc', () => band(amnLine(aM), amnLine(aO), y0, y1, s.shut < 1)), CC.extra, 'membrane', { outline: false, quiet: true });
  // Past the closed body the section no longer runs through the duct and the sac: they go down out of it.
  const left = 1 - ss(0, 0.4, s.shut), yS = lerp(y0 - 0.02, y1, left);
  if (left > 0.01) {
    const duct = ss(0.45, 0.7, g.ff), nk = duct > 0.02 ? g.neck : 0;
    const part = (name: string, id: string, i0: number, i1: number) => {
      const cut = (l: P2[]) => [...l].slice(i0, i1 + 1);
      const open = (l: P2[]) => (i1 >= l.length - 1 ? both(cut(l).reverse()) : cut(l));
      const build = (A: P2[], D: P2[]) => (i1 >= A.length - 1 ? band(open(A), open(D), y0, yS, true) : join([1, -1].map((e) => band(half(cut(A), e), half(cut(D), e), y0, yS, true))));
      add(`${name}`, id, cachedMesh(`co-${name}`, [...K, i0, i1], () => build(yI, yM)), CC.endo, 'epithelium', { outline: false });
      add(`${name}-coat`, id, cachedMesh(`co-${name}c`, [...K, i0, i1], () => build(yM, yO)), CC.extra, 'membrane', { outline: false });
    };
    if (nk) part('duct', 'hodi-onfalomesenterikoa', 0, nk);
    part('sac', 'bitelo-zaku-sekundarioa', nk, yI.length - 1);
  }

  // ———— every space has its floor ————
  const m2 = Math.floor(close.length / 2), open = s.split > 0.02;
  const wallSide = evenly([...[...parIn].reverse(), ...close.slice(1, m2 + 1)], 90), gutSide = evenly([...visOut.slice(g.root).reverse(), ...[...link].reverse().slice(1), ...close.slice(m2, -1).reverse()], 90);
  if (open) {
    // Shallow pits first; they deepen as they join.
    const d = lerp(0.05, DEEP7 - 0.02, ss(0.45, 1, s.split));
    add('space', 'enbrioi-barruko-zeloma', M('space', () => join([1, -1].map((e) => floor(half(wallSide, e), half(gutSide, e), y1 - d)))), TC.coelom, 'membrane', { outline: false, calm: true });
  }
  add('lumen', tube ? 'erdiko-hestea' : 'bitelo-zaku-sekundarioa', M('lumen', () => {
    const gut = [...t(g.endo), ...(g.ff < 0.985 && left > 0.5 ? yI : [])];
    return floor(gut, mir(gut), y1 - 0.2);
  }), CC.yolk, 'membrane', { outline: false, calm: true });
  add('amn-space', 'amnios-barrunbea', M('amns', () => {
    const a = evenly([...t(g.skin)].reverse(), 90), c = evenly(aI, 90);
    return join([1, -1].map((e) => floor(half(a, e), half(c, e), y1 - 0.2)));
  }), CC.amnSpace, 'membrane', { outline: false, calm: true });
  const low = Math.max(...yO.map((q) => q[1])) , high = Math.min(...aO.map((q) => q[1])), wide = Math.max(...aO.map((q) => q[0]), ...yO.map((q) => q[0]));
  const c0: P2 = [0, lerp((low + high) / 2, MID[1] - 0.16, ss(0.2, 0.9, s.shut))];
  const rx = q3(wide + 0.3), rz = q3(lerp((low - high) / 2 + 0.16, wide + 0.22, ss(0.2, 0.9, s.shut)));
  add('chorion', 'korion-barrunbea', cachedMesh('co-chor', [rx, rz, c0[1], yF], () => flatAt([ring2(c0, rx, rz, 96)], yF)), CC.chorion, 'membrane', { outline: false, calm: true });
  add('chorion-wall', 'korion-barrunbea', cachedMesh('co-chorw', [rx, rz, c0[1], yF], () => band(ring2(c0, rx + 0.03, rz + 0.03, 96).concat([[rx + 0.03, c0[1]]]), ring2(c0, rx, rz, 96).concat([[rx, c0[1]]]), yF - 0.06, yF + 0.05)), CC.extra, 'membrane', { outline: false, quiet: true });

  // ———— name points: on each part's own cut face ————
  const on = (a: readonly P2[], b: readonly P2[], i: number, h = 0.004, e: 1 | -1 = 1): V3 => [((a[i][0] + b[i][0]) / 2) * e, y1 + h, (a[i][1] + b[i][1]) / 2];
  const flr = (q: P2, d: number, e: 1 | -1 = 1): V3 => [q[0] * e, y1 - d, q[1]];
  const iw = Math.round(NL * 0.5), ig = Math.round(lerp(g.root, NG, 0.5));
  pts.ektodermoa = [g.skin[NM - 8][0] / 300, y1, (T(g.skin[NM - 8])[1] + T(g.skinIn[NM - 8])[1]) / 2];
  pts['paretako-orria'] = on(parOut, parIn, iw);
  pts['errai-orria'] = on(visOut, endoOut, ig);
  pts['errai-orria-esk'] = on(visOut, endoOut, ig, 0.004, -1);
  pts['alboko-mesodermoa'] = on(parOut, parIn, Math.round(NL * 0.38), 0.004, -1);
  const gi = Math.round(lerp(g.root, NG, 0.3));
  pts.endodermoa = pts['erdiko-hestea'] = on(endoOut, t(g.endo), tube ? Math.round(NG * 0.55) : gi);
  pts['hodi-neurala'] = [0.05, y1 + 0.008, hT(50)[1]];
  pts.somitak = [-som[0] - 0.02, y1 + 0.007, som[1] - 0.065];
  pts['bitarteko-mesodermoa'] = [-im[0], y1 + 0.007, im[1]];
  pts.notokorda = [nt[0], y1 + 0.008, nt[1]];
  pts['aorta-dortsalak'] = [ao[0] + 0.034, y1 + 0.007, ao[1]];
  const ci = Math.round(NL * 0.42), near = visOut.slice(g.root).reduce((m, q) => (Math.hypot(q[0] - parIn[ci][0], q[1] - parIn[ci][1]) < Math.hypot(m[0] - parIn[ci][0], m[1] - parIn[ci][1]) ? q : m));
  // Where the space is still a slit, the layer in front hides the near half of its floor.
  const wide7 = lerp(0.2, 0.45, ss(0.2, 0.5, s.fold));
  pts['enbrioi-barruko-zeloma'] = flr([lerp(parIn[ci][0], near[0], wide7), lerp(parIn[ci][1], near[1], wide7)], lerp(0.05, DEEP7 - 0.02, ss(0.45, 1, s.split)));
  pts['amnios-barrunbea'] = flr([-0.3, (T(g.at(90, 0))[1] + aI.reduce((m, q) => (Math.abs(q[0] - 0.3) < Math.abs(m[0] - 0.3) && q[1] < T(g.at(90, 0))[1] ? q : m), aI[aI.length - 1])[1]) / 2], 0.2);
  pts['korion-barrunbea'] = [-(rx - 0.16) * 0.94, yF, c0[1] + rz * 0.3];
  const si = Math.round(lerp(g.neck, 96, 0.35));
  pts['bitelo-zaku-sekundarioa'] = [-(yI[si][0] + yM[si][0]) / 2, yS, (yI[si][1] + yM[si][1]) / 2];
  const di = Math.round(g.neck * 0.5);
  pts['hodi-onfalomesenterikoa'] = [(yI[di][0] + yM[di][0]) / 2, yS, (yI[di][1] + yM[di][1]) / 2];
  pts['mesenterio-dortsala'] = [0, y1 + 0.001, (link[0][1] + link[link.length - 1][1]) / 2];
  pts['tolestura-laterala'] = [(skin[skin.length - 1][0] + parIn[NL][0]) / 2, y1, (skin[skin.length - 1][1] + parIn[NL][1]) / 2];
  // For the arrows: the coelom's way out, and the disc's edge.
  const gate: P2 = [(parIn[NL][0] + visOut[NG][0]) / 2, (parIn[NL][1] + visOut[NG][1]) / 2];
  pts.gate = [gate[0], y1 - 0.1, gate[1]];
  const before: P2 = [(parIn[NL - 8][0] + visOut[NG - 8][0]) / 2, (parIn[NL - 8][1] + visOut[NG - 8][1]) / 2], gl = Math.hypot(gate[0] - before[0], gate[1] - before[1]) || 1;
  // The chorionic cavity just outside that opening.
  pts['korion-atea'] = [gate[0] + ((gate[0] - before[0]) / gl) * 0.2, yF, gate[1] + ((gate[1] - before[1]) / gl) * 0.2 + 0.1];
  pts.edge = [skin[skin.length - 1][0], y1 + 0.02, skin[skin.length - 1][1]];
  return { items, pts };
}

// ———————————————————————————— the slice grown into the trunk ————————————————————————————

/** The gut's column between two heights, cut where the trunk is cut: thick mesenchyme above, thin mesentery below. */
export function gutColumn(add: Add, pts: Record<string, V3>, top: number, bottom: number) {
  const eso = to(ESO), key = [top, bottom];
  const lowTop = Math.min(-0.1, top);
  const midAt = (y: number, r: number) => {
    const k = ss(-0.12, -0.44, y);
    return ring2([0, lerp(eso[1], 0.2, k)], lerp(0.05, 0.13, k) * r, undefined, 32);
  };
  add('mesentery', 'mesenterio-dortsala', cachedMesh('co-mest', key, () => solid(steps(bottom, lowTop - (top < -0.1 ? 0.004 : 0), 18).map((y) => ({ y, pts: column(y) })), { bottom: true })), TC.mesentery, 'membrane', { outline: top > -0.1 });
  add('midgut', 'erdiko-hestea', cachedMesh('co-mg', key, () => solid(steps(bottom - 0.03, Math.min(-0.12, top + 0.004), 16).map((y) => ({ y, pts: midAt(y, 1) })), { bottom: true, holes: top < -0.12 ? [midAt(top, 0.62)] : [] })), TC.gut, 'epithelium');
  if (top < -0.12) add('midgut-in', 'erdiko-hestea', cachedMesh('co-mgi', key, () => flatAt([midAt(top, 0.62)], top + 0.002)), '#6e5312', 'epithelium', { outline: false });
  if (top > -0.09) {
    add('mes', 'hestegorri-inguruko-mesenkima', cachedMesh('co-mes', [top], () => solid(steps(-0.1, top + 0.004, 8).map((y) => ({ y, pts: column(y) })), { holes: [ring2(eso, 0.05)] })), TC.mes, 'mesenchyme');
    const fg = pipe(() => eso, 0.052, 0.024, -0.1, top + 0.03);
    add('foregut', 'aurreko-hestea', cachedMesh('co-fg', [top], () => fg.wall), TC.gut, 'epithelium');
    add('foregut-in', 'aurreko-hestea', cachedMesh('co-fgi', [top], () => fg.hole), '#5a3c10', 'epithelium', { outline: false });
    pts['aurreko-hestea'] = [0.03, top + 0.031, eso[1] + 0.024];
  }
  pts['mesenterio-dortsala'] = [0.033, Math.min(-0.7, top - 0.1), -0.12];
  pts['erdiko-hestea'] = [0.05, Math.min(-0.72, top - 0.1), 0.32];
}

const KEEP = new Set(['tr-wall', 'tr-rim', 'tr-rim-skin', 'tr-neural', 'tr-spine', 'tr-aorta', 'tr-aorta-in']);
const HEARTS = new Set(['tr-heart', 'tr-atria', 'tr-truncus']);

export const STAYS = new Set(['co-amn', 'co-amn-coat', 'co-space', 'co-amn-space', 'co-chorion', 'co-chorion-wall', 'co-somite', 'co-somite-in', 'co-inter', 'co-noto', 'co-vis']);

function grownModel(s: CoelomPose, opts: TrunkOpts) {
  const base = trunkModel({ ...s, sept: 0, two: 0 }, opts);
  if (s.slice < 0.001 && s.come > 0.999 && s.tb > 1.1) return base;
  const items: Item3[] = [], pts: Record<string, V3> = { ...base.pts }, add = adder(items);
  for (const it of base.items) {
    if (KEEP.has(it.key)) items.push(it.key === 'tr-spine' ? { ...it, show: 1 - s.slice } : it);
    // The heart comes round under the head: down and back into the coelom's upper part.
    else if (HEARTS.has(it.key) && s.come > 0.01) {
      const k = 1 - s.come, a = k * 1.5, m = identity();
      m[5] = m[10] = Math.cos(a);
      m[6] = -Math.sin(a);
      m[9] = Math.sin(a);
      // Turned about the future chest wall's upper edge.
      const py = 1.25, pz = 0.35;
      m[13] = py - (m[5] * py + m[9] * pz) + 0.1 * k;
      m[14] = pz - (m[6] * py + m[10] * pz) + 0.14 * Math.sin(Math.PI * k);
      items.push({ ...it, matrix: m, show: (it.show ?? 1) * ss(0, 0.12, s.come) });
    }
  }
  const W = [s.tb, s.tf, s.bb, s.bf];
  add('lining', 'enbrioi-barruko-zeloma', cachedMesh('co-lin', W, () => lining(s)), TC.coelom, 'epithelium', { outline: false, calm: true });
  gutColumn(add, pts, s.tb, s.bb);
  // What lay round the slice, and on its cut face, stays behind where it was and goes.
  const stay = ss(0.55, 1, s.slice);
  if (stay > 0.01) {
    const at = sliceModel({ ...s, tb: CUT7, bb: CUT7 - DEEP7 });
    for (const it of at.items) if (STAYS.has(it.key)) items.push({ ...it, show: (it.show ?? 1) * stay });
  }
  // What was seen only on the slice's cut face stays behind with it.
  pts['enbrioi-barruko-zeloma'] = [pts['enbrioi-barruko-zeloma'][0], lerp(CUT7 - 0.08, 0.3, 1 - s.slice), pts['enbrioi-barruko-zeloma'][2]];
  return { items, pts };
}

// ———————————————————————————— for the arrows ————————————————————————————

/** From the coelom of the embryo's left side out over the disc's edge into the chorionic cavity. */
export function wayOut(pose: CoelomPose): V3[] {
  const g = geoOf({ ...pose, fold: q3(pose.fold), shut: q3(pose.shut), split: q3(pose.split), broad: q3(pose.broad) });
  const mid = (u: number): P2 => {
    const a = T(g.parIn[Math.round(lerp(0, NL, u))]), b = T(g.visOut[Math.round(lerp(g.root, NG, u))]);
    return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  };
  const l = steps(0.5, 1, 8).map(mid), e = l[l.length - 1], d = l[l.length - 3], n = Math.hypot(e[0] - d[0], e[1] - d[1]) || 1;
  for (let i = 1; i <= 6; i++) l.push([e[0] + ((e[0] - d[0]) / n) * 0.05 * i, e[1] + ((e[1] - d[1]) / n) * 0.05 * i]);
  return l.map(([x, z]): V3 => [x, pose.tb - 0.1, z]);
}

let edges: { f: number; p: P2 }[] | null = null;
/** The way the disc's left edge still has to go, from fold `from` on. */
export function edgePath(from: number): V3[] {
  edges ??= steps(0.1, 0.9, 25).map((f) => {
    const g = foldAt({ fold: f, shut: 0, split: 1, broad: 0 });
    return { f, p: T(g.skin[g.skin.length - 1]) };
  });
  return edges.filter((e) => e.f > from - 0.02).map(({ p }): V3 => [p[0], CUT7 + 0.05, p[1]]);
}
