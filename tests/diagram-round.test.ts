import { describe, expect, it } from 'vitest';
import { blank, choose, move, numbersFor, reconcile, restart } from '@/lib/sim/diagram-round';

const labels = (...ids: string[]) => new Map(ids.map(id => [id, id.toUpperCase()]));
const start = () => reconcile(blank('frame'), labels('a', 'b', 'c'), ['c']);

describe('diagram practice', () => {
  it('uses the lesson order for questions and sorted IDs for the five distinct labels', () => {
    const visible = labels('a', 'b', 'c', 'd', 'e', 'f');
    visible.set('duplicate', 'A');
    const r = reconcile(blank('frame'), visible, ['f', 'a', 'duplicate', 'missing']);
    expect(r.order).toEqual(['f', 'a', 'b', 'c', 'd']);
    expect(numbersFor(r).map(p => p.id)).toEqual(['a', 'b', 'c', 'd', 'f']);
    expect(reconcile(r, visible, ['e'])).toBe(r);
  });

  it('records each missed target once, allows retries and locks a solved target', () => {
    const r = start();
    expect(choose(r, 'unknown')).toBe(r);
    const retry = choose(choose(r, 'a'), 'b');
    expect(retry).toMatchObject({ picked: 'b', missed: ['c'], solved: [] });
    const solved = choose(retry, 'c');
    expect(solved).toMatchObject({ picked: 'c', missed: ['c'], solved: ['c'] });
    expect(choose(solved, 'a')).toBe(solved);
    expect(choose(solved, 'c', true)).toBe(solved);
    expect(r.missed).toEqual([]);
  });

  it('returns to pending targets before finishing, restoring feedback when going back', () => {
    const last = choose(move(start(), -1), 'b', true);
    expect(last).toMatchObject({ picked: 'b', missed: ['b'], solved: ['b'] });
    const first = move(last, 1);
    expect(first).toMatchObject({ index: 0, done: false, picked: null });
    expect(move(first, -1).picked).toBe('b');
    const all = choose(move(choose(first, 'c'), 1), 'a');
    expect(all.done).toBe(false);
    const done = move(all, 1);
    expect(done).toMatchObject({ done: true, missed: ['b'] });
    expect(move(done, -1)).toBe(done);
    expect(choose(done, 'a')).toBe(done);
  });

  it('repeats only difficult targets with all distractors and rotates numbers each time', () => {
    const first = choose(choose(start(), 'b'), 'c');
    const second = choose(move(first, 1), 'a');
    const done = move(choose(move(second, 1), 'b', true), 1);
    const review = restart(done, true);
    expect(review).toMatchObject({ order: ['b', 'c'], index: 0, picked: null, solved: [], missed: [], lap: 1, done: false });
    expect(reconcile(review, labels('a', 'b', 'c'), [])).toBe(review);
    expect(numbersFor(review).map(p => p.id)).toEqual(['b', 'c', 'a']);
    expect(numbersFor(choose(review, 'a'))).toEqual(numbersFor(review));
    const full = restart(review, false);
    expect(full.order).toEqual(['b', 'c', 'a']);
    expect(numbersFor(full).map(p => p.id)).toEqual(['c', 'a', 'b']);
    expect(restart(full, true)).toBe(full);
  });

  it('retains visible results but drops obsolete answers and renamed points', () => {
    const retry = choose(move(choose(start(), 'c'), 1), 'b');
    const changed = reconcile(retry, labels('c', 'a', 'd'), []);
    expect(changed).toMatchObject({ order: ['c', 'a', 'd'], solved: ['c'], missed: ['a'], index: 1, picked: null });
    const renamed = labels('c', 'a', 'd');
    renamed.set('c', 'Other');
    expect(reconcile(changed, renamed, []).solved).toEqual([]);
  });

  it('does not ask about distractors while the review target is hidden', () => {
    const review = restart(choose(start(), 'c', true), true);
    const cleared = restart(reconcile(review, labels(), []), false);
    expect(reconcile(cleared, labels('a', 'b'), []).order).toEqual(['a', 'b']);
    const hidden = reconcile(review, labels('a', 'b', 'd', 'e', 'f'), []);
    expect(hidden.order).toEqual([]);
    expect(move(hidden, 1)).toBe(hidden);
    expect(restart(hidden, false).order).toHaveLength(5);
    const back = reconcile(hidden, labels('a', 'b', 'd', 'e', 'f', 'c'), []);
    expect(back.order).toEqual(['c']);
    expect(numbersFor(back)).toContainEqual({ id: 'c', name: 'C' });
    expect(move(choose(back, 'c'), 1).done).toBe(true);
  });

  it('waits after the last visible answer and resumes with the missing review target', () => {
    let r = reconcile(blank('frame'), labels('a', 'b', 'c'), []);
    for (const id of ['a', 'b']) r = move(choose(choose(r, 'c'), id), 1);
    const review = restart(move(choose(r, 'c'), 1), true);
    expect(review.review).toEqual(['b', 'a']);
    const partial = reconcile(review, labels('a', 'c'), []);
    const waiting = move(choose(partial, 'a'), 1);
    expect(waiting).toMatchObject({ done: false, picked: null, solved: ['a'], review: ['b', 'a'] });
    expect(waiting.order[waiting.index]).toBeUndefined();
    expect(choose(waiting, 'c')).toBe(waiting);
    expect(reconcile(waiting, labels('c', 'a'), [])).toBe(waiting);
    const back = reconcile(waiting, labels('a', 'b', 'c'), []);
    expect(back.order[back.index]).toBe('b');
    expect(back.picked).toBeNull();
    expect(move(choose(back, 'b'), 1)).toMatchObject({ done: true, solved: ['a', 'b'], missed: [] });
  });

  it('keeps mistakes across empty and single-label views and can review a hidden mistake again', () => {
    const review = restart(choose(move(choose(start(), 'c', true), 1), 'a', true), true);
    const retry = choose(review, 'b');
    const empty = reconcile(retry, labels(), []);
    expect(empty).toMatchObject({ solved: [], missed: ['a'], picked: null, done: false });
    const single = reconcile(empty, labels('a'), []);
    expect(choose(single, 'a')).toBe(single);
    expect(choose(single, 'a', true)).toBe(single);
    const solved = choose(reconcile(single, labels('a', 'b'), []), 'a');
    const next = reconcile(solved, labels('b', 'c'), []);
    expect(next).toMatchObject({ solved: ['a'], missed: ['a'], order: ['c'], picked: null });
    const back = reconcile(next, labels('a', 'b', 'c'), []);
    expect(back.order[back.index]).toBe('c');
    expect(move(back, -1).picked).toBe('a');
    const done = move(choose(next, 'c'), 1);
    expect(done).toMatchObject({ done: true, solved: ['a', 'c'], missed: ['a'] });
    const again = restart(reconcile(done, labels(), []), true);
    expect(again).toMatchObject({ review: ['a'], solved: [], missed: [], order: [], done: false });
    const restored = reconcile(again, labels('b', 'a'), []);
    expect(restored.order).toEqual(['a']);
    expect(move(choose(restored, 'a'), 1).done).toBe(true);
  });

  it('handles empty frames, then one label, then more arriving asynchronously', () => {
    const empty = reconcile(blank('frame'), labels(), []);
    expect(empty.ready).toBe(true);
    expect(move(empty, -1)).toBe(empty);
    expect(numbersFor(empty)).toEqual([]);
    const single = reconcile(empty, labels('a'), []);
    expect(move(single, 1)).toBe(single);
    const done = move(choose(single, 'a'), 1);
    expect(done.done).toBe(true);
    expect(reconcile(done, labels('a', 'b'), [])).toMatchObject({ done: false, solved: ['a'], order: ['a', 'b'] });
  });
});
