import { add, cross, dot, len, mix3, mul, norm, sub, type M4, type V3 } from '@/lib/three-d/math';
import { blob, curve3, grid, merge, type Mesh } from '@/lib/three-d/mesh';
import { cachedMesh } from '@/lib/three-d/mesh-cache';
import { partition } from '@/lib/three-d/sdf';
import type { Item3 } from '@/lib/three-d/scene';
import { mixHex, tubeParts } from '@/components/scenes/week10/model3d';
import { CC } from '@/components/scenes/week1/conceptus-model';
import { C } from '@/lib/sim/palette';

/**
 * Topic 2 in 3D (notes 1–4: days 8, 9, 11–12 and 13): one conceptus sinking into one block of endometrium, cut
 * by one plane, so the four stages are one model and one camera (docs/quality/3d-quality-bar.md, "one body, one
 * camera"). It runs on from topic 1's implantation (the same half-cut blastocyst, the same colours: trophoblast
 * green, embryoblast blue, endometrium pink).
 *
 * - Day 8: the trophoblast splits into the cytotrophoblast (cells, light green) and the syncytiotrophoblast (a
 *   many-nucleated mass, dark green, thickest at the embryonic pole, invading the stroma); the embryoblast into
 *   the epiblast (tall blue cells) and the hypoblast (small yellow cells): the bilaminar disc. Spaces open
 *   between the epiblast's cells and join into the amniotic cavity, roofed by the amnioblasts. The stroma
 *   swells (oedema), its vessels widen, its glands secrete.
 * - Day 9: almost fully in; a fibrin plug closes the epithelium where it entered. Vacuoles open in the
 *   syncytium and grow into lacunae (the lacunar period); hypoblast cells spread down the cytotrophoblast's inner
 *   face (Heuser's membrane): the blastocoel becomes the primitive yolk sac. The vessels become sinusoids.
 * - Days 11–12: the lacunae join into a network; the syncytium breaks into the sinusoids and maternal blood
 *   fills the network (the first uteroplacental circulation). Extraembryonic mesoderm fills the space between
 *   the cytotrophoblast and the amnion / yolk sac; spaces open in it and fuse into the chorionic cavity,
 *   leaving the somatopleure (outer) and the splanchnopleure (round the yolk sac), joined by the connecting
 *   stalk. The decidual reaction spreads from the implantation site.
 * - Day 13: the epithelium has closed (a bulge into the uterine cavity); cytotrophoblast columns push into the
 *   syncytium (primary villi; some cut across, as the notes' figure A); the chorionic plate; the secondary yolk
 *   sac, smaller, and the exocoelomic cysts left in the chorionic cavity.
 *
 * Frame: y up (deep endometrium; the embryonic pole), the epithelium's surface at y = 0, the uterine cavity
 * below; z towards the viewer. Everything is cut by the plane z = 0 and only its back half is drawn, so the cut
 * face reads as the notes' sections. What lies on the cut face only (lacunae, villi, cells, bubbles) is drawn as
 * thin plates just in front of it.
 */

export interface ImplantPose {
  /** Development day (7.6 … 13): the conceptus's size and how deep it is in the endometrium. */
  day: number;
  /** 0..1: the trophoblast splits into cyto- and syncytiotrophoblast (the syncytium grows out of it). */
  split: number;
  /** 0..1 (looped): cytotrophoblast cells divide, move into the syncytium and fuse with it. */
  fuse: number;
  /** 0..1: the embryoblast's cells become the epiblast (tall, blue) and the hypoblast (small, yellow). */
  layers: number;
  /** 0..1: spaces between the epiblast's cells (0–0.5), joined into the amniotic cavity (0.5–1). */
  amnion: number;
  /** 0..1: the endometrium swells: fluid between its cells, wider vessels, secreting glands. */
  oedema: number;
  /** 0..1: the hole in the epithelium where the conceptus went in (1 wide … 0 closed). */
  hole: number;
  /** 0..1: the fibrin plug in that hole. */
  plug: number;
  /** 0..1: vacuoles open in the syncytium and swell. */
  vac: number;
  /** 0..1: the vacuoles grow into lacunae. */
  lac: number;
  /** 0..1: Heuser's membrane spreads down the cytotrophoblast's inner face. */
  heuser: number;
  /** 0..1: the vessels round the conceptus widen into sinusoids. */
  sinus: number;
  /** 0..1: the lacunae grow into one another: the lacunar network. */
  net: number;
  /** 0..1: the syncytium breaks into the sinusoids. */
  erode: number;
  /** 0..1: maternal blood fills the network from the broken sinusoids. */
  blood: number;
  /** 0..1: the extraembryonic mesoderm appears and thickens. */
  meso: number;
  /** 0..1: spaces open in the mesoderm (0–0.5), fuse into the chorionic cavity (0.5–1). */
  coelom: number;
  /** 0..1: the decidual reaction spreads from the implantation site. */
  decid: number;
  /** 0..1: cytotrophoblast columns push into the syncytium (primary villi). */
  villi: number;
  /** 0..1: the secondary yolk sac (new hypoblast lining 0–0.4, the sac shrinks 0.4–0.85, cysts left behind). */
  ys2: number;
  /** 0..1: the epithelium closes over the site and bulges into the cavity. */
  close: number;
  /** 0..1: a little bleeding from the site into the uterine cavity (day 13). */
  bleed: number;
}

export const IP0: ImplantPose = {
  day: 7.6, split: 0, fuse: 0, layers: 0, amnion: 0, oedema: 0, hole: 1, plug: 0, vac: 0, lac: 0, heuser: 0, sinus: 0,
  net: 0, erode: 0, blood: 0, meso: 0, coelom: 0, decid: 0, villi: 0, ys2: 0, close: 0, bleed: 0,
};

export interface ImplantOpts {
  dim?: { ids: readonly string[]; k: number } | null;
}

/** Colours: topic 1's trophoblast and embryoblast, the palette's tissues (same structure, same look). */
export const IC = {
  troph: CC.troph,
  cyto: C.cyto,
  cytoDeep: '#2f8a52',
  cytoNucleus: '#2c6b43',
  syn: C.syncytio,
  synDeep: C.syncytioDeep,
  synNucleus: '#06301f',
  embryo: CC.embryo,
  epi: C.epiblast,
  epiDeep: '#2f56a8',
  hypo: C.hypoblast,
  hypoDeep: '#9a6d12',
  amnioblast: C.amnioblast,
  amnionCavity: '#c2dbff',
  heuser: '#f7d98a',
  yolk: '#f6e3b0',
  stroma: CC.stromaCut,
  stromaDeep: '#a85a6c',
  decid: '#f6dcae',
  epith: C.epithelium,
  gland: C.gland,
  myo: C.myometrium,
  vessel: '#c8324c',
  blood: '#c51d38',
  lacuna: '#dff2ec',
  fibrin: C.fibrin,
  meso: C.mesoExtra,
  mesoDeep: '#a85a3c',
  somato: '#f2a97e',
  splanch: '#eb9569',
  chorion: '#e7ecff',
  fluid: '#eef6ff',
  lumen: '#cf8fa0',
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
const q = (x: number, s = 100) => Math.round(x * s) / s;
/** A piecewise-linear table, clamped at its ends. */
const table = (pts: readonly (readonly [number, number])[]) => (x: number) => {
  if (x <= pts[0][0]) return pts[0][1];
  for (let i = 1; i < pts.length; i++) if (x <= pts[i][0]) return lerp(pts[i - 1][1], pts[i][1], (x - pts[i - 1][0]) / (pts[i][0] - pts[i - 1][0]));
  return pts[pts.length - 1][1];
};

// ———————————————————————————— sizes ————————————————————————————

/** The cytotrophoblast's outer radius by day (the trophoblast grows faster than the disc). */
const R_OF = table([[7.6, 1.0], [8, 1.0], [9, 1.05], [11.5, 1.3], [13, 1.6]]);
/** The conceptus's centre height by day (0 = the epithelium's surface): partly in, almost all in, all in. */
const CY_OF = table([[7.6, -0.25], [8, 0.42], [9, 1.12], [11.5, 1.5], [13, 1.98]]);
/** The cytotrophoblast's thickness. */
const TC = 0.09;
/** The epithelium's thickness. */
const EPI = 0.1;
/** The endometrial block: half width, depth (back face), the top of the endometrium and of the myometrium. */
const WX = 4.1;
const WZ = -2.6;
const TOP = 4.5;
const MYO_TOP = 5.1;
/** The embryo's parts: epiblast and hypoblast thicknesses, the amniotic roof, the cap they need under the cyto. */
const HE = 0.15;
const HH = 0.07;
const TA = 0.035;
const CAP = 0.32;

/** The settled centre of the conceptus on a day (cameras aim at it). */
export const centreOf = (day: number): V3 => [0, CY_OF(day), 0];
export const radiusOf = (day: number) => R_OF(day);

// ———————————————————————————— geometry helpers ————————————————————————————

/** A direction on the half sphere z ≤ 0 round a pole (θ from the pole, φ ∈ [π, 2π]). */
function frameOf(pole: V3): [V3, V3] {
  const e3: V3 = [0, 0, 1];
  const e1 = norm(cross(pole, e3));
  return [e1, e3];
}
const dirAt = (pole: V3, e1: V3, e3: V3, th: number, ph: number): V3 => {
  const s = Math.sin(th);
  return [e1[0] * s * Math.cos(ph) + pole[0] * Math.cos(th) + e3[0] * s * Math.sin(ph), e1[1] * s * Math.cos(ph) + pole[1] * Math.cos(th) + e3[1] * s * Math.sin(ph), e1[2] * s * Math.cos(ph) + pole[2] * Math.cos(th) + e3[2] * s * Math.sin(ph)];
};

interface HalfShell {
  outer: Mesh | null;
  inner: Mesh | null;
  rim: Mesh | null;
}

/**
 * The back half (z ≤ 0) of a shell round centre c whose radii depend on the direction: `ro(d)` outside, `ri(d)`
 * inside (null: a solid, its cut face a disc), over θ ∈ [th0, th1] from `pole` (in the xy plane). Returns the
 * outer surface (facing out), the inner surface (facing in: a cavity seen through the cut) and the cut face.
 */
function halfShell(key: string, deps: readonly number[], c: V3, pole: V3, ro: (d: V3) => number, ri: ((d: V3) => number) | null, th0: number, th1: number, parts: { outer?: boolean; inner?: boolean; rim?: boolean }, nu = 56, nv = 32): HalfShell {
  const [e1, e3] = frameOf(pole);
  const P = (u: number, v: number, r: (d: V3) => number) => {
    const d = dirAt(pole, e1, e3, lerp(th0, th1, v), Math.PI + u * Math.PI);
    return add(c, mul(d, r(d)));
  };
  const mid = dirAt(pole, e1, e3, (th0 + th1) / 2, Math.PI * 1.5);
  const outer = parts.outer ? cachedMesh(`${key}-o`, deps, () => grid(nu, nv, (u, v) => P(u, v, ro), add(c, mul(mid, 50)))) : null;
  const inner = parts.inner && ri ? cachedMesh(`${key}-i`, deps, () => grid(nu, nv, (u, v) => P(u, v, ri), c)) : null;
  const rim = parts.rim
    ? cachedMesh(`${key}-r`, deps, () =>
        merge(
          [Math.PI, Math.PI * 2].map((ph) =>
            grid(nv * 2, 2, (u, v) => {
              const d = dirAt(pole, e1, e3, lerp(th0, th1, u), ph);
              const a = ri ? ri(d) : 0;
              return add(c, mul(d, lerp(a, Math.max(a, ro(d)), v)));
            }, [c[0], c[1], c[2] + 50]),
          ),
        ),
      )
    : null;
  return { outer, inner, rim };
}

/** A unit sphere (placed and sized by each item's matrix), and a coarse one. */
const UNIT = (fine: boolean) => cachedMesh('w2-unit', [fine ? 1 : 0], () => blob({ center: [0, 0, 0], radii: [1, 1, 1], rings: fine ? 18 : 8, sides: fine ? 24 : 12 }));
function placeM(c: V3, axes: readonly [V3, V3, V3], r: V3): M4 {
  const m = new Float32Array(16);
  for (let k = 0; k < 3; k++) {
    m[k * 4] = axes[k][0] * r[k];
    m[k * 4 + 1] = axes[k][1] * r[k];
    m[k * 4 + 2] = axes[k][2] * r[k];
  }
  m[12] = c[0];
  m[13] = c[1];
  m[14] = c[2];
  m[15] = 1;
  return m;
}
const AX: readonly [V3, V3, V3] = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];

/** Many small ellipsoids as one mesh (cells, plates on the cut face). Each: centre, the in-plane angle, radii. */
type Bit = { c: V3; a: number; r: V3 };
const bitsMesh = (bits: readonly Bit[], rings = 6, sides = 10) =>
  bits.length
    ? merge(
        bits.map((b) =>
          blob({ center: b.c, radii: b.r, axes: [[Math.cos(b.a), Math.sin(b.a), 0], [-Math.sin(b.a), Math.cos(b.a), 0], [0, 0, 1]], rings, sides }),
        ),
      )
    : null;

/** The far root of a ray (from p, along unit d) with a sphere (centre c, radius r); p inside. */
function sphereExit(p: V3, d: V3, c: V3, r: number) {
  const o = sub(p, c);
  const b = dot(o, d);
  const k = b * b - (dot(o, o) - r * r);
  return k < 0 ? 0 : -b + Math.sqrt(k);
}
/** The far root with an ellipsoid (centre c, radii rx, ry, rx round y); 0 when missed. */
function ellipsoidExit(p: V3, d: V3, c: V3, rx: number, ry: number) {
  const o: V3 = [(p[0] - c[0]) / rx, (p[1] - c[1]) / ry, (p[2] - c[2]) / rx];
  const e: V3 = [d[0] / rx, d[1] / ry, d[2] / rx];
  const a = dot(e, e), b = dot(o, e), cc = dot(o, o) - 1;
  const k = b * b - a * cc;
  return k < 0 ? 0 : (-b + Math.sqrt(k)) / a;
}

// ———————————————————————————— the endometrium ————————————————————————————

/** Where the epithelium's surface is (its underside is EPI lower): the bulge of day 13 hangs into the cavity. */
const surfaceY = (x: number, z: number, bulge: number) => -bulge * 0.3 * Math.exp(-(x * x + z * z) / 2.6);

/** Glands: corkscrew tubes from the surface up into the stroma, lying on the cut face, clear of the conceptus. */
const GLAND_X = [-3.55, -2.65, 2.7, 3.6];
const GLANDS = GLAND_X.map((x0, i) =>
  curve3(
    Array.from({ length: 12 }, (_, k): V3 => {
      const u = k / 11;
      return [x0 + 0.12 * Math.sin(u * 15 + i * 1.7) * (0.4 + u), -EPI + u * (2.5 + 0.35 * (i % 2)), -0.045];
    }),
    60,
  ),
);
/** The deep vessels (far from the site), as short wavy tubes on the cut face. */
const FAR_VESSELS: { p: V3; a: number; l: number }[] = [
  [-3.2, 3.4, 0.4], [-1.7, 4.05, -0.3], [0.2, 4.2, 0.2], [1.9, 3.95, 0.6], [3.25, 3.1, -0.5], [-3.15, 1.35, 1.2], [3.15, 1.6, 1.0],
  [-2.1, 2.6, 0.9], [2.15, 2.75, -0.8], [-3.7, 4.1, 0.1], [3.7, 4.05, 2.4],
].map(([x, y, a], k) => ({ p: [x, y, -0.03] as V3, a, l: 0.34 + 0.18 * hash(k + 3) }));
/** Vessels round the conceptus (they widen into sinusoids): angle from the top, distance off the syncytium. */
const NEAR_VESSELS = [
  { psi: -1.05, e: 0.24, l: 0.5, breach: false },
  { psi: -0.62, e: 0.14, l: 0.46, breach: true },
  { psi: -0.2, e: 0.3, l: 0.42, breach: false },
  { psi: 0.25, e: 0.16, l: 0.5, breach: true },
  { psi: 0.7, e: 0.26, l: 0.46, breach: false },
  { psi: 1.12, e: 0.15, l: 0.44, breach: true },
  { psi: 1.55, e: 0.3, l: 0.4, breach: false },
  { psi: -1.5, e: 0.2, l: 0.38, breach: false },
];

// ———————————————————————————— the model ————————————————————————————

export function implantModel(pose: ImplantPose, o: ImplantOpts = {}) {
  const items: Item3[] = [];
  const pts: Record<string, V3> = {};
  const dim = o.dim;
  const lit = (id: string, groups?: readonly string[]) => !dim || dim.k <= 0.001 || dim.ids.includes(id) || (groups ?? []).some((g) => dim.ids.includes(g));
  // Solids keep their opacity (the stage greys what is not lit); only see-through parts fade further.
  const fade = (id: string, groups?: readonly string[]) => (lit(id, groups) ? 1 : 1 - 0.5 * dim!.k);
  const fine = UNIT(true), coarse = UNIT(false);

  const day = pose.day;
  const R = R_OF(day);
  const Ri = R - TC;
  const cy = CY_OF(day);
  const O: V3 = [0, cy, 0];
  const split = clamp01(pose.split);
  const close = clamp01(pose.close);
  const meso = clamp01(pose.meso);
  const coel = clamp01(pose.coelom);
  const villi = clamp01(pose.villi);
  const ys2 = clamp01(pose.ys2);
  // The bulge the site makes into the cavity (seen from days 11–12; whole once the epithelium has closed).
  const bulge = Math.max(close, 0.7 * ss(9.2, 11.5, day));
  const dq = q(day, 40);
  // The trophoblast's identity as it splits: topic 1's green → the light cytotrophoblast.
  const cytoCol = mixHex(IC.troph, IC.cyto, split);
  const chorionNow = villi > 0.3;

  // ———— the syncytiotrophoblast's thickness round the conceptus ————
  // Thick at the embryonic pole, thin at the sides; on day 8 the abembryonic third is still bare cytotrophoblast,
  // by day 9 it is all round. Lumpy where it invades the stroma.
  const cover = ss(8.15, 9.0, day);
  const tTop = 0.42 * split * lerp(1, 1.22, ss(9, 13, day));
  const lump = (d: V3) => 1 + 0.32 * Math.sin(5.3 * d[0] + 1.1) * Math.sin(4.1 * d[1] + 0.4) + 0.18 * Math.sin(9.1 * d[0] - 3.3 * d[2] + 2.0);
  const T = (d: V3) => tTop * ss(-0.4 - 0.5 * cover, 0.95, d[1]) * lump(d) + split * cover * 0.1 * (1 + 0.25 * Math.sin(d[0] * 11 + d[2] * 7));
  const Tc = (d: V3) => Math.max(0, T(d));
  const rSyn = (d: V3) => R + Tc(d);
  // Cobbled cytotrophoblast surface (one dome per cell).
  const cob = (d: V3) => R * (1 + 0.012 * Math.cos(d[0] * 26) * Math.cos(d[1] * 26) * Math.cos(d[2] * 26));
  const T_DEPS = [dq, q(split, 50)];

  // ———— the trophoblast: cytotrophoblast (cells) and syncytiotrophoblast (mass) ————
  const trophG = chorionNow ? ['korioia', 'blastozistoa'] : ['blastozistoa'];
  {
    const S = halfShell('w2-cyto', [dq], O, [0, 1, 0], cob, () => Ri, 0, Math.PI, { outer: true, inner: true, rim: true });
    const base = { id: 'zitotrofoblastoa', groups: [...trophG, 'trofoblastoa', 'kontzeptua'], color: cytoCol, deep: IC.cytoDeep, tissue: 'epithelium' as const, opacity: 1 };
    items.push({ key: 'cyto-out', mesh: S.outer!, ...base });
    // The inner face is the blastocoel's (later the cavities') wall: Heuser's membrane and the mesoderm cover it.
    items.push({ key: 'cyto-in', mesh: S.inner!, ...base, groups: [...base.groups, ...(pose.heuser < 0.5 ? ['blastozelea'] : [])], color: mixHex(cytoCol, '#ffffff', 0.15) });
    items.push({ key: 'cyto-rim', mesh: S.rim!, ...base, color: mixHex(cytoCol, '#ffffff', 0.1) });
    // The cells on the cut: a ring of cuboidal cells, each with its nucleus (cell borders show: not a syncytium).
    const n = Math.round((2 * Math.PI * (R - TC / 2)) / 0.105);
    const cells: Bit[] = [], nuc: Bit[] = [];
    for (let k = 0; k < n; k++) {
      const a = (k / n) * Math.PI * 2;
      const d: V3 = [Math.sin(a), Math.cos(a), 0];
      const c = add(O, mul(d, R - TC / 2));
      cells.push({ c: [c[0], c[1], 0.004], a: -a, r: [0.047, TC * 0.48, 0.004] });
      nuc.push({ c: [c[0], c[1], 0.009], a: -a, r: [0.016, 0.013, 0.003] });
    }
    const cm = cachedMesh('w2-cyto-cells', [dq], () => bitsMesh(cells)!);
    items.push({ key: 'cyto-cells', id: 'zitotrofoblastoa', groups: base.groups, mesh: cm, color: mixHex(cytoCol, '#ffffff', 0.18), deep: IC.cytoDeep, tissue: 'epithelium', opacity: 1, calm: true });
    items.push({ key: 'cyto-nuclei', id: 'zitotrofoblastoa', groups: base.groups, mesh: cachedMesh('w2-cyto-nuc', [dq], () => bitsMesh(nuc, 4, 8)!), color: IC.cytoNucleus, deep: darker(IC.cytoNucleus), tissue: 'epithelium', opacity: split, outline: false, calm: true });
    const a = 1.05;
    pts['zitotrofoblastoa'] = add(O, [Math.sin(a) * (R - TC / 2), Math.cos(a) * (R - TC / 2), 0.012]);
    pts['blastozistoa'] = add(O, [-Math.sin(2.35) * (R - TC / 2), Math.cos(2.35) * (R - TC / 2), 0.012]);
    pts['trofoblastoa'] = pts['zitotrofoblastoa'];
  }
  if (split > 0.01) {
    const S = halfShell('w2-syn', T_DEPS, O, [0, 1, 0], rSyn, () => R + 0.002, 0, Math.PI, { outer: true, rim: true }, 72, 40);
    const groups = [...trophG, 'trofoblastoa', 'kontzeptua', ...(pose.vac > 0.05 ? ['garai-lakunarra'] : [])];
    items.push({ key: 'syn-out', id: 'sinzitiotrofoblastoa', groups, mesh: S.outer!, color: IC.syn, deep: IC.synDeep, tissue: 'epithelium', opacity: 1 });
    items.push({ key: 'syn-rim', id: 'sinzitiotrofoblastoa', groups, mesh: S.rim!, color: mixHex(IC.syn, '#ffffff', 0.06), deep: IC.synDeep, tissue: 'epithelium', opacity: 1 });
  }
  /** A point on the syncytium's cut face: angle ψ from the top (clockwise), f across its thickness. */
  const synAt = (psi: number, f: number, z = 0.012): V3 => {
    const d: V3 = [Math.sin(psi), Math.cos(psi), 0];
    const p = add(O, mul(d, R + f * Tc(d)));
    return [p[0], p[1], z];
  };
  if (split > 0.3) pts['sinzitiotrofoblastoa'] = synAt(-0.35, 0.55);

  // ———— lacunae (vacuoles → lacunae → network, empty → maternal blood) and the syncytium's nuclei ————
  const vac = clamp01(pose.vac), lac = clamp01(pose.lac), net = clamp01(pose.net), blood = clamp01(pose.blood);
  // Seeds on the cut face (ψ, f): most at the embryonic pole. Kept clear of the name points.
  const LAC = LACUNAE;
  if (split > 0.3) {
    const nuclei: Bit[] = [];
    NUCLEI.forEach(({ psi, f }) => {
      const d: V3 = [Math.sin(psi), Math.cos(psi), 0];
      if (Tc(d) < 0.05) return;
      const p = synAt(psi, f, 0.006);
      nuclei.push({ c: p, a: -psi, r: [0.017, 0.012, 0.003] });
    });
    items.push({ key: 'syn-nuclei', id: 'sinzitiotrofoblastoa', groups: ['blastozistoa', 'trofoblastoa'], mesh: cachedMesh('w2-syn-nuc', T_DEPS, () => bitsMesh(nuclei, 4, 8) ?? blob({ center: [0, -50, 0], radii: [0.001, 0.001, 0.001] })), color: IC.synNucleus, deep: '#000000', tissue: 'epithelium', opacity: split, outline: false, calm: true });
  }
  const lacOpen = vac > 0.01;
  if (lacOpen && split > 0.3) {
    const pale: Bit[] = [], red: Bit[] = [];
    const seen: { psi: number; f: number; rr: number; fill: number }[] = [];
    LAC.forEach((s, k) => {
      const d: V3 = [Math.sin(s.psi), Math.cos(s.psi), 0];
      const t = Tc(d);
      if (t < 0.12) return;
      // A vacuole first (each a little after the other), then a lacuna, then stretched along the network.
      const v = ss(s.at * 0.6, s.at * 0.6 + 0.4, vac);
      const rr = t * (0.06 * v + 0.12 * lac + 0.02 * net);
      if (rr < 0.006) return;
      const fmax = Math.min(s.f, 1 - s.f);
      const rn = Math.min(rr * (1 + 0.3 * net), fmax * t * 0.92);
      const rt = rr * (1 + 1.9 * net * s.join);
      const p = synAt(s.psi, s.f, 0.005);
      pale.push({ c: p, a: -s.psi, r: [rt, rn, 0.003] });
      // Blood comes in from the broken sinusoids: each lacuna fills in its turn along the network.
      const fill = ss(s.order * 0.65, s.order * 0.65 + 0.35, blood);
      if (fill > 0.02) red.push({ c: [p[0], p[1], 0.008], a: -s.psi, r: [rt * (0.35 + 0.6 * fill), rn * (0.35 + 0.6 * fill), 0.003] });
      seen.push({ psi: s.psi, f: s.f, rr: Math.min(rt, rn), fill });
      void k;
    });
    // Names on lacunae in the free side of the pole (left for the vacuoles, right for the lacunae, by a breach
    // for the blood).
    const pick = (psi: number, ok: (x: (typeof seen)[number]) => boolean) => {
      const c = seen.filter(ok).sort((a, b) => Math.abs(a.psi - psi) - Math.abs(b.psi - psi))[0];
      return c ? synAt(c.psi, c.f, 0.012) : null;
    };
    const named = pick(-0.75, (x) => x.rr > 0.01);
    const namedBig = pick(0.55, (x) => x.rr > 0.02) ?? named;
    const namedRed = pick(0.25, (x) => x.fill > 0.6);
    const deps = [...T_DEPS, q(vac, 40), q(lac, 40), q(net, 40)];
    const lacId = net > 0.5 ? 'sare-lakunarra' : lac > 0.4 ? 'lakuak' : 'bakuolak';
    const lacG = ['lakuak', 'bakuolak', 'sare-lakunarra', 'garai-lakunarra', 'sinzitiotrofoblastoa'];
    if (pale.length) items.push({ key: 'lacunae', id: lacId, groups: lacG, mesh: cachedMesh('w2-lac', deps, () => bitsMesh(pale)!), color: IC.lacuna, deep: '#5f8f80', tissue: 'membrane', opacity: 1, calm: true });
    if (red.length) items.push({ key: 'lacunae-blood', id: 'zirkulazio-uteroplazentarioa', groups: [...lacG, 'amaren-odola'], mesh: cachedMesh('w2-lac-red', [...deps, q(blood, 40)], () => bitsMesh(red)!), color: IC.blood, deep: '#6b0c1c', tissue: 'vessel', opacity: 1, calm: true });
    if (named) pts['bakuolak'] = named;
    if (namedBig) {
      pts['lakuak'] = namedBig;
      pts['sare-lakunarra'] = namedBig;
      pts['garai-lakunarra'] = namedBig;
    }
    if (namedRed) pts['zirkulazio-uteroplazentarioa'] = namedRed;
  }

  // ———— cytotrophoblast cells moving into the syncytium and fusing (day 8) ————
  const fuse = pose.fuse;
  if (fuse > 0.001 && fuse < 0.999 && split > 0.3) {
    const bits: Bit[] = [];
    for (let k = 0; k < 9; k++) {
      const psi = -1.2 + (2.4 * k) / 8 + 0.1 * Math.sin(k * 3.1);
      const ph = (fuse * 2.2 + k / 9) % 1;
      // Out of the cyto ring, up into the syncytium, flattening and losing its border as it fuses.
      const f = ph * 0.55;
      const sz = 1 - ss(0.5, 1, ph);
      if (sz < 0.05) continue;
      const p = synAt(psi, f - 0.08 * (1 - ph), 0.011);
      bits.push({ c: p, a: -psi, r: [0.045 * sz, 0.035 * sz, 0.003] });
    }
    if (bits.length) items.push({ key: 'fusing', id: 'zitotrofoblastoa', groups: ['sinzitiotrofoblastoa', 'trofoblastoa'], mesh: bitsMesh(bits)!, color: mixHex(IC.cyto, IC.syn, 0.25), deep: IC.cytoDeep, tissue: 'epithelium', opacity: 1, calm: true });
  }

  // ———— primary villi (day 13): cytotrophoblast columns in the syncytium; some cut across ————
  if (villi > 0.01) {
    const sheath: Bit[] = [], core: Bit[] = [];
    VILLI.forEach((v) => {
      const d: V3 = [Math.sin(v.psi), Math.cos(v.psi), 0];
      const t = Tc(d);
      if (t < 0.16) return;
      const L = t * 0.8 * ss(v.at, v.at + 0.6, villi);
      if (L < 0.02) return;
      const mid = synAt(v.psi, 0, 0);
      const c = add(mid, mul(d, L / 2));
      sheath.push({ c: [c[0], c[1], 0.007], a: -v.psi, r: [0.075, L / 2 + 0.03, 0.003] });
      core.push({ c: [c[0], c[1], 0.01], a: -v.psi, r: [0.042, L / 2, 0.003] });
    });
    // Cut across (the notes' figure A): a core of cytotrophoblast cells in a ring of syncytium, in a blood lacuna.
    const cross0: Bit[] = [], crossS: Bit[] = [], crossC: Bit[] = [];
    CROSS.forEach((v) => {
      const k = ss(v.at, v.at + 0.5, villi);
      if (k < 0.02) return;
      const p = synAt(v.psi, 0.55, 0);
      const d: V3 = [Math.sin(v.psi), Math.cos(v.psi), 0];
      if (Tc(d) < 0.2) return;
      cross0.push({ c: [p[0], p[1], 0.012], a: 0, r: [0.12 * k, 0.11 * k, 0.003] });
      crossS.push({ c: [p[0], p[1], 0.015], a: 0, r: [0.08 * k, 0.075 * k, 0.003] });
      for (let j = 0; j < 6; j++) {
        const a = (j / 6) * Math.PI * 2 + 0.3;
        crossC.push({ c: [p[0] + Math.cos(a) * 0.026 * k, p[1] + Math.sin(a) * 0.026 * k, 0.018], a, r: [0.019 * k, 0.017 * k, 0.003] });
      }
      crossC.push({ c: [p[0], p[1], 0.018], a: 0, r: [0.018 * k, 0.018 * k, 0.003] });
    });
    const deps = [...T_DEPS, q(villi, 40)];
    const vg = ['biloxka-primarioa', 'korioia'];
    if (sheath.length) {
      items.push({ key: 'villi-sheath', id: 'sinzitiotrofoblastoa', groups: vg, mesh: cachedMesh('w2-vs', deps, () => bitsMesh(sheath)!), color: mixHex(IC.syn, '#000000', 0.12), deep: IC.synDeep, tissue: 'epithelium', opacity: 1, calm: true });
      items.push({ key: 'villi-core', id: 'biloxka-primarioa', groups: ['zitotrofoblastoa', 'korioia'], mesh: cachedMesh('w2-vc', deps, () => bitsMesh(core)!), color: IC.cyto, deep: IC.cytoDeep, tissue: 'epithelium', opacity: 1, calm: true });
    }
    if (cross0.length) {
      items.push({ key: 'villi-x-blood', id: 'sare-lakunarra', groups: ['lakuak', 'amaren-odola', 'zirkulazio-uteroplazentarioa'], mesh: cachedMesh('w2-vx0', deps, () => bitsMesh(cross0)!), color: IC.blood, deep: '#6b0c1c', tissue: 'vessel', opacity: 1, calm: true });
      items.push({ key: 'villi-x-syn', id: 'sinzitiotrofoblastoa', groups: vg, mesh: cachedMesh('w2-vx1', deps, () => bitsMesh(crossS)!), color: IC.syn, deep: IC.synDeep, tissue: 'epithelium', opacity: 1, calm: true });
      items.push({ key: 'villi-x-cyto', id: 'biloxka-primarioa', groups: ['zitotrofoblastoa', 'korioia'], mesh: cachedMesh('w2-vx2', deps, () => bitsMesh(crossC, 5, 8)!), color: IC.cyto, deep: IC.cytoDeep, tissue: 'epithelium', opacity: 1, calm: true });
    }
    const v0 = VILLI[2];
    if (villi > 0.4) pts['biloxka-primarioa'] = synAt(v0.psi, 0.42, 0.016);
    const c0 = CROSS[0];
    if (villi > 0.5) {
      pts['villus-x'] = synAt(c0.psi, 0.55, 0.02);
      const p = synAt(c0.psi, 0.55, 0.017);
      pts['villus-x-syn'] = [p[0] + 0.058, p[1] + 0.02, 0.017];
    }
  }

  // ———— the embryo: disc (epiblast, hypoblast), amnion, yolk sac, all inside the cytotrophoblast ————
  // The disc's size is set while it lies against the cytotrophoblast (it grows a little, more slowly than the
  // trophoblast); once the mesoderm comes in it hangs free, joined to the top by the stalk.
  const Ra = R_OF(9) - TC;
  const rD = Math.sqrt(Ra * Ra - (Ra - CAP) ** 2);
  const amn = clamp01(pose.amnion);
  // The amniotic cavity: a lens on the epiblast (days 8–9), then a dome that grows (days 12–13).
  const grow13 = ss(11.5, 13, day) * meso;
  const rL = lerp(0.12, 0.42, ss(0.3, 1, amn)) * (Ra / 0.91) ** 0.4 + 0.08 * grow13;
  // The disc's middle (epiblast over, hypoblast under): its rim on the cyto's inside, then lower as the stalk forms.
  const yAtt = cy + Math.sqrt(Math.max(0, Ri * Ri - rD * rD));
  const hL0 = 0.135 * ss(0.45, 1, amn) + 0.06 * meso + 0.16 * grow13;
  // While it lies against the cyto the cavity is a lens under it.
  const hL = lerp(Math.min(hL0, Math.max(0.005, cy + Ri - 0.012 - (yAtt + HE) - TA)), hL0, meso);
  const stalkLen = lerp(0.14, 0.3, ss(11.5, 13, day));
  const yOwn = cy + Ri - stalkLen - (HE + hL + TA);
  const yd = lerp(yAtt, yOwn, meso);
  const P: V3 = [0, yd, 0];
  const yET = yd + HE;
  // The yolk sac: the blastocoel lined by Heuser's membrane (round the cyto's inside), then its own smaller sac.
  const rYown = lerp(0.95, 0.56, ss(0.4, 0.85, ys2)) * (1 - 0.05 * ss(0.85, 1, ys2));
  const rYatt = Ri - 0.004;
  const rY = lerp(rYatt, rYown, meso);
  const yH = yd - HH;
  const yYown = yH - Math.sqrt(Math.max(0, rYown * rYown - Math.min(rD * 0.96, rYown * 0.9) ** 2));
  const Yc: V3 = [0, lerp(cy, yYown, meso), 0];
  const DQ = [dq, q(meso, 40), q(amn, 40), q(ys2, 40)];

  // The disc's cells: tall blue epiblast cells, small yellow hypoblast cells (round blue ICM cells before).
  const layers = clamp01(pose.layers);
  {
    const epi: Bit[] = [], hypo: Bit[] = [];
    const sp = 0.074;
    const rows = Math.ceil(rD / sp) + 1;
    for (let i = -rows; i <= rows; i++)
      for (let j = -rows; j <= 2; j++) {
        const x = (i + (j % 2 ? 0.5 : 0)) * sp, z = j * sp * 0.87;
        if (z > 0.02) continue;
        const r = Math.hypot(x, z);
        if (r > rD - 0.02) continue;
        // Under the cyto's dome while attached: cells near the rim are shorter.
        const roof = Math.sqrt(Math.max(0, Ri * Ri - r * r)) + cy - 0.012;
        const ht = Math.min(HE, (meso > 0.5 ? yET : roof) - yd);
        const he = lerp(0.034, Math.max(0.02, ht / 2), layers);
        if (r < rD - 0.06) epi.push({ c: [x, yd + he, z], a: 0, r: [lerp(0.034, 0.03, layers), he, lerp(0.034, 0.03, layers)] });
        const hh = lerp(0.034, HH / 2, layers);
        hypo.push({ c: [x, yd - hh, z], a: 0, r: [lerp(0.034, 0.035, layers), hh, lerp(0.034, 0.035, layers)] });
      }
    const deps = [...DQ, q(layers, 40)];
    const g = ['bi-orriko-diskoa', 'enbrioblastoa', 'mutur-enbrionarioa', 'kontzeptua'];
    items.push({ key: 'epiblast', id: layers > 0.5 ? 'epiblastoa' : 'enbrioblastoa', groups: [...g, 'epiblastoa'], mesh: cachedMesh('w2-epi', deps, () => bitsMesh(epi, 8, 10)!), color: mixHex(IC.embryo, IC.epi, layers), deep: IC.epiDeep, tissue: 'epithelium', opacity: 1 });
    items.push({ key: 'hypoblast', id: layers > 0.5 ? 'hipoblastoa' : 'enbrioblastoa', groups: [...g, 'hipoblastoa'], mesh: cachedMesh('w2-hypo', deps, () => bitsMesh(hypo, 6, 10)!), color: mixHex(IC.embryo, IC.hypo, layers), deep: mixHex(IC.epiDeep, IC.hypoDeep, layers), tissue: 'epithelium', opacity: 1 });
    pts['epiblastoa'] = [-0.27, yd + HE * 0.55, 0.035];
    pts['hipoblastoa'] = [0.3, yd - HH * 0.5, 0.04];
    pts['enbrioblastoa'] = [-0.18, yd + 0.03, 0.04];
    pts['bi-orriko-diskoa'] = [0.07, yd + 0.02, 0.04];
    pts['mutur-enbrionarioa'] = [-0.45, yd + 0.03, 0.04];
  }

  // The amnion: spaces between the epiblast's upper cells, then one cavity roofed by the amnioblasts.
  {
    const roofCells: Bit[] = [];
    const n = 9;
    for (let k = 0; k < n; k++) {
      const u = (k / (n - 1)) * 2 - 1;
      const x = u * rL * 1.02;
      const yy = yET + hL * Math.sqrt(Math.max(0, 1 - u * u)) + 0.018;
      const slope = Math.atan2(-hL * u / Math.sqrt(Math.max(0.05, 1 - u * u)), rL);
      for (const z of [0.0, -0.08, -0.16, -0.24, -0.32]) {
        if (Math.hypot(x, z) > rL * 1.02) continue;
        const flat = ss(0.5, 1, amn);
        roofCells.push({ c: [x, yy + 0.008 * (1 - flat), z], a: slope, r: [lerp(0.034, 0.05, flat), lerp(0.03, 0.016, flat), lerp(0.034, 0.05, flat)] });
      }
    }
    const roofId = amn > 0.5 ? 'amnioblastoak' : 'epiblastoa';
    items.push({ key: 'amnion-roof', id: roofId, groups: ['amnios-barrunbea', 'amnioblastoak', 'enbrioblastoa', 'kontzeptua'], mesh: cachedMesh('w2-amn-roof', [...DQ], () => bitsMesh(roofCells, 6, 10)!), color: mixHex(IC.epi, IC.amnioblast, ss(0.45, 1, amn)), deep: IC.epiDeep, tissue: 'epithelium', opacity: 1 });
    pts['amnioblastoak'] = [rL * 0.45, yET + hL * 0.9 + 0.02, 0.04];
    // The spaces (pale, between the cells) and the cavity they join into.
    if (amn > 0.02) {
      if (amn < 0.7) {
        const bubbles: Bit[] = [];
        for (let k = 0; k < 6; k++) {
          const x = (k - 2.5) * 0.11;
          const r = 0.018 * ss(0, 0.35, amn - k * 0.02) * (1 - ss(0.5, 0.7, amn));
          if (r > 0.003) bubbles.push({ c: [x, yET + 0.01, 0.03], a: 0, r: [r * 1.3, r, 0.004] });
        }
        if (bubbles.length) items.push({ key: 'amnion-spaces', id: 'amnios-barrunbea', groups: ['enbrioblastoa'], mesh: bitsMesh(bubbles)!, color: IC.amnionCavity, deep: '#4a6fa8', tissue: 'membrane', opacity: 1, calm: true });
        if (bubbles.length) pts['amnios-barrunbea'] = [0, yET + 0.012, 0.036];
      }
      const op = ss(0.4, 0.7, amn);
      if (op > 0.01 && hL > 0.01) {
        const S = halfShell('w2-amn-cav', DQ, [0, yET, 0], [0, 1, 0], (d) => {
          const k = 1 / Math.sqrt((d[0] * d[0] + d[2] * d[2]) / (rL * rL) + (d[1] * d[1]) / (hL * hL));
          return k;
        }, (d) => 0.999 / Math.sqrt((d[0] * d[0] + d[2] * d[2]) / (rL * rL) + (d[1] * d[1]) / (hL * hL)), 0, Math.PI / 2, { inner: true }, 28, 12);
        items.push({ key: 'amnion-cavity', id: 'amnios-barrunbea', groups: ['enbrioblastoa'], mesh: S.inner!, color: IC.amnionCavity, deep: '#4a6fa8', tissue: 'membrane', opacity: op * fade('amnios-barrunbea'), outline: false });
        pts['amnios-barrunbea'] = [-rL * 0.25, yET + hL * 0.45, -rL * 0.6];
      }
    }
  }

  // The yolk sac's wall: Heuser's membrane spreading down the cyto's inside from the hypoblast's rim; later
  // (day 13) new hypoblast cells line it and it shrinks (the secondary yolk sac), leaving cysts behind.
  const heuser = clamp01(pose.heuser);
  // Where the sac's wall meets the hypoblast's underside.
  const thRim = Math.acos(Math.max(-1, Math.min(1, (yH + 0.004 - Yc[1]) / rY)));
  {
    const th1 = lerp(thRim, Math.PI, heuser);
    if (heuser > 0.01 && th1 > thRim + 0.02) {
      const S = halfShell('w2-heuser', [...DQ, q(heuser, 40)], Yc, [0, 1, 0], () => rY, () => rY - 0.03, thRim, th1, { outer: meso > 0.02, inner: true, rim: true }, 48, 24);
      const id = ys2 > 0.5 ? 'bitelo-zaku-sekundarioa' : 'heuser-mintza';
      const g = ['hasierako-bitelo-zakua', 'heuser-mintza', 'bitelo-zaku-sekundarioa', 'hipoblastoa', 'blastozelea', 'kontzeptua'];
      const col = mixHex(IC.heuser, IC.hypo, ss(0.3, 0.6, ys2));
      if (S.outer) items.push({ key: 'heuser-out', id, groups: g, mesh: S.outer, color: col, deep: IC.hypoDeep, tissue: 'membrane', opacity: 1 });
      items.push({ key: 'heuser-in', id, groups: g, mesh: S.inner!, color: mixHex(col, '#ffffff', 0.2), deep: IC.hypoDeep, tissue: 'membrane', opacity: 1 });
      items.push({ key: 'heuser-rim', id, groups: g, mesh: S.rim!, color: col, deep: IC.hypoDeep, tissue: 'membrane', opacity: 1 });
      const a = lerp(thRim, th1, 0.55);
      pts['heuser-mintza'] = add(Yc, [Math.sin(a) * (rY - 0.015), Math.cos(a) * (rY - 0.015), 0.006]);
      // The yolk sac (the space): its far wall, seen through the cut.
      if (heuser > 0.85) {
        const sac = ys2 > 0.5 ? 'bitelo-zaku-sekundarioa' : 'hasierako-bitelo-zakua';
        pts[sac] = add(Yc, [0.18 * rY, -0.32 * rY, -0.82 * rY]);
        if (ys2 > 0.5) pts['bitelo-zaku-sekundarioa'] = add(Yc, [0.22 * rY, -0.2 * rY, -0.86 * rY]);
      }
    }
    // The new hypoblast lining (yellow) creeping down inside Heuser's membrane.
    const lining = ss(0, 0.4, ys2);
    if (lining > 0.01) {
      const th2 = lerp(thRim, Math.PI, lining);
      const S = halfShell('w2-ys2', [...DQ, q(lining, 40)], Yc, [0, 1, 0], () => rY - 0.03, () => rY - 0.055, thRim, th2, { inner: true, rim: true }, 48, 20);
      const g = ['bitelo-zaku-sekundarioa', 'hipoblastoa', 'kontzeptua'];
      items.push({ key: 'ys2-in', id: 'hipoblastoa', groups: g, mesh: S.inner!, color: IC.hypo, deep: IC.hypoDeep, tissue: 'epithelium', opacity: 1 });
      items.push({ key: 'ys2-rim', id: 'hipoblastoa', groups: g, mesh: S.rim!, color: IC.hypo, deep: IC.hypoDeep, tissue: 'epithelium', opacity: 1 });
    }
    // The blastocoel before Heuser's membrane: the space under the disc.
    if (heuser < 0.5) {
      pts['blastozelea'] = [0.25, cy - 0.35 * Ri, -0.8 * Ri];
    }
    pts['mutur-anenbrionarioa'] = add(O, [0.22, -(R - TC * 0.5), 0.012]);
  }
  // Exocoelomic cysts: pieces of the old sac pinched off into the chorionic cavity.
  const cyst = ss(0.55, 1, ys2) * ss(0.6, 0.9, coel);
  if (cyst > 0.01) {
    // One item for all the cysts, so they read (and are named) as one structure.
    const balls: { p: V3; r: number }[] = [];
    CYSTS.forEach((c, k) => {
      const k2 = ss(c.at, c.at + 0.5, cyst);
      if (k2 < 0.02) return;
      const from: V3 = add(Yc, [c.x * 0.4, -rY * 0.85, 0]);
      const to: V3 = [c.x, cy - Ri * c.down, c.z];
      const p = mix3(from, to, k2);
      const r = c.r * lerp(0.4, 1, k2);
      if (p[2] - r > 0.02) return;
      balls.push({ p, r });
      if (k === 0) pts['kiste-exozelomikoak'] = add(p, [0, 0, r * 0.98]);
    });
    if (balls.length) {
      const ball = (rings: number, sides: number) => () => merge(balls.map((b) => blob({ center: b.p, radii: [b.r, b.r, b.r], rings, sides })));
      items.push({ key: 'cysts', id: 'kiste-exozelomikoak', groups: ['kontzeptua', 'hasierako-bitelo-zakua'], mesh: cachedMesh('w2-cysts', [...T_DEPS, q(cyst, 40)], ball(16, 22)), hit: cachedMesh('w2-cysts-hit', [...T_DEPS, q(cyst, 40)], ball(8, 12)), color: IC.heuser, deep: IC.hypoDeep, tissue: 'membrane', opacity: 1 });
    }
  }

  // ———— the extraembryonic mesoderm between the cytotrophoblast and the amnion / yolk sac ————
  if (meso > 0.01) {
    // Star-shaped round the disc's middle: the cyto's inside out there, the embryo's outline in here.
    const domeC: V3 = [0, yET, 0];
    const inR = (d: V3) => {
      // The disc (a slab), then the amnion's dome on it, then the yolk sac under it: the farthest exit.
      let t = 9;
      if (d[1] > 1e-4) t = Math.min(t, HE / d[1]);
      if (d[1] < -1e-4) t = Math.min(t, (yd - yH) / -d[1]);
      const h = Math.hypot(d[0], d[2]);
      if (h > 1e-4) t = Math.min(t, rD / h);
      let out = t;
      const top = add(P, mul(d, t));
      if (d[1] > 0 && Math.abs(top[1] - yET) < 1e-3 && Math.hypot(top[0], top[2]) < rL + TA) out = Math.max(out, ellipsoidExit(P, d, domeC, rL + TA, hL + TA));
      if (d[1] < 0.3) out = Math.max(out, sphereExit(P, d, Yc, rY + 0.002));
      return out;
    };
    const outR = (d: V3) => sphereExit(P, d, O, Ri - 0.003);
    // Before the cavity: one solid layer; then spaces open and fuse, leaving two thin layers and the stalk.
    const open = ss(0.5, 1, coel);
    const STALK = norm([-0.32, 1, 0]);
    const stalkW = (d: V3) => ss(Math.cos(0.42), Math.cos(0.3), dot(d, STALK));
    const tSo = 0.06, tSp = 0.05;
    const total = (d: V3) => Math.max(0, outR(d) - inR(d));
    const gapOf = (d: V3) => {
      const tot = total(d);
      return Math.max(0, (tot - tSo - tSp) * open * (1 - stalkW(d)));
    };
    const soIn = (d: V3) => outR(d) - Math.max(tSo, (total(d) - gapOf(d)) * 0.55);
    const spOut = (d: V3) => Math.min(soIn(d), inR(d) + Math.max(tSp * open, (total(d) - gapOf(d)) * 0.45));
    const deps = [...DQ, q(meso, 40), q(open, 40)];
    const mesoG = ['enbrioi-kanpoko-mesodermoa', 'kontzeptua'];
    const mCol = IC.meso;
    // The outer layer (somatopleure on the cyto; the chorionic plate on day 13).
    const outer = halfShell('w2-meso-out', deps, P, STALK, outR, soIn, 0, Math.PI, { inner: open > 0.01, rim: true }, 64, 36);
    const soId = chorionNow ? 'korion-plaka' : open > 0.5 ? 'somatopleura-kanpokoa' : 'enbrioi-kanpoko-mesodermoa';
    const soG = [...mesoG, 'somatopleura-kanpokoa', ...(chorionNow ? ['korioia', 'korion-plaka'] : [])];
    // The stalk: where no space opens, the two layers stay one (cut out of both shells by direction).
    const [stalkRim, restRim] = splitBy(outer.rim!, (p) => dot(norm(sub(p, P)), STALK) > Math.cos(0.36));
    const stalkId = open > 0.4 ? 'finkapen-pedikulua' : 'enbrioi-kanpoko-mesodermoa';
    if (restRim) items.push({ key: 'meso-out-rim', id: soId, groups: soG, mesh: restRim, color: mixHex(mCol, IC.somato, open), deep: IC.mesoDeep, tissue: 'mesenchyme', opacity: 1 });
    if (stalkRim) items.push({ key: 'stalk-rim-o', id: stalkId, groups: [...mesoG, 'finkapen-pedikulua'], mesh: stalkRim, color: mCol, deep: IC.mesoDeep, tissue: 'mesenchyme', opacity: 1 });
    if (outer.inner) {
      const [, restIn] = splitBy(outer.inner, (p) => dot(norm(sub(p, P)), STALK) > Math.cos(0.36));
      if (restIn) items.push({ key: 'meso-out-in', id: soId, groups: [...soG, 'korion-barrunbea'], mesh: restIn, color: mixHex(IC.somato, '#ffffff', 0.12), deep: IC.mesoDeep, tissue: 'mesenchyme', opacity: 1 });
      // The chorionic cavity: the space (a faint lining just inside, to be named and pointed at).
      if (open > 0.3) {
        const cav = halfShell('w2-chorion-cav', deps, P, STALK, (d) => soIn(d) - 0.004, (d) => soIn(d) - 0.005, 0.5, Math.PI, { inner: true }, 40, 20);
        items.push({ key: 'chorion-cav', id: 'korion-barrunbea', groups: ['kontzeptua'], mesh: cav.inner!, color: IC.chorion, deep: '#7a82a8', tissue: 'membrane', opacity: 0.16 * ss(0.3, 0.7, open) * fade('korion-barrunbea'), outline: false, thin: 0.5 });
        const dC = norm([0.55, -0.45, -0.7]);
        pts['korion-barrunbea'] = add(P, mul(dC, soIn(dC) - 0.01));
      }
    }
    // The inner layer: somatopleure over the amnion, splanchnopleure round the yolk sac.
    const inner = halfShell('w2-meso-in', deps, P, STALK, (d) => spOut(d), inR, 0, Math.PI, { outer: open > 0.01, rim: true }, 64, 36);
    const below = (p: V3) => p[1] < yd - 0.01;
    const [spRim, soRim] = splitBy(inner.rim!, below);
    const [stalkRimI, soRim2] = soRim ? splitBy(soRim, (p) => dot(norm(sub(p, P)), STALK) > Math.cos(0.36)) : [null, null];
    const spId = open > 0.5 ? 'esplaknopleura-kanpokoa' : 'enbrioi-kanpoko-mesodermoa';
    const soInId = open > 0.5 ? 'somatopleura-kanpokoa' : 'enbrioi-kanpoko-mesodermoa';
    if (spRim) items.push({ key: 'meso-in-rim-sp', id: spId, groups: [...mesoG, 'esplaknopleura-kanpokoa'], mesh: spRim, color: mixHex(mCol, IC.splanch, open), deep: IC.mesoDeep, tissue: 'mesenchyme', opacity: 1 });
    if (soRim2) items.push({ key: 'meso-in-rim-so', id: soInId, groups: [...mesoG, 'somatopleura-kanpokoa'], mesh: soRim2, color: mixHex(mCol, IC.somato, open), deep: IC.mesoDeep, tissue: 'mesenchyme', opacity: 1 });
    if (stalkRimI) items.push({ key: 'stalk-rim-i', id: stalkId, groups: [...mesoG, 'finkapen-pedikulua'], mesh: stalkRimI, color: mCol, deep: IC.mesoDeep, tissue: 'mesenchyme', opacity: 1 });
    if (inner.outer) {
      const [spOutM, soOutM] = splitBy(inner.outer, below);
      if (spOutM) items.push({ key: 'meso-in-out-sp', id: spId, groups: [...mesoG, 'esplaknopleura-kanpokoa'], mesh: spOutM, color: IC.splanch, deep: IC.mesoDeep, tissue: 'mesenchyme', opacity: 1 });
      if (soOutM) {
        const [, soOut2] = splitBy(soOutM, (p) => dot(norm(sub(p, P)), STALK) > Math.cos(0.36));
        if (soOut2) items.push({ key: 'meso-in-out-so', id: soInId, groups: [...mesoG, 'somatopleura-kanpokoa'], mesh: soOut2, color: IC.somato, deep: IC.mesoDeep, tissue: 'mesenchyme', opacity: 1 });
      }
    }
    // Spaces opening in the solid mesoderm (before they fuse): pale plates on the cut face.
    const sp = ss(0, 0.5, coel) * (1 - ss(0.55, 0.8, coel));
    if (sp > 0.01) {
      const bits: Bit[] = [];
      MESO_SPACES.forEach((s) => {
        const d: V3 = [Math.sin(s.psi), Math.cos(s.psi), 0];
        if (stalkW(d) > 0.3) return;
        const a = inR(d), b = outR(d);
        if (b - a < 0.12) return;
        const k = ss(s.at * 0.5, s.at * 0.5 + 0.5, sp);
        const r = Math.min((b - a) * 0.38, 0.03 + 0.1 * k) * k;
        if (r < 0.008) return;
        const c = add(P, mul(d, lerp(a, b, s.f)));
        bits.push({ c: [c[0], c[1], 0.006], a: -s.psi, r: [r * (1 + 0.8 * k), r, 0.003] });
      });
      if (bits.length) items.push({ key: 'meso-spaces', id: 'korion-barrunbea', groups: ['enbrioi-kanpoko-mesodermoa'], mesh: cachedMesh('w2-mspaces', [...deps, q(sp, 40)], () => bitsMesh(bits)!), color: IC.chorion, deep: '#7a82a8', tissue: 'membrane', opacity: 1, calm: true });
      if (bits.length > 2 && coel > 0.15) pts['korion-barrunbea'] = [bits[2].c[0], bits[2].c[1], 0.012];
    }
    // Name points on the cut, well inside each layer.
    const at = (d: V3, a: number, b: number): V3 => {
      const p = add(P, mul(d, lerp(a, b, 0.5)));
      return [p[0], p[1], 0.006];
    };
    const dR = norm([0.95, -0.35, 0]);
    const dL = norm([-0.9, -0.55, 0]);
    pts['enbrioi-kanpoko-mesodermoa'] = open < 0.4 ? at(dR, inR(dR), outR(dR)) : at(dR, soIn(dR), outR(dR));
    if (open > 0.4) {
      pts['somatopleura-kanpokoa'] = at(dR, soIn(dR), outR(dR));
      const dS = norm([-0.9, -0.42, 0]);
      pts['esplaknopleura-kanpokoa'] = at(dS, inR(dS), spOut(dS));
      pts['korion-plaka'] = at(norm([0.8, 0.45, 0]), soIn(norm([0.8, 0.45, 0])), outR(norm([0.8, 0.45, 0])));
      pts['korioia'] = synAt(1.5, 0.5);
    }
    const dSt = STALK;
    pts['finkapen-pedikulua'] = at(dSt, inR(dSt), outR(dSt));
    void dL;
  }

  // ———— the endometrium: a block cut by the same plane ————
  const holeAuto = (() => {
    // Where the conceptus crosses the surface (days 7–8): its outline at y = 0.
    const h = -cy;
    const d0: V3 = norm([1, h, 0]);
    const ro = rSyn(d0);
    return Math.abs(h) < ro ? Math.sqrt(ro * ro - h * h) : 0;
  })();
  const gap = Math.max(holeAuto + 0.02, 0.62 * clamp01(pose.hole) * (1 - close));
  const plug = clamp01(pose.plug) * (1 - close);
  const oedema = clamp01(pose.oedema);
  const decid = clamp01(pose.decid);
  const sY = (x: number, z: number) => surfaceY(x, z, bulge);
  const QG = q(gap, 50), QB = q(bulge, 40);
  {
    // The cut face of the stroma: round the conceptus (a hole its shape) out to the block's edges.
    const pcY = Math.max(0.03, Math.min(0.3 + Math.max(0, cy), cy + R + Math.max(0, tTop) - 0.1));
    const Pc: V3 = [0, pcY, 0];
    const inside = (p: V3) => {
      const v = sub(p, O);
      const l = len(v);
      return l < 1e-6 || l < rSyn(mul(v, 1 / l));
    };
    const holeR = (d: V3) => {
      // Out of the conceptus along the ray (bisection; the centre is inside it).
      if (!inside(Pc)) return 0;
      let lo = 0, hi = 4;
      for (let i = 0; i < 22; i++) {
        const m = (lo + hi) / 2;
        if (inside(add(Pc, mul(d, m)))) lo = m;
        else hi = m;
      }
      return lo + 0.004;
    };
    const edgeR = (d: V3) => {
      // Out to the block's sides and top, or down to the epithelium's surface.
      let t = 9;
      if (d[0] > 1e-5) t = Math.min(t, (WX - Pc[0]) / d[0]);
      if (d[0] < -1e-5) t = Math.min(t, (-WX - Pc[0]) / d[0]);
      if (d[1] > 1e-5) t = Math.min(t, (TOP - Pc[1]) / d[1]);
      if (d[1] < -1e-5) {
        let lo = 0, hi = t;
        for (let i = 0; i < 24; i++) {
          const m = (lo + hi) / 2;
          const p = add(Pc, mul(d, m));
          if (p[1] > sY(p[0], 0)) lo = m;
          else hi = m;
        }
        t = lo;
      }
      return t;
    };
    const face = cachedMesh('w2-stroma-face', [...T_DEPS, QB, q(Pc[1], 100)], () =>
      grid(180, 6, (u, v) => {
        const a = u * Math.PI * 2;
        const d: V3 = [Math.sin(a), Math.cos(a), 0];
        const r0 = holeR(d), r1 = edgeR(d);
        const r = lerp(r0, Math.max(r0, r1), v);
        return [Pc[0] + d[0] * r, Pc[1] + d[1] * r, 0];
      }, [0, 2, 10]),
    );
    const block = cachedMesh('w2-stroma-block', [QB], () =>
      merge([
        ...[-1, 1].map((s) => grid(10, 12, (u, v) => {
          const z = lerp(WZ, 0, u);
          return [s * WX, lerp(sY(s * WX, z), TOP, v), z];
        }, [s * 10, 2, -1])),
        grid(24, 12, (u, v) => [lerp(-WX, WX, u), lerp(sY(lerp(-WX, WX, u), WZ), TOP, v), WZ], [0, 2, WZ - 10]),
      ]),
    );
    const stromaCol = mixHex(mixHex(IC.stroma, '#f6dde2', 0.35 * oedema), IC.decid, 0.22 * decid);
    const sg = ['endometrioa', ...(decid > 0.05 ? ['desidua-erreakzioa'] : [])];
    items.push({ key: 'stroma-face', id: 'endometrio-estroma', groups: sg, mesh: face, color: stromaCol, deep: IC.stromaDeep, tissue: 'mesenchyme', opacity: 1, ground: true });
    items.push({ key: 'stroma-block', id: 'endometrio-estroma', groups: sg, mesh: block, color: mixHex(stromaCol, '#000000', 0.06), deep: IC.stromaDeep, tissue: 'mesenchyme', opacity: 1, ground: true });
    // The myometrium above (context: the wall goes on).
    const myo = cachedMesh('w2-myo', [], () =>
      merge([
        grid(24, 3, (u, v) => [lerp(-WX, WX, u), lerp(TOP, MYO_TOP, v), 0], [0, TOP, 10]),
        grid(24, 6, (u, v) => [lerp(-WX, WX, u), MYO_TOP, lerp(WZ, 0, v)], [0, 10, 0]),
        ...[-1, 1].map((s) => grid(6, 3, (u, v) => [s * WX, lerp(TOP, MYO_TOP, v), lerp(WZ, 0, u)], [s * 10, TOP, -1])),
      ]),
    );
    items.push({ key: 'myo', id: 'miometrioa', mesh: myo, color: IC.myo, deep: darker(IC.myo, 0.5), tissue: 'muscle', opacity: 1, ground: true, quiet: true });
    pts['endometrio-estroma'] = [-2.05, 3.55, 0.012];
    pts['miometrioa'] = [-1.2, (TOP + MYO_TOP) / 2, 0.004];
    pts['desidua-erreakzioa'] = [1.95, 3.6, 0.012];
    pts['endometrioa'] = [-3.1, 2.9, 0.012];
  }
  {
    // The epithelium: its underside (the cavity's lining) with a hole where the conceptus went in, and its
    // columnar cells along the cut.
    const under = cachedMesh('w2-epi-under', [QG, QB], () =>
      grid(96, 10, (u, v) => {
        const a = Math.PI + u * Math.PI;
        const d: [number, number] = [Math.cos(a), Math.sin(a)];
        let t = 9;
        if (d[0] > 1e-5) t = Math.min(t, WX / d[0]);
        if (d[0] < -1e-5) t = Math.min(t, -WX / d[0]);
        if (d[1] < -1e-5) t = Math.min(t, WZ / d[1]);
        const r = lerp(gap, Math.max(gap, t), v);
        const x = d[0] * r, z = d[1] * r;
        return [x, sY(x, z) - EPI, z];
      }, [0, -10, -1]),
    );
    const cells: Bit[] = [];
    const n = Math.round((2 * WX) / 0.085);
    for (let k = 0; k <= n; k++) {
      const x = -WX + (k / n) * 2 * WX;
      if (Math.abs(x) < gap + 0.035) continue;
      const y = sY(x, 0) - EPI / 2;
      const slope = Math.atan(-bulge * 0.3 * Math.exp(-(x * x) / 2.6) * (-2 * x / 2.6));
      cells.push({ c: [x, y, -0.03], a: slope, r: [0.044, EPI * 0.52, 0.036] });
    }
    const row = cachedMesh('w2-epi-cells', [QG, QB], () => bitsMesh(cells, 6, 8)!);
    const g = ['endometrioa', 'umetoki-barrunbea'];
    items.push({ key: 'epi-under', id: 'endometrio-epitelioa', groups: g, mesh: under, color: IC.epith, deep: darker(IC.epith, 0.5), tissue: 'epithelium', opacity: 1, ground: true });
    items.push({ key: 'epi-cells', id: 'endometrio-epitelioa', groups: g, mesh: row, color: mixHex(IC.epith, '#ffffff', 0.12), deep: darker(IC.epith, 0.5), tissue: 'epithelium', opacity: 1, ground: true });
    const ex = Math.max(gap + 0.5, 1.35);
    pts['endometrio-epitelioa'] = [-ex, sY(-ex, 0) - EPI / 2, 0.01];
  }
  if (plug > 0.01 && gap > 0.05) {
    // The fibrin plug: a lens in the epithelium's gap under the conceptus.
    const r = gap * lerp(0.6, 1.04, plug);
    const S = halfShell('w2-plug', [q(r, 50), QB], [0, -EPI * 0.45, 0], [0, 1, 0], (d) => {
      const k = 1 / Math.sqrt((d[0] * d[0] + d[2] * d[2]) / (r * r) + (d[1] * d[1]) / ((EPI * 0.75) ** 2));
      return k;
    }, null, 0, Math.PI, { outer: true, rim: true }, 32, 14);
    items.push({ key: 'plug-out', id: 'fibrina-koagulua', mesh: S.outer!, color: IC.fibrin, deep: '#8a8270', tissue: 'membrane', opacity: 1 });
    items.push({ key: 'plug-rim', id: 'fibrina-koagulua', mesh: S.rim!, color: mixHex(IC.fibrin, '#ffffff', 0.2), deep: '#8a8270', tissue: 'membrane', opacity: 1 });
    pts['fibrina-koagulua'] = [-r * 0.35, -EPI * 0.45, 0.01];
  }
  // A little bleeding from the site (day 13): drops from the epithelium over it into the cavity.
  const bleed = clamp01(pose.bleed);
  if (bleed > 0.01) {
    const bits: Bit[] = [];
    for (let k = 0; k < 14; k++) {
      const x = (hash(k + 700) - 0.5) * 1.3;
      const ph = (bleed * 1.7 + hash(k + 720)) % 1;
      const y = sY(x, 0) - EPI - 0.05 - ph * 1.1;
      const r = 0.035 * (0.7 + 0.6 * hash(k + 740)) * ss(0, 0.15, bleed);
      bits.push({ c: [x, y, -0.05 - 0.2 * hash(k + 760)], a: 0, r: [r, r * 1.25, r] });
    }
    items.push({ key: 'bleed', id: 'endometrio-epitelioa', groups: ['amaren-odola', 'umetoki-barrunbea'], mesh: bitsMesh(bits, 6, 8)!, color: IC.blood, deep: '#6b0c1c', tissue: 'vessel', opacity: 1, calm: true });
    pts['odol-jarioa'] = [0.1, sY(0.1, 0) - EPI - 0.45, -0.1];
  }
  // The uterine cavity: the space under the epithelium (a faint glow, not a solid), as topic 1.
  {
    const lumen = cachedMesh('w2-lumen', [], () => grid(8, 4, (u, v) => [lerp(-WX, WX, u), lerp(-2.4, -EPI - 0.03, v), WZ], [0, 0, 10]));
    items.push({ key: 'lumen', id: 'umetoki-barrunbea', mesh: lumen, color: IC.lumen, deep: darker(IC.lumen, 0.5), tissue: 'membrane', opacity: 0.12 * fade('umetoki-barrunbea'), outline: false, thin: 0.6 });
    pts['umetoki-barrunbea'] = [-2.6, -1.1, WZ + 0.02];
  }

  // Glands (with secretion: glycogen, mucus) and the vessels (wider with the oedema; sinusoids round the site).
  GLANDS.forEach((g, k) => items.push({ key: `gland-${k}`, id: 'umetoki-guruina', groups: ['endometrioa'], ...glandParts(k, g), color: mixHex(IC.gland, '#fff4ec', 0.4), deep: darker(IC.gland, 0.4), tissue: 'epithelium', opacity: 1, ground: true }));
  pts['umetoki-guruina'] = GLANDS[1][38];
  const secr = oedema;
  if (secr > 0.02) {
    const bits: Bit[] = [];
    GLANDS.forEach((g, k) => {
      for (let j = 0; j < 5; j++) {
        const u = ((secr * 1.6 + j / 5 + k * 0.13) % 1);
        const p = g[Math.min(g.length - 1, Math.round((1 - u) * 40))];
        const out = u > 0.85 ? (u - 0.85) * 3 : 0;
        bits.push({ c: [p[0], p[1] - out, 0.03], a: 0, r: [0.03, 0.03, 0.02] });
      }
    });
    items.push({ key: 'secretion', id: 'umetoki-guruina', groups: ['endometrioa'], mesh: bitsMesh(bits, 5, 8)!, color: '#fff6e0', deep: '#a8906a', tissue: 'membrane', opacity: 0.9 * ss(0, 0.3, secr), outline: false, calm: true });
  }
  const vesselR = 0.032 * (1 + 0.7 * oedema);
  FAR_VESSELS.forEach((v, k) => {
    const line = curve3(Array.from({ length: 5 }, (_, j): V3 => {
      const u = j / 4 - 0.5;
      return [v.p[0] + Math.cos(v.a) * u * v.l + 0.04 * Math.sin(j * 2 + k), v.p[1] + Math.sin(v.a) * u * v.l + 0.04 * Math.cos(j * 2.3 + k), v.p[2]];
    }), 14);
    items.push({ key: `vessel-${k}`, id: 'amaren-odol-hodiak', groups: ['endometrioa'], ...cachedTube(`w2-v${k}`, line, vesselR), color: IC.vessel, deep: darker(IC.vessel, 0.5), tissue: 'vessel', opacity: 1, ground: true });
  });
  pts['amaren-odol-hodiak'] = FAR_VESSELS[2].p;
  {
    // Round the conceptus: capillaries that widen into sinusoids; three are broken into by the syncytium.
    const sinus = clamp01(pose.sinus), erode = clamp01(pose.erode);
    const r = vesselR + 0.06 * sinus;
    let named = false;
    NEAR_VESSELS.forEach((v, k) => {
      const d: V3 = [Math.sin(v.psi), Math.cos(v.psi), 0];
      const base = R + Tc(d) + v.e + r;
      const tan: V3 = [Math.cos(v.psi), -Math.sin(v.psi), 0];
      const c = add(O, mul(d, base));
      const line = curve3(Array.from({ length: 5 }, (_, j): V3 => {
        const u = j / 4 - 0.5;
        const p = add(add(c, mul(tan, u * v.l)), mul(d, 0.05 * Math.sin(j * 1.7 + k) + 0.12 * u * u));
        return [p[0], p[1], -0.035];
      }), 16);
      // Inside the block, clear of its edges.
      if (Math.abs(c[0]) > WX - 0.3 || c[1] > TOP - 0.25 || c[1] < 0.2) return;
      const id = sinus > 0.4 ? 'sinusoideak' : 'amaren-odol-hodiak';
      items.push({ key: `near-${k}`, id, groups: ['endometrioa', 'amaren-odol-hodiak', 'sinusoideak'], ...cachedTube(`w2-n${k}`, line, r, [dq, q(split, 20)]), color: IC.vessel, deep: darker(IC.vessel, 0.5), tissue: 'vessel', opacity: 1, ground: sinus < 0.4 });
      if (!named && sinus > 0.3 && !v.breach) {
        pts['sinusoideak'] = [c[0], c[1], r * 0.9 - 0.035];
        named = true;
      }
      // The breach: the syncytium opens the sinusoid's wall and its blood runs into the lacunae.
      if (v.breach && erode > 0.01) {
        const into = add(O, mul(d, R + Tc(d) * lerp(1, 0.5, erode)));
        const br = curve3([c, mix3(c, into, 0.5), into].map((p) => [p[0], p[1], -0.02] as V3), 10);
        items.push({ key: `breach-${k}`, id: 'sinusoideak', groups: ['zirkulazio-uteroplazentarioa', 'amaren-odola'], ...cachedTube(`w2-b${k}`, br, r * 0.75, [dq, q(erode, 30)]), color: IC.blood, deep: '#6b0c1c', tissue: 'vessel', opacity: 1 });
        if (k === 3) pts['sinus-breach'] = [into[0] * 0.7 + c[0] * 0.3, into[1] * 0.7 + c[1] * 0.3, r * 0.6];
      }
    });
  }

  // The decidual reaction: stromal cells turn large, polyhedral and pale (glycogen, lipid), first round the
  // site, then out over the whole endometrium.
  if (decid > 0.01) {
    const reach = lerp(0.3, 6.5, decid);
    const bits: Bit[] = [];
    DECID.forEach((c) => {
      const v = sub(c, O);
      const l = len(v);
      const rr = l > 1e-3 ? rSyn(mul(v, 1 / l)) : 0;
      if (l < rr + 0.14 || l > rr + reach) return;
      if (GLAND_X.some((x) => Math.abs(c[0] - x) < 0.2) && c[1] < 2.7) return;
      if (c[1] < sY(c[0], 0) + 0.12) return;
      const k = ss(rr + reach, rr + reach - 0.6, l);
      bits.push({ c: [c[0], c[1], 0.006], a: (c[0] * 7) % 1, r: [0.048 * k + 0.008, 0.042 * k + 0.008, 0.003] });
    });
    if (bits.length) items.push({ key: 'decid', id: 'desidua-zelulak', groups: ['desidua-erreakzioa', 'endometrio-estroma'], mesh: cachedMesh('w2-decid', [...T_DEPS, q(decid, 30)], () => bitsMesh(bits, 4, 7)!), color: IC.decid, deep: '#c09a62', tissue: 'mesenchyme', opacity: 0.92, outline: false, calm: true });
    const near = DECID.map((c) => c).filter((c) => {
      const v = sub(c, O);
      const l = len(v);
      return l > rSyn(mul(v, 1 / l)) + 0.3 && l < rSyn(mul(v, 1 / l)) + 0.6 && c[0] > 0.6 && c[1] > cy;
    })[0];
    if (near) pts['desidua-zelulak'] = [near[0], near[1], 0.012];
  }
  // Oedema: fluid between the stromal cells (pale pools on the cut).
  if (oedema > 0.02) {
    const bits: Bit[] = [];
    OEDEMA.forEach((c, k) => {
      const v = sub(c, O);
      const l = len(v);
      if (l < rSyn(mul(v, 1 / l)) + 0.1) return;
      if (c[1] < sY(c[0], 0) + 0.12) return;
      const r = 0.04 * ss(k / OEDEMA.length * 0.5, k / OEDEMA.length * 0.5 + 0.5, oedema);
      if (r > 0.005) bits.push({ c: [c[0], c[1], 0.005], a: k, r: [r * 1.5, r, 0.003] });
    });
    if (bits.length) items.push({ key: 'oedema', id: 'endometrio-estroma', groups: ['endometrioa'], mesh: cachedMesh('w2-oed', [...T_DEPS, q(oedema, 30)], () => bitsMesh(bits, 4, 8)!), color: IC.fluid, deep: '#8aa0b8', tissue: 'membrane', opacity: 0.85, outline: false, calm: true, ground: true });
  }

  return { items, pts };
}

/** A mesh split by which side of a test each triangle's corners fall (cached per mesh). */
const splits = new WeakMap<Mesh, Map<string, [Mesh | null, Mesh | null]>>();
function splitBy(m: Mesh, side: (p: V3) => boolean, key = side.toString()): [Mesh | null, Mesh | null] {
  let byKey = splits.get(m);
  if (!byKey) splits.set(m, (byKey = new Map()));
  const hit = byKey.get(key);
  if (hit) return hit;
  const [a, b] = partition(m, side);
  const out: [Mesh | null, Mesh | null] = [a.idx.length ? a : null, b.idx.length ? b : null];
  byKey.set(key, out);
  return out;
}

const glandCache = new Map<number, { mesh: Mesh; hit: Mesh }>();
function glandParts(k: number, g: V3[]) {
  let p = glandCache.get(k);
  if (!p) glandCache.set(k, (p = tubeParts(g, { radius: (u: number) => 0.095 * (1 - 0.2 * u), ref: [0, 0, 1], sides: 10, capStart: true, capEnd: true })));
  return p;
}
const tubeCache = new Map<string, { mesh: Mesh; hit: Mesh }>();
function cachedTube(key: string, line: V3[], r: number, deps: readonly number[] = []) {
  const k = `${key}|${q(r, 400)}|${deps.join(',')}`;
  let p = tubeCache.get(k);
  if (!p) {
    if (tubeCache.size > 600) tubeCache.clear();
    tubeCache.set(k, (p = tubeParts(line, { radius: () => r, ref: [0, 0, 1], sides: 10, capStart: true, capEnd: true })));
  }
  return p;
}

// ———————————————————————————— fixed layouts (deterministic) ————————————————————————————

/** Lacunae on the syncytium's cut: angle from the top, depth across it, when it opens, how far it joins, fill order. */
const LACUNAE = (() => {
  const out: { psi: number; f: number; at: number; join: number; order: number }[] = [];
  for (let k = 0; out.length < 44 && k < 400; k++) {
    const psi = (hash(k * 3 + 1) * 2 - 1) * 2.3;
    if (hash(k * 7 + 5) > 0.2 + 0.8 * ss(-0.5, 0.75, Math.cos(psi))) continue;
    const f = 0.22 + 0.56 * hash(k * 11 + 2);
    if (out.some((o) => Math.abs(o.psi - psi) < 0.1 && Math.abs(o.f - f) < 0.3)) continue;
    // Name points stay clear (the syncytium's own, at ψ −0.35, f 0.55).
    if (Math.abs(psi + 0.35) < 0.12 && Math.abs(f - 0.55) < 0.3) continue;
    // Blood comes in at the broken sinusoids (ψ −0.62, 0.25, 1.12) and runs on from there.
    const order = Math.min(...[-0.62, 0.25, 1.12].map((b) => Math.abs(b - psi))) / 1.2;
    out.push({ psi, f, at: hash(k * 13 + 9), join: 0.5 + 0.5 * hash(k * 17), order: Math.min(1, order) });
  }
  // The named ones first in their own places (index 1: near a breach; 3: a vacuole; 7: a big lacuna).
  return out;
})();
const NUCLEI = (() => {
  const out: { psi: number; f: number }[] = [];
  for (let k = 0; k < 260; k++) {
    const psi = (hash(k * 5 + 101) * 2 - 1) * Math.PI;
    const f = 0.1 + 0.8 * hash(k * 9 + 33);
    if (LACUNAE.some((l) => Math.abs(l.psi - psi) < 0.08 && Math.abs(l.f - f) < 0.22)) continue;
    if (Math.abs(psi + 0.35) < 0.06 && Math.abs(f - 0.55) < 0.12) continue;
    out.push({ psi, f });
  }
  return out;
})();
const VILLI = Array.from({ length: 15 }, (_, k) => ({ psi: -1.95 + (3.9 * k) / 14 + 0.06 * Math.sin(k * 2.3), at: hash(k + 50) * 0.4 }));
const CROSS = [{ psi: 0.58, at: 0.3 }, { psi: -0.92, at: 0.4 }, { psi: 1.42, at: 0.45 }];
const CYSTS = [
  { x: 0.42, down: 0.62, z: -0.15, r: 0.14, at: 0 },
  { x: 0.05, down: 0.78, z: -0.25, r: 0.1, at: 0.25 },
  { x: -0.3, down: 0.7, z: -0.1, r: 0.075, at: 0.45 },
];
const MESO_SPACES = Array.from({ length: 34 }, (_, k) => ({ psi: (k / 34) * Math.PI * 2 - Math.PI + 0.05 * Math.sin(k * 3.3), f: 0.3 + 0.4 * hash(k + 200), at: hash(k + 300) }));
const DECID: V3[] = (() => {
  const out: V3[] = [];
  const s = 0.17;
  for (let j = 0; j * s * 0.87 < TOP; j++)
    for (let i = 0; i * s < 2 * WX; i++) {
      const x = -WX + 0.1 + (i + (j % 2 ? 0.5 : 0)) * s + (hash(i * 31 + j) - 0.5) * 0.04;
      const y = 0.1 + j * s * 0.87 + (hash(i + j * 17) - 0.5) * 0.04;
      if (x > WX - 0.08 || y > TOP - 0.08) continue;
      out.push([x, y, 0]);
    }
  return out;
})();
const OEDEMA: V3[] = Array.from({ length: 90 }, (_, k) => [(hash(k + 400) * 2 - 1) * (WX - 0.2), 0.2 + hash(k + 500) * (TOP - 0.4), 0]);
