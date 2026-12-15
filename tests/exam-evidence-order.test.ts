import { expect, test } from 'vitest';
import clues from '@/content/azterketa/class-clues.json';
import signals from '@/content/azterketa/class-signals.json';
import highlights from '@/content/azterketa/class-highlights.json';
import { moment, passages } from '@/lib/exam-audio';
import { buildHints } from '@/lib/exam-hint-photos';
import { createEvidence } from '@/lib/exam-evidence-order';

const order=createEvidence(clues,signals);
const hints=buildHints(clues,highlights).sort(order.compare);
const notes=passages(clues,0).map(([q])=>q).sort(order.compare);
const top=['11/23:22','13/28:22','11/36:00'];

test('ranking distinguishes recurring warnings, exam guidance and logistics',()=>{
  for(const rows of [hints,notes]){
    expect(rows.slice(0,3).map(moment)).toEqual(top);
    expect(rows.some(q=>q.session===12)).toBe(false);
    const tiers=rows.map(q=>order.note(q).tier);
    expect(tiers).toEqual([...tiers].sort((a,b)=>a-b));
  }
  expect(hints.filter(q=>order.note(q).tier<=2)).toHaveLength(14);
  expect(order.note(notes.find(q=>moment(q)==='26/48:48')!).tier).toBe(6);
  expect(order.note(notes.find(q=>moment(q)==='26/01:44')!).tier).toBe(2);
  expect(order.note(notes.find(q=>moment(q)==='11/25:15')!).tier).toBe(3);
  const palate=notes.find(q=>moment(q)==='20/20:01')!;
  expect(order.note(palate)).toEqual(order.note(hints.find(q=>moment(q)===moment(palate))!));
  expect(order.note(hints.find(q=>q.code==='SAB'&&!q.explicit)!).label).toBe('Beste abisu bat');
});

test('concepts mentioned incidentally do not inherit an explicit warning',()=>{
  const arteries=[...signals[11].signals].sort(order.compareSignals);
  expect(arteries[0].label).toBe('Enbor brakiozefalikoa');
  expect(order.signal(arteries[0]).tier).toBe(1);
  expect(order.signal(arteries.find(q=>q.label==='Karotida')!).tier).toBeGreaterThan(2);
  const digestive=[...signals[13].signals].sort(order.compareSignals);
  expect(digestive[0].label).toBe('Mesogastrioa');
  expect(order.signal(digestive[0]).tier).toBe(3);
  for(const row of signals){
    const ranked=[...row.signals].sort(order.compareSignals).map(s=>order.signal(s).tier);
    expect(ranked).toEqual([...ranked].sort((a,b)=>a-b));
  }
});
