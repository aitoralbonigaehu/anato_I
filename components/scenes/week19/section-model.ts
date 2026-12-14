import { identity, type M4, type V3 } from '@/lib/three-d/math';
import { curve3, type Mesh } from '@/lib/three-d/mesh';
import { cachedMesh } from '@/lib/three-d/mesh-cache';
import { mergeParts, vessel, type Parts } from '@/lib/three-d/organic';
import { extrudeLoops } from '@/lib/three-d/profile';
import type { Item3 } from '@/lib/three-d/scene';
import { sectionRelief } from '@/lib/three-d/section-relief';
import { blobParts, mixHex } from '@/components/scenes/week10/model3d';
import { C19, G19 } from './tones';

/**
 * Topic 19, sections 6 (the neural crest and its derivatives) and 7 (the cord's development): one block of the
 * embryo's back cut across at a thoracic level, drawn at the cord's size (its canal at the origin, sites-b.ts), so the
 * adult cord's section and this one sit on each other.
 *
 * - `fold` 0→1: the neural plate in the ectoderm curls up into the tube (each half an arc whose curvature grows), the
 *   crest at the folds' edges; the ectoderm closes over the tube.
 * - `crest`: the crest cells lie as a plate on the tube, split, slide down each side and gather into the spinal ganglia;
 *   `drg`, `chain`, `preaortic`, `adrenal`, `melano`, `schwann`: the derivatives settle, one by one.
 * - `mature` −1 → 0 → 1: the closed tube of the 4th week thickens into the 5th-week wall (neuroepithelium, mantle,
 *   marginal layers; a diamond lumen whose lateral corner is the sulcus limitans; alar and basal plates, roof and floor),
 *   which becomes the 3rd-month cord: the grey H inside, the white outside, the small central canal, the fissures.
 *
 * Frame 'block': x the embryo's LEFT, y dorsal, z cranial. Every band is a ring between two radius functions round
 * the canal, extruded along z: the same items morph from the 4th week to the 3rd month.
 *
 * The block is solid: the mesenchyme of the embryo's back (`bodyLoop`) lies under the skin and round the plate, cut
 * at `ZB`; the tube, the somites, the notochord and the aorta stand out of that cut face as far as z = H, and the
 * crest's cells lie on it. Behind the cut the back goes on (to `ZBACK`), its skin and its neural groove with it, so
 * the picture is a piece of an embryo and not shapes in a void.
 */

export interface SectionPose {
  fold: number;
  crest: number;
  drg: number;
  chain: number;
  preaortic: number;
  adrenal: number;
  melano: number;
  schwann: number;
  mature: number;
  /** Layer colours (0..1): neuroepithelium / mantle / marginal told apart. */
  layers: number;
  /** Plate colours (0..1): alar (sensory, light) and basal (motor, dark), roof and floor. */
  plates: number;
  /** Neuroblasts leaving the neuroepithelium for the mantle (0..1). */
  blasts: number;
  /** The lateral horns (0..1, T1–L2). */
  lat: number;
}
export const SP0: SectionPose = { fold: 0, crest: 0, drg: 0, chain: 0, preaortic: 0, adrenal: 0, melano: 0, schwann: 0, mature: -1, layers: 0, plates: 0, blasts: 0, lat: 0 };

export interface SectionOpts {
  dim?: { ids: readonly string[]; k: number } | null;
}

const clamp01 = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ss = (a: number, b: number, x: number) => {
  const u = clamp01((x - a) / (b - a));
  return u * u * (3 - 2 * u);
};
const L = (kps: readonly V3[], n = 24) => curve3(kps as V3[], n);
const X = (s: number, p: V3): V3 => [s * p[0], p[1], p[2]];
const r3 = (x: number) => Math.round(x * 60) / 60;
/** The folding shapes are rebuilt as they move: fine steps, or the fold is seen to jump. */
const q4 = (x: number) => Math.round(x * 240) / 240;
type P2 = [number, number];
const moveTo = (x: number, y: number, z = 0): M4 => {
  const m = identity();
  m[12] = x;
  m[13] = y;
  m[14] = z;
  return m;
};

/** Half the block's length along z. */
const H = 0.6;
/** The tube in the 4th week: its wall's mid-radius and thickness (the folded plate's). */
const R4 = 0.51;
const T4 = 0.18;
/** The plate's half-width: closing, each half becomes half a circle. */
const W = Math.PI * R4;
/** The block of the embryo's back: its cut face (the bed the structures stand out of), its far end, its floor, its half-width. */
const ZB = 0.15;
const ZBACK = -2.3;
const YB = -3.35;
const XB = 3.2;
/** Half the skin's thickness. */
const ECTO_T = 0.05;
/** A cut face lies this far in front of the solid it belongs to (two faces in one plane flicker). */
const FACE = 0.003;

// ———————————————————————— a ring band, extruded ————————————————————————

const NA = 144;
type Radius = (th: number) => number;
/**
 * The band between rIn(θ) and rOut(θ) for θ in [a0, a1] (θ = 0 the embryo's left, π/2 dorsal), from z −H to +H:
 * cranial and caudal faces, the inner and outer walls (and the two ends when the band is a wedge).
 */
function band(rIn: Radius, rOut: Radius, a0: number, a1: number): Mesh {
  const n = Math.max(4, Math.round((NA * (a1 - a0)) / (2 * Math.PI)));
  const full = a1 - a0 > 2 * Math.PI - 1e-6;
  const pos: number[] = [], nrm: number[] = [], uv: number[] = [], idx: number[] = [];
  const ring = (r: Radius) => Array.from({ length: n + 1 }, (_, i) => {
    const t = a0 + ((a1 - a0) * i) / n;
    const R = r(t);
    return [R * Math.cos(t), R * Math.sin(t)] as [number, number];
  });
  const I = ring(rIn), O = ring(rOut);
  const v = (x: number, y: number, z: number, nx: number, ny: number, nz: number) => {
    pos.push(x, y, z);
    nrm.push(nx, ny, nz);
    uv.push(x * 0.5, y * 0.5);
    return pos.length / 3 - 1;
  };
  // Faces (cranial +z, caudal −z).
  for (const [z, s] of [[H, 1], [-H, -1]] as const) {
    const base = pos.length / 3;
    for (let i = 0; i <= n; i++) {
      v(I[i][0], I[i][1], z, 0, 0, s);
      v(O[i][0], O[i][1], z, 0, 0, s);
    }
    for (let i = 0; i < n; i++) {
      const a = base + i * 2, b = a + 1, c = a + 2, d = a + 3;
      if (s > 0) idx.push(a, b, c, b, d, c);
      else idx.push(a, c, b, b, c, d);
    }
  }
  // Walls: outer facing out, inner facing in.
  const wall = (P: [number, number][], out: boolean) => {
    const base = pos.length / 3;
    for (let i = 0; i <= n; i++) {
      const p = P[Math.max(0, i - 1)], q = P[Math.min(n, i + 1)];
      let tx = q[0] - p[0], ty = q[1] - p[1];
      const l = Math.hypot(tx, ty) || 1;
      tx /= l;
      ty /= l;
      // The normal to the ring, pointing away from the centre (out) or towards it (in).
      const nx = out ? ty : -ty, ny = out ? -tx : tx;
      v(P[i][0], P[i][1], H, nx, ny, 0);
      v(P[i][0], P[i][1], -H, nx, ny, 0);
    }
    for (let i = 0; i < n; i++) {
      const a = base + i * 2, b = a + 1, c = a + 2, d = a + 3;
      if (out) idx.push(a, b, c, b, d, c);
      else idx.push(a, c, b, b, c, d);
    }
  };
  wall(O, true);
  wall(I, false);
  if (!full)
    for (const [i, s] of [[0, -1], [n, 1]] as const) {
      const t = i === 0 ? a0 : a1;
      const nx = -Math.sin(t) * s, ny = Math.cos(t) * s;
      const a = v(I[i][0], I[i][1], H, nx, ny, 0), b = v(O[i][0], O[i][1], H, nx, ny, 0), c = v(I[i][0], I[i][1], -H, nx, ny, 0), d = v(O[i][0], O[i][1], -H, nx, ny, 0);
      if (s > 0) idx.push(a, b, c, b, d, c);
      else idx.push(a, c, b, b, c, d);
    }
  return { pos: new Float32Array(pos), nrm: new Float32Array(nrm), uv: new Float32Array(uv), idx: new Uint32Array(idx) };
}

// ———————————————————————— the wall's radius functions, by `mature` ————————————————————————

const gauss = (d: number, w: number) => Math.exp(-((d / w) ** 2));
/** Angular distance. */
const ad = (a: number, b: number) => Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b)));
const D = Math.PI / 180;
/** The 4th-week circle, the 5th-week diamond, the 3rd-month canal. */
function lumen(m: number): Radius {
  return (t) => {
    const circle = R4 - T4 / 2;
    const diamond = 1 / (Math.abs(Math.cos(t)) / 0.15 + Math.abs(Math.sin(t)) / 0.62);
    const canal = 0.06;
    return m < 0 ? lerp(diamond, circle, -m) : lerp(diamond, canal, ss(0, 1, m));
  };
}
/** The neuroepithelium's (later the ependymal layer's) outer edge. */
function neuroEdge(m: number): Radius {
  const lu = lumen(m);
  // In the 4th week the whole wall is neuroepithelium; the mantle and the marginal layer grow outside it later.
  return (t) => lu(t) + (m < 0 ? lerp(0.16, T4 - 0.012, -m) : lerp(0.16, 0.035, ss(0, 0.8, m)));
}
/** The mantle's outer edge (grey matter): none at the roof and floor; the H at the 3rd month. */
function greyEdge(m: number, lat: number): Radius {
  const ne = neuroEdge(m);
  return (t) => {
    const side = ss(0.18, 0.75, Math.abs(Math.cos(t)));
    const week5 = 0.26 * side;
    // The butterfly: slender dorsal horns nearly at the surface, broad ventral ones, the grey between them at the sides.
    const h = 0.09 + 0.2 * side + 0.52 * Math.max(gauss(ad(t, 66 * D), 0.24), gauss(ad(t, 114 * D), 0.24)) + 0.36 * Math.max(gauss(ad(t, -46 * D), 0.42), gauss(ad(t, -134 * D), 0.42)) + 0.2 * lat * Math.max(gauss(ad(t, 4 * D), 0.12), gauss(ad(t, 176 * D), 0.12));
    const grey = m < 0 ? week5 * (1 + m) : lerp(week5, h, ss(0.1, 1, m));
    return ne(t) + Math.max(0.004, grey);
  };
}
/** The outer edge: a tall oval → a wide oval with the deep ventral fissure and the shallow dorsal sulcus. */
function outerEdge(m: number): Radius {
  return (t) => {
    const c = Math.cos(t), s = Math.sin(t);
    const oval = (a: number, b: number) => 1 / Math.sqrt((c / a) ** 2 + (s / b) ** 2);
    const r4 = R4 + T4 / 2;
    const r5 = oval(0.78, 0.98);
    const r3m = oval(1.05, 0.88) - 0.42 * gauss(ad(t, -90 * D), 0.05) - 0.22 * gauss(ad(t, 90 * D), 0.03);
    return m < 0 ? lerp(r5, r4, -m) : lerp(r5, r3m, ss(0, 1, m));
  };
}
const offset = (r: Radius, d: number): Radius => (t) => r(t) + d;
const atLeast = (r: Radius, floor: Radius, gap: number): Radius => (t) => Math.max(r(t), floor(t) + gap);

/** The angular parts: roof (dorsal wedge), alar (dorsal sides), basal (ventral sides), floor (ventral wedge). */
const ROOF: [number, number] = [76 * D, 104 * D];
const FLOOR: [number, number] = [-104 * D, -76 * D];
const ALAR: [number, number][] = [[2 * D, 76 * D], [104 * D, 178 * D]];
const BASAL: [number, number][] = [[-178 * D, -104 * D], [-76 * D, -2 * D]];
const LIMITANS: [number, number][] = [[-2 * D, 2 * D], [178 * D, 182 * D]];

const bandCache = new Map<string, Mesh>();
function bandAt(key: string, rIn: Radius, rOut: Radius, a0: number, a1: number): Mesh {
  let m = bandCache.get(key);
  if (!m) {
    if (bandCache.size > 600) bandCache.clear();
    bandCache.set(key, (m = band(rIn, rOut, a0, a1)));
  }
  return m;
}
/** The cranial cut face of a band, as a strip (two vertices a station). */
const stripCache = new Map<string, Mesh>();
function stripAt(key: string, rIn: Radius, rOut: Radius, a0: number, a1: number): Mesh {
  let m = stripCache.get(key);
  if (!m) {
    if (stripCache.size > 300) stripCache.clear();
    const n = Math.max(4, Math.round((NA * (a1 - a0)) / (2 * Math.PI)));
    const ring = (r: Radius) => Array.from({ length: n + 1 }, (_, i) => {
      const t = a0 + ((a1 - a0) * i) / n, R = r(t);
      return [R * Math.cos(t), R * Math.sin(t)] as P2;
    });
    stripCache.set(key, (m = faceStrip(ring(rIn), ring(rOut), H + FACE)));
  }
  return m;
}
/** Cells round a whole turn of the neuroepithelium. */
const CELLS = 54;
/** A cut face: the tissue's colour, lighter (the outside is the darker one). */
const cut = (c: string) => mixHex(c, '#ffffff', 0.22);
/** The mesenchyme of the embryo's back: the ground of the block, the mesoderm's warm tone. */
const BODY = '#f1dcd2';
const BODY_DEEP = '#a98a80';
/** A disc on the bed (the far end of a lumen). */
const prismAt = (r: number, z: number): Parts => {
  const m = cachedMesh('sec19-disc', [q4(r), z], () => extrudeLoops([Array.from({ length: 48 }, (_, i) => [r * Math.cos((i / 48) * 2 * Math.PI), r * Math.sin((i / 48) * 2 * Math.PI)] as P2)], z - 0.05, z));
  return { mesh: m, hit: m };
};
const bands = (key: string, rIn: Radius, rOut: Radius, spans: [number, number][]): Parts => {
  const meshes = spans.map((s, i) => bandAt(`${key}:${i}`, rIn, rOut, s[0], s[1]));
  const p = mergeParts(meshes.map((m) => ({ mesh: m, hit: m })))!;
  return p;
};

// ———————————————————————— the folding plate (before the tube closes) ————————————————————————

/** A point of the folding plate: arc position s (−W..W), across offset o (thickness), fold f. */
function plateAt(s: number, o: number, f: number): [number, number] {
  const k = Math.max(1e-4, (f * Math.PI) / W);
  const a = s * k;
  const r = 1 / k;
  // Mid-line of the band: a circle arc of radius r touching y = −R4 at s = 0.
  const x = r * Math.sin(a), y = -R4 + r * (1 - Math.cos(a));
  // The band's normal (towards the arc's centre is inwards).
  const nx = -Math.sin(a), ny = Math.cos(a);
  return [x - nx * o, y - ny * o];
}
/** The plate's outline between two arc positions: its outer (ventral) face one way, its inner (lumen) face back. */
function plateLoop(f: number, s0: number, s1: number): { outer: P2[]; inner: P2[] } {
  const n = Math.max(6, Math.round((56 * (s1 - s0)) / (2 * W)));
  const S = Array.from({ length: n + 1 }, (_, i) => lerp(s0, s1, i / n));
  return { outer: S.map((s) => plateAt(s, T4 / 2, f)), inner: S.map((s) => plateAt(s, -T4 / 2, f)) };
}
function plateMesh(f: number, s0: number, s1: number): Mesh {
  const { outer, inner } = plateLoop(f, s0, s1);
  return extrudeLoops([[...outer, ...inner.reverse()]], ZBACK, H);
}

/** A flat strip between two lines at z, two vertices a station (the layout `sectionRelief` reads), facing +z. */
function faceStrip(A: P2[], B: P2[], z: number): Mesh {
  const n = A.length;
  const pos: number[] = [], nrm: number[] = [], uv: number[] = [], idx: number[] = [];
  for (let i = 0; i < n; i++)
    for (const [k, p] of [A[i], B[i]].entries()) {
      pos.push(p[0], p[1], z);
      nrm.push(0, 0, 1);
      uv.push(i / (n - 1), k);
    }
  const m = Math.floor(n / 2);
  const up = (B[m][0] - A[m][0]) * (A[Math.min(n - 1, m + 1)][1] - A[m][1]) - (B[m][1] - A[m][1]) * (A[Math.min(n - 1, m + 1)][0] - A[m][0]) > 0;
  for (let i = 0; i + 1 < n; i++) {
    const a = i * 2, b = a + 1, c = a + 2, d = a + 3;
    if (up) idx.push(a, b, c, b, d, c);
    else idx.push(a, c, b, b, c, d);
  }
  return { pos: new Float32Array(pos), nrm: new Float32Array(nrm), uv: new Float32Array(uv), idx: new Uint32Array(idx) };
}
/** A cut face of columnar cells (their nuclei and borders), with the plain strip to point at. */
const cellFace = (strip: Mesh, cells: number): Parts => ({ mesh: sectionRelief(strip, Math.max(1, Math.round(cells))), hit: strip });

/** A line moved sideways by d (to the left of its direction). */
const offsetLine = (pts: P2[], d: number): P2[] =>
  pts.map((p, i) => {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    return [p[0] - ((b[1] - a[1]) / l) * d, p[1] + ((b[0] - a[0]) / l) * d];
  });
const mirror = (l: P2[]) => l.map(([x, y]) => [-x, y] as P2);

/**
 * The surface ectoderm's mid-line on the embryo's left, from its inner end to the block's side: attached at the fold's
 * tip while the plate is open, a sheet over the tube (from the midline) once it has closed.
 */
function ectoHalf(f: number, up = 0): P2[] {
  const tip = plateAt(W, 0, f);
  const n = 30;
  const closed = ss(0.88, 1, f);
  return Array.from({ length: n + 1 }, (_, i) => {
    const u = i / n;
    const xOpen = lerp(tip[0], XB, u), yOpen = lerp(tip[1], -R4 + 0.02 + 0.04 * u, ss(0, 0.6, u));
    const xC = lerp(0, XB, u), yC = lerp(R4 + 0.48 + up, 0.42 + 0.7 * up, ss(0.2, 1, u));
    return [lerp(xOpen, xC, closed), lerp(yOpen, yC, closed)] as P2;
  });
}
/** The back grows with the cord in it (`up`: how far the skin has risen over the closed tube). */
const backUp = (m: number) => 0.45 * ss(-1, 0, m) + 0.1 * ss(0, 1, m);
/** The skin's height at x (its mid-line). */
function ectoY(f: number, x: number, up = 0): number {
  const l = ectoHalf(f, up);
  for (let i = 0; i + 1 < l.length; i++) if (x <= l[i + 1][0]) return lerp(l[i][1], l[i + 1][1], clamp01((x - l[i][0]) / Math.max(1e-6, l[i + 1][0] - l[i][0])));
  return l[l.length - 1][1];
}
/** The skin, from the block's far end to just short of the cut faces' plane (it meets the plate at the fold's tip). */
function ectoMesh(f: number, up: number): Mesh {
  const half = ectoHalf(f, up);
  if (half[0][0] < 1e-3) {
    const line = [...mirror(half).reverse(), ...half.slice(1)];
    return extrudeLoops([[...offsetLine(line, -ECTO_T), ...offsetLine(line, ECTO_T).reverse()]], ZBACK, H - FACE);
  }
  const left = [...offsetLine(half, -ECTO_T), ...offsetLine(half, ECTO_T).reverse()];
  return extrudeLoops([left, mirror(left)], ZBACK, H - FACE);
}

/**
 * The mesenchyme of the embryo's back, in section: everything under the skin, down to the block's floor. While the
 * plate is open the outline leaves the skin where it meets the fold and goes round the plate's outer face, so the
 * groove stays open to the outside; once the skin has closed over the tube (`open` false) the body is whole and the
 * tube lies in it.
 */
function bodyLoop(f: number, up: number): { loop: P2[]; open: boolean } {
  // A hair into the skin and the plate: two surfaces in one place flicker, a gap shows the void.
  const tuck = 0.012;
  const under = offsetLine(ectoHalf(f, up), -(ECTO_T - tuck));
  const k = Math.max(1e-4, (f * Math.PI) / W);
  const r = 1 / k, cy = -R4 + r, Rout = r + T4 / 2 - tuck;
  // The plate and its groove: the disc of its outer face, as far round as the plate goes (a little past its tip).
  const inPlate = (p: P2) => f < 0.999 && Math.hypot(p[0], p[1] - cy) < Rout && Math.atan2(Math.abs(p[0]), cy - p[1]) < (W + 0.1) * k;
  const side: P2[] = [];
  let arc: P2[] = [];
  for (let i = under.length - 1; i >= 0; i--) {
    if (!inPlate(under[i])) {
      side.push(under[i]);
      continue;
    }
    if (i === under.length - 1) break;
    let a = under[i + 1], b = under[i];
    for (let n = 0; n < 24; n++) {
      const mid: P2 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
      if (inPlate(mid)) b = mid;
      else a = mid;
    }
    side.push(a);
    const a1 = Math.atan2(a[0], cy - a[1]);
    arc = Array.from({ length: 65 }, (_, j) => {
      const t = a1 * (1 - j / 32);
      return [Rout * Math.sin(t), cy - Rout * Math.cos(t)] as P2;
    });
    break;
  }
  return { loop: [[-XB, YB], [XB, YB], ...side, ...arc, ...mirror(side).reverse()], open: arc.length > 0 };
}

// ———————————————————————— context: notochord, paraxial mesoderm, aorta, adrenal ————————————————————————

/** A prism round the origin (a superellipse of half-axes rx, ry: n 2 an ellipse, more a rounded block), from −H to H. */
const prism = (rx: number, ry: number, n = 2, z1 = H): Parts => {
  const m = cachedMesh('sec19-prism', [rx, ry, n, z1], () =>
    extrudeLoops([Array.from({ length: 72 }, (_, i) => {
      const t = (i / 72) * 2 * Math.PI, c = Math.cos(t), sn = Math.sin(t);
      const R = (Math.abs(c / rx) ** n + Math.abs(sn / ry) ** n) ** (-1 / n);
      return [R * c, R * sn] as P2;
    })], -H, z1));
  return { mesh: m, hit: m };
};

/** Where the derivatives settle (left side; the right mirrors). */
const DRG: V3 = [1.12, 0.12, 0];
const CHAIN: V3 = [0.78, -1.45, 0];
const PREAORTIC: V3 = [0, -2.62, 0];
const ADRENAL: V3 = [1.55, -2.35, 0];
// The small pigment cells sit in the exposed ectoderm at the cut, where their route ends (their height is the skin's).
const MELANO: V3 = [2.2, 0.62, H];
const CREST_TOP: V3 = [0.22, R4 + 0.2, 0];
/** The somites: beside the tube, under the skin. */
const SOMITE = { x: 2.0, y: -0.35, rx: 0.56, ry: 0.55 };
/** Cells and their tracks lie on the cut face. */
const ZC = ZB + 0.03;
/** How far the adrenal gland stands out of the cut face (its medulla's cells a mound in its own face). */
const GLAND = 0.2;
const onFace = (p: V3): V3 => [p[0], p[1], Math.max(p[2], ZC)];
const ROUTE = (to: V3, via: V3): V3[] => L([[0.42, R4 + 0.12, ZC], onFace(via), onFace(to)], 24);

export function sectionModel(pose: SectionPose, o: SectionOpts = {}) {
  const items: Item3[] = [];
  const pts: Record<string, V3> = {};
  const dim = o.dim && o.dim.k > 0.001 ? o.dim : null;
  const k = dim ? dim.k : 0;
  const lit = (id: string | undefined, groups?: readonly string[]) => !dim || (!!id && dim.ids.includes(id)) || (groups ?? []).some((g) => dim.ids.includes(g));
  const put = (key: string, id: string | undefined, parts: Parts | null, color: string, deep: string, extra: Partial<Item3> = {}) => {
    if (!parts || (extra.opacity ?? 1) <= 0.01) return;
    const off = !!dim && !!id && !extra.ground && !extra.calm && !lit(id, extra.groups);
    items.push({ key, id, ...parts, color: off ? mixHex(color, '#c4bcbb', 0.45 * k) : color, deep: off ? mixHex(deep, '#7c7472', 0.45 * k) : deep, tissue: 'epithelium', ...extra });
  };
  const fold = clamp01(pose.fold);
  const m = Math.max(-1, Math.min(1, pose.mature));
  const mq = r3(m);
  const layers = clamp01(pose.layers), plates = clamp01(pose.plates), lat = clamp01(pose.lat);
  const tube = C19.tube, tubeD = C19.tubeDeep;

  // ———— context: the embryo's back, cut across ————
  const fq = q4(fold);
  // The cord of the 3rd month is wider: what lies beside it has moved out.
  const wide = ss(0, 1, m);
  const up = fold > 0.999 ? backUp(mq) : 0;
  const body = bodyLoop(fq, up);
  const bodyMesh = cachedMesh('sec19-body', [fq, up], () => extrudeLoops([body.loop], ZBACK, ZB));
  put('body', undefined, { mesh: bodyMesh, hit: bodyMesh }, BODY, BODY_DEEP, { tissue: 'mesenchyme', ground: true });
  put('noto', 'notokorda', prism(0.16, 0.16), '#b27ae8', '#4b2a78', { tissue: 'mesenchyme', calm: true, matrix: moveTo(0, -1.05), opacity: 1 - ss(0.5, 1, m + 1) * 0.6 });
  // The somites keep under the skin: low beside the open plate, up beside the tube once the back has closed over it.
  const somX = SOMITE.x + 0.3 * wide, somY = Math.min(SOMITE.y, ectoY(fq, SOMITE.x) - 0.22 - SOMITE.ry);
  for (const s of [1, -1]) put(`somite${s}`, 'mesodermo-paraxiala', prism(SOMITE.rx, SOMITE.ry, 3), '#f1c6ba', '#a47a70', { tissue: 'mesenchyme', quiet: true, calm: true, matrix: moveTo(s * somX, somY) });
  const aortaY = lerp(-1.55, -1.95, ss(0, 1, pose.chain + pose.preaortic));
  put('aorta', 'aorta-dortsalak', prism(0.3, 0.3), '#e0605a', '#7a201e', { tissue: 'vessel', calm: true, matrix: moveTo(0, aortaY) });
  put('aorta-blood', 'aorta-dortsalak', prism(0.19, 0.19), '#a02622', '#4e0e0c', { tissue: 'vessel', calm: true, outline: false, matrix: moveTo(0, aortaY, FACE) });
  pts['notokorda'] = [0, -1.05, H];
  pts['mesodermo-paraxiala'] = [somX, somY, H];
  pts['aorta-dortsalak'] = [0.24, aortaY, H];

  // ———— the neural plate / tube ————
  if (fold < 0.999) {
    const pm = (s0: number, s1: number) => cachedMesh('sec19-plate', [fq, s0, s1], () => plateMesh(fq, s0, s1));
    const face = (s0: number, s1: number) => cachedMesh('sec19-plate-face', [fq, s0, s1], () => {
      const l = plateLoop(fq, s0, s1);
      return faceStrip(l.outer, l.inner, H + FACE);
    });
    const crestFrom = W * 0.86;
    put('plate', 'plaka-neurala', mergeParts([{ mesh: pm(-crestFrom, crestFrom), hit: pm(-crestFrom, crestFrom) }]), tube, tubeD, { groups: ['hodi-neurala', 'tolesdura-neuralak'] });
    put('plate-face', 'plaka-neurala', cellFace(face(-crestFrom, crestFrom), 44), cut(tube), tubeD, { groups: ['hodi-neurala', 'tolesdura-neuralak'], outline: false });
    const crestParts = mergeParts([pm(-W, -crestFrom), pm(crestFrom, W)].map((mm) => ({ mesh: mm, hit: mm })));
    put('crest-edge', 'gandor-neurala', crestParts, C19.crest, C19.crestDeep, {});
    for (const sd of [1, -1]) put(`crest-face${sd}`, 'gandor-neurala', cellFace(sd > 0 ? face(crestFrom, W) : face(-W, -crestFrom), 4), cut(C19.crest), C19.crestDeep, { outline: false });
    // The skin has left the fold's tips and not yet closed: the groove's far end is the body.
    if (!body.open) put('lumen', undefined, prismAt(R4 / Math.max(fq, 0.5) - T4 / 2, ZB + 0.004), G19.cavity, G19.cavityDeep, { matrix: moveTo(0, -R4 + R4 / Math.max(fq, 0.5)), outline: false, ground: true });
    const tip = plateAt(W * 0.93, 0, fold);
    pts['plaka-neurala'] = [0, -R4 + 0.1, H];
    pts['tolesdura-neuralak'] = [plateAt(W * 0.6, T4 / 2, fold)[0], plateAt(W * 0.6, T4 / 2, fold)[1], H];
    pts['gandor-neurala'] = [tip[0], tip[1], H];
    pts['ildo-neurala'] = [0, -R4 + 0.1, H];
  } else {
    const lu = lumen(mq), ne = neuroEdge(mq), gr = greyEdge(mq, lat), ou = outerEdge(mq);
    const greyOut = atLeast(gr, ne, 0.004);
    const outer = atLeast(ou, greyOut, 0.03);
    const key = (n: string) => `${n}|${mq}|${r3(lat)}`;
    // Colours: one tube while nothing is told apart; the layers; then the plates (sensory light, motor dark).
    const layerC = { ne: mixHex(tube, '#9fb6f2', layers), mantle: mixHex(tube, '#6a86d6', layers), marg: mixHex(tube, '#e6dcc2', layers) };
    const alarC = (c: string) => mixHex(c, mixHex(c, '#ffffff', 0.38), plates);
    const basalC = (c: string) => mixHex(c, mixHex(c, '#20305a', 0.32), plates);
    const ALL: [number, number][] = [[-Math.PI, Math.PI]];
    // The lumen's far end: the cut face lies behind the tube, a recess and not the body's colour.
    const floor = cachedMesh('sec19-lumen', [mq], () => extrudeLoops([Array.from({ length: 72 }, (_, i) => {
      const t = (i / 72) * 2 * Math.PI, R = lu(t) + 0.01;
      return [R * Math.cos(t), R * Math.sin(t)] as P2;
    })], ZB - 0.05, ZB + 0.004));
    put('lumen', undefined, { mesh: floor, hit: floor }, G19.cavity, G19.cavityDeep, { outline: false, ground: true });
    /** The cut face of a band of columnar cells (`cells` a whole turn), span by span. */
    const faces = (n: string, rin: Radius, rout: Radius, spans: [number, number][], cells: number, id: string, color: string, groups: string[]) =>
      spans.forEach((sp, i) => {
        const strip = stripAt(`${key(n)}:${i}`, rin, rout, sp[0], sp[1]);
        put(`${n}-face${i}`, id, cellFace(strip, (cells * (sp[1] - sp[0])) / (2 * Math.PI)), cut(color), tubeD, { groups, outline: false });
      });
    const sides = (n: string, rin: Radius, rout: Radius, id: string, color: string, groups: string[], alarId: string, basalId: string, cells = 0) => {
      if (plates < 0.01) {
        put(n, id, bands(key(n), rin, rout, ALL), color, tubeD, { groups });
        if (cells) faces(n, rin, rout, ALL, cells, id, color, groups);
        return;
      }
      put(`${n}-alar`, alarId, bands(key(`${n}-a`), rin, rout, ALAR), alarC(color), tubeD, { groups: [id, ...groups, 'hegal-plaka'] });
      put(`${n}-basal`, basalId, bands(key(`${n}-b`), rin, rout, BASAL), basalC(color), tubeD, { groups: [id, ...groups, 'oinalde-plaka'] });
      put(`${n}-roof`, 'sabai-plaka', bands(key(`${n}-r`), rin, rout, [ROOF]), color, tubeD, { groups: [id, ...groups] });
      put(`${n}-floor`, 'zoru-plaka', bands(key(`${n}-f`), rin, rout, [FLOOR]), color, tubeD, { groups: [id, ...groups] });
      put(`${n}-lim`, 'ildo-mugatzailea', bands(key(`${n}-l`), rin, rout, LIMITANS), color, tubeD, { groups: [id, ...groups] });
      if (cells) {
        faces(`${n}-a`, rin, rout, ALAR, cells, alarId, alarC(color), [id, ...groups, 'hegal-plaka']);
        faces(`${n}-b`, rin, rout, BASAL, cells, basalId, basalC(color), [id, ...groups, 'oinalde-plaka']);
        faces(`${n}-r`, rin, rout, [ROOF], cells, 'sabai-plaka', color, [id, ...groups]);
        faces(`${n}-f`, rin, rout, [FLOOR], cells, 'zoru-plaka', color, [id, ...groups]);
      }
    };
    const adult = ss(0.55, 1, m);
    // As the lumen narrows, pick its fluid and its lining independently of the surrounding plates.
    if (mq > 0) {
      const canal = bandAt(`canal|${mq}`, () => 0, lu, -Math.PI, Math.PI);
      put('canal', 'hodi-ependimarioa', { mesh: canal, hit: canal }, C19.csf, C19.csfDeep, { groups: ['hodi-neurala'], opacity: ss(0, 0.35, mq), outline: false });
      put('ne', 'ependimo-geruza', bands(key('ne'), lu, ne, ALL), layerC.ne, tubeD, { groups: ['hodi-neurala', 'neuroepitelioa'] });
      faces('ne', lu, ne, ALL, CELLS, 'ependimo-geruza', layerC.ne, ['hodi-neurala', 'neuroepitelioa']);
    } else {
      sides('ne', lu, ne, 'neuroepitelioa', layerC.ne, ['hodi-neurala', 'neuroepitelioa', 'ependimo-geruza'], 'hegal-plaka', 'oinalde-plaka', CELLS);
    }
    sides('mantle', ne, greyOut, adult > 0.5 ? 'gai-grisa' : 'manto-geruza', mixHex(layerC.mantle, '#8f6470', adult), ['hodi-neurala', 'manto-geruza', 'gai-grisa', ...(lat > 0.5 ? ['alboko-adarra'] : [])], adult > 0.5 ? 'eremu-sentsitiboa' : 'hegal-plaka', adult > 0.5 ? 'eremu-motorra' : 'oinalde-plaka');
    sides('marg', greyOut, outer, adult > 0.5 ? 'gai-zuria' : 'geruza-marginala', mixHex(layerC.marg, C19.white, adult), ['hodi-neurala', 'geruza-marginala', 'gai-zuria'], adult > 0.5 ? 'eremu-sentsitiboa' : 'hegal-plaka', adult > 0.5 ? 'eremu-motorra' : 'oinalde-plaka');
    // The limiting membranes: inner on the lumen, outer on the surface (where the pia forms).
    if (m > -0.6) {
      const memb = ss(-0.6, -0.2, m);
      put('m-in', 'barneko-mintz-mugatzailea', bands(key('min'), lu, offset(lu, 0.012), ALL), '#ffffff', '#7a8090', { opacity: memb * (1 - adult), tissue: 'membrane' });
      put('m-out', adult > 0.5 ? 'pia-materra' : 'kanpoko-mintz-mugatzailea', bands(key('mout'), outer, offset(outer, 0.025), ALL), mixHex('#ffffff', C19.pia, adult), C19.piaDeep, { opacity: memb, tissue: 'membrane', groups: ['pia-materra'] });
    }
    // Names on the cranial face.
    const P = (t: number, r: Radius, f = 0.5, r2?: Radius): V3 => {
      const R = r2 ? lerp(r(t), r2(t), f) : r(t);
      return [R * Math.cos(t), R * Math.sin(t), H + 0.01];
    };
    pts['hodi-neurala'] = P(150 * D, ne, 0.5, greyOut);
    pts['neuroepitelioa'] = P(20 * D, lu, 0.5, ne);
    pts['ependimo-geruza'] = P(20 * D, lu, 0.5, ne);
    pts['barneko-mintz-mugatzailea'] = P(30 * D, lu, 0.5, offset(lu, 0.012));
    pts['manto-geruza'] = P(25 * D, ne, 0.5, greyOut);
    pts['geruza-marginala'] = P(30 * D, greyOut, 0.6, outer);
    pts['kanpoko-mintz-mugatzailea'] = P(40 * D, outer);
    pts['pia-materra'] = P(40 * D, outer);
    pts['hegal-plaka'] = P(40 * D, ne, 0.5, outer);
    pts['oinalde-plaka'] = P(-40 * D, ne, 0.5, outer);
    pts['sabai-plaka'] = P(90 * D, ne, 0.6, outer);
    pts['zoru-plaka'] = P(-90 * D, ne, 0.6, outer);
    pts['ildo-mugatzailea'] = P(0, lu);
    pts['eremu-sentsitiboa'] = P(62 * D, ne, 0.5, greyOut);
    pts['eremu-motorra'] = P(-42 * D, ne, 0.5, greyOut);
    pts['gai-grisa'] = P(-42 * D, ne, 0.5, greyOut);
    pts['gai-zuria'] = P(20 * D, greyOut, 0.5, outer);
    pts['alboko-adarra'] = P(4 * D, ne, 0.7, greyOut);
    pts['hodi-ependimarioa'] = [0, 0, H + 0.01];
    pts['ornomuina'] = P(-60 * D, greyOut, 0.5, outer);
    // Neuroblasts leaving the neuroepithelium for the mantle.
    const bl = clamp01(pose.blasts);
    if (bl > 0.01) {
      const cells: (Parts | null)[] = [];
      for (let i = 0; i < 14; i++) {
        const t = ((i % 7) / 7) * Math.PI * 0.8 + 0.1 * Math.PI + (i >= 7 ? Math.PI : 0);
        const g = clamp01(bl * 1.6 - (i % 7) * 0.08);
        const r0 = ne(t) - 0.03, r1 = lerp(ne(t), greyOut(t), 0.55);
        const R = lerp(r0, r1, g);
        cells.push(blobParts({ center: [R * Math.cos(t), R * Math.sin(t), H + 0.015], radii: [0.035, 0.035, 0.012], rings: 6, sides: 8 }));
      }
      put('blasts', 'neuroblastoak', mergeParts(cells), '#f0c35a', '#7a5a10', { tissue: 'epithelium' });
      pts['neuroblastoak'] = P(55 * D, ne, 0.4, greyOut);
    }
  }
  // The surface ectoderm.
  const ecto = cachedMesh('sec19-ecto', [fq, up], () => ectoMesh(fq, up));
  put('ecto', 'azaleko-ektodermoa', { mesh: ecto, hit: ecto }, C19.ecto, '#2c4a8a', { groups: ['ektodermoa'], tissue: 'skin' });
  pts['azaleko-ektodermoa'] = [1.6, ectoY(fq, 1.6, up), H - FACE];

  // ———— the crest after closure: a plate on the tube, then two lumps going down each side ————
  const crest = clamp01(pose.crest), drg = clamp01(pose.drg);
  const drgX = DRG[0] + 0.32 * wide;
  if (fold > 0.95 && crest > 0.01) {
    const split = ss(0.25, 0.6, crest), down = ss(0.5, 1, crest);
    const lumps: (Parts | null)[] = [];
    for (const s of [1, -1]) {
      const c: V3 = [s * lerp(lerp(0.12, 0.35, split), drgX, down), lerp(CREST_TOP[1], DRG[1], down), ZB];
      lumps.push(blobParts({ center: c, radii: [lerp(0.28, 0.2, split) * (1 + 0.4 * drg), lerp(0.1, 0.16, down) * (1 + 0.6 * drg), (H - ZB) * 0.98], rings: 10, sides: 14 }));
    }
    const settled = drg > 0.5;
    put('crest', settled ? 'gongoil-errakideoak' : 'gandor-neurala', mergeParts(lumps), mixHex(C19.crest, C19.sens, 0.55 * drg), C19.crestDeep, { groups: ['gandor-neurala'] });
    pts['gandor-neurala'] = [lerp(0.25, drgX, down), lerp(CREST_TOP[1], DRG[1], down), H];
    pts['gongoil-errakideoak'] = [drgX, DRG[1], H];
  }

  // ———— the derivatives, one by one ————
  // A cluster of cells on the cut face: a low mound standing out of it (`zr` its height, as a share of the block's).
  const derivative = (key: string, id: string, to: V3, via: V3, g: number, color: string, deep: string, r: V3, pin: V3, zr = 0.6) => {
    if (g <= 0.01) return;
    const tracks = mergeParts([1, -1].map((s) => vessel(ROUTE(to, via).map((q) => X(s, q)), { r0: 0.04, r1: 0.04, sides: 8 }, Math.min(1, g * 1.4))));
    put(`${key}-track`, 'gandor-neurala', tracks, C19.crest, C19.crestDeep, { opacity: 1 - ss(0.8, 1, g) });
    const at: V3 = [to[0], to[1], Math.max(to[2], ZB)];
    const cl = mergeParts([1, -1].map((s) => blobParts({ center: X(s, at), radii: [r[0] * ss(0.4, 1, g), r[1] * ss(0.4, 1, g), (H - ZB) * zr], rings: 10, sides: 12 })));
    put(key, id, cl, mixHex(C19.crest, color, ss(0.6, 1, g)), deep, { groups: ['gandor-neurala'] });
    pts[id] = pin;
  };
  derivative('chain', 'gongoil-sinpatikoak', CHAIN, [1.1, -0.6, 0], pose.chain, C19.symp, C19.sympDeep, [0.17, 0.17, 0], [CHAIN[0], CHAIN[1], H]);
  derivative('preao', 'aorta-aurreko-gongoilak', [0.2, PREAORTIC[1], 0], [1.0, -1.6, 0], pose.preaortic, C19.symp, C19.sympDeep, [0.14, 0.12, 0], [0.2, PREAORTIC[1], H]);
  derivative('adrenal', 'zelula-kromafinak', ADRENAL, [1.35, -1.2, 0], pose.adrenal, '#e9b44c', '#7a5410', [0.22, 0.19, 0], [ADRENAL[0], ADRENAL[1], ZB + GLAND + 0.08], (GLAND + 0.1) / (H - ZB)); // the medulla cells show through the gland's cut face
  const melano: V3 = [MELANO[0], ectoY(fq, MELANO[0], up), H];
  derivative('melano', 'melanozitoak', melano, [1.5, melano[1] - 0.1, 0], pose.melano, '#8a5530', '#3a200e', [0.085, 0.05, 0], melano, 0.09);
  const adrenalShow = ss(0, 0.5, pose.adrenal);
  if (adrenalShow > 0.01) {
    for (const s of [1, -1]) put(`adr-gland${s}`, 'giltzurrun-gaineko-muina', prism(0.46, 0.38, 2, ZB + GLAND), '#f0d9b4', '#8a6c40', { tissue: 'mesenchyme', opacity: adrenalShow, quiet: true, calm: true, matrix: moveTo(s * (ADRENAL[0] + 0.05), ADRENAL[1] - 0.02) });
    pts['giltzurrun-gaineko-muina'] = [ADRENAL[0] + 0.33, ADRENAL[1] - 0.2, ZB + GLAND];
  }
  // Schwann cells: small cells strung along a root leaving the tube.
  const sch = clamp01(pose.schwann);
  if (sch > 0.01) {
    const z = ZB + 0.06;
    const root = L([[0.62 + 0.3 * wide, -0.42, z], [1.35 + 0.3 * wide, -0.95, z], [2.0 + 0.3 * wide, -1.2, z], [2.75, -1.3, z]], 16);
    const parts: (Parts | null)[] = [vessel(root, { r0: 0.05, r1: 0.045, sides: 8 })];
    for (let i = 2; i < 15; i += 3) parts.push(blobParts({ center: root[i], radii: [0.1 * sch, 0.07 * sch, 0.07 * sch], rings: 6, sides: 8 }));
    put('schwann', 'schwann-zelulak', mergeParts(parts), mixHex(C19.crest, '#f5f0e0', 0.35), C19.crestDeep, { groups: ['gandor-neurala'] });
    pts['schwann-zelulak'] = root[8];
  }
  return { items, pts };
}
