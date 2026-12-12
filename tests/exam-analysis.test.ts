import { expect, test } from 'vitest';
import topics from '@/content/exam-analysis.json';
import atlas from '@/content/exam-image-order.json';
import bank from '@/content/exam-bank.json';
import { BEL_PLATES } from '@/content/belortzioak';
import { examReport, verbatim } from '@/lib/exam-report';
import stems from '@/content/exam-stems.json';

test('all views count distinct questions in syllabus order and never count a bank item as an exam', () => {
  for (const photos of [true,false]) for (const filter of [0,1,2]) {
    const report = examReport(photos,filter);
    expect(report.timeline.reduce((sum,r) => sum + r.total - r.counts[3], 0)).toEqual(report.prior);
    expect(report.items.map(r => r.topic)).toEqual(Array.from({length:22}, (_,i) => i+1));
    expect(report.total).toBe((photos ? [31,46,15] : [73,111,38])[filter]);
    for (const row of report.items) {
      expect(row.counts.reduce((x,y) => x+y)).toBe(row.questions.length);
      for (const question of row.questions) {
        expect(question.original).toBeTruthy();
        for (const pair of question.pairs) {
          expect(pair.index).not.toBe(question.index);
          expect(report.cols).toContain(pair.index);
        }
      }
    }
  }
  const normalize = (id: string) => stems[id as keyof typeof stems].toLowerCase().replace(/[^a-z0-9]/g,'');
  for (const group of verbatim) expect(new Set(group.ids.map(normalize)).size).toBe(1);
  expect(examReport(true,2).counts).toEqual([0,0,0,15]);
  expect(examReport(false,0).items[13].history).toEqual([2,3,2,3]);
});

test('one question per source number, including the incomplete transcripts', () => {
  const ids = topics.flatMap(t => t.questions.map(q => q.id));
  expect(new Set(ids).size).toBe(111);
  expect([...('ABCDEF')].map(letter => ids.filter(id => id.startsWith(letter)).length)).toEqual([16,20,18,19,20,18]);
  const photos = atlas.figures.flatMap(f => f.exams.map(exam => {
    const [date, n] = exam.split(' · ');
    const i = ['Ohikoa 2023–24', 'Ohikoa 2025–26', 'Ez-ohikoa 2025–26'].indexOf(date);
    return '#' + 'DEF'[i] + Number(n);
  }));
  expect(new Set(photos).size).toBe(46);
  expect(photos).toHaveLength(46);
  const known = new Set([...ids, ...photos]);
  for (const t of topics) {
    for (const item of [...t.branches, ...t.patterns]) {
      for (const id of item.refs) expect(known.has(id), id).toBe(true);
    }
    for (const group of t.patterns) {
      expect(new Set(group.refs.map(id => id.replace('#','')[0])).size).toBeGreaterThan(1);
    }
  }
});

test('Wuolah 79a and 79b stay distinct and every reference leads to a variant', () => {
  expect(bank).toHaveLength(158);
  expect(bank.flatMap(b => b.variants)).toHaveLength(257);
  const ids = bank.flatMap(b => b.w);
  expect(ids).toHaveLength(179);
  expect(new Set(ids)).toEqual(new Set(Array.from({ length: 178 }, (_, i) => String(i + 1)).filter(k => k !== '79').concat('79a', '79b')));
  bank.forEach((b, i) => {
    expect(b.id).toBe(i + 1);
    for (const id of b.w) expect(b.variants.some(v => v.source.includes('Wuolah · ' + id + '. galdera')),id).toBe(true);
    for (const v of b.variants) expect(v.options.length).toBeGreaterThan(0);
  });
  for (const t of topics) expect(bank[t.practice - 1].topic).toBe(t.topic);
});

test('the 22 study plans can be followed at high priority or in full', () => {
  expect(topics).toHaveLength(22);
  expect(new Set(atlas.figures.map(f => f.code)).size).toBe(271);
  for (const t of topics) expect(atlas.figures.filter(f => f.topic === t.topic)[0].level).toBe(1);
  for (const f of atlas.figures) {
    expect(f.parts.length).toBeGreaterThan(0);
    if (f.level === 1) expect(f.parts.some(p => p[4] === 1), f.code).toBe(true);
    const plate = BEL_PLATES.find(p => p.id === f.id);
    if (plate) expect(f.parts).toHaveLength(plate.items.length);
    else expect(f.size[0] * f.size[1]).toBeGreaterThan(0);
  }
});
