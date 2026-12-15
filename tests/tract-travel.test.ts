import { describe, expect, it } from 'vitest';
import { orbit, poseAt, type StageSpec } from '@/components/scenes/week14/common';
import { Tract3D } from '@/components/scenes/week1/Tract3D';
import { cavityProgress, CAVITY_ENTRY, conceptusAt, piece, plateStop, STATIONS, U_T } from '@/components/scenes/week1/Tract';
import { followTract, routeStation } from '@/components/scenes/week1/tract-locator';
import { follicleState } from '@/components/scenes/week1/ovulation-cut';
import { conceptusPoseAt, FOLLICLE_AT, routeAt, TP0, tractModel, type TractOpts, type TractPose } from '@/components/scenes/week1/tract-model';

const spec = Tract3D.spec as StageSpec<TractPose,TractOpts>;
describe('4.1 · figures astea-1-11, -15 and -17', () => {
  it('opens the wall before release and keeps an illuminated face while the pronuclei are exposed',()=>{
    const early=poseAt(spec,.148).pose, leaving=poseAt(spec,.163).pose;
    expect(routeAt(early.day)).toEqual(FOLLICLE_AT);
    expect(follicleState(early.ovul).opening).toBeLessThan(.5);
    expect(follicleState(leaving.ovul).opening).toBeGreaterThan(.9);
    expect(routeAt(leaving.day)[0]).toBeGreaterThan(FOLLICLE_AT[0]+.1);
    expect(follicleState(1).luteum).toBe(1);
    const scene=tractModel({...TP0,ovul:1,sperm:1,day:.882});
    const face=scene.items.find(item=>item.key==='c-oocyte-face')!.mesh;
    expect(face.nrm[5]).toBeGreaterThan(.9);
    expect(scene.pts.pronukleoak).toBeDefined();
  });
  it('distinguishes all nine drawings in both directions, including both events before division', () => {
    const days = [-1,0,0.5,0.8,1.25,3,4,5,6];
    const numbers = [1,2,3,4,5,6,7,8,9];
    const sequence = STATIONS.map(s => s.snap);
    expect(sequence.map(t => plateStop(t).number)).toEqual(numbers);
    expect(days.map(d => routeStation(d).number)).toEqual(numbers);
    expect(sequence.slice().reverse().map(t => plateStop(t).number)).toEqual(numbers.slice().reverse());
    expect(plateStop(sequence[2]).name).toMatch(/pronukleo/);
    expect(plateStop(sequence[3]).name).toContain('ADNa');
    for (const i of [2,3]) {
      const {f} = conceptusAt(sequence[i]);
      expect(f.cells).toHaveLength(1);
      expect(f.pro.o).toBeGreaterThan(0.9);
      expect(conceptusPoseAt(days[i]).pronuclei).toBe(1);
    }
    expect(conceptusAt(sequence[3]).f.pro.sep).toBeLessThan(conceptusAt(sequence[2]).f.pro.sep);
    // The animation preallocates each daughter's outline for the next
    // division. Before the new partition appears they share one mother.
    const distinctCells = (i: number) => {
      const {f} = conceptusAt(sequence[i]);
      return f.cells.length - f.divs.filter(d=>d.wall===0 && d.nucP===1).length;
    };
    expect([4,5,6].map(distinctCells)).toEqual([2,16,32]);
    expect([4,5,6].map(i=>2**conceptusPoseAt(days[i]).gen)).toEqual([2,16,32]);
  });
  it('uses the same threshold for the two coronal sections and loses the zona after entry',()=>{
    expect(piece(U_T,CAVITY_ENTRY)).toBe(1);
    expect(cavityProgress(CAVITY_ENTRY)).toBe(0);
    expect(cavityProgress(1)).toBe(3);
    expect(conceptusAt(CAVITY_ENTRY).f.zonaO).toBe(1);
    expect(conceptusAt(0.74).f.zonaO).toBe(0);
    expect(conceptusPoseAt(4.09).zona).toBe(1);
    expect(conceptusPoseAt(4.5).zona).toBe(0);
    for(let i=1;i<=100;i++) expect(piece(U_T,i/100)).toBeGreaterThanOrEqual(piece(U_T,(i-1)/100));
  });
  it('keeps the subject in frame during a forward scrub and a reverse scrub, including reduced motion',()=>{
    expect(routeAt(-1)).toEqual(FOLLICLE_AT);
    const start = orbit(0,0,5,[0,0,0],[0,0]);
    expect(followTract(TP0,0.12,start,false)).toBe(start);
    for(const reduced of [true,false]){
      for (const t of [0.285,0.38,0.47,0.63,0.75,0.88,0.99,0.75,0.38]) {
        const { pose } = poseAt(spec,t);
        const camera = followTract(pose,t,start,reduced);
        const target = routeAt(pose.day);
        const distance = Math.hypot(...camera.eye.map((v,i)=>v-camera.target[i]));
        const error = Math.hypot(...camera.target.map((v,i)=>v-target[i]));
        expect(error/distance).toBeLessThan(0.16);
      }
    }
  });
  it('hands off to the cellular section at attachment and restores the tract on rewind',()=>{
    const scene = (day:number)=>tractModel({...TP0,ovul:1,sperm:1,day});
    const free = scene(5.1), joined = scene(6), rewind = scene(5.1);
    expect(free.pts['endometrio-epitelioa']).toBeUndefined();
    expect(joined.pts['endometrio-epitelioa']).toEqual(joined.pts.endometrioa);
    expect(joined.pts.habiratzea).toBeDefined();
    expect(joined.items.every(item=>item.key.startsWith('c-'))).toBe(true);
    expect(free.items.some(item=>!item.key.startsWith('c-'))).toBe(true);
    expect(rewind.items.map(item=>item.key)).toEqual(free.items.map(item=>item.key));
    expect(rewind.pts).toEqual(free.pts);
  });
});
