import { test,expect } from 'vitest';
import { classSelections, classClues, classFigure, classTopics, panelPassages } from '@/lib/exam-class-study';
import { photosById, testsById } from '@/lib/exam-photos';
import { existsSync } from 'node:fs';
import { hintPhotos,topicHintCount } from '@/lib/exam-hint-photos';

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
  expect(panelPassages(11,'11.01').map(c=>c.session)).not.toContain(12);
  expect(panelPassages(18,'E9').some(q=>q.time==='17:42')).toBe(true);
  expect(panelPassages(22,'E5').some(q=>q.time==='06:49')).toBe(true);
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
