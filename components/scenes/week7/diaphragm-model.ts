import { mixHex } from '@/components/scenes/week10/model3d';
import type { Pt } from '@/components/kit';
import type { V3 } from '@/lib/three-d/math';
import { blob, curve3, merge, tube, type Mesh } from '@/lib/three-d/mesh';
import { cachedMesh } from '@/lib/three-d/mesh-cache';
import type { Item3 } from '@/lib/three-d/scene';
import { P, spline } from './common';
import { mirror, thoraxAt } from './thorax-shape';
import { ANG, CORE, MID, TC, TR0, WALL2, X, Z, cl, column, edgeZ, half, lerp, q3, ray, ss, steps, to, towards, trunkModel, type TrunkOpts, type TrunkPose } from './trunk-model';
import { Builder7 as B, ccw, pipe, plate, ring2, solid, type P2 } from './trunk-solids';

/**
 * The diaphragm, on topic 7's own trunk (notes 3, 3.1). The floor between the two rooms is made of its four components,
 * each a sheet with its own outline: the septum transversum in front, the pleuroperitoneal membranes growing in from the
 * posterolateral wall over the open canals, the mesenchyme round the oesophagus in the middle behind, and the body
 * wall's muscle all round. Every sheet is laid on one height field, so they rise into the dome together and stay
 * joined; the same sheets then become the adult parts (tendon, lumbar part with its crura, sternal and costal parts),
 * with the ribs, sternum and vertebrae they are attached to.
 *
 * Frame: the trunk's (x = left, y = cranial, z = ventral; the septum at y = 0). T12 lies at y = −0.3, a vertebra every 0.2.
 */
export interface DiaPose extends TrunkPose {
  /** 0..1: the pleuroperitoneal membranes grown in from the wall until they close the canals. */
  mem: number;
  /** 0..1: the mesenchyme's column above the floor cut down to the floor, and the vena cava shown. */
  low: number;
  /** 0..1: myocytes leave the septum for the membranes, the body wall adds its rim, the floor rises into a dome. */
  asm: number;
  /** 0..1: the tendon, the crura and the ligament are there. */
  adult: number;
  /** 0..1: the muscle has reached the tendon all round, in the adult's own colours. */
  nat: number;
  /** 1 = the trunk's wall and gut; 0 = taken away. */
  wall: number;
  /** 0..1: sternum, ribs and vertebrae; the ribs alone; and those of the left side. */
  bones: number;
  ribs: number;
  left: number;
  /** The diaphragm is cut away on the left of this x (1 = whole, 0 = cut along the midline). */
  xcut: number;
  /** 0..1: the cavities above and below, as solid moulds. */
  cav: number;
}
export const DI0: DiaPose = { ...TR0, heart: 0, mem: 0, low: 0, asm: 0, adult: 0, nat: 0, wall: 1, bones: 0, ribs: 1, left: 1, xcut: 1, cav: 0 };

export const DC = { mem: P.poMem, rim: P.bodyMuscle, tendon: '#fbe6c6', pearl: '#f1ead8', muscle: '#d0606a', lumbar: '#b9505f', bone: '#e9e0c9', cartilage: '#bcd3dc', myo: '#ff5f7c' } as const;

// ———————————————————————————— outlines ————————————————————————————

/** Central tendon (three leaflets): right half from the front tip to the notch behind, mirrored. */
const TENDON_R: Pt[] = [[500, 470], [566, 460], [616, 420], [676, 378], [700, 318], [672, 268], [624, 264], [576, 298], [539, 320], [500, 318]];
const TENDON = spline([...TENDON_R, ...[...TENDON_R].reverse().slice(1, -1).map((q) => mirror(q))], 8, true).map(to);
/** The adult lumbar part: from the tendon's notch, widening to the back wall. */
const LUMBAR = spline([[500, 338], [474, 318], [440, 276], [396, 236], [420, 214], [460, 208], [500, 212], [540, 208], [580, 214], [604, 236], [560, 276], [526, 318]], 6, true).map(to);
const LC: P2 = [0, Z(276)];
const RING = ANG.length * 2;
const RA = Array.from({ length: RING }, (_, i) => Math.PI / 2 + (i / RING) * 2 * Math.PI);
const WALL_R = RA.map((a) => ray(WALL2, a));
const TEND_R = RA.map((a) => ray(TENDON, a));
const WR = WALL_R.map((q) => Math.hypot(q[0] - MID[0], q[1] - MID[1]));
const turn = (a: number) => ((((a - Math.PI / 2) / (2 * Math.PI)) % 1) + 1) % 1;

/** Height of the adult's attachment round the wall, from the back (0°) to the front (180°): much higher in front. */
const EDGE_Y: [number, number][] = [[0, -0.3], [30, -0.36], [60, -0.38], [90, -0.3], [120, -0.17], [150, -0.02], [180, 0.06]];
function edgeY(deg: number) {
  let i = 0;
  while (i < EDGE_Y.length - 2 && EDGE_Y[i + 1][0] < deg) i++;
  const [a, ya] = EDGE_Y[i], [b, yb] = EDGE_Y[i + 1];
  return lerp(ya, yb, 0.5 * ss(0, 1, (deg - a) / (b - a)) + 0.5 * cl((deg - a) / (b - a)));
}
/**
 * The dome over the flat floor: two cupolas (the right one higher), falling to its attachment at the wall. `k` = 0 in the
 * embryo (lower, its edge still level with the septum) to 1 in the adult.
 */
export function domeAt(x: number, z: number, k = 1) {
  const dx = x - MID[0], dz = z - MID[1], w = turn(Math.atan2(dz, dx));
  const u = w * RING, i = Math.floor(u) % RING;
  const R = lerp(WR[i], WR[(i + 1) % RING], u - Math.floor(u));
  const rho = Math.min(1, Math.hypot(dx, dz) / R);
  // 0 at the front, 180 at the back, the same on both sides; counted from the back.
  const deg = 180 - Math.min(w, 1 - w) * 360;
  const peak = 0.4 - 0.045 * Math.tanh(4 * x) - 0.07 * Math.exp(-(x * x) / 0.035);
  return lerp(peak * lerp(0.62, 1, k), edgeY(deg) * k, rho ** 2.7);
}

/** n + 1 points evenly along an open line. */
function along(l: readonly P2[], n: number): P2[] {
  const d = [0];
  for (let i = 1; i < l.length; i++) d.push(d[i - 1] + Math.hypot(l[i][0] - l[i - 1][0], l[i][1] - l[i - 1][1]));
  const out: P2[] = [];
  let j = 1;
  for (let i = 0; i <= n; i++) {
    const t = (d[d.length - 1] * i) / n;
    while (j < l.length - 1 && d[j] < t) j++;
    const k = cl((t - d[j - 1]) / (d[j] - d[j - 1] || 1));
    out.push([lerp(l[j - 1][0], l[j][0], k), lerp(l[j - 1][1], l[j][1], k)]);
  }
  return out;
}
/** The membrane's two sides, from the septum's corner round to the mesenchyme: the wall, and the line it fuses with. */
function memSides(e: 1 | -1): [P2[], P2[]] {
  const n = 36;
  const wall = WALL2.filter((q) => q[0] * e > 0.12 && q[1] < edgeZ(q[0], 1) + 0.02).sort((a, b) => Math.atan2(b[1] - 0.1, b[0] * e) - Math.atan2(a[1] - 0.1, a[0] * e));
  const corner = wall[0], end = wall[wall.length - 1];
  const free: P2[] = [];
  for (let i = 0; i <= 20; i++) {
    const x = lerp(corner[0], e * 0.13, i / 20);
    free.push([x, edgeZ(x, 1) + 0.012]);
  }
  for (const y of [318, 300, 280, 260, 240]) free.push([e * 0.15, Z(y)]);
  free.push([e * 0.14, end[1]]);
  return [along(wall, n), along(free, n)];
}
const MEM = { l: memSides(1), r: memSides(-1) };
/** The septum's two sides, from the embryo's right to its left: its free edge behind, and the wall in front. */
const SEPT = (() => {
  const w = WALL2.filter((q) => q[1] > edgeZ(q[0], 1)).sort((a, b) => Math.atan2(b[1] - 0.1, b[0]) - Math.atan2(a[1] - 0.1, a[0]));
  const R = w[0], L = w[w.length - 1], n = 64;
  return [Array.from({ length: n + 1 }, (_, i) => { const x = lerp(R[0], L[0], i / n); return [x, edgeZ(x, 1)] as P2; }), along(w, n)] as const;
})();

// ———————————————————————————— sheets ————————————————————————————

interface SheetOpts {
  rows: number;
  closed?: boolean;
  y: (x: number, z: number) => number;
  /** Half its thickness, and how much of it is left at its edges. */
  h: number;
  edge?: number;
  /** Added to the thickness at point i, v across: the fibres. */
  ripple?: (i: number, v: number) => number;
  /** What lies beyond this x is folded onto the plane x = cut, so the sheet's edge becomes the cut face. */
  cut?: number;
}
/** A sheet between two lines of points, laid on a height field: upper and lower faces and its edges. */
function sheet(A: readonly P2[], D: readonly P2[], o: SheetOpts): Mesh {
  const b = new B(), n = A.length, N = o.closed ? n : n - 1, cut = o.cut ?? 9, uv: number[] = [];
  const at = (i: number, j: number): P2 => {
    const v = j / o.rows;
    return [Math.min(cut, lerp(A[i][0], D[i][0], v)), lerp(A[i][1], D[i][1], v)];
  };
  // Which way round the two lines run (over the whole sheet: one end may be a single point).
  let turned = 0;
  for (let i = 0; i < N; i++) {
    const k = (i + 1) % n, a = A[i], f = A[k], c = D[i], d = D[k];
    turned += (f[0] - a[0]) * (c[1] - a[1]) - (f[1] - a[1]) * (c[0] - a[0]) + (d[0] - c[0]) * (c[1] - a[1]) - (d[1] - c[1]) * (c[0] - a[0]);
  }
  const up = turned < 0;
  const put = (i: number, j: number, s: 1 | -1, k: number) => {
    const [x, z] = at(i, j), v = j / o.rows;
    uv.push(v, i / n);
    return b.v(x, o.y(x, z) + s * (o.h * k + (o.ripple ? o.ripple(i, v) : 0)), z);
  };
  const e = o.edge ?? 1;
  const face = (s: 1 | -1) => A.map((_, i) => Array.from({ length: o.rows + 1 }, (_, j) => put(i, j, s, j === 0 || j === o.rows ? e : 1)));
  const T = face(1), U = face(-1);
  for (let i = 0; i < N; i++) {
    const k = (i + 1) % n;
    for (let j = 0; j < o.rows; j++) {
      b.quad(T[i][j], T[k][j], T[i][j + 1], T[k][j + 1], up);
      b.quad(U[i][j], U[k][j], U[i][j + 1], U[k][j + 1], !up);
    }
  }
  for (const [j, f] of [[o.rows, !up], [0, up]] as const) {
    const t = A.map((_, i) => put(i, j, 1, e)), u = A.map((_, i) => put(i, j, -1, e));
    for (let i = 0; i < N; i++) b.quad(u[i], u[(i + 1) % n], t[i], t[(i + 1) % n], f);
  }
  const m = b.mesh();
  // A sheet that starts from one point: that point's faces share one normal, or it shows as a dark star.
  if (A[0][0] === A[1][0] && A[0][1] === A[1][1])
    for (const F of [T, U]) {
      const s = [0, 1, 2].map((k) => F.reduce((a, r) => a + m.nrm[r[1] * 3 + k], 0)), l = Math.hypot(s[0], s[1], s[2]) || 1;
      for (const r of F) for (let k = 0; k < 3; k++) m.nrm[r[0] * 3 + k] = s[k] / l;
    }
  return { ...m, uv: new Float32Array(uv) };
}

// ———————————————————————————— the skeleton ————————————————————————————

/** Ribs 7–12: where each starts at the spine, its lowest point and where its cartilage ends (angle from the back, height). */
const RIBS: { back: number; low: [number, number]; tip?: [number, number] }[] = [
  { back: 0.7, low: [122, 0.12], tip: [176, 0.16] },
  { back: 0.5, low: [116, -0.02], tip: [160, 0.125] },
  { back: 0.3, low: [110, -0.16], tip: [148, 0.05] },
  { back: 0.1, low: [102, -0.31], tip: [135, -0.05] },
  { back: -0.1, low: [92, -0.42] },
  { back: -0.3, low: [60, -0.5] },
];
/** A point just outside the cavity's wall at an angle from the back, on a side. */
function onWall(deg: number, y: number, e: 1 | -1, out = 0.05): V3 {
  const a = -Math.PI / 2 + (deg * Math.PI) / 180, w = towards(ray(WALL2, e > 0 ? a : Math.PI - a), -out);
  return [w[0], y, w[1]];
}
const flat = (a: number) => 1 - 0.45 * Math.cos(a) ** 2;
/** A rib, grown from the spine as far as `g` (0..1); the last part is its cartilage. */
function rib(k: number, e: 1 | -1, g: number): { bone: Mesh; tip: Mesh | null } {
  const r = RIBS[k], [dl, yl] = r.low;
  const path: V3[] = [[e * 0.12, r.back, Z(168)], [e * 0.27, r.back - 0.015, Z(172)]];
  for (let d = 42; d < dl - 6; d += 16) path.push(onWall(d, lerp(r.back, yl, ss(8, dl + 14, d) / ss(8, dl + 14, dl)), e));
  const end = onWall(dl, yl, e);
  path.push(end);
  const grown = (l: V3[], u: number) => l.slice(0, Math.max(3, Math.round(l.length * cl(u))));
  const bone = tube(grown(curve3(path, 34), g / 0.75), { radius: () => 0.04, around: flat, ref: [0, 0, 1], sides: 12, capStart: true, capEnd: true });
  if (!r.tip || g <= 0.76) return { bone, tip: null };
  const t: V3[] = [end];
  for (let i = 1; i <= 6; i++) t.push(onWall(lerp(dl, r.tip[0], i / 6), lerp(yl, r.tip[1], (i / 6) ** 1.25), e));
  return { bone, tip: tube(grown(curve3(t, 18), (g - 0.75) / 0.25), { radius: () => 0.036, around: flat, ref: [0, 0, 1], sides: 12, capEnd: true }) };
}
const vertebra = (c: number, g: number): Mesh => {
  const ring = (w: number): P2[] => Array.from({ length: 28 }, (_, j) => [g * w * 0.142 * Math.cos((j / 28) * 2 * Math.PI), Z(160) + g * w * 0.086 * Math.sin((j / 28) * 2 * Math.PI)]);
  const b = new B(), L = ([[-0.078, 0.96], [-0.066, 1.04], [0, 0.93], [0.066, 1.04], [0.078, 0.96]] as const).map(([dy, w]) => ring(w).map((q) => b.v(q[0], c + dy, q[1])));
  for (let j = 0; j < 4; j++) for (let k = 0; k < 28; k++) b.quad(L[j][k], L[j][(k + 1) % 28], L[j + 1][k], L[j + 1][(k + 1) % 28], false);
  plate(b, [ccw(ring(0.96))], c + 0.078);
  plate(b, [ccw(ring(0.96))], c - 0.078, false);
  return merge([b.mesh(), ...[1, -1].map((e) => tube([[e * 0.1, c, Z(150)], [e * lerp(0.11, 0.19, g), c, Z(146)], [e * lerp(0.12, 0.26, g), c + 0.005, Z(140)]], { radius: (u) => 0.03 - 0.008 * u, ref: [0, 1, 0], sides: 10, capEnd: true }))]);
};

// ———————————————————————————— the cavities' moulds ————————————————————————————

/** From the mesenchyme's green to muscle by way of a light tone: mixed straight, the two meet in a dead grey. */
const lumbarTone = (k: number) => (k < 0.5 ? mixHex(TC.mes, '#f0c9a6', k * 2) : mixHex('#f0c9a6', DC.lumbar, k * 2 - 1));

/** A mesh drawn in towards a height: what is left of it at `k`. */
const lift = (m: Mesh, y: number, k: number): Mesh => (k >= 1 ? m : { ...m, pos: m.pos.map((v, i) => (i % 3 === 1 ? y + (v - y) * k : v)) });

/** An outline raised from a floor to a roof, each a height of its own at every point; `rows` = how far up, how wide. */
function mould(o: P2[], rows: [number, number][], y0: (q: P2) => number, y1: (q: P2) => number, cap: boolean): Mesh {
  const c = o.reduce((a, q) => [a[0] + q[0] / o.length, a[1] + q[1] / o.length] as P2, [0, 0] as P2), l = ccw(o), n = l.length;
  const sized = (k: number) => l.map((q) => [c[0] + (q[0] - c[0]) * k, c[1] + (q[1] - c[1]) * k] as P2);
  const b = new B(), R = rows.map(([v, k]) => sized(k).map((w) => b.v(w[0], lerp(y0(w), y1(w), v), w[1])));
  for (let j = 0; j < R.length - 1; j++) for (let i = 0; i < n; i++) b.quad(R[j][i], R[j][(i + 1) % n], R[j + 1][i], R[j + 1][(i + 1) % n], false);
  if (cap) plate(b, [sized(rows[0][1])], y0(c), false);
  return b.mesh();
}
const TIP: [number, number][] = [[0, 1], [0.2, 1], ...steps(0, 1, 12).map((u): [number, number] => [0.35 + 0.65 * Math.sin((u * Math.PI) / 2) ** 0.84, Math.max(0.004, Math.cos((u * Math.PI) / 2) ** 0.84)])];

const SKIP = new Set(['tr-septum', 'tr-mes', 'tr-foregut', 'tr-foregut-in']);
const WALLS = /^tr-(wall|rim|lin|neural|mesentery|midgut)/;

export function diaphragmModel(pose: DiaPose, opts: TrunkOpts = {}) {
  const s = Object.fromEntries(Object.entries(pose).map(([k, v]) => [k, q3(v)])) as unknown as DiaPose;
  // From the embryo's floor to the adult's, one thing after the other: the wall is taken away, the floor takes its adult
  // form, the bones come in (easier to follow, and no frame has everything to rebuild).
  s.wall = q3(1 - cl((1 - s.wall) / 0.42));
  s.nat = q3(cl((s.nat - 0.36) / 0.36));
  s.bones = q3(cl((s.bones - 0.66) / 0.34));
  const T = trunkModel(pose, opts);
  const items: Item3[] = [];
  const pts: Record<string, V3> = { ...T.pts };
  const add = (key: string, id: string | undefined, mesh: Mesh, color: string, tissue: Item3['tissue'], x: Partial<Item3> = {}) =>
    items.push({ key: `di-${key}`, id, mesh, color, deep: mixHex(color, '#2a0a1c', 0.55), tissue, ...x });
  // The trunk's wall is taken away by drawing its cut edges together at the floor (solid all the way: no grey glass).
  const w = (v: number, end: number) => lerp(end, v, s.wall);
  const body = s.wall >= 1 ? T.items : s.wall > 0.03 ? trunkModel({ ...pose, tb: w(s.tb, 0.02), tf: w(s.tf, 0.02), bb: w(s.bb, -0.02), bf: w(s.bf, -0.02) }, opts).items : [];
  for (const it of [...body.filter((i) => WALLS.test(i.key)), ...T.items.filter((i) => !WALLS.test(i.key))]) {
    if (SKIP.has(it.key)) continue;
    // The canals' passages go as soon as the membranes start to close them.
    if (it.key === 'tr-canal') {
      const k = ss(0.16, 0, s.mem);
      if (k >= 1) items.push(it);
      else if (k > 0.04) items.push({ ...it, calm: true, matrix: new Float32Array([1, 0, 0, 0, 0, k, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]) });
    } else if (it.key === 'tr-lin-low' && s.mem > 0.45) items.push({ ...it, id: undefined }); // Closed off: from above it is no longer seen.
    else if (it.key === 'tr-aorta-in' && s.nat > 0.5) items.push({ ...it, id: undefined });
    else items.push(it);
  }

  // ———— the height field ————
  const dome = ss(0.6, 1, s.asm), band = ss(0.28, 0.58, s.asm), walk = ss(0, 0.5, s.asm);
  const y = (x: number, z: number) => (dome ? dome * domeAt(x, z, s.nat) : 0);
  const K = [dome, s.nat, s.xcut], cut = s.xcut >= 1 ? 9 : s.xcut * 0.95;
  const up = (x: number, z: number, h = 0.05): V3 => [x, y(x, z) + h, z];
  const nat = s.nat;

  // ———— the four components ————
  const roomY = Math.min(0.62, s.tb - 0.18);
  for (const id of ['hasierako-perikardio-barrunbea', 'enbrioi-barruko-zeloma']) pts[id] = [pts[id][0], roomY, pts[id][2]];
  pts['pleura-barrunbea'] = pts['hasierako-perikardio-barrunbea'];
  const young = { show: nat > 0.98 ? 0 : 1 };
  add('septum', 'septum-transversum', cachedMesh('di-sept', K, () => sheet(SEPT[0], SEPT[1], { rows: 14, y, h: lerp(0.06, 0.04, dome), cut, edge: 0.8 })), mixHex(TC.septum, DC.muscle, nat), 'mesenchyme', young);
  if (s.mem > 0.01)
    // A crescent from the wall: its free edge comes in until it meets the mesenchyme and the septum's back edge.
    for (const [name, sides] of [['memR', MEM.r], ['memL', MEM.l]] as const) {
      const k = 0.06 + 0.94 * s.mem;
      const i = Math.floor(sides[0].length / 2);
      const w = sides[0][i], target = sides[1][i];
      pts[name + '-wall'] = up(...w);
      pts[name + '-tip'] = up(lerp(w[0], target[0], k), lerp(w[1], target[1], k));
      add(name, 'mintz-pleuroperitonealak', cachedMesh(`di-${name}`, [...K, s.mem], () => {
        const free = sides[0].map((w, i) => [lerp(w[0], sides[1][i][0], k), lerp(w[1], sides[1][i][1], k)] as P2);
        return sheet(sides[0], free, { rows: 10, y, h: lerp(0.046, 0.034, dome), cut: cut + 0.001, edge: 0.6 });
      }), mixHex(DC.mem, DC.muscle, nat), 'membrane', { ...young, groups: ['erreten-perikardioperitonealak'] });
    }
  if (band > 0.005) {
    const inner = WALL_R.map((q, i) => {
      const w = towards(q, 0.012 + 0.135 * band), t = TEND_R[i];
      return [lerp(w[0], t[0], nat), lerp(w[1], t[1], nat)] as P2;
    });
    const outer = WALL_R.map((q) => towards(q, -0.012));
    const fibre = (i: number, v: number) => 0.0045 * band * Math.sin(i * 1.9) * ss(0, 0.12, v) * ss(1, 0.9, v);
    // In front the sternal part, round the sides the costal part: one ring, each lit on its own.
    const front = Math.round(RING * (11 / 360));
    const pick = (l: P2[], a: number, z: number) => Array.from({ length: z - a + 1 }, (_, i) => l[(a + i + RING) % RING]);
    const adult = nat > 0.5;
    const part = (name: string, id: string, a: number, z: number, light: number) =>
      add(name, adult ? id : 'gorputz-paretako-mesodermoa', cachedMesh(`di-${name}`, [...K, band], () => sheet(pick(inner, a, z), pick(outer, a, z), { rows: 8, y, h: lerp(0.066, 0.046, dome), ripple: fibre, cut: cut + 0.002, edge: 0.75 })), mixHex(mixHex(DC.rim, DC.muscle, nat), '#ffd9d2', light * nat), 'muscle', { groups: ['gorputz-paretako-mesodermoa', 'diafragmaren-alde-periferikoa', 'diafragma'] });
    part('rim-f', 'bularrezur-atala', -front, front, 0.22);
    part('rim-s', 'saihets-hezur-atala', front, RING - front, 0);
  }
  // The mesenchyme: a tall column at first, then the floor's own middle part behind, and the adult's lumbar part.
  const hM = lerp(lerp(0.07, 0.054, dome), 0.068, nat), top = q3(lerp(s.tb, hM, ss(0, 0.3, s.asm)));
  if (s.asm < 0.3)
    add('column', 'hestegorri-inguruko-mesenkima', cachedMesh('di-col', [top], () => solid(steps(-0.1, top + 0.004, 8).map((v) => ({ y: v, pts: column(v) })), { holes: [ring2([0, Z(272)], 0.05)] })), TC.mes, 'mesenchyme', { groups: ['gerriko-atala'] });
  else
    add('mes', nat > 0.5 ? 'gerriko-atala' : 'hestegorri-inguruko-mesenkima', cachedMesh('di-mes', K, () => {
      const o = Array.from({ length: 72 }, (_, i) => {
        const a = (i / 72) * 2 * Math.PI, p = ray(CORE, a, LC), q = ray(LUMBAR, a, LC);
        return [lerp(p[0], q[0], nat), lerp(p[1], q[1], nat)] as P2;
      });
      return sheet(o.map(() => LC), o, { rows: 8, closed: true, y, h: hM, ripple: (i, v) => 0.004 * nat * Math.sin(i * 2.1) * ss(0.2, 0.5, v), cut: cut + 0.003, edge: 0.8 });
    }), lumbarTone(nat), 'muscle', { groups: ['gerriko-atala', 'hestegorri-inguruko-mesenkima', 'diafragma'] });

  // ———— the adult's tendon, crura and ligament ————
  if (s.adult > 0.01) {
    const r = 0.35 + 0.65 * ss(0, 0.7, s.adult);
    add('tendon', 'zentro-tendinosoa', cachedMesh('di-tend', [...K, r], () => {
      const o = TEND_R.filter((_, i) => i % 2 === 0).map((q) => [MID[0] + (q[0] - MID[0]) * r, MID[1] + (q[1] - MID[1]) * r] as P2);
      return sheet(o.map(() => MID), o, { rows: 12, closed: true, y, h: lerp(0.06, 0.04, dome) + 0.009, cut: cut + 0.004, edge: 0.85 });
    }), mixHex(DC.tendon, DC.pearl, nat), 'membrane', { show: ss(0, 0.25, s.adult), groups: ['septum-transversum', 'diafragma'] });
    const c = ss(0.25, 1, s.adult);
    if (c > 0.02) {
      add('crura', 'diafragmaren-zutabeak', cachedMesh('di-crura', [dome, nat, c], () => merge(([-1, 1] as const).map((e) => {
        // The right crus is the longer one: L1–L3; the left, L1–L2.
        const tip = e < 0 ? -0.98 : -0.76;
        const full: V3[] = [up(e * 0.12, Z(256), -0.03), up(e * 0.12, Z(234), -0.05), [e * 0.115, -0.4, -0.315], [e * 0.112, -0.5, -0.375], [e * 0.1, lerp(-0.5, tip, 0.5), -0.425], [e * 0.09, tip, -0.45]];
        return tube(curve3(full, 40).slice(0, Math.max(4, Math.round(40 * c))), { radius: (u) => lerp(0.07, 0.034, u) * lerp(0.45, 1, ss(0, 0.24, u)), around: (w) => (1 - 0.35 * Math.cos(w) ** 2) * (1 + 0.035 * Math.cos(9 * w)), ref: [0, 0, 1], sides: 36, capStart: true, capEnd: true });
      }))), lumbarTone(nat), 'muscle', { groups: ['gerriko-atala', 'hestegorri-inguruko-mesenkima', 'diafragma'] });
      add('lig', 'erdiko-lotailu-arkutua', cachedMesh('di-lig', [], () => tube(curve3([[-0.088, -0.55, -0.335], [-0.07, -0.43, -0.3], [0, -0.375, -0.29], [0.07, -0.43, -0.3], [0.088, -0.55, -0.335]], 24), { radius: (u) => 0.012 + 0.01 * Math.sin(Math.PI * u), ref: [0, 0, 1], sides: 12, capStart: true, capEnd: true })), '#fdf6e0', 'membrane', { show: ss(0.5, 0.9, c), groups: ['aortaren-hiatoa', 'gerriko-atala'] });
      pts['diafragmaren-zutabeak'] = [-0.105, lerp(-0.4, -0.72, c), -0.36];
      pts['zutabe-esk'] = [-0.05, -0.82, -0.42];
      pts['zutabe-ezk'] = [0.11, -0.58, -0.345];
      pts['erdiko-lotailu-arkutua'] = [0.03, -0.382, -0.27];
      pts['aortaren-hiatoa'] = [-0.03, -0.382, -0.27];
    }
  }

  // ———— what passes through ————
  const keep = (name: string, dep: number[], make: () => { wall: Mesh; hole: Mesh }) => {
    let made: { wall: Mesh; hole: Mesh } | null = null;
    const get = () => (made ??= make());
    return { wall: cachedMesh(`di-${name}`, dep, () => get().wall), hole: cachedMesh(`di-${name}-in`, dep, () => get().hole) };
  };
  const ex = q3(0.055 * s.adult), ez = Z(272);
  const ePath = (v: number): P2 => [ex * ss(0.75, 0.05, v), ez + 0.02 * s.adult * ss(0.6, 0, v)];
  const yE = q3(lerp(-0.08, y(ex, ez) - 0.2, ss(0, 1, s.adult)));
  const e1 = q3(lerp(s.tb, Math.min(s.tb, 0.55), s.low)) + 0.03;
  const E = keep('eso', [ex, yE, e1, s.adult], () => pipe(ePath, 0.052, 0.026, yE, e1));
  const gutId = s.low > 0.3 ? 'hestegorria' : 'aurreko-hestea';
  add('eso', gutId, E.wall, TC.gut, 'epithelium', { groups: ['hestegorriaren-hiatoa', 'hestegorria'] });
  add('eso-in', nat > 0.5 ? undefined : gutId, E.hole, '#5a3c10', 'epithelium', { outline: false });
  const ce = ePath(e1);
  pts.hestegorria = pts['aurreko-hestea'] = [ce[0] + 0.03, e1 + 0.001, ce[1] + 0.024];
  if (s.low > 0.02) {
    const iv: P2 = [X(440), Z(372)], yi = q3(y(iv[0], iv[1]));
    const V = keep('ivc', [yi], () => pipe(() => iv, 0.056, 0.036, yi - 0.24, yi + 0.26));
    add('ivc', 'beheko-kaba-zaina', V.wall, P.ivc, 'vessel', { show: ss(0, 0.2, s.low), groups: ['beheko-kabaren-zuloa'] });
    add('ivc-in', nat > 0.5 ? undefined : 'beheko-kaba-zaina', V.hole, '#12275c', 'vessel', { show: ss(0, 0.2, s.low), outline: false });
    pts['beheko-kaba-zaina'] = [iv[0] - 0.02, yi + 0.261, iv[1] + 0.04];
    pts['kaba-behean'] = [iv[0], yi - 0.19, iv[1] + 0.056];
    // The rims of the two openings, on both faces.
    const opening = (name: string, id: string, c: P2, rx: number, rz: number, h: number, color: string) => {
      if (s.adult > 0.01) add(name, id, cachedMesh(`di-${name}`, [dome, nat, c[0], c[1]], () => merge([h, -h].map((d) => tube(Array.from({ length: 29 }, (_, i) => up(c[0] + rx * Math.cos((i / 28) * 2 * Math.PI), c[1] + rz * Math.sin((i / 28) * 2 * Math.PI), d)), { radius: () => 0.013, ref: [0, 1, 0], sides: 8 })))), color, 'membrane', { show: s.adult * ss(0.9, 1, s.xcut), outline: false });
    };
    opening('hole-v', 'beheko-kabaren-zuloa', iv, 0.07, 0.07, 0.05, '#ffffff');
    const el = ePath(y(ex, ez));
    opening('hole-e', 'hestegorriaren-hiatoa', el, 0.07, 0.078, 0.058, '#ffc9bd');
    pts['beheko-kabaren-zuloa'] = up(iv[0] - 0.07, iv[1], -0.062);
    pts['hestegorriaren-hiatoa'] = up(el[0] + 0.07, el[1], -0.07);
    pts['hestegorria-behean'] = [el[0] + 0.012, yE + 0.06, el[1] + 0.05];
  }
  // In the adult they are looked at from below.
  if (nat > 0.5) {
    pts.aorta = [0, -0.68, pts.aorta[2] + 0.046];
    pts.hestegorria = pts['hestegorria-behean'];
    pts['beheko-kaba-zaina'] = pts['kaba-behean'];
  }

  // The lower room seen through the canals while they close: its own green, not a dark gap.
  if (s.mem > 0.01 && s.mem < 0.995)
    add('below', s.mem > 0.45 ? undefined : 'peritoneo-barrunbea', cachedMesh('di-below', [], () => {
      const b = new B();
      plate(b, [ccw(WALL2)], -0.24);
      return b.mesh();
    }), TC.perito, 'membrane', { show: ss(0.01, 0.08, s.mem), outline: false, calm: true });
  if (s.mem > 0.45) delete pts['peritoneo-barrunbea'];
  else if (s.mem > 0.05) pts['peritoneo-barrunbea'] = [0.42, -0.24, 0.06];

  // ———— the myocytes' way from the septum into the membranes ————
  const myo = ss(0.02, 0.08, s.asm) * (1 - ss(0, 0.3, s.adult));
  if (myo > 0.02) {
    const at = ([1, -1] as const).flatMap((e) => Array.from({ length: 9 }, (_, i): [V3, number] => {
      const lane = (i % 3) - 1, row = Math.floor(i / 3), u = ss(0.1 * row, 0.7 + 0.15 * row, walk);
      const a: P2 = [e * (0.4 + 0.12 * lane), 0.36 + 0.09 * row], c: P2 = [e * (0.43 + 0.12 * lane), -0.13 + 0.085 * row - 0.03 * Math.abs(lane)];
      return [up(lerp(a[0], c[0], u), lerp(a[1], c[1], u), 0.062 + 0.03 * Math.sin(Math.PI * u)), e * 0.5 * lane];
    }));
    add('myo', 'miozitoak', cachedMesh('di-myo', [walk, dome, nat], () => merge(at.map(([p, w]) => blob({ center: p, radii: [0.017, 0.015, 0.044], axes: [[Math.cos(w), 0, -Math.sin(w)], [0, 1, 0], [Math.sin(w), 0, Math.cos(w)]], rings: 8, sides: 10 })))), DC.myo, 'muscle', { show: myo });
    pts.miozitoak = [at[1][0][0], at[1][0][1] + 0.015, at[1][0][2]];
  }

  // ———— names on the floor: on its upper face, and from below once it is the adult's ————
  const side = nat > 0.5 ? -1 : 1;
  pts['septum-transversum'] = up(0.36, 0.42, 0.062);
  pts['mintz-pleuroperitonealak'] = up(0.47, lerp(-0.24, -0.1, s.mem), 0.036);
  pts['hestegorri-inguruko-mesenkima'] = s.low > 0.5 ? up(-0.09, Z(300), hM + 0.004) : [0.1, Math.min(0.5, s.tb - 0.15), Z(331)];
  const rq = towards(ray(WALL2, 0.35), 0.075);
  pts['gorputz-paretako-mesodermoa'] = pts['diafragmaren-alde-periferikoa'] = up(rq[0], rq[1], 0.06);
  pts['zentro-tendinosoa'] = up(0.2, 0.3, side * 0.051);
  pts['hosto-e'] = up(-0.46, 0, side * 0.051);
  pts['hosto-m'] = up(0.06, 0.36, side * 0.051);
  pts['hosto-k'] = up(0.46, 0, side * 0.051);
  pts['gerriko-atala'] = nat > 0.5 ? up(0.15, Z(232), -0.056) : up(-0.1, Z(262), hM + 0.004);
  pts['bularrezur-atala'] = up(0.02, 0.72, side * 0.047);
  pts['saihets-hezur-atala'] = up(0.66, 0.34, side * 0.047);
  pts['diafragma-ebaki'] = [0.002, y(0, 0.56), 0.56];
  pts['tendoi-ebaki'] = [0.004, y(0, 0.2), 0.2];
  const eq = towards(WALL_R[Math.round(RING * 0.86)], -0.012);
  pts['diafragma-ertza'] = [eq[0], y(eq[0], eq[1]), eq[1]];
  pts.diafragma = up(-0.62, 0.36, side * 0.047);

  // ———— the skeleton it is attached to ————
  if (s.bones > 0.01) {
    const front = ray(WALL2, Math.PI / 2)[1] + 0.05;
    // The bones come out of the column: the vertebrae widen from it, the ribs grow round, the sternum down to them.
    const vg = q3(lerp(0.78, 1, ss(0, 0.4, s.bones))), sg = q3(lerp(0.05, 1, ss(0.45, 0.95, s.bones)));
    add('vert', 'ornoak', cachedMesh('di-vert', [vg], () => merge(steps(0, 10, 10).map((i) => vertebra(0.7 - 0.2 * i, vg)))), DC.bone, 'cartilage');
    if (s.bones > 0.45) add('sternum', 'esternoia', cachedMesh('di-ster', [sg], () => lift(merge([
      blob({ center: [0, 0.5, front], radii: [0.1, 0.36, 0.034], shape: (d) => 0.86 / Math.max(0.2, (d[0] ** 4 + d[1] ** 4 + d[2] ** 4) ** 0.25), rings: 22, sides: 28 }),
      blob({ center: [0, 0.1, front - 0.004], radii: [0.048, 0.12, 0.02], rings: 14, sides: 18 }),
    ]), 0.1, sg)), DC.bone, 'cartilage');
    for (const [e, k] of [[-1, s.ribs], [1, s.ribs * s.left]] as const)
      if (k * s.bones > 0.1) {
        const g = q3(k * ss(0.1, 1, s.bones));
        let made: { bone: Mesh; tip: Mesh | null }[] | null = null;
        const all = () => (made ??= RIBS.map((_, i) => rib(i, e, g)));
        add(`ribs${e}`, 'saihetsak', cachedMesh(`di-ribs${e}`, [g], () => merge(all().map((r) => r.bone))), DC.bone, 'cartilage');
        if (g > 0.76) add(`tips${e}`, 'saihetsak', cachedMesh(`di-tips${e}`, [g], () => merge(all().flatMap((r) => (r.tip ? [r.tip] : [])))), DC.cartilage, 'cartilage');
      }
    pts.ornoak = [-0.1, -0.9, Z(160) + 0.07];
    pts.esternoia = [0.03, 0.45, front + 0.03];
    const rb = onWall(72, 0, 1, 0.085);
    pts.saihetsak = [rb[0], lerp(RIBS[4].back, RIBS[4].low[1], 0.72), rb[2]];
    for (const [n, yv] of [['T12', -0.3], ['L1', -0.5], ['L2', -0.7], ['L3', -0.9]] as const) pts[`n-${n}`] = [0.1, yv, Z(160) + 0.07];
  }

  // ———— the cavities above and below, as moulds ————
  if (s.cav > 0.01) {
    const G = thoraxAt({ g1: 1, g2: 1, m: 1, p: 1, d: 1, virt: 0 });
    const over = (q: P2) => domeAt(q[0], q[1]) + 0.075, under = (q: P2) => domeAt(q[0], q[1]) - 0.075;
    const inn = (o: P2[]) => o.map((q) => towards(q, 0.02));
    // They fill from the diaphragm: up into the thorax, down into the abdomen.
    const c = Math.max(0.03, s.cav), rise = (to: number) => (q: P2) => lerp(over(q), to, c);
    const pleura = inn(half(G.pleura.map(to), 1)), peri = inn(G.peri.map(to));
    add('m-pl', 'pleura-barrunbea', cachedMesh('di-mpl', [c], () => merge(([1, -1] as const).map((e) => mould(half(pleura, e).filter((_, i) => i % 2 === 0), TIP, over, rise(1.25), false)))), TC.pleura, 'membrane');
    add('m-pc', 'perikardio-barrunbea', cachedMesh('di-mpc', [c], () => mould(peri, TIP, over, rise(0.98), false)), TC.hperi, 'membrane');
    add('m-pt', 'peritoneo-barrunbea', cachedMesh('di-mpt', [c], () => {
      // Not the whole abdomen: it stops in front of the kidneys, the great vessels and the spine.
      const o = RA.filter((_, i) => i % 2 === 0).map((a) => { const q = towards(ray(WALL2, a), 0.05); return [q[0], Math.max(q[1], -0.12 - 0.05 * Math.cos(q[0] * 3))] as P2; });
      return mould(o, [[0, 0.9], [0.06, 0.97], [0.14, 1], [0.5, 1], [0.8, 1], [0.93, 0.98], [1, 0.9]], (q) => lerp(under(q), -1.2, c), under, c >= 1);
    }), TC.perito, 'membrane');
    add('kidneys', 'giltzurruna', cachedMesh('di-kid', [], () => merge([1, -1].map((e) => blob({ center: [e * 0.34, e < 0 ? -0.73 : -0.68, -0.33], radii: [0.125, 0.2, 0.1], shape: (d) => 1 - 0.3 * Math.max(0, -d[0] * e) ** 3, rings: 18, sides: 22 })))), '#c65f58', 'muscle', { show: s.cav });
    const pl = ray(pleura.map((q) => [Math.abs(q[0]), q[1]] as P2), 0.45), pr = towards(ray(WALL2, 1), 0.05);
    pts['pleura-barrunbea'] = [pl[0], lerp(over([pl[0], pl[1]]), 0.62, c), pl[1]];
    pts['perikardio-barrunbea'] = [0.04, lerp(over([0.04, 0.6]), 0.56, c), ray(peri, Math.PI / 2 - 0.1)[1]];
    pts['peritoneo-barrunbea'] = [pr[0], lerp(under(pr), -0.7, c), pr[1]];
    pts.giltzurruna = [0.43, -0.68, -0.38];
  }
  return { items, pts };
}
