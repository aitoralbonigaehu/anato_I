import { expect,test } from 'vitest';
import { bridgeSummary,buckets,compareWithin,createPinDeck,examPins,linksByPhoto,pinById,pinForPhoto,pins,pinSets,platesCount,samePanel } from '@/lib/exam-locations';
import { photographicLinks,photosById,testsById } from '@/lib/exam-photos';

test('each surviving identification contributes at most once to a strength category and every named question exists',()=>{
  expect(new Set(linksByPhoto.map(r=>r.id))).toEqual(new Set(photosById.keys()));
  expect(linksByPhoto).toHaveLength(46);
  for(const row of linksByPhoto){
    const refs=buckets.flatMap(k=>row[k]);
    expect(new Set(refs).size).toBe(refs.length);
    expect(refs.every(id=>testsById.has(id))).toBe(true);
    expect(row.tip.length).toBeGreaterThan(35);
  }
  expect(bridgeSummary(compareWithin(0))).toMatchObject({count:[12,15,19,0],total:46});
  expect(bridgeSummary(compareWithin(0)).testCounts.slice(0,2)).toEqual([15,43]);
  expect(bridgeSummary(compareWithin(1)).count[0]).toBe(5);
  expect(bridgeSummary(compareWithin(1,'E')).count[0]).toBe(0);
  expect(bridgeSummary(compareWithin(2)).count[0]).toBe(8);
  expect(compareWithin(2).every(r=>buckets.flatMap(k=>r[k]).every(test=>test[0]<r.id[0]))).toBe(true);
  for(const scope of [0,1,2,3,4]){
    for(const letter of ['','D','E','F']){
      const rows=compareWithin(scope,letter);
      const {count,total}=bridgeSummary(rows);
      expect(count.reduce((a,b)=>a+b,0)).toBe(total);
      expect(rows.every(r=>!letter||r.id[0]===letter)).toBe(true);
    }
  }
});
test('all 22 topics have a practice plate, 44 listed targets are located, the two unspecified regions are not assigned a precise point',()=>{
  expect(platesCount).toBe(66);
  expect(pinSets.every(set=>set.items.length)).toBe(true);
  expect(pinSets).toHaveLength(22);
  expect(pins.length).toBe(262);
  expect(pins.length).toBe(pinById.size);
  expect(pinForPhoto.size).toBe(44);
  expect(examPins).toHaveLength(43);
  expect([...photosById.keys()].filter(id=>!pinForPhoto.has(id))).toEqual(expect.arrayContaining(['D1','D14']));
  expect(pinForPhoto.get('D6')).toBe(pinForPhoto.get('F6'));
  expect(photographicLinks.every(c=>pins.some(p=>p.board.card.id===c.id))).toBe(true);
  for(const pin of pins) {
    expect(pin.x>0&&pin.x<100&&pin.y>0&&pin.y<100,pin.uid).toBe(true);
    expect(pin.name.length).toBeGreaterThan(3);
    expect(pin.refs.every(r=>pin.board.card.refs.includes(r.id)),pin.uid).toBe(true);
    expect(samePanel(pin).length).toBeGreaterThan(1);
    expect(pin.board.figure.parts.some(([x,y,a,b])=>a*b>0&&pin.x/100>x&&pin.x/100<x+a&&pin.y/100>y&&pin.y/100<y+b),pin.uid+' is hidden by a mask').toBe(false);
  }
});

test('same drawing pairs stay on one plate, and a 15-item final round cannot repeat it',()=>{
  for(const pair of [['E15','F10'],['E4','F6'],['E8','F1']]){
    const [a,b]=pair.map(k=>pinForPhoto.get(k)!);
    expect(a.board.code).toBe(b.board.code);
    expect(a.name).not.toBe(b.name);
  }
  const picked=createPinDeck(examPins,15);
  expect(new Set(picked.map(p=>p.board.code)).size).toBe(15);
  const all=createPinDeck(pins,pins.length);
  expect(new Set(all.map(p=>p.uid))).toEqual(new Set(pinById.keys()));
});
