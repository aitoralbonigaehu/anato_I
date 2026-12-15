import { lerp, seg } from '@/lib/sim/anim';

export const NB = { migrate: 0.1, reach: 0.3, canal: 0.4, plate: 0.48, rod: 0.6, close: 0.72, extent: 0.8, induce: 0.88 } as const;

/** Both sections show the edges rolling in first, then the whole cord lifting clear. */
export function notochordRoll(t: number) {
  const rod = seg(t, NB.rod, NB.rod + 0.08);
  const lift = seg(t, NB.rod + 0.07, NB.close);
  const close = seg(t, NB.close, NB.close + 0.07);
  // In longitudinal section the first half of the rise is the plate curling up.
  return { rod, lift, close, rise: lerp(rod / 2, 1, lift) };
}

/**
 * Transverse section, relative to the midpoint of the row. u runs from −1 to +1.
 * The arc spans 2π × fold. Offset follows its normal so the two faces of a
 * cell turn together. Use the flat limit at zero and avoid subtracting large radii.
 */
export function rollPoint(u: number, fold: number, radius: number, offset = 0): [number, number] {
  if (!fold) return [u * Math.PI * radius, offset];
  const angle = Math.PI * u * fold;
  const r = radius / fold + offset;
  return [r * Math.sin(angle), offset - 2 * r * Math.sin(angle / 2) ** 2];
}
