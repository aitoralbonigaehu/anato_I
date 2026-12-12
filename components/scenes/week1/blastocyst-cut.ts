import type { V3 } from '@/lib/three-d/math';
import { grid, merge } from '@/lib/three-d/mesh';
import { cachedMesh } from '@/lib/three-d/mesh-cache';

const section = (a: number, r: number, z: number): V3 => [Math.cos(a)*r, Math.sin(a)*r, z];
const face: V3 = [0,0,1];

/**
 * Cut profiles on the expanding epithelium (course plate astea-1-18).
 * The cells form a thinner band opposite the embryoblast. These are schematic
 * profiles at the cut, not a second division counter. The gaps reveal the same
 * continuous wall beneath them, even when the learner turns the specimen.
 */
export function trophoblastCut(radius: number, lining: number) {
  const inner = Math.round(lining*320)/320;
  const count = 26;
  const azimuth = (n: number) => Math.PI*2*n/count + 0.015*Math.sin(n*2*Math.PI*7/count);
  const surface = (nuclear:boolean) => cachedMesh(nuclear?'w1-troph-nuclear':'w1-troph-section',[radius,inner],()=>
    merge(Array.from({length:count},(_,i)=>{
      const start=azimuth(i), end=azimuth(i+1);
      const middle=(start+end)/2;
      const pole=Math.pow(Math.max(0,Math.sin(middle)),8);
      const centre=(radius+inner)*0.5-pole*0.014;
      const height=(radius-inner)*0.5;
      return grid(nuclear?12:22,4,(u,v)=>{
        const angle=u*2*Math.PI;
        const x=v*Math.cos(angle), y=v*Math.sin(angle);
        const a=middle+x*(end-start)*(nuclear?0.184:0.49);
        const r=centre+y*height*(nuclear?0.38:0.92)*(1+pole*0.42);
        const z=nuclear?0.019+0.006*(1-v*v):0.002+0.016*(1-v*v);
        return section(a,r,z);
      },face);
    })));
  return {cells:surface(false),nuclei:surface(true)};
}

/** A window into the liquid. Recess the middle so the fluid has a soft
 * gradient and the cut wall remains legible around its whole circumference.
 * Leave a seat for the embryoblast at the upper pole. */
export function blastocoelCut() {
  return cachedMesh('w1-blastocoel-window',[],()=>{
    const m=grid(96,18,(u,v)=>{
      const a=2*Math.PI*u;
      const upper=Math.max(0,Math.sin(a));
      const y=v*Math.sin(a)-0.37*Math.pow(upper,8)*v*v;
      return [v*Math.cos(a),y,-0.16*(1-v*v)];
    },face);
    const tint = new Float32Array(m.pos.length);
    for(let i=0;i<tint.length;i+=3) {
      const r=m.uv[2*(i/3)+1];
      const k=1.35-0.58*r*r-0.12*m.pos[i+1];
      tint.set([k*0.82,k,k*1.1],i);
    }
    return {...m,tint};
  });
}
