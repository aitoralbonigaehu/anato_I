import { earlyPaths } from './passage-early';
import { musclePaths } from './passage-muscle';
import { organPaths } from './passage-organs';
import { headPaths } from './passage-head';
import { sensoryPaths } from './passage-senses';

/** Fragments of the original text that describe different events. The third
 * item is the printed step number. The optional fourth is scene time. */
export type Part = readonly [fragment: string, stage: string, step: number, at?: number];

/** Some notes refer to a temporary feature which has gone at the reading
 * stop. Keep the step and its wording, but seek the instant that shows it. */
export const readingFrames: Record<string, readonly [stage: string, step: number, at: number]> = {
  'w4/2/p5/s1': ['neurulazioa', 8, 0.92],
  'w4/2/p5/s2': ['neurulazioa', 8, 0.92],
  'w4/2/p6/s1': ['neurulazioa', 8, 0.92],
};

export const claimPaths: Record<string, readonly Part[]> = {
  ...earlyPaths,
  ...musclePaths,
  ...organPaths,
  ...headPaths,
  ...sensoryPaths,
};
