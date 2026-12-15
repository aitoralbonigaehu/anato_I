import { mixHex } from '@/components/scenes/week10/model3d';
import { C, type Pt } from '@/components/kit';
import type { V3 } from '@/lib/three-d/math';
import { blob, curve3, merge, tube, type Mesh } from '@/lib/three-d/mesh';
import { cachedMesh } from '@/lib/three-d/mesh-cache';
import type { Item3 } from '@/lib/three-d/scene';
import { P, resample, spline } from './common';
import { pairedLining, bronchialRims } from './trunk-detail';
import { FUSE, wallAt, AORTA, BODY, ESO, HEART, MEDIA, WALL_L_R, along, foldPts, heartPts, inside, inset, mirror, outset, thoraxAt, wallCut } from './thorax-shape';
import { Builder7 as B, ccw, layer, outwards, pipe, plate, ring2, solid, type P2 } from './trunk-solids';

/**
 * The trunk of topic 7 in 3D: one block of the embryo's body, from the future thorax to the future abdomen, with the
 * body cavity inside (notes 2, 2.2). The outlines are those of the topic's own transverse section, so the 2D and the
 * 3D views are the same drawing.
 *
 * Opened at the front it is the notes' figure of the septum transversum: two rooms, one over the other, the shelf
 * between them and the two passages left open behind it. Cut straight across (`tb = tf = cut`) it is the notes'
 * figures of the thorax, with the walls going down to that same shelf.
 *
 * Frame: x = the embryo's left, y = cranial, z = ventral; the septum lies at y = 0; 300 drawing units = 1.
 */

export interface TrunkPose {
  /** Height of the body wall's cut edge, at the back and at the front; below the septum, the same downwards. */
  tb: number;
  tf: number;
  bb: number;
  bf: number;
  /** Where the organs of the thorax are cut across. */
  cut: number;
  /** 0..1: the septum grown back from the front wall. */
  sept: number;
  /** 0..1: the undivided coelom's violet gives way to the two cavities' own colours. */
  two: number;
  /** 0..1: the heart drawn. */
  heart: number;
  /** 0..1: the mesenchyme round the foregut turned to glass. */
  glass: number;
  /** 0..1: the two canals' blue passages. */
  canal: number;
  /** 0..1: the respiratory diverticulum growing down from the foregut and dividing. */
  bud: number;
  /** The thorax section's growth (thorax-shape.ts): lungs, membranes, their bases, the spaces closing. */
  g1: number;
  g2: number;
  m: number;
  p: number;
  d: number;
  virt: number;
  /** 0..1: the cavities are three, in their own colours. */
  fused: number;
  /** 0..1: the pleura's layers named, and the pericardium's. */
  pl: number;
  pc: number;
  /** 0..1: the mediastinum's three parts marked on the cut. */
  med: number;
}
export const TR0: TrunkPose = {
  tb: 1.12, tf: 0.1, bb: -1.15, bf: -0.1, cut: 1.12, sept: 1, two: 1, heart: 1, glass: 0, canal: 0, bud: 0,
  g1: 0, g2: 0, m: 0, p: 0, d: 0, virt: 0, fused: 0, pl: 0, pc: 0, med: 0,
};
export interface TrunkOpts {
  dim?: { ids: readonly string[]; k: number } | null;
}

export const X = (x: number) => (x - 500) / 300;
export const Z = (y: number) => (y - 320) / 300;
export const to = (q: Pt): P2 => [X(q[0]), Z(q[1])];
const px = (q: P2): Pt => [q[0] * 300 + 500, q[1] * 300 + 320];
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const cl = (v: number) => Math.max(0, Math.min(1, v));
export const ss = (a: number, b: number, x: number) => {
  const u = cl((x - a) / (b - a));
  return u * u * (3 - 2 * u);
};
export const half = (k: readonly P2[], e: number) => k.map(([x, z]) => [x * e, z] as P2);
export const steps = (a: number, b: number, n: number) => Array.from({ length: n + 1 }, (_, i) => lerp(a, b, i / n));

/** Colours of this model: the topic's own, a little fuller where a thin layer has to be seen. */
export const TC = {
  wall: '#b98790', skin: '#dba79c', ecto: '#8aa4e6', hperi: '#ff7d9c', coelom: '#a77cff', perito: '#6fd487', pleura: '#6fb6ff', septum: '#f2a65a', mes: '#5ec2b0',
  gut: '#f0c850', mesentery: '#e7a892', lung: '#f4a6b8', coat: '#ffd29a', fold: '#d58fb0', nerve: '#fde047', vein: '#3b6fd8', heart: '#c9384c', canal: '#a9e4ff',
} as const;

// ———————————————————————————— the body's outlines ————————————————————————————

const N = 132;
export const MID: P2 = [0, 0.16];
/** Where the ray at angle a from the cavity's middle leaves an outline. */
export function ray(poly: readonly P2[], a: number, o: P2 = MID): P2 {
  const dx = Math.cos(a), dz = Math.sin(a);
  let best = 0;
  for (let i = 0; i < poly.length; i++) {
    const p = poly[i], q = poly[(i + 1) % poly.length];
    const ex = q[0] - p[0], ez = q[1] - p[1], den = dx * ez - dz * ex;
    if (Math.abs(den) < 1e-9) continue;
    const rx = p[0] - o[0], rz = p[1] - o[1];
    const t = (rx * ez - rz * ex) / den, u = (rx * dz - rz * dx) / den;
    if (t > best && u >= -1e-6 && u <= 1 + 1e-6) best = t;
  }
  return [o[0] + dx * best, o[1] + dz * best];
}
export const towards = (q: P2, d: number): P2 => {
  const l = Math.hypot(q[0] - MID[0], q[1] - MID[1]);
  return [q[0] - ((q[0] - MID[0]) / l) * d, q[1] - ((q[1] - MID[1]) / l) * d];
};
export const WALL2: P2[] = [...WALL_L_R, ...[...WALL_L_R].reverse().slice(1, -1).map((q) => mirror(q))].map(to);
const WALL_PX = WALL2.map(px);
export const ANG = steps(Math.PI / 2, Math.PI * 2.5, N).slice(0, N);
const OUT = ANG.map((a) => ray(BODY.map(to), a));
const IN = ANG.map((a) => ray(WALL2, a));
const SKIN = OUT.map((q) => towards(q, 0.02));
/** How far round to the front (0 at the back wall, 1 in front): the window's edge sweeps down between the two. */
const front = (z: number) => ss(-0.22, 0.3, z);

/** Free edge of the septum when fully grown: it meets the mesenchyme in the middle and leaves the canals either side (the left one larger). */
const EDGE: Pt[] = [[236, 410], [300, 366], [370, 342], [440, 336], [500, 334], [560, 338], [622, 352], [694, 384], [764, 430]];
export const edgeZ = (x: number, g: number) => {
  const q = x * 300 + 500;
  let i = 0;
  while (i < EDGE.length - 2 && EDGE[i + 1][0] < q) i++;
  const a = EDGE[i], b = EDGE[i + 1];
  const z = Z(lerp(a[1], b[1], cl((q - a[0]) / (b[0] - a[0]))));
  return lerp(0.78 - 0.12 * x * x, z, g);
};
function septumOutline(g: number): P2[] {
  const w = half(WALL2, 1).filter((q) => q[1] > edgeZ(q[0], g));
  // Along the front wall from the embryo's left to its right, then back along the free edge.
  w.sort((a, b) => Math.atan2(a[1] - 0.1, a[0]) - Math.atan2(b[1] - 0.1, b[0]));
  const L = w[0], R = w[w.length - 1];
  const e = Array.from({ length: 40 }, (_, i) => {
    const x = lerp(R[0], L[0], (i + 1) / 41);
    return [x, edgeZ(x, g)] as P2;
  });
  return [...w, ...e];
}

/** The opening left beside the mesenchyme, between the back wall and the septum's free edge (drawing units). */
function canalOutline(e: 1 | -1): Pt[] {
  const wall = half(WALL2, 1).filter((q) => q[0] * e > 0.17 && q[1] < edgeZ(q[0], 1)).sort((a, b) => (Math.atan2(a[1] - 0.1, a[0] * e) - Math.atan2(b[1] - 0.1, b[0] * e)));
  const a = wall[wall.length - 1], b = wall[0];
  const free = Array.from({ length: 14 }, (_, i) => { const x = lerp(a[0], e * 0.17, i / 13); return [x, edgeZ(x, 1) - 0.005] as P2; });
  return resample([...wall, ...free, b].map(px), 61).slice(0, 60);
}

/** The gut's column: round the foregut a thick mesenchyme; below the septum a thin dorsal mesentery with the midgut at its edge. */
const CORE_N = 64;
const GUT_LOW = 0.2;
export const CORE: P2[] = resample([...MEDIA, MEDIA[0]], CORE_N + 1).slice(0, CORE_N).map(to);
/** The same ring of points round the mesentery (a thin sheet from the back wall) and the gut at its free edge. */
const SHEET: P2[] = CORE.map(([x, z], i) => {
  const u = cl((z - Z(228)) / (Z(336) - Z(228)));
  const zz = lerp(Z(206), GUT_LOW + 0.1, u);
  const side = Math.abs(x) < 0.02 ? 0 : Math.sign(x);
  void i;
  return [side * 0.032, zz];
});
/** The mesenchyme's free face on the embryo's right, and the layer's outer side on it. */
const CORE_OUT = outset(CORE.map(px), 6).map(to);
const FACE_AT = (() => {
  const ring = CORE_OUT.map((o, i) => [CORE[i], o] as const);
  const on = ([q]: readonly [P2, P2]) => q[0] <= 0.001 && q[1] > Z(236) && (q[0] < -0.1 || q[1] > Z(290));
  // From the face's own first point, so the line never jumps across the ring's seam.
  const first = ring.findIndex((r, i) => on(r) && !on(ring[(i + ring.length - 1) % ring.length]));
  return [...ring.slice(first), ...ring.slice(0, first)].filter(on);
})();
/** Both halves meet at the midline in front. */
const toMid = (l: P2[]): P2[] => {
  const [a, b] = [l[0], l[l.length - 1]];
  return a[1] > b[1] ? [[0, a[1]], ...l] : [...l, [0, b[1]]];
};
const FACE = toMid(FACE_AT.map(([q]) => q)), FACE_OUT = toMid(FACE_AT.map(([, o]) => o));
export const column = (y: number): P2[] => {
  const k = ss(-0.08, -0.42, y);
  return CORE.map(([x, z], i) => [lerp(x, SHEET[i][0], k), lerp(z, SHEET[i][1], k)]);
};

export const q3 = (v: number) => Math.round(v * 400) / 400;

export function trunkModel(pose: TrunkPose, _opts: TrunkOpts = {}) {
  const s = Object.fromEntries(Object.entries(pose).map(([k, v]) => [k, q3(v)])) as unknown as TrunkPose;
  const items: Item3[] = [];
  const pts: Record<string, V3> = {};
  const add = (key: string, id: string | undefined, mesh: Mesh, color: string, tissue: Item3['tissue'], x: Partial<Item3> = {}) =>
    items.push({ key: `tr-${key}`, id, mesh, color, deep: mixHex(color, '#2a0a1c', 0.55), tissue, ...x });
  const { cut, tb, tf, bb, bf } = s;
  const W = [tb, tf, bb, bf];
  const hiAt = (z: number) => lerp(tb, tf, front(z));
  const loAt = (z: number) => lerp(bb, bf, front(z));
  const abdomen = bb < -0.3;

  // ———— the body wall ————
  add('wall', 'gorputz-pareta', cachedMesh('tr-wall', W, () => {
    const b = new B(), rows = 10;
    const face = (line: P2[]) => steps(0, 1, rows).map((v) => line.map((q, i) => b.v(q[0], lerp(loAt(IN[i][1]), hiAt(IN[i][1]), v), q[1])));
    const O = face(OUT), I = face(IN);
    for (let j = 0; j < rows; j++) for (let i = 0; i < N; i++) {
      const k = (i + 1) % N;
      b.quad(O[j][i], O[j][k], O[j + 1][i], O[j + 1][k], false);
      b.quad(I[j][i], I[j][k], I[j + 1][i], I[j + 1][k], true);
    }
    return b.mesh();
  }), TC.skin, 'skin', { ground: true, quiet: true });
  const rim = (A: P2[], D: P2[], name: string, color: string) => add(name, 'gorputz-pareta', cachedMesh(`tr-${name}`, W, () => {
    const b = new B();
    for (const up of [true, false]) {
      const h = (i: number) => (up ? hiAt(IN[i][1]) : loAt(IN[i][1]));
      const p = A.map((q, i) => b.v(q[0], h(i), q[1])), r = D.map((q, i) => b.v(q[0], h(i), q[1]));
      for (let i = 0; i < N; i++) b.quad(p[i], p[(i + 1) % N], r[i], r[(i + 1) % N], !up);
    }
    return b.mesh();
  }), color, 'mesenchyme', { ground: true, quiet: true, outline: false });
  rim(SKIN, IN, 'rim', TC.wall);
  rim(OUT, SKIN, 'rim-skin', TC.ecto);

  // Behind the cavity: neural tube, vertebral column and aorta, seen where the body is cut.
  const yT = tb, yB = bb;
  const pillar = (name: string, c: P2, rx: number, rz: number, hole?: P2[]) =>
    cachedMesh(`tr-${name}`, [yT, yB], () => solid([{ y: yB - 0.005, pts: ring2(c, rx, rz) }, { y: yT + 0.005, pts: ring2(c, rx, rz) }], { bottom: true, holes: hole ? [hole] : [] }));
  add('neural', 'hodi-neurala', pillar('neural', [0, Z(100)], 0.085, 0.11, ring2([0, Z(100)], 0.012, 0.045, 16)), C.neural, 'neural');
  add('spine', 'ornoak', pillar('spine', [0, Z(160)], 0.12, 0.066), '#e8e1cf', 'cartilage', { quiet: true });
  const ao = to(AORTA);
  const aorta = cachedPipe('aorta', () => ao, 0.046, 0.028, yB - 0.006, yT + 0.014);
  add('aorta', 'aorta', aorta.wall, P.aorta, 'vessel', { groups: ['atzeko-mediastinoa'] });
  add('aorta-in', 'aorta', aorta.hole, '#5a0d18', 'vessel', { outline: false });
  pts['hodi-neurala'] = [0.05, yT + 0.006, Z(100)];
  pts.aorta = [0.037, yT + 0.014, ao[1]];

  // ———— the septum ————
  if (s.sept > 0.01) {
    const g = s.sept;
    add('septum', 'septum-transversum', cachedMesh('tr-sept', [g], () => {
      const o = septumOutline(g);
      const inn = o.map((q) => [q[0], q[1] + 0.03 * ss(0.06, 0, q[1] - edgeZ(q[0], g))] as P2);
      return solid([{ y: -0.062, pts: inn }, { y: -0.03, pts: o }, { y: 0.03, pts: o }, { y: 0.062, pts: inn }], { bottom: true });
    }), TC.septum, 'mesenchyme');
    pts['septum-transversum'] = [0.42, 0.063, lerp(0.7, 0.42, g)];
  }

  // ———— the lining of the cavity ————
  const G = thoraxAt(s);
  // The three cavities take their own colours only once the membranes have met.
  const fused = s.fused * ss(0.8, 1, s.p);
  const thoracic = tf > 0.3;
  const room = mixHex(TC.coelom, TC.hperi, s.two);
  const cP = mixHex(room, TC.pleura, fused), cC = mixHex(room, TC.hperi, fused);
  const before = s.two > 0.5 ? 'hasierako-perikardio-barrunbea' : 'enbrioi-barruko-zeloma';
  const idP = fused > 0.5 ? (s.pl > 0.5 ? 'paretako-pleura' : 'pleura-barrunbea') : before;
  const idC = fused > 0.5 ? (s.pc > 0.5 ? 'paretako-perikardioa' : 'perikardio-barrunbea') : before;
  const wallLayer = (u0: number, u1: number, name: string, color: string, id: string, low: boolean) =>
    add(name, id, cachedMesh(`tr-${name}`, [u0, u1, ...W], () => merge([1, -1].map((e) => {
      const a = half(wallCut(u0, u1).filter((_, i, l) => i % 3 === 0 || i === l.length - 1).map(to), e);
      const c = a.map((q) => towards(q, 0.024));
      return layer(a, c, (i) => (low ? loAt(a[i][1]) - 0.003 : 0), (i) => (low ? 0 : hiAt(a[i][1]) + 0.003), MID, 6);
    }))), color, 'epithelium', { outline: false, calm: true });
  wallLayer(G.ub, 1, 'lin-p', cP, idP, false);
  wallLayer(0, G.ub, 'lin-c', cC, idC, false);
  if (abdomen) wallLayer(0, 1, 'lin-low', mixHex(TC.coelom, TC.perito, s.two), s.two > 0.5 ? 'peritoneo-barrunbea' : 'enbrioi-barruko-zeloma', true);
  const back = towards(to(wallCut(0.72, 0.72)[0]), 0.024);
  pts['peritoneo-barrunbea'] = [-back[0], -0.62, back[1]];
  pts['hasierako-perikardio-barrunbea'] = [-back[0], 0.62, back[1]];
  pts['enbrioi-barruko-zeloma'] = [-back[0], 0.3, back[1]];

  // ———— the gut, in its mesenchyme above and on its mesentery below ————
  const gTop = thoracic ? cut : tb;
  const eso = to(ESO);
  add('mes', 'hestegorri-inguruko-mesenkima', cachedMesh('tr-mes', [gTop], () => solid(steps(-0.1, gTop + 0.004, 8).map((y) => ({ y, pts: column(y) })), { holes: [ring2(eso, 0.05)] })), TC.mes, 'mesenchyme', { opacity: lerp(1, 0.2, s.glass), groups: ['atzeko-mediastinoa'] });
  const gutId = thoracic ? 'hestegorria' : 'aurreko-hestea';
  const fg = cachedPipe('foregut', () => eso, 0.052, 0.024, -0.08, gTop + 0.03);
  add('foregut', gutId, fg.wall, TC.gut, 'epithelium', { groups: ['atzeko-mediastinoa'] });
  add('foregut-in', gutId, fg.hole, '#5a3c10', 'epithelium', { outline: false });
  pts['aurreko-hestea'] = pts.hestegorria = [0.03, gTop + 0.031, eso[1] + 0.024];
  pts['hestegorri-inguruko-mesenkima'] = [0.1, thoracic ? gTop + 0.005 : 0.5, thoracic ? Z(312) : Z(331)];
  if (abdomen) {
    add('mesentery', 'mesenterio-dortsala', cachedMesh('tr-mest', [bb], () => solid(steps(bb, -0.1, 18).map((y) => ({ y, pts: column(y) })), { bottom: true, top: false })), TC.mesentery, 'membrane');
    add('midgut', 'erdiko-hestea', cachedMesh('tr-mg', [bb], () => solid(steps(bb - 0.03, -0.12, 16).map((y) => {
      const k = ss(-0.12, -0.44, y);
      return { y, pts: ring2([0, lerp(eso[1], GUT_LOW, k)], lerp(0.05, 0.13, k), undefined, 32) };
    }), { bottom: true })), TC.gut, 'epithelium');
    pts['mesenterio-dortsala'] = [0.033, -0.7, -0.12];
    pts['erdiko-hestea'] = [0.05, -0.72, GUT_LOW + 0.12];
  }

  // ———— the canals ————
  if (s.canal > 0.01) {
    add('canal', 'erreten-perikardioperitonealak', cachedMesh('tr-canal', [], () => merge(([1, -1] as const).map((e) => {
      // What passes through the opening, rounded at both ends: smaller than the opening, so its edges stay in sight.
      const o = canalOutline(e).map(to), c = o.reduce((a, q) => [a[0] + q[0] / o.length, a[1] + q[1] / o.length] as P2, [0, 0] as P2);
      const round = (k: number) => o.map((_, i) => {
        let x = 0, z = 0;
        for (let j = -6; j <= 6; j++) { const q = o[(i + j + o.length) % o.length]; x += q[0] / 13; z += q[1] / 13; }
        return [c[0] + (x - c[0]) * k, c[1] + (z - c[1]) * k] as P2;
      });
      return solid(steps(-1, 1, 26).map((v) => ({ y: 0.44 * v, pts: round(0.82 * Math.max(0.04, 1 - Math.abs(v) ** 5) ** 0.5) })), { bottom: true });
    }))), TC.canal, 'membrane', { show: s.canal });
    pts['erreten-perikardioperitonealak'] = [0.44, 0.3, -0.06];
  }

  // ———— the heart ————
  const HX = to(HEART);
  const hs = q3(lerp(1.14, 1.04, s.g2) * lerp(1, 1.06, s.virt));
  if (s.heart > 0.02) {
    const y1 = Math.min(cut, 0.74), open = cut < 0.8;
    const prof = (y: number) => Math.max(0.08, Math.sqrt(Math.max(0, 1 - ((y - 0.44) / 0.305) ** 2)) ** 0.85);
    const lean = (y: number): P2 => [HX[0] + 0.3 * (0.46 - y), HX[1] + 0.26 * (0.46 - y)];
    const base = heartPts(hs).map((q) => { const w = to(q); return [w[0] - HX[0], w[1] - HX[1]] as P2; });
    // The cavity closing to a virtual space: the heart comes up to the pericardium and stays a heart (round, not its mould).
    if (s.virt > 0) {
      const sac = inset(resample(G.peri, 120), 13).map(to), o = lean(0.46);
      for (const q of base) {
        const a = Math.atan2(q[1], q[0]), w = ray(sac, a, o);
        const r1 = Math.hypot(w[0] - o[0], w[1] - o[1]) / 1.08, r2 = 1 / Math.hypot(Math.cos(a) / 0.28, Math.sin(a) / 0.262);
        const r = (r1 ** -7 + r2 ** -7) ** (-1 / 7);
        q[0] = lerp(q[0], r * Math.cos(a), s.virt);
        q[1] = lerp(q[1], r * Math.sin(a), s.virt);
      }
    }
    const hk = [hs, s.virt, s.d];
    const outlineAt = (y: number, k = 1): P2[] => { const r = prof(y) * k, l = lean(y); return base.map(([x, z]) => [l[0] + x * r, l[1] + z * r]); };
    const l = lean(y1);
    const lv = ring2([l[0] + 0.062 * hs, l[1] + 0.02], 0.078 * hs, 0.094 * hs);
    const rvq: Pt[] = [[-8, -30], [-30, -34], [-50, -14], [-52, 8], [-40, 34], [-18, 40], [-10, 26], [-16, 8], [-16, -12]];
    const rv = spline(rvq, 5, true).map(([x, y]) => [l[0] + (x / 300) * hs, l[1] + (y / 300) * hs + 0.01] as P2);
    // In the mediastinum's step the heart is part of it: lit with it, and its middle part is named on it.
    const show = { show: s.heart, groups: s.med > 0.01 ? ['bitarteko-mediastinoa', 'mediastinoa'] : ['bitarteko-mediastinoa'] };
    add('heart', 'bihotza', cachedMesh('tr-heart', [y1, ...hk], () => solid(steps(0.137, y1, 14).map((y, i) => ({ y: i === 14 ? y + 0.004 : y, pts: outlineAt(y) })), { holes: open ? [lv, rv] : [], bottom: true })), TC.heart, 'muscle', show);
    if (open) add('chambers', 'bihotza', cachedMesh('tr-chamb', [y1, hs], () => {
      const b = new B();
      for (const o of [ccw(lv), ccw(rv)]) {
        const c = o.reduce((a, q) => [a[0] + q[0] / o.length, a[1] + q[1] / o.length] as P2, [0, 0] as P2);
        const small = (k: number) => o.map((q) => [c[0] + (q[0] - c[0]) * k, c[1] + (q[1] - c[1]) * k] as P2);
        const rows = ([[0.004, 1], [-0.05, 0.95], [-0.088, 0.74]] as const).map(([dy, k]) => small(k).map((q) => b.v(q[0], y1 + dy, q[1])));
        for (let j = 0; j < 2; j++) for (let i = 0; i < o.length; i++) b.quad(rows[j + 1][i], rows[j + 1][(i + 1) % o.length], rows[j][i], rows[j][(i + 1) % o.length], true);
        plate(b, [small(0.74)], y1 - 0.088);
      }
      return b.mesh();
    }), '#6d1120', 'muscle', { ...show, outline: false });
    const above = ss(0.82, 1.05, cut);
    if (above > 0.02) {
      const atria = cachedMesh('tr-atria', [], () => merge([1, -1].map((k) => blob({ center: [k * 0.15 - 0.035, 0.66, 0.3], radii: [0.15, 0.125, 0.13], rings: 14, sides: 20 }))));
      const trunk = cachedMesh('tr-trunc', [], () => tube(curve3([[-0.04, 0.6, 0.4], [-0.05, 0.8, 0.42], [-0.01, 0.97, 0.3], [0, 1.09, 0.12]], 20), { radius: (u) => 0.085 - 0.025 * u, ref: [1, 0, 0], sides: 20, capEnd: true }));
      add('atria', 'bihotza', atria, mixHex(TC.heart, '#ffffff', 0.12), 'muscle', { show: s.heart * above });
      add('truncus', 'bihotza', trunk, mixHex(TC.heart, '#ffd0c8', 0.25), 'vessel', { show: s.heart * above });
    }
    pts.bihotza = open ? [l[0], y1 + 0.005, l[1] + 0.155 * hs] : [lean(0.46)[0] + 0.06, 0.46, lean(0.46)[1] + 0.2];
    if (s.pc > 0.01) {
      const a = outlineAt(y1), c = outlineAt(y1, 1.11);
      add('visc-peri', 'errai-perikardioa', cachedMesh('tr-vp', [y1, ...hk], () => merge([solid([0.2, 0.3, 0.4, y1].map((y) => ({ y, pts: outlineAt(y, 1.11) })), { top: false }), outwards(layer(a, c, () => y1 - 0.02, () => y1 + 0.012, [5, 0], 1, true), c)])), '#ffd3dd', 'membrane', { show: s.pc, outline: false, groups: ['bitarteko-mediastinoa'] });
      pts['errai-perikardioa'] = [(a[3][0] + c[3][0]) / 2, y1 + 0.012, (a[3][1] + c[3][1]) / 2];
    }
  }

  // ———— the respiratory diverticulum, before the cut comes down ————
  const high = ss(0.7, 1.0, cut);
  if (s.bud > 0.01 && high > 0.02) {
    const k = s.bud, ez = eso[1], show = { show: high };
    const down = ss(0, 0.6, k), div = ss(0.55, 1, k), yE = lerp(0.88, 0.56, down);
    const stem = curve3([[0, 0.92, ez], [0, 0.9, ez + 0.07], [0, lerp(0.885, 0.8, down), ez + 0.125], [0, yE, ez + 0.135]], 22);
    add('trachea', down > 0.5 ? 'hodi-laringotrakeala' : 'arnas-hastapena', cachedMesh('tr-trach', [k], () => tube(stem, { radius: (u) => 0.036 + 0.012 * (1 - down) * u, ref: [1, 0, 0], sides: 18, capEnd: true })), TC.gut, 'epithelium', { ...show, groups: ['arnas-hastapena'] });
    const R = 0.05 + 0.02 * div;
    if (k > 0.5) add('buds', 'birika-hastapenak', cachedMesh('tr-buds', [k], () => merge([1, -1].flatMap((e) => [
      tube(curve3([[0, yE, ez + 0.135], [e * 0.06 * div, yE - 0.03 * div, ez + 0.135], [e * 0.14 * div, yE - 0.08 * div, ez + 0.12]], 10), { radius: () => 0.033, ref: [0, 0, 1], sides: 16 }),
      blob({ center: [e * 0.155 * div, yE - 0.09 * div, ez + 0.12], radii: [R, R, R * 0.92], rings: 14, sides: 18 }),
    ]))), mixHex(TC.gut, TC.lung, 0.45), 'epithelium', { show: high * ss(0.5, 0.62, k), groups: ['arnas-hastapena'] });
    pts['arnas-hastapena'] = [0.02, 0.875, ez + 0.14];
    pts['hodi-laringotrakeala'] = [0.015, 0.72, ez + 0.165];
    pts['birika-hastapenak'] = [0.155 * div + 0.02, yE - 0.09 * div, ez + 0.12 + R * 0.86];
  }

  // ———— lungs and membranes: the section's outlines, going down from the cut ————
  const low = 1 - ss(0.5, 0.85, cut);
  if (low > 0.02) {
    const y1 = cut;
    const inMedia = (q: P2) => inside(MEDIA, px([-Math.abs(q[0]), q[1]]));
    // Closing to a virtual space: every part of the lung's outline comes up to the wall beside it.
    const snug = s.virt > 0 ? resample(inset(resample(G.pleura, 160), 11), 240) : [];
    // The root stays in the mesenchyme, and neighbours move together so the outline stays smooth.
    const near = outset(MEDIA, 14);
    const move = G.lung.map((q): Pt => {
      if (!snug.length || inside(near, q)) return [0, 0];
      const w = snug.reduce((m, r) => (Math.hypot(r[0] - q[0], r[1] - q[1]) < Math.hypot(m[0] - q[0], m[1] - q[1]) ? r : m));
      return [w[0] - q[0], w[1] - q[1]];
    });
    const nL = G.lung.length, wide = Math.max(2, Math.round(nL / 40));
    const lungPx = G.lung.map((q, i): Pt => {
      let x = 0, y = 0;
      for (let j = -wide; j <= wide; j++) { const m = move[(i + j + nL) % nL]; x += m[0]; y += m[1]; }
      return [q[0] + (x / (2 * wide + 1)) * s.virt, q[1] + (y / (2 * wide + 1)) * s.virt];
    });
    const lung = lungPx.map(to);
    const grown = cl(0.5 * s.g1 + 0.5 * s.g2);
    const y0 = q3(lerp(y1 - 0.12, 0.1, ss(0, 1, grown)));
    const K = [s.g1, s.g2, s.virt, cut];
    const coatPx = outset(lungPx, 6), coat = coatPx.map(to);
    const lungId = s.d > 0.5 ? 'birikak' : 'birika-hastapenak';
    add('lung', lungId, cachedMesh('tr-lung', K, () => merge([1, -1].map((e) => solid([{ y: y1 - 0.05, pts: half(lung, e) }, { y: y1 + 0.006, pts: half(lung, e) }])))), TC.lung, 'mesenchyme', { show: low, outline: false });
    // The layer the lung pushes ahead of it: its whole outer face, sunk where the bud is still inside the mesenchyme.
    add('coat', s.pl > 0.5 ? 'errai-pleura' : 'errai-orria', cachedMesh('tr-coat', K, () => merge([1, -1].flatMap((e) => {
      const c = half(coat, e), a = half(lung, e);
      const r = (d: number) => (grown > 0.4 ? half(inset(coatPx, d).map(to), e) : c);
      const body = solid([{ y: y0, pts: r(22) }, { y: y0 + 0.03, pts: r(8) }, { y: y0 + 0.08, pts: c }, { y: y1 - 0.04, pts: c }], { top: false, bottom: true });
      return [body, outwards(layer(a, c, () => y1 - 0.045, (i) => (inMedia(c[i]) ? y1 - 0.04 : y1 + 0.011), MID, 1, true), c)];
    }))), mixHex(TC.coat, '#b5daff', s.pl), 'membrane', { show: low, outline: false });
    add('coat-cells',s.pl>.5?'errai-pleura':'errai-orria',cachedMesh('tr-coat-cell',K,()=>
      pairedLining(lung,coat,y1+.012,q=>!inMedia(q),.028)),
      mixHex('#ffe3ad','#b4deff',s.pl),'epithelium',{show:low,outline:false,calm:true});
    // Before the buds come out, the layer lines the mesenchyme's free face.
    add('media-lin', s.pl > 0.5 ? 'paretako-pleura' : 'errai-orria', cachedMesh('tr-ml', K, () => merge([1, -1].map((e) => {
      const a = half(FACE, e), c2 = half(FACE_OUT, e);
      return outwards(layer(a, c2, () => 0.05, (i) => (inside(coatPx, px([-Math.abs(c2[i][0]), c2[i][1]])) ? y1 - 0.06 : y1 + 0.007), MID, 1), c2, CORE_OUT);
    }))), mixHex(TC.coat, TC.pleura, s.pl), 'membrane', { show: low, outline: false });
    const far = coat.reduce((m, q, i) => (q[0] < coat[m][0] ? i : m), 0);
    pts['errai-orria'] = pts['errai-pleura'] = [-(coat[far][0] + lung[far][0]) / 2, y1 + 0.011, (coat[far][1] + lung[far][1]) / 2];
    // The bronchi, cut across.
    const mean = lung.reduce((a, q) => [a[0] + q[0] / lung.length, a[1] + q[1] / lung.length] as P2, [0, 0] as P2);
    const B1: Pt[] = [[404, 268], [352, 274], [378, 296], [432, 274]], C1: Pt[] = [[330, 268], [312, 362], [350, 458], [408, 262]];
    const bron = B1.map((q, i) => {
      const a = to(q), c = to(C1[i]);
      return [lerp(lerp(mean[0], a[0], s.g1), c[0], s.g2), lerp(lerp(mean[1], a[1], s.g1), c[1], s.g2), i ? ss(0.4, 1, s.g1) : 1] as const;
    });
    const rB = lerp(0.016, 0.03, s.g1);
    for (const [name, r, c, dy] of [['bron', 1, TC.gut, 0.009], ['bron-in', 0.52, '#5a2030', 0.012]] as const)
      add(name, lungId, cachedMesh(`tr-${name}`, K, () => {
        const b = new B();
        for (const e of [1, -1]) for (const q of bron) if (q[2] > 0.02) plate(b, [ring2([q[0] * e, q[1]], rB * r * q[2])], y1 + dy);
        return b.mesh();
      }), c, 'epithelium', { show: low, outline: false });
    add('bron-cells',lungId,cachedMesh('tr-bron-cells',K,()=>bronchialRims(bron,y1+.011,rB)),TC.gut,'epithelium',{show:low,outline:false});
    pts['birika-hastapenak'] = [lerp(-mean[0], -X(384), s.g1), y1 + 0.007, lerp(mean[1], Z(250), s.g1)];
    pts.birikak = [-X(322), y1 + 0.007, Z(315)];

    // The fold: wall tissue between two layers of lining, up from the shelf.
    if (s.m > 0.01) {
      const K2 = [s.m, s.p, s.d, cut], h0 = 0.05;
      const f = foldPts(G.mem, 0, 3).map(to), f2 = foldPts(G.mem, 6, 3).map(to);
      add('fold', 'mintz-pleuroperikardikoak', cachedMesh('tr-fold', K2, () => merge([1, -1].map((e) => solid([{ y: h0, pts: half(f, e) }, { y: y1 + 0.005, pts: half(f, e) }])))), TC.fold, 'mesenchyme', { show: low * s.m, outline: false });
      const hide = (q: P2) => !inside(WALL_PX, px(q)) || inMedia(q);
      // Where the two folds have met, each lining stops at the midline.
      const own = (l: P2[]) => l.map(([x, z]) => [Math.min(0, x), z] as P2);
      const n2 = Math.round(f.length / 2);
      const face = (a: number, b: number, name: string, color: string, id: string) => add(name, id, cachedMesh(`tr-${name}`, K2, () => merge([1, -1].map((e) => {
        const raw = own(f2.slice(a, b)), D = half(raw, e);
        return outwards(layer(half(own(f.slice(a, b)), e), D, () => h0, (i) => (hide(raw[i]) ? h0 + 0.01 : y1 + 0.008), MID, 1), D, half(f2, e));
      }))), color, 'epithelium', { show: low * s.m, outline: false, calm: true });
      face(0, n2 + 1, 'fold-c', cC, idC);
      face(n2, f.length, 'fold-p', cP, idP);
      const lining=(i:number,j:number,key:string,colour:string,id:string)=>{
        const mesh=cachedMesh('tr-cell-'+key,K2,()=>pairedLining(f.slice(i,j),f2.slice(i,j),y1+.009,
          q=>q[0]<-.001&&!hide(q),.026));
        if(mesh.pos.length) add(key,id,mesh,colour,'epithelium',{show:low*s.m,outline:false,calm:true,groups:['mintz-pleuroperikardikoak']});
      };
      lining(0,n2+1,'fold-lining-c',mixHex('#ffb7bb',cC,fused),idC);
      lining(n2,f.length,'fold-lining-p',mixHex('#ffb7bb',cP,fused),idP);
      // The tips meet at FUSE. Only the bases then travel along the
      // thoracic wall. Mirror the actual pose, including any manual orbit.
      const mark=(side:number,q:Pt):V3=>[side*X(q[0]),y1+.035,Z(q[1])];
      pts['fold-contact']=mark(1,FUSE);
      pts['fold-lens']=mark(1,along(G.mem,.39));
      for(const side of [-1,1]){
        pts['fold-tip-'+side]=mark(side,G.tip);
        pts['fold-base-'+side]=mark(side,G.base);
        for(let i=0;i<=16;i++)pts['fold-path-'+side+'-'+i]=mark(side,wallAt(lerp(.46,.105,i/16)));
      }
      const nv = to(along(G.mem, 0.12)), vn = to(along(G.mem, 0.36));
      const cords = [['phrenic', 'nerbio-frenikoa', nv, 0.02, TC.nerve, 'nerve'], ['ccv', 'bena-kardinal-komuna', vn, 0.024, TC.vein, 'vessel']] as const;
      for (const [name, id, q, r, c, t] of cords) {
        add(name, id, cachedMesh(`tr-${name}`, [q[0], q[1], cut], () => merge([1, -1].map((e) => solid([{ y: h0, pts: ring2([q[0] * e, q[1]], r, r, 16) }, { y: y1 + 0.03, pts: ring2([q[0] * e, q[1]], r, r, 16) }])))), c, t, { show: low * s.m });
        pts[id] = [name === 'phrenic' ? -q[0] : q[0], y1 + 0.031, q[1]];
      }
      const mm = to(along(G.mem, 0.68));
      pts['mintz-pleuroperikardikoak'] = [-mm[0], y1 + 0.006, mm[1]];
    }

    // The spaces themselves: a tinted level a little below the cut, so each cavity can be told, pointed at and lit.
    const yF = y1 - 0.1;
    const space = (name: string, id: string, loops: () => P2[][], color: string, k: number, key: number[], y = yF) => {
      if (k > 0.01) add(name, id, cachedMesh(`tr-${name}`, [...key, cut], () => {
        const b = new B();
        for (const l of loops()) plate(b, [ccw(l)], y);
        return b.mesh();
      }), color, 'membrane', { show: low * k, opacity: 0.5, outline: false });
    };
    space('sp-h', 'hasierako-perikardio-barrunbea', () => [WALL2], TC.hperi, 1 - fused, [], 0.07);
    space('sp-p', 'pleura-barrunbea', () => [1, -1].map((e) => half(G.pleura.map(to), e)), TC.pleura, fused, [s.d, s.p, s.m]);
    space('sp-c', 'perikardio-barrunbea', () => [G.peri.map(to)], TC.hperi, fused, [s.d, s.p, s.m]);
    pts['hasierako-perikardio-barrunbea'] = [0.42, 0.071, 0.4];
    const wq = to(wallCut(0.6, 0.6)[0]);
    const lq = lung.reduce((a, q) => (Math.hypot(q[0] - wq[0], q[1] - wq[1]) < Math.hypot(a[0] - wq[0], a[1] - wq[1]) ? q : a));
    pts['pleura-barrunbea'] = [(wq[0] + lq[0]) / 2, yF, (wq[1] + lq[1]) / 2];
    pts['perikardio-barrunbea'] = [0.14, yF, 0.17];
    const w9 = towards(to(wallCut(0.42, 0.42)[0]), 0.012), w0 = towards(to(wallCut(0.05, 0.05)[0]), 0.012);
    pts['paretako-pleura'] = [w9[0], hiAt(w9[1]) + 0.004, w9[1]];
    pts['paretako-perikardioa'] = [-w0[0], hiAt(w0[1]) + 0.004, w0[1]];

    // ———— the mediastinum: what lies between the two pleural cavities ————
    if (s.med > 0.01) {
      const yM = y1 + 0.016, show = low * s.med;
      const zone = (name: string, loop: P2[], c: string) => add(name, 'mediastinoa', cachedMesh(`tr-${name}`, [cut, s.d, s.virt], () => {
        const b = new B();
        plate(b, [ccw(loop)], yM);
        return b.mesh();
      }), c, 'membrane', { show, opacity: name === 'bitarteko-mediastinoa' ? 0.34 : 0.5, outline: false, groups: [name] });
      zone('atzeko-mediastinoa', spline([[476, 186], [524, 186], [544, 224], [550, 280], [536, 322], [500, 336], [464, 322], [450, 280], [456, 224]], 8, true).map(to), '#36b37e');
      zone('bitarteko-mediastinoa', inset(resample(G.peri, 120), 4).map(to), '#a6e85c');
      zone('aurreko-mediastinoa', ([[440, 560], [500, 567], [560, 560], [558, 575], [500, 583], [442, 575]] as Pt[]).map(to), '#ffe066');
      const cords: [string, string, Pt, string, Item3['tissue']][] = [['vagus', 'nerbio-bagoa', [474, 272], TC.nerve, 'nerve'], ['vagus2', 'nerbio-bagoa', [526, 272], TC.nerve, 'nerve'], ['lymph', 'toraxeko-linfa-enborrak', [480, 238], '#f4f7e6', 'vessel']];
      for (const [name, id, q, c, t] of cords) {
        const w = to(q);
        add(name, id, cachedMesh(`tr-${name}`, [cut], () => solid([{ y: y1 - 0.05, pts: ring2(w, 0.018, 0.018, 16) }, { y: y1 + 0.04, pts: ring2(w, 0.018, 0.018, 16) }])), c, t, { show, groups: ['atzeko-mediastinoa'] });
        pts[id] = [w[0], y1 + 0.041, w[1]];
      }
      pts['med-a'] = [0.06, yM, Z(573)];
      pts['med-m'] = [HX[0] + 0.13, yM, HX[1] - 0.15];
      pts['med-p'] = [0.0, yM, Z(316)];
      pts.mediastinoa = pts['med-p'];
    }
  }
  return { items, pts };
}

/** An upright tube cut across, kept by its numbers: its wall and its hollow. */
function cachedPipe(name: string, c: (y: number) => P2, r: number, lumen: number, y0: number, y1: number) {
  let made: { wall: Mesh; hole: Mesh } | null = null;
  const get = () => (made ??= pipe(c, r, lumen, y0, y1));
  return { wall: cachedMesh(`tr-${name}`, [y0, y1], () => get().wall), hole: cachedMesh(`tr-${name}-in`, [y0, y1], () => get().hole) };
}
