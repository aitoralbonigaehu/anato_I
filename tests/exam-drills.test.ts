import { expect,test } from 'vitest';
import { readFileSync } from 'node:fs';
import { adapted,allDrills,byFamily,drillById,families,familyCount,familyResults,imageDrills,lessons,makeDeck,originals } from '@/lib/exam-drills';
import { bankById,testsById,photosById } from '@/lib/exam-photos';

test('every transcribed test and image reference has a study prompt, with a real passage in the notes',()=>{
  const keys=lessons.flatMap(u=>u.keys);
  const known=new Set(Array.from({length:24},(_,i)=>{
    const source=readFileSync('content/notes-text/w'+(i+1)+'.ts','utf8');
    return (JSON.parse(source.slice(source.indexOf(' = ')+3).trim().replace(/;$/,'')) as {id:string}[]).map(b=>b.id);
  }).flat());
  expect(lessons.map(l=>l.topic)).toEqual(Array.from({length:22},(_,i)=>i+1));
  for (const u of lessons){
    expect(u.keys.length).toBeGreaterThanOrEqual(6);
    expect(u.bridges).toHaveLength(2);
    expect(u.bridges.every(b=>lessons[b.to-1]&&b.to!==u.topic)).toBe(true);
    expect(allDrills.some(o=>o.topic===u.topic)).toBe(true);
  }
  const refs=new Set(keys.flatMap(k=>k.exams));
  expect(refs).toEqual(new Set([...testsById.keys(),...[...photosById.keys()].map(k=>'#'+k)]));
  for(const q of [...keys,...allDrills]){
    expect(q.anchors.length).toBeGreaterThan(0);
    for(const a of q.anchors)expect(known.has(a),a).toBe(true);
  }
});

test('each scored copy keeps all five original options in order, and ambiguous copies are never scored as originals',()=>{
  expect(drillById.size).toBe(allDrills.length);
  for(const q of allDrills){
    expect(q.options,q.uid).toHaveLength(5);
    expect(new Set(q.options.map(s=>s.trim().toLowerCase())).size,q.uid).toBe(5);
    expect(q.correct,q.uid).toBeGreaterThanOrEqual(0);
    expect(q.correct,q.uid).toBeLessThan(5);
    expect(q.why.trim().length,q.uid).toBeGreaterThan(12);
    expect(q.source.trim().length,q.uid).toBeGreaterThan(0);
  }
  for(const q of originals){
    const original=bankById.get(q.id)!.variants[q.versions[0]-1];
    expect(q.options).toEqual(original.options.map(o=>o.replace(/^[a-e]\)\s*/i,'')));
    expect(families.find(f=>f.id===q.id)?.versions??[]).not.toContain(q.versions[0]);
  }
});

test('all bank numbers and all transcriptions are traced, without adding points for incomplete copies',()=>{
  expect(familyCount(allDrills)).toBe(bankById.size);
  for(const [id,b] of bankById) {
    const group=byFamily.get(id)!;
    expect(group.length).toBeGreaterThan(0);
    expect(new Set(group.flatMap(q=>q.versions)),String(id)).toEqual(new Set(b.variants.map((_,j)=>j+1)));
    for(const q of group) {
      expect(q.topic).toBe(b.topic);
      expect(q.options.join(' ')).not.toMatch(/irakurgaitza|\?\?\?|Gai-esleipen/i);
      for(const v of q.versions)expect(q.source).toContain(b.variants[v-1].source);
    }
  }
  expect(byFamily.get(29)!.find(q=>q.versions.includes(3))!.versions).toContain(2);
  expect(byFamily.get(68)).toHaveLength(7);
  expect(drillById.get('19.1')!.cue).toContain('BEHEKO');
  expect(byFamily.get(152)![0].cue).toContain('GOIKO');
});

test('all marked conflicts produce separately answerable variants and one point per number',()=>{
  expect(families.flatMap(f=>f.versions)).toHaveLength(24);
  expect(familyCount(adapted)).toBe(14);
  expect(adapted).toHaveLength(33);
  for(const f of families)expect(f.variants.length).toBeGreaterThanOrEqual(2);
  const qs=byFamily.get(67)!.filter(q=>q.adapted);
  expect(qs.map(q=>q.label)).toEqual(['067.A','067.B']);
  const [a,b]=qs;
  expect(familyResults(qs,{[a.uid]:a.correct})).toEqual({total:1,correct:0,finished:0});
  expect(familyResults(qs,{[a.uid]:a.correct,[b.uid]:b.correct})).toEqual({total:1,correct:1,finished:1});
  expect(familyResults(qs,{[a.uid]:a.correct,[b.uid]:(b.correct+1)%5})).toEqual({total:1,correct:0,finished:1});
});

test('short rounds never repeat a parent, full practice covers every exercise exactly once',()=>{
  for(const pool of [allDrills,imageDrills,adapted]){
    const deck=makeDeck(pool,[],10);
    expect(familyCount(deck)).toBe(10);
    expect(deck).toHaveLength(10);
    expect(new Set(makeDeck(pool).map(q=>q.uid))).toEqual(new Set(pool.map(q=>q.uid)));
  }
  const batch=makeDeck(allDrills,[],20);
  expect(new Set(batch.map(q=>q.topic)).size).toBe(20);
  expect(familyCount(batch)).toBe(20);
});
