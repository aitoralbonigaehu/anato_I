'use client';

import { MotionPath, travelled } from '@/components/kit/three/MotionPath';
import { orbit, poseStage } from '@/components/scenes/week14/common';
import { lerp, seg } from '@/lib/sim/anim';
import type { V3 } from '@/lib/three-d/math';
import { curve3, merge } from '@/lib/three-d/mesh';
import { cachedMesh } from '@/lib/three-d/mesh-cache';
import { drawing, patch, section, thread } from './section';
import { globeSection, eyeWall } from './globe';

const whole=orbit(-86,6,5.25,[0,0,-0.09]);
const front=orbit(-82,7,3.8,[0,0,0.64]);
const behind=orbit(-84,7,4.76,[0,0.04,-0.29]);
const start={open:1,clarity:1,membrane:0,light:0,lids:0,melanin:1,external:0};
const beam:V3[]=[[-0.014,0,1.44],[-0.014,0,1.07],[-0.014,0,0.74],[-0.014,0,0.4],[-0.014,0,-0.84]];
const lidPoint=(s:number,extent:number,u:number,v:number,t:number):V3=>{
  const r=0.687*(1-v*extent),a=Math.PI/2*u;
  return [r*Math.sin(a),s*r*Math.cos(a),0.815+0.31*Math.sqrt(1-0.978*(r/0.687)**2)+0.072*t];
};

export function anteriorWall(p:typeof start){
  const globe=globeSection(),{items,pts,part}=drawing();
  Object.assign(pts,globe.pts);
  items.push(...globe.items.map(i=>{
    if(i.key==='cornea')return {...i,opacity:1-0.65*p.clarity,color:p.clarity<0.25?'#ded2c9':'#91cfd7'};
    if(i.key==='lens')return {...i,opacity:1-0.39*(1-p.membrane)};
    if(i.key==='retina')return {...i,mesh:cachedMesh('begia-neural-retina',[],()=>eyeWall(0.858,0.834,0.98))};
    return i;
  }));
  part('pigmentu-geruza',cachedMesh('begia-pigment',[],()=>eyeWall(0.875,0.858,0.98)),[0,0.81,-0.313],p.melanin>0.4?'#693251':'#e9b9af');
  if(p.external>0.001) {
    const lamellae=cachedMesh('begia-scleral',[],()=>merge(Array.from({length:15},(_,j)=>{
      const points=Array.from({length:42},(_,k):V3=>{
        const a=0.742+2.17*k/41,b=0.08+j*0.208+0.07*Math.sin(a*5+j);
        return [Math.sin(a)*Math.sin(b),Math.sin(a)*Math.cos(b),1.03*Math.cos(a)];
      });
      return thread(points,0.008,[1,0,0]);
    })));
    part('esklerotika',lamellae,[0,0.98,0.17],'#fff4d8',{key:'lamellae',show:p.external});
  }
  if(p.open<0.997 || p.membrane>0.001){
    const sheet=(lo:number,hi:number)=>cachedMesh('begia-mesenchyme',[lo,hi],()=>patch(40,18,(u,v,t)=>{
      const r=0.628*v,a=u*Math.PI;
      const front=0.713+0.32*Math.sqrt(1-0.96*(r/0.667)**2);
      return [r*Math.sin(a),r*Math.cos(a),lerp(0.748-0.04*v,front,lerp(lo,hi,t))];
    }));
    if(p.open<0.997)part('mesenkima',sheet(p.open,1),[0,0.35,0.89],'#e9af8b',{opacity:0.72});
    if(p.open>0.003)part('aurreko-ganbara',sheet(0,p.open),[0,-0.32,0.837],'#75dccc',{opacity:0.34});
    if(p.membrane>0.005){
      const disk=cachedMesh('begia-pupil-membrane',[p.membrane],()=>patch(40,5,(u,v,t)=>{
        const r=0.17*(1-p.membrane*(1-v)),a=u*Math.PI;
        return [r*Math.sin(a),r*Math.cos(a),0.72+0.018*t];
      }));
      part('begi-niniaren-mintza',disk,[0,0.17*(1-p.membrane/2),0.729],'#e58383');
    }
  }
  if(p.lids>0.001) {
    const lids=cachedMesh('begia-lids',[p.lids],()=>merge([-1,1].map(s=>patch(28,32,(u,v,t)=>lidPoint(s,p.lids,u,v,t)))));
    part('betazala',lids,lidPoint(1,p.lids,0,0.64,1),'#eea47e',{tissue:'epithelium'});
  }
  return {items,pts};
}

export const ScleraLesson=poseStage({
  ...section,S:[0,0.33,0.66],pose:{...start,clarity:0,external:1},
  caption:'Kanpoko geruza · esklerotikatik korneara',
  steps:[
    {cam:orbit(57,12,5.5,[0,0,0]),names:['esklerotika'],note:'Zuntzez osatutako estalkiak begi-globoa babesten du.'},
    {cam:whole,to:{clarity:1,light:1},names:['esklerotika','kornea'],note:'Aztertu non aldatzen den geruza opakua garden bihurtzeko.'},
    {cam:front,names:['kornea','esklerotika'],note:'Apunteen arabera, kornea ez dago odoleztatuta eta horregatik ez du errefusik ematen transplanteetan.'},
  ],
  over:(t,at,p)=>t<0.66?<MotionPath at={at} points={travelled(beam,p.light)} color="#ffeba4"/>:null,
},anteriorWall);

export const CorneaLesson=poseStage({
  ...section,S:[0,0.25,0.5,0.75],pose:{...start,open:0,membrane:1,clarity:0.18},
  caption:'Aurreko ganbararen sorrera · ninia irekitzea',
  steps:[
    {cam:front,to:{open:0.28,clarity:0.65},names:['mesenkima','aurreko-ganbara','kornea'],note:'Mesenkiman tarte bat agertzen da.'},
    {cam:front,to:{open:1,clarity:1},names:['kornea','aurreko-ganbara','kristalinoa'],note:'Tartea handitu ahala aurreko ganbara eratzen da.'},
    {cam:orbit(-71,5,2.1,[0,0,0.713]),names:['begi-niniaren-mintza','kristalinoa'],note:'Mintzak oraindik ninia estaltzen du.'},
    {cam:whole,to:{membrane:0,light:1},names:['kornea','kristalinoa','erretina'],note:'Mintza desagertzean argiak ninia zeharka dezake.'},
  ],
  over:(_,at,p)=><MotionPath at={at} points={travelled(beam,seg(p.light,0.51,1))} color="#ffedaa"/>,
},anteriorWall);

export const LidLesson=poseStage({
  ...section,S:[0,0.25,0.5,0.75],pose:{...start,lids:0.047},
  caption:'Betazalen garapena · begiaren aurrealdea ebakian',
  steps:[
    {cam:front,to:{lids:0.39},names:['betazala','kornea'],note:'Bi tolespenak kornearen aurretik hazten dira.'},
    {cam:front,to:{lids:1},names:['betazala'],note:'10. astea · Goiko eta beheko ertzak elkartzen dira.'},
    {cam:front,to:{lids:0.21},names:['betazala','kornea'],note:'26. aste inguruan, bi ertzak berriro bereizten dira.'},
    {cam:whole,to:{light:1,melanin:0.1},names:['pigmentu-geruza','erretina'],note:'Pigmentodun epitelioak gehiegizko argia hartzen du. Gogoratu apunteetako betaurreko ilunen adibidea.'},
  ],
  over:(_,at,p)=><MotionPath at={at} points={travelled(beam,p.light)} color="#ffefa6"/>,
},anteriorWall);

const artery=curve3([[0.08,-0.34,-1.34],[0.06,-0.31,-1.04],[0.035,-0.21,-0.805],[0.019,-0.11,-0.38],[0,0,0.39]],46);
export function hyaloid(p:{recede:number;central:number;detach:number}){
  const globe=globeSection(),{items,pts,part}=drawing();
  Object.assign(pts,globe.pts);
  items.push(...globe.items.map(i=>{
    if(i.key==='retina')return {...i,mesh:cachedMesh('begia-lift',[p.detach],()=>eyeWall(0.858,0.834,0.98,p.detach))};
    if(i.key==='vitreous')return {...i,opacity:lerp(0.21,0.04,p.detach)};
    if(i.key==='nerve')return {...i,opacity:0.46};
    return i;
  }));
  part('pigmentu-geruza',cachedMesh('begia-pigment',[],()=>eyeWall(0.875,0.858,0.98)),[0,0.86,-0.073],'#82425a');
  if(p.recede<0.998)part('arteria-hialoidea',thread(travelled(artery,1-0.76*p.recede),0.027,[1,0,0]),artery[Math.round(27-19*p.recede)],'#fa505b');
  if(p.recede>0.002)part('hodi-hialoidea',thread(artery.slice(20),0.036,[1,0,0]),artery[33],'#9ddce8',{opacity:0.44*p.recede});
  if(p.central>0.002)for(const s of [-1,1]){
    const id=s===1?'erretinaren-erdiko-arteria':'erretinaren-erdiko-zaina';
    const paths=[thread(artery.slice(0,22).map(([x,y,z]):V3=>[x,y+(s-1)*0.024,z]),0.022,[1,0,0])];
    for(const direction of [-1,1]){
      const arc=Array.from({length:32},(_,i):V3=>{
        const a=-0.26+direction*1.35*i/31,b=0.079+0.037*s;
        return [b,0.815*Math.sin(a),-0.837*Math.cos(a)];
      });
      paths.push(thread(travelled(arc,p.central),0.013,[1,0,0]));
    }
    part(id,merge(paths),[0.079+0.037*s,s*0.194,-0.812],s===1?'#ee4f63':'#589df4');
  }
  if(p.detach>0.01){
    pts['erretinaren-desprendimendua']=[0,0.846-0.18*p.detach,0.02];
    pts.erretina=[0,-0.74,-0.4];
  }
  return {items,pts};
}

export const HyaloidLesson=poseStage({
  ...section,S:[0,0.2,0.4,0.6,0.8],pose:{recede:0,central:0,detach:0},
  caption:'Arteria hialoidea eta erretinako odol-hodiak',
  steps:[
    {cam:whole,names:['arteria-hialoidea','kristalinoa'],note:'Arteria hialoidea kristalinoaren atzeko aldera heltzen da.'},
    {cam:whole,to:{recede:1},names:['hodi-hialoidea','gorputz-beirakara'],note:'Arteria atzera doan heinean, hodia geratzen da beirakaran.'},
    {cam:behind,to:{central:1},names:['erretinaren-erdiko-arteria','erretinaren-erdiko-zaina'],note:'Erretinako odol-hodiak atzeko horman zehar adarkatzen dira.'},
    {cam:whole,names:['gorputz-beirakara','erretina','koroidea'],note:'Humore beirakarak erretina koroidearen kontra mantentzen du.'},
    {cam:behind,to:{detach:1},names:['erretina','erretinaren-desprendimendua','koroidea'],note:'Apunteetako adibidean, koroidetik askatzen den erretina zatia odoleztatu gabe geratzen da.'},
  ],
},hyaloid);
