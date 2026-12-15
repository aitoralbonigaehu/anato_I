'use client';

import { orbit, poseStage as poseStage14, type PoseModel, type StageSpec, type Where } from '@/components/scenes/week14/common';
import type { Camera3, V3 } from '@/lib/three-d/math';
import { LOOK_V2 } from '@/lib/three-d/scene';

export { endPose, orbit, type PoseModel, type StageSpec } from '@/components/scenes/week14/common';

/** Topic 21's camera continuity: a stage change on the same model glides, between models it flies. */
export const CONT23 = 'belarria-21';

type Dim = { dim?: { ids: readonly string[]; k: number } | null };

/** Half the otic block's thickness (its cut faces at z = ±OTIC_LEN): otic-model.ts keeps it. */
export const OTIC_LEN = 0.7;

/**
 * Cold entry (a stage opened from a link or the menu): where each embryonic model lies in the 5-week embryo. The
 * otic section is cut across the hindbrain, at the level of the first pharyngeal pouch.
 */
export const WHERE23: Record<string, Where> = {
  otic: {
    th: 1.55,
    at: [0, 0.4, 0],
    frame: 'block',
    scale: 2.2,
    planes: [-1, 1].map((s) => ({ center: [0, 0.1, s * OTIC_LEN] as V3, a: [2.5, 0, 0] as V3, b: [0, 2.2, 0] as V3 })),
    note: 'Erronbentzefaloaren mailako zeharkako ebakia: hemen, buruaren alboetan, entzumen plakodak agertzen dira',
  },
  labyrinth: { th: 1.55, at: [-1.6, 0.4, 0], scale: 3, note: 'Entzumen xixkua: buruaren alboan, erronbentzefaloaren ondoan' },
  auricle: { th: 1.3, at: [0, 0, 0], scale: 2, note: 'I. eta II. arkuen artean, lehen arrailduraren inguruan: belarriaren pabiloia hemen eratuko da' },
};

/** The models in the block frame (x the body's left, y dorsal, z cranial): pills name dorsal up. */
const BLOCK_SITES = new Set(['otic']);
export const BLOCK_AXES23 = {
  up: 'dortsala',
  front: 'kraneala',
  side: 'ezkerra',
  sideDir: [1, 0, 0] as V3,
  edges: { up: 'Dortsala', down: 'Bentrala', front: 'Kraneala', back: 'Kaudala', side: 'Ezkerra', otherSide: 'Eskuina' },
};

export function poseStage23<P, O extends Dim>(spec: StageSpec<P, O>, build: (pose: P, opts: O) => PoseModel) {
  const where = spec.where ?? (spec.site ? WHERE23[spec.site.key] : undefined);
  const axes = spec.site && BLOCK_SITES.has(spec.site.key) ? BLOCK_AXES23 : undefined;
  return poseStage14({ right: [236, 540], look: LOOK_V2, fit: {}, strictAnchors: true, where, axes, ...spec }, build, false, CONT23);
}

/** From the front (the body's right, where the right ear is, on the viewer's left). */
export const FRONT23 = (dist = 12, target: V3 = [0, 0, 0], yaw = 0, elev = 4, shift: [number, number] = [20, 0]): Camera3 => orbit(yaw, elev, dist, target, shift);
/** From the body's right side (lateral view of the right ear: the face on the viewer's right). */
export const RIGHT23 = (dist = 9, target: V3 = [0, 0, 0], yaw = -90, elev = 6, shift: [number, number] = [20, 0]): Camera3 => orbit(yaw, elev, dist, target, shift);
/** A block from the cranial side and above (the otic section: dorsal up, the body's right on the viewer's left). */
export const BLOCK23 = (dist = 9, target: V3 = [0, 0, 0], yaw = 0, elev = 14, shift: [number, number] = [10, 0]): Camera3 => orbit(yaw, elev, dist, target, shift);
