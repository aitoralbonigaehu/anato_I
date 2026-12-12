import type { V3 } from '@/lib/three-d/math';
import { grid } from '@/lib/three-d/mesh';
import { cachedMesh } from '@/lib/three-d/mesh-cache';
import { sectionRelief } from '@/lib/three-d/section-relief';
import type { Item3 } from '@/lib/three-d/scene';
import { mixHex } from '@/components/scenes/week10/model3d';

// W1/4.2/p3, plate astea-1-15. An opened follicle in the plane of the
// oocyte's path. Only the rim facing the fimbriae separates. The wall is
// already open wide enough when the corona reaches it.
const eased=(a:number,b:number,x:number)=>{
  const k=Math.max(0,Math.min(1,(x-a)/(b-a)));
  return k*k*(3-2*k);
};
export function follicleState(ovul:number) {
  const opening=eased(.11,.395,ovul);
  const luteum=eased(.575,.989,ovul);
  const exit=.006+1.056*opening*(1-luteum);
  const radius=.244-.036*opening-.015*luteum;
  const thickness=.041+.105*luteum;
  return {opening,luteum,exit,radius,thickness};
}

export function follicleCut(origin:V3,ovul:number){
  const k=Math.round(ovul*256)/256;
  const {exit,luteum,radius,thickness}=follicleState(k);
  const id=luteum>.5?'gorputz-luteoa':'folikulu-heldua';
  const base: V3=[origin[0]-.042-.018*luteum,origin[1]+.016,origin[2]-.028*luteum];
  const items:Item3[]=[];
  const point=(u:number,a:number,h:number):V3=>{
    const theta=exit+(Math.PI-exit)*u;
    const lobes=Math.sin(theta)*(0.022*Math.cos(12*theta)+.009*Math.sin(7*a))*luteum;
    const r=radius-thickness*(1-h)+lobes*(1.15-.4*h);
    const lon=r*Math.cos(theta),side=r*Math.sin(theta);
    return [base[0]+.936*lon+.352*side*Math.cos(a),base[1]-.352*lon+.936*side*Math.cos(a),base[2]+side*Math.sin(a)];
  };
  const shared={id,groups:['obulazioa'],tissue:'epithelium' as const,outline:false};
  for(const h of [0,1]){
    const mesh=cachedMesh('w1-ovulating-follicle',[k,h],()=>grid(48,24,(u,v)=>point(u,Math.PI*(1+v),h),[base[0],base[1],h?-3:3]));
    items.push({key:h?'follicle':'follicle-in',mesh,...shared,
      color:h?'#ffcd81':mixHex('#ac5d45','#903926',luteum),deep:h?'#b74f32':'#672339'});
  }
  for(const s of [0,1]){
    const face=cachedMesh('w1-ovulation-rim',[k,s],()=>grid(48,1,(u,v)=>point(u,Math.PI*s,v),[base[0],base[1],3]));
    items.push({key:'follicle-face-'+s,mesh:sectionRelief(face,17),hit:face,...shared,
      color:mixHex('#ffe0a2','#f8bf3e',luteum),deep:'#b5732d'});
  }
  if(exit>.02){
    const lip=cachedMesh('w1-ovulation-lip',[k],()=>grid(28,1,(u,v)=>point(0,Math.PI*(1+u),v),[base[0]+1,base[1]-.38,base[2]]));
    items.push({key:'follicle-lip',mesh:lip,...shared,color:'#ffca77',deep:'#b34a36'});
  }
  return {id,items,anchor:point(.33,0,.53)};
}
