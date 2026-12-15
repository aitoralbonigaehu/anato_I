import {describe,expect,it} from 'vitest';
import {grid,type Mesh} from '@/lib/three-d/mesh';
import {sectionRelief} from '@/lib/three-d/section-relief';
import type {V3} from '@/lib/three-d/math';

function weakestFacing(mesh:Mesh,start:number,n:V3){
  let min = Infinity;
  for(let i=start;i<mesh.idx.length;i+=3){
    const a=mesh.idx[i]*3, b=mesh.idx[i+1]*3, c=mesh.idx[i+2]*3, p=mesh.pos;
    const x=p[b]-p[a],y=p[b+1]-p[a+1],z=p[b+2]-p[a+2];
    const u=p[c]-p[a],v=p[c+1]-p[a+1],w=p[c+2]-p[a+2];
    min=Math.min(min,(y*w-v*z)*n[0]+(z*u-w*x)*n[1]+(x*v-y*u)*n[2]);
  }
  return min;
}

describe('cellular section relief',()=>{
  for (const sag of [false,true]) for (const reverse of [false,true]) {
    it(`keeps nuclei on the exposed surface (sagittal ${sag}, reversed ${reverse})`,()=>{
      const n:V3=sag?[-1,0,0]:[0,0,1];
      const band = grid(40,1,(t,h)=>{
        const x=reverse?1-t:t, y=0.11*Math.sin(4*t)+0.085*h;
        return sag?[0,y,x]:[x,y,0];
      },n);
      const detailed = sectionRelief(band,25,sag);
      expect(detailed.pos.length).toBeGreaterThan(band.pos.length);
      expect(detailed.pos.slice(0,band.pos.length)).toEqual(band.pos);
      expect(detailed.idx.slice(0,band.idx.length)).toEqual(band.idx);
      expect(detailed.tint?.length).toBe(detailed.pos.length);
      expect(detailed.pos.every(Number.isFinite)).toBe(true);
      expect(weakestFacing(detailed,band.idx.length,n)).toBeGreaterThan(0);
      expect(sectionRelief(band,25,sag)).toBe(detailed);
      expect(sectionRelief(band,10,sag)).not.toBe(detailed);
    });
  }
  it('skips a collapsed fold and never reuses a different pose’s geometry',()=>{
    const layer=(w:number)=>grid(8,1,(u,v)=>[u,w*v,0],[0,0,1]);
    const closed=layer(0), open=layer(0.4);
    expect(sectionRelief(closed,10).idx).toEqual(closed.idx);
    expect(sectionRelief(open,10).pos).toEqual(sectionRelief(layer(0.4),10).pos);
    expect(sectionRelief(open,10).pos).not.toEqual(sectionRelief(layer(0.2),10).pos);
  });
});
