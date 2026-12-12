import type { V3 } from '@/lib/three-d/math';
import { grid, merge } from '@/lib/three-d/mesh';
import { cachedMesh } from '@/lib/three-d/mesh-cache';
import type { Item3 } from '@/lib/three-d/scene';
import { mixHex } from '@/components/scenes/week10/model3d';
import { T } from '@/components/scenes/week10/common';
import { EC } from '@/components/scenes/week12/embryo-model';

/**
 * Topic 14, stage 22 (notes 5): the cloaca divided by the urorectal septum, in 3D, as the notes' sagittal
 * figure: the hindgut ending in the cloaca with the cloacal membrane, the allantois leaving it ventrally; the
 * urorectal septum growing down between the allantois and the hindgut to the membrane, splitting cloaca and
 * membrane in two: in front the primitive urogenital sinus (blue, as the notes) with the urogenital membrane
 * → bladder and urethra; behind the anorectal canal with the anal membrane, its proximal part endoderm (the
 * hindgut's end) and its distal part ectoderm (the proctodeum). The anal membrane opens (the anus); the
 * septum's end between the two is the perineum.
 *
 * A close-up in its own small frame: y cranial, z ventral, x the embryo's left (the cut is the midline).
 */

export const CC = {
  endo: T.endo,
  endoDeep: T.endoDeep,
  ecto: T.ecto,
  ectoDeep: T.ectoDeep,
  sinus: '#4a8fe7',
  sinusDeep: '#1f4f9a',
  septum: T.lateral,
  membrane: '#f4efe2',
  hind: EC.ima,
} as const;

export interface CloacaPose {
  /** The urorectal septum's growth (0: none → 1: reaches the cloacal membrane). */
  sept: number;
  /** The two cavities coloured and named apart (urogenital sinus | anorectal canal). */
  split: number;
  /** The anorectal canal's two origins coloured (endoderm above, ectoderm below). */
  origins: number;
  /** The proctodeum deepening from the surface ectoderm. */
  procto: number;
  /** The anal membrane gone (the anus opens). */
  open: number;
  /** The urogenital sinus → bladder and urethra. */
  bladder: number;
}

export const CP0: CloacaPose = { sept: 0, split: 0, origins: 0, procto: 0, open: 0, bladder: 0 };

export interface CloacaOpts {
  dim?: { ids: readonly string[]; k: number } | null;
}

const darker = (c: string) => mixHex(c, '#000000', 0.55);
const clamp01 = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const FLOOR = -0.46;
const ROOF = 0.46;
const FRONT: V3 = [-4, 0, 0];
const ROWS = 32;

/**
 * Midline section from the embryo's right. Both sides share a recessed back
 * wall until the descending wedge reaches that row. The subsequent colour
 * change (split) only distinguishes tissues, it never creates a new cavity.
 */
export function cloacaModel(pose: CloacaPose, _opts: CloacaOpts = {}) {
  const items: Item3[] = [];
  const pts: Record<string, V3> = {};
  const sept = clamp01(pose.sept);
  const split = clamp01(pose.split);
  const procto = clamp01(pose.procto);
  const open = clamp01(pose.open);
  const bl = clamp01(pose.bladder);
  const tip = lerp(ROOF, FLOOR, clamp01(sept / 0.94));
  // Settle the wedge onto the membrane over the final part of its descent.
  const contact = 0.09 * ss01(0.94, 1, sept);
  const width = (y: number) => 0.078 * Math.sqrt(clamp01((y - tip + contact) / 0.09))
    * (1 - 0.22 * ss01(-0.2, 0.3, y));
  const blue = mixHex(CC.endo, CC.sinus, split);
  const sinus = bl > 0.5 ? 'gernu-maskuria' : 'sinu-urogenitala';

  // The cut lips and the luminal surface use the same boundaries, including
  // the neck of the future bladder and the funnel to the allantois.
  for (const sign of [-1, 1]) {
    const ventral = sign === 1;
    const channel = ventral ? sinus : 'hodi-anoerrektala';
    const duct = ventral ? 'alantoidea' : 'atzeko-hestea';
    const upper = ventral ? 2 : 1.9;
    const section = (y: number) => {
      const bell = Math.sin(Math.PI * clamp01((y - FLOOR) / (ROOF - FLOOR)));
      const neck = ss01(-0.26, 0.32, y);
      const rise = ss01(ROOF, 1.36, y);
      const center = ventral ? 0.42 + 0.56 * rise : 0.36 + 0.26 * rise;
      const radius = ventral ? 0.073 : 0.15;
      const taper = ss01(0.13 + (ventral ? 0.25 * bl : 0), 0.84, y);
      const outer = lerp(0.5 + 0.07 * bell + (ventral ? bl * (0.25 * neck - 0.14) : 0), center + radius, taper);
      const inner = lerp(width(y) + (ventral ? bl * (0.165 - 0.122 * neck) : 0),
        center - radius, ss01(ROOF, 0.84, y));
      return { inner, outer };
    };
    const part = (key: string, id: string, start: number, end: number, color: string, groups?: string[]) => {
      // Colour and selection change independently of the shape. Only the
      // ventral wall remodels as the bladder forms.
      const deps = [sign, start, end, sept, ventral ? bl : 0];
      // All three grids share the same rows. Sample once per row on a miss.
      const sample = (y: number) => ({
        y, ...section(y),
        separated: ss01(tip - contact, tip - contact + 0.08, y),
        thickness: 0.048 - 0.018 * ss01(0.45, 0.9, y),
      });
      const rows: ReturnType<typeof sample>[] = [];
      const row = (u: number) => rows[u * ROWS] ??= sample(lerp(start, end, u));
      const wall = cachedMesh('cloaca:wall', deps, () => grid(ROWS, 16, (u, v) => {
        const { y, inner, outer, separated } = row(u);
        const depth = lerp((outer - inner) * 0.46 * Math.sin(Math.PI * v),
          0.29 * Math.cos(Math.PI * v / 2), 1 - separated);
        return [depth, y, sign * lerp(inner, outer, v)];
      }, FRONT));
      const lip = (side: number) => grid(ROWS, 4, (u, v) => {
        const { y, inner, outer, separated, thickness } = row(u);
        const k = side === 1 ? 1 : separated;
        const thick = Math.min(side === 1 ? outer : inner * 0.56, thickness) * k;
        return [side === 1 ? -0.015 * Math.sin(Math.PI * v) : 0.29 * (1 - k) - 0.015 * k * Math.sin(Math.PI * v),
          y, sign * ((side === 1 ? outer : inner) + side * thick * v)];
      }, FRONT);
      const lips = cachedMesh('cloaca:lips', deps, () => merge([lip(1), lip(-1)]));
      const deep = darker(color);
      items.push({ key, id, groups, mesh: wall, color: mixHex(color, deep, 0.48), deep, tissue: 'epithelium', outline: false });
      items.push({ key: key + '-cut', id, groups, mesh: lips, color, deep, tissue: 'epithelium', outline: false });
    };
    const id = split > 0.01 ? channel : 'kloaka';
    const groups = ventral && split > 0.01 ? ['sinu-urogenitala'] : undefined;
    const color = ventral ? blue : CC.endo;
    part(duct, duct, ROOF, upper, CC.endo);
    part(channel, id, -0.15, ROOF, color, groups);
    part(channel + '-lower', ventral && bl > 0.05 ? 'uretra' : id, FLOOR, -0.15, color, groups);
    const anchor = (y: number): V3 => [0, y, sign * (section(y).outer + 0.018)];
    pts[duct] = anchor(1.16);
    pts[id] = anchor(ventral ? 0.22 : -0.1);
    if (ventral && bl > 0.05) pts['uretra'] = anchor(-0.31);
    if (ventral && split > 0.01) pts['sinu-urogenitala'] = pts[id];
    if (!ventral && split > 0.01) pts['hurbileko-atala'] = anchor(0.27);
  }

  if (sept > 0.001) {
    const mesh = cachedMesh('cloaca:septum', [sept, bl], () => grid(ROWS, 10, (u, v) => {
      const y = lerp(tip, ROOF, u);
      const k = ss01(tip - contact, tip - contact + 0.08, y);
      const z = lerp(-width(y), width(y) + bl * (0.165 - 0.122 * ss01(-0.26, 0.32, y)), v);
      return [0.29 * (1 - k) - 0.037 * k * Math.sin(Math.PI * v) + 0.003, y, z];
    }, FRONT));
    items.push({ key: 'septum', id: 'trenkada-uroerrektala', mesh, color: CC.septum, deep: darker(CC.septum), tissue: 'mesenchyme' });
    pts['trenkada-uroerrektala'] = [-0.04, lerp(tip, ROOF, 0.64), 0];
  }

  // A single spanning membrane, then two pieces meeting the perineum.
  // The anal part retracts at both margins of the proctodeal opening.
  const fascia = (key: string, id: string, a: number, b: number, color: string) => {
    if (b - a < 0.001) return;
    const mesh = cachedMesh('cloaca:fascia', [a, b, sept, bl], () => {
      const face = grid(14, 8, (u, v) => [-0.027 * Math.sin(Math.PI * v), FLOOR - 0.052 * v, lerp(a, b, u)], FRONT);
      const floor = grid(14, 4, (u, v) => {
        const z = lerp(a, b, u);
        const inner = width(FLOOR) + (z > 0 ? 0.165 * bl : 0);
        const outer = 0.5 - (z > 0 ? 0.14 * bl : 0);
        const t = clamp01((Math.abs(z) - inner) / (outer - inner));
        const depth = lerp(0.29 * Math.cos(Math.PI * t / 2), (outer - inner) * 0.46 * Math.sin(Math.PI * t),
          ss01(tip - contact, tip - contact + 0.08, FLOOR));
        return [v * depth, FLOOR, z];
      }, [0, 3, 0]);
      return merge([face, floor]);
    });
    items.push({ key, id, mesh, groups: split > 0.01 ? ['kloaka-mintza'] : undefined, color, deep: darker(color), tissue: 'membrane', thin: 0.5 });
    pts[id] = [-0.026, FLOOR - 0.026, (a + b) / 2];
  };
  if (split <= 0.01) {
    fascia('cloacalM', 'kloaka-mintza', -0.545, 0.545, CC.membrane);
  } else {
    const edge = 0.08 * split;
    fascia('ugM', 'mintz-urogenitala', edge, 0.545 - 0.14 * bl, mixHex(CC.membrane, blue, 0.25));
    fascia('analM-back', 'uzki-mintza', -0.545, -0.29 - 0.255 * open, CC.membrane);
    fascia('analM-front', 'uzki-mintza', -0.29 + 0.21 * open, -edge, CC.membrane);
    if (open < 0.995) pts['uzki-mintza'] = [-0.027, FLOOR - 0.026, -0.29 + 0.21 * open];
    // The dorsal lip is still visible where the epithelial colours meet.
    // Point to that junction once the membrane itself is gone.
    else pts['uzki-mintzaren-lekua'] = [-0.015, FLOOR, -0.52];
    const mesh = cachedMesh('cloaca:perineum', [edge, procto], () => grid(12, 8, (u, v) => [
      -0.04 * Math.sin(Math.PI * v),
      FLOOR - u * (0.052 + 0.32 * procto * (1 - ss01(0, 1, v))),
      lerp(-edge + 0.06 * procto * u * u, edge + 0.2 * u * procto, v),
    ], FRONT));
    items.push({ key: 'perineum', id: 'perineoa', mesh, color: CC.septum, deep: darker(CC.septum), tissue: 'mesenchyme' });
    pts['perineoa'] = [-0.04, FLOOR - 0.085, 0];
  }

  // The ectoderm folds in continuously from the surface. Its lips stay
  // attached to the membrane even as the surrounding surface moves down.
  for (const side of [-1, 1]) {
    const z = (u: number) => -0.29 + side * (0.21 + 0.06 * procto * u * u);
    const y = (u: number) => FLOOR - 0.052 * (1 - open * (1 - u)) - procto * 0.32 * u;
    // The ventral side rises back to the urogenital membrane. Initially
    // both sides meet below the anal membrane before the invagination.
    const start = lerp(-0.29, z(1), ss01(0, 0.16, procto));
    // The surface joins the lip at u = 1, where the opening has no effect.
    const surface = cachedMesh('cloaca:surface', [side, procto], () => grid(24, 5, (u, v) => {
      const along = lerp(start, side === 1 ? 1 : -1.1, u);
      const rise = side === 1 ? 0.32 * procto * ss01(-0.02, 0.28, along) : 0;
      const curve = side === 1 ? -0.09 * ss01(0.55, 1, along) : -0.055 * u * u;
      return [-0.015 * Math.sin(v * Math.PI), y(1) + rise + curve - 0.05 * v, along];
    }, FRONT));
    items.push({ key: 'ecto' + side, id: 'azaleko-ektodermoa', mesh: surface, color: CC.ecto, deep: CC.ectoDeep, tissue: 'epithelium' });
    if (procto > 0.001) {
      const deps = [side, procto, open];
      const lip = cachedMesh('cloaca:procto', deps, () => grid(12, 5, (u, v) =>
        [-0.015 * Math.sin(Math.PI * v), y(u) - 0.05 * v * u, z(u) + side * 0.045 * v * (1 - u)], FRONT));
      const lumen = cachedMesh('cloaca:pit', deps, () => grid(12, 8, (u, v) =>
        [0.19 * Math.sin(v * Math.PI / 2), y(u), lerp(z(u), -0.29, v)], FRONT));
      const groups = pose.origins > 0.5 ? ['hodi-anoerrektala'] : undefined;
      items.push({ key: 'procto' + side, id: 'proktodeoa', groups, mesh: lip, color: CC.ecto, deep: CC.ectoDeep, tissue: 'epithelium' });
      items.push({ key: 'pit' + side, id: 'proktodeoa', groups, mesh: lumen, color: mixHex(CC.ecto, CC.ectoDeep, 0.45), deep: CC.ectoDeep, tissue: 'epithelium', outline: false });
      pts['proktodeoa'] = [-0.01, y(0.65), lerp(z(0.65), -0.29, open)];
      pts['urrutiko-atala'] = pts['proktodeoa'];
    }
    pts['azaleko-ektodermoa'] = [0, y(1), -0.86];
  }
  return { items, pts };
}

function ss01(a: number, b: number, x: number) {
  const u = clamp01((x - a) / (b - a));
  return u * u * (3 - 2 * u);
}
