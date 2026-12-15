import { lerp, lin } from '@/lib/sim/anim';

// Share the two approximate milestones across the live sections, the dorsal
// drawing and the player. Most of the scene studies events around the neck.
export const PORE_OPEN = 0.92;
export const CRANIAL_SHUT = 0.95;
export const CAUDAL_SHUT = 0.995;

export function neuralDay(t: number) {
  if (t <= PORE_OPEN) return lerp(22, 24.5, lin(t, 0.44, PORE_OPEN));
  if (t <= CRANIAL_SHUT) return lerp(24.5, 25, lin(t, PORE_OPEN, CRANIAL_SHUT));
  return lerp(25, 28, lin(t, CRANIAL_SHUT, CAUDAL_SHUT));
}
