import { describe, expect, it } from 'vitest';
import { getWeek, weeks } from '@/content/registry';
import { questionReview } from '@/lib/sim/question-review';
import { earlyReviews } from '@/lib/sim/review/early';
import { lateReviews } from '@/lib/sim/review/late';
import { reviewReasons } from '@/lib/sim/review/reasons';
import { blueSteps, taughtBeat } from '@/lib/sim/skip-blue';
import { studyRange } from '@/lib/sim/process-study';
import { viewOfBeat } from '@/lib/sim/beat-completion';

const stageAt = (week: number, id: string) => getWeek(week)!.stages.find(s => s.id === id)!;

describe('return from a micro-question to the movement that explains it', () => {
  it('resolves every teaching exception in its own stage and course group', () => {
    for (const [source, target] of Object.entries({ ...earlyReviews, ...lateReviews })) {
      const [w, id, n] = source.split('/');
      const stage = stageAt(+w, id);
      expect(stage.beats[+n - 1]?.ask, source).toBeDefined();
      const review = questionReview(+w, stage, +n - 1, false);
      if (target === false) {
        expect(review, source).toBeUndefined();
        continue;
      }
      expect(review?.k, source).toBe(target - 1);
      expect(review?.view, source).toBe(viewOfBeat(stage, target - 1));
      expect(review?.time, source).toBe(studyRange(stage, target - 1, +w)?.from);
    }
  });

  it('never sends the learner to excluded content, an empty range or another question', () => {
    let offered = 0, redirected = 0;
    for (const { week, stages } of weeks) for (const stage of stages) {
      const skipped = blueSteps(stage);
      stage.beats.forEach(({ ask }, k) => {
        const r = questionReview(week, stage, k, false);
        const taught = questionReview(week, stage, k, true);
        if (!ask) expect(r).toBeUndefined();
        if (!r) { expect(taught).toBeUndefined(); return; }
        offered++;
        if (r.k !== k) redirected++;
        if (!taughtBeat(stage.beats[k]).ask || skipped[k] || skipped[r.k]) expect(taught).toBeUndefined();
        else expect(taught).toMatchObject({ k: r.k, time: r.time, view: r.view });
        expect(r.time).toBeGreaterThanOrEqual(stage.beats[r.k].at - 1e-6);
        expect(studyRange(stage, r.k, week)!.to).toBeGreaterThan(r.time);
        expect(stage.views.map(v => v.id)).toContain(r.view);
      });
    }
    expect(offered).toBeGreaterThanOrEqual(339);
    expect(redirected).toBeGreaterThanOrEqual(89);
  });

  it('explains the question that was missed even when a different step supplies the drawing', () => {
    for (const [source, reason] of Object.entries(reviewReasons)) {
      const [w, id, n] = source.split('/');
      const stage = stageAt(+w, id);
      const question = stage.beats[+n - 1].ask!;
      expect(questionReview(+w, stage, +n - 1, false)?.prompt, source).toEqual([question.q, reason]);
    }
    expect(questionReview(23, stageAt(23, 'xixkuaren-atalak'), 4, true)).toBeUndefined();
    expect(questionReview(15, stageAt(15, 'mesonefros-hodixkak'), 3, true)).toBeUndefined();
  });

  it('shows reopening, the dorsolateral route and the arterial trunk in the right view', () => {
    expect(questionReview(24, stageAt(24, 'betazalak'), 1, true)?.k).toBe(2);
    expect(questionReview(4, stageAt(4, 'gandor-neurala'), 2, true)?.k).toBe(1);
    expect(questionReview(10, stageAt(10, 'atal-bulbarra'), 5, true)).toMatchObject({ k: 4, view: '3d' });
    expect(questionReview(24, stageAt(24, 'gorputz-ziliarra'), 5, true)).toBeUndefined();
  });
});
