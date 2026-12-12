import { expect,test } from 'vitest';
import { existsSync } from 'node:fs';
import { studyPlan, overlap } from '@/lib/exam-balanced';
import { extracts,finalById } from '@/lib/exam-study';
import { bankById } from '@/lib/exam-photos';
import { buildHints } from '@/lib/exam-hint-photos';
import { moment } from '@/lib/exam-audio';
import clues from '@/content/azterketa/class-clues.json';
import topics from '@/content/azterketa/class-topics.json';
import signals from '@/content/azterketa/class-signals.json';
import highlights from '@/content/azterketa/class-highlights.json';
import transfer from '@/content/azterketa/visual-transfer.json';
import emphasis from '@/content/azterketa/class-emphasis.json';

const material={clues,topics,signals,highlights,transfer,emphasis};
const plans=studyPlan(material);
const items=plans.flatMap(r=>r.entries);
test('each topic has a short first round with an alternative view and a link to class or written evidence',()=>{
  expect(plans).toHaveLength(22);
  for(const plan of plans){
    expect(plan.first.length).toBeGreaterThanOrEqual(2);
    expect(plan.first.length).toBeLessThanOrEqual(3);
    expect(plan.first.some(p=>!p.exact.length&&(p.tasks.length||p.focus.length))).toBe(true);
    expect(plan.entries.some(p=>p.tasks.length)).toBe(true);
    expect(plan.entries.some(p=>p.focus.length)).toBe(true);
    expect(plan.entries.every(p=>p.topic===p.figure.topic)).toBe(true);
    expect(plan.first.every(p=>p.notes.length||p.tasks.length||p.focus.length||p.exact.length)).toBe(true);
    for(const p of plan.entries){
      const f=p.figure;
      const path=f.page===f.id?'belortzioak-irudiak/'+f.id+'.webp':'irudiak-pdf/'+f.page+'.jpg';
      expect(existsSync('public/'+path),path).toBe(true);
      expect(p.prompt.length).toBeGreaterThan(15);
    }
  }
  expect(new Set(items.map(p=>p.code)).size).toBe(items.length);
});

test('preserves explicit warnings and the two independent reviews, without counting one photo twice',()=>{
  const direct=buildHints(clues,highlights).filter(q=>q.explicit).map(moment).sort();
  expect(plans.flatMap(p=>p.first.flatMap(x=>x.warnings.map(moment))).sort()).toEqual(direct);
  expect(items.flatMap(q=>q.tasks)).toHaveLength(transfer.flatMap(t=>t.items).length);
  expect(items.flatMap(q=>q.focus)).toHaveLength(emphasis.flatMap(t=>t.items.filter(r=>r.kind!=='exclude')).length);
  expect(overlap).toMatchObject({all:{total:46,count:[12,15,19,0]},same:5,earlier:8});
  const altered=structuredClone(material);
  altered.emphasis[0].items[0].kind='exclude';
  const alteredPlan=studyPlan(altered)[0];
  expect(alteredPlan.entries.some(q=>q.code===altered.emphasis[0].items[0].code)).toBe(false);
});
test('all transfer references resolve to the intended topic',()=>{
  for(const {topic,tasks} of items)for(const task of tasks){
    expect(task.tests.length+task.parts.length+task.bank.length).toBeGreaterThan(0);
    for(const id of task.tests)expect(finalById.get(id)?.topic,id).toBe(topic);
    for(const uid of task.parts)expect(extracts.find(q=>q.uid===uid)?.topic,uid).toBe(topic);
    for(const id of task.bank)expect(bankById.get(id)?.topic,'Bank '+id).toBe(topic);
  }
});
