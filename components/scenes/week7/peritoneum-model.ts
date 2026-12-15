import { mixHex } from '@/components/scenes/week10/model3d';
import type { V3 } from '@/lib/three-d/math';
import { curve3, tube, type Mesh } from '@/lib/three-d/mesh';
import { cachedMesh } from '@/lib/three-d/mesh-cache';
import type { Item3 } from '@/lib/three-d/scene';
import { P } from './common';
import { CC, CO0, CUT7, DEEP7, STAYS, band, coelomModel, flatAt, floor, join, raised, type CoelomPose } from './coelom-model';
import { evenly } from './coelom-shape';
import { AORTA, wallCut } from './thorax-shape';
import { TC, cl, half, lerp, q3, ss, to, trunkModel, type TrunkOpts } from './trunk-model';
import { ring2, solid, type P2 } from './trunk-solids';

/**
 * The peritoneal cavity (notes 2.1), in the lower room of topic 7's trunk, cut across and looked into from above like
 * the thorax two stages later. It opens on the notes' figure A → C: the slice of stage 1 folding shut, with the gut still
 * held by a broad mass of mesenchyme; that link thins into the two-layered dorsal mesentery. Then the organs: those that
 * come from the gut hang in the cavity, wrapped in visceral peritoneum; kidneys and great vessels lie behind the parietal
 * peritoneum and never hung; and the colons swing back on their mesentery until it lies on the back wall and fuses.
 *
 * One line of lining all the way: wall → back wall → mesentery → round the gut → back. Frame: the trunk's.
 */
export interface PeritoPose extends CoelomPose {
  /** 0..1: the abdomen's own section: tissue behind the cavity with the kidneys in it, the gut on a longer mesentery. */
  abd: number;
  /** 0..1: the layers have their final names and colours (parietal and visceral peritoneum). */
  named: number;
  /** 0..1: the lining followed with a bright line from one wall round the gut to the other; and how much it shows. */
  trace: number;
  glow: number;
  /** 0..1: the colons drawn out to the sides, each on its mesentery. */
  colon: number;
  /** 0..1: they swing to the back wall (to 0.66), the two layers between them and it disappear, and they sink in. */
  fuse: number;
  /** 0..1: the tissue round the kidneys and vessels taken down, so they stand free behind the peritoneum. */
  bare: number;
  /** 0..1: the cavity filled to the cut. */
  fill: number;
  /** 0..1: every organ in the colour of its kind. */
  kinds: number;
}
export const PE0: PeritoPose = { ...CO0, split: 1, two: 0, abd: 0, named: 0, trace: 0, glow: 0, colon: 0, fuse: 0, bare: 0, fill: 0, kinds: 0 };

export const PC = {
  parietal: '#4fdc7c', visceral: '#d9f7b4', space: '#2f8f52', colon: '#f0b04c', kidney: '#c4566c', pelvis: '#ecc65e', retro: '#c9a5a2',
  inside: '#ffd23f', outside: '#f0609e', behind: '#ff8f3a',
} as const;

// ———————————————————————————— outlines ————————————————————————————

const LAY = 0.026;
/** Where the colons' mesenteries leave the back wall: right beside the gut's. They reach out this far. */
const ROOTX = 0.09;
const REACH = 0.515;
const COL = 0.104;
/** The cavity's wall on the embryo's left, from the front's midline to the back's. */
const W = wallCut(0, 1).map(to).map(([x, z]): P2 => [-x, z]);
const KL = W.findIndex((q, i) => i > 60 && q[1] < 0.03);
const SIDE = evenly(W.slice(0, KL + 1), 60);
const BACK0 = evenly(W.slice(KL), 60);
/** The same stretch once the kidneys' tissue lies between the wall and the cavity. */
const BACK1 = (() => {
  const a = W[KL], k: P2[] = [a, [a[0] - 0.012, -0.018], [a[0] - 0.05, -0.048], [0.66, -0.05], [0.54, -0.035], [0.4, -0.03], [0.25, -0.05], [0.12, -0.075], [0, -0.08]];
  const out: P2[] = [];
  for (let i = 0; i < k.length - 1; i++) for (let j = 0; j < 10; j++) {
    const p = [k[Math.max(0, i - 1)], k[i], k[i + 1], k[Math.min(k.length - 1, i + 2)]], u = j / 10, u2 = u * u, u3 = u2 * u;
    out.push([0, 1].map((c) => 0.5 * (2 * p[1][c] + (p[2][c] - p[0][c]) * u + (2 * p[0][c] - 5 * p[1][c] + 4 * p[2][c] - p[3][c]) * u2 + (3 * p[1][c] - p[0][c] - 3 * p[2][c] + p[3][c]) * u3)) as P2);
  }
  return evenly([...out, k[k.length - 1]], 60);
})();
const back = (abd: number) => BACK0.map((q, i): P2 => [lerp(q[0], BACK1[i][0], abd), lerp(q[1], BACK1[i][1], abd)]);
/** Height (z) of the back wall at x. */
const backZ = (b: readonly P2[], x: number) => {
  for (let i = b.length - 1; i > 0; i--) if (b[i - 1][0] >= x) return lerp(b[i][1], b[i - 1][1], cl((x - b[i][0]) / (b[i - 1][0] - b[i][0] || 1)));
  return b[0][1];
};
/** Where a colon lies against the back wall, with the layers between them there or gone. */
const colonZ = (b: readonly P2[], fuse: number) => {
  const gone = ss(0.66, 0.84, fuse), sunk = ss(0.82, 1, fuse);
  return backZ(b, ROOTX + REACH - 0.03) + COL * 0.98 + LAY * 2 * (1 - gone) - 0.075 * sunk;
};

/** The same hinge and reach drive both the solid and its trace on the cut. */
function suspendedColon(b: readonly P2[], g: number, fuse: number) {
  const root: P2 = [ROOTX, backZ(b, ROOTX) + 0.004];
  const sw = ss(0, 0.68, fuse);
  const dz = colonZ(b, fuse) - root[1];
  const ang = lerp(lerp(1.25, 0.9, g), Math.atan2(dz, REACH), sw);
  const dist = lerp(lerp(0.36, REACH, g), Math.hypot(REACH, dz), sw);
  const c: P2 = [root[0] + Math.cos(ang) * dist, root[1] + Math.sin(ang) * dist];
  return { root, sw, ang, dist, c };
}

export function colonFixation(fuse: number, cut: number, side: -1 | 1) {
  const atCut = ([x, z]: P2): V3 => [side * x, cut, z];
  const { root, c } = suspendedColon(BACK1, 1, 0);
  const outline = ring2(c, COL, COL, 28).map(atCut);
  const path = Array.from({ length: 25 }, (_, i) =>
    atCut(suspendedColon(BACK1, 1, q3(fuse) * i / 24).c));
  const contact = Array.from({ length: 17 }, (_, i) => {
    const x = ROOTX + REACH * i / 16;
    return atCut([x, backZ(BACK1, x) + LAY * (1 - ss(0.66, 0.84, fuse))]);
  });
  return { root: atCut(root), outline, path, contact };
}
/** A line moved sideways: d(i) > 0 to its right as it runs (x to the right, z down). */
const aside = (l: readonly P2[], d: (i: number) => number): P2[] => l.map((q, i) => {
  const a = l[Math.max(0, i - 1)], b = l[Math.min(l.length - 1, i + 1)], dx = b[0] - a[0], dz = b[1] - a[1], n = Math.hypot(dx, dz) || 1;
  return [q[0] - (dz / n) * d(i), q[1] + (dx / n) * d(i)];
});

/** An organ at the end of its mesentery, as one outline: up one side of the mesentery, round the organ, down the other. */
interface Hung {
  line: P2[];
  /** The mesentery's two sides, from the wall to the organ. */
  a: P2[];
  b: P2[];
  /** First and last points of `line` on the organ. */
  i0: number;
  i1: number;
}
function hung(spine: readonly P2[], c: P2, r: number, hw: number, wall?: (x: number) => number, top = hw, low = hw): Hung {
  const s = evenly(spine, 16), w = (i: number) => lerp(top, low, i / 16);
  // Its root never runs into the wall.
  const free = (q: P2): P2 => (wall ? [q[0], Math.max(q[1], wall(q[0]))] : q);
  const a = aside(s, w).map(free), b = aside(s, (i) => -w(i)).map(free);
  const p = a[16], q = b[16];
  const t0 = Math.atan2(p[1] - c[1], p[0] - c[0]);
  let t1 = Math.atan2(q[1] - c[1], q[0] - c[0]);
  // Round the far side of the organ.
  const mid = Math.atan2(c[1] - s[16][1], c[0] - s[16][0]);
  const span = (x: number, y: number) => ((y - x) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI);
  const ccw = span(t0, mid) < span(t0, t1);
  t1 = ccw ? t0 + span(t0, t1) : t0 - (2 * Math.PI - span(t0, t1));
  const arc = Array.from({ length: 41 }, (_, i): P2 => [c[0] + r * Math.cos(lerp(t0, t1, i / 40)), c[1] + r * Math.sin(lerp(t0, t1, i / 40))]);
  return { line: [...a.slice(0, 16), ...arc, ...b.slice(0, 16).reverse()], a, b, i0: 16, i1: 56 };
}
/** A layer drawn only where it is there, in as many pieces as that takes. */
function runs(A: readonly P2[], D: readonly P2[], there: (i: number) => boolean, y0: number, y1: number): Mesh {
  const out: Mesh[] = [];
  for (let i = 0; i < A.length; i++) {
    if (!there(i)) continue;
    let j = i;
    while (j + 1 < A.length && there(j + 1)) j++;
    if (j > i) out.push(band(A.slice(i, j + 1), D.slice(i, j + 1), y0, y1, true));
    i = j;
  }
  return join(out);
}
/** A layer laid on an organ's outline, outside it, of thickness th(i). */
function coat(h: Hung, c: P2, th: (i: number) => number, y0: number, y1: number, wall?: (x: number) => number): Mesh {
  // Outside = away from the organ's middle.
  const o = aside(h.line, () => 0.01), k = 36, out = Math.hypot(o[k][0] - c[0], o[k][1] - c[1]) > Math.hypot(h.line[k][0] - c[0], h.line[k][1] - c[1]) ? 1 : -1;
  const free = aside(h.line, (i) => out * Math.max(0, th(i))).map((q, i): P2 => (wall && (i < h.i0 || i > h.i1) ? [q[0], Math.max(q[1], wall(q[0]))] : q));
  return runs(h.line, free, (i) => th(i) > 0.002, y0, y1);
}

// ———————————————————————————— the model ————————————————————————————

export function peritoneumModel(pose: PeritoPose, opts: TrunkOpts = {}) {
  if (pose.slice > 0.999 || pose.shut < 0.999) return coelomModel(pose, opts);
  const s = Object.fromEntries(Object.entries(pose).map(([k, v]) => [k, q3(v)])) as unknown as PeritoPose;
  const items: Item3[] = [], pts: Record<string, V3> = {};
  const add = (key: string, id: string | undefined, mesh: Mesh, color: string, tissue: Item3['tissue'], x: Partial<Item3> = {}) =>
    void items.push({ key: `pe-${key}`, id, mesh, color, deep: mixHex(color, '#12200f', 0.5), tissue, outline: false, ...x });
  const y1 = s.tb, y0 = s.bb;

  // ———— the trunk's own wall, spinal cord, vertebra and aorta ————
  const base = trunkModel({ ...s, sept: 0, heart: 0, two: 1 }, opts);
  const WALLS = new Set(['tr-wall', 'tr-rim', 'tr-rim-skin', 'tr-neural', 'tr-spine', 'tr-aorta', 'tr-aorta-in']);
  const kind = (own: string, k: string) => mixHex(own, k, s.kinds * 0.85);
  for (const it of base.items) if (WALLS.has(it.key)) {
    const vessel = it.key.startsWith('tr-aorta');
    items.push({ ...it, ...(it.key === 'tr-spine' ? { show: 1 - s.slice } : {}), ...(vessel ? { groups: ['peritoneo-kanpoko-egiturak'], color: it.key === 'tr-aorta' ? kind(it.color, PC.outside) : it.color } : {}) });
  }
  // What lay round the slice stays behind and goes; the gut, its mesentery and the lining are drawn here.
  const stay = ss(0.3, 1, s.slice);
  if (stay > 0.01) for (const it of coelomModel({ ...s, slice: 1, tb: CUT7, tf: CUT7, bb: CUT7 - DEEP7, bf: CUT7 - DEEP7 }).items)
    if (STAYS.has(it.key) && it.key !== 'co-vis' && it.key !== 'co-space') items.push({ ...it, show: (it.show ?? 1) * stay });
  pts['hodi-neurala'] = base.pts['hodi-neurala'];
  pts.aorta = [0.037, y1 + 0.014, to(AORTA)[1]];
  pts['gorputz-pareta'] = [0.86, y1 + 0.002, 0.2];

  // ———— the tissue behind the cavity, and what lies in it ————
  // The tissue is never lowered (kidneys then stood up like towers): what lies behind the parietal layer is shown on the
  // cut face, outlined, as the notes' figure reads it: behind the green line.
  const B = back(s.abd), zb = B[60][1], yR = y1;
  if (s.abd > 0.001) add('retro', 'gorputz-pareta', cachedMesh('pe-retro', [s.abd, yR, y0, s.colon > 0.5 ? s.fuse : 0], () => {
    // The colons sink into it as they fuse.
    const sunk = B.map(([x, z]): P2 => {
      const dx = (x - ROOTX - REACH) / (COL * 0.82);
      return Math.abs(dx) < 1 && s.fuse > 0.66 ? [x, Math.min(z, colonZ(B, s.fuse) - COL * 0.82 * Math.sqrt(1 - dx * dx))] : [x, z];
    });
    return join([1, -1].map((e) => band(half(BACK0, e), half(sunk, e), y0, yR + 0.001)));
  }), PC.retro, 'mesenchyme', { ground: true, quiet: true });
  const OUTSIDE = ['peritoneo-kanpoko-egiturak'], ren = ss(0.7, 1, s.abd);
  if (ren > 0.01) {
    const KC: P2 = [0.44, -0.225];
    const bean = (k: number, e: 1 | -1): P2[] => Array.from({ length: 40 }, (_, i) => {
      const a = (i / 40) * 2 * Math.PI, r = 1 - 0.3 * Math.exp(-((a - Math.PI) ** 2) / 0.3), c = Math.cos(-0.3), n = Math.sin(-0.3);
      const x = 0.165 * r * Math.cos(a) * k, z = 0.112 * r * Math.sin(a) * k;
      return [(KC[0] + x * c - z * n) * e, KC[1] + x * n + z * c];
    });
    const lev = [0.02, 0.07, 0.14, 0.24, 0.34].map((d, i) => [y1 - 0.36 + d, [0.45, 0.72, 0.88, 0.97, 1][i]] as const);
    add('kidney', 'giltzurruna', cachedMesh('pe-kid', [ren, y1], () => join(([1, -1] as const).map((e) => solid([...lev.map(([y, k]) => ({ y, pts: bean(k * ren, e) })), { y: y1 + 0.006, pts: bean(ren, e) }], { bottom: true })))), kind(PC.kidney, PC.outside), 'gland' as Item3['tissue'], { groups: OUTSIDE, outline: s.bare > 0.02 });
    add('pelvis', 'giltzurruna', cachedMesh('pe-pel', [ren, y1], () => flatAt([1, -1].map((e) => ring2([(KC[0] - 0.055) * e, KC[1] + 0.012], 0.05 * ren, 0.032 * ren, 20)), y1 + 0.009)), PC.pelvis, 'epithelium', { groups: OUTSIDE });
    const V: P2 = [-0.17, -0.205];
    add('ivc', 'beheko-kaba-zaina', cachedMesh('pe-ivc', [ren, y0, y1], () => raised(ring2(V, 0.06 * ren, 0.05 * ren, 24), y0, y1 + 0.012, [ring2(V, 0.042 * ren, 0.034 * ren, 20)])), kind('#4e7fe6', PC.outside), 'vessel', { groups: OUTSIDE, outline: s.bare > 0.02 });
    add('ivc-in', 'beheko-kaba-zaina', cachedMesh('pe-ivci', [ren, y1], () => flatAt([ring2(V, 0.043 * ren, 0.035 * ren, 20)], y1 + 0.004)), '#13265c', 'vessel', { groups: OUTSIDE });
    if (s.bare > 0.02) {
      // The kidneys' vessels, flat on the cut face (half sunk in it).
      const y = y1 - 0.006, ao = to(AORTA)[1], T = (p: V3[], r: number) => tube(curve3(p, 18), { radius: () => r, ref: [0, 1, 0], sides: 12 });
      add('ren-a', 'giltzurruna', cachedMesh('pe-rena', [y], () => join([1, -1].map((e) => T([[0.02 * e, y, ao], [0.16 * e, y - 0.01, ao + 0.02], [0.33 * e, y - 0.02, KC[1] - 0.01]], 0.018)))), kind(P.aorta, PC.outside), 'vessel', { groups: OUTSIDE });
      add('ren-v', 'giltzurruna', cachedMesh('pe-renv', [y], () => join([T([[V[0] - 0.03, y + 0.03, V[1]], [-0.25, y + 0.02, V[1] - 0.01], [-0.34, y, KC[1] + 0.01]], 0.023), T([[V[0] + 0.03, y + 0.03, V[1] + 0.005], [0.04, y + 0.03, -0.2], [0.2, y + 0.02, -0.2], [0.34, y, KC[1] + 0.01]], 0.023)])), kind('#4e7fe6', PC.outside), 'vessel', { groups: OUTSIDE });
    }
    pts.giltzurruna = [-KC[0] - 0.07, y1 + 0.007, KC[1] + 0.005];
    pts['giltzurruna-ezk'] = [KC[0] + 0.07, y1 + 0.007, KC[1] + 0.005];
    pts['beheko-kaba-zaina'] = [V[0] - 0.05, y1 + 0.0125, V[1]];
    pts['peritoneo-kanpoko-egiturak'] = pts['giltzurruna-ezk'];
  }

  // ———— the gut on its mesentery ————
  const n = s.named, nm = n > 0.5;
  const parC = mixHex(mixHex(TC.coelom, TC.perito, s.abd), PC.parietal, n), visC = mixHex(CC.visceral, PC.visceral, n);
  const visId = nm ? 'errai-peritoneoa' : 'errai-orria', parId = nm ? 'paretako-peritoneoa' : 'paretako-orria';
  const INSIDE = ['peritoneo-barruko-egiturak'], yg = y0 + 0.01;
  const hw = 0.034, LAYG = lerp(0.038, LAY, s.abd), lum = lerp(0.67, 0.5, s.abd), deepL = lerp(0.12, 0.012, ss(0, 1, s.fill)), gr = lerp(0.127, 0.135, s.abd), gc: P2 = [0, lerp(0.2, 0.4, s.abd)];
  const G = hung([[0, zb - 0.004], [0, gc[1] - gr * 0.94]], gc, gr, hw, undefined, lerp(0.02, hw, s.abd), lerp(0.042, hw, s.abd));
  const organ = (name: string, id: string, h: Hung, c: P2, r: number, key: number[], color: string, groups: string[], mes: string, show = 1) => {
    const k = [...key, y0, y1];
    add(`${name}-mes`, 'mesenterio-dortsala', cachedMesh(`pe-${name}m`, k, () => band(h.a, h.b, yg, y1 + 0.004)), mes, 'membrane', { show });
    add(name, id, cachedMesh(`pe-${name}`, k, () => raised(ring2(c, r, r, 40), yg, y1 + 0.006, [ring2(c, r * lum, r * lum, 28)])), color, 'epithelium', { groups, show });
    add(`${name}-in`, id, cachedMesh(`pe-${name}i`, [...k, deepL], () => join([band([...ring2(c, r * lum, r * lum, 28), [c[0] + r * lum, c[1]]], [...ring2(c, r * (lum + 0.01), undefined, 28), [c[0] + r * (lum + 0.01), c[1]]], y1 - deepL, y1 + 0.005), flatAt([ring2(c, r * lum, r * lum, 28)], y1 - deepL)])), mixHex(color, '#2a1604', 0.7), 'epithelium', { groups, show });
  };
  organ('gut', 'erdiko-hestea', G, gc, gr, [s.abd], mixHex(TC.gut, PC.inside, s.kinds), INSIDE, TC.mesentery);
  add('gut-coat', visId, cachedMesh('pe-gutc', [s.abd, y0, y1], () => coat(G, gc, () => LAYG, yg, y1 + 0.01)), visC, 'membrane', { calm: true });
  const gi = 44;
  pts['mesenterio-dortsala'] = [0, y1 + 0.004, lerp(zb, gc[1] - gr, 0.45)];
  pts['erdiko-hestea'] = [gr * 0.72, y1 + 0.006, gc[1] + 0.02];
  pts['peritoneo-barruko-egiturak'] = [-gr * 0.6, y1 + 0.006, gc[1] + gr * 0.42];
  const gq = [G.line[gi], aside(G.line, () => LAY)[gi], aside(G.line, () => -LAY)[gi]];
  const gout = Math.hypot(gq[1][0] - gc[0], gq[1][1] - gc[1]) > gr ? gq[1] : gq[2];
  pts[visId] = [(gq[0][0] + gout[0]) / 2, y1 + 0.011, (gq[0][1] + gout[1]) / 2];

  // ———— the colons ————
  const gone = ss(0.66, 0.84, s.fuse);
  if (s.colon > 0.01) {
    const { root, sw, ang, dist, c } = suspendedColon(B, ss(0, 1, s.colon), s.fuse);
    const L = REACH, r = COL;
    // Drawn out of the gut's side, on a mesentery from the same root; then turned about it to the back wall.
    const lie = LAY * 2 * (1 - gone) + hw * 0.8;
    // The mesentery: straight while it hangs, lying along the wall at the end.
    const tipD = dist - r * 0.9, spine = Array.from({ length: 17 }, (_, i): P2 => {
      const u = i / 16, st: P2 = [root[0] + Math.cos(ang) * tipD * u, root[1] + Math.sin(ang) * tipD * u];
      const x = root[0] + (L - r * 0.86) * u, fl: P2 = [x, backZ(B, x) + lerp(0.004, lie, ss(0, 0.12, u))];
      const q = ss(0.35, 1, sw);
      return [lerp(st[0], fl[0], q), lerp(st[1], fl[1], q)];
    });
    const H = hung(spine, c, r, hw * 0.8, (x) => backZ(B, x)), key = [s.abd, s.colon, s.fuse, y0, y1];
    const behind = s.fuse > 0.66;
    const groups = [behind ? 'peritoneo-atzeko-egiturak' : 'peritoneo-barruko-egiturak'];
    const color = mixHex(PC.colon, behind ? PC.behind : PC.inside, s.kinds);
    const show = ss(0.02, 0.2, s.colon);
    const mirrored = (f: () => Mesh, e: 1 | -1) => (e > 0 ? f() : mirrorMesh(f()));
    for (const [e, name, id] of [[-1, 'asc', 'goranzko-kolona'], [1, 'desc', 'beheranzko-kolona']] as const) {
      const m = (n2: string, f: () => Mesh) => cachedMesh(`pe-${name}${n2}`, key, () => mirrored(f, e));
      // Once fused, its mesentery is part of the back wall's tissue.
      add(`${name}-mes`, 'mesenterio-dortsala', m('m', () => band(H.a, H.b, yg, y1 + 0.003)), mixHex(TC.mesentery, PC.retro, gone), 'membrane', { show });
      add(name, id, m('', () => raised(ring2(c, r, r, 36), yg, y1 + 0.006, [ring2(c, r * 0.54, r * 0.54, 26)])), color, 'epithelium', { groups, show });
      add(`${name}-in`, id, m(`i${deepL}`, () => join([band([...ring2(c, r * 0.54, r * 0.54, 26), [c[0] + r * 0.54, c[1]]], [...ring2(c, r * 0.55, r * 0.55, 26), [c[0] + r * 0.55, c[1]]], y1 - deepL, y1 + 0.005), flatAt([ring2(c, r * 0.54, r * 0.54, 26)], y1 - deepL)])), mixHex(color, '#2a1604', 0.7), 'epithelium', { groups, show });
      // The side towards the wall goes with the fusion; the side towards the cavity stays.
      const dorsal = (i: number) => (i < H.i0 || i > H.i1 ? (backSide(H, i) ? 1 : 0) : 1 - ss(-0.55, 0.15, (H.line[i][1] - c[1]) / r));
      add(`${name}-coat`, visId, m('c', () => coat(H, c, (i) => LAY * (1 - dorsal(i) * gone), yg, y1 + 0.01, (x) => backZ(B, x))), visC, 'membrane', { show, calm: true });
      pts[id] = [(c[0] + r * 0.74) * e, y1 + 0.006, c[1] + 0.02];
    }
    pts['peritoneo-atzeko-egiturak'] = [(c[0] - r * 0.55) * -1, y1 + 0.006, c[1] + r * 0.5];
    pts['mesenterio-kolon'] = [spine[9][0], y1 + 0.003, spine[9][1]];
    pts['kolon-erroa'] = [c[0], y1, c[1]];
  }

  // ———— the parietal layer: the cavity's wall, one sheet with the mesentery's two ————
  const cx = ROOTX + REACH + COL;
  const wallLine = [...SIDE.slice(0, -1), ...B].filter((q) => q[0] > hw + LAY * 0.5 || q[1] > 0.3);
  // No layer where a colon's mesentery leaves the wall, nor between wall and colon once the two have fused.
  const root = ss(0.02, 0.3, s.colon);
  const kept = (q: P2) => (q[1] > 0.02 ? 1 : (1 - root * ss(ROOTX + 0.045, ROOTX + 0.035, q[0])) * (1 - gone * ss(cx + 0.025, cx, q[0])));
  add('parietal', parId, cachedMesh('pe-par', [s.abd, gone, root, y0, y1], () => join([1, -1].map((e) => {
    const l = half(wallLine, 1), test = aside(l, () => -0.02), k = 20, e1 = Math.hypot(test[k][0], test[k][1] - 0.2) < Math.hypot(l[k][0], l[k][1] - 0.2) ? -1 : 1;
    return runs(half(l, e), half(aside(l, (i) => e1 * LAY * kept(l[i])), e), (i) => kept(l[i]) > 0.06, yg, y1 + 0.01);
  }))), parC, 'epithelium', { calm: true });
  const pq = SIDE[26], pd = Math.hypot(pq[0], pq[1] - 0.16);
  pts[parId] = [-(pq[0] - (pq[0] / pd) * LAY * 0.5), y1 + 0.011, pq[1] - ((pq[1] - 0.16) / pd) * LAY * 0.5];
  pts['paretako-atzean'] = [0.3, y1 + 0.011, backZ(B, 0.3) + LAY * 0.5];

  // ———— the cavity ————
  // `fill` tints the floor and the lining glows (Peritoneum3D step 7); the floor is never raised into a lid (a pool).
  const yF = y0 + 0.02;
  add('cavity', s.abd > 0.5 ? 'peritoneo-barrunbea' : 'enbrioi-barruko-zeloma', cachedMesh('pe-cav', [s.abd, yF], () => {
    // From the wall's line in to the midline, level by level.
    const l = [...SIDE, ...B.slice(1)];
    return floor(l, half(l, -1), yF);
  }), mixHex(mixHex(TC.coelom, mixHex(TC.perito, PC.space, 0.75), s.abd), TC.perito, s.fill), 'membrane', { calm: true });
  pts['peritoneo-barrunbea'] = [-0.36, yF, 0.58];

  // ———— the lining followed from wall to wall ————
  if (s.glow > 0.01 && s.trace > 0.005) {
    const turn = G.line[0][0] < 0 ? G.line : [...G.line].reverse();
    const path = [...half(wallLine, -1), ...turn, ...[...wallLine].reverse()];
    const full = evenly(path, 260), k = Math.max(2, Math.round(260 * s.trace));
    add('trace', undefined, cachedMesh('pe-tr', [s.abd, k, y1], () => band(aside(full, () => 0.019).slice(0, k), aside(full, () => -0.019).slice(0, k), y1 + 0.006, y1 + 0.024, true)), '#fffbe2', 'membrane', { show: s.glow, quiet: true });
  }
  return { items, pts };
}

/** Which side of a hung organ's mesentery faces the back wall: the one that starts nearer the midline's far side. */
const backSide = (h: Hung, i: number) => {
  const onA = i < h.i0, j = onA ? i : h.line.length - 1 - i, k = Math.min(15, j);
  const p = onA ? h.a[k] : h.b[k], q = onA ? h.b[k] : h.a[k];
  return p[1] < q[1];
};

function mirrorMesh(m: Mesh): Mesh {
  const pos = m.pos.slice(), nrm = m.nrm.slice(), idx = m.idx.slice();
  for (let i = 0; i < pos.length; i += 3) {
    pos[i] = -pos[i];
    nrm[i] = -nrm[i];
  }
  for (let i = 0; i < idx.length; i += 3) [idx[i + 1], idx[i + 2]] = [idx[i + 2], idx[i + 1]];
  return { ...m, pos, nrm, idx };
}

/** How deep the abdomen's room is. */
export const ROOM7 = { tb: CUT7, tf: CUT7, bb: CUT7 - 0.46, bf: CUT7 - 0.46 };
