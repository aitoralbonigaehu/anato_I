import { readFileSync } from 'node:fs';
import { expect,test } from 'vitest';
import { bankById, photographicLinks, photosById, testsById } from '@/lib/exam-photos';
import { extracts, finalById, stepMinutes, stepNames, studyTopics } from '@/lib/exam-study';
import { photoSelections, selections } from '@/lib/exam-priorities';
import { pinById } from '@/lib/exam-locations';
import { drawings } from '@/components/shell/ExamDrawings';

const reference=(id:string)=>id.startsWith('#')?photosById.has(id.slice(1)):testsById.has(id);
test('all 22 short chapters have a diagram, a table, source passages, real exercises and two explicit practice transfers',()=>{
  const known=new Set(Array.from({length:24},(_,i)=>{
    const source=readFileSync('content/notes-text/w'+(i+1)+'.ts','utf8');
    return (JSON.parse(source.slice(source.indexOf(' = ')+3).trim().replace(/;$/,'')) as {id:string}[]).map(b=>b.id);
  }).flat());
  expect(stepMinutes.reduce((s,n)=>s+n,0)).toBe(15);
  expect(stepNames.length).toBe(stepMinutes.length);
  expect(studyTopics).toHaveLength(22);
  for(const [i,t] of studyTopics.entries()){
    for(const unit of [t,t.theory,t.turn,t.visual,t.first,t.lesson,selections[i],photoSelections[i]])expect(unit.topic).toBe(i+1);
    expect(drawings[t.topic]?.labels.length).toBeGreaterThan(1);
    expect(t.first.points.length).toBe(3);
    expect(t.theory.rows.every(r=>r.length===3&&r.every(Boolean))).toBe(true);
    for(const group of [t.theory,t.turn,...t.tests]){
      expect(group.anchors.length).toBeGreaterThan(0);
      for(const anchor of group.anchors)expect(known.has(anchor),anchor).toBe(true);
    }
    expect(pinById.get(t.visual.uid)?.refs,t.visual.uid).toHaveLength(0);
    expect(t.quick.length+t.quickParts.length).toBe(t.topic===9?1:3);
    expect(photographicLinks.find(c=>c.id===t.photoGroup)?.topics).toContain(t.topic);
  }
  expect(studyTopics[8].tests).toHaveLength(0);
});

test('each final is present once and any merged version has the same ordered options',()=>{
  const variants=studyTopics.flatMap(t=>t.versions);
  expect(variants).toHaveLength(103);
  const ids=variants.flatMap(q=>q.group);
  expect(ids.sort()).toEqual([...testsById.keys()].sort());
  expect(finalById.size).toBe(111);
  const clean=(s:string)=>s.toLowerCase().replace('gustiak','guztiak').replace(/[^a-z0-9]/g,'');
  for(const q of finalById.values()){
    expect(q.options.length).toBeLessThanOrEqual(5);
    expect(q.answer.length).toBeGreaterThan(3);
    expect(q.why.length).toBeGreaterThan(12);
    expect(q.bank.every(n=>bankById.has(n))).toBe(true);
    if(q.key.length!==1)expect(q.note,q.id).toBeTruthy();
    for(const letter of q.key)expect(q.options['ABCDE'.indexOf(letter)],q.id).toBeTruthy();
    for(const id of q.group){
      const other=finalById.get(id)!;
      expect(q.options.map(clean)).toEqual(other.options.map(clean));
      expect(q.key).toBe(other.key);
    }
  }
  expect(finalById.get('B10')!.group).not.toContain('C5');
  expect(finalById.get('C13')!.group).not.toContain('E3');
  expect(finalById.get('D4')!.key).toBe('AE');
  expect(finalById.get('C10')!.key).toBe('');
});

test('prior partial matches exclude same-course, later and undated records',()=>{
  expect(extracts).toHaveLength(150);
  expect(extracts.filter(e=>e.image)).toHaveLength(29);
  for(const p of extracts){
    expect([...p.exact,...p.near].every(reference)).toBe(true);
    expect([...p.prior,...p.priorNear].every(id=>'ABCDEF'.indexOf(id.replace('#','')[0])>=p.before)).toBe(true);
    if(p.before>=6)expect([...p.prior,...p.priorNear]).toEqual([]);
  }
  const earlier=studyTopics.flatMap(t=>t.earlier);
  for(const [prefix,same,near] of [['E',6,9],['#E',2,6]] as const){
    const hits=earlier.filter(e=>e.id.startsWith(prefix));
    expect(hits.filter(e=>e.exact.length)).toHaveLength(same);
    expect(hits.filter(e=>!e.exact.length)).toHaveLength(near);
  }
});

test('the short route only shows selected targets, starting with five visible arrows per topic',()=>{
  const items=photoSelections.flatMap(t=>t.points);
  expect(items).toHaveLength(162);
  expect(new Set(items.map(p=>p.uid)).size).toBe(160);
  expect(new Set(items.map(p=>p.pin.board.code)).size).toBe(61);
  for(const t of photoSelections){
    expect(t.points.filter(i=>i.index<5)).toHaveLength(5);
    expect(t.points.every(i=>i.pin&&i.spot?.find&&i.spot.distinguish&&i.refs.every(reference)&&i.reason.length>12)).toBe(true);
    expect(new Set(t.points.map(i=>i.uid)).size).toBe(t.points.length);
    expect(t.plates.flatMap(p=>p.targets).map(p=>p.uid).sort()).toEqual(t.points.map(p=>p.uid).sort());
  }
  const digest=photoSelections[13];
  expect(digest.points).toHaveLength(17);
  expect(digest.plates).toHaveLength(9);
  expect(digest.points.slice(0,5).flatMap(p=>p.refs.filter(r=>r.startsWith('#'))).sort()).toEqual(['#D13','#E12','#E13','#F2','#F7']);
  expect([...photosById.keys()].filter(id=>!items.some(p=>p.refs.includes('#'+id)))).toEqual(['D14']);
  expect(studyTopics[13].pictures.some(r=>r.id==='D14'&&!r.pin)).toBe(true);
  for(const t of selections){
    for(const row of t.items)expect((!row.uid||row.pin)&&row.refs.every(reference),row.name).toBeTruthy();
  }
});
