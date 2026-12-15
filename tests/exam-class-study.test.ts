import { test,expect } from 'vitest';
import { classSelections, classFigure, panelPassages } from '@/lib/exam-class-study';
import { photosById, testsById } from '@/lib/exam-photos';
import { existsSync } from 'node:fs';
import { buildHints } from '@/lib/exam-hint-photos';
import classClues from '@/content/azterketa/class-clues.json';
import classTopics from '@/content/azterketa/class-topics.json';
import highlights from '@/content/azterketa/class-highlights.json';
import signals from '@/content/azterketa/class-signals.json';
import { moment, passages, photoHistory, searchNotes } from '@/lib/exam-audio';
import { extracts, finalById } from '@/lib/exam-study';
const hintPhotos=buildHints(classClues,highlights);
const topicHintCount=(n:number)=>hintPhotos.filter(q=>!n||q.topic===n).length;

test('audio counts distinguish unique timestamps, duplicate classes and evidence levels',()=>{
  const grouped=passages(classClues,0);
  expect(grouped).toHaveLength(222);
  expect(grouped.filter(list=>list.length===2)).toHaveLength(2);
  expect(grouped.filter(([q])=>q.tag==='Azterketa')).toHaveLength(23);
  expect(grouped.some(list=>searchNotes(list,'UBULA'))).toBe(true);
  expect(signals).toHaveLength(22);
  expect(signals.reduce((sum,row)=>sum+row.blocks,0)).toBe(3279);
  for(const row of signals){
    const notes=passages(classClues,row.topic).flat();
    expect(row.signals.length).toBeGreaterThan(3);
    for(const entry of row.signals){
      expect(entry.hits).toBeLessThanOrEqual(row.blocks);
      expect(entry.hits).toBeGreaterThanOrEqual(entry.moments.length);
      expect(entry.sessions).not.toContain(12);
      expect(entry.sessions).toContain(entry.peak[0]);
      expect(entry.peak[2]).toBeLessThanOrEqual(entry.hits);
      for(const id of entry.tests)expect(finalById.get(id)?.topic).toBe(row.topic);
      for(const id of entry.parts)expect(extracts.find(q=>q.uid===id)?.topic).toBe(row.topic);
      for(const m of entry.moments)expect(notes.some(q=>moment(q)===m)).toBe(true);
      for(const code of entry.codes)expect(notes.some(q=>q.code===code&&entry.moments.includes(moment(q)))).toBe(true);
    }
  }
  expect(photoHistory('11.01').find(x=>x.row.id==='E7')?.level).toBe(2);
  expect(photoHistory('11.06').find(x=>x.row.id==='E7')?.level).toBe(0);
  for(const hint of hintPhotos)for(const {level,row} of photoHistory(hint.code)){
    if(level===0)expect(row.photo.image&&!row.photo.approximate&&row.photo.figure.id===classFigure(hint.code)?.id).toBe(true);
    if(!row.photo.image)expect(level).toBe(3);
  }
});

test('class practice keeps priority arrows grouped into plates in all 22 topics',()=>{
  expect(classSelections.map(t=>t.topic)).toEqual(Array.from({length:22},(_,i)=>i+1));
  for (const t of classSelections) {
    expect(t.plates.length).toBeGreaterThan(0);
    expect(t.plates.flatMap(p=>p.targets)).toEqual(t.points);
    expect(new Set(t.points.map(p=>p.uid)).size).toBe(t.points.length);
    for(const p of t.points){
      expect(p.pin.uid).toBe(p.uid);
      expect(p.name.length).toBeGreaterThan(1);
      expect(p.why.length).toBeGreaterThan(20);
      expect(p.pin.board.card).toBeDefined();
      for(const x of [p.pin.x,p.pin.y])expect(x>0&&x<100).toBe(true);
      for(const id of p.refs)expect(id.startsWith('#')?photosById.has(id.slice(1)):testsById.has(id)).toBe(true);
    }
  }
});
test('all timed clues have a source, and illustrative material exists locally',()=>{
  expect(new Set(classClues.map(c=>c.session)).size).toBe(26);
  expect(new Set(classClues.map(c=>c.session+'-'+c.time)).size).toBe(225);
  expect(classTopics).toHaveLength(22);
  for (const q of classClues) {
    expect(q.time).toMatch(/^\d\d:\d\d$/);
    expect(q.page).toBeGreaterThan(0);
    expect(q.study&&q.why&&q.text).toBeTruthy();
    if(q.code){
      const f=classFigure(q.code)!;
      expect(f.topic).toBe(q.topic);
      expect(existsSync(f.page===f.id?'public/belortzioak-irudiak/'+f.id+'.webp':'public/irudiak-pdf/'+f.page+'.jpg')).toBe(true);
    }
  }
});
test('duplicate heart recording, palate cut and final eye illustrations stay distinct',()=>{
  expect(panelPassages(classClues,11,'11.01').map(c=>c.session)).not.toContain(12);
  expect(panelPassages(classClues,18,'E9').some(q=>q.time==='17:42')).toBe(true);
  expect(panelPassages(classClues,22,'E5').some(q=>q.time==='06:49')).toBe(true);
  expect(classFigure('SAB')?.page).not.toBe(classFigure('18.01')?.page);
});
test('one-tap view gives every topic a picture and a verbatim hint, warnings first',()=>{
  const explicit=hintPhotos.filter(q=>q.explicit);
  expect(explicit).toHaveLength(14);
  expect(hintPhotos.slice(0,explicit.length)).toEqual(explicit);
  expect(hintPhotos[0].excerpt).toContain('beti jausten da azterketan');
  expect(topicHintCount(0)).toBe(140);
  for(let n=1;n<=22;n++)expect(topicHintCount(n)).toBeGreaterThan(0);
  for(const q of hintPhotos){
    expect(q.session).not.toBe(12);
    expect(q.text).toContain(q.excerpt);
    expect(q.excerpt.length).toBeGreaterThan(10);
    expect(classFigure(q.code)?.topic).toBe(q.topic);
    expect(q.explicit).toBe(q.tag==='Azterketa');
  }
});
