import type { V3 } from '@/lib/three-d/math';
import { curve3 } from '@/lib/three-d/mesh';
import { cachedBlob } from '@/lib/three-d/mesh-cache';
import { mergeParts, vessel, type Parts } from '@/lib/three-d/organic';
import type { F2 } from '@/lib/three-d/profile';
import type { Item3 } from '@/lib/three-d/scene';
import { mixHex } from '@/components/scenes/week10/model3d';
import { cap2, clamp01, cut, ell, inter, path2, prism, putter, q, shell, ss, uni, type Dim } from './kit';
import { C23 } from './tones';

/**
 * Topic 21 (the ear), 2.1.2: the balance sensors opened, side by side (schematic, much enlarged).
 *
 * Left, an AMPULLA cut along its canal: the crest on its floor with hair cells whose cilia stand in the cupula (a
 * jelly), endolymph in the canal. `rot` (−1..1) the head turning: the endolymph lags, pushes the cupula over and the
 * cilia bend to one side or the other (2.1.2/p8).
 * Right, a MACULA (one in the utricle, one in the saccule): hair cells whose cilia stand in the otolithic membrane,
 * small stones (otoliths) on it. `tilt` (−1..1) the head bending forward or back: the macula tilts, gravity drags
 * the otoliths and the membrane down the slope and the cilia bend (2.1.2/p10).
 * `vert` (2.1.2/p14): a few otoliths out of place, loose in the canal, tumbling as they please (vertigo). `flow` is time.
 *
 * Frame 'trunk' (x the viewer's right, y up); the cut face at z = +S_LEN.
 */

export interface SensorPose {
  amp: number;
  mac: number;
  rot: number;
  tilt: number;
  vert: number;
  flow: number;
}
export const SENSOR0: SensorPose = { amp: 1, mac: 1, rot: 0, tilt: 0, vert: 0, flow: 0 };
export interface SensorOpts {
  dim?: Dim;
}

export const S_LEN = 0.35;
const SF = S_LEN + 0.03;
const LO: [number, number] = [-4.0, -1.5];
const HI: [number, number] = [3.6, 1.6];
const L = (kps: readonly V3[], n = 12) => curve3(kps as V3[], n);

// The ampulla's lumen (the canal coming in from the left, the bulb, on to the utricle at the right).
const A: [number, number] = [-1.8, 0.1];
const AMP_LUMEN = inter(uni(path2([[-3.9, 0.55], [-2.55, 0.42]], 0.24), ell(A[0], A[1], 0.85, 0.78), path2([[-1.05, 0.2], [-0.55, 0.25]], 0.26)), x => -3.85 - x, x => x + 0.6);
const AMP_WALL = cut(shell((x, y) => AMP_LUMEN(x, y) - 0.07, 0.07), (x) => x + 3.85, (x) => -(x + 0.6));
const CREST = inter(ell(A[0], -0.68, 0.48, 0.3), (x, y) => AMP_LUMEN(x, y) + 0.02);
// Apical surfaces follow the crest. The gel bows between its attachments, never
// translating the receptor bases or opening a passage over the top of the cupula.
const HAIR_A = [-2.12, -1.96, -1.8, -1.64, -1.48].map((x) => [x, -0.68 + 0.3 * Math.sqrt(1 - ((x - A[0]) / 0.48) ** 2)] as const);
const bow = (y: number) => Math.sin(Math.PI * clamp01((y + 0.38) / 1.26));
const cupWidth = (y: number) => 0.415 - 0.17 * ss(0.23, 0.88, y);

// The macula, its pivot (it tilts with the head).
const M: [number, number] = [1.9, -0.62];
const MAC_BASE = cap2(M[0] - 1.15, M[1], M[0] + 1.15, M[1], 0.1);
const MAC_LUMEN = ell(M[0], -0.05, 1.55, 1.0);
const MAC_WALL = inter(shell((x, y) => MAC_LUMEN(x, y) - 0.07, 0.07), (_x, y) => M[1] - 0.05 - y);
const OTO_MEMB = cap2(M[0] - 0.91, M[1] + 0.45, M[0] + 0.91, M[1] + 0.45, 0.11);
const HAIR_M = [-0.75, -0.45, -0.15, 0.15, 0.45, 0.75].map((d) => [M[0] + d, M[1] + 0.14] as const);
const OTOLITHS = [-0.85, -0.62, -0.4, -0.18, 0.05, 0.28, 0.5, 0.72, 0.9];

type Apices = readonly (readonly [number, number])[];
function hairCells(apices: Apices, width: number) {
  return mergeParts(apices.map(([x, y]) => {
    const mesh = cachedBlob({
      center: [x, y - 0.065, S_LEN], radii: [width, 0.11, 0.064], rings: 10, sides: 12,
      shape: ([, v]) => 1 - 0.22 * v - 0.15 * v * v,
    }, 'se23-hair');
    return { mesh, hit: mesh };
  }));
}

/** Three filaments across the cut, rooted in each cell. The gel carries their tips. */
function bundles(apices: Apices, height: number, displacement: (y: number) => number) {
  const parts: Parts[] = [];
  for (const [x, y] of apices) {
    const path = (j: number) => {
      const h = height * (1 + j * 0.085);
      const point = (t: number): V3 => [x + 0.034 * j + displacement(y + h * t), y + h * t, S_LEN - 0.005];
      return L([point(0), point(0.33), point(0.67), point(1)], 9);
    };
    const strands = mergeParts([-1, 0, 1].map(j =>
      vessel(path(j), { r0: 0.014, r1: 0.01, sides: 6, n: 9 })));
    // At study scale the gaps are subpixel. Pick the whole bundle, not fluid
    // through one of those gaps. Its envelope follows the same curved axis.
    const bundle = vessel(path(0), { r0: 0.048, r1: 0.044, sides: 8, n: 9 });
    if (strands && bundle) parts.push({ mesh: strands.mesh, hit: bundle.mesh });
  }
  return mergeParts(parts);
}

/** A rotation by `a` about (px, py), then a slide `s` along the rotated x: a column-major 4×4. */
function tiltM(a: number, px: number, py: number, s = 0): Float32Array {
  const c = Math.cos(a), si = Math.sin(a);
  const m = new Float32Array(16);
  m[0] = c; m[1] = si; m[4] = -si; m[5] = c; m[10] = 1; m[15] = 1;
  m[12] = px - c * px + si * py + c * s;
  m[13] = py - si * px - c * py + si * s;
  return m;
}

export function sensorModel(pose: SensorPose, o: SensorOpts) {
  const items: Item3[] = [];
  const pts: Record<string, V3> = {};
  const put = putter(items, o.dim, 'epithelium');
  const at = (x: number, y: number): V3 => [x, y, SF];

  // ——— the ampulla ———
  const amp = clamp01(pose.amp);
  if (amp > 0.01) {
    const rot = Math.max(-1, Math.min(1, pose.rot));
    const rq = q(rot, 12);
    put('a-lumen', 'endolinfa', prism('se23-a-lumen', [], AMP_LUMEN, LO, HI, -S_LEN, S_LEN - 0.16, 0.012), mixHex(C23.endolymph, '#ffffff', 0.15), C23.endolymphDeep, { tissue: 'membrane', opacity: amp });
    put('a-wall', 'anpuluak', prism('se23-a-wall', [], AMP_WALL, LO, HI, -S_LEN, S_LEN, 0.012), C23.utricle, C23.utricleDeep, { tissue: 'membrane', groups: ['hodi-erdizirkularrak'], opacity: amp });
    put('crest', 'anpuluak', prism('se23-crest', [], CREST, LO, HI, -S_LEN, S_LEN, 0.012), mixHex('#f6d2c8', C23.hair, 0.35), C23.hairDeep, { tissue: 'epithelium', opacity: amp });
    // The cupula: a jelly dome on the crest, pushed over by the endolymph.
    const shift = (y: number) => 0.29 * rq * bow(y);
    // The bowed side's slope can reach 1.12. Conservatively bound distance for
    // the adaptive contour tracer, otherwise it can skip the full bent outline.
    const cup: F2 = (x, y) => Math.max((Math.abs(x - A[0] - shift(y)) - cupWidth(y)) / 1.6, -0.55 - y);
    const gel = cut(inter(cup, AMP_LUMEN), CREST);
    put('cupula', 'kupula-anpularra', prism('se23-cup', [rq], gel, [-2.6, -0.6], [-1, 0.95], -S_LEN, S_LEN - 0.04, 0.012), C23.cupula, '#7a93a8', { tissue: 'membrane', opacity: amp });
    pts['kupula-anpularra'] = at(A[0] + shift(0.42), 0.42);
    put('a-hair', 'zelula-ziliatuak', hairCells(HAIR_A, 0.071), C23.hair, C23.hairDeep, { tissue: 'epithelium', groups: ['anpuluak'], opacity: amp });
    put('a-cilia', 'zelula-ziliatuak', bundles(HAIR_A, 0.56, shift), C23.hair, C23.hairDeep, { tissue: 'epithelium', groups: ['anpuluak', 'kupula-anpularra'], opacity: amp });
    pts['anpulu-zilioak'] = at(A[0] + shift(0.1), 0.1);
    pts['anpuluak'] = at(A[0] + 0.55, 0.72);
    pts['zelula-ziliatuak'] = at(HAIR_A[2][0], HAIR_A[2][1]);
    pts['endolinfa'] = at(-3.2, 0.5);
    pts['hodi-erdizirkularrak'] = at(-3.4, 0.52);
    // A row of fluid tracers follows the same signed excursion in both directions.
    // They stay upstream of the gel, including when the animation reverses.
    const tracers = Array.from({ length: 6 }, (_, i) => {
      const x = -3.45 + 0.19 * i + 0.28 * rq;
      const mesh = cachedBlob({ center: [x, 0.44 - 0.09 * (x + 2.6), S_LEN - 0.03], radii: [0.061, 0.033, 0.027], rings: 5, sides: 8 });
      return { mesh, hit: mesh };
    });
    put('a-flow', 'endolinfa', mergeParts(tracers), '#499cc6', C23.endolymphDeep, { tissue: 'membrane', opacity: amp * ss(0, 0.24, Math.abs(rot)) });

    // Keep the ectopic stones in the canal and label an actual moving fragment.
    const vert = clamp01(pose.vert);
    if (vert > 0.01) {
      const loose = [-3.58, -3.19, -2.8].map((cx, i) => {
        const phase = pose.flow * (2.1 + 0.5 * i);
        const x = cx + 0.11 * Math.sin(phase);
        const y = 0.43 - 0.095 * (x + 2.55) + 0.12 * Math.cos(phase * 1.4);
        const center: V3 = [x, y, S_LEN];
        if (i === 1) pts['otolito-askeak'] = center;
        const c = Math.cos(phase), s = Math.sin(phase);
        const mesh = cachedBlob({ center, axes: [[c, s, 0], [-s, c, 0], [0, 0, 1]], radii: [0.085, 0.06, 0.059], rings: 5, sides: 6 });
        return { mesh, hit: mesh };
      });
      put('loose', 'otolitoak', mergeParts(loose), C23.otolith, '#8a8a7a', { tissue: 'bone', opacity: ss(0, 0.3, vert) * amp });
    }
  }

  // ——— the macula ———
  const mac = clamp01(pose.mac);
  if (mac > 0.01) {
    const tilt = Math.max(-1, Math.min(1, pose.tilt));
    const a = tilt * 0.38;
    const slide = -Math.sin(a) * 0.46;
    const R = tiltM(a, M[0], M[1]);
    const RS = tiltM(a, M[0], M[1], slide);
    const tm = { matrix: R };
    put('m-lumen', 'endolinfa', prism('se23-m-lumen', [], inter(MAC_LUMEN, (_x, y) => M[1] - 0.05 - y), LO, HI, -S_LEN, S_LEN - 0.16, 0.012), mixHex(C23.endolymph, '#ffffff', 0.15), C23.endolymphDeep, { tissue: 'membrane', opacity: mac, ...tm });
    put('m-wall', 'utrikulua', prism('se23-m-wall', [], MAC_WALL, LO, HI, -S_LEN, S_LEN, 0.012), C23.utricle, C23.utricleDeep, { tissue: 'membrane', groups: ['sakulua'], opacity: mac, ...tm });
    put('m-base', 'makulak', prism('se23-m-base', [], MAC_BASE, LO, HI, -S_LEN, S_LEN, 0.012), mixHex('#f6d2c8', C23.hair, 0.35), C23.hairDeep, { tissue: 'epithelium', opacity: mac, ...tm });
    put('m-hair', 'zelula-ziliatuak', hairCells(HAIR_M, 0.094), C23.hair, C23.hairDeep, { tissue: 'epithelium', groups: ['makulak'], opacity: mac, ...tm });
    // The lower end turns with the macula. The tip slides with the membrane.
    const shift = (y: number) => slide * ss(M[1] + 0.14, M[1] + 0.43, y);
    put('m-cilia', 'zelula-ziliatuak', bundles(HAIR_M, 0.32, shift), C23.hair, C23.hairDeep, { tissue: 'epithelium', groups: ['makulak', 'otolito-mintza'], opacity: mac, ...tm });
    put('oto-memb', 'otolito-mintza', prism('se23-oto-m', [], OTO_MEMB, LO, HI, -S_LEN * 0.7, S_LEN - 0.02, 0.012), C23.cupula, '#7a93a8', { tissue: 'membrane', opacity: 0.85 * mac, matrix: RS });
    const stones = OTOLITHS.map((dx, i) => {
      const h = 0.069 + 0.016 * (i % 3);
      return cachedBlob({ center: [M[0] + dx, M[1] + 0.55 + h, S_LEN - (i % 2) * 0.04], radii: [0.094, h, 0.078], rings: 6, sides: 6 });
    });
    put('otoliths', 'otolitoak', mergeParts(stones.map((m) => ({ mesh: m, hit: m }))), C23.otolith, '#8a8a7a', { tissue: 'bone', opacity: mac, matrix: RS });
    const p = (x: number, y: number, s = 0): V3 => {
      const c = Math.cos(a), si = Math.sin(a);
      const lx = x - M[0] + s, ly = y - M[1];
      return [M[0] + c * lx - si * ly, M[1] + si * lx + c * ly, SF];
    };
    pts['makulak'] = p(M[0] - 0.95, M[1] - 0.02);
    pts['otolito-mintza'] = p(M[0] + 0.62, M[1] + 0.46, slide);
    pts['otolitoak'] = p(M[0] + OTOLITHS[4], M[1] + 0.635, slide);
    pts['makula-zilioak'] = p(HAIR_M[2][0], M[1] + 0.39, shift(M[1] + 0.39));
    pts['utrikulua'] = p(M[0] + 1.0, M[1] + 1.05);
    if (!pts['zelula-ziliatuak'] || o.dim?.ids.includes('makulak')) pts['zelula-ziliatuak'] = pts['makula-zilioak'];
    if (!pts['endolinfa']) pts['endolinfa'] = p(M[0] + 0.6, M[1] + 0.95);
  }
  return { items, pts };
}

export const SENSOR_AMP_AT: V3 = [A[0], A[1], 0];
export const SENSOR_CENTER: V3 = [0, 0, 0];
