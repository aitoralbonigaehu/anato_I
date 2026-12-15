import { add, cross, dot, len, mul, norm, sub, type V3 } from '@/lib/three-d/math';
import { blob, curve3, merge, tube, type Mesh } from '@/lib/three-d/mesh';
import { cachedMesh } from '@/lib/three-d/mesh-cache';
import type { Item3 } from '@/lib/three-d/scene';
import { mixHex } from '@/components/scenes/week10/model3d';
import { LC } from './lung-model';

/**
 * Topic 14, stage 26 (the notes' "ARNAS APARATUA", from week 16 on): the end of the airway.
 *
 * A tertiary bronchus, still with cartilage, divides down to the terminal bronchioles, which have none. From one of
 * them grow the respiratory bronchioles (16–28 weeks), from these the terminal sacs (28–36), and round the sacs the
 * capillaries of the splanchnic mesoderm (36). One sac is then sliced open from the front, so its wall is seen both
 * from inside and in section: type I and type II cells, surfactant, the wall thinning with the capillaries pushing in,
 * and the fluid of birth leaving. Everything is opaque and appears by growing from what it comes from.
 *
 * Frame: the lungs' (x = left, y = cranial, z = ventral).
 */
export interface AcinusPose {
  /** Respiratory bronchioles grown from the terminal one (16–28 weeks). */
  resp: number;
  /** Terminal sacs at their ends (28–36 weeks). */
  sacs: number;
  /** Capillaries spread round the sacs (36 weeks). */
  caps: number;
  /** The front sac sliced open, down to just in front of its middle. */
  open: number;
  /** Surfactant: granules in the type II cells, then a film over the wall (month 7 on). */
  surf: number;
  /** Maturation: thinner type I cells, capillaries pushing into the alveoli (36 weeks → 2–3 years). */
  mature: number;
  /** Birth: 0–0.3 the fluid fills the alveolus, 0.45–1 it leaves through the wall; the surfactant stays. */
  fluid: number;
}
export const AP0: AcinusPose = { resp: 0, sacs: 0, caps: 0, open: 0, surf: 0, mature: 0, fluid: 0 };
export interface AcinusOpts {
  dim?: { ids: readonly string[]; k: number } | null;
}

export const AC = { sac: '#f0a9b4', wall: '#f7cdb9', one: '#fbe3ec', line: '#c987a6', nucleus: '#d58fb2', two: '#b8407a', mucus: '#cfd58a', lumen: '#8d1a26', fluid: '#6fbdf2' } as const;

const cl = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const mixP = (a: V3, b: V3, k: number): V3 => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
const ss = (a: number, b: number, x: number) => {
  const u = cl((x - a) / (b - a));
  return u * u * (3 - 2 * u);
};
const q = (v: number) => Math.round(cl(v) * 250) / 250;
const darker = (c: string) => mixHex(c, '#000000', 0.5);

// ———————————————————————————— the airway ————————————————————————————

const FORK: V3 = [0, 0.75, 0];
const pipe = (keys: V3[], r0: number, r1: number, n = 14, sides = 20) => tube(curve3(keys, n), { radius: (u) => lerp(r0, r1, u), ref: [0.2, 0, 1], sides, capStart: true, capEnd: true });

const BRONCHUS: V3[] = [[-0.34, 3.5, -0.22], [-0.3, 3.1, -0.16], [-0.22, 2.72, -0.1]];
const SMALLER: [V3[], number, number][] = [
  [[[-0.22, 2.72, -0.1], [-0.06, 2.42, -0.04], [0, 2.1, 0]], 0.17, 0.125],
  [[[-0.22, 2.72, -0.1], [-0.56, 2.46, -0.18], [-0.82, 2.14, -0.24]], 0.16, 0.12],
];
/** The terminal bronchioles: the one that is followed first. */
const TERMINAL: [V3[], number, number][] = [
  [[[0, 2.1, 0], [0.01, 1.5, 0.01], FORK], 0.115, 0.1],
  [[[0, 2.1, 0], [0.36, 1.82, -0.1], [0.6, 1.4, -0.18]], 0.11, 0.092],
  [[[-0.82, 2.14, -0.24], [-0.78, 1.76, -0.26], [-0.6, 1.4, -0.26]], 0.11, 0.092],
  [[[-0.82, 2.14, -0.24], [-1.12, 1.88, -0.3], [-1.28, 1.48, -0.34]], 0.11, 0.092],
];

/** Cartilage plates, half sunk in the bronchus's wall. */
const plates = () => {
  const path = curve3(BRONCHUS, 25);
  return merge([0.12, 0.34, 0.56, 0.78].flatMap((u, i) => [0, 1, 2].map((k) => {
    const p = path[Math.round(u * 24)], a = k * 2.09 + i * 0.75, d: V3 = norm([Math.sin(a), 0.12, Math.cos(a)]);
    return blob({ center: add(p, mul(d, 0.2)), radii: [0.115, 0.062, 0.035], axes: frame(d), rings: 8, sides: 12 });
  })));
};

/** Axes with the third along n (right-handed). */
function frame(n: V3): [V3, V3, V3] {
  const a = norm(cross(Math.abs(n[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0], n));
  return [a, cross(n, a), n];
}

/** The respiratory bronchioles and the cluster of sacs at the end of each; the middle one ends in the sac that is opened. */
const RB: { keys: V3[]; d: V3 }[] = [
  { keys: [FORK, [-0.34, 0.56, 0.02], [-0.72, 0.2, 0.04]], d: norm([-0.72, -0.68, 0.1]) },
  { keys: [FORK, [0.34, 0.56, 0.02], [0.72, 0.2, 0.04]], d: norm([0.72, -0.68, 0.1]) },
  { keys: [FORK, [0, 0.4, 0.03], [0, -0.04, 0.1]], d: norm([0, -1, 0.12]) },
];
const RB_PATH = RB.map((r) => curve3(r.keys, 25));
const BUDS: [number, number, number][] = [[0.42, 1, 0.3], [0.62, -1, 0.5], [0.8, 1, -0.2]];

// ———————————————————————————— the sacs ————————————————————————————

const R = 0.3;
/** The opened sac: its middle and the way it looks. */
export const HERO: V3 = [0.02, -0.34, 0.44];
const N: V3 = norm([0.08, 0.14, 1]);
const [E1, E2] = frame(N);
const onPlane = (c: number, r: number, a: number): V3 => add(HERO, add(mul(N, c), add(mul(E1, r * Math.cos(a)), mul(E2, r * Math.sin(a)))));

interface Sac { c: V3; r: number; from: V3; lag: number; side: number }
const SACS: Sac[] = (() => {
  const out: Sac[] = [];
  RB.forEach((rb, i) => {
    const end = RB_PATH[i][24];
    const hub = i === 2 ? add(HERO, mul(N, -0.3)) : add(end, mul(rb.d, 0.3));
    for (let k = 0; k < 22; k++) {
      const y = 1 - (2 * (k + 0.5)) / 22, a = k * 2.39996 + i, s = Math.sqrt(1 - y * y);
      const d: V3 = [s * Math.cos(a), y, s * Math.sin(a)], r = 0.162 + 0.02 * Math.sin(k * 5.1 + i);
      const c = add(hub, mul(d, 0.27));
      if (len(sub(c, end)) < 0.13) continue;
      if (i === 2 && len(sub(c, HERO)) < R + 0.86 * r) continue;
      out.push({ c, r, from: end, lag: 0.25 * cl(len(sub(c, end)) / 0.7), side: i });
    }
  });
  return out;
})();

// ———————————————————————————— nets on a sphere (capillaries, the cells' borders) ————————————————————————————

type Edge = [V3, V3];
/** The dual of an icosphere: a net of hexagons (and 12 pentagons) with three branches at every corner. */
function net(split: boolean, turn: number): { corners: V3[]; edges: Edge[]; cells: V3[] } {
  const g = (1 + Math.sqrt(5)) / 2;
  let v: V3[] = ([[-1, g, 0], [1, g, 0], [-1, -g, 0], [1, -g, 0], [0, -1, g], [0, 1, g], [0, -1, -g], [0, 1, -g], [g, 0, -1], [g, 0, 1], [-g, 0, -1], [-g, 0, 1]] as V3[]).map(norm);
  let f: number[][] = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]];
  if (split) {
    const mid = new Map<string, number>();
    const m = (a: number, b: number) => {
      const k = a < b ? `${a},${b}` : `${b},${a}`;
      if (!mid.has(k)) mid.set(k, v.push(norm(add(v[a], v[b]))) - 1);
      return mid.get(k)!;
    };
    f = f.flatMap(([a, b, c]) => {
      const x = m(a, b), y = m(b, c), z = m(c, a);
      return [[a, x, z], [b, y, x], [c, z, y], [x, y, z]];
    });
  }
  const s = Math.sin(turn), c = Math.cos(turn);
  v = v.map(([x, y, z]) => norm([x * c - y * s, (x * s + y * c) * c - z * s, (x * s + y * c) * s + z * c]));
  const corners = f.map(([a, b, d]) => norm(add(v[a], add(v[b], v[d]))));
  const by = new Map<string, number>(), edges: Edge[] = [];
  f.forEach((t, i) => t.forEach((a, k) => {
    const b = t[(k + 1) % 3], key = a < b ? `${a},${b}` : `${b},${a}`, o = by.get(key);
    if (o === undefined) by.set(key, i);
    else edges.push([corners[o], corners[i]]);
  }));
  return { corners, edges, cells: v };
}
const COARSE = net(false, 0.4), CAP = net(true, 0.35), CELL = net(true, 0.9);
const arc = ([a, b]: Edge, n: number): V3[] => Array.from({ length: n + 1 }, (_, i) => norm(mixP(a, b, i / n)));

/** A branch run a little past its two corners, so the three that meet there close over each other without caps. */
const past = ([a, b]: Edge, k: number): Edge => [norm(mixP(a, b, -k)), norm(mixP(b, a, -k))];

/** How near a direction is to a capillary of the opened sac (in the sac's radius units, squared). */
function nearCap(d: V3): number {
  let m = 9;
  for (const [a, b] of CAP.edges) {
    const e = sub(b, a), u = cl(dot(sub(d, a), e) / dot(e, e)), p = add(a, mul(e, u)), w = sub(d, p);
    m = Math.min(m, dot(w, w));
  }
  return m;
}

/** How much a capillary pushes the wall in, by direction (0..1): made once on a latitude–longitude table and read from it. */
const TH = 72, PH = 144;
let pushes: Float32Array | null = null;
function push(d: V3): number {
  if (!pushes) {
    pushes = new Float32Array((TH + 1) * (PH + 1));
    for (let i = 0; i <= TH; i++)
      for (let j = 0; j <= PH; j++) {
        const t = (i / TH) * Math.PI, p = (j / PH) * 2 * Math.PI, v: V3 = [Math.sin(t) * Math.cos(p), Math.cos(t), Math.sin(t) * Math.sin(p)];
        // (Not where the airway opens.)
        pushes[i * (PH + 1) + j] = Math.exp(-nearCap(v) / 0.0105) * ss(0.97, 0.9, dot(v, MOUTH));
      }
  }
  const u = (Math.acos(Math.max(-1, Math.min(1, d[1]))) / Math.PI) * TH, w = ((Math.atan2(d[2], d[0]) / (2 * Math.PI) + 1) % 1) * PH;
  const i = Math.min(TH - 1, Math.floor(u)), j = Math.min(PH - 1, Math.floor(w)), g = (a: number, b: number) => pushes![a * (PH + 1) + b];
  return lerp(lerp(g(i, j), g(i, j + 1), w - j), lerp(g(i + 1, j), g(i + 1, j + 1), w - j), u - i);
}

// ———————————————————————————— the opened sac ————————————————————————————

interface Wall { cut: number; inner: number; epi: number; capR: number; cap: number; bump: number }
const wallOf = (open: number, mature: number): Wall => {
  const epi = lerp(0.019, 0.007, mature), meso = lerp(0.034, 0.014, mature), cap = lerp(0.021, 0.026, mature), capR = lerp(R + 0.008, R - 0.016, mature);
  const inner = R - meso - epi;
  return { cut: lerp(R + 0.045, 0.045, open), inner, epi, cap, capR, bump: Math.max(0, inner - (capR - cap - epi)) };
};
const MOUTH: V3 = norm([0, 0.78, -0.62]);
const bulge = (w: Wall, d: V3) => (w.bump > 0.0005 ? w.bump * push(d) : 0);
/** The lumen's radius along a direction, where the epithelium's surface is. */
const rho = (w: Wall, d: V3) => w.inner - bulge(w, d);

/** Where the plane at height `h` over the middle meets the lumen's wall, at angle `a`: the radius in that plane. */
function rimAt(w: Wall, h: number, a: number): number {
  let r = w.inner;
  for (let i = 0; i < 3; i++) {
    const p = Math.sqrt(Math.max(1e-6, r * r - h * h)), d = norm(sub(onPlane(h, p, a), HERO));
    r = rho(w, d);
  }
  return Math.sqrt(Math.max(1e-6, r * r - h * h));
}

const M = 72;
/** Rows of points closed round, as a surface whose front looks towards (1) or away from (−1) the sac's middle, or along N. */
function skin(rows: V3[][], facing: 'in' | 'out' | 'front'): Mesh {
  const pos: number[] = [], nrm: number[] = [], uv: number[] = [], idx: number[] = [], n = rows[0].length;
  rows.forEach((row, i) => row.forEach((p, j) => { pos.push(p[0], p[1], p[2]); nrm.push(0, 0, 0); uv.push(i / (rows.length - 1), j / n); }));
  const P = (k: number): V3 => [pos[k * 3], pos[k * 3 + 1], pos[k * 3 + 2]];
  for (let i = 0; i + 1 < rows.length; i++)
    for (let j = 0; j < n; j++) {
      const a = i * n + j, b = i * n + ((j + 1) % n), c = a + n, d = b + n;
      for (const t of [[a, b, d], [a, d, c]]) {
        const A = P(t[0]), f = cross(sub(P(t[1]), A), sub(P(t[2]), A));
        if (dot(f, f) < 1e-18) continue;
        const want = facing === 'front' ? N : mul(sub(A, HERO), facing === 'out' ? 1 : -1), k = dot(f, want) >= 0 ? 1 : -1;
        idx.push(t[0], ...(k > 0 ? [t[1], t[2]] : [t[2], t[1]]));
        for (const v of t) for (let x = 0; x < 3; x++) nrm[v * 3 + x] += f[x] * k;
      }
    }
  for (let i = 0; i < nrm.length; i += 3) {
    const l = Math.hypot(nrm[i], nrm[i + 1], nrm[i + 2]) || 1;
    for (let x = 0; x < 3; x++) nrm[i + x] /= l;
  }
  // A row drawn together in one point shares one normal.
  for (const r of [0, rows.length - 1])
    if (len(sub(rows[r][0], rows[r][1])) < 1e-6) {
      const s = [0, 1, 2].map((x) => rows[r].reduce((a, _, j) => a + nrm[(r * n + j) * 3 + x], 0)), l = Math.hypot(s[0], s[1], s[2]) || 1;
      rows[r].forEach((_, j) => s.forEach((v, x) => { nrm[(r * n + j) * 3 + x] = v / l; }));
    }
  return { pos: new Float32Array(pos), nrm: new Float32Array(nrm), uv: new Float32Array(uv), idx: new Uint32Array(idx) };
}
const ring = (f: (a: number) => V3, n = M) => Array.from({ length: n }, (_, j) => f((j / n) * 2 * Math.PI));

/** A bowl below the plane at `h`: radius by direction, from its rim round to its back. */
function bowl(h: number, rad: (d: V3) => number, rim: (a: number) => number, facing: 'in' | 'out', rows = 34): Mesh {
  const out: V3[][] = [ring((a) => onPlane(h, rim(a), a))];
  const t0 = Math.acos(Math.max(-1, Math.min(1, h / Math.hypot(h, rim(0)))));
  for (let i = 1; i <= rows; i++) {
    const t = lerp(t0, Math.PI, i / rows);
    out.push(ring((a) => {
      const d = add(mul(N, Math.cos(t)), mul(add(mul(E1, Math.cos(a)), mul(E2, Math.sin(a))), Math.sin(t)));
      return add(HERO, mul(d, rad(d)));
    }));
  }
  return skin(out, facing);
}

/** Type II cells: in the corners, between the flat ones; three stand near the rim, seen from the side. */
const TWO: V3[] = [[0.72, 0.2], [2.35, 0.14], [4.4, 0.18], [1.5, 0.75], [3.2, 0.8], [5.3, 0.72], [0.1, 1.05], [4.0, 1.2]].map(([a, t]) => {
  const p = norm(add(mul(N, -Math.sin(t)), mul(add(mul(E1, Math.cos(a)), mul(E2, Math.sin(a))), Math.cos(t))));
  return CELL.corners.reduce((b, c) => (dot(c, p) > dot(b, p) ? c : b));
});

export function acinusModel(pose: AcinusPose, _o: AcinusOpts = {}) {
  void _o;
  const s = Object.fromEntries(Object.entries(pose).map(([k, v]) => [k, q(v)])) as unknown as AcinusPose;
  const items: Item3[] = [];
  const pts: Record<string, V3> = {};
  const put = (key: string, id: string | undefined, mesh: Mesh, color: string, tissue: Item3['tissue'], more: Partial<Item3> = {}) => {
    if (mesh.idx.length) items.push({ key: `ac-${key}`, id, mesh, color, deep: darker(color), tissue, ...more });
  };

  // ———— the bronchus, with cartilage; the bronchioles, without ————
  put('bronchus', 'bronkio-segmentarioak', cachedMesh('ac-br', [], () => merge([pipe(BRONCHUS, 0.2, 0.19, 18, 28), ...SMALLER.map(([k, a, b]) => pipe(k, a, b, 14, 24))])), LC.resp, 'epithelium');
  put('plates', 'kartilago-eraztunak', cachedMesh('ac-pl', [], plates), LC.cartilage, 'cartilage');
  put('terminal', 'bukaerazko-bronkioloa', cachedMesh('ac-tb', [], () => merge(TERMINAL.map(([k, a, b]) => pipe(k, a, b, 18, 24)))), mixHex(LC.resp, '#ffffff', 0.14), 'epithelium');
  pts['bronkio-segmentarioak'] = [-0.12, 2.5, 0.12];
  pts['kartilago-eraztunak'] = [-0.2, 3.05, 0.05];
  pts['bukaerazko-bronkioloa'] = [0.01, 1.36, 0.1];

  // ———— the respiratory bronchioles: grown out of its end, with the first alveoli on their walls ————
  if (s.resp > 0.02) {
    put('resp', 'arnas-bronkioloak', cachedMesh('ac-rb', [s.resp], () => merge(RB_PATH.flatMap((path) => {
      const n = Math.max(2, Math.round(24 * s.resp)), cut = curve3(path.slice(0, n + 1), 18);
      const out = [tube(cut, { radius: (u) => lerp(0.098, 0.076, u * s.resp), ref: [0.2, 0, 1], sides: 16, capStart: true, capEnd: true })];
      for (const [u, e, z] of BUDS) {
        const k = ss(u, u + 0.2, s.resp * 1.2);
        if (k < 0.05) continue;
        const i = Math.round(u * 24), t = norm(sub(path[Math.min(24, i + 1)], path[i - 1])), d = norm(add(mul(norm(cross(t, [0, 0, 1])), e), [0, 0, z]));
        out.push(blob({ center: add(path[i], mul(d, 0.074)), radii: [0.07 * k, 0.07 * k, 0.07 * k], rings: 9, sides: 12 }));
      }
      return out;
    }))), mixHex(LC.resp, '#ffffff', 0.36), 'epithelium');
    pts['arnas-bronkioloak'] = add(RB_PATH[1][9], [0, 0, 0.085]);
  }

  // ———— the terminal sacs, blown out of the bronchioles' ends ————
  const grown = (c: Sac) => ss(c.lag, c.lag + 0.75, s.sacs);
  const heroK = ss(0.2, 1, s.sacs), w = wallOf(s.open, s.mature), opened = s.open > 0.01 && heroK >= 1;
  // Once mature they are the alveoli.
  const sacId = s.mature > 0.5 ? 'albeoloak' : 'bukaerazko-zakuak', sacOf = { groups: [s.mature > 0.5 ? 'bukaerazko-zakuak' : 'albeoloak'] };
  if (s.sacs > 0.01) {
    put('sacs', sacId, cachedMesh('ac-sacs', [s.sacs], () => merge(SACS.flatMap((c) => {
      const k = grown(c);
      return k < 0.04 ? [] : [blob({ center: mixP(c.from, c.c, k), radii: [c.r * k, c.r * k, c.r * k], rings: 11, sides: 16 })];
    }))), AC.sac, 'epithelium', sacOf);
    if (!opened) {
      const c = mixP(RB_PATH[2][24], HERO, heroK), r = R * heroK;
      put('hero', sacId, cachedMesh('ac-hero', [s.sacs], () => blob({ center: c, radii: [r, r, r], rings: 28, sides: 40 })), AC.sac, 'epithelium', sacOf);
    }
    const front = (side: number) => SACS.filter((c) => c.side === side).reduce((a, b) => (b.c[2] > a.c[2] ? b : a));
    const L = front(1), k = grown(L);
    pts[sacId] = add(mixP(L.from, L.c, k), [0.02, -0.02, L.r * k]);
  }

  // ———— the opened sac: outside, cut face, flat cells inside ————
  if (opened) {
    const c = w.cut, outR = Math.sqrt(Math.max(0, R * R - c * c)), deep = c < w.inner - 0.004;
    put('shell', sacId, cachedMesh('ac-shell', [s.open], () => bowl(c, () => R, () => outR, 'out', 28)), AC.sac, 'epithelium', sacOf);
    if (!deep) put('face', undefined, cachedMesh('ac-face', [s.open], () => skin([ring((a) => onPlane(c, outR, a)), ring(() => onPlane(c, 0, 0))], 'front')), AC.wall, 'mesenchyme');
    else {
      const key = [s.open, s.mature];
      const rims = ring((a) => [rimAt(w, c, a), 0, 0]).map((p) => p[0]);
      const rim = (a: number) => rims[Math.round((a / (2 * Math.PI)) * M) % M];
      put('face', sacId, cachedMesh('ac-face2', key, () => skin([ring((a) => onPlane(c, outR, a)), ring((a) => onPlane(c, rim(a) + w.epi, a))], 'front')), AC.wall, 'mesenchyme', sacOf);
      // On the wall's cut face, between two capillaries.
      const gaps = CUTS(w).map((x) => x.a), free = [0.5, 0.35, 0.65, 0.2, 0.8, 0.05, -0.1].reduce((b, a) => { const d = (v: number) => Math.min(...gaps.map((g) => Math.abs(Math.atan2(Math.sin(v - g), Math.cos(v - g))))); return d(a) > d(b) + 0.03 ? a : b; });
      pts[sacId] = onPlane(c, (outR + rim((free + 2 * Math.PI) % (2 * Math.PI)) + w.epi) / 2, free);
      put('one', 'pneumozitoak-1', cachedMesh('ac-one', key, () => merge([
        skin([ring((a) => onPlane(c, rim(a) + w.epi, a)), ring((a) => onPlane(c, rim(a), a))], 'front'),
        bowl(c, (d) => rho(w, d), rim, 'in'),
      ])), AC.one, 'epithelium', { groups: ['pneumozitoak'] });
      const seen = (d: V3, m = 0) => dot(d, N) * w.inner < c - m;
      put('borders', undefined, cachedMesh('ac-borders', key, () => merge(CELL.edges.flatMap((e) => {
        const l = arc(e, 4).filter((d) => seen(d, 0.004)).map((d) => add(HERO, mul(d, rho(w, d))));
        return l.length < 2 ? [] : [tube(l, { radius: () => 0.0026, ref: N, sides: 5 })];
      }))), AC.line, 'epithelium', { outline: false });
      const flat = lerp(0.0125, 0.006, s.mature);
      put('nuclei', 'pneumozitoak-1', cachedMesh('ac-nuclei', key, () => merge(CELL.cells.filter((d) => seen(d, 0.03) && dot(d, MOUTH) < 0.86).map((d) => blob({ center: add(HERO, mul(d, rho(w, d))), radii: [0.026, 0.019, flat], axes: frame(d), rings: 6, sides: 12 })))), AC.nucleus, 'epithelium', { groups: ['pneumozitoak'], outline: false });
      // Where the respiratory bronchiole opens into it.
      const lip = rho(w, MOUTH), [m1, m2] = frame(MOUTH), disc = (r: number, up: number) => ring((a) => add(HERO, add(mul(MOUTH, lip - up), mul(add(mul(m1, Math.cos(a)), mul(m2, Math.sin(a))), r))), 28);
      put('lip', 'arnas-bronkioloak', cachedMesh('ac-lip', key, () => { const l = disc(0.062, 0.006); return tube([...l, l[0], l[1]], { radius: () => 0.011, ref: MOUTH, sides: 10 }); }), mixHex(LC.resp, '#ffffff', 0.36), 'epithelium');
      pts['arnas-bronkioloak'] = add(disc(0.062, 0.006).reduce((a, p) => (p[0] > a[0] ? p : a)), mul(N, 0.01));
      put('mouth', undefined, cachedMesh('ac-mouth', key, () => skin([disc(0.062, 0.007), disc(0, 0.007)], 'in')), '#173a52', 'epithelium', { outline: false });

      // Type II cells: round, standing into the lumen; their granules are the surfactant.
      const two = TWO.filter((d) => seen(d, 0.012)), seat = (d: V3) => add(HERO, mul(d, rho(w, d) - 0.014));
      put('two', 'pneumozitoak-2', cachedMesh('ac-two', key, () => merge(two.map((d) => blob({ center: seat(d), radii: [0.035, 0.035, 0.031], axes: frame(d), shape: (v) => 1 - 0.1 * Math.abs(v[0] * v[1]) * 2, rings: 11, sides: 16 })))), AC.two, 'epithelium', { groups: ['pneumozitoak'] });
      if (s.surf > 0.52) {
        const g = ss(0.5, 0.72, s.surf), film = ss(0.66, 1, s.surf), at = film * Math.PI;
        put('granules', 'surfaktantea', cachedMesh('ac-gran', [...key, g], () => merge(two.flatMap((d) => {
          const [a, b] = frame(d);
          return [0, 1, 2, 3, 4, 5].map((i) => {
            const t = i * 1.047 + 0.3, u = norm(add(mul(d, -0.95), mul(add(mul(a, Math.cos(t)), mul(b, Math.sin(t))), i % 2 ? 0.85 : 0.5)));
            return blob({ center: add(seat(d), mul(u, 0.031)), radii: [0.0075 * g, 0.0075 * g, 0.0075 * g], rings: 5, sides: 6 });
          });
        }))), LC.surf, 'epithelium', { outline: false });
        // The film: along the cut edge it runs out from the type II cells until it lines the whole wall.
        const starts = two.filter((d) => dot(d, N) > -0.45).map((d) => Math.atan2(dot(d, E2), dot(d, E1)));
        const far = (a: number) => Math.min(...starts.map((b) => Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b)))));
        if (film > 0.01)
          put('film', 'surfaktantea', cachedMesh('ac-film', [...key, film], () => {
            const l = (r: number) => ring((a) => onPlane(c + 0.0012, rim(a) - r * (far(a) <= at ? 1 : 0), a));
            return skin([l(0), l(0.0085)], 'front');
          }), LC.surf, 'epithelium', { outline: false });
        if (film > 0.01) put('coat', undefined, cachedMesh('ac-coat', key, () => bowl(c - 0.001, (d) => rho(w, d) - 0.004, (a) => rim(a) - 0.004, 'in', 14)), LC.surf, 'membrane', { opacity: 0.2 * film, outline: false });
        const a = starts[1] + 0.5;
        pts.surfaktantea = onPlane(c + 0.002, rim(a) - 0.004, a);
      }

      // ———— birth: the fluid, then its way out through the wall into the capillaries; the mucus goes up the airway ————
      const go = cl((s.fluid - 0.42) / 0.5);
      if (s.fluid > 0.01 && go < 1) {
        const top = c - 0.012, low = -0.8 * w.inner;
        const h = go === 0 ? lerp(low, top, ss(0, 0.3, s.fluid)) : lerp(top, low, ss(0, 1, go));
        // The last pool contracts as the droplets leave. Keep the meniscus and its anchor on it.
        const pool = 1 - ss(0.42, 1, go);
        put('fluid', 'albeoloetako-likidoa', cachedMesh('ac-fluid', [...key, s.fluid], () => {
          const f = (k: number, up: number) => ring((a) => onPlane(h + up * pool, (rimAt(w, h, a) - 0.003) * k * pool, a));
          return skin([f(1, 0), f(0.9, 0.003), f(0.5, 0.005), f(0, 0.006)], 'front');
        }), AC.fluid, 'membrane', { outline: false });
        pts['albeoloetako-likidoa'] = onPlane(h + 0.006 * pool, 0.05 * pool, 3.6);
        if (go > 0) {
          put('leaving', 'albeoloetako-likidoa', cachedMesh('ac-leave', [...key, s.fluid], () => merge(CUTS(w).flatMap((x, i) => [0, 1, 2].flatMap((j) => {
            const u = (go * 2.4 + i * 0.37 + j / 3) % 1, size = 0.013 * Math.sin(Math.PI * u) * ss(0, 0.1, go) * ss(1, 0.9, go);
            return size < 0.001 ? [] : [blob({ center: onPlane(c + 0.004, lerp(rim(x.a < 0 ? x.a + 2 * Math.PI : x.a) - 0.02, x.r, u), x.a), radii: [size, size, size], rings: 6, sides: 8 })];
          })))), AC.fluid, 'membrane', { outline: false });
          put('mucus', undefined, cachedMesh('ac-mucus', [...key, s.fluid], () => merge([0, 1, 2, 3, 4].flatMap((j) => {
            const u = cl(go * 1.5 - j * 0.1), p = mixP(onPlane(Math.min(c - 0.01, h + 0.012), 0.05 * j - 0.1, 0.4), add(HERO, mul(MOUTH, lip - 0.01)), ss(0, 1, u)), size = 0.017 * ss(0, 0.12, u) * ss(1, 0.9, u);
            return size < 0.002 ? [] : [blob({ center: p, radii: [size * 1.3, size, size], rings: 8, sides: 12 })];
          }))), AC.mucus, 'membrane', { outline: false });
        }
      }
      const one = CELL.cells.filter((d) => seen(d, 0.06) && dot(d, N) > -0.8 && dot(d, MOUTH) < 0.6 && two.every((t) => dot(t, d) < 0.95)).reduce((x, d) => (dot(d, E1) > dot(x, E1) ? d : x));
      pts['pneumozitoak-1'] = add(HERO, mul(one, rho(w, one) - flat));
      const t2 = two.reduce((x, d) => (dot(d, E2) > dot(x, E2) && dot(d, N) > -0.5 ? d : x));
      pts['pneumozitoak-2'] = add(seat(t2), mul(norm(sub(N, mul(t2, 0.5))), 0.03));
      pts.pneumozitoak = pts['pneumozitoak-1'];
    }
  }

  // ———— the capillaries: a net spread over the sacs from the bronchioles down ————
  if (s.caps > 0.01 && s.sacs > 0.9) {
    const reach = lerp(0.35, -1.15, s.caps), here = (p: V3) => ss(reach - 0.02, reach + 0.2, p[1]);
    put('caps', 'kapilarrak', cachedMesh('ac-caps', [s.caps], () => merge(BRANCHES().flatMap((l) => {
      const k = here(l[1]);
      return k < 0.06 ? [] : [tube(l, { radius: () => 0.0165 * k, ref: [0.3, 0.2, 1], sides: 6 })];
    }))), LC.capO2, 'vessel');
    put('hcaps', 'kapilarrak', cachedMesh('ac-hcaps', [s.caps, s.open, s.mature], () => merge(CAP.edges.flatMap((e) => {
      // Cut where the plane crosses it: the part in front is gone, the end is flat (its section is drawn on the face).
      const h = (d: V3) => dot(d, N) * w.capR - w.cut, f = past(e, 0.05), [a, b] = h(f[0]) < h(f[1]) ? f : [f[1], f[0]];
      if (h(a) >= 0 || dot(norm(mixP(a, b, 0.5)), MOUTH) > 0.9) return [];
      const cut = h(b) > 0, l = arc([a, cut ? norm(mixP(a, b, h(a) / (h(a) - h(b)))) : b], 4).map((d) => add(HERO, mul(d, w.capR))), k = here(l[0]);
      return k < 0.06 || len(sub(l[0], l[4])) < 0.004 ? [] : [tube(l, { radius: () => w.cap * k, ref: [0.3, 0.2, 1], sides: 9 })];
    }))), LC.capO2, 'vessel');
    const L = SACS.filter((c) => c.side === 0).reduce((a, b) => (b.c[2] > a.c[2] ? b : a));
    const best = COARSE.corners.reduce((a, d) => (d[2] > a[2] ? d : a));
    pts.kapilarrak = add(L.c, mul(best, L.r + 0.02));
    if (opened && w.cut < w.inner - 0.004) {
      const cuts = CUTS(w), round = (r: number, up: number) => merge(cuts.map((x) => {
        const o = (k: number) => Array.from({ length: 18 }, (_, j) => {
          const t = (j / 18) * 2 * Math.PI, p = onPlane(w.cut + up, x.r, x.a);
          return add(p, mul(add(mul(E1, Math.cos(t)), mul(E2, Math.sin(t))), r * k));
        });
        return skin([o(1), o(0)], 'front');
      }));
      put('cut', 'kapilarrak', cachedMesh('ac-cut', [s.open, s.mature], () => round(w.cap + 0.001, 0.0022)), LC.capO2, 'vessel', { outline: false });
      put('cutIn', undefined, cachedMesh('ac-cutin', [s.open, s.mature], () => round(w.cap * 0.62, 0.003)), AC.lumen, 'vessel', { outline: false });
      const x = cuts.reduce((b, v) => (Math.cos(v.a - 3.5) > Math.cos(b.a - 3.5) ? v : b));
      pts.kapilarrak = onPlane(w.cut + 0.004, x.r, x.a);
    }
  }
  return { items, pts };
}

/** The branches of the other sacs' nets on the clusters' outside: each runs on until it dips between two sacs. Made once. */
let branches: V3[][] | null = null;
const BRANCHES = () => (branches ??= SACS.flatMap((c, i) => COARSE.edges.flatMap((e) => {
  const l = arc(past(e, 0.04), 6).map((d) => add(c.c, mul(d, c.r + 0.004))).filter((p) => len(sub(p, HERO)) > R + 0.002 && SACS.every((o, j) => j === i || len(sub(p, o.c)) > o.r - 0.012));
  return l.length < 3 ? [] : [[l[0], l[l.length >> 1], l[l.length - 1]]];
})));

/** Where the cut plane crosses the opened sac's capillaries: angle and radius in the plane. */
function CUTS(w: Wall): { a: number; r: number }[] {
  const out: { a: number; r: number }[] = [];
  for (const [a, b] of CAP.edges) {
    const h = (d: V3) => dot(d, N) * w.capR - w.cut;
    if (h(a) * h(b) >= 0) continue;
    const k = h(a) / (h(a) - h(b)), p = mul(norm(mixP(a, b, k)), w.capR);
    out.push({ a: Math.atan2(dot(p, E2), dot(p, E1)), r: Math.hypot(dot(p, E1), dot(p, E2)) });
  }
  return out.filter((x, i) => out.findIndex((y) => Math.abs(Math.atan2(Math.sin(x.a - y.a), Math.cos(x.a - y.a))) < 0.14) === i);
}
