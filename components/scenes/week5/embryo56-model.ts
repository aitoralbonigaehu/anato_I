import { mixHex } from '@/components/scenes/week10/model3d';
import { rand } from '@/components/kit';
import { add, cross, dot, mul, norm, sub, type V3 } from '@/lib/three-d/math';
import { blob, curve3, merge, tube, type Mesh } from '@/lib/three-d/mesh';
import { geoOf, geoSlot } from '@/lib/three-d/offthread';
import type { Item3 } from '@/lib/three-d/scene';
import { ellipsoid, mirrorX, partition, smin, surfaceAlong, surfaceMesh, type SDF } from '@/lib/three-d/sdf';
import { EC5, between, both, cone, cushion, disc, lineOn, ringOn, rope, settle, type P2 } from './embryo28-model';

/**
 * The embryo of days 42, 48 and 56 in 3D, traced from the three figures of the notes (their drawings, 900 px high,
 * give every number here). One skin and one arm and leg run through the three days: each point belongs to the parts
 * of the body it lies on (head, trunk, bones of the limb) and goes where they go.
 *
 * Frame, as embryo28-model: x to the embryo's left, y up (cranial), z ventral.
 */

export interface E56Pose {
  /** 0 = day 42, 1 = day 48, 2 = day 56. */
  day: number;
}
export const E56P0: E56Pose = { day: 0 };
export interface E56Opts {
  dim?: { ids: readonly string[]; k: number } | null;
}

const PI = Math.PI;
const U = 125;
type Day = 0 | 1 | 2;
const DAYS = [0, 1, 2] as const;
/** The figure's middle, per day. */
const MID = [[430, 435], [350, 440], [400, 450]] as const;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const mix3 = (a: V3, b: V3, k: number): V3 => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
const ss = (a: number, b: number, x: number) => {
  const u = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return u * u * (3 - 2 * u);
};
const to3 = (d: Day, p: P2, x = 0): V3 => [x / U, (MID[d][1] - p[1]) / U, (MID[d][0] - p[0]) / U];

/** cx, cy, rx, ry, turn (degrees, as on the page), half-width. */
type Ell = readonly [number, number, number, number, number, number];
const HEAD: Record<string, readonly [Ell, Ell, Ell]> = {
  fore: [[190, 310, 140, 170, -22, 150], [205, 205, 150, 178, -8, 168], [262, 192, 172, 158, -12, 178]],
  mid: [[330, 235, 190, 140, -10, 158], [330, 190, 180, 160, 12, 168], [370, 190, 172, 160, 16, 176]],
  hind: [[500, 200, 185, 160, 14, 146], [430, 235, 138, 145, 25, 140], [460, 265, 135, 150, 25, 140]],
  face: [[278, 430, 122, 96, 28, 112], [262, 345, 135, 80, 14, 112], [325, 345, 120, 88, 18, 116]],
  nose: [[345, 440, 48, 52, 20, 62], [292, 405, 44, 34, 10, 46], [297, 418, 30, 30, 10, 34]],
  jaw: [[425, 372, 66, 46, -36, 96], [345, 400, 72, 42, -8, 84], [362, 428, 70, 38, -10, 76]],
  heart: [[480, 470, 92, 112, 4, 140], [395, 490, 92, 80, 0, 112], [440, 510, 96, 84, 0, 118]],
  liver: [[385, 600, 132, 92, 4, 122], [385, 605, 116, 108, 0, 128], [425, 640, 118, 118, 0, 134]],
};
/** The trunk's axis: x, y, radius. */
const AXIS: readonly [P2[], P2[], P2[]] = [
  [[560, 275, 132], [600, 390, 144], [602, 500, 142], [578, 615, 130], [538, 708, 106], [480, 762, 70], [415, 792, 34]],
  [[445, 300, 112], [472, 400, 128], [466, 500, 138], [458, 600, 142], [450, 690, 130], [432, 765, 84], [405, 806, 40]],
  [[482, 330, 120], [502, 430, 140], [502, 530, 143], [482, 630, 144], [452, 722, 126], [420, 792, 84], [400, 832, 44]],
];
/** A limb: root, middle joint, distal joint, plate centre (x, y, lateral), radii at the joints, the plate (along, across, thick), digits. */
interface LimbKey { j: readonly [P2, P2, P2, P2]; r: readonly [number, number, number]; plate: readonly [number, number, number]; aim: number; fan: number; len: number; dr: number; web: number }
const ARM: readonly [LimbKey, LimbKey, LimbKey] = [
  { j: [[610, 385, 128], [592, 425, 168], [578, 462, 178], [570, 494, 180]], r: [48, 46, 44], plate: [56, 60, 24], aim: 112, fan: 24, len: 42, dr: 9, web: 1 },
  { j: [[500, 455, 112], [432, 506, 162], [352, 500, 138], [306, 486, 120]], r: [40, 34, 27], plate: [38, 40, 17], aim: 184, fan: 25, len: 49, dr: 10.5, web: 0.4 },
  { j: [[532, 428, 122], [452, 528, 172], [338, 480, 138], [298, 492, 118]], r: [40, 34, 21], plate: [32, 28, 14], aim: 142, fan: 17, len: 60, dr: 8.6, web: 0 },
];
const LEG: readonly [LimbKey, LimbKey, LimbKey] = [
  { j: [[545, 722, 74], [496, 738, 112], [448, 752, 118], [402, 768, 116]], r: [52, 48, 42], plate: [56, 48, 24], aim: 172, fan: 20, len: 42, dr: 8, web: 1 },
  { j: [[445, 735, 84], [362, 738, 132], [312, 768, 128], [282, 794, 120]], r: [50, 42, 32], plate: [42, 40, 18], aim: 145, fan: 24, len: 46, dr: 9.5, web: 0.7 },
  { j: [[440, 770, 84], [292, 768, 150], [216, 796, 138], [172, 800, 130]], r: [54, 38, 23], plate: [38, 27, 16], aim: 183, fan: 14, len: 55, dr: 7.6, web: 0.1 },
];
/** Points of the face and head on the page. */
const SPOT = {
  eye: [[305, 380], [245, 364], [314, 375]],
  ear: [[440, 305], [367, 336], [448, 284]],
  nostril: [[362, 436], [280, 412], [289, 428]],
} as const;

// ———————————————————————————— parts that move: where a point goes when its part does ————————————————————————————

interface Bone { c: V3; ax: [V3, V3, V3]; r: V3 }
const move = (a: Bone, b: Bone, p: V3): V3 => {
  const q = sub(p, a.c);
  let o = b.c;
  for (let i = 0; i < 3; i++) o = add(o, mul(b.ax[i], (dot(q, a.ax[i]) / a.r[i]) * b.r[i]));
  return o;
};
interface Solid { field: SDF; bones: { bone: Bone; near: SDF }[] }

/** Carries a mesh made on one day to another: skinned by its parts, then set on the other day's skin. */
function carry(m: { pos: Float32Array }, from: Solid, to: Solid): { pos: Float32Array; nrm: Float32Array } {
  const pos = new Float32Array(m.pos.length), nrm = new Float32Array(m.pos.length);
  for (let i = 0; i < pos.length; i += 3) {
    const q: V3 = [m.pos[i], m.pos[i + 1], m.pos[i + 2]], s = Math.sign(q[0]) || 1, h: V3 = [q[0] * s, q[1], q[2]];
    let W = 0, p: V3 = [0, 0, 0];
    from.bones.forEach(({ bone, near }, j) => {
      const w = 1 / (0.07 + Math.max(0, near(...h))) ** 3;
      W += w;
      p = add(p, mul(move(bone, to.bones[j].bone, h), w));
    });
    p = mul(p, 1 / W);
    const on = settle(to.field, p);
    pos.set([on.p[0] * s, on.p[1], on.p[2]], i);
    nrm.set([on.n[0] * s, on.n[1], on.n[2]], i);
  }
  return { pos, nrm };
}

function bodyOf(d: Day): Solid & { side: (p: P2) => { p: V3; n: V3 }; part: Record<string, SDF> } {
  const bones: Solid['bones'] = [];
  const part: Record<string, SDF> = {};
  for (const [k, e] of Object.entries(HEAD)) {
    const [x, y, rx, ry, turn, w] = e[d], a = (turn * PI) / 180, c = Math.cos(a), s = Math.sin(a);
    const bone: Bone = { c: to3(d, [x, y]), ax: [[1, 0, 0], [0, -s, -c], [0, -c, s]], r: [w / U, rx / U, ry / U] };
    part[k] = ellipsoid(bone.c, bone.r, bone.ax);
    bones.push({ bone, near: part[k] });
  }
  const ax = AXIS[d].map((p) => ({ p: to3(d, p), r: p[2] / U }));
  const W = 1.1;
  const caps = ax.slice(1).map((a, i) => cone(ax[i].p, a.p, ax[i].r, a.r));
  ax.slice(1).forEach((a, i) => {
    const c = mix3(ax[i].p, a.p, 0.5), t = norm(sub(a.p, ax[i].p)), r = (a.r + ax[i].r) / 2;
    bones.push({ bone: { c, ax: [[1, 0, 0], t, cross([1, 0, 0], t)], r: [r / W, Math.hypot(...sub(a.p, ax[i].p)) / 2, r] }, near: (x, y, z) => caps[i](x * W, y, z) });
  });
  // The skin follows the same axis, rounded.
  const fine = curve3(ax.map((a) => a.p), 22), rs = curve3(ax.map((a) => [a.r, 0, 0] as V3), 22).map((q) => q[0]);
  const trunk = rope(fine, rs, 0.03);
  const { fore, mid, hind, face, nose, jaw, heart, liver } = part;
  const field: SDF = (x, y, z) => {
    const t = trunk(x * W, y, z);
    let h = smin(smin(fore(x, y, z), mid(x, y, z), 0.35), hind(x, y, z), 0.4);
    h = smin(h, face(x, y, z), 0.3);
    h = smin(h, nose(x, y, z), 0.14);
    h = smin(h, jaw(x, y, z), 0.12);
    let b = smin(t, liver(x, y, z), 0.3);
    b = smin(b, heart(x, y, z), d ? 0.3 : 0.12);
    // The head joins the trunk at the nape; under the face a crease stays.
    b = smin(h, b, lerp(0.1, 0.4, ss(-0.4, -1.3, z)));
    return b;
  };
  return { field, bones, part, side: (p) => surfaceAlong(field, to3(d, p), [1, 0, 0], 3) };
}

const DIGITS = [0, 1, 2, 3, 4] as const;
function limbOf(K: readonly [LimbKey, LimbKey, LimbKey], d: Day): Solid & { j: V3[]; tips: V3[]; gaps: V3[]; plate: Bone } {
  const k = K[d];
  const j = k.j.map((p) => to3(d, p, p[2]));
  const r = k.r.map((v) => v / U);
  const dir = (deg: number): V3 => { const a = (deg * PI) / 180; return [0, -Math.sin(a), -Math.cos(a)]; };
  // The plate lies against the body: seen flat from the side.
  const aim = norm(add(dir(k.aim), [-0.12, 0, 0])), n = norm(sub([1, 0, 0], mul(aim, aim[0]))), across = cross(n, aim);
  const plate: Bone = { c: j[3], ax: [aim, across, n], r: [k.plate[0] / U, k.plate[1] / U, k.plate[2] / U] };
  const tip = (i: number, f = 1): V3 => {
    const a = ((i - 2) * k.fan * PI) / 180, len = (k.len / U) * f * (i === 0 ? 0.86 : i === 4 ? 0.9 : i === 2 ? 1.05 : 1);
    return add(j[3], add(mul(aim, len * Math.cos(a)), mul(across, len * Math.sin(a))));
  };
  const tips = DIGITS.map((i) => tip(i)), gaps = [0.5, 1.5, 2.5, 3.5].map((i) => tip(i, lerp(0.72, 0.98, k.web)));
  const bones: Solid['bones'] = [];
  const seg = (a: V3, b: V3, ra: number, rb: number) => {
    const f = cone(a, b, ra, rb), t = norm(sub(b, a)), u = norm(sub(n, mul(t, dot(n, t))));
    bones.push({ bone: { c: mix3(a, b, 0.5), ax: [t, u, cross(t, u)], r: [Math.hypot(...sub(b, a)) / 2, (ra + rb) / 2, (ra + rb) / 2] }, near: f });
    return f;
  };
  const up = seg(j[0], j[1], r[0], r[1]), low = seg(j[1], j[2], r[1] * 0.96, r[2]), wrist = seg(j[2], j[3], r[2], Math.min(r[2], (k.plate[2] / U) * 1.3));
  const palm = ellipsoid(plate.c, plate.r, plate.ax);
  bones.push({ bone: plate, near: palm });
  const dg = DIGITS.map((i) => seg(mix3(j[3], tips[i], 0.3), tips[i], (k.dr * 1.08) / U, k.dr / U));
  const field: SDF = (x, y, z) => {
    let a = smin(up(x, y, z), low(x, y, z), 0.1);
    a = smin(a, wrist(x, y, z), 0.12);
    let h = palm(x, y, z);
    let f = 1e9;
    for (const g of dg) f = smin(f, g(x, y, z), 0.012 + 0.05 * k.web);
    h = smin(h, f, 0.05);
    return smin(a, h, 0.12);
  };
  return { field, bones, j, tips, gaps, plate };
}

// ———————————————————————————— built once ————————————————————————————

/** One span of days (42–48 from the mesh of day 42, 48–56 from that of day 56): the same points at its two ends. */
interface Ends { mesh: Mesh; at: [{ pos: Float32Array; nrm: Float32Array }, { pos: Float32Array; nrm: Float32Array }] }

/** Distal half of a section through the middle of the hand plate. Sample only
 * on the worker, keeping the wrist down even when the arm bends between days. */
function handSection({ field, plate, tips, gaps }: ReturnType<typeof limbOf>) {
  const [aim, across] = plate.ax;
  const local = (p: V3): [number, number] => [dot(sub(p, plate.c), across), dot(sub(p, plate.c), aim)];
  const edge = Array.from({ length: 81 }, (_, i) => {
    const theta = PI * (i / 80 - 0.5);
    const dir = add(mul(aim, Math.cos(theta)), mul(across, Math.sin(theta)));
    return local(surfaceAlong(field, plate.c, dir, 0.65).p);
  });
  return { edge, rays: tips.map(local), grooves: gaps.map(local) };
}

export function handDetail(day: number) {
  const [a, b] = geoOf(EMBRYO56).on;
  const k = Math.round(Math.max(0, Math.min(1, day)) * 80) / 80;
  const blend = (name: keyof ReturnType<typeof handSection>) => a.hand[name].map(([x, y], i) => {
    const [u, v] = b.hand[name][i];
    return [lerp(x, u, k), lerp(y, v, k)] as const;
  });
  return { edge: blend('edge'), rays: blend('rays'), grooves: blend('grooves'), depth: ss(0.5, 0.95, k) };
}
/** A limb, by its named stretches ('' = the rest). */
type Limb = [Record<string, Ends>, Record<string, Ends>];
const REG = ['nose', 'jaw', 'heart', 'liver', 'nape', 'skin'] as const;
type Reg = (typeof REG)[number];
export interface Embryo56 {
  body: [Record<Reg, Ends>, Record<Reg, Ends>];
  arm: Limb;
  leg: Limb;
  /** What lies on the skin, per day. */
  on: { mesh: Record<string, Mesh>; pts: Record<string, V3>; hand: ReturnType<typeof handSection> }[];
}

const both2 = (m: Mesh): Mesh => merge([m, mirrorX(m)]);
const join = (a: { pos: Float32Array; nrm: Float32Array }) => {
  // The same part on the right side.
  const pos = new Float32Array(a.pos.length * 2), nrm = new Float32Array(a.pos.length * 2);
  for (const [s, o] of [[1, 0], [-1, a.pos.length]] as const)
    for (let i = 0; i < a.pos.length; i++) {
      pos[o + i] = a.pos[i] * (i % 3 === 0 ? s : 1);
      nrm[o + i] = a.nrm[i] * (i % 3 === 0 ? s : 1);
    }
  return { pos, nrm };
};

function build(): Embryo56 {
  const B = DAYS.map(bodyOf), A = DAYS.map((d) => limbOf(ARM, d)), L = DAYS.map((d) => limbOf(LEG, d));
  const span = (m: Mesh, S: Solid[], made: 0 | 2): Ends => {
    const o = carry(m, S[made], S[1]);
    return { mesh: m, at: made ? [o, m] : [m, o] };
  };
  const bodySpan = (d: 0 | 2): Record<Reg, Ends> => {
    const f = B[d].part, napeC = to3(d, ([[665, 235], null, [590, 300]] as const)[d]!), front = to3(d, [HEAD.nose[d][0] + 15, 0])[2];
    const own: Record<Exclude<Reg, 'skin'>, (p: V3) => boolean> = {
      nose: (p) => f.nose(...p) < 0.035 && p[2] > front,
      jaw: (p) => f.jaw(...p) < 0.03,
      heart: (p) => f.heart(...p) < (d ? 0.06 : 0.03),
      liver: (p) => f.liver(...p) < 0.03,
      nape: (p) => Math.hypot((p[1] - napeC[1]) / 0.42, (p[2] - napeC[2]) / 0.42, p[0] / 0.9) < 1,
    };
    const body = {} as Record<Reg, Ends>;
    let rest = surfaceMesh(B[d].field, [-1.75, -3.75, -2.75], [1.75, 3.75, 3.35], 0.066);
    for (const k of REG) {
      if (k === 'skin') body.skin = span(rest, B, d);
      else {
        const [mine, others] = partition(rest, own[k]);
        body[k] = span(mine, B, d);
        rest = others;
      }
    }
    return body;
  };
  type Own = [string, (p: V3) => boolean][];
  const limb = (S: ReturnType<typeof limbOf>[], own: (S: ReturnType<typeof limbOf>, d: 0 | 2) => Own) => ([0, 2] as const).map((d) => {
    const q = [...S[d].j, ...S[d].tips], pad = 0.52;
    const lo = [0, 1, 2].map((i) => Math.min(...q.map((p) => p[i])) - pad) as unknown as V3, hi = [0, 1, 2].map((i) => Math.max(...q.map((p) => p[i])) + pad) as unknown as V3;
    const out: Record<string, Ends> = {};
    let rest = surfaceMesh(S[d].field, lo, hi, 0.034);
    for (const [id, f] of [...own(S[d], d), ['', () => true]] as Own) {
      const [mine, others] = partition(rest, f);
      const e = span(mine, S, d);
      out[id] = { mesh: both2(e.mesh), at: [join(e.at[0]), join(e.at[1])] };
      rest = others;
    }
    return out;
  }) as Limb;
  const ball = (c: V3, r: number) => (p: V3) => Math.hypot(...sub(p, c)) < r;
  /** Beyond the point f of the way from a to b. */
  const past = (a: V3, b: V3, f: number) => (p: V3) => dot(sub(p, mix3(a, b, f)), norm(sub(b, a))) > 0;
  const arm = limb(A, ({ j }, d) => d
    ? [['eskumuturra', ball(j[2], 0.24)], ['ukondoa', ball(j[1], 0.4)], ['esku-plaka', past(j[2], j[3], 0)], ['sorbalda', (p) => !past(j[0], j[1], 0.36)(p)], ['besoa', (p) => !past(j[0], j[1], 1)(p)]]
    : [['esku-plaka', past(j[2], j[3], 0.1)], ['eskumuturra', past(j[1], j[2], 0.55)]]);
  const leg = limb(L, ({ j, plate }, d) => d
    ? [['belauna', ball(j[1], 0.42)], ['behatzak', past(j[3], add(j[3], plate.ax[0]), 0.16)], ['oinzola', (p) => past(j[2], j[3], -0.2)(p) && p[1] < mix3(j[2], j[3], 0.6)[1] - 0.02]]
    : [['oin-plaka', past(j[2], j[3], 0.1)]]);
  return { body: [bodySpan(0), bodySpan(2)], arm, leg, on: DAYS.map((d) => detail(d, B[d], A[d], L[d])) };
}

function detail(d: Day, B: ReturnType<typeof bodyOf>, A: ReturnType<typeof limbOf>, L: ReturnType<typeof limbOf>) {
  const eye = B.side(SPOT.eye[d]), ear = B.side(SPOT.ear[d]), nos = B.side(SPOT.nostril[d]);
  const px = (p: P2, a: number, r: number): P2 => [p[0] + r * Math.cos((a * PI) / 180), p[1] + r * Math.sin((a * PI) / 180)];
  const R = [17, 16, 12][d] / U;
  // The eyelid: a fold over the upper half of the eye, then (day 56) down over it.
  const lidPts = (deg: number[], r: number): P2[] => deg.map((a) => px(SPOT.eye[d], a, r));
  const lid = lineOn(B, lidPts([160, 200, 235, 270, 305, 340, 380], [22, 21, 15][d]), [0.045, 0.055, 0.075][d], 0, 26);
  // The ear: six swellings round the opening, then one rim.
  const hill = merge([-150, -90, -35, 30, 90, 150].map((a, i) => {
    const q = B.side(px(SPOT.ear[d], a, [30, 24, 18][d]));
    return both((m) => blob({ center: m(add(q.p, mul(q.n, -0.02))), radii: [0.1, 0.105 + 0.02 * (i % 2), 0.1], rings: 9, sides: 12 }));
  }));
  const rim = lineOn(B, [-130, -85, -40, 5, 50, 95, 125].map((a) => px([SPOT.ear[d][0] + 3, SPOT.ear[d][1]], a, [26, 27, 25][d])), [0.05, 0.06, 0.075][d], 0.015, 26);
  const groove = lineOn(B, [0, 0.33, 0.66, 1].map((u) => [lerp(SPOT.eye[d][0] + 20, SPOT.nostril[d][0] - 6, u), lerp(SPOT.eye[d][1] + 16, SPOT.nostril[d][1] - 8, u) + 5 * Math.sin(u * PI)]), 0.024, 0.004, 14);
  // The mouth's slit between nose and jaw.
  const M0: P2 = ([[386, 420], [318, 424], [318, 440]] as const)[d], M1: P2 = ([[392, 470], [292, 432], [294, 448]] as const)[d];
  const mouth = lineOn(B, [M0, [(M0[0] + M1[0]) / 2, (M0[1] + M1[1]) / 2 + 2], M1], 0.034, 0.004);
  // The vascular plexus of the scalp (day 56): branching vessels over the side of the head.
  const web: Mesh[] = [];
  const go = (p: P2, a: number, n: number, s: number) => {
    const pts: P2[] = [p];
    let q = p, b = a;
    for (let i = 0; i < 4; i++) {
      b += (rand(s * 7 + i) - 0.5) * 50;
      const r = px(q, b, 15);
      // Not over the edge of the head.
      if (B.side(r).n[0] < 0.42) break;
      q = r;
      pts.push(q);
    }
    if (pts.length < 3) return;
    web.push(lineOn(B, pts, 0.011 + 0.005 * n, 0.004, 12));
    if (n > 0) {
      go(q, b - 28 - 20 * rand(s), n - 1, s * 2 + 1);
      go(q, b + 24 + 20 * rand(s + 9), n - 1, s * 2 + 2);
    }
  };
  const top = ([[330, 200], [300, 190], [345, 205]] as const)[d];
  [195, 225, 255, 285, 315, 345].forEach((a, i) => go(px(top, a, 46), a, 2, i + 2));
  // Rays and the grooves between them, on both faces of the plates.
  const onPlate = (S: ReturnType<typeof limbOf>, ends: V3[], from: number, to: number, rad: number) => both2(merge(ends.map((e) => {
    const line = Array.from({ length: 7 }, (_, i) => {
      const q = mix3(S.j[3], e, lerp(from, to, i / 6)), s = surfaceAlong(S.field, q, S.plate.ax[2], 0.6);
      return add(s.p, mul(s.n, 0.002));
    });
    return tube(line, { radius: (u) => rad * (0.5 + 0.5 * Math.sin(PI * Math.min(0.95, Math.max(0.05, u)))), ref: S.plate.ax[2], sides: 8, capStart: true, capEnd: true });
  })));
  // The cord.
  const C = ([[[330, 622], [172, 612], 62], [[330, 722], [172, 748], 48], [[345, 700], [262, 606], 40]] as const)[d];
  const a = to3(d, C[0]), b = to3(d, C[1]), t = norm(sub(b, a)), r = C[2] / U, v = cross(t, [1, 0, 0]);
  const cut = (x: number, y: number) => add(b, add([x * r, 0, 0], mul(v, y * r)));
  const hole = (x: number, y: number, q: number) => cushion(cut(x, y), t, [1, 0, 0], q * r, q * r, 0.045, 18, 5, 2);

  const pts: Record<string, V3> = {};
  const put = (id: string, p: P2, lift = 0.01) => {
    const q = B.side(p);
    pts[id] = add(q.p, mul(q.n, lift));
  };
  const onLimb = (id: string, S: ReturnType<typeof limbOf>, p: V3, lift = 0.01) => {
    const q = surfaceAlong(S.field, p, [1, 0, 0], 0.8);
    pts[id] = add(q.p, mul(q.n, lift));
  };
  pts.begia = add(eye.p, mul(eye.n, 0.07));
  put('betazala', px(SPOT.eye[d], 270, [22, 21, 15][d]), 0.06);
  put('ildo-nasolakrimala', [(SPOT.eye[d][0] + SPOT.nostril[d][0]) / 2 + 7, (SPOT.eye[d][1] + SPOT.nostril[d][1]) / 2 + 9], 0.03);
  put('sudur-hobia', SPOT.nostril[d], 0.04);
  put('sudurra', ([[345, 440], [285, 400], [287, 412]] as const)[d]);
  put('ahoa', [(M0[0] + M1[0]) / 2, (M0[1] + M1[1]) / 2 + 2], 0.03);
  put('beheko-maxilarra', ([[425, 380], [348, 412], [368, 440]] as const)[d]);
  put('kanpoko-entzumenbidea', SPOT.ear[d], 0.04);
  put('belarriaren-goraguneak', px(SPOT.ear[d], -35, [30, 24, 18][d]), 0.1);
  put('belarriaren-pabiloia', px([SPOT.ear[d][0] + 3, SPOT.ear[d][1]], -10, [26, 27, 25][d]), 0.09);
  put('bihotz-goragunea', ([[462, 440], [392, 470], [430, 500]] as const)[d]);
  put('gibelaren-goragunea', ([[372, 600], [370, 612], [410, 650]] as const)[d]);
  put('lepoko-tolestura', ([[640, 250], [528, 235], [566, 296]] as const)[d]);
  put('sare-baskularra', px(top, 255, 62), 0.02);
  pts.zilborrestea = add(mix3(a, b, 0.75), [r * 0.94, 0, 0]);
  onLimb('esku-plaka', A, A.j[3]);
  onLimb('oin-plaka', L, L.j[3]);
  onLimb('hatzetako-izpiak', A, mix3(A.j[3], A.tips[2], 0.7), 0.02);
  onLimb('izpiarteko-ildoak', A, mix3(A.j[3], A.gaps[1], 0.86), 0.02);
  onLimb('sorbalda', A, mix3(A.j[0], A.j[1], 0.22));
  onLimb('besoa', A, mix3(A.j[0], A.j[1], 0.62));
  onLimb('ukondoa', A, A.j[1]);
  onLimb('eskumuturra', A, A.j[2]);
  onLimb('belauna', L, L.j[1]);
  onLimb('oinzola', L, add(mix3(L.j[2], L.j[3], 0.7), [0, -0.09, 0]));
  onLimb('behatzak', L, mix3(L.j[3], L.tips[1], 0.92));
  pts.erpina = surfaceAlong(B.field, to3(d, HEAD.mid[d]), [0, 1, 0], 4).p;
  pts.kokotsa = surfaceAlong(B.field, to3(d, HEAD.jaw[d]), [0, -1, 0.1], 0.6).p;
  pts.ipurdia = surfaceAlong(B.field, to3(d, AXIS[d][5]), [0, -1, 0], 3).p;

  return {
    hand: handSection(A),
    mesh: {
      eye: disc(eye, R * 1.05, 0.05),
      lens: disc({ p: add(eye.p, mul(eye.n, 0.03)), n: eye.n }, R * 0.5, 0.05),
      lidring: ringOn(eye, R * 1.12, 0.026),
      lid, hill, rim, groove, mouth,
      meatus: disc(ear, 0.07, 0.03, 0.085),
      nostril: disc(nos, 0.06, 0.03, 0.045),
      web: merge(web),
      rays: onPlate(A, A.tips, 0.3, 0.96, 0.03),
      toerays: onPlate(L, L.tips, 0.3, 0.96, 0.028),
      gaps: onPlate(A, A.gaps, 0.5, 1.02, 0.02),
      cord: tube(curve3([add(a, mul(t, -0.2)), mix3(a, b, 0.5), b], 18), { radius: (u) => r * (1.1 - 0.16 * ss(0, 0.6, u)), ref: [1, 0, 0], sides: 28, capStart: true }),
      'cord-cut': cushion(b, t, [1, 0, 0], r * 0.94, r * 0.94, 0.045, 28, 6, 2),
      'cord-v': hole(0, 0.36, 0.3),
      'cord-a': merge([hole(0.4, -0.28, 0.2), hole(-0.4, -0.28, 0.2)]),
    },
    pts,
  };
}
export const EMBRYO56 = geoSlot('embryo56', build);

export function embryo56Model(pose: E56Pose, _o: E56Opts = {}) {
  const day = Math.round(Math.max(0, Math.min(2, pose.day)) * 80) / 80;
  const i = day >= 1 ? 1 : 0, k = day - i;
  const g = geoOf(EMBRYO56);
  const items: Item3[] = [];
  const groups = ['enbrioia'];
  const run = (key: string, e: Ends) => (k < 0.001 && i === 0 ? e.mesh : between(`${key}-${i}`, e.at[0], i ? e.mesh : { ...e.mesh, ...e.at[1] }, k));
  const base = { tissue: 'skin' as const, calm: true, outline: false };
  const skin = (r: Reg, color: string, id?: string, x: Partial<Item3> = {}) => items.push({ key: `f-${r}`, id, mesh: run(`f-${r}`, g.body[i][r]), color, deep: mixHex(color, '#7a2a2c', 0.45), groups, ...base, ...x });
  skin('skin', EC5.skin, undefined, { ground: true });
  skin('nose', EC5.skin, 'sudurra');
  skin('jaw', EC5.skin, 'beheko-maxilarra');
  skin('heart', mixHex(mixHex(EC5.heart, EC5.skin, 0.45), EC5.skin, ss(0.1, 0.9, day)), 'bihotz-goragunea');
  skin('liver', EC5.skin, 'gibelaren-goragunea');
  skin('nape', EC5.skin, 'lepoko-tolestura');
  for (const [n, l] of [['arm', g.arm[i]], ['leg', g.leg[i]]] as const)
    for (const [id, e] of Object.entries(l)) items.push({ key: `${n}-${id}`, id: id || undefined, mesh: run(`${n}-${id}`, e), color: EC5.skin, deep: mixHex(EC5.skin, '#7a2a2c', 0.45), groups, ...base });

  const small = (key: string, id: string, color: string, show = 1, deep = mixHex(color, '#5c1f22', 0.5)) => {
    if (show > 0.01) items.push({ key, id, mesh: between(`${key}56-${i}`, g.on[i].mesh[key], g.on[i + 1].mesh[key], k), color, deep, tissue: 'mesenchyme', show, calm: true, groups, outline: false });
  };
  const auricle = ss(0.35, 0.9, day);
  small('eye', 'begia', '#3b2530');
  small('lens', 'begia', '#8d8794');
  small('lidring', 'betazala', EC5.bud);
  small('lid', 'betazala', EC5.bud);
  small('hill', 'belarriaren-goraguneak', EC5.plate, 1 - auricle);
  small('rim', 'belarriaren-pabiloia', EC5.bud, auricle);
  small('meatus', 'kanpoko-entzumenbidea', EC5.pit);
  small('nostril', 'sudur-hobia', EC5.pit);
  small('groove', 'ildo-nasolakrimala', '#b5675f', 1 - ss(0.7, 1.4, day));
  small('mouth', 'ahoa', '#a8565a');
  small('web', 'sare-baskularra', '#cf4a50', ss(1.5, 1.95, day));
  small('rays', 'hatzetako-izpiak', EC5.arch, 1 - ss(1.1, 1.6, day));
  small('toerays', 'hatzetako-izpiak', EC5.arch, ss(0.4, 0.9, day) * (1 - ss(1.1, 1.6, day)));
  small('gaps', 'izpiarteko-ildoak', EC5.groove, ss(0.5, 0.95, day) * (1 - ss(1.05, 1.5, day)));
  small('cord', 'zilborrestea', EC5.cord);
  small('cord-cut', 'zilborrestea', EC5.cut);
  small('cord-v', 'zilborrestea', EC5.vein);
  small('cord-a', 'zilborrestea', EC5.artery);

  const pts: Record<string, V3> = {};
  for (const id of Object.keys(g.on[2].pts)) pts[id] = mix3(g.on[i].pts[id], g.on[i + 1].pts[id], k);
  return { items, pts };
}
