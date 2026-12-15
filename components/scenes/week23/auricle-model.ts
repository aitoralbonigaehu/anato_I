import { fieldSurface } from '@/lib/three-d/field-surface';
import type { V3 } from '@/lib/three-d/math';
import { curve3 } from '@/lib/three-d/mesh';
import { cachedMesh } from '@/lib/three-d/mesh-cache';
import { polygon2 } from '@/lib/three-d/sdf';
import type { Item3 } from '@/lib/three-d/scene';
import { mixHex } from '@/components/scenes/week10/model3d';
import { clamp01, ell, lerp, len, onPlane, putter, q, ss, type Basis, type Dim } from './kit';
import { C23 } from './tones';

/**
 * Topic 21 (the ear), 4.1: the auricle forming, on the RIGHT side of the head and neck, seen from the side.
 *
 * At first the first pharyngeal cleft runs between arch I (above, orange) and arch II (below, blue); six hillocks
 * rise on the arches' ectoderm round it, three on each (4.1/p3). `fold` (0..1) they grow, move and fold together
 * into the auricle, round the cleft's outer end (the external acoustic meatus's opening); `arch` keeps the
 * hillocks in their arches' colours; `vary` the auricle a little different (no two are the same).
 *
 * It is one skin all along (lib/three-d/field-surface.ts): a relief over the head's side whose height runs from the
 * arches and their cleft to the newborn's auricle (helix, antihelix, concha, tragus, antitragus, lobule). The
 * hillocks are swellings of that same relief, their tissue coloured where it travels to.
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

const ARCH_I = ell(0.35, 0.78, 2.0, 0.6);
const ARCH_II = ell(0.1, -0.64, 1.9, 0.56);
const MEATUS: [number, number] = [0.42, 0.06];

/** The six hillocks: where they rise (1–3 on arch I, front to back; 4–6 on arch II, back to front) and where they end. */
const HILLS: { from: [number, number]; to: [number, number]; r: number; arch: 'I' | 'II' }[] = [
  { from: [0.98, 0.42], to: [0.78, 0.04], r: 0.25, arch: 'I' },
  { from: [0.36, 0.46], to: [0.55, 0.58], r: 0.25, arch: 'I' },
  { from: [-0.28, 0.44], to: [-0.1, 1.28], r: 0.26, arch: 'I' },
  { from: [-0.34, -0.34], to: [-0.86, 0.62], r: 0.26, arch: 'II' },
  { from: [0.3, -0.36], to: [-0.4, 0.16], r: 0.25, arch: 'II' },
  { from: [0.94, -0.34], to: [0.2, -0.46], r: 0.25, arch: 'II' },
];
/** The grown auricle's outline (u, v), round the meatus. */
const line2 = (kps: [number, number][], n: number) => curve3(kps.map(([u, v]): V3 => [u, v, 0]), n).map((p): [number, number] => [p[0], p[1]]);
const OUT = line2([[0.94, -0.1], [0.95, 0.3], [0.82, 0.8], [0.45, 1.28], [-0.05, 1.5], [-0.56, 1.38], [-0.93, 0.98], [-1.04, 0.45], [-0.95, -0.12], [-0.72, -0.6], [-0.42, -1.0], [-0.08, -1.12], [0.22, -0.95], [0.5, -0.62], [0.8, -0.38], [0.94, -0.1]], 72).slice(0, -1);
const OUTLINE = polygon2(OUT);
const ANTIHELIX = line2([[0.08, -0.46], [-0.26, -0.38], [-0.5, -0.06], [-0.54, 0.38], [-0.38, 0.72], [-0.12, 0.98]], 18);
const CRUS = line2([[-0.4, 0.66], [-0.1, 0.7], [0.3, 0.76]], 8);
/** The helix's root, running from the rim's front end back into the bowl above the meatus. */
const ROOT = line2([[0.86, 0.42], [0.55, 0.36], [0.2, 0.32], [-0.06, 0.26]], 10);
const toLine = (l: [number, number][], u: number, v: number) => {
  let d = Infinity;
  for (let i = 1; i < l.length; i++) {
    const [ax, ay] = l[i - 1], dx = l[i][0] - ax, dy = l[i][1] - ay;
    const h = clamp01(((u - ax) * dx + (v - ay) * dy) / (dx * dx + dy * dy || 1));
    d = Math.min(d, len(u - ax - dx * h, v - ay - dy * h));
  }
  return d;
};
const gauss = (d: number, w: number) => Math.exp(-((d / w) ** 2));
const mound = (u: number, v: number, cu: number, cv: number, ru: number, rv: number) => Math.exp(-(((u - cu) / ru) ** 2) - ((v - cv) / rv) ** 2);

/** The head's side, falling away towards its rim. */
const ground = (u: number, v: number) => -0.5 * Math.pow(len((u - 0.05) / 2.5, (v - 0.12) / 2.1), 3);
/** The arches and the cleft between them, over the ground. */
const arches = (u: number, v: number) =>
  0.36 * ss(0, 0.5, -ARCH_I(u, v)) + 0.34 * ss(0, 0.46, -ARCH_II(u, v)) - 0.16 * gauss(v - 0.08, 0.11) * ss(2.2, 1.2, Math.abs(u - 0.1)) - 0.3 * gauss(len(u - MEATUS[0], v - MEATUS[1]), 0.15);
/** The newborn's auricle, over the ground. */
const auricle = (u: number, v: number) => {
  const s = OUTLINE(u, v);
  const front = ss(0.5, 0.98, u) * ss(0.75, 0.35, v);
  const low = ss(-0.55, -0.85, v);
  const lift = 0.34 * ss(0.05, -0.13, s) * (1 - 0.8 * front);
  const helix = 0.15 * gauss(s + 0.11, 0.085) * (1 - front) * (1 - 0.75 * low);
  const scapha = -0.1 * gauss(s + 0.28, 0.08) * (1 - front) * (1 - low);
  const anti = 0.17 * Math.max(gauss(toLine(ANTIHELIX, u, v), 0.12), 0.75 * gauss(toLine(CRUS, u, v), 0.1));
  const root = 0.16 * gauss(toLine(ROOT, u, v), 0.085) * ss(-0.1, 0.5, u);
  const bowl = -0.3 * ss(0.02, -0.2, s) * mound(u, v, 0.14, 0.02, 0.52, 0.4);
  const tragus = 0.3 * mound(u, v, 0.78, 0.03, 0.14, 0.2);
  const antitragus = 0.15 * mound(u, v, 0.22, -0.46, 0.15, 0.11);
  const lobe = 0.05 * mound(u, v, -0.14, -0.84, 0.26, 0.2);
  const hole = -0.42 * mound(u, v, MEATUS[0] + 0.04, MEATUS[1] - 0.02, 0.14, 0.19);
  return lift + helix + scapha + anti + root + bowl + tragus + antitragus + lobe + hole;
};

/** A disc's grid round the auricle's middle: rings close together where the relief is. */
const MID: [number, number] = [0.05, 0.12];
const NU = 168, NV = 92;
const chart = (a: number, r: number): [number, number] => {
  const k = r < 0.72 ? r * 0.86 : 0.6192 + ((r - 0.72) / 0.28) * 0.3808;
  return [MID[0] + 2.5 * k * Math.cos(2 * Math.PI * a), MID[1] + 2.1 * k * Math.sin(2 * Math.PI * a)];
};
const inMeatus = (u: number, v: number) => 0.2 - ell(MEATUS[0] + 0.03, MEATUS[1], 0.13, 0.17)(u, v) * 3;
const SKIN = C23.skin;
const T_I = mixHex(SKIN, C23.archI, 0.72), T_II = mixHex(SKIN, C23.archII, 0.72), T_CLEFT = mixHex(SKIN, C23.ecto, 0.45);
const GRID = { nu: NU, nv: NV, chart, wrapU: true, poleV0: true, flip: true } as const;
/** The same skin with the embryo's regions, then with the auricle's. */
let surfs: { young: ReturnType<typeof fieldSurface>; grown: ReturnType<typeof fieldSurface>; e: Float32Array; a: Float32Array; g: Float32Array } | null = null;
const surfaces = () => {
  if (surfs) return surfs;
  const young = fieldSurface({
    ...GRID,
    key: 'au23-young',
    regions: [
      { name: 'skin', weight: () => 0.06 },
      { name: 'arch1', weight: (u, v) => -ARCH_I(u, v) },
      { name: 'arch2', weight: (u, v) => -ARCH_II(u, v) },
      { name: 'cleft', weight: (u, v) => 0.2 - len(v - 0.08, Math.max(0, Math.abs(u - 0.1) - 1.5)) },
      { name: 'meatus', weight: inMeatus },
    ],
    colors: { skin: SKIN, arch1: T_I, arch2: T_II, cleft: T_CLEFT, meatus: '#7a4a3c' },
    soft: 0.05,
  });
  const grown = fieldSurface({
    ...GRID,
    key: 'au23-grown',
    regions: [
      { name: 'skin', weight: () => 0 },
      { name: 'body', weight: (u, v) => 0.03 - OUTLINE(u, v) },
      { name: 'meatus', weight: (u, v) => inMeatus(u, v) + 0.25 },
    ],
    colors: { skin: SKIN, body: SKIN, meatus: '#7a4a3c' },
    soft: 0.05,
  });
  const n = young.n;
  const e = new Float32Array(n), a = new Float32Array(n), g = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const u = young.material[i * 2], v = young.material[i * 2 + 1];
    e[i] = arches(u, v);
    a[i] = auricle(u, v);
    g[i] = ground(u, v);
  }
  return (surfs = { young, grown, e, a, g });
};

export function auricleModel(pose: AuriclePose, o: AuricleOpts) {
  const items: Item3[] = [];
  const pts: Record<string, V3> = {};
  const put = putter(items, o.dim, 'skin');
  const hill = q(clamp01(pose.hill), 20);
  const fold = q(ss(0, 1, clamp01(pose.fold)), 20);
  const arch = clamp01(pose.arch);
  const vary = q(clamp01(pose.vary), 12);

  // The hillocks now: they travel while they swell, and sink into the auricle's own relief at the end.
  const go = ss(0.05, 0.9, fold);
  const hills = HILLS.map((h) => ({
    ...h,
    u: lerp(h.from[0], h.to[0], go),
    v: lerp(h.from[1], h.to[1], go),
    h: 0.24 * hill * (1 + 0.35 * Math.sin(Math.PI * go)) * (1 - ss(0.45, 1, fold)),
    k: 1 / (h.r * (1 + 0.15 * Math.sin(Math.PI * go))) ** 2,
  }));
  const swell = (u: number, v: number) => {
    if (!hill || fold === 1) return 0;
    let s = 0;
    for (const h of hills) {
      const a = u - h.u, b = v - h.v;
      s += h.h * Math.exp(-1.5 * (a * a + b * b) * h.k);
    }
    return s;
  };
  const eK = 1 - ss(0.05, 0.75, fold), aK = ss(0.25, 1, fold);
  // Another auricle: taller, narrower, its lobule longer; the head round it stays.
  const alter = (u: number, v: number): [number, number] => {
    const near = vary * ss(1.9, 1.2, len((u - MEATUS[0] + 0.35) * 1.15, v - 0.2));
    return [u - (u - MEATUS[0]) * 0.1 * near, v + (v - MEATUS[1]) * 0.12 * near - 0.06 * near * ss(-0.4, -0.9, v)];
  };
  const height = (u: number, v: number) => ground(u, v) + (eK ? eK * arches(u, v) : 0) + (aK ? aK * auricle(u, v) : 0) + swell(u, v);
  const on = (u: number, v: number, up = 0.01): V3 => {
    const [x, y] = alter(u, v);
    return P(x, y, height(u, v) + up);
  };

  const S = surfaces();
  const young = fold < 0.5;
  const parts = (young ? S.young : S.grown).build([hill, fold, vary], (u, v, out, at, i) => {
    const w = S.g[i] + eK * S.e[i] + aK * S.a[i] + swell(u, v);
    const xy = vary > 0 ? alter(u, v) : null;
    out[at] = -w;
    out[at + 1] = xy ? xy[1] : v;
    out[at + 2] = xy ? xy[0] : u;
  });
  const tone = 1 - ss(0.08, 0.48, fold);
  const hole = mixHex(T_CLEFT, '#7a4a3c', 0.35 + 0.65 * ss(0, 0.6, fold));
  put('skin', 'azaleko-ektodermoa', parts.skin, SKIN, C23.skinDeep, { ground: true, outline: true, soft: young ? tone : 1 });
  put('meatus', 'kanpoko-entzumen-hodia', parts.meatus, hole, '#3a201a', { ground: true, outline: false, soft: 0 });
  if (young) {
    put('arch-i', 'lehen-arkua', parts.arch1, mixHex(SKIN, T_I, tone), mixHex(C23.skinDeep, C23.archIDeep, 0.6 * tone), { calm: true, outline: false, soft: tone });
    put('arch-ii', 'bigarren-arkua', parts.arch2, mixHex(SKIN, T_II, tone), mixHex(C23.skinDeep, C23.archIIDeep, 0.6 * tone), { calm: true, outline: false, soft: tone });
    put('cleft', 'lehen-arraildura', parts.cleft, mixHex(SKIN, T_CLEFT, tone), mixHex(C23.skinDeep, C23.ectoDeep, 0.5 * tone), { calm: true, outline: false, soft: tone });
    pts['lehen-arkua'] = on(-0.9, 0.82);
    pts['bigarren-arkua'] = on(-1.0, -0.7);
    pts['lehen-arraildura'] = on(-0.95, 0.08);
  } else {
    put('body', 'belarriaren-pabiloia', parts.body, SKIN, C23.skinDeep, { calm: true, outline: false });
    pts['belarriaren-pabiloia'] = on(-0.62, 1.16);
  }
  if (fold > 0.4) pts['kanpoko-entzumen-hodia'] = on(MEATUS[0] + 0.02, MEATUS[1] - 0.04);

  // The hillocks' own tissue, in its arch's colour: a disc of the same skin, lying on it.
  const ink = hill * lerp(1, 0.6, go) * arch;
  if (ink > 0.02) {
    hills.forEach((h, i) => {
      const key = `hill${i + 1}`;
      const r = h.r * 0.82 * lerp(0.4, 1, hill) * lerp(1, 0.62, go);
      const mesh = cachedMesh(`au23-${key}`, [hill, fold, vary], () => disc(h.u, h.v, r, (u, v) => on(u, v, 0.008)));
      put(key, 'belarriaren-goraguneak', { mesh, hit: mesh }, mixHex(SKIN, h.arch === 'I' ? C23.archI : C23.archII, 0.35 + 0.6 * ink), h.arch === 'I' ? C23.archIDeep : C23.archIIDeep, { groups: [h.arch === 'I' ? 'goraguneak-i' : 'goraguneak-ii'], calm: true, outline: false, opacity: ss(0, 0.3, ink) });
    });
    pts['goraguneak-i'] = on(hills[1].u, hills[1].v, 0.012);
    pts['goraguneak-ii'] = on(hills[4].u, hills[4].v, 0.012);
    pts['belarriaren-goraguneak'] = pts['goraguneak-i'];
  }
  return { items, pts };
}

/** A disc round (cu, cv) lying on the relief, with the relief's own normals. */
function disc(cu: number, cv: number, r: number, on: (u: number, v: number) => V3) {
  const R = 9, N = 36;
  const pos: number[] = [], uv: number[] = [], idx: number[] = [];
  const add = (u: number, v: number) => {
    pos.push(...on(u, v));
    uv.push(u, v);
  };
  add(cu, cv);
  for (let i = 1; i <= R; i++) for (let j = 0; j < N; j++) add(cu + ((r * i) / R) * Math.cos((2 * Math.PI * j) / N), cv + ((r * i) / R) * Math.sin((2 * Math.PI * j) / N));
  const id = (i: number, j: number) => (i === 0 ? 0 : 1 + (i - 1) * N + (j % N));
  for (let j = 0; j < N; j++) {
    idx.push(0, id(1, j), id(1, j + 1));
    for (let i = 1; i < R; i++) idx.push(id(i, j), id(i + 1, j), id(i + 1, j + 1), id(i, j), id(i + 1, j + 1), id(i, j + 1));
  }
  // Area-weighted normals from the shared rings. Evaluating the full auricle
  // relief at four neighbouring offsets per vertex dominated folding time.
  const nrm = new Float32Array(pos.length);
  for (let i = 0; i < idx.length; i += 3) {
    const a = 3 * idx[i], b = 3 * idx[i + 1], c = 3 * idx[i + 2];
    const x = pos[b] - pos[a], y = pos[b + 1] - pos[a + 1], z = pos[b + 2] - pos[a + 2];
    const u = pos[c] - pos[a], v = pos[c + 1] - pos[a + 1], w = pos[c + 2] - pos[a + 2];
    for (let j = i; j < i + 3; j++) {
      const k = 3 * idx[j];
      nrm[k] += y * w - z * v;
      nrm[k + 1] += z * u - x * w;
      nrm[k + 2] += x * v - y * u;
    }
  }
  for (let i = 0; i < nrm.length; i += 3) {
    const l = Math.hypot(nrm[i], nrm[i + 1], nrm[i + 2]) || 1;
    nrm[i] /= l;
    nrm[i + 1] /= l;
    nrm[i + 2] /= l;
  }
  return { pos: new Float32Array(pos), nrm, uv: new Float32Array(uv), idx: new Uint32Array(idx) };
}

/** The auricle's middle on the neck's side (sites.ts ties it to the adult's auricle). */
export const AURICLE_MID: V3 = P(0.1, 0.25, 0);
