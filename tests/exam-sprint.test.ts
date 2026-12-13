import { describe, expect, it, vi } from 'vitest';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { hitsMinutes, sprint, sprintHits, type Block, type Leaf, type Mark } from '@/content/azterketa/sprint';
import { paceAt, sprintTopics, tags, totalMinutes } from '@/lib/exam-sprint';
import { photosById, testsById } from '@/lib/exam-photos';
import { ExamSprint } from '@/components/shell/ExamSprint';

vi.mock('next/navigation', () => ({ useRouter: () => ({ push: vi.fn() }) }));

const leaves = (node: Leaf): Leaf[] => [node, ...(node.k ?? []).flatMap(leaves)];
function marksOf(block: Block): Mark[] {
  if (block.kind === 'tree') return leaves(block.root);
  if (block.kind === 'chain') return block.steps;
  if (block.kind === 'table') return block.rows;
  return block.sides.flatMap(side => [side, ...side.items]);
}
function wordsOf(block: Block): string[] {
  if (block.kind === 'tree') return leaves(block.root).map(n => n.t);
  if (block.kind === 'chain') return block.steps.map(n => n.t);
  if (block.kind === 'table') return block.rows.flatMap(r => r.c);
  return block.sides.flatMap(side => [side.name, ...side.items.map(n => n.t)]);
}
const exists = (id: string) => id.startsWith('#') ? photosById.has(id.slice(1)) : testsById.has(id);

describe('40-minute review inside Beste batzuk', () => {
  it('covers the 22 topics in order and fits in forty minutes', () => {
    expect(sprint.map(t => t.topic)).toEqual(Array.from({ length: 22 }, (_, i) => i + 1));
    expect(totalMinutes).toBe(40);
    for (const t of sprint) {
      expect(t.blocks.length, 'topic ' + t.topic).toBeGreaterThan(0);
      expect(t.minutes).toBeGreaterThanOrEqual(1);
    }
    expect(paceAt(0)).toBe(0);
    expect(paceAt(hitsMinutes)).toBe(1);
    expect(paceAt(39.9)).toBe(22);
    expect(paceAt(40)).toBe(23);
  });

  it('only cites exam items that exist, and never leaves a cell or a name empty', () => {
    for (const t of sprint) for (const block of t.blocks) {
      expect(block.title.trim(), 'topic ' + t.topic).not.toBe('');
      for (const word of wordsOf(block)) expect(word.trim(), t.topic + ' · ' + block.title).not.toBe('');
      for (const mark of marksOf(block)) for (const id of mark.refs ?? []) expect(exists(id), t.topic + ' · ' + id).toBe(true);
      if (block.kind === 'table') for (const row of block.rows) expect(row.c, t.topic + ' · ' + block.title).toHaveLength(block.cols.length);
      if (block.kind === 'versus') expect(block.sides.length).toBeGreaterThan(1);
    }
    for (const hit of sprintHits) {
      expect(hit.topic).toBeGreaterThanOrEqual(1);
      expect(hit.topic).toBeLessThanOrEqual(22);
      for (const id of hit.refs ?? []) expect(exists(id), 'hit ' + id).toBe(true);
    }
    expect(sprintHits.map(h => h.n)).toEqual([...sprintHits.map(h => h.n)].sort((a, b) => b - a));
  });

  it('marks in a scheme what last year asked in each topic', () => {
    // Every written question of the two 2025–26 calls is answered in its topic's list…
    const asked = sprintTopics.flatMap(t => t.asked);
    const lastYear = [...testsById.keys()].filter(id => 'EF'.includes(id[0]));
    expect(asked.map(q => q.id).sort()).toEqual(lastYear.sort());
    for (const q of asked) expect(q.answer.trim(), q.id).not.toBe('');
    // …and at least three of every four are also lit on a line of a scheme.
    const lit = new Set(sprint.flatMap(t => t.blocks.flatMap(marksOf)).flatMap(m => m.refs ?? []));
    const shown = lastYear.filter(id => lit.has(id));
    expect(shown.length / lastYear.length).toBeGreaterThan(0.75);
    // Every structure pointed at in a 2025–26 picture is listed in its topic.
    const pointed = sprintTopics.flatMap(t => t.pointed.map(p => p.id)).sort();
    expect(pointed).toEqual([...photosById.keys()].filter(id => 'EF'.includes(id[0])).sort());
  });

  it('shows the likeliest arrows of every topic, last year first', () => {
    for (const t of sprintTopics) {
      expect(t.photos.length, 'topic ' + t.topic).toBeGreaterThanOrEqual(3);
      const recent = t.photos.map(p => p.refs.some(id => /^#[EF]/.test(id)));
      expect(recent, 'topic ' + t.topic).toEqual([...recent].sort((a, b) => Number(b) - Number(a)));
      expect(new Set(t.photos.map(p => p.pin.uid)).size).toBe(t.photos.length);
    }
  });

  it('reads the chips: last year, earlier calls, bank count and this year\'s partial', () => {
    const t = tags({ refs: ['A11', 'D3', 'E12', '#F7'], n: 5, p: true });
    expect(t.last.map(x => x.label)).toEqual(['O 25–26', 'E 25–26 · irudia']);
    expect(t.earlier).toEqual(['O 21', 'O 23–24']);
    expect([t.bank, t.partial, t.hot]).toEqual([5, true, true]);
    expect(tags({}).any).toBe(false);
    expect(tags({ refs: ['A1'] }).hot).toBe(false);
  });

  it('renders every topic with its scheme and its opening list', () => {
    const html = renderToStaticMarkup(createElement(ExamSprint, { exit: () => {}, openTopic: () => {} }));
    expect(html).toContain('40 minutuan, dena');
    expect(html).toContain('Lehenik, gehien errepikatzen dena');
    for (const t of sprintTopics) {
      expect(html).toContain('id="g' + t.topic + '"');
      expect(html).toContain(t.heading);
    }
    expect(html).toContain('Iaz galdetua');
    expect(html).toContain('Peritoneo barruan ala kanpoan?');
  });
});
