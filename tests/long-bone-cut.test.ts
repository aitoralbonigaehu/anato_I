import { describe, it, expect } from 'vitest';
import { poseAt } from '@/components/scenes/week14/common';
import { boneProfile, boneModel8, type BonePose8 } from '@/components/scenes/week8/bone-model';
import { LongBone3D } from '@/components/scenes/week8/LongBone3D';
import { w8 } from '@/content/notes-text/w8';
import { week8 } from '@/content/weeks/week8';
import { doneAt } from '@/lib/sim/beat-completion';

const passages=new Map(w8.flatMap(p=>p.sentences.map(s=>[s.id,s.parts.map(k=>k.text).join('')] as const)));
const target=week8.stages.find(s=>s.id==='hezur-luzeak')!;
const pose=(t:number)=>poseAt(LongBone3D.spec,t).pose as BonePose8;
const s=(k:number)=>pose(doneAt(target,k));
const bands=(k:number)=>boneProfile(s(k)).bands;
describe('bone sections · 8/4/p12–22',()=>{
  it('keeps cartilage at both ends at birth and introduces the secondary centres only afterwards',()=>{
    expect(passages.get('w8/4/p17/s1')).toContain('jaiotza arte');
    expect(passages.get('w8/4/p19/s1')).toMatch(/Epifisietan.*sekundarioak/);
    const before=bands(2),later=bands(3);
    expect(before.filter(b=>b.id==='epifisiak').map(b=>b.material)).toEqual(['cartilage','cartilage']);
    expect(before.filter(b=>b.material==='bone').every(b=>b.id==='diafisia')).toBe(true);
    expect(later.filter(b=>b.material==='bone'&&b.id==='epifisiak')).toHaveLength(2);
    expect(later.filter(b=>b.material==='plate')).toHaveLength(2);
  });
  it('retains the width of the plate while the bone grows, then joins continuous bone at maximal length',()=>{
    const first=boneProfile(s(3)),later=boneProfile(s(4)),closed=boneProfile(s(5));
    const thickness=(b:typeof first)=>b.height(b.seat+b.gap)-b.height(b.seat);
    expect(thickness(first)).toBeCloseTo(thickness(later),6);
    expect(later.height(1)).toBeGreaterThan(first.height(1));
    expect(thickness(closed)).toBe(0);
    expect(closed.bands.every(b=>b.material==='bone')).toBe(true);
    expect(passages.get('w8/4/p20/s3')).toContain('fusionatzen');
  });
  it('extends both ends of a femur and only one end of the phalanx during the comparison',()=>{
    for(const ph of [false,true]){
      const a=boneProfile(pose(.869),ph),b=boneProfile(pose(.979),ph);
      expect(b.bands.filter(v=>v.material==='plate').length).toBe(ph?1:2);
      expect(b.height(1)).toBeGreaterThan(a.height(1));
      if(ph)expect(b.height(-1)).toBe(a.height(-1));
      else expect(b.height(-1)).toBeLessThan(a.height(-1));
    }
    const q=target.beats[6].ask!;
    expect(q.options[q.answer]).toMatch(/falangeari/);
  });
  it('keeps all section bands contiguous, including first appearance, fusion and reverse travel',()=>{
    for(const t of [0,.013,.299,.435,.501,.624,.717,.758,.817,.845,.92,1,.67,.312]){
      const model=boneModel8(pose(t));
      for(const ph of t>.84?[true,false]:[false]){
        const {bands:parts}=boneProfile(pose(t),ph);
        expect(parts[0].lo).toBe(-1);
        expect(parts.at(-1)!.hi).toBe(1);
        for(let i=1;i<parts.length;i++)expect(parts[i-1].hi).toBeCloseTo(parts[i].lo,6);
      }
      expect(model.items.every(it=>it.mesh.pos.every(Number.isFinite)&&it.mesh.nrm.every(Number.isFinite))).toBe(true);
      expect(new Set(model.items.map(it=>it.key)).size).toBe(model.items.length);
    }
  });
});
