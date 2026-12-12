'use client';

import { MotionPath, travelled } from '@/components/kit/three/MotionPath';
import { orbit, poseStage } from '@/components/scenes/week14/common';
import { lerp, seg } from '@/lib/sim/anim';
import type { V3 } from '@/lib/three-d/math';
import { curve3, merge } from '@/lib/three-d/mesh';
import { cachedMesh } from '@/lib/three-d/mesh-cache';
import { drawing, patch, section, thread } from './section';
import { globeSection, optics } from './globe';

const whole=orbit(-84,7,5.25,[0,0,-0.07]);
const close=orbit(-81,6,3.8,[0,0,0.48]);
const surface=orbit(52,21,5.4,[0,0,0]);
const route=curve3([[-0.012,0.55,0.57],[-0.012,0.39,0.628],[-0.012,0.214,0.68],[-0.012,0.117,0.72],[-0.012,0.14,0.847],[-0.012,0.35,0.89],[-0.012,0.603,0.798],[-0.012,0.71,0.774]],56);
const start={near:0,threads:0,flow:0,external:0,blind:0,vascular:0};
const polar=(r:number,a:number,z:number):V3=>[r*Math.sin(a),r*Math.cos(a),z];

export function focusModel(p:typeof start){
  const globe=globeSection(), {items,pts,part}=drawing();
  items.push(...globe.items.filter(i=>i.key!=='lens').map(i=>
    p.vascular && (i.key==='sclera'||i.key==='retina')?{...i,opacity:1-0.8*p.vascular}:i));
  Object.assign(pts,globe.pts);
  const lensR=lerp(0.398,0.352,p.near), tip=lerp(0.563,0.465,p.near);
  part('kristalinoa',cachedMesh('begia-focus-lens',[p.near],()=>optics(lensR,0.54,0.106+0.052*p.near,0.143+0.074*p.near)),[0,0.174,0.59],'#b3ecf2',{opacity:0.73});
  part('muskulu-ziliarra',cachedMesh('begia-focus-ring',[p.near],()=>patch(60,8,(u,v,t)=>{
    const a=Math.PI*u;
    const r=0.726-0.09*v-(0.06+0.05*p.near)*t;
    return polar(r,a,0.466+0.188*v);
  })),[0,-0.642,0.527],'#c15e69',{groups:['gorputz-ziliarra','ubea'],tissue:'muscle'});
  const process=(u:number,v:number,t:number)=>{
    const a=Math.PI*u;
    const r=lerp(0.665-0.055*p.near,tip+0.047*Math.sin(24*a)**2,v);
    return polar(r,a,0.502+0.04*v+0.073*t);
  };
  part('gorputz-ziliarra',cachedMesh('begia-processes',[p.near],()=>patch(192,4,process)),process(0,0.71,0.6),'#ed996e',{groups:['ubea']});
  if(p.threads>0.001){
    const fibres=cachedMesh('begia-zonules',[p.near],()=>merge(Array.from({length:25},(_,i)=>
      merge([-1,1].map(side=>{
        const a=i/24*Math.PI;
        return thread(curve3([process(i/24,1,0.5),polar((tip+lensR)/2,a,0.56+side*(0.012+0.045*p.near)),polar(lensR*0.985,a,0.54+side*0.024)],9),0.005);
      })))));
    part('euspen-lotailua',fibres,[0,(tip+lensR)/2,0.57],'#ffe8b1',{show:p.threads});
  }
  if(p.flow>0.001){
    part('schlemm-hodia',thread(route.slice(-6),0.021,[1,0,0]),route[54],'#75d9ff',{show:seg(p.flow,0.78,1)});
    Object.assign(pts,{'humore-urtsua':route[24],'atzeko-ganbara':route[11],'aurreko-ganbara':route[41]});
  }
  if(p.external>0.001){
    const muscles=cachedMesh('begia-external',[],()=>merge([-1,1].map(s=>patch(38,5,(u,v,t)=>{
      const a=lerp(2.94,1.31,u),r=1.006+0.075*t;
      return [v*0.23,s*r*Math.sin(a),1.03*r*Math.cos(a)];
    }))));
    part('begiaren-kanpoko-muskuluak',muscles,[0.1,1.034,0.13],'#e66c64',{show:p.external,tissue:'muscle'});
  }
  if(p.blind>0.001){
    const strip=cachedMesh('begia-blind',[],()=>patch(42,8,(u,v,t)=>{
      const points=curve3([[0,0.71,0.478],[0,0.624,0.485],[0,0.544,0.504],[0,0.539,0.66],[0,0.17,0.694]],9);
      const [,r,z]=points[Math.round(v*8)];
      return polar(r-0.014*t,Math.PI*u,z-0.009*t);
    }));
    part('erretina-itsua',strip,[0,0.47,0.66],'#9c7bc6',{show:p.blind});
    pts['ikusmen-erretina']=globe.pts.erretina;
  }
  if(p.vascular>0.001){
    const vessels=cachedMesh('begia-choroidal',[],()=>merge(Array.from({length:11},(_,i)=>{
      const path=Array.from({length:40},(_,k)=>{
        const b=2.91-1.99*k/39;
        return polar(0.943*Math.sin(b),0.04+i*0.29+0.038*Math.sin(k*0.48+i),0.97*Math.cos(b));
      });
      const branches=[10,18,26].flatMap(k=>[-1,1].map(side=>thread(
        Array.from({length:10},(_,step)=>{
          const b=2.91-1.99*(k+step*0.68)/39;
          return polar(0.943*Math.sin(b),0.04+i*0.29+0.038*Math.sin(k*0.48+i)+step*side*0.012,0.97*Math.cos(b));
        }),0.006,[1,0,0])));
      return merge([thread(path,0.014,[1,0,0]),...branches]);
    })));
    part('koroidea',vessels,[0.04,0.92,-0.19],'#ff6e73',{key:'vessels',show:p.vascular,groups:['ubea']});
  }
  return {items,pts};
}

export const UveaLesson=poseStage({
  ...section,S:[0,0.33,0.66],pose:start,caption:'Ubea · atzeko eta aurreko atalak',
  steps:[
    {cam:whole,names:['koroidea','gorputz-ziliarra','irisa'],note:'Atzetik aurrera, jarraitu ubearen hiru atalei.'},
    {cam:surface,to:{vascular:1},names:['koroidea','erretina'],note:'Koroideko odol-hodiak erretinaren kanpoaldean daude.'},
    {cam:close,to:{vascular:0,threads:1,near:1},names:['muskulu-ziliarra','kristalinoa'],note:'Uzkurtzean, muskulu ziliarrak kristalinoaren kurbadura aldatzen laguntzen du.'},
  ],
},focusModel);

export const CiliaryLesson=poseStage({
  ...section,S:[0,0.15,0.3,0.45,0.6,0.75,0.88],pose:start,
  caption:'Akomodazioa · muskuluaren, lotailuen eta kristalinoaren arteko lotura',
  steps:[
    {cam:close,names:['gorputz-ziliarra','muskulu-ziliarra'],note:'Gorputz ziliarreko luzakinak kristalinorantz begira daude.'},
    {cam:close,to:{threads:1},names:['euspen-lotailua','kristalinoa'],note:'Urrunera begiratzean, zuntzak tenkatuta daude eta kristalinoa lauagoa da.'},
    {cam:close,to:{near:1},names:['muskulu-ziliarra','euspen-lotailua','kristalinoa'],note:'Hurbilera begiratzean, muskulu ziliarra uzkurtu, zuntzak lasaitu eta kristalinoa biribildu egiten da.'},
    {cam:close,to:{flow:0.8,near:0},names:['gorputz-ziliarra','atzeko-ganbara','aurreko-ganbara'],note:'Humore urtsua sortu eta ninian zehar igarotzen da.'},
    {cam:close,to:{flow:1},names:['schlemm-hodia','humore-urtsua'],note:'Likidoa kornearen ertzean drainatzen da.'},
    {cam:whole,to:{external:1},names:['begiaren-kanpoko-muskuluak','esklerotika'],note:'Kanpoko muskuluek begi osoa mugitzen dute.'},
    {cam:whole,to:{external:0,blind:1},names:['erretina-itsua','ikusmen-erretina'],note:'Irisaren eta gorputz ziliarraren atzean ez dago foto-hartzailerik.'},
  ],
  over:(t,at,p)=>t>=0.45 && t<0.75 ? <MotionPath at={at} points={travelled(route,p.flow)} color="#8cf6ef"/> : null,
},focusModel);
