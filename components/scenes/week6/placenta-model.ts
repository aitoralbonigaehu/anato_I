import { mixHex } from '@/components/scenes/week10/model3d';
import { rand } from '@/components/kit';
import type { V3 } from '@/lib/three-d/math';
import { curve3, grid, merge, tube, blob, type Mesh } from '@/lib/three-d/mesh';
import { cachedMesh } from '@/lib/three-d/mesh-cache';
import type { Item3 } from '@/lib/three-d/scene';
import { LOBES } from './placentaFaces';
import { FA, FV } from './placentaSection';

/**
 * The term placenta in 3D (notes 3, "Fetuaren aurpegia / Amaren aurpegia"): one disc, at its real proportions
 * (15–20 cm across, 3–4 cm thick in the middle), seen from both faces by turning it.
 *
 * Frame: the disc's radius is 1, y points to the fetus, the maternal face lies at y = 0. On the wall of the womb the
 * same disc is bent round the cavity's centre (`att`), where it takes up (1 − cos 1) / 2 = 23 % of the inner surface.
 */

export interface PlacentaPose {
  /** 1 on the wall of the womb, 0 delivered (flat). */
  att: number;
  /** 0..1: the womb's wall drawn. */
  ute: number;
  /** 0..1: that wall turned to glass. */
  glass: number;
  /** 0..1: the spiral arteries and the endometrial veins crossing it. */
  art: number;
}
export const PL0: PlacentaPose = { att: 1, ute: 1, glass: 0, art: 0 };
export interface PlacentaOpts {
  dim?: { ids: readonly string[]; k: number } | null;
}

export const PC = { plate: '#e58a9f', rim: '#a53a50', lobe: '#b94c62', decidua: '#f0cdd2', torn: '#8c1129', amnion: '#dbe8ff', edge: '#c9d6f0', cord: '#f2e6cf', wall: '#d9776f', lining: '#f0b3b0', artery: '#e2324a', vein: '#4d74d8' } as const;

const PI = Math.PI;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ss = (a: number, b: number, x: number) => {
  const u = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return u * u * (3 - 2 * u);
};

/** The disc's outline is a little uneven. */
const edge = (a: number) => 1 + 0.03 * Math.sin(2 * a + 0.6) + 0.018 * Math.sin(3 * a + 1) + 0.01 * Math.sin(7 * a);
/** Thickness at r: 3–4 cm in the middle, thinner at the rim. */
export const thick = (r: number) => 0.36 * (1 - 0.58 * Math.min(1, r) ** 3);
/** The maternal side lifts towards the rim. */
const floor = (r: number) => 0.05 * Math.min(1.05, r) ** 6;
const INS: V3 = [-0.14, 0, -0.08];
const flat = (r: number, a: number, y: number): V3 => [r * edge(a) * Math.cos(a), y, r * edge(a) * Math.sin(a)];
/** How far out (0..1) a point of the disc is. */
const out = (x: number, z: number) => Math.hypot(x, z) / edge(Math.atan2(z, x));
const top = (x: number, z: number) => thick(out(x, z));

// ———————————————————————————— the flat disc, built once ————————————————————————————

const once = (key: string, b: () => Mesh) => cachedMesh(`w6pl-${key}`, [], b);

/** The amnion's cut edge: it covers the middle and is peeled back round it, so the chorionic plate shows (as the figure). */
const peel = (a: number) => 0.63 + 0.05 * Math.sin(3 * a + 0.5) + 0.03 * Math.sin(5 * a + 2) + 0.014 * Math.sin(11 * a);
const collar = (x: number, z: number) => 0.13 * Math.exp(-(((x - INS[0]) ** 2 + (z - INS[2]) ** 2) / 0.016));

interface Seg { pts: V3[]; r0: number; r1: number }
/** The chorionic vessels: trunks from the cord's insertion, forking on their way to the rim. */
const TREE: Seg[] = (() => {
  const segs: Seg[] = [];
  const go = (p: V3, a: number, len: number, r: number, lvl: number, seed: number) => {
    const pts: V3[] = [p];
    let q = p, b = a;
    for (let i = 0; i < 4; i++) {
      b += (rand(seed * 13 + i) - 0.5) * 0.42;
      q = [q[0] + (Math.cos(b) * len) / 4, 0, q[2] + (Math.sin(b) * len) / 4];
      if (out(q[0], q[2]) > 0.94) break;
      pts.push(q);
    }
    if (pts.length < 2) return;
    segs.push({ pts, r0: r, r1: r * 0.72 });
    if (lvl >= 3) return;
    const w = 0.42 + 0.22 * rand(seed * 7 + 3);
    const end = pts[pts.length - 1];
    go(end, b - w, len * 0.66, r * 0.7, lvl + 1, seed * 2 + 1);
    go(end, b + w * 0.9, len * 0.72, r * 0.72, lvl + 1, seed * 2 + 2);
  };
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * 2 * PI + 0.35 + (rand(i + 41) - 0.5) * 0.35;
    // Longer towards the far rim (the cord is a little off the centre).
    go(INS, a, 0.36 + 0.14 * Math.cos(a - 0.52), 0.03, 0, i + 3);
  }
  return segs;
})();
/** The vessels of one kind, lying on the plate: the arteries beside the veins and over them. */
function chorionicLine(s: Seg, side: number, lift: number) {
  // The fine twigs need fewer points: the whole tree is bent again on every frame while the disc comes off.
  return curve3(s.pts, s.r0 > 0.02 ? 12 : 7).map((p, i, all): V3 => {
    const n = all[Math.min(all.length - 1, i + 1)], m = all[Math.max(0, i - 1)];
    const tx = n[0] - m[0], tz = n[2] - m[2], l = Math.hypot(tx, tz) || 1;
    const off = side * lerp(s.r0, s.r1, i / (all.length - 1)) * 1.15;
    const x = p[0] - (tz / l) * off, z = p[2] + (tx / l) * off;
    return [x, top(x, z) + lift * s.r0, z];
  });
}

// Two different trunks on the exposed plate. Stop short of the cord collar,
// which conceals the first part of each vessel from the fetal side.
const trunks = TREE.filter((s) => s.pts[0] === INS);
export const chorionicFlow = {
  outward: chorionicLine(trunks[0], 0.75, 0.75).slice(3),
  inward: chorionicLine(trunks[2], -0.55, 0.35).slice(4).reverse(),
};

const vessels = (side: number, k: number, lift: number) =>
  merge(
    TREE.map((s) => {
      const big = s.r0 > 0.02;
      const line = chorionicLine(s, side, lift);
      return tube(line, { radius: (u) => lerp(s.r0, s.r1, u) * k, ref: [0, 1, 0], sides: big ? 9 : 6, capStart: true, capEnd: true });
    }),
  );

const chaikin = (p: [number, number][]) => p.flatMap((a, i): [number, number][] => {
  const b = p[(i + 1) % p.length];
  return [[a[0] * 0.75 + b[0] * 0.25, a[1] * 0.75 + b[1] * 0.25], [a[0] * 0.25 + b[0] * 0.75, a[1] * 0.25 + b[1] * 0.75]];
});
const centre = (p: readonly (readonly [number, number])[]): [number, number] => [p.reduce((s, q) => s + q[0], 0) / p.length, p.reduce((s, q) => s + q[1], 0) / p.length];
/** The cotyledon whose decidua has come away ("dezidua basala erauzia"). */
const TORN = 4;
/** One cotyledon: a cushion over its cell, its border sunk in the groove. */
const lobe = (i: number, size = 1.05, h = 0.1) => {
  const cell = LOBES[i] as unknown as [number, number][];
  const ring = chaikin(chaikin(chaikin(cell)));
  const c = centre(cell);
  const n = 44;
  // Evenly spaced round the border.
  const L = [0];
  ring.forEach((p, k) => L.push(L[k] + Math.hypot(ring[(k + 1) % ring.length][0] - p[0], ring[(k + 1) % ring.length][1] - p[1])));
  const at = (u: number): [number, number] => {
    const s = (u % 1) * L[ring.length];
    let k = 0;
    while (k < ring.length - 1 && L[k + 1] < s) k++;
    const f = (s - L[k]) / (L[k + 1] - L[k] || 1), a = ring[k], b = ring[(k + 1) % ring.length];
    return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
  };
  return grid(n, 9, (u, v) => {
    const b = at(u), s = Math.sin((v * PI) / 2);
    const X = c[0] + (b[0] - c[0]) * s * size, Z = c[1] + (b[1] - c[1]) * s * size;
    const a = Math.atan2(Z, X), x = X * edge(a), z = Z * edge(a);
    const bump = 0.007 * Math.sin(X * 31 + i) * Math.sin(Z * 29 + 2 * i) * (1 - s ** 4);
    return [x, floor(Math.hypot(X, Z)) + 0.012 - h * Math.sqrt(Math.max(0, 1 - s ** 2.6)) - bump, z];
  }, [c[0], -5, c[1]]);
};

const PARTS = {
  plate: () => once('plate', () => grid(110, 22, (u, v) => flat(v, 2 * PI * u, thick(v)), [0, 9, 0])),
  rim: () => once('rim', () => {
    const y0 = floor(1), y1 = thick(1), m = (y0 + y1) / 2, h = (y1 - y0) / 2;
    return grid(110, 10, (u, v) => {
      const b = lerp(PI / 2, -PI / 2, v);
      return flat(1 + 0.055 * Math.cos(b), 2 * PI * u, m + h * Math.sin(b));
    }, [-9, 0, 0]);
  }),
  base: () => once('base', () => grid(110, 16, (u, v) => flat(v, 2 * PI * u, floor(v)), [0, -9, 0])),
  lobes: () => once('lobes', () => merge(LOBES.map((_, i) => i).filter((i) => i !== TORN).map((i) => lobe(i)))),
  torn: () => once('torn', () => {
    // Without its cover the villi show: a bed of small knobs, a little sunk.
    const c = centre(LOBES[TORN] as unknown as [number, number][]);
    const knobs: Mesh[] = [lobe(TORN, 1.02, 0.045)];
    for (let k = 0; k < 110; k++) {
      const a = k * 2.39996, r = 0.018 * Math.sqrt(k);
      const x = c[0] + r * Math.cos(a), z = c[1] + r * Math.sin(a);
      if (out(x, z) > 0.95 || LOBES.some((l, i) => i !== TORN && Math.hypot(centre(l as never)[0] - x, centre(l as never)[1] - z) < Math.hypot(c[0] - x, c[1] - z) + 0.035)) continue;
      knobs.push(blob({ center: [x, floor(out(x, z)) - 0.022 - 0.012 * rand(k), z], radii: [0.016, 0.02, 0.016], rings: 6, sides: 8 }));
    }
    return merge(knobs);
  }),
  amnion: () => once('amnion', () => grid(120, 20, (u, v) => {
    const a = 2 * PI * u, p = flat(v * peel(a), a, 0);
    return [p[0], top(p[0], p[2]) + 0.034 * ss(0, 0.12, v) + 0.008 + collar(p[0], p[2]), p[2]];
  }, [0, 9, 0])),
  /** The peeled edge: the membrane rolled back on itself, wider in some places than in others. */
  curl: () => once('curl', () => grid(150, 12, (u, v) => {
    const a = 2 * PI * u, b = 2 * PI * v;
    const w = 0.034 + 0.012 * Math.sin(4 * a + 1) + 0.007 * Math.sin(9 * a), h = 0.013 + 0.004 * Math.sin(7 * a);
    const p = flat(peel(a) - w * 0.6 + w * Math.cos(b), a, 0);
    return [p[0], top(p[0], p[2]) + 0.05 + h * Math.sin(b), p[2]];
  }, [0, 0.3, 0])),
  veins: () => once('veins', () => vessels(-0.55, 1, 0.35)),
  arteries: () => once('arteries', () => vessels(0.75, 0.72, 0.75)),
} satisfies Record<string, () => Mesh>;

// ———————————————————————————— bent on the wall ————————————————————————————

/** The flat disc's point on a wall curved by `k` (the cavity's centre is 1 / k above the maternal face). */
const wrapAt = (p: V3, k: number): V3 => {
  if (k < 1e-3) return p;
  const r = Math.hypot(p[0], p[2]) || 1e-9, a = r * k, R = 1 / k - p[1];
  return [(p[0] / r) * R * Math.sin(a), 1 / k - R * Math.cos(a), (p[2] / r) * R * Math.sin(a)];
};
function wrap(key: string, m: Mesh, k: number): Mesh {
  if (k < 1e-3) return m;
  return cachedMesh(`w6pl-wrap-${key}`, [k], () => {
    const pos = new Float32Array(m.pos.length), nrm = new Float32Array(m.pos.length);
    for (let i = 0; i < pos.length; i += 3) {
      const x = m.pos[i], z = m.pos[i + 2], r = Math.hypot(x, z) || 1e-9, c = x / r, s = z / r;
      const a = r * k, R = 1 / k - m.pos[i + 1], ca = Math.cos(a), sa = Math.sin(a);
      pos[i] = c * R * sa;
      pos[i + 1] = 1 / k - R * ca;
      pos[i + 2] = s * R * sa;
      const nr = m.nrm[i] * c + m.nrm[i + 2] * s, nt = -m.nrm[i] * s + m.nrm[i + 2] * c, ny = m.nrm[i + 1];
      const qr = nr * ca - ny * sa;
      nrm[i] = qr * c - nt * s;
      nrm[i + 1] = nr * sa + ny * ca;
      nrm[i + 2] = qr * s + nt * c;
    }
    return { pos, nrm, uv: m.uv, idx: m.idx };
  });
}

// ———————————————————————————— the womb, opened opposite the placenta ————————————————————————————

const UC: V3 = [0, 1, 0];
const unit = (v: V3): V3 => {
  const l = Math.hypot(...v);
  return [v[0] / l, v[1] / l, v[2] / l];
};
/** The window looks straight at the fetal face; the neck of the womb points down the page. */
const WIN = unit([0, 1, -0.12]);
const NECK = unit([0, 0.1, 1]);
const WU: V3 = [1, 0, 0];
const WV: V3 = [WIN[1] * WU[2] - WIN[2] * WU[1], WIN[2] * WU[0] - WIN[0] * WU[2], WIN[0] * WU[1] - WIN[1] * WU[0]];
const OPEN = 1.12;
const wombAt = (u: number, al: number, off: number): V3 => {
  const a = 2 * PI * u, s = Math.sin(al), c = Math.cos(al);
  const d: V3 = [0, 1, 2].map((i) => WIN[i] * c + (WU[i] * Math.cos(a) + WV[i] * Math.sin(a)) * s) as unknown as V3;
  const n = Math.acos(Math.max(-1, Math.min(1, d[0] * NECK[0] + d[1] * NECK[1] + d[2] * NECK[2])));
  const R = 1.1 + off + (0.18 + 1.6 * off) * Math.exp(-((n / 0.42) ** 2));
  return [UC[0] + d[0] * R, UC[1] + d[1] * R, UC[2] + d[2] * R];
};
const WALL = 0.17;
const WOMB = {
  inside: () => once('womb-in', () => grid(96, 44, (u, v) => wombAt(u, lerp(OPEN, PI, v), 0), UC)),
  outside: () => once('womb-out', () => {
    const m = grid(96, 44, (u, v) => wombAt(u, lerp(OPEN, PI, v), WALL), UC);
    // Turned to face outwards.
    const idx = m.idx.slice();
    for (let i = 0; i < idx.length; i += 3) [idx[i + 1], idx[i + 2]] = [idx[i + 2], idx[i + 1]];
    return { ...m, idx, nrm: m.nrm.map((x) => -x) };
  }),
  cut: () => once('womb-cut', () => grid(96, 4, (u, v) => wombAt(u, OPEN, WALL * v), [0, 9, 0])),
};

/** A spiral artery through the wall to the middle of a cotyledon, and the veins beside the grooves. */
const crossing = () => {
  const art: Mesh[] = [], vein: Mesh[] = [];
  const arteryPath: V3[] = [], veinPath: V3[] = [];
  const through = (X: number, Z: number, r0: number, r1: number, coil: number, rad: number, path?: V3[]) => {
    const N = coil ? 70 : 16;
    const line = Array.from({ length: N + 1 }, (_, i): V3 => {
      const f = i / N, w = coil * Math.sin(PI * Math.min(1, f * 1.15 + 0.05)), a = f * 2 * PI * 4.5;
      // The veins bend a little on their way.
      const b = coil ? 0 : 0.03 * Math.sin(f * 2 * PI + X * 9);
      return wrapAt([X + w * Math.cos(a) + b, -lerp(r0, r1, f), Z + w * Math.sin(a) - b * 0.6], 1);
    });
    path?.push(...line);
    return tube(line, { radius: () => rad, ref: [0, 1, 0.3], sides: 8, capStart: true, capEnd: true });
  };
  LOBES.forEach((l, i) => {
    const c = centre(l as never);
    for (const [dx, dz] of i % 2 ? [[0.05, 0.04], [-0.06, -0.03]] : [[0, 0]]) art.push(through(c[0] + dx, c[1] + dz, 0.36, 0.05, 0.026, 0.0125, i === 6 ? arteryPath : undefined));
    const p = l[0], q = l[1], b = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
    if (Math.hypot(b[0], b[1]) < 0.95) vein.push(through(lerp(b[0], c[0], 0.3), lerp(b[1], c[1], 0.3), 0.36, 0.04, 0, 0.021, i === 3 ? veinPath : undefined));
  });
  // Both meshes are swept from the wall inward. Only arterial blood travels that way.
  return { art: merge(art), vein: merge(vein), arteryPath, veinPath: veinPath.reverse() };
};

// ———————————————————————————— the cord ————————————————————————————

/** The cord's way from its insertion (the same on the wall and delivered). */
const CORD = curve3([[0, 0, 0], [0.01, 0.16, 0.01], [0.12, 0.42, 0.1], [0.02, 0.72, 0.2], [0.2, 0.98, 0.2], [0.42, 1.12, 0.1]], 60);
const R_CORD = 0.078;
const cordParts = () => {
  // A frame that does not twist, for the vessels' coil.
  const fr = CORD.map((p, i) => {
    const a = CORD[Math.max(0, i - 1)], b = CORD[Math.min(CORD.length - 1, i + 1)];
    const t = unit([b[0] - a[0], b[1] - a[1], b[2] - a[2]]);
    const k = t[2];
    const u = unit([-t[0] * k, -t[1] * k, 1 - t[2] * k]);
    const w: V3 = [t[1] * u[2] - t[2] * u[1], t[2] * u[0] - t[0] * u[2], t[0] * u[1] - t[1] * u[0]];
    return { p, t, u, w };
  });
  const coil = (ph: number, R: number, rad: number) =>
    tube(fr.map(({ p, u, w }, i): V3 => {
      const a = ph + (i / fr.length) * 2 * PI * 3.2;
      return [0, 1, 2].map((c) => p[c] + R * (u[c] * Math.cos(a) + w[c] * Math.sin(a))) as unknown as V3;
    }), { radius: () => rad, ref: [0, 0, 1], sides: 10, capStart: true, capEnd: true });
  const body = tube(CORD, { radius: (u) => R_CORD * (1 + 0.5 * (1 - ss(0, 0.08, u)) + 0.04 * Math.sin(u * 40)), ref: [0, 0, 1], sides: 20, capStart: true, capEnd: true });
  return { body, vein: coil(0, 0.054, 0.031), art: merge([coil(2.2, 0.062, 0.021), coil(4.1, 0.062, 0.021)]), end: fr[fr.length - 1] };
};
let cordBuilt: ReturnType<typeof cordParts> | null = null;
let crossBuilt: ReturnType<typeof crossing> | null = null;
export const maternalVessels = () => (crossBuilt ??= crossing());

// ———————————————————————————— the model ————————————————————————————

export function placentaModel(pose: PlacentaPose, _opts: PlacentaOpts = {}) {
  const k = Math.round(pose.att * 160) / 160;
  const items: Item3[] = [];
  const pts: Record<string, V3> = {};
  const whole = ['karena-aterminoa', 'karena'];
  const add = (key: keyof typeof PARTS, id: string, color: string, tissue: Item3['tissue'], face: string, x: Partial<Item3> = {}) =>
    items.push({ key: `pl-${key}`, id, mesh: wrap(key, PARTS[key](), k), color, deep: mixHex(color, '#3a0714', 0.5), tissue, groups: [...whole, face], ...x });
  add('plate', 'korion-plaka', PC.plate, 'membrane', 'fetuaren-aurpegia', { outline: false });
  // The rim belongs to both faces.
  add('rim', 'karena-aterminoa', PC.rim, 'mesenchyme', 'fetuaren-aurpegia', { groups: [...whole, 'fetuaren-aurpegia', 'amaren-aurpegia'] });
  add('base', 'dezidua-basala', PC.decidua, 'membrane', 'amaren-aurpegia', { outline: false });
  add('lobes', 'kotiledoiak', PC.lobe, 'mesenchyme', 'amaren-aurpegia', { outline: false });
  add('torn', 'kotiledoiak', PC.torn, 'mesenchyme', 'amaren-aurpegia', { outline: false });
  add('veins', 'korioneko-odol-hodiak', FV, 'vessel', 'fetuaren-aurpegia');
  add('arteries', 'korioneko-odol-hodiak', FA, 'vessel', 'fetuaren-aurpegia');
  add('amnion', 'amniosa', PC.amnion, 'membrane', 'fetuaren-aurpegia', { opacity: 0.34, outline: false, thin: 1 });
  add('curl', 'amniosa', PC.edge, 'membrane', 'fetuaren-aurpegia');

  const cord = (cordBuilt ??= cordParts());
  const foot = wrapAt([INS[0], top(INS[0], INS[2]) - 0.02, INS[2]], k);
  const at = new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, foot[0], foot[1], foot[2], 1]);
  const gC = [...whole, 'fetuaren-aurpegia'];
  items.push({ key: 'pl-cord', id: 'zilborrestea', mesh: cord.body, matrix: at, color: PC.cord, deep: '#9a7f6a', tissue: 'membrane', groups: gC });
  items.push({ key: 'pl-cord-v', id: 'zilborrestea', mesh: cord.vein, matrix: at, color: FV, tissue: 'vessel', groups: gC, outline: false });
  items.push({ key: 'pl-cord-a', id: 'zilborrestea', mesh: cord.art, matrix: at, color: FA, tissue: 'vessel', groups: gC, outline: false });

  // The wall lets go and moves back as the placenta comes off.
  if (pose.ute > 0.01) {
    const back = -0.7 * (1 - pose.att);
    const M = new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, back, 0, 1]);
    const o = { matrix: M, show: pose.ute, opacity: lerp(1, 0.2, pose.glass), ground: true, calm: true };
    items.push({ key: 'ute-in', mesh: WOMB.inside(), color: PC.lining, deep: '#a4535a', tissue: 'membrane', outline: false, ...o });
    items.push({ key: 'ute-out', mesh: WOMB.outside(), color: PC.wall, deep: '#7c2f31', tissue: 'muscle', ...o });
    items.push({ key: 'ute-cut', mesh: WOMB.cut(), color: mixHex(PC.wall, '#ffffff', 0.18), deep: '#9a4a47', tissue: 'muscle', outline: false, ...o });
  }
  // The vessels show only through the glass wall.
  const cross = pose.art * ss(0.55, 1, pose.glass);
  if (cross > 0.01) {
    const c = maternalVessels();
    items.push({ key: 'spiral', id: 'arteria-espiralak', mesh: c.art, color: PC.artery, tissue: 'vessel', show: cross, calm: true, groups: ['karenaren-zirkulazioa'] });
    items.push({ key: 'endo-v', id: 'endometrio-zainak', mesh: c.vein, color: PC.vein, tissue: 'vessel', show: cross, calm: true, groups: ['karenaren-zirkulazioa'] });
  }

  // ———— where the names point ————
  const on = (id: string, r: number, a: number, y: (r: number) => number) => (pts[id] = wrapAt(flat(r, a, y(r)), k));
  on('korion-plaka', 0.83, 2.5, (r) => thick(r) + 0.002);
  on('fetuaren-aurpegia', 0.84, 3.5, (r) => thick(r) + 0.002);
  on('karena-aterminoa', 1.053, 0.35, () => (floor(1) + thick(1)) / 2);
  pts.karena = pts['karena-aterminoa'];
  pts.amniosa = wrapAt((() => { const a = 0.5, p = flat(peel(a), a, 0); return [p[0], top(p[0], p[2]) + 0.07, p[2]] as V3; })(), k);
  {
    const s = TREE[0], p = s.pts[s.pts.length - 1];
    let best = p;
    for (const t of TREE) for (const q of t.pts) if (out(q[0], q[2]) > 0.7 && out(q[0], q[2]) < 0.78 && q[2] > 0.3 && q[0] > best[0]) best = q;
    pts['korioneko-odol-hodiak'] = wrapAt([best[0], top(best[0], best[2]) + 0.02, best[2]], k);
  }
  const cp = CORD[Math.round((CORD.length - 1) * 0.84)];
  pts.zilborrestea = [foot[0] + cp[0], foot[1] + cp[1] + R_CORD * 0.6, foot[2] + cp[2] + R_CORD * 0.8];
  const lobePt = (i: number, dx = 0, dz = 0): V3 => {
    const c = centre(LOBES[i] as never);
    return wrapAt([c[0] + dx, floor(Math.hypot(c[0], c[1])) - 0.088, c[1] + dz], k);
  };
  pts.kotiledoiak = lobePt(1);
  pts['amaren-aurpegia'] = lobePt(2);
  pts.erauzia = lobePt(TORN);
  {
    const l = LOBES[0], m: [number, number] = [(l[0][0] + l[1][0]) / 2, (l[0][1] + l[1][1]) / 2];
    pts['dezidua-basala'] = wrapAt([m[0], floor(0.3) - 0.001, m[1]], k);
  }
  const c5 = centre(LOBES[6] as never);
  pts['arteria-espiralak'] = wrapAt([c5[0], -0.3, c5[1]], 1);
  {
    const l = LOBES[3], c = centre(l as never), b = [(l[0][0] + l[1][0]) / 2, (l[0][1] + l[1][1]) / 2];
    pts['endometrio-zainak'] = wrapAt([lerp(b[0], c[0], 0.3), -0.3, lerp(b[1], c[1], 0.3)], 1);
  }
  pts.umetokia = wombAt(0.02, OPEN, WALL * 0.5);
  return { items, pts };
}
