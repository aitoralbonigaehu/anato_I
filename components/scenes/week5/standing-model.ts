import { rand } from '@/components/kit';
import { mixHex } from '@/components/scenes/week10/model3d';
import { add, cross, dot, mul, norm, sub, type V3 } from '@/lib/three-d/math';
import { blob, curve3, merge, tube, type Mesh } from '@/lib/three-d/mesh';
import { cachedMesh } from '@/lib/three-d/mesh-cache';
import { geoOf, geoSlot } from '@/lib/three-d/offthread';
import type { Item3 } from '@/lib/three-d/scene';
import { ellipsoid, mirrorX, partition, smin, surfaceAlong, surfaceMesh, type SDF } from '@/lib/three-d/sdf';
import { EC5, cone, cushion, settle } from './embryo28-model';
import { strands, type Root } from './fetus-model';

/**
 * The notes' figure of the body's proportions: 9, 12, 16 and 38 weeks standing side by side, drawn to one height on a
 * grid of quarters. Each body is traced from the figure (front view) and given its depth.
 *
 * Frame: x right on the page, y up, z to the viewer. Every body stands 6 high, from the vertex (y 3) to the heel (−3).
 */
export interface StandPose {
  /** Which of the four is spoken of (0–3, with halves for two of them); −1: all. */
  who: number;
  /** 0..1: the others step back. */
  one: number;
}
export const SP0: StandPose = { who: -1, one: 0 };
export interface StandOpts {
  dim?: { ids: readonly string[]; k: number } | null;
}

type P2 = readonly [number, number];
/** In the figure's pixels: x from the body's middle, y down the page (57 = vertex, 440 = heel). */
interface Trace {
  week: number;
  skull: readonly [number, number, number];
  jaw: readonly [number, number, number];
  /** The shoulders' height, then chest, belly and hips (height, half-width), and the neck's radius. */
  neck: number;
  chest: P2;
  belly: P2;
  hips: P2;
  arm: readonly [P2, P2, P2];
  ra: readonly [number, number, number];
  leg: readonly [P2, P2, P2];
  rl: readonly [number, number, number];
  eye: P2;
  nose: number;
  mouth: number;
  ear: number;
}
const TOP = 57, PX = 383 / 6;
const T4: Trace[] = [
  { week: 9, skull: [124, 65, 67], jaw: [194, 43, 43], neck: 27, chest: [272, 37], belly: [314, 35], hips: [350, 33], arm: [[38, 254], [53, 296], [52, 330]], ra: [12, 9.5, 7], leg: [[17, 362], [23, 400], [25, 428]], rl: [15, 11.5, 8], eye: [27, 172], nose: 192, mouth: 211, ear: 186 },
  { week: 12, skull: [110, 54, 53], jaw: [157, 35, 36], neck: 17, chest: [232, 36], belly: [274, 34], hips: [312, 31], arm: [[37, 214], [48, 263], [47, 301]], ra: [12, 9.5, 7], leg: [[16, 326], [20, 380], [21, 428]], rl: [16, 12, 8], eye: [23, 144], nose: 160, mouth: 173, ear: 155 },
  { week: 16, skull: [104, 46, 47], jaw: [142, 30, 30], neck: 16, chest: [212, 41], belly: [257, 37], hips: [301, 35], arm: [[43, 196], [56, 248], [54, 290]], ra: [13.5, 10.5, 7.5], leg: [[18, 314], [21, 374], [21, 428]], rl: [18, 13, 8.5], eye: [19, 128], nose: 142, mouth: 154, ear: 135 },
  { week: 38, skull: [91, 36, 34], jaw: [122, 28, 27], neck: 17, chest: [188, 43], belly: [234, 41], hips: [278, 39], arm: [[45, 172], [57, 222], [57, 262]], ra: [15.5, 13, 9.5], leg: [[20, 290], [22, 362], [20, 427]], rl: [22, 16, 10], eye: [14, 110], nose: 122, mouth: 133, ear: 114 },
];
/** Where each stands along the row. */
export const STAND_X = [-4.05, -1.4, 1.25, 3.85] as const;
export const STAND_WEEKS = T4.map((t) => t.week);
/** Share of the height that is head, as the traced chin gives it. */
export const HEAD_SHARE = T4.map((t) => (t.jaw[0] + t.jaw[2] - TOP) / 383);

const PI = Math.PI;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const mix3 = (a: V3, b: V3, k: number): V3 => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
const ss = (a: number, b: number, x: number) => {
  const u = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return u * u * (3 - 2 * u);
};
const Y = (y: number) => 3 - (y - TOP) / PX;

export interface Figure {
  head: Mesh;
  body: Mesh;
  hands: Mesh;
  feet: Mesh;
  ears: Mesh;
  lids: Mesh;
  lashes: Mesh;
  lips: Mesh;
  navel: Mesh;
  hair: Mesh | null;
  /** The chin's height, and where the names point. */
  chin: number;
  face: V3;
}

function figureOf(t: Trace): Figure {
  const r = (v: number) => v / PX;
  const two = (f: (m: (p: V3) => V3) => Mesh) => merge([f((p) => p), f((p) => [-p[0], p[1], p[2]])]);
  // ———— the head: skull, the back of it, forehead, face, cheeks, chin ————
  const [sy, sw, sh] = t.skull, [jy, jw, jh] = t.jaw;
  const skull = ellipsoid([0, Y(sy), -0.06], [r(sw), r(sh), r(sw * 1.14)]);
  const face = ellipsoid([0, Y(lerp(sy, jy, 0.62)), r(sw * 0.3)], [r(lerp(sw, jw, 0.55)), r((jy - sy) * 0.62 + jh * 0.35), r(sw * 0.74)]);
  const jaw = ellipsoid([0, Y(jy), r(sw * 0.24)], [r(jw), r(jh), r(sw * 0.62)]);
  const cheek = ellipsoid([r(jw * 0.5), Y(lerp(t.nose, t.mouth, 0.6)), r(sw * 0.52)], [r(jw * 0.44), r(jh * 0.48), r(sw * 0.28)]);
  const zF = r(sw * 0.24) + r(sw * 0.62);
  const noseC: V3 = [0, Y(t.nose), surfaceAlong((x, y, z) => smin(smin(skull(x, y, z), face(x, y, z), 0.2), jaw(x, y, z), 0.2), [0, Y(t.nose), 0], [0, 0, 1], 3).p[2]];
  const ns = r(lerp(jw, 30, 0.5));
  const nose = ellipsoid(add(noseC, [0, 0.01, 0.015]), [ns * 0.2, ns * 0.2, ns * 0.23]), bridge = cone(add(noseC, [0, ns * 0.42, -ns * 0.16]), noseC, ns * 0.1, ns * 0.15);
  const wing = ellipsoid(add(noseC, [ns * 0.17, -0.005, -0.02]), [ns * 0.11, ns * 0.11, ns * 0.13]);
  const chin = ellipsoid([0, Y(jy + jh * 0.72), zF * 0.84], [r(jw * 0.3), r(jh * 0.2), r(jh * 0.24)]);
  const head: SDF = (x, y, z) => {
    const X = Math.abs(x);
    let h = smin(skull(x, y, z), face(x, y, z), 0.22);
    h = smin(h, jaw(x, y, z), 0.24);
    h = smin(h, cheek(X, y, z), 0.14);
    h = smin(h, chin(x, y, z), 0.17);
    h = smin(h, bridge(x, y, z), 0.08);
    h = smin(h, nose(x, y, z), 0.045);
    return smin(h, wing(X, y, z), 0.03);
  };
  // ———— the arm, hanging ————
  const J = t.arm.map(([x, y], i): V3 => [r(x), Y(y), [-0.04, -0.06, 0.04][i]]), R = t.ra.map(r);
  const aim = norm(add(sub(J[2], J[1]), [-0.06, 0, 0.1])), across: V3 = norm(cross([1, 0, 0], aim)), flat = cross(aim, across), hs = R[2] * 1.5;
  const palmC = add(J[2], mul(aim, hs * 1.05)), palm = ellipsoid(palmC, [hs * 1.0, hs * 0.86, hs * 0.42], [aim, across, flat]);
  const upper = cone(J[0], J[1], R[0], R[1]), lower = cone(J[1], J[2], R[1] * 0.98, R[2]), full = ellipsoid(mix3(J[1], J[2], 0.28), [Math.abs(J[1][1] - J[2][1]) * 0.34, R[1] * 0.9, R[1] * 0.9], [norm(sub(J[2], J[1])), across, flat]);
  // The thumb lies in front.
  const s = Math.sign(across[2]) || 1;
  const wrist = mix3(J[1], J[2], 0.86);
  const limb: SDF = (x, y, z) => smin(smin(upper(x, y, z), lower(x, y, z), 0.09), full(x, y, z), 0.1);
  // ———— neck, trunk, arms to the wrist, legs to the ankle ————
  const [cy, cw] = t.chest, [by, bw] = t.belly, [hy, hw] = t.hips;
  const shY = t.arm[0][1];
  const neck = cone([0, Y(jy), -0.06], [0, Y(shY + 6), -0.06], r(t.neck), r(t.neck * 1.15));
  const yoke = cone([0, Y(shY + 1), -0.05], [r(t.arm[0][0] * 0.82), Y(shY + 5), -0.05], r(t.neck * 0.86), r(t.ra[0] * 1.02));
  const chest = ellipsoid([0, Y(cy), -0.02], [r(cw), r((by - shY) * 0.72), r(cw * 0.72)]);
  const belly = ellipsoid([0, Y(by), 0.07], [r(bw), r((hy - cy) * 0.5), r(bw * 0.86)]);
  const hips = ellipsoid([0, Y(hy), -0.02], [r(hw), r((hy - by) * 0.72), r(hw * 0.76)]);
  const L = t.leg.map(([x, y], i): V3 => [r(x), Y(y), [0, 0.05, -0.04][i]]);
  const thigh = cone(L[0], L[1], r(t.rl[0]), r(t.rl[1])), shin = cone(L[1], L[2], r(t.rl[1] * 0.94), r(t.rl[2]));
  const calf = ellipsoid(add(mix3(L[1], L[2], 0.3), [0, 0, -0.04]), [r(t.rl[1] * 0.98), Math.abs(L[1][1] - L[2][1]) * 0.36, r(t.rl[1] * 1.06)]);
  const rest: SDF = (x, y, z) => {
    const X = Math.abs(x);
    let b = smin(chest(x, y, z), belly(x, y, z), 0.26);
    b = smin(b, hips(x, y, z), 0.22);
    b = smin(b, yoke(X, y, z), 0.16);
    b = smin(b, neck(x, y, z), 0.12);
    // The legs part below the hips: one is never drawn into the other.
    const g = smin(smin(thigh(X, y, z), shin(X, y, z), 0.14), calf(X, y, z), 0.15);
    b = smin(b, g, 0.1);
    // The shoulder runs into the trunk; lower down the arm hangs free of it.
    return smin(b, dot([X - wrist[0], y - wrist[1], z - wrist[2]], aim) > 0.02 ? 9 : limb(X, y, z), lerp(0.02, 0.17, ss(J[0][1] - 0.55, J[0][1] - 0.1, y)));
  };
  const field: SDF = (x, y, z) => smin(head(x, y, z), rest(x, y, z), 0.09);
  const all = surfaceMesh(field, [-1.25, -2.98, -1.35], [1.25, 3.1, 1.45], 0.058);
  const [top, body] = partition(all, (p) => head(...p) < rest(...p));

  // ———— the hand and the foot, finer ————
  const digits = [0, 1, 2, 3, 4].map((i) => {
    const thumb = i === 0, a = thumb ? 0.85 : (1.6 - i + 0.9) * 0.13, d = norm(add(mul(aim, Math.cos(a)), mul(across, s * Math.sin(a))));
    const from = add(palmC, add(mul(aim, hs * (thumb ? -0.35 : 0.5)), mul(across, s * hs * (thumb ? 0.5 : (2.5 - i) * 0.4))));
    const len = hs * (thumb ? 0.95 : [0, 1.15, 1.3, 1.2, 0.95][i]);
    return cone(from, add(add(from, mul(d, len)), mul(flat, -0.02)), hs * 0.23, hs * 0.18);
  });
  const arm: SDF = (x, y, z) => {
    const a = limb(x, y, z);
    let h = 1e9;
    for (const f of digits) h = Math.min(h, f(x, y, z));
    h = smin(h, palm(x, y, z), 0.03);
    return smin(a, h, 0.07);
  };
  const handM = partition(surfaceMesh(arm, [J[2][0] - 0.45, palmC[1] - hs * 2.3, -0.5], [J[2][0] + 0.45, wrist[1] + 0.2, 0.6], 0.034), (p) => dot(sub(p, wrist), aim) > -0.03)[0];
  const A = L[2], f = r(t.rl[2]) * 1.0, out = 0.16;
  const dir: V3 = norm([out, -0.12, 1]), side: V3 = norm(cross([0, 1, 0], dir)), up = cross(dir, side);
  const sole = ellipsoid(add(A, add(mul(dir, f * 1.35), [0, -f * 0.75, 0])), [f * 2.1, f * 0.98, f * 0.62], [dir, side, up]), heel = ellipsoid(add(A, [0, -f * 0.72, -f * 0.35]), [f * 0.95, f * 0.75, f * 0.95]);
  const ankle = cone(add(A, [0, 0.14, 0]), add(A, mul(dir, f * 0.9)), f * 0.98, f * 0.72);
  const toes = [0, 1, 2, 3, 4].map((i) => ellipsoid(add(A, add(mul(dir, f * (3.25 - 0.17 * i * i * 0.5)), add(mul(side, f * (-0.66 + i * 0.36)), [0, -f * 1.02, 0]))), [f * (i ? 0.36 : 0.46), f * (i ? 0.22 : 0.3), f * (i ? 0.22 : 0.28)], [dir, side, up]));
  const foot: SDF = (x, y, z) => {
    let g = smin(smin(sole(x, y, z), heel(x, y, z), 0.06), ankle(x, y, z), 0.09), q = 1e9;
    for (const k of toes) q = Math.min(q, k(x, y, z));
    g = smin(g, q, 0.025);
    return g;
  };
  const footM = surfaceMesh(foot, [A[0] - 0.4, A[1] - 0.4, -0.45], [A[0] + 0.6, A[1] + 0.3, f * 4.4], 0.034);

  // ———— on the skin ————
  const front = (x: number, y: number) => surfaceAlong(field, [x, y, 0], [0, 0, 1], 3);
  const es = r(lerp(jw, 30, 0.6)) * 0.3, eye = front(r(t.eye[0]), Y(t.eye[1]));
  const lids = two((m) => cushion(m(add(eye.p, mul(eye.n, -0.03))), m(eye.n), norm(cross(m(eye.n), [0, 1, 0])), es, es * 0.62, 0.06, 22, 7, 2));
  const lashes = two((m) => {
    const a = norm(cross([0, 1, 0], eye.n)), v = cross(eye.n, a);
    return tube(curve3([-1, -0.5, 0, 0.5, 1].map((x) => {
      const yy = -es * (0.1 + 0.2 * (1 - x * x)), h = 0.06 * Math.sqrt(Math.max(0, 1 - (x * 0.93) ** 2 - (yy / (es * 0.62)) ** 2)) - 0.024;
      return m(add(eye.p, add(mul(a, x * es * 0.95), add(mul(v, yy), mul(eye.n, h)))));
    }), 14), { radius: (u) => 0.0125 * (0.4 + 0.6 * Math.sin(PI * Math.min(0.97, Math.max(0.03, u)))), ref: [0, 1, 0], sides: 6, capStart: true, capEnd: true });
  });
  const mw = r(lerp(jw, 28, 0.5)) * 0.36;
  const lip = (k: number) => tube(curve3(Array.from({ length: 11 }, (_, i): V3 => {
    const u = i / 5 - 1, dy = k > 0 ? 0.022 - 0.01 * Math.exp(-((u / 0.2) ** 2)) - 0.024 * u * u : -0.024 + 0.022 * u * u, q = front(u * mw, Y(t.mouth) + dy);
    return add(q.p, mul(q.n, 0.004));
  }), 28), { radius: (u) => (k > 0 ? 0.026 : 0.031) * (0.3 + 0.7 * Math.sin(PI * Math.min(0.97, Math.max(0.03, u)))), ref: [0, 1, 0], sides: 10, capStart: true, capEnd: true });
  const er = r(lerp(sw, 46, 0.4)) * 0.2, earAt = surfaceAlong(field, [0, Y(t.ear), -0.04], [1, 0, 0], 3).p;
  // The auricle: a thin shell off the side of the head, turned a little to the front, with its rolled rim.
  const tn: V3 = [0.62, 0, -0.785], nn: V3 = [0.785, 0, 0.62], ec = add(earAt, mul(tn, er * 0.3));
  const ears = two((m) => {
    const shell = cushion(m(add(ec, mul(nn, -0.02))), m(nn), [0, 1, 0], er * 1.02, er * 0.68, er * 0.26, 22, 7, 2), back = cushion(m(add(ec, mul(nn, -0.02))), m(mul(nn, -1)), [0, 1, 0], er * 1.02, er * 0.68, er * 0.2, 22, 7, 2);
    const rim = tube(curve3(Array.from({ length: 10 }, (_, i): V3 => {
      const q = lerp(1.05, -0.5, i / 9) * PI;
      return m(add(ec, add(mul(tn, er * 0.68 * Math.cos(q)), add([0, er * 1.02 * Math.sin(q), 0], mul(nn, er * 0.04)))));
    }), 30), { radius: (u) => er * 0.17 * (0.55 + 0.45 * Math.sin(PI * Math.min(0.95, Math.max(0.05, u)))), ref: [1, 0, 0], sides: 9, capStart: true, capEnd: true });
    return merge([shell, back, rim]);
  });
  const nv = front(0, Y(by + 8)), navel = cushion(nv.p, nv.n, [1, 0, 0], 0.07, 0.055, 0.03, 16, 5, 2);

  let hair: Mesh | null = null;
  if (t.week > 30) {
    const roots: Root[] = [], line = Y(t.eye[1]) + r(24), P = top.pos, N = top.nrm;
    for (let i = 0; i < P.length; i += 3) {
      const p: V3 = [P[i], P[i + 1], P[i + 2]];
      if (p[1] < lerp(line, Y(t.ear + 8), ss(0.35, -0.5, p[2]))) continue;
      const n = norm([N[i], N[i + 1], N[i + 2]]);
      for (let k = 0; k < 4; k++) {
        const j: V3 = [rand(i + k * 7) - 0.5, rand(i + 11 + k) - 0.5, rand(i + 23 + k) - 0.5], d = add(norm(sub(p, [0.08, 3.1, -0.25])), mul(j, 0.6));
        const q = settle(field, add(p, mul(j, 0.07)));
        roots.push({ p: q.p, n, d: norm(sub(d, mul(n, dot(d, n)))) });
      }
    }
    hair = strands(roots, (i) => 0.16 * (0.7 + 0.6 * rand(i + 3)), 0.0085, 0.95);
  }
  const fr = front(r(jw * 0.5), Y(lerp(sy, t.eye[1], 0.25)));
  return { head: top, body, hands: merge([handM, mirrorX(handM)]), feet: merge([footM, mirrorX(footM)]), ears, lids, lashes, lips: merge([lip(1), lip(-1)]), navel, hair, chin: Y(jy + jh), face: add(fr.p, mul(fr.n, 0.01)) };
}

export const STAND5 = geoSlot('stand5', () => T4.map(figureOf));

/** How much figure i is spoken of. */
export const spoken = (p: StandPose, i: number) => lerp(1, Math.max(0, 1 - Math.max(0, Math.abs(p.who - i) - 0.5) * 2), p.one);

export function standModel(pose: StandPose, _o: StandOpts = {}) {
  const items: Item3[] = [], pts: Record<string, V3> = {}, g = geoOf(STAND5);
  g.forEach((f, i) => {
    const week = STAND_WEEKS[i], x = STAND_X[i], on = spoken(pose, i);
    const matrix = new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, 0, 0, 1]);
    const fade = (c: string) => mixHex(c, '#5d5552', 0.42 * (1 - on));
    const skin = fade(mixHex(EC5.skin, '#f7d6c8', ss(12, 38, week)));
    const put = (key: string, id: string | undefined, mesh: Mesh | null, color: string, tissue: Item3['tissue'] = 'skin', more: Partial<Item3> = {}) => {
      if (mesh) items.push({ key: `st${i}-${key}`, id, mesh, color, deep: mixHex(color, '#6d2428', 0.45), tissue, calm: true, outline: false, matrix, ...more });
    };
    const head = 'buruaren-tamaina', tone = { color: fade(mixHex(EC5.skin, '#7a3a38', 0.85)) };
    put('head', head, f.head, skin);
    put('ears', head, f.ears, mixHex(skin, '#ffffff', 0.05));
    put('lids', head, f.lids, mixHex(skin, '#ffffff', 0.08));
    put('lashes', head, f.lashes, tone.color, 'mesenchyme');
    put('lips', head, f.lips, mixHex(skin, '#d07a74', 0.34 * (0.4 + 0.6 * on)));
    put('hair', head, f.hair, fade('#6b4433'), 'mesenchyme');
    put('body', undefined, f.body, skin, 'skin', { ground: true });
    put('hands', undefined, f.hands, skin, 'skin', { ground: true });
    put('feet', undefined, f.feet, skin, 'skin', { ground: true });
    put('navel', undefined, f.navel, mixHex(skin, '#b0605a', 0.3), 'skin', { ground: true });
    // The measure beside each: the head's share in amber, the rest pale.
    const rod = (a: number, b: number, rad: number) => tube([[0, a, 0], [0, (a + b) / 2, 0], [0, b, 0]], { radius: () => rad, ref: [1, 0, 0], sides: 10, capStart: true, capEnd: true });
    const tick = (y: number, rad: number) => tube([[-0.1, y, 0], [0, y, 0], [0.1, y, 0]], { radius: () => rad, ref: [0, 1, 0], sides: 8, capStart: true, capEnd: true });
    const at = new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x - 1.16, 0, 0, 1]);
    put('rule', 'vertex-orpo-luzera', cachedMesh(`w5s-rule${i}`, [], () => merge([rod(f.chin - 0.03, -3, 0.022), tick(-3, 0.022)])), fade('#efe6d8'), 'cartilage', { matrix: at });
    put('share', 'vertex-orpo-luzera', cachedMesh(`w5s-share${i}`, [], () => merge([rod(3, f.chin + 0.02, 0.042), tick(3, 0.03), tick(f.chin, 0.03)])), fade('#ffb86b'), 'cartilage', { matrix: at, groups: [head] });
    pts[`w${week}`] = [x, 3, 0];
    pts[`heel${week}`] = [x, -3.12, 0];
    pts[`face${week}`] = add(f.face, [x, 0, 0]);
    pts[`rule${week}`] = [x - 1.16, lerp(f.chin, -3, 0.55), 0.025];
  });
  // The grid of quarters, in the plane the bodies stand in: what it passes behind is nearer.
  const X0 = STAND_X[0] - 1.45, X1 = STAND_X[3] + 1.2;
  const bar = (a: V3, b: V3, r: number) => tube([a, mix3(a, b, 0.5), b], { radius: () => r, ref: [0.1, 0.2, 1], sides: 6, capStart: true, capEnd: true });
  items.push({
    key: 'st-grid', mesh: cachedMesh('w5s-grid', [], () => merge([3, 1.5, 0, -1.5, -3].map((y) => bar([X0, y, 0], [X1, y, 0], y === 3 || y === -3 ? 0.016 : 0.012)).concat([bar([X0, 3, 0], [X0, -3, 0], 0.016), bar([X1, 3, 0], [X1, -3, 0], 0.016)]))),
    color: '#b5aca0', deep: '#7d766d', tissue: 'cartilage', ground: true, calm: true, outline: false,
  });
  const who = pose.one > 0.5 ? [0, 1, 2, 3][Math.round(Math.max(0, Math.min(3, pose.who)))] : 0;
  pts['buruaren-tamaina'] = pts[`face${STAND_WEEKS[who]}`];
  pts['vertex-orpo-luzera'] = pts[`rule${STAND_WEEKS[who]}`];
  return { items, pts };
}
