import { existsSync } from 'node:fs';
import { expect, test } from 'vitest';
import { bankById, byNumber, caseFigures, evidenceFor, ordered, photoCalls, photoCount, photographicLinks, photosById, testsById } from '@/lib/exam-photos';
import first from '@/content/azterketa/first.json';
import figures from '@/content/exam-image-order.json';
import { confirmedPair } from '@/lib/exam-photos';

test('every identification is attributed once, including list-only references', () => {
  const ids = ordered.flatMap(c=>c.refs);
  expect(new Set(ids).size).toBe(ids.length);
  expect(ids.sort()).toEqual([...photosById.keys()].sort());
  expect(photoCount).toBe(29);
  expect(photoCalls.map(t=>[t.saved,t.total])).toEqual([[0,16],[14,15],[15,15]]);
  expect(photosById.get('E12')?.image).toBe(false);
  expect(ordered.length).toBe(photographicLinks.length);
  expect(new Set(ordered.map(c=>c.id)).size).toBe(ordered.length);
});

test('same drawing, related panels, nearby targets and absent scans stay distinct', () => {
  const same = ordered.filter(q=>q.group==='same');
  expect(same.map(c=>c.id).sort()).toEqual(['burezurra','koriona','xixkuak']);
  for(const c of same) {
    const pair = confirmedPair(c);
    expect(pair.every(e=>c.refs.includes(e.id)&&e.image)).toBe(true);
    expect(pair.length).toBe(2);
    expect(pair[0].figure.id).toBe(pair[1].figure.id);
    expect(pair[0].target).not.toBe(pair[1].target);
  }
  for(const c of ordered.filter(q=>q.group==='serie')) {
    const pair=confirmedPair(c);
    expect(pair.every(e=>c.refs.includes(e.id)&&e.image)).toBe(true);
    expect(pair.length).toBe(2);
    expect(pair[0].figure.page).toBe(pair[1].figure.page);
    expect(pair[0].figure.id).not.toBe(pair[1].figure.id);
  }
  expect(photosById.get('E7')?.figure.code).toBe('11.06');
  expect(photosById.get('F14')?.figure.code).toBe('11.05');
  expect(photosById.get('E9')?.figure.page).toBe('18-19');
  expect(evidenceFor(ordered.find(c=>c.id==='sabaia')!).map(t=>t.image)).toEqual([false,true,true]);
});

test('each of the 22 review sheets and photo cases has traceable sources', () => {
  expect(first.map(t=>t.topic).sort((a,b)=>a-b)).toEqual(Array.from({length:22},(_,i)=>i+1));
  for (const q of first) {
    expect(figures.figures.find(f=>f.code===q.figure)?.topic).toBe(q.topic);
    expect(q.points.length).toBe(3);
  }
  for(const t of byNumber)expect(t.cards.some(c=>c.topics.includes(t.topic))).toBe(true);
  for(const c of ordered) {
    expect(caseFigures(c).length).toBeGreaterThan(0);
    for(const f of caseFigures(c)) {
      expect(existsSync(f.page===f.id?'public/belortzioak-irudiak/'+f.page+'.webp':'public/irudiak-pdf/'+f.page+'.jpg'),f.page).toBe(true);
    }
    for(const link of c.links) {
      expect([0,1,2]).toContain(link.kind);
      for(const id of link.exams)expect(testsById.has(id),id).toBe(true);
      for(const n of link.bank)expect(bankById.has(n)).toBe(true);
    }
  }
});
