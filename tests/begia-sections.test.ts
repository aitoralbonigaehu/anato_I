import { describe, expect, it } from 'vitest';
import { week24 } from '@/content/weeks/week24';
import { forebrain, opticCup } from '@/components/scenes/begia/DevelopmentLessons';
import { focusModel } from '@/components/scenes/begia/FocusLessons';
import { hyaloid, anteriorWall } from '@/components/scenes/begia/WallLessons';
import { nerve } from '@/components/scenes/begia/NerveLesson';
import { retina } from '@/components/scenes/begia/RetinaLessons';
import { TP0, tractModel, cavityWallZ, routeAt, UC } from '@/components/scenes/week1/tract-model';
import type { PoseModel } from '@/components/scenes/week14/common';

const item = (model: PoseModel, key: string) => model.items.find(i => i.key === key)!;
const span = (model: PoseModel, key: string, axis: number) => {
  const values = item(model,key).mesh.pos.filter((_,i)=>i%3===axis);
  return Math.max(...values)-Math.min(...values);
};

describe('Begia · detailed views', () => {
  it('keeps the original view and every course beat in the new view', () => {
    expect(week24.stages).toHaveLength(15);
    for(const stage of week24.stages) {
      expect(stage.views[0].id).toBe('3d');
      const detail=stage.views.find(v=>v.plane==='xehetasuna')!;
      expect(detail.scene).not.toBe(stage.views[0].scene);
      const spec=(detail.scene as unknown as {spec:{S:readonly number[];steps:unknown[]}}).spec;
      expect(spec.S,stage.id).toEqual(stage.beats.map(b=>b.at));
      expect(spec.steps).toHaveLength(stage.beats.length);
    }
  });

  it('keeps the two invaginations distinct and closes the fissure around the artery', () => {
    const before=forebrain({grow:1,fold:0,plaque:1});
    const after=forebrain({grow:1,fold:1,plaque:1});
    expect(before.pts['ikusmen-xixkua']).toBeDefined();
    expect(after.pts['ikusmen-kopa']).toBeDefined();
    expect(after.pts['kristalinoaren-hobitxoa'][0]).toBeLessThan(before.pts['kristalinoaren-plaka'][0]);
    const open=opticCup({release:1,whole:1,vessel:1,seal:0});
    const closed=opticCup({release:1,whole:1,vessel:1,seal:1});
    expect(open.pts['ildo-koroidea']).toBeDefined();
    expect(closed.pts['ildo-koroidea']).toBeUndefined();
    expect(closed.pts['arteria-hialoidea']).toEqual(open.pts['arteria-hialoidea']);
  });

  it('thickens the lens and shortens its equatorial diameter for near vision', () => {
    const pose={near:0,threads:1,flow:0,external:0,blind:0,vascular:0};
    const far=focusModel(pose), near=focusModel({...pose,near:1});
    expect(span(near,'kristalinoa',2)).toBeGreaterThan(span(far,'kristalinoa',2));
    expect(span(near,'kristalinoa',1)).toBeLessThan(span(far,'kristalinoa',1));
    expect(near.pts['euspen-lotailua'][1]).toBeLessThan(far.pts['euspen-lotailua'][1]);
  });

  it('lifts the neurosensory layer, leaving pigment and choroid in place', () => {
    const build=(detach:number)=>hyaloid({recede:1,central:1,detach});
    const flat=build(0), lifted=build(1);
    expect(item(flat,'retina').mesh).not.toBe(item(lifted,'retina').mesh);
    for(const key of ['pigmentu-geruza','choroid','sclera'])expect(item(flat,key).mesh).toBe(item(lifted,key).mesh);
    expect(lifted.pts['erretinaren-desprendimendua'][1]).toBeLessThan(0.7);
  });

  it('computes finite surfaces and unique picking keys during transitions and rewind', () => {
    for(const t of [0,0.42,1,0.21]) {
      const models=[
        opticCup({release:t,whole:t,vessel:t,seal:t}),
        nerve({closure:t,circulation:t,growth:t}),
        anteriorWall({open:t,clarity:t,membrane:1-t,light:t,lids:t,melanin:1,external:t}),
        retina({gap:1-t,buds:1,split:t,cells:t,axons:t,damage:t,light:1,signal:1,loss:t}),
      ];
      for(const m of models){
        expect(new Set(m.items.map(i=>i.key)).size).toBe(m.items.length);
        for(const i of m.items){
          expect(i.mesh.pos.every(Number.isFinite),i.key).toBe(true);
          expect(i.mesh.nrm.every(Number.isFinite),i.key).toBe(true);
        }
      }
    }
  });
});

it('keeps the implantation site on the rendered cavity, with a continuous cervical canal',()=>{
  for (const day of [3.6, 3.7, 3.82, 3.9]) expect(routeAt(day)[2]).toBeGreaterThan(0.033);
  const [x,y,z]=routeAt(6);
  expect(z-cavityWallZ(x-UC[0],y-UC[1])).toBeCloseTo(0.034);
  const model=tractModel(TP0);
  expect(item(model,'glands').groups).toContain('endometrioa');
  expect(item(model,'ut-cavity').mesh.pos.every(Number.isFinite)).toBe(true);
  for (const height of [-1.4,-1.7,-2,-2.4]) {
    expect(cavityWallZ(0,height)).toBeLessThan(0);
    expect(cavityWallZ(0.03,height)).toBeCloseTo(cavityWallZ(-0.03,height));
  }
});
