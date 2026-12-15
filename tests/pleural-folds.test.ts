import { describe, expect, it } from 'vitest';
import { poseAt } from '@/components/scenes/week14/common';
import { Thorax3D } from '@/components/scenes/week7/Trunk3D';
import { trunkModel, type TrunkPose } from '@/components/scenes/week7/trunk-model';
import { week7 } from '@/content/weeks/week7';
import { w7 } from '@/content/notes-text/w7';
import { doneAt } from '@/lib/sim/beat-completion';

const stage=week7.stages.find(s=>s.id==='pleura-perikardioa')!;
const frame=(k:number)=>trunkModel(poseAt(Thorax3D.spec,doneAt(stage,k)).pose as TrunkPose);
const passages=new Map(w7.flatMap(p=>p.sentences.map(s=>[s.id,s.parts.map(k=>k.text).join('')] as const)));
describe('pleural folds · class passage 7/2.2',()=>{
  it('moves the tips first and then moves only the bases along the actual thoracic wall',()=>{
    const first=frame(3).pts,meet=frame(4).pts,last=frame(5).pts;
    expect(passages.get('w7/2.2/p9/s1')).toContain('erpinak fusionatu');
    expect(passages.get('w7/2.2/p11/s1')).toContain('oinaldeak aurrerantz eta alborantz');
    for(const side of [1,-1]){
      const root='fold-base-'+side,tip='fold-tip-'+side;
      expect(Math.abs(first[tip][0])).toBeGreaterThan(.42);
      expect(meet[tip].every((coord,i)=>coord===meet['fold-contact'][i])).toBe(true);
      expect(last[tip]).toEqual(meet[tip]);
      expect(first[root]).toEqual(meet[root]);
      expect(first[root]).toEqual(first['fold-path-'+side+'-0']);
      expect(last[root]).toEqual(last['fold-path-'+side+'-16']);
      expect(last[root][2]).toBeGreaterThan(meet[root][2]);
    }
    const ask=stage.beats[5].ask!;
    expect(ask.options[ask.answer]).toContain('oinaldeak');
  });
  it('shows two exposed linings, a mesenchymal core, a nerve and a vein on the growing folds',()=>{
    for(const k of [3,4,5]){
      const {items}=frame(k);
      const parts=['fold','fold-lining-p','fold-lining-c','phrenic','ccv','coat-cells','bron-cells'];
      for(const name of parts){
        const m=items.find(a=>a.key==='tr-'+name)!.mesh;
        expect(m.pos.length).toBeGreaterThan(0);
        expect(m.pos.every(Number.isFinite)&&m.nrm.every(Number.isFinite)).toBe(true);
        if(name.includes('lining'))expect(m.tint?.length).toBe(m.pos.length);
      }
    }
  });
});
