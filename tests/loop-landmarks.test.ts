import { describe, expect, it } from 'vitest';
import { centreline, caudal, POSE0 } from '@/components/scenes/week10/model3d';
import { loopViews } from '@/components/scenes/week10/LoopLandmarks';
import { w10 } from '@/content/notes-text/w10';
import { week10 } from '@/content/weeks/week10';

const passages=new Map(w10.flatMap(p=>p.sentences.map(s=>[s.id,s.parts.map(k=>k.text).join('')] as const)));
const target=week10.stages.find(s=>s.id==='bihotz-lakioa')!;
describe('cardiac poles · the two fixed views',()=>{
  it('moves each pole along all three axes as the notes say',()=>{
    expect(passages.get('w10/2/p10/s1')).toContain('aurrera, behera eta eskuinera');
    expect(passages.get('w10/2/p11/s1')).toContain('atzera, ezkerrera eta gora');
    const before=centreline(POSE0,60)[26];
    const end={...POSE0,loop:1,loopTail:1};
    const after=centreline(end,60)[26];
    expect(after[0]).toBeLessThan(before[0]);
    expect(after[1]).toBeLessThan(before[1]);
    expect(after[2]).toBeGreaterThan(before[2]);
    for(const attribute of ['atrium','sinusIn','horn'] as const){
      for(const index of [0,1]){
        const a=caudal(POSE0)[attribute][index],b=caudal(end)[attribute][index];
        expect(b[0]).toBeGreaterThan(a[0]);
        expect(b[1]).toBeGreaterThan(a[1]);
        expect(b[2]).toBeLessThan(a[2]);
      }
    }
  });
  it('keeps front and lateral projections tied to the same point during a turn',()=>{
    for(const t of [0,.38,.72,1,.67,.15]){
      const line=centreline({...POSE0,loop:t,loopTail:t},60);
      for(const pt of [line[26],line[41],line[58]]){
        const [front,side]=loopViews(pt);
        expect(front[1]).toEqual(side[1]);
        expect(front[0]).toBe(pt[0]);
        expect(side[0]).toBe(pt[2]);
      }
    }
    const q=target.beats[5].ask!;
    expect(q.options[q.answer]).toContain('eskuinean');
    expect(target.beats[6].notes).toContain('w10/2/p19/s1-s2');
  });
  it('converges on the same common atrium and sinus as the next stage',()=>{
    const m=caudal({...POSE0,loop:1,loopTail:1,atriaFuse:1});
    expect(m.sinusIn[0]).toEqual(m.sinusIn[1]);
    expect(m.atrium[0][0]+m.atrium[1][0]).toBeCloseTo(0);
  });
});
