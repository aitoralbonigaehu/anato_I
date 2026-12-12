import { describe, expect, it } from 'vitest';
import { poseAt } from '@/components/scenes/week14/common';
import { Vesicles3D } from '@/components/scenes/week4/Fold3D4';
import { regions, V0, vesicleModel, vesicleProfile, type VesiclePose } from '@/components/scenes/week4/vesicle-model';
import { sectionAt } from '@/components/scenes/week4/vesicle-section';
import { pairFrame } from '@/components/scenes/week4-meso/Stage5Endoderm';
import { week4 } from '@/content/weeks/week4';
import { w4 } from '@/content/notes-text/w4';
import { w18 } from '@/content/notes-text/w18';

const full = { pro:1,mes:1,rhomb:1,clear:1,open:1 };
const profile = (p:VesiclePose)=>regions.map(r=>vesicleProfile(p,r.at).outer);
const notes = new Map([w4,w18].flatMap(pages=>pages.flatMap(p=>p.sentences.map(s=>[s.id,s.parts.map(v=>v.text).join('')] as const))));

describe('week 4 · one continuous tube in the longitudinal and transverse sections',()=>{
  it('moves the caliper across the three expansions and the narrower cord, with each change in the corresponding step',()=>{
    expect(notes.get('w4/2/p4/s1')).toMatch(/prosentzefaloa.*mesentzefaloa.*erronbentzefaloa/);
    expect(notes.get('w4/2/p4/s2')).toMatch(/askoz estuagoa/);
    const times=[0.212,0.371,0.55,0.99];
    const poses=times.map(t=>poseAt(Vesicles3D.spec,t).pose as VesiclePose);
    const widths=profile(full);
    for(let i=0;i<times.length;i++){
      expect(sectionAt(times[i])).toBeCloseTo(regions[i].at);
      expect(profile(poses[i])[i]).toBeCloseTo(widths[i]);
      if(i<3){
        expect(widths[i]).toBeGreaterThan(widths[3]*1.8);
        expect(profile(i?poses[i-1]:V0)[i]).toBeLessThan(widths[i]-.05);
      }
    }
  });
  it('joins the outer and inner meshes exactly across every region and closes back on rewind',()=>{
    const opened=vesicleModel(full), closed=vesicleModel(V0);
    for(let i=0;i<3;i++) for(const [key,n] of [['ves-',41],['ves-in-',27],['ves-lip-',2]] as const){
      const get=(k:number)=>opened.items.find(item=>item.key===key+k+(key==='ves-lip-'?'-1':''))!.mesh;
      const a=get(i),b=get(i+1);
      const at=regions[i].rows*n*3;
      expect(a.pos.slice(at,at+n*3)).toEqual(b.pos.slice(0,n*3));
      expect(a.pos.every(Number.isFinite)).toBe(true);
    }
    for(let i=2;i<=98;i++){
      const r=vesicleProfile(full,i/100);
      expect(r.outer).toBeGreaterThan(r.inner);
      expect(r.inner).toBeGreaterThan(0);
    }
    expect(closed.items.filter(i=>i.key.startsWith('ves-in-'))).toHaveLength(0);
    expect(opened.items.some(i=>i.key==='wall')).toBe(false);
    expect(vesicleModel({...V0}).items[1].mesh).toBe(closed.items[1].mesh);
  });
});

describe('week 4 · pharyngeal pairs in the supplied chapters',()=>{
  it('counts both sides once without replacing the week 4 answer with the week 18 convention',()=>{
    expect(notes.get('w4/4/p10/s5')).toMatch(/6 faringe poltsa bikote/);
    expect(notes.get('w18/1/p7/s1')).toContain('4 faringe-poltsa');
    expect(notes.get('w18/1/p8/s2')).toContain('BATERA');
    const q=week4.quiz.find(q=>q.id==='w4b-q-faringe-poltsa-kopurua')!;
    expect(q.options[q.answer]).toBe('Sei bikote');
    expect(q.question).toContain('4. gaiko');
    const initial=pairFrame(.34), full=pairFrame(.426);
    expect(full).toHaveLength(6);
    for(let i=0;i<full.length;i++){
      const a=initial[i],b=full[i];
      expect(b.left).toBeLessThan(a.left);
      expect(b.right-a.right).toBeCloseTo(a.left-b.left);
      expect(b.y).toBe(a.y);
    }
    expect(pairFrame(.34)).toEqual(initial);
  });
});
