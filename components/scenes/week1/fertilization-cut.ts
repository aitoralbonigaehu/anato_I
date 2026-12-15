import { grid, merge, type Mesh } from '@/lib/three-d/mesh';
import { cachedMesh } from '@/lib/three-d/mesh-cache';
import type { V3 } from '@/lib/three-d/math';

// Coordinates on the exposed equator of the oocyte. All marks are attached
// to the same section as the spindle, so they turn with the specimen.
export const entryAngle = Math.atan2(0.49, -0.87);
export const polarAt = (angle: number, radius: number, z = 0): V3 => [Math.cos(angle) * radius, Math.sin(angle) * radius, z];
const tau = Math.PI * 2;
const face: V3 = [0, 0, 2];
const step = (a: number, b: number, x: number) => {
  const t = Math.max(0, Math.min(1, (x-a)/(b-a)));
  return t*t*(3-2*t);
};
const quant = (k: number) => Math.round(k*96)/96;

export function ooplasm() {
  // A continuous surface, with a warmer outer cortex and soft stippling at
  // several scales. The hue is fixed to the tissue, even on a camera turn.
  return cachedMesh('w1-ooplasm', [], () => {
    const m = grid(160, 48, (u, v) => polarAt(tau*u, 0.79*v), face);
    const tint = new Float32Array(m.pos.length);
    for (let i=0; i<tint.length; i+=3) {
      const x=m.pos[i], y=m.pos[i+1], r=Math.hypot(x,y)/0.79;
      // Avoid regular high frequencies on a polar grid. At oblique angles
      // they form moving stripes instead of a stable cytoplasmic texture.
      const seed=Math.sin(Math.round(x*1000)*19.17+Math.round(y*1000)*75.81)*33413.38;
      const grain=(seed-Math.floor(seed)-0.5)*0.085 + 0.028*Math.cos(12*y+15*x)*Math.sin(16*y-10*x);
      const inner=1+0.12*(1-r*r)+grain;
      const cortex=step(0.78,1,r);
      tint.set([inner-0.18*cortex, inner-0.52*cortex, inner-0.34*cortex],i);
    }
    return {...m,tint};
  });
}

/** A local rise in the oolemma around the entering head. */
export function membrane(enter: number) {
  const rise=quant(step(1.86,2.2,enter)*(1-step(2.2,2.76,enter)));
  const lift=0.053*rise;
  const mesh=cachedMesh('w1-oolemma',[rise],()=>grid(160,5,(u,v)=>{
    const a=entryAngle+(u-0.5)*tau;
    const h=lift*Math.exp(-90*(a-entryAngle)**2);
    return polarAt(a,0.775+(0.021+h)*v,0.004+(0.01+h*0.32)*Math.sin(Math.PI*v));
  },face));
  return {mesh, at:polarAt(entryAngle,0.788+lift,0.022)};
}

/** The exposed corona is a double row of cells. Each cell has a shallow
 * domed surface, its own nuclear profile and a narrower pole at the zona.
 * The cells nearest the entry path separate as the sperm approaches. */
export function coronaCut(enter: number, moving: boolean) {
  const gap = moving ? quant(step(0.02,0.82,enter)) : 0;
  const section = (nucleus: boolean) => cachedMesh(nucleus?'w1-corona-nuc':'w1-corona-cell',[gap, Number(moving)],()=>{
    const cells: Mesh[]=[];
    for(const row of [0,1]) {
      const count = row ? 59 : 54;
      const spacing = tau/count;
      for(let i=0; i<count; i++){
        const d=(i+0.5-count/2)*spacing+(row ? 0.034 : 0);
        if ((Math.abs(d) < 0.44) !== moving) continue;
        const j=Math.sin(i*12.21+row*0.8);
        const a=entryAngle+d+0.003*j+gap*0.077*Math.sign(d)*(1-step(0,0.44,Math.abs(d)));
        const r=(row ? 1.278 : 1.098)+0.009*j;
        const w=(row ? 0.053 : 0.056)*(1+0.055*j);
        const h=(row ? 0.081 : 0.09)*(1+0.06*Math.cos(i*0.8));
        cells.push(grid(nucleus?10:14,3,(u,v)=>{
          const phi=u*tau;
          const y=Math.sin(phi)*v;
          const x=Math.cos(phi)*v*(1+0.12*y);
          const z=nucleus ? 0.024+0.008*(1-v*v) : 0.003+0.02*(1-v*v);
          return polarAt(a+x*w*(nucleus?0.46:1)/r,r+h*(nucleus?0.34*y+0.11:y),z);
        },face));
      }
    }
    return merge(cells);
  });
  return {cells:section(false), nuclei:section(true), anchor:polarAt(entryAngle-0.28-0.03*gap,1.10,0.028)};
}

/** Track release in angular order on either side of the site of fusion.
 * Granules dock inside the oocyte. Only their contents cross the membrane. */
export function corticalSection(cortical: number) {
  const t=quant(cortical);
  const reach=step(0.1,1,t)*Math.PI;
  const trace = reach>0 ? cachedMesh('w1-cortical-trace',[reach],()=>
    grid(128,4,(u,v)=>polarAt(entryAngle+(2*u-1)*reach,0.905+0.026*v,0.007+0.006*Math.sin(Math.PI*v)),face)) : null;
  const deposits = (outside:boolean) => cachedMesh(outside?'w1-discharged':'w1-docked',[t],()=>{
    const profiles:Mesh[]=[];
    for(let i=0;i<48;i++){
      const delta=(i+0.5)*tau/48-Math.PI;
      const start=Math.abs(delta)/Math.PI*0.78;
      const local=step(start,start+0.21,t);
      if(local>=1 || (outside && local<=0.3) || (!outside && local>0.64)) continue;
      const radial=outside ? 0.792+0.115*step(0.3,1,local) : 0.733+0.041*step(0,0.43,local);
      const width=outside ? 0.008*Math.sin((local-0.3)/0.7*Math.PI) : 0.017*(1-step(0.35,0.65,local));
      for(const offset of outside ? [-1,0,1] : [0]) {
        profiles.push(grid(9,2,(u,v)=>polarAt(entryAngle+delta+offset*0.032*local+width*v*Math.cos(u*tau)/radial,
          radial+width*v*Math.sin(u*tau)-0.011*Math.abs(offset),0.016+width*(1-v*v)),face));
      }
    }
    return merge(profiles);
  });
  const granules=deposits(false), contents=deposits(true);
  const anchor=reach>0.2 ? polarAt(entryAngle+Math.min(reach*0.72,1.4),0.916,0.018) : polarAt(entryAngle+Math.PI*7/48,0.733,0.023);
  return {trace,granules,contents,anchor};
}

/** The equatorial cut of the zona opens along the entry line. The narrow
 * track is a schematic way to see penetration in an otherwise opaque rim. */
export function zonaCut(enter:number,cortical:number) {
  const gap=quant(step(1.06,1.66,enter)*(1-step(2.02,2.73,enter)));
  const changed=quant(cortical);
  return cachedMesh('w1-zona-cut',[gap,changed],()=>{
    const m=grid(160,7,(u,v)=>{
      const half=Math.PI-gap*(0.059+v*0.016);
      return polarAt(entryAngle+Math.PI+(2*u-1)*half,0.91+0.09*v,0.005*Math.sin(Math.PI*v));
    },face);
    const tint=new Float32Array(m.pos.length);
    for(let i=0;i<tint.length/3;i++){
      const u=m.uv[2*i],v=m.uv[2*i+1];
      const k=step(0,0.18,changed-Math.min(u,1-u)*1.6);
      const band=0.84+0.32*Math.sin(Math.PI*v)+0.065*Math.cos(168*u+5*v);
      tint.set([band,band*(1+1.6*k),band*(1-0.28*k)],3*i);
    }
    return {...m,tint};
  });
}
