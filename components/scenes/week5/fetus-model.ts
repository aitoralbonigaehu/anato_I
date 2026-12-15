import { mixHex } from '@/components/scenes/week10/model3d';
import { rand } from '@/components/kit';
import { add, cross, dot, mul, norm, sub, type V3 } from '@/lib/three-d/math';
import { blob, curve3, grid, merge, tube, type Mesh } from '@/lib/three-d/mesh';
import { cachedMesh } from '@/lib/three-d/mesh-cache';
import { geoOf, geoSlot } from '@/lib/three-d/offthread';
import type { Item3 } from '@/lib/three-d/scene';
import { ellipsoid, mirrorX, partition, smin, surfaceAlong, surfaceMesh, type SDF } from '@/lib/three-d/sdf';
import { EC5, cone, cushion, rope, settle, type P2 } from './embryo28-model';

/**
 * The fetus from week 9 to birth in 3D, traced from the notes: the photographs of the 3rd and 5th months and the row
 * of fetuses drawn to scale (A 9, C 20, E 38 weeks), all turned to face left as the embryo before it. One skin, made at
 * week 20, is carried to the other ages by the parts of the body it lies on; arms and legs move at their joints.
 *
 * Frame, as embryo28-model: x to the fetus's left, y up (cranial), z ventral. At every age the body is 6.6 long from
 * vertex to rump; `size` sets it to scale.
 */

export interface FetusPose3 {
  week: number;
  /** Size on screen: 1 = 6.6 from vertex to rump. */
  size: number;
  /** 0..1: the left leg kicks, the left arm stretches. */
  kick: number;
  arm: number;
  /** 0..1: the skin turns to glass over the first bones. */
  glass: number;
  /** 0..1: gut loops in the cord. */
  hernia: number;
  /** The limbs are what the step is about: they light as one. */
  act: boolean;
  /** 0..1: the crown–rump length, measured behind the back. */
  rule: number;
}
export const FP0: FetusPose3 = { week: 9, size: 1, kick: 0, arm: 0, glass: 0, hernia: 1, act: false, rule: 0 };
export interface FetusOpts {
  dim?: { ids: readonly string[]; k: number } | null;
}

const PI = Math.PI;
const K4 = [0, 1, 2, 3] as const;
type Key = (typeof K4)[number];
/** The ages traced, the scale of each picture (px per unit) and its middle. */
export const WEEKS = [9, 12, 20, 38] as const;
const U = [125, 117, 126, 114] as const;
const MID = [[395, 435], [300, 385], [440, 425], [345, 370]] as const;
const MADE: Key = 2;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const mix3 = (a: V3, b: V3, k: number): V3 => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
const ss = (a: number, b: number, x: number) => {
  const u = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return u * u * (3 - 2 * u);
};
const to3 = (d: Key, p: P2, x = 0): V3 => [x / U[d], (MID[d][1] - p[1]) / U[d], (MID[d][0] - p[0]) / U[d]];

/** cx, cy, rx, ry, turn (degrees, as on the page), half-width. */
type Ell = readonly [number, number, number, number, number, number];
type Four<T> = readonly [T, T, T, T];
const PARTS: Record<string, Four<Ell>> = {
  fore: [[275, 185, 150, 150, -10, 152], [132, 165, 118, 140, -12, 124], [345, 150, 107, 128, 8, 116], [236, 108, 93, 106, 8, 108]],
  mid: [[370, 180, 172, 160, 12, 164], [225, 142, 165, 142, 12, 142], [415, 150, 166, 143, 0, 138], [300, 110, 156, 121, 0, 126]],
  hind: [[455, 240, 128, 145, 25, 136], [312, 172, 118, 118, 28, 122], [482, 182, 98, 118, 0, 114], [374, 132, 80, 104, 0, 106]],
  face: [[318, 325, 100, 88, 12, 108], [188, 258, 82, 66, 14, 90], [364, 286, 78, 84, 0, 84], [284, 222, 76, 80, 0, 82]],
  cheek: [[335, 362, 70, 52, 0, 100], [215, 292, 58, 46, 0, 84], [378, 312, 56, 46, 0, 78], [290, 258, 56, 42, 0, 92]],
  nose: [[247, 372, 21, 19, 20, 24], [166, 326, 16, 15, 20, 20], [291, 306, 18, 17, 30, 19], [217, 256, 16, 15, 30, 18]],
  muzzle: [[282, 402, 30, 28, 10, 46], [198, 338, 24, 22, 5, 38], [330, 342, 25, 24, 15, 36], [251, 280, 23, 21, 15, 35]],
  jaw: [[340, 418, 68, 36, -8, 72], [243, 324, 46, 33, -12, 56], [382, 350, 46, 33, -14, 52], [296, 282, 48, 32, -8, 58]],
  chest: [[440, 510, 92, 84, 0, 112], [390, 410, 70, 80, 0, 92], [452, 440, 92, 95, 0, 124], [408, 362, 95, 92, 0, 126]],
  belly: [[425, 635, 112, 112, 0, 122], [388, 560, 76, 92, 0, 98], [444, 590, 90, 108, 0, 122], [400, 508, 102, 108, 0, 130]],
};
/** The head's parts come first. */
const HEADS = Object.keys(PARTS).indexOf('chest');
/** The trunk's axis: x, y, radius; its depth against its width. */
const AXIS: Four<P2[]> = [
  [[480, 320, 108], [500, 420, 128], [500, 525, 140], [484, 625, 142], [456, 715, 124], [422, 785, 82], [402, 825, 42]],
  [[352, 255, 78], [398, 335, 84], [412, 425, 94], [412, 520, 101], [418, 610, 101], [424, 680, 86], [428, 718, 50]],
  [[518, 250, 62], [512, 345, 92], [500, 450, 126], [490, 560, 132], [476, 655, 126], [455, 735, 106], [432, 782, 62]],
  [[402, 212, 72], [438, 300, 106], [446, 390, 128], [443, 480, 131], [428, 565, 128], [398, 635, 110], [370, 688, 60]],
];
const DEPTH = [1.1, 1.06, 1, 0.95] as const;
/** Root, middle joint, distal joint, palm (x, y, lateral); radii at the joints; the palm (along, across, thick); digits. */
interface LimbKey { j: readonly [P2, P2, P2, P2]; r: readonly [number, number, number]; plate: readonly [number, number, number]; aim: number; roll: number; fan: number; len: number; dr: number; curl: number }
const ARM: Four<LimbKey> = [
  { j: [[520, 430, 118], [448, 530, 168], [335, 488, 138], [292, 486, 120]], r: [42, 33, 21], plate: [32, 27, 13], aim: 168, roll: 0, fan: 17, len: 62, dr: 8.2, curl: 20 },
  { j: [[398, 372, 88], [338, 474, 132], [216, 428, 112], [178, 410, 100]], r: [34, 26, 17], plate: [29, 25, 11], aim: 205, roll: 0, fan: 17, len: 62, dr: 6.8, curl: 22 },
  { j: [[506, 405, 104], [346, 516, 148], [246, 356, 104], [220, 314, 90]], r: [46, 36, 22], plate: [35, 29, 13], aim: 238, roll: 12, fan: 14, len: 74, dr: 8.4, curl: 34 },
  { j: [[452, 298, 104], [366, 458, 152], [262, 352, 92], [236, 322, 78]], r: [54, 44, 29], plate: [32, 29, 16], aim: 238, roll: 15, fan: 12, len: 66, dr: 9.4, curl: 52 },
];
const LEG: Four<LimbKey> = [
  { j: [[440, 765, 80], [300, 758, 142], [228, 806, 122], [190, 816, 114]], r: [54, 36, 22], plate: [40, 24, 16], aim: 176, roll: 35, fan: 9, len: 58, dr: 7.6, curl: 4 },
  { j: [[415, 705, 62], [284, 716, 108], [288, 818, 92], [250, 838, 88]], r: [50, 31, 18], plate: [38, 20, 13], aim: 168, roll: 40, fan: 8, len: 56, dr: 6.4, curl: 4 },
  { j: [[445, 750, 66], [284, 630, 122], [176, 784, 96], [128, 778, 90]], r: [64, 41, 23], plate: [50, 24, 16], aim: 206, roll: 40, fan: 7, len: 74, dr: 8, curl: 5 },
  { j: [[388, 645, 72], [210, 500, 132], [226, 676, 98], [180, 706, 96]], r: [80, 56, 33], plate: [52, 28, 20], aim: 166, roll: 45, fan: 7, len: 72, dr: 9.4, curl: 6 },
];
/** How far the knee and the elbow open (degrees on the page). */
const KICK = 46, STRETCH = -44;
const SPOT = {
  eye: [[277, 350], [160, 284], [316, 268], [236, 228]],
  ear: [[446, 292], [290, 246], [437, 238], [349, 172]],
} as const;
const EAR = [[17, 23], [16, 23], [23, 37], [19, 29]] as const;
const CORD: Four<{ p: P2[]; r: number }> = [
  { p: [[370, 690], [310, 662], [262, 606]], r: 33 },
  { p: [[335, 560], [268, 560], [190, 606], [128, 690]], r: 21 },
  { p: [[370, 640], [300, 668], [220, 660], [130, 610]], r: 21 },
  { p: [[320, 560], [240, 580], [170, 545], [92, 532]], r: 19 },
];

// ———————————————————————————— parts that move: where a point goes when its part does ————————————————————————————

interface Bone { c: V3; ax: [V3, V3, V3]; r: V3 }
/** `head`: how many of the first bones are the head's; `neck` is < 0 on the head's side of the crease, > 0 on the trunk's. */
interface Solid { field: SDF; bones: { bone: Bone; near: SDF }[]; head?: number; neck?: SDF }
interface Pts { pos: Float32Array; nrm: Float32Array }
const move = (a: Bone, b: Bone, p: V3): V3 => {
  const q = sub(p, a.c);
  let o = b.c;
  for (let i = 0; i < 3; i++) o = add(o, mul(b.ax[i], (dot(q, a.ax[i]) / a.r[i]) * b.r[i]));
  return o;
};
/** Carries points of one age's skin to another's: each goes with its parts, then settles on the other skin. */
function carry(m: { pos: Float32Array }, from: Solid, to: Solid): Pts {
  const pos = new Float32Array(m.pos.length), nrm = new Float32Array(m.pos.length);
  for (let i = 0; i < pos.length; i += 3) {
    const s = Math.sign(m.pos[i]) || 1, h: V3 = [m.pos[i] * s, m.pos[i + 1], m.pos[i + 2]];
    let W = 0, p: V3 = [0, 0, 0];
    // Under the chin, head and trunk touch without being one: each side goes only with its own.
    const trunk = from.neck ? ss(-0.06, 0.06, from.neck(...h)) : 1;
    from.bones.forEach(({ bone, near }, j) => {
      const w = (from.head ? (j < from.head ? 1 - trunk : trunk) : 1) / (0.05 + Math.max(0, near(...h))) ** 3;
      if (w === 0) return;
      W += w;
      p = add(p, mul(move(bone, to.bones[j].bone, h), w));
    });
    const on = settle(to.field, mul(p, 1 / W));
    pos.set([on.p[0] * s, on.p[1], on.p[2]], i);
    nrm.set([on.n[0] * s, on.n[1], on.n[2]], i);
  }
  return { pos, nrm };
}

/** Where the carried points crowd (the crease of the neck), spreads them evenly again along the skin. */
function relax(m: Mesh, at: Pts, F: SDF, near: (p: V3) => boolean, times: number) {
  const n = m.pos.length / 3, nb: Set<number>[] = Array.from({ length: n }, () => new Set<number>()), edge = new Map<string, number>();
  for (let t = 0; t < m.idx.length; t += 3)
    for (let e = 0; e < 3; e++) {
      const a = m.idx[t + e], b = m.idx[t + ((e + 1) % 3)], k = a < b ? `${a},${b}` : `${b},${a}`;
      nb[a].add(b);
      nb[b].add(a);
      edge.set(k, (edge.get(k) ?? 0) + 1);
    }
  // The mesh's own border stays: its neighbour ends there.
  const fixed = new Set<number>();
  for (const [k, c] of edge) if (c === 1) k.split(',').forEach((v) => fixed.add(+v));
  const ids: number[] = [];
  for (let i = 0; i < n; i++) if (!fixed.has(i) && near([m.pos[i * 3], m.pos[i * 3 + 1], m.pos[i * 3 + 2]])) ids.push(i);
  for (let k = 0; k < times; k++)
    for (const i of ids) {
      const c: [number, number, number] = [0, 0, 0], w = 1 / nb[i].size;
      for (const j of nb[i]) for (let a = 0; a < 3; a++) c[a] += at.pos[j * 3 + a] * w;
      if (k % 10) {
        // Along the skin: what leads off it is left out.
        const n: V3 = [at.nrm[i * 3], at.nrm[i * 3 + 1], at.nrm[i * 3 + 2]], d = sub(c, [at.pos[i * 3], at.pos[i * 3 + 1], at.pos[i * 3 + 2]]), o = dot(d, n);
        for (let a = 0; a < 3; a++) at.pos[i * 3 + a] += d[a] - n[a] * o;
      } else {
        const q = settle(F, c);
        at.pos.set(q.p, i * 3);
        at.nrm.set(q.n, i * 3);
      }
    }
}

function bodyOf(d: Key) {
  const u = U[d], bones: Solid['bones'] = [], f: Record<string, SDF> = {};
  for (const [k, e] of Object.entries(PARTS)) {
    const [x, y, rx, ry, turn, w] = e[d], a = (turn * PI) / 180, c = Math.cos(a), s = Math.sin(a);
    const bone: Bone = { c: to3(d, [x, y]), ax: [[1, 0, 0], [0, -s, -c], [0, -c, s]], r: [w / u, rx / u, ry / u] };
    f[k] = ellipsoid(bone.c, bone.r, bone.ax);
    bones.push({ bone, near: f[k] });
  }
  const ax = AXIS[d].map((p) => ({ p: to3(d, p), r: p[2] / u })), W = DEPTH[d];
  ax.slice(1).forEach((a, i) => {
    const t = norm(sub(a.p, ax[i].p)), r = (a.r + ax[i].r) / 2, cap = cone(ax[i].p, a.p, ax[i].r, a.r);
    bones.push({ bone: { c: mix3(ax[i].p, a.p, 0.5), ax: [[1, 0, 0], t, cross([1, 0, 0], t)], r: [r / W, Math.hypot(...sub(a.p, ax[i].p)) / 2, r] }, near: (x, y, z) => cap(x * W, y, z) });
  });
  const trunk = rope(curve3(ax.map((a) => a.p), 19), curve3(ax.map((a) => [a.r, 0, 0] as V3), 19).map((q) => q[0]), 0.07);
  // Where the limbs leave the trunk it swells towards them, so arm and thigh grow out of it.
  const root = (L: LimbKey, far: number, k: number): SDF => {
    const a = to3(d, L.j[0], L.j[0][2]), b = to3(d, L.j[1], L.j[1][2]);
    return cone(a, mix3(a, b, far), (L.r[0] * k) / u, (lerp(L.r[0], L.r[1], far) * k) / u);
  };
  const arm = root(ARM[d], 0.2, 0.96), leg = root(LEG[d], 0.24, 0.97);
  const zN = ax[0].p[2];
  const head: SDF = (x, y, z) => {
    let h = smin(smin(f.fore(x, y, z), f.mid(x, y, z), 0.3), f.hind(x, y, z), 0.35);
    h = smin(h, f.face(x, y, z), 0.26);
    h = smin(h, f.cheek(x, y, z), 0.2);
    h = smin(h, f.jaw(x, y, z), 0.14);
    h = smin(h, f.muzzle(x, y, z), 0.1);
    return smin(h, f.nose(x, y, z), 0.085);
  };
  const rest: SDF = (x, y, z) => {
    const X = Math.abs(x);
    let b = smin(trunk(x * W, y, z), f.belly(x, y, z), 0.3);
    b = smin(b, f.chest(x, y, z), 0.3);
    b = smin(b, arm(X, y, z), 0.22);
    return smin(b, leg(X, y, z), 0.2);
  };
  const field: SDF = (x, y, z) => {
    const b = rest(x, y, z);
    // The nape runs on into the back; under the chin a crease stays.
    return smin(head(x, y, z), b, lerp([0.3, 0.26, 0.17, 0.24][d], 0.34, ss(zN + 0.55, zN - 0.25, z)));
  };
  return { field, bones, head: HEADS, neck: ((x, y, z) => head(x, y, z) - rest(x, y, z)) as SDF, f, side: (p: P2) => surfaceAlong(field, to3(d, p), [1, 0, 0], 3) };
}
type Body = ReturnType<typeof bodyOf>;

const DIGITS = [0, 1, 2, 3, 4] as const;
/** A limb at rest (open = 0) or with its middle joint opened. */
function limbOf(d: Key, k: LimbKey, open: number, foot: boolean) {
  const u = U[d];
  const rot = (o: P2, p: P2, deg: number): P2 => {
    const a = (deg * PI) / 180, x = p[0] - o[0], y = p[1] - o[1];
    return [o[0] + x * Math.cos(a) - y * Math.sin(a), o[1] + x * Math.sin(a) + y * Math.cos(a), p[2]];
  };
  const J = [k.j[0], k.j[1], rot(k.j[1], k.j[2], open), rot(k.j[1], k.j[3], open)];
  const j = J.map((p) => to3(d, p, p[2])), r = k.r.map((v) => v / u);
  const A = ((k.aim + open) * PI) / 180, R = (k.roll * PI) / 180;
  const aim = norm([-0.1, -Math.sin(A), -Math.cos(A)]), n0 = norm(sub([1, 0, 0], mul(aim, aim[0]))), c0 = cross(n0, aim);
  // Rolled: the foot's back turns up, its sole down.
  const n = norm(sub(mul(n0, Math.cos(R)), mul(c0, Math.sin(R)))), across = cross(n, aim);
  const plate: Bone = { c: j[3], ax: [aim, across, n], r: [k.plate[0] / u, k.plate[1] / u, k.plate[2] / u] };
  const bones: Solid['bones'] = [];
  const seg = (a: V3, b: V3, ra: number, rb: number) => {
    const near = cone(a, b, ra, rb), t = norm(sub(b, a)), v = norm(sub(n, mul(t, dot(n, t))));
    bones.push({ bone: { c: mix3(a, b, 0.5), ax: [t, v, cross(t, v)], r: [Math.hypot(...sub(b, a)) / 2, (ra + rb) / 2, (ra + rb) / 2] }, near });
    return near;
  };
  const up = seg(j[0], j[1], r[0], r[1]), low = seg(j[1], j[2], r[1] * 0.94, r[2]), wrist = seg(j[2], j[3], r[2], Math.min(r[2], plate.r[2] * 1.35));
  // The calf and the forearm are fuller near the joint above.
  const bt = norm(sub(j[2], j[1])), bv = norm(sub(n, mul(bt, dot(n, bt))));
  const full: Bone = { c: mix3(j[1], j[2], 0.3), ax: [bt, bv, cross(bt, bv)], r: [Math.hypot(...sub(j[2], j[1])) * 0.36, r[1] * 0.98, r[1] * 1.02] };
  const calf = ellipsoid(full.c, full.r, full.ax);
  bones.push({ bone: full, near: calf });
  const palm = ellipsoid(plate.c, plate.r, plate.ax);
  bones.push({ bone: plate, near: palm });
  // The heel, behind and under the ankle.
  const hr = r[2] * 0.9, heelB: Bone = { c: add(j[2], add(mul(aim, -r[2] * 0.55), mul(n, -r[2] * 0.5))), ax: plate.ax, r: [hr * 1.05, hr * 0.85, hr * 0.85] };
  const heel = foot ? ellipsoid(heelB.c, heelB.r, heelB.ax) : null;
  if (heel) bones.push({ bone: heelB, near: heel });
  const tips: V3[] = [];
  const dg = DIGITS.flatMap((i) => {
    const thumb = !foot && i === 0;
    const a = ((i - 2) * k.fan - (thumb ? 22 : 0)) * (PI / 180), big = foot ? [1, 0.94, 0.88, 0.8, 0.7][i] : [0.74, 0.95, 1.04, 0.97, 0.82][i];
    const len = (k.len / u) * big, dr = ((foot && i === 0 ? 1.25 : thumb ? 1.15 : 1) * k.dr) / u;
    const dir = norm(add(mul(aim, Math.cos(a)), mul(across, Math.sin(a))));
    // From the edge of the palm, bent towards it at the middle of the digit.
    const base = add(j[3], add(mul(aim, plate.r[0] * (thumb ? -0.1 : 0.45)), mul(across, ((i - 2) / 2) * plate.r[1] * 0.74)));
    const c = (k.curl * (thumb ? 0.6 : 1) * PI) / 180, rest = len - plate.r[0] * (foot ? 0.62 : 0.42);
    const bend = (q: number): V3 => norm(add(mul(dir, Math.cos(q)), mul(n, -Math.sin(q))));
    const mid = add(base, mul(bend(c * 0.5), rest * 0.52)), tip = add(mid, mul(bend(c * 1.5), rest * 0.48));
    tips.push(tip);
    return [seg(base, mid, dr * 1.08, dr), seg(mid, tip, dr, dr * 0.9)];
  });
  const field: SDF = (x, y, z) => {
    let a = smin(up(x, y, z), low(x, y, z), 0.09);
    a = smin(a, calf(x, y, z), 0.08);
    a = smin(a, wrist(x, y, z), 0.1);
    if (heel) a = smin(a, heel(x, y, z), 0.09);
    let g = 1e9;
    for (let i = 0; i < dg.length; i += 2) g = Math.min(g, smin(dg[i](x, y, z), dg[i + 1](x, y, z), 0.02));
    return smin(a, smin(palm(x, y, z), g, 0.04), 0.1);
  };
  return { field, bones, j, tips, plate };
}
type LimbS = ReturnType<typeof limbOf>;

// ———————————————————————————— built once ————————————————————————————

interface Grown { mesh: Mesh; at: Pts[] }
/** A limb's stretch: at each age at rest, then opened. */
interface Jointed { mesh: Mesh; at: [Pts, Pts][] }
export interface Fetus3 {
  body: Record<'skin' | 'nose', Grown>;
  arm: Record<string, Jointed>;
  leg: Record<string, Jointed>;
  on: Record<string, Grown>;
  bones: Record<'arm' | 'leg', Jointed>;
  pts: Record<string, V3>[];
  limbPts: Record<'arm' | 'leg', [Record<string, V3>, Record<string, V3>][]>;
}

export interface Root { p: V3; n: V3; d: V3 }
/** Short fine hairs: each a thin three-sided spike lying along `d`. */
export function strands(roots: Root[], len: (i: number) => number, rad: number, lie: number): Mesh {
  const N = roots.length, pos = new Float32Array(N * 21), nrm = new Float32Array(N * 21), idx: number[] = [];
  roots.forEach(({ p, n, d }, i) => {
    const l = len(i), s = norm(cross(n, d)), o = i * 7;
    const at = (f: number): V3 => add(p, add(mul(d, l * f * lie), mul(n, l * (1 - lie) * f + 0.012 * Math.sin(f * 2.4) - 0.004)));
    const put = (k: number, q: V3, m: V3) => {
      pos.set(q, (o + k) * 3);
      nrm.set(m, (o + k) * 3);
    };
    for (const [row, f] of [[0, 0], [1, 0.55]] as const) {
      const c = at(f), r = rad * (1 - f * 0.45);
      put(row * 3, add(c, mul(s, r)), norm(add(s, n)));
      put(row * 3 + 1, add(c, mul(n, r)), n);
      put(row * 3 + 2, add(c, mul(s, -r)), norm(sub(n, s)));
    }
    put(6, at(1), n);
    for (const k of [0, 1]) idx.push(o + k, o + k + 1, o + k + 3, o + k + 1, o + k + 4, o + k + 3, o + k + 3, o + k + 4, o + 6);
  });
  return { pos, nrm, uv: new Float32Array(N * 14), idx: new Uint32Array(idx) };
}
/** An uneven disc laid on the skin. */
function patch(F: SDF, q: { p: V3; n: V3 }, rad: (a: number) => number, sides: number, rings: number): Mesh {
  const a = norm(cross(q.n, [0, 1, 0.2])), b = cross(q.n, a);
  return grid(sides, rings, (u, v) => {
    const A = 2 * PI * u, r = rad(A) * Math.max(v, 0.001);
    return settle(F, add(q.p, add(mul(a, r * Math.cos(A)), mul(b, r * Math.sin(A))))).p;
  }, mul(q.p, 3));
}
const lift = (p: Pts, h: (i: number) => number): Pts => {
  const pos = p.pos.slice();
  for (let i = 0; i < pos.length; i++) pos[i] += p.nrm[i] * h(Math.floor(i / 3));
  return { pos, nrm: p.nrm };
};

function build(): Fetus3 {
  const B = K4.map(bodyOf);
  const limbs = (T: Four<LimbKey>, open: number, foot: boolean) => K4.map((d) => [limbOf(d, T[d], 0, foot), limbOf(d, T[d], open, foot)] as [LimbS, LimbS]);
  const A = limbs(ARM, STRETCH, false), L = limbs(LEG, KICK, true);
  /** The same points at the other ages (`to`: only at those; elsewhere it is never shown). */
  const grow = (m: Mesh, made: Key = MADE, to: readonly Key[] = K4): Grown => ({ mesh: m, at: K4.map((d) => (d === made || !to.includes(d) ? m : carry(m, B[made], B[d]))) });

  // ———— the body ————
  const noseC = to3(MADE, PARTS.nose[MADE]);
  const [nose, skin] = partition(surfaceMesh(B[MADE].field, [-1.75, -3.75, -2], [1.75, 3.75, 2], 0.066), (p) => Math.hypot(p[0], p[1] - noseC[1], p[2] - noseC[2]) < 0.235);
  const body = { skin: grow(skin), nose: grow(nose) };
  const { neck } = B[MADE];
  const tight = (w: number) => (p: V3) => Math.abs(neck(...p)) < w && p[2] > -0.85;
  // The crease under the chin changes most at week 9, when the head still rests on the chest.
  for (const d of [0, 1, 3] as const) relax(skin, body.skin.at[d], B[d].field, tight(d ? 0.5 : 0.9), d ? 31 : 81);

  // ———— arms and legs ————
  const past = (a: V3, b: V3, f: number) => (p: V3) => dot(sub(p, mix3(a, b, f)), norm(sub(b, a))) > 0;
  const limb = (S: [LimbS, LimbS][], upper: string, end: string, cut: number) => {
    const s = S[MADE][0], [a, b, c, e] = s.j;
    const mesh = (q: V3[], pad: number, step: number) => surfaceMesh(s.field, [0, 1, 2].map((i) => Math.min(...q.map((p) => p[i])) - pad) as unknown as V3, [0, 1, 2].map((i) => Math.max(...q.map((p) => p[i])) + pad) as unknown as V3, step);
    // Finer where the digits are; the two pieces lie on the same skin and overlap a little.
    const hand = partition(mesh([c, e, ...s.tips], 0.36, 0.036), past(b, c, cut - 0.03))[0];
    const long = partition(mesh([a, b, c], 0.6, 0.058), past(b, c, cut))[1];
    const [low, up] = partition(long, past(a, b, 0.92));
    const out: Record<string, Jointed> = {};
    for (const [id, m] of [[upper, up], ['', low], [end, hand]] as const)
      out[id] = { mesh: m, at: S.map((pair, d) => pair.map((t, o) => (d === MADE && !o ? m : carry(m, s, t))) as [Pts, Pts]) };
    return out;
  };
  const arm = limb(A, 'besoa', 'eskua', 0.9), leg = limb(L, 'izterra', 'oina', 0.82);

  // ———— on the skin ————
  const on: Record<string, Grown> = {};
  const each = (key: string, f: (d: Key, b: Body) => Mesh) => {
    const m = K4.map((d) => f(d, B[d]));
    on[key] = { mesh: m[MADE], at: m };
  };
  const oval = (c: P2, rx: number, ry: number, deg: number, tilt = 0): P2 => {
    const a = (deg * PI) / 180, t = (tilt * PI) / 180, x = rx * Math.cos(a), y = ry * Math.sin(a);
    return [c[0] + x * Math.cos(t) - y * Math.sin(t), c[1] + x * Math.sin(t) + y * Math.cos(t)];
  };
  const two = (f: (m: (p: V3) => V3) => Mesh) => merge([f((p) => p), f((p) => [-p[0], p[1], p[2]])]);
  const E = (d: Key) => U[d] / 126;
  // The closed eye: a low rounded lid and its line.
  each('lid', (d, b) => {
    const q = b.side(SPOT.eye[d]);
    return two((m) => cushion(m(add(q.p, mul(q.n, -0.035))), m(q.n), norm(cross(m(q.n), [0, 1, 0])), 0.165, 0.13, 0.085, 24, 8, 2));
  });
  each('lash', (d, b) => {
    const q = b.side(SPOT.eye[d]), a = norm(cross(q.n, [0, 1, 0])), v = cross(a, q.n), s = Math.sign(v[1]) || 1;
    return two((m) => tube(curve3([-1, -0.5, 0, 0.5, 1].map((x) => {
      const y = -0.022 - 0.035 * (1 - x * x), h = 0.085 * Math.sqrt(Math.max(0, 1 - (x * 0.92) ** 2 - (y / 0.13) ** 2)) - 0.028;
      return m(add(q.p, add(mul(a, x * 0.15), add(mul(v, y * s), mul(q.n, h)))));
    }), 14), { radius: (u) => 0.011 * (0.4 + 0.6 * Math.sin(PI * Math.min(0.97, Math.max(0.03, u)))), ref: [0, 1, 0], sides: 6, capStart: true, capEnd: true }));
  });
  // The lips: two soft folds round the front of the mouth, closed on each other.
  const lip = (b: Body, d: Key, up: number) => {
    const [x, y] = PARTS.muzzle[d], c = to3(d, [x + 14 * E(d), y + 5 * E(d)]), N = 12;
    return tube(curve3(Array.from({ length: N + 1 }, (_, i): V3 => {
      const u = (2 * i) / N - 1, A = u * 0.84, dip = up > 0 ? 0.042 - 0.012 * Math.exp(-((u / 0.16) ** 2)) - 0.04 * u * u : -0.036 + 0.032 * u * u;
      const q = surfaceAlong(b.field, add(c, [0, dip, 0]), [Math.sin(A), 0, Math.cos(A)], 1);
      return add(q.p, mul(q.n, 0.006));
    }), 34), { radius: (u) => (up > 0 ? 0.04 : 0.046) * [0.72, 0.72, 0.92, 1][d] * (0.3 + 0.7 * Math.sin(PI * Math.min(0.97, Math.max(0.03, u)))), ref: [0, 1, 0], sides: 12, capStart: true, capEnd: true });
  };
  each('lips', (d, b) => merge([lip(b, d, 1), lip(b, d, -1)]));
  // The auricle: the outer rim, the inner fold, the lobe; a shallow bowl with the opening.
  each('ear', (d, b) => {
    const c = SPOT.ear[d], [rx, ry] = EAR[d];
    const rim = (deg: number[], k: number, r: number, h: number) => {
      const pts = deg.map((a) => {
        const q = b.side(oval(c, rx * k, ry * k, a, -12));
        return add(q.p, add(mul(q.n, h), [h * 0.4, 0, 0]));
      });
      return two((m) => tube(curve3(pts, 34).map(m), { radius: (u) => r * (0.5 + 0.5 * Math.sin(PI * Math.min(0.94, Math.max(0.06, u)))), ref: [1, 0, 0], sides: 12, capStart: true, capEnd: true }));
    };
    const q = b.side(oval(c, rx * 0.5, ry * 0.95, 98, -12));
    return merge([
      rim([-188, -150, -110, -70, -30, 10, 50, 88], 1, (0.062 * ry) / (30 * E(d)) + 0.012, 0.055),
      rim([-80, -40, 0, 40, 75], 0.58, 0.034, 0.03),
      two((m) => blob({ center: m(add(q.p, [0.035, 0, 0])), radii: [0.05, 0.085, 0.07], rings: 9, sides: 12 })),
    ]);
  });
  each('bowl', (d, b) => {
    const q = b.side([SPOT.ear[d][0] - 2, SPOT.ear[d][1] + 3]);
    return two((m) => cushion(m(q.p), m(q.n), [0, 1, 0], (EAR[d][1] / U[d]) * 0.42, (EAR[d][0] / U[d]) * 0.42, 0.026, 20, 6, 2));
  });
  each('nostril', (d, b) => {
    const c = to3(d, PARTS.nose[d]), r = PARTS.nose[d][3] / U[d];
    return two((m) => {
      const q = settle(b.field, m(add(c, [0.07, -r * 0.9, 0.02])));
      return cushion(q.p, q.n, [0, 0, 1], 0.036, 0.022, 0.024, 12, 5, 2);
    });
  });
  // The cord, with its turning vessels.
  const cordLine = (d: Key) => curve3(CORD[d].p.map((p) => to3(d, p)), 40);
  each('cord', (d) => tube(cordLine(d), { radius: (u) => (CORD[d].r / U[d]) * (1 + 0.35 * (1 - ss(0, 0.16, u)) + 0.03 * Math.sin(u * 46)), ref: [1, 0, 0], sides: 20, capStart: true, capEnd: true }));
  const coil = (ph: number, rad: number) => (d: Key) => {
    const l = cordLine(d), R = CORD[d].r / U[d];
    return tube(l.map((p, i) => {
      const t = norm(sub(l[Math.min(l.length - 1, i + 1)], l[Math.max(0, i - 1)])), v = cross(t, [1, 0, 0]), a = ph + (i / l.length) * 2 * PI * 2.6;
      return add(p, add([Math.cos(a) * R * 0.8, 0, 0], mul(v, Math.sin(a) * R * 0.8)));
    }), { radius: () => R * rad, ref: [1, 0, 0], sides: 8, capStart: true, capEnd: true });
  };
  each('cordv', coil(0, 0.3));
  each('corda', (d) => merge([coil(2.1, 0.245)(d), coil(4.2, 0.245)(d)]));
  // Gut loops in the root of the cord (weeks 6–11), in a thin swelling.
  const hern = (d: Key) => {
    const l = cordLine(d);
    return { c: l[Math.round(l.length * 0.2)], R: (CORD[d].r / U[d]) * 1.75 };
  };
  each('swell', (d) => {
    const h = hern(d);
    return blob({ center: h.c, radii: [h.R, h.R * 1.05, h.R * 1.15], rings: 18, sides: 24 });
  });
  each('loops', (d) => {
    const h = hern(d);
    return tube(curve3(Array.from({ length: 13 }, (_, i): V3 => {
      const a = i * 1.9, r = h.R * 0.5;
      return add(h.c, [r * Math.cos(a), r * 0.9 * Math.sin(a * 1.37), h.R * lerp(-0.6, 0.55, i / 12)]);
    }), 110), { radius: () => h.R * 0.2, ref: [1, 0, 0], sides: 10, capStart: true, capEnd: true });
  });
  // The outer genitals between the thighs.
  const gen = K4.map((d) => {
    const a = AXIS[d][5], b = AXIS[d][6];
    return surfaceAlong(B[d].field, to3(d, [a[0] - a[2] * 0.3, lerp(a[1], b[1], 0.1)]), norm([0, -0.1, 1]), 2);
  });
  each('genital', (d) => {
    const q = gen[d], s = [0.8, 0.9, 1, 1.15][d], t = norm(add(q.n, [0, -0.5, 0]));
    return merge([
      tube([add(q.p, mul(q.n, -0.06)), add(q.p, mul(t, 0.08 * s)), add(q.p, mul(t, 0.19 * s))], { radius: (u) => 0.062 * s * (1 - 0.25 * u), ref: [1, 0, 0], sides: 14, capStart: true, capEnd: true }),
      two((m) => blob({ center: m(add(q.p, [0.07 * s, -0.13 * s, -0.03])), radii: [0.09 * s, 0.11 * s, 0.09 * s], rings: 12, sides: 16 })),
    ]);
  });

  // ———— hair: every root is a point of the skin, so it goes with it ————
  const pick = (g: Grown, want: number, seed: number, ok: (p: V3) => boolean) => {
    const P = g.mesh.pos, n = P.length / 3, ids: number[] = [];
    for (let i = 0; i < n; i++) if (ok([P[i * 3], P[i * 3 + 1], P[i * 3 + 2]])) ids.push(i);
    const keep = want / ids.length;
    return ids.filter((i) => rand(i * 3 + seed) < keep);
  };
  const hairs = (key: string, g: Grown, ids: number[], whorl: Four<P2>, len: Four<number>, rad: number, lie: number) => {
    const m = K4.map((d) => {
      const w = to3(d, whorl[d]), { pos, nrm } = g.at[d];
      return strands(ids.map((i) => {
        const p: V3 = [pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]], n = norm([nrm[i * 3], nrm[i * 3 + 1], nrm[i * 3 + 2]]);
        const jit: V3 = [rand(i + 5) - 0.5, rand(i + 17) - 0.5, rand(i + 29) - 0.5], away = add(norm(sub(p, w)), mul(jit, 0.75));
        return { p, n, d: norm(sub(away, mul(n, dot(away, n)))) };
      }), (i) => len[d] * (0.7 + 0.6 * rand(ids[i] + 3)), rad, lie);
    });
    on[key] = { mesh: m[MADE], at: m };
  };
  /** Above a line from the forehead over the ear to the nape. */
  const scalp = (p: V3) => {
    const x = MID[MADE][0] - p[2] * U[MADE], y = MID[MADE][1] - p[1] * U[MADE];
    return y < (x < 440 ? lerp(128, 196, ss(250, 440, x)) : lerp(196, 262, ss(440, 560, x)));
  };
  hairs('hair', body.skin, pick(body.skin, 1800, 1, scalp), [[470, 60], [330, 30], [500, 40], [400, 20]], [0.1, 0.1, 0.15, 0.27], 0.0085, 0.93);
  hairs('lanugo', body.skin, pick(body.skin, 1700, 2, (p) => p[2] < 0.35 && neck(...p) > 0), [[500, 250], [400, 200], [520, 220], [430, 180]], [0.08, 0.08, 0.12, 0.09], 0.0048, 0.6);
  each('brow', (d, b) => {
    const e = SPOT.eye[d], k = E(d);
    const roots = Array.from({ length: 34 }, (_, i): Root => {
      const u = (i % 17) / 16, q = b.side([e[0] + lerp(-14, 30, u) * k, e[1] + (-30 - 7 * Math.sin(u * 2.4) + (i > 16 ? 4 : 0)) * k]);
      const dir: V3 = [0.3, 0.25 - 0.5 * u, -1];
      return { p: q.p, n: q.n, d: norm(sub(dir, mul(q.n, dot(dir, q.n)))) };
    });
    const m = (p: V3): V3 => [-p[0], p[1], p[2]];
    return merge([strands(roots, () => 0.1, 0.008, 0.95), strands(roots.map((r) => ({ p: m(r.p), n: m(r.n), d: m(r.d) })), () => 0.1, 0.008, 0.95)]);
  });

  /** Patches traced on one age's side view, carried to the others, then lifted off the skin (v = 0 middle, 1 border). */
  const patches = (key: string, d: Key, spots: [number, number, number][], wave: (a: number, i: number) => number, sides: number, h: (v: number) => number, rings: number, to: readonly Key[]) => {
    const flat = merge(spots.map(([x, y, r], i) => patch(B[d].field, B[d].side([x, y]), (a) => r * wave(a, i), sides, rings)));
    const half = grow(flat, d, to).at.map((p) => ({ ...flat, ...lift(p, (i) => h(flat.uv[i * 2 + 1])) })), at = half.map((m) => merge([m, mirrorX(m)]));
    on[key] = { mesh: at[MADE], at };
  };
  // Vernix: a whitish film in smears, thickest on the back and in the folds.
  const smears = ([[540, 330, 62], [555, 430, 60], [525, 540, 64], [470, 470, 62], [455, 600, 60], [505, 262, 40], [400, 560, 50], [402, 205, 34], [430, 660, 44], [330, 235, 26]] as const).flatMap(([x, y, w], i) =>
    Array.from({ length: 8 }, (_, j): [number, number, number] => {
      const a = j * 2.4 + i, q = w * Math.sqrt((j + 0.4) / 8) * 1.1;
      return [x + q * 0.7 * Math.cos(a), y + q * Math.sin(a), (w / 62) * (0.07 + 0.15 * rand(i * 9 + j) ** 1.5)];
    }));
  patches('vernix', 3, smears, (a, i) => 1 + 0.34 * Math.sin(2 * a + i) + 0.16 * Math.sin(3 * a + 2 * i) + 0.07 * Math.sin(7 * a + i), 18, (v) => lerp(0.014, -0.012, ss(0.35, 1, v)), 5, [2]);
  // The first bones of the skull's vault (week 12), under the skin.
  patches('skull', 1, [[95, 165, 0.46], [215, 105, 0.52], [345, 165, 0.36], [245, 225, 0.22]],
    (a, i) => 1 + 0.06 * Math.sin(5 * a + i) + 0.07 * Math.sin(11 * a + 2 * i) + 0.05 * Math.sin(17 * a), 44, () => -0.05, 7, [0, 2]);
  const shaft = (S: [LimbS, LimbS][], rad: number): Jointed => {
    const m = S.map((pair) => pair.map((s) => merge([[0, 1], [1, 2]].map(([a, b]) => {
      const p = mix3(s.j[a], s.j[b], a ? 0.2 : 0.24), q = mix3(s.j[a], s.j[b], 0.8), r = rad * (a ? 0.8 : 1);
      return tube(Array.from({ length: 13 }, (_, i) => mix3(p, q, i / 12)), { radius: (u) => r * (0.72 + 0.5 * Math.abs(2 * u - 1) ** 2.5), ref: [1, 0, 0.1], sides: 14, capStart: true, capEnd: true });
    }))) as [Mesh, Mesh]);
    return { mesh: m[MADE][0], at: m };
  };

  // ———— where the names point ————
  const pts = K4.map((d) => {
    const P: Record<string, V3> = {}, b = B[d];
    const put = (id: string, p: P2, h = 0.008) => {
      const q = b.side(p);
      P[id] = add(q.p, mul(q.n, h));
    };
    put('begia', SPOT.eye[d], 0.05);
    put('sudurra', [PARTS.nose[d][0] + 3, PARTS.nose[d][1]]);
    put('belarriaren-pabiloia', oval(SPOT.ear[d], EAR[d][0], EAR[d][1], -20, -12), 0.055);
    P['belarriaren-pabiloia'] = add(P['belarriaren-pabiloia'], [0.09, 0, 0]);
    put('bekainak', [SPOT.eye[d][0] + 8 * E(d), SPOT.eye[d][1] - 34 * E(d)], 0.02);
    put('buruko-ilea', ([[440, 110], [280, 90], [470, 95], [370, 60]] as const)[d], 0.02);
    put('lanugoa', ([[585, 480], [470, 440], [578, 440], [530, 400]] as const)[d], 0.02);
    put('gantz-metaketa', ([[470, 600], [440, 590], [490, 640], [455, 540]] as const)[d]);
    put('vernix-caseosa', ([[545, 450], [470, 450], [570, 470], [545, 335]] as const)[d], 0.028);
    put('garezurra', ([[340, 140], [215, 105], [400, 110], [290, 70]] as const)[d], -0.04);
    const l = cordLine(d), h = hern(d);
    P.zilborrestea = add(l[Math.round(l.length * 0.66)], [CORD[d].r / U[d], 0, 0]);
    P['zilbor-ernia-fisiologikoa'] = add(h.c, [h.R, 0, 0]);
    P['heste-lakioak'] = add(h.c, [h.R * 0.55, h.R * 0.2, 0]);
    P['kanpoko-genitalak'] = add(gen[d].p, mul(gen[d].n, 0.12));
    P.erpina = surfaceAlong(b.field, to3(d, PARTS.mid[d]), [0, 1, 0], 4).p;
    P.ipurdia = surfaceAlong(b.field, to3(d, AXIS[d][5]), [0, -1, 0], 3).p;
    P.bizkarra = [0, 0, Math.min(...AXIS[d].map((p) => to3(d, p)[2] - p[2] / U[d])) - 0.42];
    P['luzera-zefalokaudala'] = [0.03, lerp(P.erpina[1], P.ipurdia[1], 0.62), P.bizkarra[2]];
    return P;
  });
  const limbPts = (S: [LimbS, LimbS][], foot: boolean) => S.map((pair) => pair.map((s) => {
    const o = (p: V3) => {
      const q = surfaceAlong(s.field, p, [1, 0, 0], 0.9);
      return add(q.p, mul(q.n, 0.008));
    };
    return (foot
      ? { izterra: o(mix3(s.j[0], s.j[1], 0.62)), oina: o(s.j[3]), femurra: mix3(s.j[0], s.j[1], 0.5) }
      : { besoa: o(mix3(s.j[0], s.j[1], 0.6)), eskua: o(s.j[3]) }) as Record<string, V3>;
  }) as [Record<string, V3>, Record<string, V3>]);
  return { body, arm, leg, on, bones: { arm: shaft(A, 0.06), leg: shaft(L, 0.085) }, pts, limbPts: { arm: limbPts(A, false), leg: limbPts(L, true) } };
}
export const FETUS3 = geoSlot('fetus3', build);

/** The ages on both sides of a week, and how far between: most of the fat comes in the last two months. */
export function ageAt(week: number): [0 | 1 | 2, number] {
  const w = Math.max(9, Math.min(38, week));
  const i = w < 12 ? 0 : w < 20 ? 1 : 2, k = (w - WEEKS[i]) / (WEEKS[i + 1] - WEEKS[i]);
  return [i, Math.round((i === 2 ? k ** 1.5 : k) * 90) / 90];
}
/** Where the cord leaves the belly (model units, before `size`): topic 6 draws the whole cord from here to the placenta. */
export const cordRoot = (week: number): V3 => {
  const [i, k] = ageAt(week), at = (d: Key) => to3(d, CORD[d].p[0]);
  return mix3(at(i), at((i + 1) as Key), k);
};
const TURNED = new WeakMap<object, Uint32Array>();
/** The same triangles seen from the other side (for the right limb). */
function turned(idx: Mesh['idx']): Uint32Array {
  let o = TURNED.get(idx);
  if (!o) {
    o = new Uint32Array(idx.length);
    for (let i = 0; i < idx.length; i += 3) o.set([idx[i], idx[i + 2], idx[i + 1]], i);
    TURNED.set(idx, o);
  }
  return o;
}
/** One mesh as the weighted sum of several. */
function blendOf(key: string, m: Mesh, parts: [Pts, number][], flip = false): Mesh {
  const use = parts.filter(([, w]) => w > 1e-4);
  if (!flip && use.length === 1 && use[0][0].pos === m.pos) return m;
  return cachedMesh(`w5f-${key}`, parts.map(([, w]) => w), () => {
    const pos = new Float32Array(m.pos.length), nrm = new Float32Array(m.pos.length);
    for (const [p, w] of use)
      for (let i = 0; i < pos.length; i++) {
        pos[i] += p.pos[i] * w;
        nrm[i] += p.nrm[i] * w;
      }
    if (!flip) return { pos, nrm, uv: m.uv, idx: m.idx };
    for (let i = 0; i < pos.length; i += 3) {
      pos[i] = -pos[i];
      nrm[i] = -nrm[i];
    }
    return { pos, nrm, uv: m.uv, idx: turned(m.idx) };
  });
}

export function fetusModel(pose: FetusPose3, _o: FetusOpts = {}, pre = '') {
  const g = geoOf(FETUS3), [i, k] = ageAt(pose.week), w = pose.week;
  const items: Item3[] = [], s = pose.size;
  const matrix = new Float32Array([s, 0, 0, 0, 0, s, 0, 0, 0, 0, s, 0, 0, 0, 0, 1]);
  // Thin and reddish until the fat comes, then pink and pale.
  const red = ss(15, 21, w) * (1 - ss(27, 36, w));
  const skin = mixHex(mixHex(EC5.skin, '#f3cdbf', ss(28, 38, w)), '#df9488', 0.45 * red), deep = mixHex(skin, '#7a2a2c', 0.45);
  const glass = lerp(1, 0.3, pose.glass);
  const base = { tissue: 'skin' as const, calm: true, outline: false, matrix, color: skin, deep, opacity: glass };
  const age = (key: string, e: Grown) => blendOf(`${pre}${key}-${i}`, e.mesh, [[e.at[i], 1 - k], [e.at[i + 1], k]]);
  const all = ['fetua'];
  // From the 5th month the skin stands for the fat under it, and lights as one.
  const fat = w > 20.2 ? 'gantz-metaketa' : undefined;
  items.push({ key: `${pre}ft-skin`, id: fat, mesh: age('skin', g.body.skin), groups: all, ground: !fat, ...base });
  items.push({ key: `${pre}ft-nose`, id: 'sudurra', mesh: age('nose', g.body.nose), groups: fat ? [...all, fat] : all, ...base });
  const q = (x: number) => Math.round(x * 60) / 60;
  // The right limbs never lie exactly as the left ones.
  const sides = [['l', q(pose.kick), q(pose.arm), false], ['r', q(0.34 - 0.24 * pose.kick), q(0.3 - 0.2 * pose.arm), true]] as const;
  const jointed = (key: string, e: Jointed, o: number, flip: boolean) =>
    blendOf(`${pre}${key}-${i}`, e.mesh, [[e.at[i][0], (1 - k) * (1 - o)], [e.at[i][1], (1 - k) * o], [e.at[i + 1][0], k * (1 - o)], [e.at[i + 1][1], k * o]], flip);
  for (const [n, leg, arm, flip] of sides)
    for (const [part, L, o] of [['arm', g.arm, arm], ['leg', g.leg, leg]] as const) {
      for (const [id, e] of Object.entries(L)) {
        const own = pose.act ? 'aktibitate-muskularra' : (fat ?? (id === 'besoa' || id === 'izterra' ? id : undefined));
        items.push({ key: `${pre}ft-${part}-${n}-${id}`, id: own, mesh: jointed(`${part}${n}${id}`, e, o, flip), groups: all, ...base });
      }
      if (pose.glass > 0.02) items.push({ key: `${pre}ft-bone-${part}-${n}`, id: 'hezurtzapen-zentroak', mesh: jointed(`bone${part}${n}`, g.bones[part], o, flip), color: '#fff1d6', deep: '#c99a62', tissue: 'cartilage', matrix, show: pose.glass, groups: all, outline: false });
    }
  const small = (key: string, id: string | undefined, color: string, x: Partial<Item3> = {}) => {
    if ((x.show ?? 1) > 0.01) items.push({ key: `${pre}ft-${key}`, id, mesh: age(key, g.on[key]), color, deep: mixHex(color, '#5c1f22', 0.5), tissue: 'mesenchyme', calm: true, groups: all, outline: false, matrix, opacity: glass, ...x });
  };
  small('lid', 'begia', mixHex(skin, '#ffffff', 0.1), { tissue: 'skin', groups: fat ? [...all, fat] : all });
  small('lash', 'begia', '#7a3a38');
  small('lips', undefined, mixHex(skin, '#d07a74', 0.3), { tissue: 'skin', groups: fat ? [...all, fat] : all });
  small('ear', 'belarriaren-pabiloia', mixHex(skin, '#ffffff', 0.06), { tissue: 'skin', deep, groups: fat ? [...all, fat] : all });
  small('bowl', 'belarriaren-pabiloia', mixHex(skin, '#6d2528', 0.45));
  small('nostril', 'sudurra', '#7b3436');
  small('cord', 'zilborrestea', '#f0dccb', { opacity: 1, deep: '#a98a78' });
  small('cordv', 'zilborrestea', EC5.vein, { tissue: 'vessel', opacity: 1 });
  small('corda', 'zilborrestea', EC5.artery, { tissue: 'vessel', opacity: 1 });
  const her = w < 12.5 ? pose.hernia : 0;
  small('loops', 'heste-lakioak', '#d9776f', { show: her, opacity: 1 });
  small('swell', 'zilbor-ernia-fisiologikoa', '#f0dccb', { show: her, opacity: 0.45 });
  small('genital', 'kanpoko-genitalak', mixHex(skin, '#d98a80', 0.25), { tissue: 'skin', show: ss(10, 11.5, w) });
  small('hair', 'buruko-ilea', mixHex('#7a4a35', '#4a2c22', ss(24, 38, w)), { show: ss(17, 20, w) });
  small('brow', 'bekainak', '#6d4031', { show: ss(17, 20, w) });
  small('lanugo', 'lanugoa', '#fff0dc', { show: ss(16, 19.5, w) * (1 - 0.75 * ss(32, 37, w)) });
  small('vernix', 'vernix-caseosa', '#fbf7f0', { show: ss(30, 34, w), opacity: 0.62, deep: '#d9c9be' });
  small('skull', 'hezurtzapen-zentroak', '#fff1d6', { show: pose.glass, opacity: 1, deep: '#c99a62' });

  const pts: Record<string, V3> = {};
  for (const id of Object.keys(g.pts[0])) pts[id] = mul(mix3(g.pts[i][id], g.pts[i + 1][id], k), s);
  for (const [P, o] of [[g.limbPts.arm, pose.arm], [g.limbPts.leg, pose.kick]] as const)
    for (const id of Object.keys(P[0][0])) pts[id] = mul(mix3(mix3(P[i][0][id], P[i][1][id], o), mix3(P[i + 1][0][id], P[i + 1][1][id], o), k), s);
  if (pose.rule > 0.01) {
    const a = mix3(g.pts[i].erpina, g.pts[i + 1].erpina, k)[1], b = mix3(g.pts[i].ipurdia, g.pts[i + 1].ipurdia, k)[1], z = lerp(g.pts[i].bizkarra[2], g.pts[i + 1].bizkarra[2], k);
    const rod = (p: V3, q: V3, r = 0.028) => tube([p, mix3(p, q, 0.5), q], { radius: () => r, ref: [1, 0.2, 0], sides: 10, capStart: true, capEnd: true });
    const mesh = cachedMesh(`w5f-${pre}rule`, [i, k], () => merge([rod([0, a, z], [0, b, z]), ...[a, b].map((y) => rod([0, y, z - 0.14], [0, y, z + 0.3]))]));
    items.push({ key: `${pre}ft-rule`, id: 'luzera-zefalokaudala', mesh, color: '#ffb86b', deep: '#c9782c', tissue: 'cartilage', matrix, show: pose.rule, calm: true, outline: false });
  }
  pts['hezurtzapen-zentroak'] = pts.femurra;
  pts['aktibitate-muskularra'] = pts.oina;
  return { items, pts };
}

// ———————————————————————————— the row of the notes' figure: A 9, B 12, C 20, D 28, E 38 weeks, to one scale ————————————————————————————

export interface RowPose {
  /** How many of the five have joined the row. */
  count: number;
}
/** Week, length in cm, place along the row (the first on the viewer's left). */
export const ROW = [['A', 9, 5, 6.15], ['B', 12, 8, 4.75], ['C', 20, 15, 2.75], ['D', 28, 27, -0.5], ['E', 38, 36, -5]] as const;
export function fetusRow(pose: RowPose) {
  const items: Item3[] = [], pts: Record<string, V3> = {};
  ROW.forEach(([tag, week, cm, z], i) => {
    const show = ss(0, 1, pose.count - i), size = cm / 36;
    if (show < 0.01) return;
    const one = fetusModel({ ...FP0, week, size, hernia: week < 12 ? 1 : 0 }, {}, tag), y = -one.pts.ipurdia[1] - 3.1 - 0.4 * (1 - show);
    const matrix = new Float32Array([size, 0, 0, 0, 0, size, 0, 0, 0, 0, size, 0, 0, y, z, 1]);
    // The fine down is lost at this distance.
    for (const it of one.items) if (it.id !== 'lanugoa') items.push({ ...it, matrix, show: (it.show ?? 1) * show });
    pts[tag] = [0, -3.1, z];
  });
  return { items, pts };
}
