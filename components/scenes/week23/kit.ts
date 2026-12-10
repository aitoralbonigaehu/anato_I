import type { V3 } from '@/lib/three-d/math';
import type { Mesh } from '@/lib/three-d/mesh';
import { cachedMesh } from '@/lib/three-d/mesh-cache';
import type { Parts } from '@/lib/three-d/organic';
import { extrudeProfile, traceLoops, traceMirrored, type F2, type Near2 } from '@/lib/three-d/profile';
import type { Item3, Tissue3 } from '@/lib/three-d/scene';
import { mixHex } from '@/components/scenes/week10/model3d';

/**
 * Small helpers shared by topic 21's (and 22's) models: 2D regions (signed distance, negative inside) to extrude
 * into section blocks, planes to place a flat shape in 3D, the `put` that recedes unlit parts, and drops for flows.
 */

export const clamp01 = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const ss = (a: number, b: number, x: number) => {
  const u = clamp01((x - a) / (b - a));
  return u * u * (3 - 2 * u);
};
/** The share of x between a and b, clamped (linear). */
export const seg = (a: number, b: number, x: number) => clamp01((x - a) / (b - a));
/**
 * Quantised: a moment drawn again asks for the very same shape. The steps are finer than a played frame's (a shape that
 * moves in visible steps reads as a stutter, however fast it is drawn); `n` is how coarse a part may be, times FINE.
 */
const FINE = 8;
export const q = (x: number, n = 24) => Math.round(x * n * FINE) / (n * FINE);
/** The length of (a, b). Math.hypot is many times slower, and fields read it tens of thousands of times. */
export const len = (a: number, b: number) => Math.sqrt(a * a + b * b);
export const l3 = (a: V3, b: V3, k: number): V3 => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
export const add3 = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];

// ———————————————————————— 2D regions ————————————————————————

/** Nothing there (a part not yet drawn): left out of unions and cuts. */
export const NONE: F2 = () => 1;
// Read tens of thousands of times per traced outline, some on every played frame: square roots instead of the much
// slower Math.hypot, and nothing allocated inside a field.

export const ell = (cx: number, cy: number, rx: number, ry: number): F2 => {
  const kx = 1 / rx, ky = 1 / ry, m = Math.min(rx, ry);
  return (x, y) => {
    const a = (x - cx) * kx, b = (y - cy) * ky;
    return (Math.sqrt(a * a + b * b) - 1) * m;
  };
};
export const circ = (cx: number, cy: number, r: number): F2 => (x, y) => {
  const a = x - cx, b = y - cy;
  return Math.sqrt(a * a + b * b) - r;
};
/** A field with its simpler self near a place (profile.ts `Near2`). */
const withNear = (f: F2, near: NonNullable<Near2['near']>): F2 => Object.assign(f, { near });
const nearOf = (f: F2, x: number, y: number, r: number): F2 => (f as Near2).near?.(x, y, r) ?? f;

/** Mirrored across x = 0 (both sides of a body). */
export const both = (f: F2): F2 =>
  f === NONE
    ? NONE
    : withNear((x, y) => f(x > 0 ? -x : x, y), (x, y, r) => {
        const g = nearOf(f, -Math.abs(x), y, r);
        return x <= -r ? g : both(g);
      });
/** A capsule from a to b, its radius running from ra to rb. One still too short to taper so much tapers less (a cone growing out of its cell): a steeper field is not a distance. */
export const cap2 = (ax: number, ay: number, bx: number, by: number, ra: number, rEnd = ra): F2 => {
  const dx = bx - ax, dy = by - ay, l2 = dx * dx + dy * dy || 1;
  const most = 0.4 * len(dx, dy);
  const rb = ra + Math.max(-most, Math.min(most, rEnd - ra));
  return (x, y) => {
    const h = clamp01(((x - ax) * dx + (y - ay) * dy) / l2);
    const a = x - ax - dx * h, b = y - ay - dy * h;
    return Math.sqrt(a * a + b * b) - (ra + (rb - ra) * h);
  };
};
/** A thick polyline (capsules joined). */
export const path2 = (pts: readonly (readonly [number, number])[], r: number): F2 => {
  const caps = pts.slice(1).map((p, i) => cap2(pts[i][0], pts[i][1], p[0], p[1], r));
  return uni(...caps);
};
export const uni = (...all: F2[]): F2 => {
  const fs = all.filter((f) => f !== NONE);
  const n = fs.length;
  if (!n) return NONE;
  if (n === 1) return fs[0];
  const [a, b] = fs;
  const f: F2 =
    n === 2
      ? (x, y) => Math.min(a(x, y), b(x, y))
      : (x, y) => {
          let d = a(x, y);
          for (let i = 1; i < n; i++) {
            const e = fs[i](x, y);
            if (e < d) d = e;
          }
          return d;
        };
  return withNear(f, (x, y, r) => {
    // A part farther than the nearest one, wherever in the block, is never the nearest.
    const v = fs.map((g) => g(x, y));
    const reach = Math.min(...v) + 2 * r;
    return uni(...fs.filter((_, i) => v[i] <= reach).map((g) => nearOf(g, x, y, r)));
  });
};
export const inter = (...fs: F2[]): F2 => {
  const n = fs.length;
  if (n === 1) return fs[0];
  const [a, b] = fs;
  const f: F2 =
    n === 2
      ? (x, y) => Math.max(a(x, y), b(x, y))
      : (x, y) => {
          let d = a(x, y);
          for (let i = 1; i < n; i++) {
            const e = fs[i](x, y);
            if (e > d) d = e;
          }
          return d;
        };
  return withNear(f, (x, y, r) => {
    const v = fs.map((g) => g(x, y));
    const reach = Math.max(...v) - 2 * r;
    return inter(...fs.filter((_, i) => v[i] >= reach).map((g) => nearOf(g, x, y, r)));
  });
};
const not = (f: F2): F2 => withNear((x, y) => -f(x, y), (x, y, r) => not(nearOf(f, x, y, r)));
export const cut = (a: F2, ...bs: F2[]): F2 => inter(a, ...bs.filter((b) => b !== NONE).map(not));
/** A region grown outwards by `w` (its lining's outer border). */
export const grown = (f: F2, w: number): F2 => withNear((x, y) => f(x, y) - w, (x, y, r) => grown(nearOf(f, x, y, r), w));
/** The rim of a region, `w` thick, inside its border. */
export const shell = (f: F2, w: number): F2 =>
  withNear(
    (x, y) => {
      const d = f(x, y);
      return Math.max(d, -(d + w));
    },
    (x, y, r) => {
      const d = f(x, y), g = nearOf(f, x, y, r);
      return d > r - w / 2 ? g : d < -r - w / 2 ? not(grown(g, -w)) : shell(g, w);
    },
  );
/** A smooth union. */
export const sunion = (k: number, ...fs: F2[]): F2 =>
  fs.length === 1
    ? fs[0]
    : withNear(
        (x, y) => {
          let d = fs[0](x, y);
          for (let i = 1; i < fs.length; i++) {
            const b = fs[i](x, y);
            const h = clamp01(0.5 + (0.5 * (b - d)) / k);
            d = b + (d - b) * h - k * h * (1 - h);
          }
          return d;
        },
        (x, y, r) => {
          const v = fs.map((g) => g(x, y));
          // Blending dips below the nearest by up to k/4 per part: what is farther than that and k never blends in.
          const reach = Math.min(...v) + 2 * r + 1.5 * k;
          return sunion(k, ...fs.filter((_, i) => v[i] <= reach).map((g) => nearOf(g, x, y, r)));
        },
      );

/** A region extruded between z0 and z1 (one mesh for drawing and pointing), cached by key and deps. */
export function prism(key: string, deps: readonly number[], f: F2, lo: readonly [number, number], hi: readonly [number, number], z0: number, z1: number, h = 0.012, mirrored = false): Parts {
  const m = cachedMesh(key, [...deps, z0, z1, h, lo[0], lo[1], hi[0], hi[1]], () => extrudeProfile(f, [lo[0], lo[1]], [hi[0], hi[1]], h, z0, z1, mirrored ? traceMirrored : traceLoops));
  return { mesh: m, hit: m };
}
/** `prism` for a region that is its own mirror image across the midline (a head cut across): half the work. */
export const prism2: typeof prism = (key, deps, f, lo, hi, z0, z1, h) => prism(key, deps, f, lo, hi, z0, z1, h, true);

// ———————————————————————— planes ————————————————————————

/** A plane: origin and two unit axes in it (the third, their cross product, is its normal). */
export interface Basis {
  o: V3;
  e1: V3;
  e2: V3;
}
export const cross3 = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const norm3 = (a: V3): V3 => {
  const l = Math.hypot(a[0], a[1], a[2]) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};
/** A point of the plane (u along e1, v along e2, w off it). */
export const onPlane = (b: Basis, u: number, v: number, w = 0): V3 => {
  const n = cross3(b.e1, b.e2);
  return [b.o[0] + u * b.e1[0] + v * b.e2[0] + w * n[0], b.o[1] + u * b.e1[1] + v * b.e2[1] + w * n[1], b.o[2] + u * b.e1[2] + v * b.e2[2] + w * n[2]];
};
/** A mesh made in the plane's (u, v, w) coordinates, carried into the model's space. */
export function toPlane(m: Mesh, b: Basis): Mesh {
  const n = cross3(b.e1, b.e2);
  const pos = new Float32Array(m.pos.length);
  const nrm = new Float32Array(m.nrm.length);
  for (let i = 0; i < m.pos.length; i += 3) {
    const u = m.pos[i], v = m.pos[i + 1], w = m.pos[i + 2];
    pos[i] = b.o[0] + u * b.e1[0] + v * b.e2[0] + w * n[0];
    pos[i + 1] = b.o[1] + u * b.e1[1] + v * b.e2[1] + w * n[1];
    pos[i + 2] = b.o[2] + u * b.e1[2] + v * b.e2[2] + w * n[2];
    const a = m.nrm[i], c = m.nrm[i + 1], d = m.nrm[i + 2];
    nrm[i] = a * b.e1[0] + c * b.e2[0] + d * n[0];
    nrm[i + 1] = a * b.e1[1] + c * b.e2[1] + d * n[1];
    nrm[i + 2] = a * b.e1[2] + c * b.e2[2] + d * n[2];
  }
  return { pos, nrm, uv: m.uv, idx: m.idx };
}
/** A flat region of a plane, `half` thick each way, in the model's space. */
export function planeSlab(key: string, deps: readonly number[], b: Basis, f: F2, lo: readonly [number, number], hi: readonly [number, number], half: number, h = 0.03): Parts {
  const m = cachedMesh(key, [...deps, half, h, ...b.o, ...b.e1, ...b.e2], () => toPlane(extrudeProfile(f, [lo[0], lo[1]], [hi[0], hi[1]], h, -half, half, traceLoops), b));
  return { mesh: m, hit: m };
}

// ———————————————————————— items ————————————————————————

export type Dim = { ids: readonly string[]; k: number } | null | undefined;

/**
 * The item maker of a model: unlit parts (a step's `dim`) recede towards grey, the ground never does. `tissue` is
 * the model's default.
 */
export function putter(items: Item3[], dimIn: Dim, tissue: Tissue3) {
  const dim = dimIn && dimIn.k > 0.001 ? dimIn : null;
  const k = dim ? dim.k : 0;
  const lit = (id: string | undefined, groups?: readonly string[]) => !dim || (!!id && dim.ids.includes(id)) || (groups ?? []).some((g) => dim.ids.includes(g));
  return (key: string, id: string | undefined, parts: Parts | null | undefined, color: string, deep: string, extra: Partial<Item3> = {}) => {
    if (!parts || (extra.opacity ?? 1) <= 0.01) return;
    const off = !!dim && !!id && !extra.ground && !lit(id, extra.groups);
    items.push({ key, id, ...parts, color: off ? mixHex(color, '#c4bcbb', 0.45 * k) : color, deep: off ? mixHex(deep, '#7c7472', 0.45 * k) : deep, tissue, ...extra });
  };
}

/** Copies along a route (a stream): n of them, spread round it by `jit`. */
export const cellsOf = (n: number, jit: number) => {
  const cells = new Float32Array(n * 4);
  const gates = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    cells.set([i / n, Math.sin(i * 12.9) * jit, Math.cos(i * 7.3) * jit, Math.sin(i * 3.1) * jit], i * 4);
    gates[i] = ((i * 0.618034) % 1) * 0.85;
  }
  return { cells, gates };
};
