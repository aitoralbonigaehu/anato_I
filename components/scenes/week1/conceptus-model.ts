import { add, cross, dot, len, mix3, mul, norm, sub, type M4, type V3 } from '@/lib/three-d/math';
import { blob, curve3, grid, merge, type Mesh } from '@/lib/three-d/mesh';
import { cachedMesh } from '@/lib/three-d/mesh-cache';
import { partition } from '@/lib/three-d/sdf';
import type { Item3 } from '@/lib/three-d/scene';
import { mixHex, tubeParts } from '@/components/scenes/week10/model3d';
import { C } from '@/lib/sim/palette';

/**
 * Topic 1 in 3D (notes 4.3–4.5): one conceptus from the zygote to implantation, so the three stages are one
 * model and one camera (docs/quality/3d-quality-bar.md, "one body, one camera").
 *
 * - The zygote, its pronuclei and the polar bodies inside the zona pellucida.
 * - Cleavage: every cell divides in two (1 → 2 → 4 → 8 → 16 → 32), each daughter half the volume, so the cells
 *   get smaller while the whole does not grow. The cells then compact into the mulberry of the morula, whose
 *   outer and inner cells become the outer and inner cell masses.
 * - The blastocyst: the zona is lost, fluid gathers between the cells in small spaces that fuse into the
 *   blastocoel; the outer cells flatten into the trophoblast (they sink into one cobbled epithelium), the inner
 *   ones gather at one pole (the embryoblast: the embryonic pole).
 * - Implantation: a block of the uterine wall cut through (endometrium with its epithelium, glands and spiral
 *   arteries; myometrium; perimetrium); the blastocyst rises to it embryonic pole first and its trophoblast
 *   presses in between the epithelial cells.
 *
 * Frame: y up (the embryonic pole and, above it, the uterine wall), z towards the viewer, x to the right. The
 * front half of the conceptus is cut away by the plane z = 0 when `cut` is 1, and the wall block is cut by the
 * same plane, so the section reads as the notes' figures.
 *
 * Cells are one static unit sphere each placed by a matrix: nothing is rebuilt while they divide and move.
 */

export interface ConceptusPose {
  /** Divisions done (0 = zygote … 5 = 32 cells); between two whole numbers the cells are dividing. */
  gen: number;
  /** 0..1: the cells flatten against each other and the ball's surface closes (the morula). */
  compact: number;
  /** 0..1: the polar bodies under the zona. */
  polar: number;
  /** 0..1: the two pronuclei inside the zygote. */
  pronuclei: number;
  /** 0..1: the outer and inner cells coloured as the two cell masses. */
  mass: number;
  /** 1..0: the zona pellucida (0 = lost). */
  zona: number;
  /** 0..1: fluid between the cells (0–0.5 small spaces appear and swell, 0.5–1 they fuse into one). */
  fluid: number;
  /** 0..1: morula → blastocyst (outer cells flatten into the trophoblast, inner ones gather at the pole). */
  blast: number;
  /** 0..1: the front half cut away. */
  cut: number;
  /** 0..1: the uterine wall block. */
  wall: number;
  /** 0..1: the blastocyst rises to the wall. */
  rise: number;
  /** 0..1: its trophoblast presses in between the epithelial cells. */
  implant: number;
  // ———— fertilization (notes 4.2); the values in CP0 are where fertilization leaves them ————
  /** 0..1: the corona radiata round the zona (0 = shed). */
  corona: number;
  /** 0..1: the sperm are there (the winner, and the others held at the zona). */
  sperm: number;
  /** 0..1: the sperm swim up to the corona. */
  swim: number;
  /**
   * The winning sperm's way in: 0 at the corona's edge → 1 through the corona (phase 1) → 2 through the zona,
   * its acrosome spent (phase 2) → 3 its head inside the cytoplasm (phase 3, the membranes fused).
   */
  enter: number;
  /** 0..1: the cortical granules go out to the membrane and release (the zona closes to the other sperm). */
  cortical: number;
  /** 0..1: the oocyte ends meiosis II: half the chromosomes bud off in the second polar body (the ovum). */
  meiosis: number;
  /** 0..1: the two pronuclei come together in the middle. */
  pnMeet: number;
}

export const CP0: ConceptusPose = {
  gen: 0, compact: 0, polar: 1, pronuclei: 1, mass: 0, zona: 1, fluid: 0, blast: 0, cut: 0, wall: 0, rise: 0, implant: 0,
  corona: 0, sperm: 0, swim: 1, enter: 3, cortical: 1, meiosis: 1, pnMeet: 1,
};

/** The secondary oocyte at ovulation: corona and zona round it, the sperm still far, cut through its middle. */
export const FERT0: ConceptusPose = { ...CP0, pronuclei: 0, cut: 1, corona: 1, sperm: 1, swim: 0, enter: 0, cortical: 0, meiosis: 0, pnMeet: 0 };

export interface ConceptusOpts {
  dim?: { ids: readonly string[]; k: number } | null;
}

/** Colours (as the 2D figures of the topic: trophoblast green, embryoblast blue). */
export const CC = {
  cell: '#f4b7ab',
  cellDeep: '#9a5a52',
  zona: C.zona,
  troph: '#5fd08f',
  trophDeep: '#23744a',
  embryo: '#6f9cf5',
  embryoDeep: '#2f56a8',
  fluid: '#9fb6d9',
  polar: '#f2cfc6',
  male: '#8fb4f7',
  female: '#f08fb0',
  epith: C.epithelium,
  stroma: C.stroma,
  stromaCut: '#e8b3bf',
  gland: C.gland,
  myo: C.myometrium,
  peri: C.perimetrium,
  artery: '#d4434f',
  lumen: '#cf8fa0',
  corona: '#cbbff7',
  coronaDeep: '#7a6cc0',
  coronaHaze: '#b9a6f5',
  zonaFert: '#e0566b',
  head: '#e6eeff',
  acrosome: '#7dd3fc',
  enzyme: '#fde68a',
  granule: '#f7c948',
  spindle: '#efe4ff',
  chromo: '#8b5cf6',
  oocyteFace: '#f8cbbf',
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

// ———————————————————————————— sizes ————————————————————————————

/** The zona pellucida (outer, inner radius); the cells keep inside the inner one. */
const ZONA_OUT = 1;
const ZONA_IN = 0.91;
const CELL_IN = 0.89;
/** The blastocyst's outer radius once the zona is lost (it swells a little), its trophoblast's thickness. */
const BLAST_R = 1.04;
const TROPH_T = 0.075;

/** A cell's radius in generation n (zygote, then each daughter half the volume of its mother). */
const radiusOf = (n: number) => (n === 0 ? 0.79 : CELL_IN * 0.74 * Math.pow(2, -n / 3));

// ———————————————————————————— cleavage: where every cell of every generation sits ————————————————————————————

interface Gen {
  pos: V3[];
  r: number;
}

/** Push overlapping cells apart and keep them inside the zona (deterministic: same numbers every time). */
function relax(ps: V3[], r: number, iters = 120): V3[] {
  const p = ps.map((q) => [q[0], q[1], q[2]] as [number, number, number]);
  const d0 = 2 * r * 0.9;
  const lim = CELL_IN - r * 0.92;
  for (let it = 0; it < iters; it++) {
    for (let i = 0; i < p.length; i++)
      for (let j = i + 1; j < p.length; j++) {
        let dx = p[j][0] - p[i][0], dy = p[j][1] - p[i][1], dz = p[j][2] - p[i][2];
        let d = Math.hypot(dx, dy, dz);
        if (d >= d0) continue;
        if (d < 1e-5) {
          dx = hash(i * 31 + j) - 0.5;
          dy = hash(i * 17 + j * 3) - 0.5;
          dz = hash(i * 7 + j * 13) - 0.5;
          d = Math.hypot(dx, dy, dz);
        }
        const push = (d0 - d) / 2 / d;
        p[i][0] -= dx * push; p[i][1] -= dy * push; p[i][2] -= dz * push;
        p[j][0] += dx * push; p[j][1] += dy * push; p[j][2] += dz * push;
      }
    for (const q of p) {
      const l = Math.hypot(q[0], q[1], q[2]);
      // A gentle pull to the middle packs the ball; the zona holds it from outside.
      const k = l > lim ? lim / l : 0.997;
      q[0] *= k; q[1] *= k; q[2] *= k;
    }
  }
  return p;
}

/**
 * The generations: the first two cleavages are meridional (through the polar bodies' axis, y), at right angles
 * to each other; the third is equatorial; the later ones split each cell along the surface.
 */
const GENS: Gen[] = (() => {
  const out: Gen[] = [{ pos: [[0, 0, 0]], r: radiusOf(0) }];
  const axisFor = (n: number, p: V3, i: number): V3 => {
    if (n === 1) return [1, 0, 0];
    if (n === 2) return [0, 0, 1];
    if (n === 3) return [0, 1, 0];
    const radial = len(p) > 1e-3 ? norm(p) : ([0, 1, 0] as V3);
    const ref: V3 = i % 2 ? [0.3, 1, 0.2] : [1, 0.2, 0.4];
    return norm(cross(radial, ref));
  };
  for (let n = 1; n <= 5; n++) {
    const prev = out[n - 1];
    const r = radiusOf(n);
    const seeds: V3[] = [];
    prev.pos.forEach((p, i) => {
      const a = axisFor(n, p, i);
      seeds.push(add(p, mul(a, -r * 0.95)), add(p, mul(a, r * 0.95)));
    });
    out.push({ pos: relax(seeds, r), r });
  }
  return out;
})();

/** The 32-cell morula's outer cells (the outer cell mass) and inner ones (the inner cell mass). */
const M32 = GENS[5];
const OUTER: boolean[] = (() => {
  const ds = M32.pos.map((p) => len(p));
  const sorted = [...ds].sort((a, b) => a - b);
  // The innermost quarter, biased to the upper half (where the embryoblast will gather), is the inner mass.
  const cut = sorted[Math.floor(ds.length * 0.27)];
  return M32.pos.map((p, i) => ds[i] > cut + (p[1] > 0 ? -0.02 : 0.03));
})();

/** The outer cells' places on the blastocyst's wall: evenly spread directions, each cell to the nearest free one. */
const TILE_DIRS: V3[] = (() => {
  const outer = M32.pos.filter((_, i) => OUTER[i]);
  const n = outer.length;
  const fib: V3[] = Array.from({ length: n }, (_, k) => {
    const y = 1 - (2 * (k + 0.5)) / n;
    const r = Math.sqrt(1 - y * y);
    const a = k * Math.PI * (3 - Math.sqrt(5));
    return [r * Math.cos(a), y, r * Math.sin(a)];
  });
  const free = fib.map(() => true);
  return outer.map((p) => {
    const d = norm(p);
    let best = 0, bd = -2;
    fib.forEach((f, k) => {
      if (free[k] && dot(f, d) > bd) {
        bd = dot(f, d);
        best = k;
      }
    });
    free[best] = false;
    return fib[best];
  });
})();
const TILE_R = (2.15 * BLAST_R) / Math.sqrt(TILE_DIRS.length);

/** The inner cells gathered under the embryonic pole: a lens of cells against the trophoblast. */
const ICM_R = 0.17;
const ICM_TARGET: V3[] = (() => {
  const inner = M32.pos.filter((_, i) => !OUTER[i]);
  const n = inner.length;
  const top = BLAST_R - TROPH_T - ICM_R * 0.85;
  const seeds: V3[] = inner.map((_, k) => {
    const a = k * 2.39996;
    const rr = 0.42 * Math.sqrt((k + 0.5) / n);
    const x = rr * Math.cos(a), z = rr * Math.sin(a);
    return [x, top - (x * x + z * z) * 0.6 - (k % 3) * 0.06, z];
  });
  // Keep them packed against the pole: pushed apart, then each held on its sphere just inside the wall.
  const p = seeds.map((q) => [q[0], q[1], q[2]] as [number, number, number]);
  for (let it = 0; it < 80; it++) {
    for (let i = 0; i < n; i++)
      for (let j = i + 1; j < n; j++) {
        const dx = p[j][0] - p[i][0], dy = p[j][1] - p[i][1], dz = p[j][2] - p[i][2];
        const d = Math.hypot(dx, dy, dz) || 1e-4;
        const d0 = 2 * ICM_R * 0.88;
        if (d >= d0) continue;
        const k = (d0 - d) / 2 / d;
        p[i][0] -= dx * k; p[i][1] -= dy * k; p[i][2] -= dz * k;
        p[j][0] += dx * k; p[j][1] += dy * k; p[j][2] += dz * k;
      }
    for (const q of p) {
      const l = Math.hypot(q[0], q[1], q[2]);
      const lim = BLAST_R - TROPH_T - ICM_R * 0.8;
      if (l > lim) { q[0] *= lim / l; q[1] *= lim / l; q[2] *= lim / l; }
      // … and pulled up towards the pole (a cap, not a ball in the middle).
      q[1] += 0.012 * (top - q[1]);
    }
  }
  return p;
})();

/** Small fluid spaces between the morula's cells (where three or more meet). */
const POCKETS: V3[] = (() => {
  const out: V3[] = [];
  const P = M32.pos;
  for (let i = 0; i < P.length && out.length < 14; i++)
    for (let j = i + 1; j < P.length && out.length < 14; j++) {
      const d = len(sub(P[i], P[j]));
      if (d > 2.1 * M32.r || d < 1.5 * M32.r) continue;
      const m = mix3(P[i], P[j], 0.5);
      if (len(m) > 0.62 || m[1] > 0.3) continue;
      if (out.some((q) => len(sub(q, m)) < 0.3)) continue;
      out.push(m);
    }
  return out;
})();

// ———————————————————————————— meshes (built once) ————————————————————————————

/** A unit sphere (placed and sized by each item's matrix). */
const UNIT = (fine: boolean) => cachedMesh('w1-unit', [fine ? 1 : 0], () => blob({ center: [0, 0, 0], radii: [1, 1, 1], rings: fine ? 20 : 8, sides: fine ? 28 : 12 }));

/** A matrix placing the unit sphere: centre, three axes and their radii. */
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
const sphereM = (c: V3, r: number) => placeM(c, AX, [r, r, r]);

/** The frame of a direction: the direction itself and two tangents. */
function frameOf(d: V3): [V3, V3, V3] {
  const t1 = norm(cross(d, Math.abs(d[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0]));
  return [t1, d, cross(t1, d)];
}

const q = (x: number, s = 100) => Math.round(x * s) / s;

/**
 * A spherical shell (outer radius `ro`, inner `ri`) with its front cut away by the plane z = `zc` (zc ≥ ro: whole).
 * `bumps`: the outer surface domed over each of these directions (the flattened cells of an epithelium), with
 * grooves where they meet. Returns the outer surface, the inner surface and the cut rim.
 */
function shell(key: string, ro: number, ri: number, zc: number, bumps: readonly V3[] | null, amp: number, fine = true) {
  const tm = Math.acos(Math.max(-1, Math.min(1, -zc / ro)));
  const tmi = Math.acos(Math.max(-1, Math.min(1, -zc / ri)));
  const nu = fine ? 72 : 20, nv = fine ? 36 : 10;
  const bump = (d: V3) => {
    if (!bumps || amp <= 0) return 1;
    let m1 = -2, m2 = -2;
    for (const b of bumps) {
      const k = dot(d, b);
      if (k > m1) { m2 = m1; m1 = k; } else if (k > m2) m2 = k;
    }
    // Domed in a cell's middle, a groove where two meet.
    return 1 - amp + amp * Math.min(1, (m1 - m2) * 9) ** 0.5;
  };
  const sph = (r: number, th: number, ph: number, b = false): V3 => {
    const d: V3 = [Math.sin(th) * Math.cos(ph), Math.sin(th) * Math.sin(ph), -Math.cos(th)];
    const k = b ? bump(d) : 1;
    return mul(d, r * k);
  };
  const bk = bumps ? 1 : 0;
  const outer = cachedMesh(`${key}-out`, [q(ro), q(zc), bk, q(amp), fine ? 1 : 0], () => grid(nu, nv, (u, v) => sph(ro, v * tm, u * Math.PI * 2, true), mul(sph(ro, tm * 0.5, Math.PI, false), 4)));
  const inner = cachedMesh(`${key}-in`, [q(ri), q(zc), fine ? 1 : 0], () => grid(nu, nv, (u, v) => sph(ri, v * tmi, u * Math.PI * 2), [0, 0, 0]));
  const whole = zc >= ro - 1e-3;
  const rim = whole
    ? null
    : cachedMesh(`${key}-rim`, [q(ro), q(ri), q(zc), fine ? 1 : 0], () => {
        const ao = Math.sqrt(Math.max(0, ro * ro - zc * zc));
        const ai = Math.sqrt(Math.max(0, ri * ri - zc * zc));
        return grid(nu, 1, (u, v) => {
          const a = u * Math.PI * 2;
          const r = lerp(ai, ao, v);
          return [r * Math.cos(a), r * Math.sin(a), zc];
        }, [0, 0, zc + 10]);
      });
  return { outer, inner, rim };
}

/** One shell split by angle from +y: the embryonic cap, the abembryonic cap and the rest. */
function capsOf(m: Mesh, key: string): { top: Mesh; mid: Mesh; bottom: Mesh } {
  return cachedMeshTriple(key, m, () => {
    const [top, rest] = partition(m, (c) => norm(c)[1] > 0.72);
    const [bottom, mid] = partition(rest, (c) => norm(c)[1] < -0.72);
    return { top, mid, bottom };
  });
}
const triples = new WeakMap<Mesh, { top: Mesh; mid: Mesh; bottom: Mesh }>();
function cachedMeshTriple(_key: string, m: Mesh, build: () => { top: Mesh; mid: Mesh; bottom: Mesh }) {
  let t = triples.get(m);
  if (!t) triples.set(m, (t = build()));
  return t;
}

// ———————————————————————————— the uterine wall (a block cut by z = 0) ————————————————————————————

/** Where the epithelium's surface is when the blastocyst sits under it; the layers' thicknesses. */
export const WALL_Y = 3.1;
const ENDO = 2.5;
const MYO = 1.7;
const PERI = 0.16;
const EPI = 0.09;
const WX = 4.4;
const WZ = -3.2;

/** The epithelium's surface height at (x, z): columnar cells' domes, and the dimple the blastocyst presses in. */
function surfaceY(x: number, z: number, implant: number) {
  const cells = 0.018 * (Math.cos(x * 22) * Math.cos(z * 22));
  const dimple = 0.34 * implant * Math.exp(-(x * x + z * z) / 0.55);
  return WALL_Y + cells + dimple;
}

/** A layer of the block between two heights: its cut face (z = 0), its two ends and its back (a solid). */
function layerBox(key: string, y0: (x: number, z: number) => number, y1: (x: number, z: number) => number, deps: readonly number[]) {
  return cachedMesh(key, deps, () =>
    merge([
      // The cut face (towards the viewer).
      grid(48, 4, (u, v) => {
        const x = lerp(-WX, WX, u);
        return [x, lerp(y0(x, 0), y1(x, 0), v), 0];
      }, [0, WALL_Y + 1, 10]),
      // The two ends.
      ...[-1, 1].map((s) =>
        grid(12, 4, (u, v) => {
          const z = lerp(WZ, 0, u);
          return [s * WX, lerp(y0(s * WX, z), y1(s * WX, z), v), z];
        }, [s * 10, WALL_Y + 1, -1]),
      ),
      // The back.
      grid(24, 2, (u, v) => {
        const x = lerp(-WX, WX, u);
        return [x, lerp(y0(x, WZ), y1(x, WZ), v), WZ];
      }, [0, WALL_Y + 1, WZ - 10]),
    ]),
  );
}

/** A surface of the block (the epithelium below, the perimetrium on top). */
function sheetY(key: string, y: (x: number, z: number) => number, facing: V3, deps: readonly number[], nu = 64, nv = 40) {
  return cachedMesh(key, deps, () => grid(nu, nv, (u, v) => {
    const x = lerp(-WX, WX, u), z = lerp(WZ, 0, v);
    return [x, y(x, z), z];
  }, facing));
}

/** Glands: wavy tubes from the epithelium up into the stroma, lying on the cut face. */
const GLANDS = [-3.6, -2.5, -1.45, 1.5, 2.55, 3.55].map((x0, i) =>
  curve3(
    Array.from({ length: 7 }, (_, k): V3 => [x0 + 0.13 * Math.sin(k * 1.9 + i), WALL_Y + EPI + (k / 6) * ENDO * 0.72, -0.02]),
    40,
  ),
);
/** Spiral arteries: coiled vessels from the myometrium down through the stroma. */
const ARTERIES = [-3.05, -0.85, 0.95, 3.05].map((x0, i) =>
  curve3(
    Array.from({ length: 16 }, (_, k): V3 => {
      const u = k / 15;
      return [x0 + 0.2 * Math.sin(u * 14 + i), WALL_Y + ENDO + MYO * 0.35 - u * (ENDO + MYO * 0.35 - 0.35), -0.03 + 0.0 * Math.cos(u * 14 + i)];
    }),
    60,
  ),
);

// ———————————————————————————— fertilization: the corona, the sperm, the granules ————————————————————————————

/** Where the winning sperm comes in (upper left, in the cut's plane) and where the others are held. */
const WIN: V3 = norm([-0.87, 0.49, 0]);
const OTHERS: { d: V3; h: number }[] = [35, 78, 112, 205, 248, 292, 333].map((deg, k) => {
  const a = (deg * Math.PI) / 180;
  const z = -0.08 - 0.22 * hash(k + 70);
  return { d: norm([Math.cos(a), Math.sin(a), z]), h: hash(k + 90) };
});

/** The corona radiata: two loose layers of radially long cells on the zona (evenly spread, a little jittered). */
const CORONA: { d: V3; r: number; size: V3; k: number }[] = (() => {
  const out: { d: V3; r: number; size: V3; k: number }[] = [];
  const layer = (n: number, r: number, size: V3, seed: number) => {
    for (let k = 0; k < n; k++) {
      const y = 1 - (2 * (k + 0.5)) / n;
      const rr = Math.sqrt(1 - y * y);
      const a = k * Math.PI * (3 - Math.sqrt(5)) + seed;
      const j: V3 = [(hash(k + seed * 13) - 0.5) * 0.12, (hash(k * 3 + seed) - 0.5) * 0.12, (hash(k * 7 + seed) - 0.5) * 0.12];
      const d = norm(add([rr * Math.cos(a), y, rr * Math.sin(a)], j));
      out.push({ d, r: r + (hash(k * 5 + seed) - 0.5) * 0.06, size: mul(size, 0.85 + 0.3 * hash(k * 11 + seed)) as V3, k: out.length });
    }
  };
  layer(120, 1.1, [0.042, 0.07, 0.042], 1);
  layer(80, 1.3, [0.04, 0.062, 0.04], 2);
  return out;
})();

/** The cortical granules: under the oocyte's membrane all round. */
const GRANULES: V3[] = Array.from({ length: 90 }, (_, k) => {
  const n = 90;
  const y = 1 - (2 * (k + 0.5)) / n;
  const r = Math.sqrt(1 - y * y);
  const a = k * Math.PI * (3 - Math.sqrt(5)) + 0.4;
  return [r * Math.cos(a), y, r * Math.sin(a)];
});

/** The oocyte's radius (the zygote's: generation 0). */
const OOCYTE_R = 0.79;

/** A direction's frame for an elongated body: its own axis second (the unit sphere's y), two normals round it. */
function bodyFrame(fwd: V3): [V3, V3, V3] {
  const side = norm(cross([0, 0, 1], fwd));
  return [side, fwd, cross(side, fwd)];
}

/** A sperm's tail in its own frame (head at the origin, swimming along +y): a wave that grows to the tip. */
const TAIL_PHASES = 16;
const tailLine = (k: number): V3[] => {
  const ph = (k / TAIL_PHASES) * Math.PI * 2;
  return Array.from({ length: 30 }, (_, i): V3 => {
    const u = i / 29;
    return [Math.sin(u * 7.5 - ph) * 0.07 * u, -0.08 - u * 0.68, 0];
  });
};
const tailMesh = (k: number) => cachedMesh('w1-tail', [k], () => tubeParts(tailLine(k), { radius: (u: number) => lerp(0.024, 0.007, u), ref: [0, 0, 1], sides: 8, capStart: true, capEnd: true }).mesh);
const tailHit = () => cachedMesh('w1-tail-hit', [], () => tubeParts(tailLine(0).filter((_, i) => i % 3 === 0), { radius: () => 0.02, ref: [0, 0, 1], sides: 6 }).mesh);

// ———————————————————————————— the model ————————————————————————————

export function conceptusModel(pose: ConceptusPose, o: ConceptusOpts = {}) {
  const items: Item3[] = [];
  const pts: Record<string, V3> = {};
  const dim = o.dim;
  const lit = (id: string, groups?: readonly string[]) => !dim || dim.k <= 0.001 || dim.ids.includes(id) || (groups ?? []).some((g) => dim.ids.includes(g));
  // Solids keep their opacity (the stage greys what is not lit); only see-through parts fade further.
  const fade = (id: string, groups?: readonly string[]) => (lit(id, groups) ? 1 : 1 - 0.55 * dim!.k);
  const solid = () => 1;

  const gen = Math.max(0, Math.min(5, pose.gen));
  const blast = clamp01(pose.blast);
  const cut = clamp01(pose.cut);
  const implant = clamp01(pose.implant);
  const zonaK = clamp01(pose.zona);
  const wall = clamp01(pose.wall);
  // The blastocyst swells a little once the zona is gone; the cut plane goes from in front of it to its middle.
  const R = lerp(CELL_IN, BLAST_R, blast);
  const zc = lerp(1.2, 0, ss(0, 1, cut));
  // Where the conceptus is: under the wall, rising to it, then pressed into it.
  const cy = lerp(0, WALL_Y - R - 0.01, ss(0, 1, pose.rise)) + 0.3 * implant;
  const at = (p: V3): V3 => [p[0], p[1] + cy, p[2]];
  const fine = UNIT(true), coarse = UNIT(false);
  // How far the cut has come (0 whole … 1 through the middle): what sits inside the cell comes to the cut face.
  const ck = clamp01((1.2 - zc) / 1.2);
  const deep = 1 - ck;
  // The one cell's name as fertilization goes: the secondary oocyte, the ovum once meiosis II is done, the zygote.
  const eggId = pose.meiosis < 0.5 ? 'obozito-sekundarioa' : pose.pnMeet < 0.95 ? 'obulua' : 'zigotoa';
  /** An item outside the conceptus proper (the sperm): not framed with it. */
  const free = (key: string, id: string, groups: string[], c: V3, r: V3, axes: readonly [V3, V3, V3], color: string, deepC: string, extra: Partial<Item3> = {}) =>
    items.push({ key, id, groups, mesh: fine, hit: coarse, matrix: placeM(at(c), axes, r), color, deep: deepC, tissue: 'epithelium', ...extra, opacity: (extra.opacity ?? 1) * fade(id, groups) });
  const sphereItem = (key: string, id: string, groups: string[] | undefined, c: V3, r: number | V3, axes: readonly [V3, V3, V3], color: string, deep: string, extra: Partial<Item3> = {}) => {
    const rr: V3 = typeof r === 'number' ? [r, r, r] : r;
    const op = extra.opacity === undefined ? 1 : extra.opacity * fade(id, groups);
    items.push({ key, id, groups: [...(groups ?? []), 'kontzeptua'], mesh: fine, hit: coarse, matrix: placeM(at(c), axes, rr), color, deep, tissue: 'epithelium', ...extra, opacity: op });
  };

  // ———— the cells ————
  // The cells' identity as the story goes: the zygote, the blastomeres, the morula's cells, then the two masses.
  const compact = clamp01(pose.compact);
  const mass = clamp01(pose.mass);
  const cellColour = (outer: boolean) => mixHex(CC.cell, outer ? CC.troph : CC.embryo, 0.85 * mass);
  const cellDeep = (outer: boolean) => mixHex(CC.cellDeep, outer ? CC.trophDeep : CC.embryoDeep, 0.85 * mass);
  const visibleCell = (c: V3, r: number) => c[2] - r * 0.25 < zc;
  const nCut = Math.floor(gen + 1e-6);
  if (nCut < 5 || blast <= 0.001) {
    // Cleavage (or the morula before the fluid comes): generation n dividing into n + 1.
    const n = Math.min(nCut, 5);
    const f = n >= 5 ? 0 : gen - n;
    const G = GENS[n];
    const K = n < 5 ? GENS[n + 1] : null;
    const squeeze = 1 - 0.07 * compact;
    G.pos.forEach((p, j) => {
      // Not all cells divide at once: each starts a little after the one before.
      const delay = n === 0 ? 0 : hash(j + n * 40) * 0.35;
      const e = K ? ss(delay, delay + 0.65, f) : 0;
      const kids = K && e > 0.001 ? [2 * j, 2 * j + 1] : [-1];
      for (const c of kids) {
        const pos = c < 0 ? p : mix3(p, K!.pos[c], e);
        const r = (c < 0 ? G.r : lerp(G.r, K!.r, e)) * (1 + 0.15 * compact);
        const centre = mul(pos, squeeze);
        if (!visibleCell(centre, r)) continue;
        const idx = c < 0 ? j : c;
        const isZyg = n === 0 && c < 0;
        const outer = n === 5 ? OUTER[idx] : true;
        const id = isZyg ? eggId : mass > 0.5 ? (outer ? 'trofoblastoa' : 'enbrioblastoa') : 'blastomeroak';
        const groups = isZyg ? ['zigotoa', 'ernalkuntza'] : ['blastomeroak', 'morula'];
        if (isZyg && zc < r - 1e-3) {
          // Cut through its middle (fertilization): the back half and the cytoplasm's face, where the nuclei show.
          const S = shell('w1-oocyte', r, 0.004, zc, null, 0, true);
          const m = placeM(at(centre), AX, [1, 1, 1]);
          items.push({ key: 'oocyte-back', id, groups: [...groups, 'kontzeptua'], mesh: S.outer, matrix: m, color: CC.cell, deep: CC.cellDeep, tissue: 'epithelium', opacity: 1, calm: true });
          if (S.rim) items.push({ key: 'oocyte-face', id, groups: [...groups, 'kontzeptua'], mesh: S.rim, matrix: m, color: CC.oocyteFace, deep: CC.cellDeep, tissue: 'epithelium', opacity: 1, outline: false, calm: true });
          continue;
        }
        sphereItem(`cell-${n}-${idx}${c < 0 ? 'p' : ''}`, id, groups, centre, r, AX, cellColour(outer), cellDeep(outer), isZyg ? { opacity: lerp(1, 0.7, clamp01(pose.pronuclei)), thin: 0.35 } : {});
      }
    });
    if (gen < 0.6) {
      pts[eggId] = ck > 0.5 ? at([0.4, -0.16, zc + 0.004]) : [-0.48, 0.5 + cy, 0.5];
    }
    // Name points on a cell at the front left (the blastomeres, the morula).
    const front = (gen < 5 ? GENS[Math.min(5, Math.round(gen))] : M32).pos.reduce((a, b) => (b[2] - 0.5 * b[0] > a[2] - 0.5 * a[0] ? b : a));
    const fr = (gen < 5 ? GENS[Math.min(5, Math.round(gen))] : M32).r;
    pts['blastomeroak'] = at(add(mul(front, squeeze), mul(norm([-0.4, 0.3, 1]), fr * 0.6)));
    pts['morula'] = pts['blastomeroak'];
    if (n === 5) {
      // The two masses, on cells the cut shows.
      const o = M32.pos.findIndex((p, i) => OUTER[i] && p[0] > 0.35 && Math.abs(p[2]) < 0.35);
      const i = M32.pos.findIndex((p, k) => !OUTER[k] && p[2] < 0.1 && p[0] < 0.1);
      if (o >= 0) pts['trofoblastoa'] = at(mul(M32.pos[o], squeeze * 1.02));
      if (i >= 0) pts['enbrioblastoa'] = at(add(mul(M32.pos[i], squeeze), [0, 0, M32.r * 0.6]));
    }
  } else {
    // Morula → blastocyst: the outer cells go out to the wall and flatten into it; the inner ones gather at the pole.
    const move = ss(0, 0.7, blast);
    const sink = ss(0.55, 0.95, blast);
    const r0 = M32.r * (1 + 0.15 * compact);
    let k = 0, m = 0;
    M32.pos.forEach((p0, i) => {
      const p = mul(p0, 1 - 0.07 * compact);
      if (OUTER[i]) {
        const d = TILE_DIRS[k++];
        const target = mul(d, R - TROPH_T);
        const c = mix3(p, target, move);
        const fr = frameOf(d);
        // Radii along (tangent, radial, tangent): a ball → a flat tile, which then sinks into the wall.
        // Flat tiles curve away from a sphere's surface at their edges: they shrink as they sink, and are gone
        // once the epithelium has taken them in.
        const rad = lerp(r0, TROPH_T * 0.9, ss(0.35, 1, move)) * (1 - 0.8 * sink);
        // Out to the wall as round cells first, flattened only once they are there.
        const tan = lerp(r0, TILE_R * 0.86, ss(0.55, 1, move)) * (1 - 0.55 * sink);
        if (sink > 0.97 || rad < 0.01 || !visibleCell(c, tan * 0.6)) return;
        sphereItem(`tile-${i}`, 'trofoblastoa', ['blastozistoa', 'blastomeroak'], c, [tan, rad, tan], fr, cellColour(true), cellDeep(true));
      } else {
        const target = ICM_TARGET[m++];
        const c = mix3(p, target, move);
        const r = lerp(r0, ICM_R, move);
        if (!visibleCell(c, r)) return;
        sphereItem(`icm-${i}`, 'enbrioblastoa', ['blastozistoa', 'mutur-enbrionarioa', 'blastomeroak'], c, r, AX, cellColour(false), cellDeep(false));
      }
    });
    // The trophoblast: one cobbled epithelium the tiles sink into (domed over each cell, a groove between).
    if (sink > 0.01) {
      const S = shell('w1-troph', R, R - TROPH_T * lerp(0.2, 1, sink), zc, TILE_DIRS, 0.03 * sink);
      const C3 = capsOf(S.outer, 'troph-out');
      const add3 = (key: string, mesh: Mesh, id: string, groups: string[], deep: string = CC.trophDeep) =>
        items.push({ key, id, groups: [...groups, 'kontzeptua'], mesh, matrix: placeM([0, cy, 0], AX, [1, 1, 1]), color: cellColour(true), deep, tissue: 'epithelium', opacity: solid() });
      add3('troph-top', C3.top, 'trofoblastoa', implant > 0.05 ? ['blastozistoa', 'mutur-enbrionarioa', 'habiratzea'] : ['blastozistoa', 'mutur-enbrionarioa']);
      add3('troph-mid', C3.mid, 'trofoblastoa', ['blastozistoa']);
      add3('troph-bottom', C3.bottom, 'trofoblastoa', ['blastozistoa', 'mutur-anenbrionarioa']);
      add3('troph-in', S.inner, 'trofoblastoa', ['blastozistoa']);
      if (S.rim) add3('troph-rim', S.rim, 'trofoblastoa', ['blastozistoa'], mixHex(CC.trophDeep, '#000000', 0.2));
    }
    // Implantation: trophoblast cells push in between the epithelial cells round the embryonic pole.
    if (implant > 0.01) {
      for (let k = 0; k < 7; k++) {
        const a = Math.PI * (0.08 + (0.84 * k) / 6);
        const d = norm([Math.cos(a) * 0.42, 1, -Math.sin(a) * 0.42 * 0.9]);
        if (d[2] > zc + 0.02) continue;
        const base = mul(d, R - TROPH_T * 0.4);
        const reach = 0.06 + 0.22 * ss(0.1, 1, implant) * (0.8 + 0.4 * hash(k + 3));
        const c = add(base, mul(d, reach * 0.55));
        sphereItem(`invade-${k}`, 'trofoblastoa', ['blastozistoa', 'mutur-enbrionarioa', 'habiratzea'], c, [0.07, reach, 0.07], frameOf(d), cellColour(true), cellDeep(true));
      }
    }
    // Name points: the trophoblast on the cut rim at the right, the embryoblast's middle, the poles.
    const ra = Math.sqrt(Math.max(0, R * R - zc * zc)) - TROPH_T * 0.5;
    pts['trofoblastoa'] = at([ra * 0.94, -ra * 0.34, zc + 0.005]);
    pts['blastozistoa'] = at([-ra * 0.7, -ra * 0.72, zc + 0.005]);
    const icm = ICM_TARGET.reduce((a, b) => (b[2] > a[2] ? b : a));
    pts['enbrioblastoa'] = at(mix3(mul(ICM_TARGET[0], 1), icm, 0.5));
    pts['mutur-enbrionarioa'] = at([-0.36, R - TROPH_T * 0.5, Math.max(-0.2, zc - 0.25)]);
    pts['mutur-anenbrionarioa'] = at([0.28, -(R - TROPH_T * 0.5), Math.max(-0.2, zc - 0.25)]);
  }

  // ———— the pronuclei (the male one is the sperm's head, come in) and the polar bodies ————
  const pnFade = 1 - ss(0.25, 0.6, gen);
  const pnK = clamp01(pose.pronuclei);
  const meet = ss(0, 1, clamp01(pose.pnMeet));
  const sp = clamp01(pose.sperm);
  const e = Math.max(0, Math.min(3, pose.enter));
  const meio = clamp01(pose.meiosis);
  // The animal pole (the meiosis II spindle, the second polar body) and where the sperm's head stops inside.
  const POLE = norm([-0.16, 1, 0.24 * deep]);
  const F1: V3 = [0.17, 0.06, 0.18 * deep], M1: V3 = [-0.17, -0.02, 0.18 * deep];
  const F0: V3 = mul(POLE, 0.5), M0: V3 = mul([WIN[0], WIN[1], 0], 0.46);
  if (pnK * pnFade > 0.01) {
    sphereItem('pn-f', 'pronukleoak', ['zigotoa', 'obulua'], mix3(F0, F1, meet), 0.15 * lerp(0.45, 1, pnK), AX, CC.female, darker(CC.female), { opacity: pnK * pnFade, outline: false });
  }
  if ((sp > 0.01 && e >= 2) || (sp <= 0.01 && pnK * pnFade > 0.01)) {
    const inside = ss(2, 3, e);
    const c = e < 3 ? mix3(mul([WIN[0], WIN[1], 0], OOCYTE_R - 0.03), M0, inside) : mix3(M0, M1, meet);
    const k = pnK;
    const head = k < 0.3 && sp > 0.01;
    const col = mixHex(CC.head, CC.male, k);
    sphereItem('pn-m', head ? 'espermatozoidea' : 'pronukleoak', head ? ['ernalkuntza'] : ['zigotoa', 'obulua'], c, [lerp(0.056, 0.15, k), lerp(0.095, 0.15, k), lerp(0.03, 0.15, k)], bodyFrame(mul(WIN, -1)), col, darker(col), { opacity: (sp > 0.01 ? 1 : pnK) * pnFade, outline: false, calm: true });
    if (head) pts['espermatozoidea'] = at(add(c, [0, 0, 0.03]));
  }
  if (pnK > 0.3 && pnFade > 0.5) pts['pronukleoak'] = at(add(mix3(mix3(F0, F1, meet), mix3(M0, M1, meet), 0.5), [0, -0.12, 0.02]));
  const pol = clamp01(pose.polar) * (1 - ss(0.6, 1, blast * 2));
  if (pol > 0.01) {
    // Pressed between the cell and the zona; on the cut face while the cell is cut.
    const pb1: V3 = mul(norm([0.05, 1, 0.12 * deep]), 0.845), pb2: V3 = mul(POLE, 0.84);
    const mb = ss(0.35, 0.85, meio);
    if (pb1[2] <= zc + 0.01) sphereItem('pb0', 'gorpuskulu-polarrak', undefined, pb1, [0.07, 0.055, 0.07], AX, CC.polar, mixHex(CC.polar, '#7a4a44', 0.6), { opacity: pol, calm: true, outline: false });
    // The second buds off the animal pole as meiosis II ends.
    if (mb > 0.02 && pb2[2] <= zc + 0.01) sphereItem('pb1', 'gorpuskulu-polarrak', undefined, mix3(mul(POLE, 0.72), pb2, mb), mul([0.07, 0.055, 0.07], lerp(0.45, 1, mb)) as V3, AX, CC.polar, mixHex(CC.polar, '#7a4a44', 0.6), { opacity: pol, calm: true, outline: false });
    pts['gorpuskulu-polarrak'] = at(add(pb1, [0, 0.03, 0.05 * deep + 0.03]));
  }

  // ———— fertilization: the spindle of meiosis II, the cortical granules, the corona and the sperm ————
  const spindle = 1 - ss(0.55, 0.95, meio);
  if (spindle > 0.01) {
    const fr = bodyFrame(POLE);
    const SPc = mul(POLE, 0.66);
    const stretch = ss(0, 0.55, meio);
    sphereItem('spindle', 'obozito-sekundarioa', ['ernalkuntza'], SPc, [0.055, 0.1 + 0.05 * stretch, 0.04], fr, CC.spindle, darker(CC.spindle, 0.4), { opacity: 0.85 * spindle, outline: false, calm: true });
    // The chromosomes on the metaphase plate: the outer set goes into the polar body, the inner one stays.
    for (let k = 0; k < 5; k++) {
      const side = mul(fr[0], (k - 2) * 0.026);
      const outerC = add(add(SPc, side), mul(POLE, 0.012 + 0.1 * stretch + 0.06 * ss(0.4, 0.85, meio)));
      const innerC = add(add(SPc, side), mul(POLE, -0.012 - 0.07 * stretch));
      const ro = 0.019 * (1 - ss(0.75, 0.95, meio));
      const ri = 0.019 * (1 - ss(0.1, 0.8, pnK));
      if (ro > 0.003) sphereItem(`chr-o${k}`, 'obozito-sekundarioa', ['ernalkuntza'], outerC, [ro, ro * 1.5, ro], fr, CC.chromo, darker(CC.chromo), { outline: false, calm: true });
      if (ri > 0.003) sphereItem(`chr-i${k}`, 'obozito-sekundarioa', ['ernalkuntza'], innerC, [ri, ri * 1.5, ri], fr, CC.chromo, darker(CC.chromo), { outline: false, calm: true });
    }
  }
  const cg = clamp01(pose.cortical);
  if (sp > 0.01 && cg < 0.99) {
    // On the cut face, round under the membrane; out to it and gone as they release.
    GRANULES.forEach((d, k) => {
      const c = mul(d, lerp(0.705 + 0.03 * hash(k + 5), 0.775, ss(0, 0.55, cg)));
      const r = 0.024 * (0.75 + 0.5 * hash(k + 9)) * (1 - ss(0.45, 0.95, cg)) * sp;
      if (r < 0.004 || c[2] > zc + 0.01) return;
      sphereItem(`gran-${k}`, 'erreakzio-kortikala', ['ernalkuntza'], c, r, AX, CC.granule, darker(CC.granule, 0.5), { outline: false, calm: true });
    });
    const g = GRANULES[Math.round(GRANULES.length * 0.58)];
    if (cg < 0.6) pts['erreakzio-kortikala'] = at([g[0] * 0.72, g[1] * 0.72, zc + 0.03]);
  }
  // What the granules release: a bright layer on the zona's inside (the zona closes to the other sperm).
  const rel = ss(0.45, 1, cg) * sp * clamp01(pose.zona);
  if (rel > 0.01) {
    const S = shell('w1-release', ZONA_IN, ZONA_IN - 0.028, zc, null, 0, true);
    const m = placeM([0, cy, 0], AX, [1, 1, 1]);
    const base = { id: 'erreakzio-kortikala', groups: ['ernalkuntza', 'kontzeptua'], matrix: m, color: CC.granule, deep: darker(CC.granule, 0.45), tissue: 'membrane' as const, outline: false };
    items.push({ key: 'release-in', mesh: S.inner, ...base, opacity: 0.45 * rel * fade('erreakzio-kortikala') });
    if (S.rim) items.push({ key: 'release-rim', mesh: S.rim, ...base, opacity: 0.9 * rel * fade('erreakzio-kortikala') });
    if (cg >= 0.6) {
      const a = (-140 * Math.PI) / 180;
      pts['erreakzio-kortikala'] = at([Math.cos(a) * (ZONA_IN - 0.014), Math.sin(a) * (ZONA_IN - 0.014), zc + 0.006]);
    }
  }

  // The sperm: where the winner's head is, and the others held at the zona.
  const swim = ss(0, 1, clamp01(pose.swim));
  const rW = e <= 1 ? (e <= 0 ? lerp(2.9, 1.5, swim) : lerp(1.5, 1.03, ss(0, 1, e))) : lerp(1.03, OOCYTE_R + 0.06, ss(1, 2, Math.min(2, e)));
  const weave = Math.sin(clamp01(e) * Math.PI) * 0.05;
  const side0 = norm(cross([0, 0, 1], WIN));
  const winHead: V3 | null = sp > 0.01 && e < 2 ? add(add(mul(WIN, rW), mul(side0, weave)), [0, 0, 0.035 * ck]) : null;
  const co = clamp01(pose.corona);
  if (co > 0.01) {
    let named = false;
    // While the winner is in the corona the name sits on a cell beside it (the close-up frames only that).
    const near = winHead && e < 1.6 ? add(mul(WIN, 1.3), mul(side0, -0.26)) : null;
    let best = 9;
    CORONA.forEach((cell) => {
      let c = mul(cell.d, cell.r + 0.45 * (1 - co));
      // The winner works its way between the cells: they part round its head.
      if (winHead) {
        const v = sub(c, winHead);
        const dd = len(v);
        if (dd < 0.24) c = add(c, mul(norm([v[0], v[1], 0]), (0.24 - dd) * 0.9));
      }
      if (c[2] > zc + 0.005) return;
      sphereItem(`cor-${cell.k}`, 'koroa-erradiatua', ['ernalkuntza'], c, mul(cell.size, lerp(0.35, 1, co)) as V3, bodyFrame(cell.d), CC.corona, CC.coronaDeep, { calm: true, outline: false });
      if (near) {
        const dn = len(sub(c, near)) + Math.max(0, -c[2]) * 2;
        if (dn < best) {
          best = dn;
          pts['koroa-erradiatua'] = at(add(c, [0, 0, 0.06]));
        }
        return;
      }
      // Named on a cell low on the right that the cut shows well.
      if (!named && cell.k < 150 && cell.d[1] < -0.45 && cell.d[0] > 0.45 && Math.abs(cell.d[2]) < 0.2) {
        pts['koroa-erradiatua'] = at(add(c, [0, 0, 0.06]));
        named = true;
      }
    });
  }
  if (co > 0.01) {
    // The matrix the corona cells sit in: a faint lavender halo round the zona, cut like the rest.
    const S = shell('w1-haze', 1.42 + 0.3 * (1 - co), ZONA_OUT + 0.01, zc, null, 0, true);
    const m = placeM([0, cy, 0], AX, [1, 1, 1]);
    const base = { id: 'koroa-erradiatua', groups: ['ernalkuntza', 'kontzeptua'], matrix: m, color: CC.coronaHaze, deep: CC.coronaDeep, tissue: 'membrane' as const, outline: false, calm: true, thin: 0.6 };
    items.push({ key: 'haze-out', mesh: S.outer, ...base, opacity: 0.1 * co });
    if (S.rim) items.push({ key: 'haze-rim', mesh: S.rim, ...base, opacity: 0.16 * co });
  }
  if (sp > 0.01) {
    const sperm = (key: string, groups: string[], H: V3, fwd: V3, acro: number, phase: number, tail: number, first: boolean) => {
      const fr = bodyFrame(fwd);
      const op = { opacity: sp };
      if (first) {
        // Past the zona the winner's head is the one inside (pn-m): only what stays outside is drawn here.
        if (!(key === 'win' && e >= 2)) free(`${key}-head`, 'espermatozoidea', groups, H, [0.056, 0.095, 0.03], fr, CC.head, darker(CC.head, 0.5), { ...op, outline: false, calm: true });
        if (acro > 0.02) free(`${key}-acro`, 'akrosoma', [...groups, 'akrosoma-erreakzioa'], add(H, mul(fwd, 0.04)), [0.061 * lerp(0.6, 1, acro), 0.07 * lerp(0.5, 1, acro), 0.036], fr, CC.acrosome, darker(CC.acrosome, 0.5), { ...op, outline: false, calm: true });
      }
      if (tail > 0.01) {
        const m = placeM(at(H), fr, [1, 1, 1]);
        const ph = ((Math.floor(phase * TAIL_PHASES) % TAIL_PHASES) + TAIL_PHASES) % TAIL_PHASES;
        items.push({ key: `${key}-tail`, id: 'espermatozoidea', groups, mesh: tailMesh(ph), hit: tailHit(), matrix: m, color: CC.head, deep: darker(CC.head, 0.55), tissue: 'epithelium', opacity: sp * tail * fade('espermatozoidea', groups), outline: false, calm: true });
      }
    };
    // The others: up to the corona with the winner, then held in it and on the zona.
    OTHERS.forEach((o, k) => {
      const held = ss(0, 1.5, e);
      const r = lerp(lerp(2.95 + 0.3 * o.h, 1.5 + 0.06 * o.h, swim), 1.07 + 0.04 * o.h, held);
      const H = mul(o.d, r);
      sperm(`sp${k}`, ['ernalkuntza'], H, mul(o.d, -1), 1 - ss(0.8, 1, held), swim * 3 + held * 2 + o.h, 1, true);
    });
    // The winner.
    // The acrosome breaks open at the zona; its inner membrane stays on the head until the membranes fuse.
    const acro = 1 - 0.75 * ss(1.04, 1.55, e) - 0.25 * ss(2.0, 2.4, e);
    const H = winHead ?? mul(WIN, OOCYTE_R + 0.06);
    const tail = 1 - ss(2.05, 2.7, e);
    sperm('win', ['ernalkuntza', ...(e < 1.02 ? ['kapazitazioa'] : [])], H, mul(WIN, -1), acro, swim * 3 + e * 4, tail, e < 2 || acro > 0.02);
    if (acro > 0.05) pts['akrosoma'] = at(add(add(H, mul(WIN, -0.05)), [0, 0, 0.03]));
    if (winHead) {
      pts['espermatozoidea'] = at(add(winHead, mul(side0, -0.05)));
      if (e < 1.02) pts['kapazitazioa'] = at(add(winHead, mul(WIN, 0.2)));
    }
    // The acrosome's enzymes: a little cloud ahead of the head as it meets the zona.
    const enz = ss(1.0, 1.2, e) * (1 - ss(1.9, 2.05, e));
    if (enz > 0.02) {
      const base = add(H, mul(WIN, -0.07));
      for (let k = 0; k < 11; k++) {
        const j: V3 = [hash(k + 1) - 0.5, hash(k + 21) - 0.5, (hash(k + 41) - 0.5) * 0.3];
        free(`enz-${k}`, 'akrosoma-erreakzioa', ['ernalkuntza'], add(base, mul(j, 0.07 + 0.12 * enz)), [0.013, 0.013, 0.013], AX, CC.enzyme, darker(CC.enzyme, 0.4), { opacity: enz, outline: false, calm: true });
      }
      pts['akrosoma-erreakzioa'] = at(add(base, [0, 0, 0.03]));
    }
    // Where the membranes fuse.
    if (e >= 1.9) pts['ernalkuntza'] = at(add(mul(WIN, OOCYTE_R), [0, 0, 0.03]));
  }

  // ———— the zona pellucida (a see-through shell; it thins and goes when the blastocyst is in the uterus) ————
  if (zonaK > 0.01) {
    const t = lerp(0.015, ZONA_OUT - ZONA_IN, zonaK);
    const ro = lerp(BLAST_R + 0.03, ZONA_OUT, zonaK);
    const S = shell('w1-zona', ro, ro - t, zc, null, 0, true);
    const fz = clamp01(pose.sperm);
    const zo = 0.34 * zonaK;
    const zcol = mixHex(CC.zona, CC.zonaFert, fz);
    const base = { id: 'mintz-peluzidoa', groups: ['kontzeptua'], matrix: placeM([0, cy, 0], AX, [1, 1, 1]), color: zcol, deep: darker(zcol, 0.45), tissue: 'membrane' as const, thin: 0.6, outline: zonaK > 0.6, calm: fz > 0.5 };
    items.push({ key: 'zona-out', mesh: S.outer, ...base, opacity: lerp(zo, 0.42, fz) * fade('mintz-peluzidoa') });
    items.push({ key: 'zona-in', mesh: S.inner, ...base, opacity: lerp(zo * 0.6, 0.3, fz) * fade('mintz-peluzidoa'), outline: false });
    if (S.rim) items.push({ key: 'zona-rim', mesh: S.rim, ...base, opacity: Math.min(1, lerp(zo * 1.8, 0.95, fz)) * fade('mintz-peluzidoa'), outline: false });
    // Low on the right; beside the winning sperm while it crosses (the close-ups frame only that).
    const crossing = clamp01(pose.sperm) > 0.01 && pose.enter > 0.6 && pose.enter < 2.3 && pose.cortical < 0.05;
    const a = crossing ? Math.atan2(WIN[1], WIN[0]) - 0.32 : -Math.PI * 0.27;
    pts['mintz-peluzidoa'] = at(zc < ro ? [Math.cos(a) * (ro - t / 2), Math.sin(a) * (ro - t / 2), zc + 0.004] : [0.62 * ro, -0.62 * ro, 0.47 * ro]);
  }

  // ———— the fluid: small spaces between the cells that swell and fuse into the blastocoel ————
  const fl = clamp01(pose.fluid);
  if (fl > 0.01) {
    const fuse = ss(0.5, 1, fl);
    const swell = ss(0, 0.5, fl);
    const centre: V3 = [0, -0.12, 0];
    POCKETS.forEach((p, k) => {
      const c = mix3(p, centre, fuse * 0.8);
      const r = lerp(0.02, 0.13, swell) * (1 + 0.6 * fuse) * (1 - ss(0.75, 1, fl));
      if (r < 0.01 || !visibleCell(c, r)) return;
      sphereItem(`pocket-${k}`, 'blastozelea', ['blastozistoa'], c, r, AX, CC.fluid, darker(CC.fluid, 0.4), { opacity: 0.75, tissue: 'membrane', outline: false, thin: 0.5 });
    });
    // One cavity grows out of them as they fuse; once the cells are out at the wall it fills the blastocyst.
    const cav = ss(0.55, 1, fl);
    if (cav > 0.01) {
      const ri = lerp(0.2, R - TROPH_T - 0.01, Math.max(cav * 0.55, ss(0, 0.8, blast)));
      const S = shell('w1-cavity', ri, ri * 0.999, zc, null, 0, false);
      items.push({ key: 'cavity', id: 'blastozelea', groups: ['blastozistoa', 'kontzeptua'], mesh: S.inner, hit: S.inner, matrix: placeM([0, cy - 0.08 * (1 - blast), 0], AX, [1, 1, 1]), color: CC.fluid, deep: darker(CC.fluid, 0.4), tissue: 'membrane', opacity: 0.28 * cav * fade('blastozelea', ['blastozistoa']), outline: false, thin: 0.5 });
      pts['blastozelea'] = at([0.12, -0.22, Math.min(zc - 0.4 * ri, -0.15)]);
    } else if (POCKETS.length) {
      const p = POCKETS.reduce((a, b) => (b[2] > a[2] ? b : a));
      pts['blastozelea'] = at(p);
    }
  }

  // ———— the uterine wall: a block cut by the same plane ————
  if (wall > 0.01) {
    const im = q(implant, 50);
    const sY = (x: number, z: number) => surfaceY(x, z, im);
    const eY = (x: number, z: number) => sY(x, z) + EPI;
    const mY = () => WALL_Y + ENDO;
    const pY = () => WALL_Y + ENDO + MYO;
    const tY = () => WALL_Y + ENDO + MYO + PERI;
    const base = (key: string, id: string, groups: string[] | undefined, mesh: Mesh, color: string, deep: string, extra: Partial<Item3> = {}): Item3 => ({ key, id, groups, mesh, color, deep, tissue: 'mesenchyme', opacity: wall, ...extra });
    const epiG = implant > 0.05 ? ['endometrioa', 'habiratzea'] : ['endometrioa'];
    items.push(base('w-epi-surf', 'endometrio-epitelioa', epiG, sheetY('w1-epi', sY, [0, -10, 0], [im]), CC.epith, darker(CC.epith, 0.5), { tissue: 'epithelium' }));
    items.push(base('w-epi-face', 'endometrio-epitelioa', epiG, layerBox('w1-epi-box', sY, eY, [im]), mixHex(CC.epith, '#ffffff', 0.1), darker(CC.epith, 0.5), { tissue: 'epithelium' }));
    items.push(base('w-stroma', 'endometrio-estroma', ['endometrioa'], layerBox('w1-stroma', eY, mY, [im]), CC.stromaCut, darker(CC.stroma, 0.5), { ground: true }));
    items.push(base('w-myo', 'miometrioa', undefined, layerBox('w1-myo', mY, pY, []), CC.myo, darker(CC.myo, 0.5), { ground: true, tissue: 'muscle' }));
    items.push(base('w-peri', 'perimetrioa', undefined, layerBox('w1-peri', pY, tY, []), CC.peri, darker(CC.peri, 0.45), { ground: true, tissue: 'membrane' }));
    items.push(base('w-top', 'perimetrioa', undefined, sheetY('w1-top', tY, [0, 10, 0], [], 16, 8), CC.peri, darker(CC.peri, 0.45), { ground: true, tissue: 'membrane' }));
    GLANDS.forEach((g, k) => items.push({ key: `w-gland-${k}`, id: 'umetoki-guruina', groups: ['endometrioa'], ...tubeParts(g, { radius: (u: number) => 0.075 * (1 - 0.25 * u), ref: [0, 0, 1], sides: 10, capStart: true, capEnd: true }), color: CC.gland, deep: darker(CC.gland, 0.5), tissue: 'epithelium', opacity: wall, ground: true }));
    ARTERIES.forEach((a, k) => items.push({ key: `w-art-${k}`, id: 'amaren-odol-hodiak', groups: ['endometrioa'], ...tubeParts(a, { radius: () => 0.06, ref: [0, 0, 1], sides: 10, capStart: true, capEnd: true }), color: CC.artery, deep: darker(CC.artery, 0.5), tissue: 'vessel', opacity: wall, ground: true }));
    // The uterine cavity: the space under the epithelium (a faint glow, not a solid).
    const lumen = cachedMesh('w1-lumen', [], () => merge([
      grid(8, 4, (u, v) => [lerp(-WX, WX, u), lerp(WALL_Y - 4.2, WALL_Y - 0.02, v), 0], [0, 0, 10]),
      grid(8, 4, (u, v) => [lerp(-WX, WX, u), lerp(WALL_Y - 4.2, WALL_Y - 0.02, v), WZ], [0, 0, 10]),
    ]));
    items.push({ key: 'w-lumen', id: 'umetoki-barrunbea', mesh: lumen, color: CC.lumen, deep: darker(CC.lumen, 0.5), tissue: 'membrane', opacity: 0.1 * wall * fade('umetoki-barrunbea'), outline: false, thin: 0.6 });

    pts['endometrio-epitelioa'] = [-2.05, WALL_Y + EPI * 0.5, 0.004];
    pts['endometrio-estroma'] = [-1.9, WALL_Y + ENDO * 0.55, 0.004];
    pts['endometrioa'] = [-3.0, WALL_Y + ENDO * 0.32, 0.004];
    pts['miometrioa'] = [2.0, WALL_Y + ENDO + MYO * 0.5, 0.004];
    pts['perimetrioa'] = [-1.2, WALL_Y + ENDO + MYO + PERI * 0.5, 0.004];
    pts['umetoki-guruina'] = GLANDS[3][24];
    pts['amaren-odol-hodiak'] = ARTERIES[2][36];
    pts['umetoki-barrunbea'] = [-3.2, WALL_Y - 1.6, -0.2];
    pts['habiratzea'] = [0.32, surfaceY(0.32, 0, im) + 0.02, 0.004];
  }
  return { items, pts };
}

/** The settled centre of the conceptus for a pose (cameras aim at it). */
export const conceptusCentre = (p: Pick<ConceptusPose, 'rise' | 'implant' | 'blast'>): V3 => [0, lerp(0, WALL_Y - lerp(CELL_IN, BLAST_R, clamp01(p.blast)) - 0.01, ss(0, 1, p.rise)) + 0.3 * clamp01(p.implant), 0];
