import { describe, expect, it } from 'vitest';
import { mergeSnapshot, SYNC_KEYS } from '@/lib/account/snapshot';
import { COURSE_FIGURE_PROGRESS_KEY } from '@/lib/course-figure-progress';
import { DECK_SCORE_KEY, eskemaKey, LATER_KEY, mergeFigureProgress, mergeLater, mergePdfScore, PDF_SCORE_KEY } from '@/lib/image-progress-sync';

/** Image study progress travels with the account and two devices merge without losing or resurrecting ratings. */
describe('image progress sync', () => {
  it('every image store is synced', () => {
    for (const k of [COURSE_FIGURE_PROGRESS_KEY, PDF_SCORE_KEY, DECK_SCORE_KEY, LATER_KEY, eskemaKey(17)]) expect(SYNC_KEYS).toContain(k);
  });

  it('PDF tab: the later rating of a label wins, both ways', () => {
    const phone = { marks: { 'p-1-3': 1 }, known: {}, pending: {}, at: { 'p-1-3': 100 } };
    const laptop = { marks: {}, known: { 'p-1-3': 1 }, pending: {}, at: { 'p-1-3': 200 } };
    expect(mergeFigureProgress(phone, laptop)).toMatchObject({ marks: {}, known: { 'p-1-3': 1 } });
    expect(mergeFigureProgress(laptop, phone)).toMatchObject({ marks: {}, known: { 'p-1-3': 1 } });
    const redAgain = { marks: { 'p-1-3': 1 }, known: {}, pending: {}, at: { 'p-1-3': 300 } };
    expect(mergeFigureProgress(laptop, redAgain)).toMatchObject({ marks: { 'p-1-3': 1 }, known: {} });
  });

  it('PDF tab: labels rated on one device only are kept; untimed conflicts keep the red', () => {
    const a = { marks: { 'p-1-1': 2 }, known: { 'p-1-2': 1 }, pending: {} };
    const b = { marks: { 'p-1-1': 1, 'p-1-5': 2 }, known: {}, pending: { 'q-2': { marks: {}, known: {}, grouping: 1 } } };
    const out = mergeFigureProgress(a, b) as { marks: object; known: object; pending: object };
    expect(out.marks).toEqual({ 'p-1-1': 1, 'p-1-5': 2 });
    expect(out.known).toEqual({ 'p-1-2': 1 });
    expect(Object.keys(out.pending)).toEqual(['q-2']);
  });

  it('Lehentasunak: the later answer wins; Gerorako: removing reaches the other device', () => {
    expect(mergePdfScore({ f: { last: 'miss', ok: 0, n: 1, t: 5 } }, { f: { last: 'ok', ok: 1, n: 2, t: 9 } })).toEqual({ f: { last: 'ok', ok: 1, n: 2, t: 9 } });
    expect(mergeLater({ 'pdf:x': { on: true, t: 1 } }, { 'pdf:x': { on: false, t: 2 }, 'bel:y': { on: true, t: 3 } })).toEqual({ 'pdf:x': { on: false, t: 2 }, 'bel:y': { on: true, t: 3 } });
  });

  it('a snapshot merge carries the image stores', () => {
    const merged = mergeSnapshot({ [LATER_KEY]: { 'pdf:x': { on: true, t: 1 } } }, { [PDF_SCORE_KEY]: { f: { last: 'ok', ok: 1, n: 1, t: 1 } } });
    expect(merged[LATER_KEY]).toBeTruthy();
    expect(merged[PDF_SCORE_KEY]).toBeTruthy();
  });
});
