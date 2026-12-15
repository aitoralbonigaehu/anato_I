import { add, identity, mix3, mul, mulM, norm, sub, type M4, type V3 } from '@/lib/three-d/math';
import { blob, curve3, grid, merge, type Mesh } from '@/lib/three-d/mesh';
import { cachedMesh } from '@/lib/three-d/mesh-cache';
import { sectionRelief } from '@/lib/three-d/section-relief';
import { partition } from '@/lib/three-d/sdf';
import type { Item3 } from '@/lib/three-d/scene';
import { mixHex, tubeParts } from '@/components/scenes/week10/model3d';
import { C } from '@/lib/sim/palette';
import { follicleCut } from './ovulation-cut';
import { CP0, conceptusCentre, conceptusModel, type ConceptusPose } from './conceptus-model';

/**
 * Topic 1, notes 4.1–4.5 in 3D: the way of the germ cell from the ovary to the endometrium (the notes' figures
 * "Emakumearen ugal aparatua" and the numbered route 1–9). The uterus and the tube are cut in the frontal
 * (coronal) plane z = 0 and seen from the front: the uterus's three layers on the cut, its triangular cavity
 * and the cervical canal; the tube opened along its length (interstitial part, isthmus, ampulla, infundibulum,
 * fimbriae); the ovary whole, with a mature follicle facing the fimbriae.
 *
 * The conceptus that travels is the topic's own conceptus model (conceptus-model.ts), posed for the day and
 * placed on the route at a schematic size (much larger than life, so it can be seen), so the cell the student
 * follows here is the one the next stages open up.
 *
 * Frame: x to the right (the uterus on the left, one tube and ovary on the right, as the figures), y up
 * (cranial), z towards the viewer.
 */

export interface TractPose {
  /** Days since fertilization along the route (−1 in the follicle, −0.4 at the fimbriae, 0 in the ampulla … 6 implanted). */
  day: number;
  /** 0..1: ovulation (the fimbriae sweep over the ovary, the follicle bursts and becomes the corpus luteum). */
  ovul: number;
  /** 0..1: the sperm waiting in the isthmus go up to the ampulla. */
  sperm: number;
}

export const TP0: TractPose = { day: -1, ovul: 0, sperm: 0 };

export interface TractOpts {
  dim?: { ids: readonly string[]; k: number } | null;
}

export const TC = {
  peri: C.perimetrium,
  myo: '#db807a',
  endo: C.stroma,
  cavity: '#f2c6cf',
  tube: '#e8889c',
  tubeCut: '#f0a8b6',
  mucosa: '#f6d0d8',
  ovary: '#f3d3b5',
  follicle: '#f7e2a8',
  luteum: '#f2c14e',
  ligament: '#e9c3b4',
  sperm: '#e6eeff',
} as const;

const clamp01 = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ss = (a: number, b: number, x: number) => {
  const u = clamp01((x - a) / (b - a));
  return u * u * (3 - 2 * u);
};
const hash = (n: number) => {
  const v = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return v - Math.floor(v);
};
const darker = (c: string, k = 0.55) => mixHex(c, '#000000', k);
const Z: V3 = [0, 0, 1];

// ———————————————————————————— the uterus: an outline inflated into a body, cut by z = 0 ————————————————————————————

/** Origin of the coronal section. */
export const UC: V3 = [-2.3, -0.3, 0];
/** Half its front-to-back thickness, and the cavity's (a slit front to back). */
const DEPTH = 0.95;
const CAV_D = 0.22;

// Match points along the tissue itself. A fan of rays from the centre
// undersampled the narrow canal and formed a sharp crease in the cavity.
const Y_FUNDUS = 1.0;
const Y_CERVIX = -1.5;
const STEPS = 144;
const profile = (keys: [number, number][]) =>
  curve3(keys.map(([x, y]): V3 => [x, y, 0]), STEPS + 1);
const outer = profile([[0,1.8],[0.61,1.74],[1.09,1.56],[1.3,1.32],[1.32,0.94],[1.12,0.1],
  [0.83,-0.75],[0.61,-1.34],[0.56,-1.67],[0.6,-2.16],[0.56,-2.52],[0.37,-2.71],[0,-2.78]]);
const lining = profile([[0,1.04],[0.34,1.032],[0.65,1.02],[0.79,0.99],[0.68,0.68],[0.42,0.05],
  [0.21,-0.65],[0.092,-1.24],[0.077,-1.6],[0.108,-2.12],[0.086,-2.47],[0.08,-2.61],[0,-2.66]]);
const inner = profile([[0,1.18],[0.42,1.19],[0.78,1.21],[1.015,1.1],[0.924,0.72],[0.68,0.06],
  [0.44,-0.62],[0.245,-1.25],[0.158,-1.6],[0.184,-2.12],[0.15,-2.47],[0.138,-2.64],[0,-2.69]]);
const serosa = outer.map((p,i) => mix3(p,inner[i],0.085));
const bandPoint = (side: number, i: number, from: V3[], to: V3[], v: number, z: number): V3 => {
  const [x,y] = mix3(from[i],to[i],v);
  return add(UC,[side*x,y,z]);
};
const ring = (key: string, from: V3[], to: V3[], lift: number) =>
  cachedMesh(key, [], () => merge([-1,1].map(side => grid(STEPS,6,(u,v) =>
    bandPoint(side,Math.round(STEPS*u),from,to,v,lift*Math.sin(Math.PI*v)),add(UC,[0,0,10])))));

// The posterior wall is a series of elliptical cross sections. The two
// cornua arch slightly above the midline, so lower the centre of the roof.
function backPoint(edge: V3[], i: number, a: number): V3 {
  const [w,y] = edge[i];
  const d = Math.sin(a);
  const hollow = edge === lining;
  const depth = hollow ? Math.min(CAV_D,w*0.68) : Math.min(DEPTH,w);
  const roof = hollow ? ss(0.65,1.04,y) * Math.min(0.12,w*0.18) : 0;
  return [w*Math.cos(a),y-roof*d*d,-depth*d];
}
const back = (key: string, edge: V3[], facing: number) => cachedMesh(key,[],() =>
  grid(STEPS,32,(u,v) => add(UC,backPoint(edge,Math.round(u*STEPS),v*Math.PI)),add(UC,[0,0,facing])));
const dome = () => back('w1t-dome',outer,-10);
const cavityBack = () => back('w1t-cav',lining,10);
export function cavityWallZ(x: number, y: number) {
  for (let i=1;i<lining.length;i++) {
    const [w0,y0]=lining[i-1], [w1,y1]=lining[i];
    if (y0 < y || y1 > y) continue;
    const w=lerp(w0,w1,(y0-y)/(y0-y1));
    return -Math.min(CAV_D,w*0.68)*Math.sqrt(Math.max(0,1-(x/w)**2));
  }
  return 0;
}

/** One mesh split into the three regions of the uterus (by each triangle's height). */
const regions = new WeakMap<Mesh, Record<string, Mesh>>();
function byRegion(m: Mesh): Record<string, Mesh> {
  let r = regions.get(m);
  if (!r) {
    const [top, rest] = partition(m, (c) => c[1] - UC[1] > Y_FUNDUS);
    const [bottom, mid] = partition(rest, (c) => c[1] - UC[1] < Y_CERVIX);
    r = { 'umetokiaren-fundusa': top, 'umetokiaren-gorputza': mid, 'umetokiaren-lepoa': bottom };
    regions.set(m, r);
  }
  return r;
}

// ———————————————————————————— the tube: opened along its length ————————————————————————————

const TUBE_KEYS: V3[] = [
  add(UC, [0.78, 0.99, 0]),
  add(UC, [1.12, 1.22, 0]),
  add(UC, [1.5, 1.4, 0]),
  [-0.1, 1.3, 0],
  [0.9, 1.45, 0],
  [1.9, 1.45, 0],
  [2.75, 1.15, 0],
  [3.25, 0.5, 0],
  [3.32, -0.2, 0],
  [3.02, -0.78, 0],
];
const LINE: V3[] = curve3(TUBE_KEYS, 160);
const ARC: number[] = (() => {
  const s = [0];
  for (let i = 1; i < LINE.length; i++) s.push(s[i - 1] + Math.hypot(LINE[i][0] - LINE[i - 1][0], LINE[i][1] - LINE[i - 1][1], LINE[i][2] - LINE[i - 1][2]));
  return s.map((x) => x / s[s.length - 1]);
})();
/** The tube's parts by arc share: interstitial (in the uterine wall), isthmus, ampulla, infundibulum. */
export const U_ISTH = 0.12;
export const U_AMP = 0.44;
export const U_INF = 0.88;
const idx = (u: number) => {
  let i = 1;
  while (i < ARC.length - 1 && ARC[i] < u) i++;
  return i;
};
/** The tube's centre line at an arc share. */
export function tubeAt(u: number): V3 {
  const i = idx(clamp01(u));
  const k = (u - ARC[i - 1]) / Math.max(1e-6, ARC[i] - ARC[i - 1]);
  return mix3(LINE[i - 1], LINE[i], clamp01(k));
}
const tangentAt = (i: number): V3 => norm(sub(LINE[Math.min(LINE.length - 1, i + 1)], LINE[Math.max(0, i - 1)]));
const normalAt = (i: number): V3 => {
  const t = tangentAt(i);
  return [-t[1], t[0], 0];
};
/** The wall's outer radius and the lumen's along the tube: narrow isthmus, wide ampulla, the funnel at the end. */
const rOut = (u: number) => (u < U_AMP ? 0.15 : u < U_INF ? lerp(0.15, 0.27, ss(U_AMP, U_INF, u)) : lerp(0.27, 0.46, ss(U_INF, 1, u)));
const rIn = (u: number) => (u < U_AMP ? 0.085 : u < U_INF ? lerp(0.085, 0.18, ss(U_AMP, U_INF, u)) : lerp(0.18, 0.4, ss(U_INF, 1, u)));

// Two continuous lips from the narrow isthmus to the funnel. Only two
// additional draws, including the nuclei in the magnified coronal section.
function liningLip(side: number) {
  const start = idx(U_ISTH), n = LINE.length - start - 1;
  const strip = cachedMesh('w1t-lip', [side], () => grid(n, 1, (u, v) => {
    const i = start + Math.round(u*n), r = rIn(ARC[i]);
    const width = 0.016 + 0.011 * ss(U_AMP, U_INF, ARC[i]);
    const q = add(LINE[i], mul(normalAt(i), side * (r + v * width)));
    return add(q, [0, 0, 0.005 + 0.002 * Math.sin(i*1.7)]);
  }, [0,0,10]));
  return sectionRelief(strip, n * 2);
}

/** The back half of the tube between two arc shares: outer wall, lumen lining and the two cut strips of the wall. */
function halfTube(key: string, u0: number, u1: number): Mesh {
  return cachedMesh(key, [], () => {
    const i0 = Math.max(0, idx(u0) - 1), i1 = Math.min(LINE.length - 1, idx(u1));
    const n = i1 - i0;
    const P = (f: number) => {
      const g = i0 + f * n;
      const i = Math.min(LINE.length - 2, Math.floor(g));
      const k = g - i;
      const p = mix3(LINE[i], LINE[i + 1], k);
      const N = norm(mix3(normalAt(i), normalAt(i + 1), k));
      const u = ARC[i] + (ARC[i + 1] - ARC[i]) * k;
      return { p, N, u };
    };
    const wall = (r: (u: number) => number, face: number) =>
      grid(n, 14, (f, v) => {
        const { p, N, u } = P(f);
        const phi = v * Math.PI;
        return add(p, add(mul(N, Math.cos(phi) * r(u)), mul(Z, -Math.sin(phi) * r(u))));
      }, add(P(0.5).p, [0, 0, face]));
    const strip = (side: number) =>
      grid(n, 1, (f, v) => {
        const { p, N, u } = P(f);
        return add(p, add(mul(N, side * lerp(rIn(u), rOut(u), v)), [0, 0, u < U_ISTH ? 0.032 : 0.004]));
      }, add(P(0.5).p, [0, 0, 10]));
    return merge([wall(rOut, -10), wall(rIn, 10), strip(1), strip(-1)]);
  });
}
/** The interstitial part's lumen on the uterus's cut: a dark channel through the myometrium. */
const channel = () => cachedMesh('w1t-channel', [], () => {
  const i1 = idx(U_ISTH);
  return grid(i1, 1, (f, v) => {
    const g = f * i1;
    const i = Math.min(LINE.length - 2, Math.floor(g));
    const p = mix3(LINE[i], LINE[i + 1], g - i);
    return add(p, add(mul(normalAt(i), lerp(-1, 1, v) * rIn(ARC[i])), [0, 0, 0.033]));
  }, [0, 0, 10]);
});

/** The fimbriae: fingers round the infundibulum's rim, reaching towards the ovary as it ovulates. */
const FIMB = Array.from({ length: 11 }, (_, k) => ({ phi: (k / 10) * Math.PI, len: 0.42 + 0.18 * hash(k + 3), bend: hash(k + 11) - 0.5 }));
function fimbriae(ovul: number): Mesh {
  const q = Math.round(ovul * 20) / 20;
  return cachedMesh('w1t-fimb', [q], () => {
    const i = LINE.length - 1;
    const end = LINE[i], T = tangentAt(i), N = normalAt(i);
    const toOvary = norm(sub(OVARY_C, end));
    return merge(FIMB.map((f) => {
      const rr = rOut(1) * 0.92;
      const base = add(end, add(mul(N, Math.cos(f.phi) * rr), mul(Z, -Math.sin(f.phi) * rr)));
      const radial = norm(sub(base, end));
      const dir = norm(add(add(mul(T, 0.9), mul(radial, 0.75)), mul(toOvary, 0.9 * q)));
      const pts: V3[] = Array.from({ length: 6 }, (_, j) => {
        const s = j / 5;
        const side = mul(norm([-dir[1], dir[0], 0]), f.bend * 0.25 * s * s);
        return add(add(base, mul(dir, f.len * s)), add(side, mul(toOvary, 0.18 * q * s * s)));
      });
      return tubeParts(curve3(pts, 16), { radius: (u: number) => lerp(0.05, 0.022, u), ref: [0, 0, 1], sides: 8, capStart: true, capEnd: true }).mesh;
    }));
  });
}

// ———————————————————————————— the ovary ————————————————————————————

const OVARY_C: V3 = [1.62, -0.5, -0.15];
const OVARY_R: V3 = [0.85, 0.5, 0.44];
const onOvary = (d: V3, k = 1): V3 => add(OVARY_C, [d[0] * OVARY_R[0] * k, d[1] * OVARY_R[1] * k, d[2] * OVARY_R[2] * k]);
const FOLLICLE_D = norm([0.62, 0.42, 0.66]);
/** Where the oocyte leaves the ovary (the mature follicle's top). */
export const FOLLICLE_AT: V3 = onOvary(FOLLICLE_D, 1.12);
const SMALL_FOLLICLES = Array.from({ length: 9 }, (_, k): { d: V3; r: number } => {
  const a = -0.5 + k * 0.72;
  const y = Math.sin(k * 2.3) * 0.55;
  const d = norm([Math.cos(a) * 0.9, y, 0.55 + 0.4 * hash(k + 7)]);
  return { d, r: 0.05 + 0.05 * hash(k + 1) };
}).filter((f) => f.d[0] < 0.5 || f.d[1] < 0.1);

// ———————————————————————————— the route and the conceptus on it ————————————————————————————

type RouteKey = [number, number | null, V3 | null];
/** Days on the route: in the follicle, at the fimbriae, the ampulla, down the tube, into the cavity, on its back wall. */
const ROUTE: RouteKey[] = [
  [-1, null, FOLLICLE_AT],
  [-0.88, null, FOLLICLE_AT],
  [-0.4, 0.985, null],
  [0, 0.68, null],
  [0.5, 0.66, null],
  [1.25, 0.56, null],
  [2, 0.43, null],
  [3, 0.27, null],
  [3.78, 0.13, null],
  [3.94, 0.06, null],
  [4.03, 0, null],
  [4.08, null, add(UC, [0.69, 0.895, 0.062])],
  [4.23, null, add(UC, [0.6, 0.78, -0.04])],
  [4.5, null, add(UC, [0.42, 0.42, -0.06])],
  [5, null, add(UC, [0.26, 0.16, -0.08])],
  [5.5, null, add(UC, [0.2, 0.05, cavityWallZ(0.2, 0.05) + 0.06])],
  [6, null, add(UC, [0.2, 0.05, cavityWallZ(0.2, 0.05) + 0.034])],
];
// The channel is drawn on the cut face at z = 0.033. Lift the centre in
// the opened segment until the morula has cleared the uterine ostium.
function openedTubeAt(u: number): V3 {
  return add(tubeAt(u), [0, 0, 0.066 * (1 - ss(U_ISTH, U_ISTH + 0.065, u))]);
}

export function routeAt(day: number): V3 {
  const d = Math.max(ROUTE[0][0], Math.min(ROUTE[ROUTE.length - 1][0], day));
  let i = 1;
  while (i < ROUTE.length - 1 && ROUTE[i][0] < d) i++;
  const [d0, u0, p0] = ROUTE[i - 1];
  const [d1, u1, p1] = ROUTE[i];
  const k = ss(0, 1, (d - d0) / (d1 - d0));
  if (u0 != null && u1 != null) return openedTubeAt(lerp(u0, u1, k));
  return mix3(p0 ?? openedTubeAt(u0!), p1 ?? openedTubeAt(u1!), k);
}

/** The conceptus's pose by day (the same numbers the next stages use). */
const CPOSE: [number, Partial<ConceptusPose>][] = [
  [-1, { corona: 1, pronuclei: 0, meiosis: 0, pnMeet: 0, polar: 1, gen: 0, compact: 0, mass: 0, zona: 1, fluid: 0, blast: 0, cut: 0 }],
  [0, { corona: 1, pronuclei: 0, meiosis: 0, pnMeet: 0, enter: 0, cortical: 0, cut:0 }],
  [0.194, { cut:1 }],
  [0.5, { corona: 0, pronuclei: 1, meiosis: 1, pnMeet: 1, enter: 3, cortical: 1 }],
  [0.843, { gen: 0, pronuclei: 1, cut:1 }],
  [0.969, { gen:0, cut:0 }],
  [1.25, { gen: 1, pronuclei: 0 }],
  [2.2, { gen: 3, compact: 0, polar: 1 }],
  [3, { gen: 4, compact: 1, polar: 0, mass: 0 }],
  [4, { gen: 5, mass: 1, zona: 1, fluid: 0, blast: 0 }],
  [4.1, { zona: 1, fluid: 0 }],
  [4.4, { zona: 0, fluid: 0.5, blast: 0, cut: 0 }],
  [4.7, { cut: 1 }],
  [5, { fluid: 1, blast: 1 }],
  [5.21, { wall: 0, rise: 0 }],
  [5.42, { wall: 1 }],
  [5.55, { implant: 0 }],
  [5.59, { rise: 1 }],
  [6, { implant: 1 }],
];
const BASE: ConceptusPose = { ...CP0, enter: 0, cortical: 0, gen: 0, compact: 0, mass: 0, zona: 1, fluid: 0, blast: 0, cut: 0 };
export function conceptusPoseAt(day: number): ConceptusPose {
  const p: Record<string, number> = { ...(BASE as unknown as Record<string, number>) };
  // Each field holds its last keyed value, gliding to the next one between their days.
  const keys = Object.keys(p);
  for (const f of keys) {
    let prev: [number, number] | null = null;
    let next: [number, number] | null = null;
    for (const [d, v] of CPOSE) {
      const x = (v as Record<string, number>)[f];
      if (x === undefined) continue;
      if (d <= day) prev = [d, x];
      else if (!next) next = [d, x];
    }
    if (prev && next) p[f] = lerp(prev[1], next[1], ss(0, 1, (day - prev[0]) / (next[0] - prev[0])));
    else if (prev) p[f] = prev[1];
  }
  return p as unknown as ConceptusPose;
}
/** The conceptus's size on the route (its zona's radius): far larger than life, to be seen. */
export const C_SCALE = 0.052;

// ———————————————————————————— the model ————————————————————————————

// The ovary is a solid, so opening the follicle alone leaves the original
// surface across the oocyte. Seat it in a recess on the exposed side.
const ovarianSurface = () => cachedMesh('w1t-ovarian-surface',[],()=>grid(64,92,(u,v)=>{
  const a=Math.PI*u,b=2*Math.PI*(v-0.5);
  const x=OVARY_C[0]+OVARY_R[0]*Math.sin(a)*Math.cos(b);
  const y=OVARY_C[1]+OVARY_R[1]*Math.sin(a)*Math.sin(b);
  let z=OVARY_C[2]+OVARY_R[2]*Math.cos(a);
  if(u<0.5){
    const dist=Math.hypot(x-FOLLICLE_AT[0]+.042,y-FOLLICLE_AT[1]-.016);
    const socket=FOLLICLE_AT[2]-.056-Math.sqrt(Math.max(0,.248**2-dist**2));
    z=lerp(z,Math.min(z,socket),1-ss(.235,.303,dist));
  }
  return [x,y,z];
},add(OVARY_C,[3,0,0])));
const SMALL = () => cachedMesh('w1t-small', [], () => blob({ center: [0, 0, 0], radii: [1, 1, 1], rings: 11, sides: 16 }));
const placed = (c: V3, r: V3, axes: readonly [V3, V3, V3] = [[1, 0, 0], [0, 1, 0], [0, 0, 1]]): M4 => {
  const m = identity();
  for (let k = 0; k < 3; k++) {
    m[k * 4] = axes[k][0] * r[k];
    m[k * 4 + 1] = axes[k][1] * r[k];
    m[k * 4 + 2] = axes[k][2] * r[k];
  }
  m[12] = c[0];
  m[13] = c[1];
  m[14] = c[2];
  return m;
};

export function tractModel(pose: TractPose, o: TractOpts = {}) {
  const items: Item3[] = [];
  const pts: Record<string, V3> = {};
  const day = pose.day;
  const ovul = clamp01(pose.ovul);
  const cp = conceptusPoseAt(day);
  if (cp.wall === 1) return placeTraveller(items, pts, day, cp, o);

  // ———— the uterus ————
  const D = byRegion(dome());
  for (const [rid, m] of Object.entries(D)) items.push({ key: `ut-back-${rid}`, id: rid, groups: ['umetokia'], mesh: m, color: TC.peri, deep: darker(TC.peri, 0.5), tissue: 'membrane', outline: false });
  const rings: [string, Mesh, string, string, 'membrane' | 'muscle' | 'mesenchyme'][] = [
    ['perimetrioa', ring('w1t-peri', serosa, outer, 0.008), TC.peri, darker(TC.peri, 0.45), 'membrane'],
    ['miometrioa', ring('w1t-myo', inner, serosa, 0.028), TC.myo, darker(TC.myo, 0.5), 'muscle'],
    ['endometrioa', ring('w1t-endo', lining, inner, 0.018), TC.endo, darker(TC.endo, 0.5), 'mesenchyme'],
  ];
  for (const [id, mesh, color, deep, tissue] of rings) {
    for (const [rid, m] of Object.entries(byRegion(mesh))) items.push({ key: `ut-${id}-${rid}`, id, groups: [rid, 'umetokia'], mesh: m, color, deep, tissue, ground: id !== 'endometrioa', outline: false });
  }
  items.push({ key: 'ut-cavity', id: 'umetoki-barrunbea', groups: ['endometrioa'], mesh: cavityBack(), color: '#c27b90', deep: '#542940', tissue: 'epithelium', outline: false });
  // Corkscrew glands terminate inside the lining, short of the muscle.
  const glands = cachedMesh('w1t-glandular-wall', [], () => merge([-1,1].flatMap(side =>
    Array.from({length: 24}, (_,j) => {
      const i = 2 + j * 4;
      if (side > 0 && i >= 27 && i <= 42) return null;
      const path = Array.from({length: 17},(_,k): V3 => {
        const v = k/20;
        const p = bandPoint(side,i,lining,inner,v,0.008 + 0.018*Math.sin(Math.PI*v));
        const tangent = norm(sub(lining[i+1],lining[i-1]));
        const wave = v*0.024*Math.sin(k*0.9+j);
        return add(p,[side*tangent[0]*wave,tangent[1]*wave,0]);
      });
      return tubeParts(path,{radius: u => 0.008 + u*0.004, sides: 6, ref: Z, capEnd: true}).mesh;
    }).filter((mesh): mesh is Mesh => mesh !== null))));
  items.push({key: 'glands', id: 'umetoki-guruina', groups: ['endometrioa'], mesh: glands, color: '#ffe1cc', deep: '#9e5263', outline: false});
  pts['umetoki-guruina'] = bandPoint(-1,58,lining,inner,0.43,0.036);
  // The interstitial part shows as a channel through the wall's cut.
  items.push({ key: 'tube-channel', id: 'atal-interstiziala', groups: ['umetoki-tronpa'], mesh: channel(), color: '#b46577', deep: '#762e4d', tissue: 'epithelium', outline: false });
  // The ovarian ligament (unnamed context): ovary to the uterus's side under the tube.
  const lig = cachedMesh('w1t-lig', [], () => tubeParts(curve3([add(OVARY_C, [-0.8, 0.05, 0]), [0.0, -0.1, -0.25], add(UC, [1.05, 0.25, -0.35])], 24), { radius: () => 0.06, ref: [0, 0, 1], sides: 10, capStart: true, capEnd: true }).mesh);
  items.push({ key: 'ligament', mesh: lig, color: TC.ligament, deep: darker(TC.ligament, 0.5), tissue: 'membrane', outline: false });

  // Name points on the cut (left side), the regions on the myometrium, the cavity's middle.
  pts['perimetrioa'] = bandPoint(-1,62,serosa,outer,0.45,0.01);
  pts['miometrioa'] = bandPoint(-1,74,inner,serosa,0.48,0.03);
  pts['endometrioa'] = day >= 5.18
    ? add(UC,[0.28, 0.088, cavityWallZ(0.28, 0.088)+0.006])
    : bandPoint(day >= 5 ? 1 : -1,day >= 5 ? 60 : 66,lining,inner,0.55,0.02);
  pts['umetokiaren-fundusa'] = bandPoint(-1,15,inner,serosa,0.53,0.03);
  pts['umetokiaren-gorputza'] = bandPoint(-1,55,inner,serosa,0.55,0.03);
  pts['umetokiaren-lepoa'] = bandPoint(-1,110,inner,serosa,0.6,0.03);
  pts['umetoki-barrunbea'] = add(UC, [-0.32, 0.45, cavityWallZ(-0.32, 0.45) + 0.01]);

  // ———— the tube ————
  const parts: [string, number, number][] = [['atal-interstiziala', 0, U_ISTH], ['istmoa', U_ISTH, U_AMP], ['anpulua', U_AMP, U_INF], ['infundibulua', U_INF, 1]];
  for (const [id, u0, u1] of parts) items.push({ key: `tube-${id}`, id, groups: ['umetoki-tronpa'], mesh: halfTube(`w1t-${id}`, u0, u1), color: TC.tube, deep: darker(TC.tube, 0.5), tissue: 'epithelium', outline: false });
  for (const side of [-1,1]) items.push({ key: 'tubal-lip-'+side, id: 'umetoki-tronpa', mesh: liningLip(side),
    color: '#ffcbbe', deep: '#a44d64', tissue: 'epithelium', outline:false, calm:true });
  items.push({ key: 'fimbriae', id: 'finbriak', groups: ['umetoki-tronpa'], mesh: fimbriae(ovul), color: TC.tube, deep: darker(TC.tube, 0.5), tissue: 'epithelium', outline: false });
  const folds = cachedMesh('w1t-folds', [], () => merge([-1,1].flatMap(side =>
    [0.35,0.82].map(angle => {
      const path = LINE.slice(idx(U_ISTH)).map((p,j) => {
        const i = j + idx(U_ISTH), a = angle + 0.07*Math.sin(0.6*i);
        const r = 0.93*rIn(ARC[i]);
        return add(p,add(mul(normalAt(i),side*r*Math.cos(a)),mul(Z,-r*Math.sin(a))));
      });
      return tubeParts(path,{radius: u => 0.008 + 0.009*u, sides: 7, ref: Z}).mesh;
    }))));
  items.push({key:'folds', id:'umetoki-tronpa', mesh:folds, color:'#f8a6ac', deep:'#8d3851', outline:false});
  const onStrip = (u: number, side: number): V3 => {
    const i = idx(u);
    return add(tubeAt(u), add(mul(normalAt(i), side * (rIn(u) + rOut(u)) / 2), [0, 0, 0.01]));
  };
  pts['atal-interstiziala'] = add(tubeAt(U_ISTH * 0.55), [0, 0, 0.012]);
  pts['istmoa'] = onStrip((U_ISTH + U_AMP) / 2 + 0.04, 1);
  pts['anpulua'] = onStrip(0.62, 1);
  pts['umetoki-tronpa'] = onStrip(0.36, 1);
  pts['infundibulua'] = onStrip(0.93, -1);
  {
    const i = LINE.length - 1;
    const f = FIMB[3];
    const rr = rOut(1) * 0.92;
    const base = add(LINE[i], add(mul(normalAt(i), Math.cos(f.phi) * rr), mul(Z, -Math.sin(f.phi) * rr)));
    pts['finbriak'] = add(base, add(mul(tangentAt(i), 0.16), [0, 0, 0.05]));
  }

  // ———— the ovary: whole, small follicles on it, the mature one facing the fimbriae ————
  items.push({ key: 'ovary', id: 'obulutegia', mesh: ovarianSurface(), color: TC.ovary, deep: darker(TC.ovary, 0.5), tissue: 'mesenchyme', outline:false });
  SMALL_FOLLICLES.forEach((f, k) => items.push({ key: `fol-${k}`, id: 'obulutegia', mesh: SMALL(), matrix: placed(onOvary(f.d, 0.96), [f.r, f.r, f.r]), color: mixHex(TC.follicle, TC.ovary, 0.35), deep: darker(TC.follicle, 0.5), tissue: 'mesenchyme', outline: false }));
  const follicle = follicleCut(FOLLICLE_AT,ovul);
  items.push(...follicle.items);
  pts[follicle.id]=follicle.anchor;
  pts['obulutegia'] = onOvary(norm([-0.55, -0.35, 0.76]), 1.01);

  // ———— the sperm waiting in the isthmus, going up to the ampulla ————
  const spv = clamp01(pose.sperm) * (1 - ss(0.3, 0.9, day));
  if (spv > 0.01) {
    const tails: Mesh[] = [];
    for (let k = 0; k < 9; k++) {
      const u = lerp(0.2 + 0.03 * k, 0.6 + 0.012 * k, ss(0, 1, clamp01(pose.sperm) * 1.15 - 0.15 * hash(k)));
      const i = idx(u);
      const T = tangentAt(i), N = normalAt(i);
      const c = add(tubeAt(u), add(mul(N, (hash(k + 4) - 0.5) * rIn(u) * 1.1), [0, 0, -0.02 - 0.03 * hash(k + 8)]));
      // Swimming towards the ovary's end: head first.
      items.push({ key: `sp-${k}`, mesh: SMALL(), matrix: placed(c, [0.011, 0.023, 0.011], [N, T, Z]), color: TC.sperm, deep: darker(TC.sperm, 0.5), tissue: 'epithelium', opacity: spv, outline: false, calm: true });
      const path = Array.from({length: 14}, (_, j): V3 => {
        const q = j/13;
        const wave = 0.018*q*Math.sin(8.7*q + k * 2.45 - pose.sperm*29 - day*19);
        return add(c,add(mul(T,-0.016-q*0.16),mul(N,wave)));
      });
      tails.push(tubeParts(path, { radius: s => 0.0038 - 0.0026*s, sides: 5, ref: Z }).mesh);
    }
    items.push({ key:'sperm-tails', mesh: merge(tails), color: TC.sperm, deep:'#75819b', opacity:spv, calm:true, outline:false });
  }

  // Move continuously from the whole tract to the *same* histological section
  // used in §4.5. The epithelium should not appear as a second spherical layer
  // on the back of the uterus. The locator preserves the larger-scale context.
  if (cp.wall > 0) {
    for (const item of items) item.opacity = (item.opacity ?? 1) * (1 - cp.wall);
  }
  return placeTraveller(items, pts, day, cp, o);
}

function placeTraveller(items: Item3[], pts: Record<string,V3>, day: number, cp: ConceptusPose, o: TractOpts) {
  const where = routeAt(day);
  // Implanting, it tips its embryonic pole into the back wall; its cut face then looks up and to the front, where
  // the camera rises to see it.
  const th = -(Math.PI / 2.43) * ss(4.96, 5.5, day);
  const AXC: [V3, V3, V3] = [[1, 0, 0], [0, Math.cos(th), Math.sin(th)], [0, -Math.sin(th), Math.cos(th)]];
  // The cell model already advances towards the epithelium during implantation.
  // Remove that translation here: routeAt owns the position in this scene.
  const origin = sub(where, mul(AXC[1], conceptusCentre(cp)[1] * C_SCALE));
  const P = placed(origin, [C_SCALE, C_SCALE, C_SCALE], AXC);
  // Apply the fade to the route groups below, not again to the embedded cells.
  const model = conceptusModel(cp, {
    onRoute: true,
    dim: o.dim ? { ids: [...o.dim.ids, 'kontzeptua', 'blastozistoa', 'enbrioblastoa'], k: o.dim.k } : null,
  });
  // The conceptus carries the route's events as groups, so a step about ovulation or implantation lights it too.
  const extra = [...(day < -0.1 ? ['obulazioa'] : []), ...(day >= 2.9 && day < 4.6 ? ['morula'] : []), ...(day >= 5.4 ? ['habiratzea'] : [])];
  for (const it of model.items) items.push({ ...it, key: `c-${it.key}`, matrix: mulM(P, it.matrix ?? identity()), groups: [...(it.groups ?? []), 'kontzeptua-bidean', ...extra] });
  const mp = (id: string): V3 | null => {
    const q = model.pts[id];
    return q ? add(origin, mul(add(add(mul(AXC[0], q[0]), mul(AXC[1], q[1])), mul(AXC[2], q[2])), C_SCALE)) : null;
  };
  const egg = mp('obozito-sekundarioa') ?? mp('obulua') ?? mp('zigotoa');
  const nuclei = mp('pronukleoak');
  if (nuclei) pts.pronukleoak = nuclei;
  if (day < -0.1 && egg) pts['obulazioa'] = egg;
  else if (day < 0.45 && egg) pts['ernalkuntza'] = egg;
  else if (cp.blast > 0.5) {
    const emb = mp('enbrioblastoa');
    if (emb) pts['enbrioblastoa'] = emb;
    const epi = mp('endometrio-epitelioa');
    if (epi && cp.wall > 0.25) {
      pts['endometrio-epitelioa'] = epi;
      pts['endometrioa'] = epi;
    }
    const b = day >= 5.4 ? mp('habiratzea') ?? mp('mutur-enbrionarioa') : mp('blastozistoa') ?? mp('trofoblastoa');
    if (b) pts[day >= 5.4 ? 'habiratzea' : 'blastozistoa'] = b;
  } else if (cp.gen >= 3.5 || day >= 2.9) {
    const m = mp('morula') ?? mp('trofoblastoa') ?? mp('blastozistoa');
    if (m) pts['morula'] = m;
  } else if (cp.gen >= 0.6) {
    const m = mp('blastomeroak');
    if (m) pts['blastomeroak'] = m;
  } else if (egg) pts['zigotoa'] = egg;
  return { items, pts };
}
