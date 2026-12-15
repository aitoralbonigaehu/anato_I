'use client';

import { orbit, poseStage as poseStage14, type PoseModel, type StageSpec, type Where } from '@/components/scenes/week14/common';
import type { Camera3, V3 } from '@/lib/three-d/math';
import { LOOK_V2 } from '@/lib/three-d/scene';

export { endPose, orbit, type PoseModel, type StageSpec } from '@/components/scenes/week14/common';

/** Topic 22's camera continuity: a stage change on the same model glides, between models it flies. */
export const CONT24 = 'begia-22';

type Dim = { dim?: { ids: readonly string[]; k: number } | null };

/** Half the forebrain block's thickness (its cut faces at z = ±FORE_LEN). */
export const FORE_LEN = 0.7;

/** Cold entry: where each embryonic model lies in the 5-week embryo. */
export const WHERE24: Record<string, Where> = {
  fore: {
    th: 1.4,
    at: [0, 1.6, 0.6],
    frame: 'block',
    scale: 2.2,
    planes: [-1, 1].map((s) => ({ center: [0, 0.1, s * FORE_LEN] as V3, a: [2.6, 0, 0] as V3, b: [0, 2.2, 0] as V3 })),
    note: 'Prosentzefaloaren (dientzefaloaren) mailako zeharkako ebakia: hemen, buruaren alboetan, begiak sortzen dira',
  },
  cup: { th: 1.4, at: [-1.2, 1.3, 0.8], scale: 3, note: 'Ikusmen kopa: buruaren alboan, dientzefalotik' },
};

const BLOCK_SITES = new Set(['fore']);
export const BLOCK_AXES24 = {
  up: 'dortsala',
  front: 'kraneala',
  side: 'ezkerra',
  sideDir: [1, 0, 0] as V3,
  edges: { up: 'Dortsala', down: 'Bentrala', front: 'Kraneala', back: 'Kaudala', side: 'Ezkerra', otherSide: 'Eskuina' },
};

export function poseStage24<P, O extends Dim>(spec: StageSpec<P, O>, build: (pose: P, opts: O) => PoseModel) {
  const where = spec.where ?? (spec.site ? WHERE24[spec.site.key] : undefined);
  const axes = spec.site && BLOCK_SITES.has(spec.site.key) ? BLOCK_AXES24 : undefined;
  return poseStage14({ right: [236, 540], look: LOOK_V2, fit: {}, strictAnchors: true, where, axes, ...spec }, build, false, CONT24);
}

/** From the front of the model (its cut face towards the viewer). */
export const FRONT24 = (dist = 8, target: V3 = [0, 0, 0], yaw = 0, elev = 6, shift: [number, number] = [20, 0]): Camera3 => orbit(yaw, elev, dist, target, shift);
/** From the body's right side (the right eye's section: the cornea on the viewer's right). */
export const RIGHT24 = (dist = 7, target: V3 = [0, 0, 0], yaw = -90, elev = 6, shift: [number, number] = [20, 0]): Camera3 => orbit(yaw, elev, dist, target, shift);
/** A block from the cranial side and above. */
export const BLOCK24 = (dist = 8, target: V3 = [0, 0, 0], yaw = 0, elev = 14, shift: [number, number] = [10, 0]): Camera3 => orbit(yaw, elev, dist, target, shift);
