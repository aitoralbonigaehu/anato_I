import { rand } from '@/components/kit';
import { mixHex } from '@/components/scenes/week10/model3d';
import { WC, finish, sheet } from '@/components/scenes/week6/womb-model';
import { add, cross, mul, norm, sub, type M4, type V3 } from '@/lib/three-d/math';
import { blob, curve3, merge, tube, type Mesh } from '@/lib/three-d/mesh';
import { cachedMesh } from '@/lib/three-d/mesh-cache';
import type { Item3 } from '@/lib/three-d/scene';
import { EC5 } from './embryo28-model';
import { FP0, fetusModel } from './fetus-model';

/**
 * Week 9, the notes' photograph: the chorionic sac opened, with the embryo taken out of it on the viewer's left and
 * still held by its cord. The sac starts whole; its front draws back like a lid, and the embryo is lifted out.
 *
 * Frame: x right, y up, z to the viewer. On the sac θ = 0 is the deepest point (where nothing is ever cut away) and
 * θ = π the middle of the front; φ runs round as on a clock face.
 */
export interface OpenPose {
  /** 0: whole, the embryo inside; 1: open, the embryo beside it. */
  out: number;
}
export const OP0: OpenPose = { out: 1 };
export interface OpenOpts {
  dim?: { ids: readonly string[]; k: number } | null;
}
/** The villi's green of topic 6, paled towards the photograph's white tufts; the chorion's inner face, cream. */
export const OC = { villus: '#c4ecd2', inner: '#ffeeda', outer: '#eac9b4', rim: '#fff3e4', yolk: WC.yolk, vein: EC5.vein, artery: EC5.artery, cord: '#f5e6d6' } as const;

const PI = Math.PI;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ss = (a: number, b: number, x: number) => {
  const u = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return u * u * (3 - 2 * u);
};
const CX = 0.95, WALL = 0.085;

interface Sac {
  /** A point `d` outside the inner face. */
  at: (th: number, ph: number, d?: number) => V3;
  /** Where the wall ends on this side. */
  edge: (ph: number) => number;
  /** The point of the inner face behind (x, y) of the page (from the sac's middle), `h` in front of it. */
  behind: (x: number, y: number, h?: number) => V3;
}
function sacOf(out: number): Sac {
  const r: V3 = [lerp(1.6, 1.8, out), lerp(2, 2.2, out), lerp(1.5, 0.95, out)];
  return {
    at: (th, ph, d = 0) => {
      // The wall is uneven, as a soft bag's.
      const w = 1 + 0.025 * Math.sin(3 * ph + 2 * th) * Math.sin(th) + 0.018 * Math.sin(5 * ph - th) * Math.sin(th) ** 2;
      return [CX + (r[0] * w + d) * Math.sin(th) * Math.cos(ph), (r[1] * w + d) * Math.sin(th) * Math.sin(ph), -(r[2] + d) * Math.cos(th)];
    },
    edge: (ph) => lerp(PI, 1.72 + 0.1 * Math.sin(3 * ph + 1) + 0.06 * Math.sin(7 * ph) + 0.035 * Math.sin(13 * ph + 2), out),
    behind: (x, y, h = 0) => [CX + x, y, -(r[2] - 0.01) * Math.sqrt(Math.max(0, 1 - (x / r[0]) ** 2 - (y / r[1]) ** 2)) + h],
  };
}

/** Villous tufts, made once: each a stem forking twice, in its own frame (along the wall, along the wall, outwards). */
interface Tufts { pos: Float32Array; of: Uint16Array; idx: Uint32Array; uv: Float32Array; roots: { th: number; ph: number; size: number }[] }
let TUFTS: Tufts | null = null;
function tufts(): Tufts {
  if (TUFTS) return TUFTS;
  const roots: Tufts['roots'] = [], meshes: Mesh[] = [], of: number[] = [];
  const twig = (a: V3, b: V3, r0: number, r1: number, bent = true) => tube(bent ? [a, add(mul(add(a, b), 0.5), [0.015, -0.01, 0.01]), b] : [a, b], { radius: (u) => lerp(r0, r1, u), ref: [0.3, 1, 0.2], sides: 4, capEnd: true });
  for (let row = 0; row < 11; row++) {
    const th0 = 0.62 + row * 0.235, n = Math.max(4, Math.round((row < 2 ? 12 : 22) * Math.sin(th0)));
    for (let i = 0; i < n; i++) {
      const s = row * 97 + i * 13 + 1, ph = ((i + (row % 2) / 2 + 0.5 * (rand(s) - 0.5)) / n) * 2 * PI, th = th0 + 0.09 * (rand(s + 1) - 0.5);
      // Longest in tufts above, below and on the side away from the embryo, as in the photograph.
      const long = Math.max(Math.exp(-(((ph - 1.35) / 0.45) ** 2)), Math.exp(-(((ph - 4.75) / 0.6) ** 2)), 0.65 * Math.exp(-((Math.min(ph, 2 * PI - ph) / 0.6) ** 2)));
      const t = roots.length, top: V3 = [0.09 * (rand(s + 2) - 0.5), 0.09 * (rand(s + 3) - 0.5), 0.17];
      roots.push({ th, ph, size: (0.72 + 0.5 * rand(s + 4)) * (1 + 0.95 * long) });
      const parts = [twig([0, 0, 0.008], top, 0.026, 0.02)];
      for (let j = 0; j < 3; j++) {
        const a = j * 2.2 + rand(s + 5) * 6, q = mul(top, 0.5 + 0.2 * j), l = 0.1 + 0.04 * rand(s + j + 9);
        const e: V3 = [q[0] + Math.cos(a) * l, q[1] + Math.sin(a) * l, q[2] + 0.11];
        parts.push(twig(q, e, 0.016, 0.014));
        for (const k of [-0.9, 0.8]) parts.push(twig(mul(add(q, mul(e, 2)), 1 / 3), add(e, [Math.cos(a + k) * 0.06, Math.sin(a + k) * 0.06, 0.05 + 0.03 * k]), 0.012, 0.014, false));
      }
      const m = merge(parts);
      meshes.push(m);
      for (let v = 0; v < m.pos.length / 3; v++) of.push(t);
    }
  }
  const m = merge(meshes);
  return (TUFTS = { pos: m.pos, of: new Uint16Array(of), idx: new Uint32Array(m.idx), uv: m.uv, roots });
}
function villi(S: Sac): Mesh {
  const T = tufts(), pos = new Float32Array(T.pos.length);
  const frame = T.roots.map((R) => {
    // A tuft goes with the wall it stands on, when the front is drawn back.
    const k = R.size * ss(0.02, 0.14, S.edge(R.ph) - R.th), e = 0.02;
    const o = S.at(R.th, R.ph, WALL), n = norm(cross(sub(S.at(R.th + e, R.ph, WALL), o), sub(S.at(R.th, R.ph + e, WALL), o))), a = norm(cross([0.2, 0.1, 1], n));
    // Out of the sac, whichever way the frame turned.
    const out = (o[0] - CX) * n[0] + o[1] * n[1] + o[2] * n[2] > 0 ? n : mul(n, -1);
    return { o, k, n: out, a, b: cross(out, a) };
  });
  for (let i = 0; i < T.of.length; i++) {
    const { o, k, n, a, b } = frame[T.of[i]], j = i * 3, x = T.pos[j] * k, y = T.pos[j + 1] * k, z = T.pos[j + 2] * k;
    for (let c = 0; c < 3; c++) pos[j + c] = o[c] + a[c] * x + b[c] * y + n[c] * z;
  }
  return finish(pos, T.idx, T.uv);
}

/** Where the cord reaches the wall, and the vessels that spread from it over the inner face (page places from the sac's middle). */
const ROOT: [number, number] = [-0.42, -0.02];
const VESSELS: { p: [number, number][]; r: number }[] = (() => {
  const out: { p: [number, number][]; r: number }[] = [];
  const go = (x: number, y: number, a: number, len: number, r: number, lvl: number, seed: number) => {
    const p: [number, number][] = [[x, y]];
    for (let i = 0; i < 5; i++) {
      a += (rand(seed * 7 + i) - 0.5) * 0.42;
      x += (Math.cos(a) * len) / 5;
      y += (Math.sin(a) * len) / 5;
      if ((x / 1.5) ** 2 + (y / 1.85) ** 2 > 1) break;
      p.push([x, y]);
    }
    if (p.length < 3) return;
    out.push({ p, r });
    if (lvl < 3) {
      go(x, y, a - 0.42, len * 0.68, r * 0.74, lvl + 1, seed * 2 + 1);
      go(x, y, a + 0.38, len * 0.74, r * 0.74, lvl + 1, seed * 2 + 2);
    }
  };
  for (const [i, [a, l]] of ([[1.45, 0.75], [0.78, 0.85], [0.22, 0.95], [-0.36, 0.9], [-0.98, 0.8], [-1.85, 0.6], [2.35, 0.55]] as const).entries()) go(ROOT[0], ROOT[1], a, l, 0.034, 0, i + 3);
  return out;
})();
const vessels = (S: Sac, side: number, k: number): Mesh =>
  merge(VESSELS.map(({ p, r }) => tube(curve3(p.map(([x, y], i): V3 => {
    const n = p[Math.min(p.length - 1, i + 1)], m = p[Math.max(0, i - 1)], l = Math.hypot(n[0] - m[0], n[1] - m[1]) || 1;
    return S.behind(x - ((n[1] - m[1]) / l) * side * r, y + ((n[0] - m[0]) / l) * side * r, 0.012);
  }), 8), { radius: (u) => r * k * (1 - 0.28 * u), ref: [0.2, 0.1, 1], sides: 6, capStart: true, capEnd: true })));

/** The fetus faces the sac: its belly to the right, seen from its right side. */
const K = 2.2 / 6.6;
const inPlace = (o: V3) => (p: V3): V3 => [o[0] + p[2] * K, o[1] + p[1] * K, o[2] - p[0] * K];

export function openedSacModel(pose: OpenPose, _o: OpenOpts = {}) {
  const out = Math.round(Math.max(0, Math.min(1, pose.out)) * 120) / 120, S = sacOf(ss(0, 0.6, out)), deps = [ss(0, 0.6, out)];
  const items: Item3[] = [], pts: Record<string, V3> = {};
  const push = (key: string, id: string | undefined, mesh: Mesh, color: string, tissue: Item3['tissue'], x: Partial<Item3> = {}) => items.push({ key: `o-${key}`, id, mesh, color, deep: mixHex(color, '#6d2a22', 0.42), tissue, outline: false, ...x });
  const made = (key: string, d: readonly number[], b: () => Mesh) => cachedMesh(`w5o-${key}`, d, b);

  // ———— the sac ————
  const end = 0.04;
  push('inner', 'korion-plaka', made('inner', deps, () => sheet(34, 72, (u, v) => { const ph = v * 2 * PI; return S.at(end * 0.02 + u * (S.edge(ph) - end * 0.02), ph); }, true)), OC.inner, 'membrane', { calm: true, deep: '#c98f62' });
  push('outer', 'korion-plaka', made('outer', deps, () => sheet(34, 72, (u, v) => { const ph = v * 2 * PI; return S.at(end * 0.02 + u * (S.edge(ph) - end * 0.02), ph, WALL); })), OC.outer, 'membrane', { calm: true });
  if (out > 0.01)
    push('rim', 'korion-plaka', made('rim', deps, () => sheet(6, 96, (u, v) => {
      // The edge, rounded over.
      const ph = v * 2 * PI, a = u * PI, e = S.edge(ph);
      return S.at(e + 0.03 * Math.sin(a), ph, (WALL * (1 - Math.cos(a))) / 2);
    }, true)), OC.rim, 'membrane', { deep: '#c98f62' });
  push('villi', 'biloxka-tertziarioa', made('villi', deps, () => villi(S)), OC.villus, 'epithelium', { deep: '#5f9a7c' });
  push('veins', 'korioneko-odol-hodiak', made('veins', deps, () => vessels(S, -0.7, 1)), OC.vein, 'vessel');
  push('arteries', 'korioneko-odol-hodiak', made('arteries', deps, () => vessels(S, 1.1, 0.62)), OC.artery, 'vessel');

  // ———— the embryo, lifted out to the left ————
  const m = ss(0.3, 1, out), q = 1 - m;
  const o: V3 = [0, 1, 2].map((c) => q * q * [CX + 0.12, -0.05, -0.1][c] + 2 * q * m * [-0.2, 0.15, 2.5][c] + m * m * [-2.35, 0.12, 0.5][c]) as unknown as V3;
  const put = inPlace(o), M: M4 = new Float32Array([0, 0, -K, 0, 0, K, 0, 0, K, 0, 0, 0, o[0], o[1], o[2], 1]);
  const body = fetusModel({ ...FP0, week: 9, hernia: 1 }, {}, 'o5');
  // The gut's loops stand well out of the belly, in the first stretch of the cord, as the photograph shows them.
  const swell = body.pts['zilbor-ernia-fisiologikoa'], loops: V3 = [0, swell[1], swell[2]], B1 = 1.12, b = put(add(loops, [0, 0.1, 0.46]));
  const G: M4 = new Float32Array([0, 0, -K * B1, 0, 0, K * B1, 0, 0, K * B1, 0, 0, 0, b[0] - loops[2] * K * B1, b[1] - loops[1] * K * B1, b[2], 1]);
  for (const it of body.items) {
    if (it.id === 'zilborrestea') continue;
    const gut = it.id === 'heste-lakioak' || it.id === 'zilbor-ernia-fisiologikoa';
    items.push({ ...it, id: gut ? 'heste-lakioak' : undefined, groups: gut ? undefined : ['fetua'], ground: !gut, matrix: gut ? G : M });
  }

  // ———— the cord: out of the belly, through the gut's swelling, over the edge and onto the wall ————
  const r = S.behind(ROOT[0], ROOT[1], -0.06), R = 0.085, swellR = swell[0] * K * B1;
  const line = curve3([
    add(b, [swellR * 0.55, 0, 0]), add(b, [swellR + 0.1, -0.03, 0.02]),
    [lerp(b[0] + 0.3, -1.02, m), lerp(b[1] + 0.34, -0.44, m), lerp(b[2] + 0.5, 0.74, m)],
    [lerp(r[0] - 0.12, -0.42, m), lerp(r[1] + 0.34, 0.17, m), lerp(r[2] + 0.75, 0.5, m)],
    [lerp(r[0] - 0.03, 0.34, m), lerp(r[1] + 0.14, 0.14, m), lerp(r[2] + 0.4, -0.4, m)],
    r,
  ], 48);
  const cordDeps = [out];
  const coil = (ph: number, rr: number) => tube(line.map((p, i): V3 => {
    const t = norm(sub(line[Math.min(line.length - 1, i + 1)], line[Math.max(0, i - 1)])), n = norm(cross(t, [0, 1, 0.3])), v = cross(t, n), w = ph + (i / line.length) * 2 * PI * 3;
    return add(p, add(mul(n, Math.cos(w) * R * 0.84), mul(v, Math.sin(w) * R * 0.84)));
  }), { radius: () => rr, ref: [0, 0, 1], sides: 7, capStart: true, capEnd: true });
  push('cord', 'zilborrestea', made('cord', cordDeps, () => tube(line, { radius: (u) => R * (1 + 0.9 * ss(0.9, 1, u)), ref: [0, 0, 1], sides: 18, capStart: true, capEnd: true })), OC.cord, 'membrane', { deep: '#a98a78' });
  push('cord-v', 'zilborrestea', made('cord-v', cordDeps, () => coil(0, R * 0.34)), OC.vein, 'vessel');
  push('cord-a', 'zilborrestea', made('cord-a', cordDeps, () => merge([coil(2.1, R * 0.26), coil(4.2, R * 0.26)])), OC.artery, 'vessel');

  // ———— the yolk sac, flat against the chorion, its thin stalk running to the cord ————
  const y = S.behind(0.02, 0.98, 0.07);
  push('yolk', 'bitelo-zaku-sekundarioa', made('yolk', deps, () => blob({ center: y, radii: [0.2, 0.19, 0.1], rings: 18, sides: 28 })), OC.yolk, 'epithelium', { deep: '#a8700f' });
  push('stalk', 'bitelo-zaku-sekundarioa', made('stalk', deps, () => tube(curve3([y, S.behind(-0.14, 0.62, 0.05), S.behind(-0.3, 0.28, 0.05), S.behind(ROOT[0], ROOT[1], 0.05)], 20), { radius: () => 0.016, ref: [0, 0, 1], sides: 7 })), OC.yolk, 'epithelium', { deep: '#a8700f' });

  // ———— where the names point ————
  const at = (f: number) => line[Math.round(f * (line.length - 1))];
  pts['heste-lakioak'] = add(b, [0, 0, swellR]);
  pts.zilborrestea = add(at(0.46), [0, 0, R]);
  pts['bitelo-zaku-sekundarioa'] = add(y, [0.03, 0, 0.1]);
  const v = VESSELS.filter((x) => x.r > 0.02 && x.p[1][0] > 0.2)[0]?.p ?? VESSELS[2].p, mid = v[Math.floor(v.length / 2)];
  pts['korioneko-odol-hodiak'] = S.behind(mid[0], mid[1], 0.045);
  pts['korion-plaka'] = S.behind(0.95, -1.1, 0.012);
  const T = tufts();
  let best = T.roots[0], d = 9;
  for (const R0 of T.roots) { const e = Math.abs(R0.ph - 4.95) + Math.abs(R0.th - 1.45); if (e < d) (d = e), (best = R0); }
  pts['biloxka-tertziarioa'] = S.at(best.th, best.ph, WALL + 0.16 * best.size);
  pts.enbrioia = put([-1.2, 2.2, 0.4]);
  return { items, pts };
}
