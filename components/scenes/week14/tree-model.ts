import { add, cross, dot, len, mul, norm, sub, type M4, type V3 } from '@/lib/three-d/math';
import { blob, curve3, grid, merge, tube, type Mesh } from '@/lib/three-d/mesh';
import { cachedMesh } from '@/lib/three-d/mesh-cache';
import { grow, radiusAt, resample, type Profile } from '@/lib/three-d/organic';
import type { Item3 } from '@/lib/three-d/scene';
import { mixHex } from '@/components/scenes/week10/model3d';
import { LC } from './lung-model';

/**
 * Topic 14, stage 25 (the notes' "ARNAS APARATUA"): the bronchial tree in 3D.
 *
 * The respiratory diverticulum buds from the foregut's ventral wall (day 22) and lengthens into the laryngotracheal
 * tube; from its end two lung buds (the primary bronchi); the secondary bronchi of week 5 (3 on the right, 2 on the
 * left), each with its lobe growing round it; the tertiary of week 6 (the segmental bronchi) and the branching after
 * them; then the larynx, the trachea's C-shaped cartilages and the plates of the bronchi.
 *
 * Everything is opaque and grows out of what it comes from. The lungs are seen with their front sliced away: each
 * lobe is a solid with its back whole and a hollowed cut face, and the tree lies in those faces, so the branches are
 * seen inside the lung that grew round them. The tree fills its lobes: each branch divides what it has to reach in
 * two and grows towards each half. The end of the airway is in acinus-model.ts.
 *
 * Axes: x the embryo's LEFT, y cranial, z ventral (seen from the front the embryo's right is on the viewer's left,
 * as the notes' figures).
 */

const darker = (c: string) => mixHex(c, '#2a0a1c', 0.55);
const cl = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const mix3 = (a: V3, b: V3, k: number): V3 => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
const ss = (a: number, b: number, x: number) => {
  const u = cl((x - a) / (b - a));
  return u * u * (3 - 2 * u);
};
const q = (v: number) => Math.round(cl(v) * 200) / 200;

export interface TreePose {
  /** The respiratory diverticulum's outgrowth from the foregut (0 → 1: the laryngotracheal tube). */
  bud: number;
  /** The two lung buds (primary bronchi). */
  primary: number;
  /** Secondary (lobar) bronchi: 3 right, 2 left. */
  secondary: number;
  /** Tertiary (segmental) bronchi. */
  tertiary: number;
  /** Further branching (the ≈16 generations, shown as four). */
  more: number;
  /** The lobes grown round their bronchi. */
  lobes: number;
  /** The lungs' growth in size, from week 5 to the end. */
  size: number;
  /** The larynx, the trachea's C-shaped cartilages and the bronchi's plates. */
  cartilage: number;
  /** One C of the trachea drawn out and turned to face the viewer. */
  ring: number;
}
export const TP0: TreePose = { bud: 0, primary: 0, secondary: 0, tertiary: 0, more: 0, lobes: 0, size: 0, cartilage: 0, ring: 0 };
export interface TreeOpts {
  dim?: { ids: readonly string[]; k: number } | null;
}

/** Colours of this model beyond the lungs' own: the cut face of a lobe, the body wall behind. */
const TC = { cutR: '#f9cfd0', cutL: '#f9cfd0', wall: '#c4adab', wallCut: '#e0cbc7' } as const;

// ———————————————————————————— the foregut and the trachea ————————————————————————————

const GUT = curve3([[0, 2.95, -0.2], [0, 2.45, -0.24], [0, 1.9, -0.32], [0, 1.2, -0.4], [0, 0, -0.44], [0, -1.62, -0.44]], 40);
const CARINA: V3 = [0, 0.78, 0.05];
const TRACHEA = resample(curve3([[0, 2.16, -0.26], [0, 2.08, -0.1], [0, 1.95, 0.03], [0, 1.72, 0.085], [0, 1.3, 0.08], CARINA], 60), 60);
/** Where the bud comes out of the ventral wall. */
const ROOT_Y = 2.07;
const TR = 0.105;

/** The foregut: the wide pharynx above, the oesophagus below, cut open at the top. */
function gutMesh(bud: number): Mesh {
  // The tube is even at first; as the trachea leaves it, what stays behind is the narrower oesophagus.
  const r = (y: number) => lerp(lerp(0.2, 0.13, bud), lerp(0.2, 0.235, bud), ss(1.7, 2.5, y));
  const rows: V3[][] = [];
  const S = 24;
  const ring = (c: V3, rad: number) => rows.push(Array.from({ length: S + 1 }, (_, j) => {
    const a = (j / S) * 2 * Math.PI;
    // The ventral wall swells where the bud leaves it.
    const swell = 0.085 * ss(0, 0.12, bud) * Math.exp(-(((c[1] - ROOT_Y) / 0.17) ** 2)) * Math.max(0, Math.cos(a)) ** 1.5 * Math.min(1, rad / 0.1);
    return [c[0] + rad * Math.sin(a), c[1], c[2] + rad * 0.86 * Math.cos(a) + swell] as V3;
  }));
  const end = GUT[GUT.length - 1], top = GUT[0];
  ring(end, 0.005);
  ring(end, r(end[1]) - 0.004);
  for (const p of resample(GUT, 64).reverse()) ring(p, r(p[1]));
  const rt = r(top[1]);
  ring([0, top[1] + 0.02, top[2]], rt - 0.02);
  ring([0, top[1], top[2]], rt - 0.06);
  ring([0, top[1] - 0.4, top[2]], rt - 0.08);
  ring([0, top[1] - 0.42, top[2]], 0.005);
  // (Wound by its middle row: the outside faces out.)
  return grid(rows.length - 1, S, (u, v) => rows[Math.round(u * (rows.length - 1))][Math.round(v * S)], [0, 0.6, -9]);
}

// ———————————————————————————— limbs: branches that grow by length ————————————————————————————

interface Limb {
  line: V3[];
  r0: number;
  r1: number;
}
/** One branch, grown to `g` of its length, its growing end a rounded bud. */
function limb(b: Limb, g: number, n: number, sides: number, bulb = 0.55, cap = true): Mesh | null {
  const pts = grow(b.line, g, n);
  if (!pts) return null;
  const L = pts.reduce((s, p, i) => (i ? s + len(sub(p, pts[i - 1])) : 0), 0);
  const done = ss(0.7, 1, g);
  const prof: Profile = { r0: b.r0, r1: lerp(b.r0, b.r1, cl(g)), flare: 0.22, flareLen: b.r0 * 1.6, bulb: bulb * (1 - done), bulbLen: b.r0 * 4 };
  return tube(pts, { radius: (u) => radiusAt(prof, u * L, L), ref: [0.12, 0.05, 1], sides, capEnd: cap });
}
const thick = (b: Limb, k: number): Limb => ({ line: b.line, r0: b.r0 * k, r1: b.r1 * k });
/** From `a` (leaving along `d`) to `b`: a branch that curves away from its parent. */
const bow = (a: V3, d: V3, b: V3, k = 0.38, n = 14): V3[] => {
  const c = add(a, mul(d, len(sub(b, a)) * k));
  return resample(Array.from({ length: n }, (_, i) => {
    const u = i / (n - 1);
    return mix3(mix3(a, c, u), mix3(c, b, u), u);
  }), n);
};
const endDir = (l: readonly V3[]): V3 => norm(sub(l[l.length - 1], l[l.length - 2]));
const at = (l: readonly V3[], u: number) => l[Math.round(cl(u) * (l.length - 1))];

// ———————————————————————————— the lobes ————————————————————————————

type P2 = [number, number];
export interface LobeDef {
  side: -1 | 1;
  name: 'goiko' | 'erdiko' | 'beheko';
  /** Its outline on the cut, x as seen from its own side (positive outwards). */
  key: P2[];
  /** The lobar bronchus: where it leaves the main one (0..1), where it ends, how many segmental bronchi it gives. */
  from: number;
  end: V3;
  n: number;
}
/** 3 on the right (its middle lobe between the two fissures), 2 on the left (narrower: the heart's side). */
export const LOBES: LobeDef[] = [
  { side: -1, name: 'goiko', from: 0.58, end: [-0.74, 0.8, 0.07], n: 3, key: [[0.42, 1.34], [0.7, 1.56], [1.08, 1.34], [1.42, 0.92], [1.63, 0.42], [1, 0.46], [0.46, 0.44], [0.34, 0.68], [0.33, 1]] },
  { side: -1, name: 'erdiko', from: 1, end: [-0.9, 0.2, 0.1], n: 2, key: [[0.46, 0.44], [1, 0.46], [1.63, 0.42], [1.74, 0], [1.76, -0.42], [1.2, -0.16], [0.74, 0.08], [0.46, 0.26]] },
  { side: -1, name: 'beheko', from: 1, end: [-0.7, -0.34, 0.02], n: 5, key: [[0.46, 0.26], [0.74, 0.08], [1.2, -0.16], [1.76, -0.42], [1.8, -0.9], [1.74, -1.34], [1.32, -1.12], [0.86, -0.98], [0.44, -1.08], [0.34, -0.6], [0.34, -0.1]] },
  { side: 1, name: 'goiko', from: 1, end: [0.94, 0.66, 0.07], n: 4, key: [[0.42, 1.36], [0.68, 1.58], [1.04, 1.36], [1.36, 0.94], [1.55, 0.42], [1.64, -0.2], [1.06, 0.04], [0.56, 0.24], [0.42, 0.62], [0.35, 1]] },
  { side: 1, name: 'beheko', from: 1, end: [0.82, -0.28, 0.02], n: 4, key: [[0.56, 0.24], [1.06, 0.04], [1.64, -0.2], [1.7, -0.8], [1.65, -1.42], [1.26, -1.18], [0.92, -1.06], [0.66, -1.14], [0.68, -0.62], [0.6, -0.16]] },
];
const MAIN: Record<-1 | 1, Limb> = {
  [-1]: { line: resample(curve3([[0, 0.84, 0.05], [-0.07, 0.72, 0.05], [-0.22, 0.54, 0.06], [-0.42, 0.34, 0.06]], 20), 24), r0: 0.088, r1: 0.074 },
  1: { line: resample(curve3([[0, 0.84, 0.05], [0.09, 0.72, 0.05], [0.28, 0.57, 0.05], [0.56, 0.4, 0.05]], 20), 24), r0: 0.084, r1: 0.07 },
};

const RING = 64;
/** An outline with its corners cut round, evenly sampled, drawn in a little (the fissure between two lobes). */
function outline(L: LobeDef): P2[] {
  let p = L.key.map(([x, y]) => [x * L.side, y] as P2);
  for (let k = 0; k < 3; k++) {
    const o = p;
    p = o.flatMap((a, i) => {
      const b = o[(i + 1) % o.length];
      return [[lerp(a[0], b[0], 0.25), lerp(a[1], b[1], 0.25)], [lerp(a[0], b[0], 0.75), lerp(a[1], b[1], 0.75)]] as P2[];
    });
  }
  const line = resample([...p, p[0]].map(([x, y]) => [x, y, 0] as V3), RING + 1).slice(0, RING).map((v) => [v[0], v[1]] as P2);
  let area = 0;
  line.forEach((a, i) => { const b = line[(i + 1) % RING]; area += a[0] * b[1] - b[0] * a[1]; });
  if (area < 0) line.reverse();
  return line.map((a, i) => {
    const b = line[(i + 1) % RING], c = line[(i + RING - 1) % RING], t = norm([b[0] - c[0], b[1] - c[1], 0]);
    return [a[0] - t[1] * 0.016, a[1] + t[0] * 0.016];
  });
}

const near = (o: readonly P2[], p: V3) => Math.min(...o.map((a) => Math.hypot(a[0] - p[0], a[1] - p[1])));
/** How many times the way from c to p goes into the way from c to the outline (1 on it). */
function ray(o: readonly P2[], c: P2, p: P2): number {
  const dx = p[0] - c[0], dy = p[1] - c[1];
  if (Math.hypot(dx, dy) < 1e-6) return 1e6;
  let best = 1e6;
  for (let i = 0; i < o.length; i++) {
    const a = o[i], b = o[(i + 1) % o.length], ex = b[0] - a[0], ey = b[1] - a[1], den = dx * ey - dy * ex;
    if (Math.abs(den) < 1e-12) continue;
    const t = ((a[0] - c[0]) * ey - (a[1] - c[1]) * ex) / den, u = ((a[0] - c[0]) * dy - (a[1] - c[1]) * dx) / den;
    if (t > 0 && u >= -1e-6 && u <= 1 + 1e-6 && t < best) best = t;
  }
  return best;
}

interface Lobe {
  def: LobeDef;
  id: string;
  out: P2[];
  c: P2;
  /** Where its bronchus leaves the main one: the lobe grows from there, round it. */
  root: V3;
  /** The cut face's height at (x, y). */
  face: (x: number, y: number) => number;
  lobar: Limb;
}
const FLOOR = -0.06;
const RIM = 0.12;

let lobes: Lobe[] | null = null;
const LOBE = (): Lobe[] => (lobes ??= LOBES.map((def) => {
  const out = outline(def);
  const c: P2 = [out.reduce((s, p) => s + p[0], 0) / RING, out.reduce((s, p) => s + p[1], 0) / RING];
  const main = MAIN[def.side];
  const from = at(main.line, def.from);
  const dir = norm(sub(from, at(main.line, def.from - 0.1)));
  const lobar: Limb = { line: bow(from, dir, def.end, 0.4, 20), r0: def.name === 'beheko' ? 0.064 : 0.056, r1: 0.05 };
  // The hilum: where the bronchus crosses the outline (the rim is low there, so it is seen going in).
  const hilum = lobar.line.reduce((b, p) => (near(out, p) < near(out, b) ? p : b));
  const face = (x: number, y: number) => {
    const s = cl(1 / ray(out, c, [x, y]));
    const low = ss(0.12, 0.5, Math.hypot(x - hilum[0], y - hilum[1]));
    return lerp(FLOOR, lerp(FLOOR + 0.02, RIM, low), s ** 4);
  };
  return { def, id: def.side < 0 ? 'eskuineko-birika' : 'ezkerreko-birika', out, c, root: from, face, lobar };
}));

/** A lobe: its outside (the back whole, round the edge to the cut) and the hollowed cut face. */
function lobeMeshes(L: Lobe): { out: Mesh; face: Mesh } {
  const ring = (s: number, z: (p: P2) => number, d = 0): V3[] => L.out.map((p) => {
    const k = s - d / Math.max(0.2, Math.hypot(p[0] - L.c[0], p[1] - L.c[1]));
    const w: P2 = [L.c[0] + (p[0] - L.c[0]) * k, L.c[1] + (p[1] - L.c[1]) * k];
    return [w[0], w[1], z(w)];
  });
  const R = L.out.map((p) => L.face(p[0], p[1]));
  const rowsOf = (rows: V3[][], facing: V3) => grid(rows.length - 1, RING, (u, v) => rows[Math.round(u * (rows.length - 1))][Math.round(v * RING) % RING], facing);
  const back: V3[][] = [];
  const N = 12;
  for (let i = 0; i <= N; i++) {
    const a = (i / N) * (Math.PI / 2);
    back.push(ring(Math.sin(a) ** 0.8, () => 0).map((p, j) => [p[0], p[1], lerp(FLOOR - 0.5, R[j] - 0.045, 1 - Math.cos(a))] as V3));
  }
  // Round the edge.
  for (const [d, z] of [[0.006, -0.018], [0.02, -0.003], [0.036, 0]] as const) back.push(ring(1, () => 0, d).map((p, j) => [p[0], p[1], R[j] + z] as V3));
  const face: V3[][] = [ring(1, () => 0, 0.036).map((p, j) => [p[0], p[1], R[j]] as V3)];
  for (const s of [0.93, 0.87, 0.8, 0.7, 0.56, 0.4, 0.2, 0]) face.push(ring(s, (w) => L.face(w[0], w[1])));
  return { out: rowsOf(back, [L.c[0], L.c[1], -9]), face: rowsOf(face, [L.c[0], L.c[1], 9]) };
}

// ———————————————————————————— the tree inside the lobes ————————————————————————————

/** The segmental bronchi (generation 0) as built: the passage into `albeoloak` lands on one of them. */
export const segmentalBronchi = (): readonly { line: readonly V3[]; r0: number }[] => treeOf()[0];

/** Generation 0 the segmental bronchi, then four more. */
const GENS = 5;
const R_GEN = [0.04, 0.029, 0.022, 0.017, 0.0135, 0.011];
let tree: Limb[][] | null = null;
/** Built once: every branch shares out the points it has to reach between its two daughters. */
function treeOf(): Limb[][] {
  if (tree) return tree;
  const gens: Limb[][] = Array.from({ length: GENS }, () => []);
  const mean = (p: P2[]): P2 => [p.reduce((s, a) => s + a[0], 0) / p.length, p.reduce((s, a) => s + a[1], 0) / p.length];
  for (const L of LOBE()) {
    const lift = (p: P2, r: number, k = 0): V3 => [p[0], p[1], L.face(p[0], p[1]) + r * 0.55 + k];
    // What the lobe's tree has to reach: points evenly over its cut face.
    const want: P2[] = [];
    for (let i = 0; i < 64; i++)
      for (let j = 0; j < 64; j++) {
        const p: P2 = [L.def.side * (0.3 + i * 0.025 + (j % 2) * 0.0125), -1.5 + j * 0.05];
        if (ray(L.out, L.c, p) > 1.13) want.push(p);
      }
    // Shared out between the segmental bronchi (seeds round the lobe, then each point to the nearest).
    const n = L.def.n, e = at(L.lobar.line, 1);
    const turn = (p: P2) => Math.atan2(p[1] - e[1], (p[0] - e[0]) * L.def.side);
    const s0 = [...want].sort((a, b) => turn(a) - turn(b));
    let seeds = Array.from({ length: n }, (_, i) => mean(s0.slice(Math.floor((i * s0.length) / n), Math.floor(((i + 1) * s0.length) / n))));
    let groups: P2[][] = [];
    for (let k = 0; k < 14; k++) {
      groups = seeds.map(() => []);
      for (const p of want) {
        let b = 0;
        seeds.forEach((s, i) => { if (Math.hypot(p[0] - s[0], p[1] - s[1]) < Math.hypot(p[0] - seeds[b][0], p[1] - seeds[b][1])) b = i; });
        groups[b].push(p);
      }
      seeds = groups.map((g, i) => (g.length ? mean(g) : seeds[i]));
    }
    const split = (p: V3, d: V3, pts: P2[], gen: number) => {
      const m = mean(pts), way = norm([m[0] - p[0], m[1] - p[1], 0]);
      const side = (w: P2) => (w[0] - m[0]) * way[1] - (w[1] - m[1]) * way[0] >= 0;
      [pts.filter(side), pts.filter((w) => !side(w))].forEach((h, i) => {
        if (h.length < 2) return;
        const c = mean(h), k = gen === GENS - 1 ? 0.95 : 0.62;
        const r = R_GEN[gen], to = lift([lerp(p[0], c[0], k), lerp(p[1], c[1], k)], r, (i ? 1 : -0.4) * 0.5 * r);
        const line = bow(p, d, to, 0.34, 8);
        gens[gen].push({ line, r0: r, r1: R_GEN[gen + 1] * 1.05 });
        if (gen + 1 < GENS) split(to, endDir(line), h, gen + 1);
      });
    };
    for (const g of groups) {
      const c = mean(g), l = L.lobar.line;
      // It leaves the lobar bronchus where that still runs towards it, not always at its very end.
      let u = 0.6;
      for (let k = 0.6; k <= 1.001; k += 0.05) {
        const p = at(l, k), d = norm(sub(p, at(l, k - 0.1)));
        if (dot(norm([c[0] - p[0], c[1] - p[1], 0]), d) > 0.35) u = k;
      }
      const p = at(l, u), d = norm(sub(p, at(l, u - 0.1)));
      const to = lift([lerp(p[0], c[0], 0.6), lerp(p[1], c[1], 0.6)], R_GEN[0]);
      const line = bow(p, d, to, 0.36, 12);
      gens[0].push({ line, r0: R_GEN[0] * 1.08, r1: R_GEN[1] * 1.15 });
      split(to, endDir(line), g, 1);
    }
  }
  return (tree = gens);
}

// ———————————————————————————— cartilage ————————————————————————————

const RINGS = Array.from({ length: 10 }, (_, k) => lerp(0.35, 0.93, k / 9));
/** The ring that is drawn out. */
const SHOWN = 2;
/** A C of cartilage round `c`, open behind, spread to `g` of its arc from the front. */
function cRing(c: V3, r: number, g: number, up: V3 = [0, 1, 0], wide = 0.03): Mesh {
  const a1 = 0.79 * Math.PI * g;
  const f = norm(sub([0, 0, 1], mul(up, up[2]))), x = cross(up, f);
  const arc = Array.from({ length: 17 }, (_, i): V3 => {
    const a = lerp(-a1, a1, i / 16);
    return add(c, add(mul(x, r * Math.sin(a)), mul(f, r * Math.cos(a))));
  });
  // Flat bands: tall along the trachea, thin across.
  return tube(arc, { radius: () => wide, around: (a) => 1 / Math.hypot(Math.cos(a), Math.sin(a) / 0.5), ref: up, sides: 8, capStart: true, capEnd: true });
}

/** The larynx round the top of the tube: the shield in front, the ring under it, the leaf over its opening. */
function larynxMesh(g: number): Mesh {
  const c: V3 = [0, 2.02, 0.06], k = lerp(0.55, 1, g);
  const NA = 30, loop = 10;
  const shield = grid(NA, loop, (u, v) => {
    const a = lerp(-0.62, 0.62, u) * Math.PI * g, w = Math.round(v * loop) % loop;
    const edge = ss(0, 0.1, Math.min(u, 1 - u));
    const keel = Math.exp(-((a / 0.34) ** 2)), horn = ss(0.46 * Math.PI, 0.6 * Math.PI, Math.abs(a));
    const top = 0.15 - 0.075 * Math.exp(-((a / 0.2) ** 2)) + 0.05 * horn, low = -0.12 + 0.02 * keel - 0.03 * horn;
    // Round the wall's section: up the outside, over the edge, down the inside.
    const t = (w / loop) * 2 * Math.PI, y = lerp(low, top, 0.5 - 0.5 * Math.cos(t)), side = Math.sin(t);
    const r = (0.168 + 0.05 * keel * (0.6 + 0.4 * (y / 0.15)) + 0.02 * side * Math.max(0.15, edge)) * k;
    return [c[0] + r * Math.sin(a), c[1] + y * k * lerp(0.6, 1, edge), c[2] + r * Math.cos(a)];
  });
  const ring = Array.from({ length: 30 }, (_, i): V3 => {
    const a = (i / 28) * 2 * Math.PI;
    return [c[0] + 0.148 * k * Math.sin(a), c[1] - 0.2, c[2] + 0.148 * k * Math.cos(a)];
  });
  const cricoid = tube(ring, { radius: () => 0.036 * k, around: (a) => 1 / Math.hypot(Math.cos(a), Math.sin(a) / 0.6), ref: [0, 1, 0], sides: 12 });
  const n = norm([0, 0.35, 1]);
  const leaf = blob({ center: [0, c[1] + 0.2 * k, c[2] + 0.02], radii: [0.075 * k, 0.14 * k, 0.022], axes: [[1, 0, 0], norm(cross(n, [1, 0, 0])), n], shape: (d) => 1 - 0.3 * Math.max(0, -d[1]), rings: 14, sides: 20 });
  return merge([shield, cricoid, leaf]);
}

/** The bronchi's cartilage: Cs on the main ones, small plates on the lobar and segmental ones. */
function bronchialPlates(g: number): Mesh {
  const out: Mesh[] = [];
  for (const s of [-1, 1] as const) {
    const l = MAIN[s].line;
    for (const u of s < 0 ? [0.38, 0.52, 0.74, 0.88] : [0.36, 0.5, 0.64, 0.78, 0.92]) out.push(cRing(at(l, u), 0.09, g * 0.9, norm(sub(at(l, u - 0.06), at(l, u + 0.06))), 0.021));
  }
  const plate = (p: V3, t: V3, r: number, turn: number) => {
    const d = norm(add([0, 0, 1], mul(norm(cross(t, [0, 0, 1])), turn)));
    const n = norm(sub(d, mul(t, dot(d, t))));
    out.push(blob({ center: add(p, mul(n, r * 0.94)), radii: [r * 0.42 * g, r * 0.78 * g, r * 0.26 * g], axes: [t, cross(n, t), n], rings: 5, sides: 8 }));
  };
  for (const L of LOBE()) {
    const l = L.lobar.line;
    [0.22, 0.42, 0.62, 0.82].forEach((u, i) => plate(at(l, u), norm(sub(at(l, u + 0.06), at(l, u - 0.06))), lerp(L.lobar.r0, L.lobar.r1, u), i % 2 ? 0.7 : -0.7));
  }
  for (const b of treeOf()[0]) [0.4, 0.72].forEach((u, i) => plate(at(b.line, u), norm(sub(at(b.line, u + 0.1), at(b.line, u - 0.1))), lerp(b.r0, b.r1, u), i % 2 ? 0.55 : -0.55));
  return merge(out);
}

// ———————————————————————————— the body wall behind ————————————————————————————

/** The foregut's axis at a height. */
const gutZ = (y: number) => GUT.reduce((b, p) => (Math.abs(p[1] - y) < Math.abs(b[1] - y) ? p : b))[2];
/**
 * The back of the neck and thorax: a solid plate that the gut lies on, hollowed beside the spine for the lungs. Only its
 * front and its edges are made: seen from behind it is not in the way, and the lungs' backs and the trachea's show.
 */
function wallMesh(w: number, part: 'front' | 'cut'): Mesh {
  const top = 2.82, bot = -1.6;
  // Half the width at each height: neck, shoulders, thorax.
  const half = (y: number) => lerp(0.5, lerp(lerp(1.96, 0.62, ss(1.2, 2.15, y)), 1.86, ss(-0.6, -1.6, y)), w);
  const z = (x: number, y: number, h: number) => {
    const ridge = gutZ(y) - 0.13, side = lerp(ridge - 0.08, -0.78, w * ss(2.3, 1.5, y)) + 0.22 * w * ss(0.4, 1, Math.abs(x) / h) ** 2;
    return lerp(side, ridge, Math.exp(-((x / 0.2) ** 2)));
  };
  const NX = 44, NY = 40, round = 0.12;
  const P = (u: number, v: number): V3 => {
    const y = lerp(bot, top, v), e = Math.min(1, (Math.min(v, 1 - v) * (top - bot)) / round);
    const h = half(y) - round * (1 - Math.sqrt(Math.max(0, 1 - (1 - e) ** 2))), x = lerp(-h, h, u);
    return [x, y, z(x, y, h)];
  };
  if (part === 'front') return grid(NX, NY, P, [0, 0.6, 9]);
  const rim: V3[] = [];
  for (let i = 0; i < NX; i++) rim.push(P(i / NX, 0));
  for (let j = 0; j < NY; j++) rim.push(P(1, j / NY));
  for (let i = NX; i > 0; i--) rim.push(P(i / NX, 1));
  for (let j = NY; j > 0; j--) rim.push(P(0, j / NY));
  const n = rim.length;
  return grid(n, 1, (u, v) => { const p = rim[Math.round(u * n) % n]; return [p[0], p[1], p[2] - 0.34 * v]; });
}

// ———————————————————————————— the model ————————————————————————————

const placed = new Map<string, M4>();
/** Scaled by k about p, then by k2 about p2 (one matrix per value: the pointer's tables are kept by it). */
function about(p: V3, k: number, p2: V3 = p, k2 = 1): M4 {
  const key = [...p, k, ...p2, k2].join();
  let m = placed.get(key);
  if (!m) {
    const s = k * k2, t = [0, 1, 2].map((i) => p2[i] + (p[i] - p2[i]) * k2 - s * p[i]);
    placed.set(key, (m = [s, 0, 0, 0, 0, s, 0, 0, 0, 0, s, 0, t[0], t[1], t[2], 1] as unknown as M4));
  }
  return m;
}
const onto = (m: M4, p: V3): V3 => [m[0] * p[0] + m[12], m[5] * p[1] + m[13], m[10] * p[2] + m[14]];

let warm = false;
/** The lobes and the tree are made once; in the page, made while it is idle, so no frame of the stage waits for them. */
function warmUp() {
  warm = true;
  const idle = (globalThis as { requestIdleCallback?: (f: () => void) => void }).requestIdleCallback;
  if (!idle) return;
  const jobs = [() => LOBE(), ...LOBES.map((_, i) => () => { lobeMesh(i, 'out'); lobeMesh(i, 'face'); }), () => treeOf()];
  const next = () => { jobs.shift()?.(); if (jobs.length) idle(next); };
  idle(next);
}
const lobeMesh = (i: number, part: 'out' | 'face') => {
  const L = LOBE()[i], key = `${L.def.side < 0 ? 'R' : 'L'}-${L.def.name}`;
  return cachedMesh(`tree-${part}-${key}`, [], () => lobeMeshes(L)[part]);
};

export function treeModel(pose: TreePose, _o: TreeOpts = {}) {
  void _o;
  if (!warm) warmUp();
  const s = Object.fromEntries(Object.entries(pose).map(([k, v]) => [k, q(v)])) as unknown as TreePose;
  const items: Item3[] = [];
  const pts: Record<string, V3> = {};
  const put = (key: string, id: string | undefined, mesh: Mesh, color: string, tissue: Item3['tissue'], extra: Partial<Item3> = {}) => {
    if (mesh.idx.length) items.push({ key: `tree-${key}`, id, mesh, color, deep: darker(color), tissue, ...extra });
  };
  // The tube is down before its end divides.
  const down = s.bud < 0.3 ? s.bud : Math.min(1, q(0.3 + (s.bud - 0.3) * 1.8)), two = q(ss(0.5, 1, s.primary));
  // Each generation of the tree after the one before: the segmental bronchi first, then the rest from their ends.
  const ter = q(s.tertiary / 0.4), more = q((s.more - 0.3) / 0.7);
  const tone = (k: number) => mixHex(LC.resp, '#ffffff', k);

  // ———— the body wall, widening as the lungs grow ————
  const w = q(ss(0, 0.8, s.lobes) * lerp(0.62, 1, s.size));
  put('wall', undefined, cachedMesh('tree-wall', [w], () => wallMesh(w, 'front')), TC.wall, 'mesenchyme', { ground: true, quiet: true, outline: false });
  put('wall-cut', undefined, cachedMesh('tree-wallcut', [w], () => wallMesh(w, 'cut')), TC.wallCut, 'mesenchyme', { ground: true, quiet: true, outline: false });

  // ———— the foregut, and the outpouching of its ventral wall ————
  put('gut', 'aurreko-hestea', cachedMesh('tree-gut', [down], () => gutMesh(down)), LC.gut, 'epithelium');
  pts['aurreko-hestea'] = [-0.12, 1.5, -0.36];
  const trId = s.secondary > 0.3 ? 'trakea' : 'arnas-hastapena';
  if (down > 0.005) {
    const r = lerp(lerp(0.09, 0.145, ss(0, 0.14, down)), TR, ss(0.2, 0.75, down)), g = lerp(0.1, 1, down);
    put('trachea', trId, cachedMesh('tree-trachea', [down], () => {
      const line = grow(TRACHEA, g, 34)!, L = line.reduce((a, p, i) => (i ? a + len(sub(p, line[i - 1])) : 0), 0);
      const prof: Profile = { r0: r, r1: lerp(r, TR * 0.96, down), flare: 0.18, flareLen: 0.12, bulb: 0.34 * ss(1, 0.75, down), bulbLen: 0.46 };
      return tube(line, { radius: (u) => radiusAt(prof, u * L, L), ref: [1, 0, 0], sides: 28, capEnd: true });
    }), LC.resp, 'epithelium', { groups: ['arnas-hastapena'] });
    pts['arnas-hastapena'] = add(at(TRACHEA, g * 0.82), [0, 0, r]);
    // On the embryo's right (the viewer's left), between two rings: the name then takes the left column, level
    // with the larynx, instead of the right one under the tools, whose leaders crossed the left lung.
    pts.trakea = add(at(TRACHEA, 0.511), [-TR * Math.sin(0.87), 0, TR * Math.cos(0.87)]);
  }

  // ———— the two lung buds → the main bronchi; the lungs grow as one from the carina ————
  const k1 = lerp(0.66, 1, s.size), grown = about(CARINA, k1), place = { matrix: grown };
  // (Young bronchi are stout for their length.)
  const fat = Math.round(lerp(1.42, 1, s.size) * 50) / 50;
  if (two > 0.01) {
    const mainId = s.secondary > 0.3 ? 'bronkio-nagusiak' : 'birika-hastapenak';
    put('main', mainId, cachedMesh('tree-main', [two, fat], () => merge(([-1, 1] as const).flatMap((e) => limb(thick(MAIN[e], fat), lerp(0.12, 1, two), 18, 24, 0.75) ?? []))), LC.resp, 'epithelium', { ...place, groups: ['birika-hastapenak', 'bronkio-zuhaitza'] });
    pts['birika-hastapenak'] = onto(grown, add(at(MAIN[1].line, 0.68 * lerp(0.2, 1, two)), [0, 0, 0.08]));
    // The main bronchi are named outside the lungs (the notes: "birika kanpokoak"), near the carina.
    pts['bronkio-nagusiak'] = s.secondary > 0.3 ? onto(grown, add(at(MAIN[1].line, 0.3), [0, 0, 0.08])) : pts['birika-hastapenak'];
  }

  // ———— the lobes, each round its own bronchus ————
  if (s.lobes > 0.02)
    LOBE().forEach((L, i) => {
      const key = `${L.def.side < 0 ? 'R' : 'L'}-${L.def.name}`, m = about(L.root, s.lobes, CARINA, k1);
      put(`lobe-${key}`, L.id, lobeMesh(i, 'out'), L.def.side < 0 ? LC.lobeR : LC.lobeL, 'epithelium', { matrix: m, groups: ['birikak'] });
      put(`cut-${key}`, L.id, lobeMesh(i, 'face'), L.def.side < 0 ? TC.cutR : TC.cutL, 'mesenchyme', { matrix: m, groups: ['birikak'] });
      const far = L.out.reduce((b, p) => (p[0] * L.def.side > b[0] * L.def.side ? p : b)), e: P2 = [lerp(L.c[0], far[0], 0.8), lerp(L.c[1], far[1], 0.8)];
      const o: P2 = [lerp(L.c[0], far[0], 0.62), L.c[1] + (L.def.name === 'goiko' ? -0.08 : 0)];
      pts[`lobulua-${key}`] = onto(m, [o[0], o[1], L.face(o[0], o[1])]);
      if (L.def.name === 'beheko') pts[L.id] = onto(m, [e[0], e[1], L.face(e[0], e[1])]);
    });

  // ———— secondary, tertiary and further bronchi ————
  if (s.secondary > 0.01) {
    put('lobar', 'bronkio-lobarrak', cachedMesh('tree-lobar', [s.secondary, fat], () => merge(LOBE().flatMap((L) => limb(thick(L.lobar, fat), lerp(0.1, 1, s.secondary), 16, 18, 0.6) ?? []))), tone(0.12), 'epithelium', { ...place, groups: ['bronkio-zuhaitza'] });
    pts['bronkio-lobarrak'] = onto(grown, add(at(LOBE()[1].lobar.line, 0.62 * s.secondary), [0, 0, 0.055]));
  }
  if (ter > 0.01) {
    put('seg', 'bronkio-segmentarioak', cachedMesh('tree-seg', [ter], () => merge(treeOf()[0].flatMap((b) => limb(b, ter, 10, 12) ?? []))), tone(0.3), 'epithelium', { ...place, groups: ['bronkio-zuhaitza'] });
    const b = treeOf()[0].filter((x) => x.line[0][0] > 0).reduce((a, x) => (x.line[11][1] > a.line[11][1] ? x : a));
    pts['bronkio-segmentarioak'] = onto(grown, add(at(b.line, 0.6 * ter), [0, 0, 0.034]));
    // A low one too (the last step names it there, below the main bronchi, so the right column keeps their order).
    const lo = treeOf()[0].filter((x) => x.line[0][0] > 0).reduce((a, x) => (x.line[11][1] < a.line[11][1] ? x : a));
    pts['segmentarioa-behean'] = onto(grown, add(at(lo.line, 0.6 * ter), [0, 0, 0.034]));
  }
  if (more > 0.01)
    for (let g = 1; g < GENS; g++) {
      const k = q(more * (GENS - 1) - (g - 1));
      if (k < 0.02) break;
      put(`g${g}`, 'bronkio-zuhaitza', cachedMesh(`tree-g${g}`, [k], () => merge(treeOf()[g].flatMap((b) => limb(b, k, g > 2 ? 4 : 6, [0, 9, 7, 6, 5][g], 0.4, g < 3) ?? []))), tone(0.3 + 0.07 * g), 'epithelium', { ...place, outline: g < 3 });
      const b = treeOf()[g].filter((x) => x.line[0][0] < 0).reduce((a, x) => (x.line[4][1] < a.line[4][1] ? x : a));
      pts['bronkio-zuhaitza'] = onto(grown, add(at(b.line, 0.6 * k), [0, 0, R_GEN[g]]));
    }

  // ———— the larynx and the cartilages ————
  if (s.cartilage > 0.01) {
    const lar = q(ss(0, 0.4, s.cartilage)), cs = q(ss(0.2, 0.75, s.cartilage)), pl = q(ss(0.6, 1, s.cartilage));
    if (lar > 0.03) put('larynx', 'laringea', cachedMesh('tree-larynx', [lar], () => larynxMesh(lar)), mixHex(LC.cartilage, LC.resp, 0.22), 'cartilage');
    pts.laringea = [-0.1, 2.03, 0.22];
    if (cs > 0.04) {
      const out1 = s.ring > 0.01;
      put('rings', 'kartilago-eraztunak', cachedMesh('tree-rings', [cs, out1 ? 1 : 0], () => merge(RINGS.flatMap((u, k) => {
        const g = ss(k * 0.05, k * 0.05 + 0.5, cs);
        return g < 0.05 || (k === SHOWN && out1) ? [] : [cRing(at(TRACHEA, u), TR + 0.008, g)];
      }))), LC.cartilage, 'cartilage');
      pts['kartilago-eraztunak'] = add(at(TRACHEA, RINGS[4]), [0.04, 0, TR + 0.02]);
      if (out1) {
        // Out to the front, then to the side while it turns until its opening shows.
        const c = at(TRACHEA, RINGS[SHOWN]), out = ss(0, 0.45, s.ring), side = ss(0.25, 1, s.ring), tip = side * 1.5, roll = side * 0.5 * Math.PI, big = lerp(1, 1.5, side);
        const to: V3 = [c[0] + 0.62 * side, c[1] + 0.02 * side, c[2] + 0.34 * out];
        put('ring', 'kartilago-eraztunak', cachedMesh('tree-ring', [s.ring], () => {
          const m = cRing([0, 0, 0], TR + 0.008, 1);
          const move = (a: Float32Array, k: number, o: V3) => {
            for (let i = 0; i < a.length; i += 3) {
              const x = a[i], y = a[i + 1] * Math.cos(tip) - a[i + 2] * Math.sin(tip), z = a[i + 1] * Math.sin(tip) + a[i + 2] * Math.cos(tip);
              a[i] = (x * Math.cos(roll) + y * Math.sin(roll)) * k + o[0];
              a[i + 1] = (y * Math.cos(roll) - x * Math.sin(roll)) * k + o[1];
              a[i + 2] = z * k + o[2];
            }
          };
          move(m.pos, big, to);
          move(m.nrm, 1, [0, 0, 0]);
          return m;
        }), LC.cartilage, 'cartilage');
        if (side > 0.6) pts['kartilago-eraztunak'] = [to[0], to[1] + (TR + 0.008) * big, to[2] + 0.02];
      }
    }
    if (pl > 0.03) put('plates', 'kartilago-eraztunak', cachedMesh('tree-plates', [pl], () => bronchialPlates(pl)), LC.cartilage, 'cartilage', place);
  }
  return { items, pts };
}
