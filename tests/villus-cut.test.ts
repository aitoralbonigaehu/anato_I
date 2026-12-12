import { describe, expect, it } from 'vitest';
import { poseAt } from '@/components/scenes/week14/common';
import { VillusGrowth3D, VillusThinning3D, Barrier3D, layerOrder } from '@/components/scenes/week3-villi/Villus3D';
import { mature, primary, villusProfile, villusModel, type VillusPose } from '@/components/scenes/week3-villi/villus-model';
import { w3 } from '@/content/notes-text/w3';
import { w6 } from '@/content/notes-text/w6';
import { week3 } from '@/content/weeks/week3';
import { week6 } from '@/content/weeks/week6';
import { doneAt, viewOfBeat } from '@/lib/sim/beat-completion';

const passages=new Map([w3,w6].flatMap(b=>b.flatMap(p=>p.sentences.map(s=>[s.id,s.parts.map(k=>k.text).join('')] as const))));
const stage=week3.stages.find(s=>s.id==='biloxkak')!;
const stages=week6.stages;
describe('villus sections · class figures astea-3-3 and karena-1',()=>{
  it('distinguishes primary, secondary and tertiary using the material visible in the centre',()=>{
    const result=(k:number)=>villusModel(poseAt(VillusGrowth3D.spec,doneAt(stage,k)).pose as VillusPose,'evolution').items;
    expect(passages.get('w3/4/p5/s1')).toContain('3. astearen erdian');
    expect(passages.get('w3/4/p6/s1')).toMatch(/mesodermoko zeluletatik odol hodiak/);
    expect(stage.beats[2].text).toContain('3. astearen erdian');
    expect(stage.beats[4].text).not.toContain('angioblasto');
    const ids=(k:number)=>new Set(result(k).map(item=>item.id));
    const a=ids(1),b=ids(3),c=ids(5);
    for(const shape of [a,b,c]) {
      expect(shape.has('zitotrofoblastoa')).toBe(true);
      expect(shape.has('sinzitiotrofoblastoa')).toBe(true);
    }
    expect(a.has('enbrioi-kanpoko-mesodermoa')).toBe(false);
    expect(b.has('enbrioi-kanpoko-mesodermoa')).toBe(true);
    expect(b.has('biloxka-kapilarrak')).toBe(false);
    expect(c.has('biloxka-kapilarrak')).toBe(true);
    expect(result(5).some(m=>m.key==='villus-blood')).toBe(true);
    expect(viewOfBeat(stage,6)).toBe('zeharkakoa');
  });
  it('uses the same mature cut in the next topic, measuring from the fetal lumen outwards',()=>{
    const cut=villusModel(mature,'barrier'),earlier=villusModel(mature,'evolution');
    expect(viewOfBeat(stages[0],5)).toBe('3d');
    expect(stages[0].views.find(v=>v.id==='3d')?.scene).toBe(Barrier3D);
    for(const layer of ['endotelio','ehun konektiboa','zitotrofoblastoa','sinzitiotrofoblastoa'].entries()){
      expect(passages.get('w6/1.1/p'+(layer[0]+4)+'/s1')!.toLowerCase()).toContain(layer[1]);
    }
    const gates=villusProfile(mature).gates;
    for(const [i,x] of gates.entries()){
      expect(x).toBeCloseTo(earlier.pts['gate-'+i][0]);
      expect(x).toBeCloseTo(cut.pts['gate-'+i][0]);
      if(i) expect(x).toBeGreaterThan(gates[i-1]);
    }
  });
  it('contracts two intervals, preserves the other two, and restores them on rewind',()=>{
    const poses=[.50,.55,.60,doneAt(stages[1],3),.50].map(t=>poseAt(VillusThinning3D.spec,t).pose as VillusPose);
    expect(passages.get('w6/1.4/p5/s2')).toMatch(/endotelioa eta sinzitiotrofoblastoa/);
    expect(poses[4]).toEqual(poses[0]);
    expect(poses[3].thin).toBe(1);
    let last=Infinity;
    for(const pose of poses.slice(0,4)){
      const {gates}=villusProfile(pose);
      expect(gates[4]-gates[0]).toBeLessThan(last);
      last=gates[4]-gates[0];
      expect(gates[1]-gates[0]).toBeCloseTo(.04);
      expect(gates[4]-gates[3]).toBeCloseTo(.11);
    }
    const thin=villusModel(poses[3],'thinning');
    expect(layerOrder(poses[3].thin)).toEqual([0,3]);
    expect(last).toBeCloseTo(.15);
    expect(thin.items.some(it=>it.id==='zitotrofoblastoa'||it.id==='ehun-konektiboa')).toBe(false);
    expect(thin.items.some(it=>it.id==='sinzitiotrofoblastoa')).toBe(true);
  });
  it('keeps buffers and section anchors finite, also at the first tiny openings',()=>{
    for(const p of [primary,{...primary,meso:.01},{...mature,vessels:.025},{...mature,thin:.998}]){
      const {items,pts}=villusModel(p,'evolution');
      expect(items.every(it=>it.mesh.pos.every(Number.isFinite)&&it.mesh.nrm.every(Number.isFinite))).toBe(true);
      expect(Object.values(pts).every(pos=>pos.every(Number.isFinite))).toBe(true);
    }
  });
});
