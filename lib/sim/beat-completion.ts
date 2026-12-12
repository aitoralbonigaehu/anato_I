import type { StageDef } from './types';

/** Reading stop shared by playback and the 3D choreography. */
export const readingStop = (start: number, next: number) =>
  next - Math.min(0.035, (next - start) * 0.25) - 1e-4;

/** A stable frame to read after the step's movement, without entering the next caption. */
export function doneAt(stage: Pick<StageDef, 'beats'>, k: number): number {
  const beat = stage.beats[k];
  const next = stage.beats[k + 1];
  if (!next) return 1;
  const fallback = readingStop(beat.at, next.at);
  return beat.completeAt === undefined
    ? fallback
    : Math.max(beat.at, Math.min(next.at - 1e-4, beat.completeAt));
}

/** The view a step is seen in: its own, else the one the steps before it left on screen (the stage's first view to begin with). */
export function viewOfBeat(stage: Pick<StageDef, 'beats' | 'views'>, k: number): string | undefined {
  for (let i = k; i >= 0; i--) {
    const v = stage.beats[i]?.view;
    if (v && stage.views.some((x) => x.id === v)) return v;
  }
  return stage.views[0]?.id;
}
