'use client';

import { MotionPath, travelled } from '@/components/kit/three/MotionPath';
import { orbit, poseStage } from '@/components/scenes/week14/common';
import { lerp, seg } from '@/lib/sim/anim';
import type { V3 } from '@/lib/three-d/math';
import { curve3, merge, tube } from '@/lib/three-d/mesh';
import { cachedMesh } from '@/lib/three-d/mesh-cache';
import { drawing, oval, patch, section, thread } from './section';

const cam=orbit(12,9,5.75,[0,0,0]);
const detail=orbit(-8,5,4.9,[-0.22,0,0]);
const colours=['#ff777a','#89dca7','#809cff'];
const lanes=[-0.8,-0.6,-0.4,-0.2,0,0.2,0.4,0.6,0.8];
const slab=(x:number,w:number)=>cachedMesh('retinal-slice',[x,w],()=>patch(22,4,(u,v,t)=>{
  const y=u*2.08-1.04;
  return [x+t*w+0.065*y*y,y,0.04-0.51*v];
}));
const light:V3[]=[[1.24,0.1,0.22],[0.61,0.1,0.22],[-0.78,0.1,0.22]];
const signal:V3[]=[[-0.77,0,0.22],[-0.39,0,0.22],[0.05,0,0.22],[0.56,0,0.22],[0.86,0,0.22],[0.95,0.15,0.22],[0.95,1.08,0.22]];
const initial={gap:1,buds:0,split:0,cells:0,axons:0,damage:0,light:0,signal:0,loss:0};
export function retina(p:typeof initial) {
  const {items,pts,part}=drawing();
  const x=-0.9-0.25*p.gap;
  part('esklerotika',slab(x-0.31,0.16),[x-0.22,0.66,0.04],'#efe7dc');
  part('koroidea',slab(x-0.15,0.15),[x-0.07,-0.42,0.04],'#b54a65');
  part('pigmentu-geruza',slab(x,0.096),[x+0.055,0.55,0.05],'#875478',{groups:['erretina']});
  part('pigmentu-geruza',merge(lanes.map(y=>oval([x+0.064+0.065*y*y,y,0.04],[0.042,0.079,0.035]))),[x+0.065,0.2,0.08],'#5b345e',{key:'pigment-nuclei'});
  if(p.gap>0.01)part('erretinaren-barrunbea',slab(x+0.096,0.25*p.gap),[x+0.096+0.12*p.gap,0,0.04],'#8ed8eb',{opacity:0.23});
  part('koparen-barneko-geruza',slab(-0.804,1.6),[0.28,0.75,0.04],'#e9b692',{opacity:lerp(0.85,0.13,p.buds),groups:['erretina']});
  pts.erretina=[0.35,-0.7,0.04];
  if(p.buds>0.001) {
    for(const side of [-1,1]){
      const mid=side*(0.14+0.33*p.split);
      const id=side<0?'kanpoko-neuroblasto-geruza':'barneko-neuroblasto-geruza';
      const nuclei=lanes.map((y,i)=>oval([mid+0.05*Math.cos(i*4),y,0.09],[0.106,0.079,0.087]));
      part(id,merge(nuclei),[mid,side*0.4,0.15],side<0?'#ab97e6':'#75c6d1',{groups:['erretina','neuroblastoak'],show:p.buds*(1-p.cells)});
    }
    pts.neuroblastoak=[0.17,0.2,0.1];
  }
  if(p.cells>0.001) {
    for(const [i,y] of lanes.entries()){
      const cone=i%3===1, id=cone?'konoak':'bastoiak', family=Math.floor(i/3);
      const shift=0.065*y*y;
      const base=-0.804+shift;
      const head=cone?colours[family]:'#e4cda9';
      const receptor=cachedMesh('begia-receptor',[i],()=>merge([
        tube([[base,y,0.11],[-0.61,y,0.11],[-0.49,y,0.11]],{radius:u=>cone?0.022+0.052*u:0.041,ref:[0,0,1],sides:16,capStart:true,capEnd:true}),
        oval([-0.44,y,0.11],[0.097,0.076,0.07]),
        thread([[-0.39,y,0.11],[-0.22,y,0.11]],0.015),oval([-0.23,y,0.11],[0.025,0.052,0.035]),
      ]));
      part(id,receptor,[base+0.12,y,0.15],head,{key:'photo-'+i,groups:['foto-hartzaileak','erretina'],show:p.cells*(cone&&family===0?1-p.loss:1)});
      const branches=(x:number,d:number)=>[-1,1].map(s=>thread([[x,y,0.11],[x+d*0.04,y+s*0.023,0.11],[x+d*0.084,y+s*0.049,0.11]],0.01));
      part('zelula-bipolarrak',cachedMesh('begia-bipolar',[i],()=>merge([
        oval([0.048,y,0.11],[0.095,0.063,0.066]),thread([[-0.13,y,0.11],[0.3,y,0.11]],0.014),...branches(-0.13,-1),...branches(0.3,1)
      ])),[0.048,y,0.18],'#71c6bc',{key:'bp-'+i,groups:['erretina'],show:p.cells});
      const intact=p.cells*(Math.abs(y)<0.3?1-p.damage:1);
      part('zelula-ganglionarrak',cachedMesh('begia-ganglion',[i],()=>merge([
        oval([0.58,y,0.11],[0.112,0.088,0.088]),thread([[0.465,y,0.11],[0.74,y,0.11]],0.019),...branches(0.47,-1)
      ])),[0.58,y,0.19],'#f4a16d',{key:'ganglion-'+i,groups:['erretina'],show:intact});
      if(p.axons>0.01){
        const edge=0.81+(8-i)*0.024;
        const path=curve3([[0.74,y,0.11],[edge-0.034,y+0.014,0.11],[edge,y+0.106,0.11],[edge,1.105,0.11]],24);
        part('nerbio-zuntzen-geruza',thread(travelled(path,p.axons),0.011),[edge,0.95,0.11],'#f5c087',{key:'ax-'+i,show:intact,groups:['axoiak','nerbio-optikoa']});
      }
    }
    Object.assign(pts,{konoak:[-0.6,0,0.18],bastoiak:[-0.58,-0.4,0.16],'foto-hartzaileak':[-0.46,0.2,0.18],
      'zelula-bipolarrak':[0.045,-0.2,0.18],'zelula-ganglionarrak':[0.58,0.4,0.18],
      'nerbio-optikoa':[0.92,1.09,0.11],'argi-izpiak':light[0],informazioa:signal[4]});
  }
  return {items,pts};
}

export const RetinaLesson=poseStage({
  ...section,S:[0,0.15,0.3,0.45,0.6,0.75,0.88],pose:initial,
  caption:'Erretinaren ebakia · koroidea ezkerrean, beirakara eskuinean',
  steps:[
    {cam,names:['pigmentu-geruza','erretinaren-barrunbea','koparen-barneko-geruza'],note:'Koparen bi geruzen arteko tartea urdinez ageri da.'},
    {cam,to:{buds:1},names:['neuroblastoak','koparen-barneko-geruza'],note:'Neuroblastoak barneko geruzan agertzen dira.'},
    {cam,to:{gap:0},names:['pigmentu-geruza','erretina'],note:'Tartea desagertzen da. Bi geruzak elkarren kontra daude, baina bereiz daitezke.'},
    {cam,to:{split:1},names:['kanpoko-neuroblasto-geruza','barneko-neuroblasto-geruza'],note:'Neuroblastoak bi ilaratan antolatzen dira.'},
    {cam,to:{cells:1},names:['pigmentu-geruza','erretina'],note:'Geruzen antolaketa heldua, eskema sinplifikatuan.'},
    {cam,to:{axons:1},names:['zelula-ganglionarrak','nerbio-zuntzen-geruza','nerbio-optikoa'],note:'Zelula ganglionarren axoiak elkartzen dira nerbio optikoa osatzeko.'},
    {cam,to:{damage:1},names:['zelula-ganglionarrak'],note:'Erdiko zelulak galtzean, haien axoiak ere galtzen dira.'},
  ],
},retina);

export const PhotoLesson=poseStage({
  ...section,S:[0,0.2,0.4,0.6,0.8],pose:{...initial,gap:0,buds:1,split:1,axons:1},
  caption:'Argia eta nerbio-seinalea · kontrako noranzkoak',
  steps:[
    {cam:detail,to:{cells:1},names:['konoak','bastoiak'],note:'Kanpoko segmentuak pigmentu-epitelioaren ondoan daude.'},
    {cam:detail,names:[{id:'bastoiak',sub:'argi gutxirekin'},{id:'konoak',sub:'koloreak bereizteko'}],note:'Hiru kono motak kolore desberdinez irudikatu dira.'},
    {cam,to:{light:1},names:['argi-izpiak','konoak','pigmentu-geruza'],note:'Argiak erretina zeharkatzen du foto-hartzaileetara iritsi arte.'},
    {cam,to:{signal:1},names:['konoak','zelula-bipolarrak','zelula-ganglionarrak'],note:'Seinalea alderantziz doa, eta axoiek garunerantz eramaten dute.'},
    {cam:detail,to:{signal:0,light:0,loss:1},names:['konoak'],note:'Kono mota bat falta denean, kolore batzuk bereiztea zailagoa da.'},
  ],
  over:(_,at,p)=><>
    <MotionPath at={at} points={travelled(light,p.light)} color="#fff4a8" opacity={p.light*(1-0.71*p.signal)*(1-p.loss)}/>
    <MotionPath at={at} points={travelled(signal,p.signal)} color="#7effed" opacity={seg(p.signal,0,0.1)*(1-p.loss)}/>
  </>,
},retina);
