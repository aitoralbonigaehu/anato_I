import { grid, merge, type Mesh } from '@/lib/three-d/mesh';
import { sectionRelief } from '@/lib/three-d/section-relief';
import type { P2 } from './trunk-solids';

// A single cell row on each exposed lining. The limits are the edges of
// the real membrane or organ. Neither side is continued behind another
// tissue (the pedicle of the lung, the wall or the fusion plane).
export function pairedLining(a:P2[],b:P2[],y:number,free:(q:P2)=>boolean,spacing:number){
  const strips:Mesh[]=[];
  let start=-1;
  for(let j=0;j<=a.length;j++){
    if(j<a.length && free(a[j]) && free(b[j])){
      if(start<0) start=j;
    }else if(start>=0){
      const size=j-start;
      if(size>1){
        let arc=0;
        for(let i=start+1;i<j;i++) arc+=Math.hypot(a[i-1][0]-a[i][0],a[i-1][1]-a[i][1]);
        const n=Math.max(1,Math.min(165,Math.round(arc/spacing)));
        for(const side of [-1,1]){
          const strip=grid(size-1,1,(u,v)=>{
            const i=start+Math.round(u*(size-1));
            const p=v===0?a[i]:b[i];
            return [side*p[0],y,p[1]];
          },[0,y+3,0]);
          strips.push(sectionRelief(strip,n));
        }
      }
      start=-1;
    }
  }
  const mesh=merge(strips);
  const tint=new Float32Array(mesh.pos.length);
  let offset=0;
  for(const strip of strips){
    if(strip.tint)tint.set(strip.tint,offset);
    else tint.fill(1,offset,offset+strip.pos.length);
    offset+=strip.pos.length;
  }
  return {...mesh,tint};
}

// The cut bronchi stay open. Rows surround the dark centres already used
// in the flat section. A single shared draw even for the paired lungs.
export function bronchialRims(bron:readonly (readonly [number,number,number])[],y:number,r:number){
  const strips:Mesh[]=[];
  for(const [x,z,k] of bron) for(const side of [-1,1]){
    if(k<.09)continue;
    const ring=grid(28,1,(u,v)=>{
      const a=2*Math.PI*u;
      const radius=k*r*(v ? .99 : .53);
      return [side*x+radius*Math.cos(a),y,z+radius*Math.sin(a)];
    },[0,y+4,0]);
    strips.push(sectionRelief(ring,12));
  }
  const m=merge(strips);
  const tint=new Float32Array(m.pos.length);
  let mark=0;
  for(const strip of strips){
    if(strip.tint)tint.set(strip.tint,mark);
    mark+=strip.pos.length;
  }
  return {...m,tint};
}
