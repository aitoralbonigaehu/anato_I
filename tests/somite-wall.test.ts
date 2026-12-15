import { describe, expect, it } from 'vitest';
import { poseAt } from '@/components/scenes/week14/common';
import { SomiteWalls3D } from '@/components/scenes/week9/SomiteWalls3D';
import { wallPath9, border9, sheet9, somiteModel9, type WallPose9 } from '@/components/scenes/week9/wall-model';
import { w9 } from '@/content/notes-text/w9';
import { week9 } from '@/content/weeks/week9';
import { doneAt } from '@/lib/sim/beat-completion';

const target=week9.stages.find(s=>s.id==='somitaren-paretak')!;
const pose=(t:number)=>poseAt(SomiteWalls3D.spec,t).pose as WallPose9;
const get=(k:number)=>somiteModel9(pose(doneAt(target,k)));
const passages=new Map(w9.flatMap(p=>p.sentences.map(s=>[s.id,s.parts.map(k=>k.text).join('')] as const)));
describe('somite wall migration · course figures 09.03 and 09.04',()=>{
  it('crosses the very same surface at two locations with two distinct cell populations',()=>{
    for(const kind of ['rib','muscle'] as const){
      const offset=kind==='rib' ? .692:.34;
      const gate=border9(offset,.063);
      expect(wallPath9(kind,.51)).toEqual(gate);
      expect(wallPath9(kind,0)[0]).toBeLessThan(gate[0]);
      const end=wallPath9(kind,1);
      expect(end[0]).toBeGreaterThan(gate[0]);
      const goal=sheet9(kind==='rib' ? .212:.535);
      expect(Math.abs(end[0]-goal[0])).toBeLessThan(.05);
      expect(end[1]).toBeCloseTo(goal[1]);
    }
    expect(passages.get('w9/2.2/p6/s6')).toContain('saihets kartilagoak');
    expect(passages.get('w9/2.2/p9/s6')).toContain('muga gurutzatu');
  });
  it('forms the myotome beneath the dermatome without crossing the boundary',()=>{
    for(const route of ['ventral','medial'] as const){
      for(let j=0;j<7;j++){
        for(let i=0;i<20;i++)expect(wallPath9(route,i/19,j)[0]).toBeLessThan(.799);
      }
    }
    const model=get(6);
    expect(model.pts.miotoma[1]).toBeLessThan(model.pts.dermatoma[1]);
    expect(model.items.some(m=>m.id==='miotoma')).toBe(true);
    expect(passages.get('w9/2.2/p9/s2')).toContain('dermatoma eta muskulu-zelulen aitzindariak');
    expect(target.beats[5].text).toContain('dermomiotoma');
    expect(target.beats[7].notes).toContain('w9/2.2.1/p44/s1');
  });
  it('keeps projected tracking marks and model points together throughout replay',()=>{
    const k=pose(.372);
    const first=get(3).pts;
    get(7);
    expect(first).toEqual(get(3).pts);
    expect(somiteModel9(k).pts['trace-rib'][0]).toBeCloseTo(-wallPath9('rib',k.ribs)[0]);
    for(const i of [0,2,4,6,7]){
      const {items,pts}=get(i);
      expect(items.every(it=>it.mesh.pos.every(Number.isFinite)&&it.mesh.nrm.every(Number.isFinite))).toBe(true);
      expect(Object.values(pts).every(pos=>pos.every(Number.isFinite))).toBe(true);
    }
  });
});
