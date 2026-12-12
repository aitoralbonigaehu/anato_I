import { describe, expect, it } from 'vitest';
import { poseAt } from '@/components/scenes/week14/common';
import { LimbComparison } from '@/components/scenes/week5/LimbComparison';
import { LimbDevelopment } from '@/components/scenes/week5/Limbs';
import { limbDay } from '@/components/scenes/week5/limb-clock';
import { FURROWS, RAYS, limbSection, pairedLimbModel, type LimbPose5 } from '@/components/scenes/week5/limb-model';
import { week5 } from '@/content/weeks/week5';
import { w5 } from '@/content/notes-text/w5';

const entry=week5.stages.find(s=>s.id==='gorputz-adarrak')!;
const lines=new Map(w5.flatMap(s=>s.sentences.map(v=>[v.id,v.parts.map(p=>p.text).join('')] as const)));
describe('paired limbs · apunteak 5/1',()=>{
  it('keeps the first and second constrictions on days 42 and 48 in both orientations, including rewind',()=>{
    for(const t of [0,.16,.245,.31,.39,.59,.79,.999,.79,.23,.04]){
      const day=(poseAt(LimbComparison.spec,t).pose as LimbPose5).day;
      expect(day).toBeCloseTo(limbDay(t),4);
      expect(LimbComparison.modelDay(t)).toBe(LimbDevelopment.modelDay(t));
    }
    for(const foot of [true,false]){
      const width=(day:number,u:number)=>{
        const net=limbSection(day,foot).net;
        return net(u,1)[0]-net(u,-1)[0];
      };
      expect(width(42,.615)).toBeLessThan(width(42,.53)*.79);
      expect(width(48,.319)).toBeLessThan(width(48,.24)*.85);
      expect(width(42,.319)).toBeGreaterThan(width(42,.24)*.9);
    }
    expect(lines.get('w5/1/p15/s1')).toContain('42.');
    expect(lines.get('w5/1/p18/s1')).toContain('48.');
  });
  it('forms four grooves and then five distinct tips, with the hand leading the foot',()=>{
    expect(limbSection(44,false).grooves).toBeGreaterThan(.9);
    expect(limbSection(44,true).grooves).toBeLessThan(.25);
    for(const foot of [false,true]){
      const {net}=limbSection(56,foot);
      for(const [j,g] of FURROWS.entries()){
        const gap=net(1,g)[1];
        for(const x of [RAYS[j],RAYS[j+1]]) expect(gap-net(1,x)[1]).toBeGreaterThan(.095);
      }
    }
  });
  it('keeps each joint between its proper pair of segments and preserves all eight shared boundaries',()=>{
    const {items,pts}=pairedLimbModel({day:55});
    const v=(key:string)=>pts[key][1];
    for(const row of [['besoa','ukondoa','besaurrea','eskumuturra','eskua','atzamarrak'],['izterra','belauna','berna','orkatila','oina','behatzak']]){
      for(let j=1;j<row.length;j++) expect(v(row[j-1])).toBeGreaterThan(v(row[j]));
    }
    for(const [j,it] of items.entries()){
      expect(it.mesh.pos.every(Number.isFinite)).toBe(true);
      if(j%5===4)continue;
      const p=it.mesh.pos,q=items[j+1].mesh.pos;
      for(let i=0;i<41;i++){
        const next=i*(j%5===3?4:1);
        for(let k=0;k<3;k++)expect(p[p.length-123+3*i+k]).toBeCloseTo(q[next*3+k],6);
      }
    }
  });
  it('uses the intervals from the two distinct passages when testing appearance and expansion',()=>{
    const q=entry.beats.at(-1)!.ask!;
    expect(lines.get('w5/1/p12/s3')).toContain('2 edo 3');
    expect(lines.get('w5/1/p18/s6')).toContain('1-2');
    expect(q.options[q.answer]).toMatch(/agerpena 2–3.*hedapena 1–2/);
  });
});
