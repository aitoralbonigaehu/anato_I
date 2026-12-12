import type { StageDef } from './types';
import { viewOfBeat } from './beat-completion';
import { studyRange } from './process-study';
import { blueSteps, taughtBeat } from './skip-blue';
import { earlyReviews } from './review/early';
import { lateReviews } from './review/late';
import { reviewReasons } from './review/reasons';

/**
 * Many micro-questions ask about a previous event, or come after a still
 * summary. Show the evidence for the answer, even when it needs another view.
 * The authored tables are numbered as in the player, starting at one.
 */
export function questionReview(week: number, stage: StageDef, k: number, skipBlue: boolean) {
  if (!stage.beats[k]?.ask) return;
  const reviews = week <= 13 ? earlyReviews : lateReviews;
  const source = week + '/' + stage.id + '/' + (k + 1);
  const target = reviews[source] ?? k + 1;
  if (!target || !stage.beats[target - 1]) return;
  const step = target - 1;
  const question = stage.beats[k];
  const ask = (skipBlue ? taughtBeat(question) : question).ask;
  if (!ask || (skipBlue && (blueSteps(stage)[k] || blueSteps(stage)[step]))) return;
  const clip = studyRange(stage, step, week);
  const view = viewOfBeat(stage, step);
  if (!clip || !view) return;
  // A specially abbreviated question keeps its own taught answer.
  const reason = skipBlue && question.plain?.ask ? ask.options[ask.answer] : reviewReasons[source];
  const prompt: [string, string] | undefined = reason ? [ask.q, reason] : undefined;
  return { k: step, view, time: clip.from, prompt };
}
