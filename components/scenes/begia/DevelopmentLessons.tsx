'use client';

import { orbit, poseStage } from '@/components/scenes/week14/common';
import { lerp, seg } from '@/lib/sim/anim';
import type { V3 } from '@/lib/three-d/math';
import { curve3, merge } from '@/lib/three-d/mesh';
import { cachedMesh } from '@/lib/three-d/mesh-cache';
import { drawing, oval, patch, section, sector, thread } from './section';

const bilateral = orbit(0,12,6.6,[0,0,0]);
const lateral = orbit(5,6,5.75,[0.38,0,0]);

// Trace the continuous wall from the dorsal midline to the ventral midline.
// The distal face turns back into the vesicle. Its connection remains patent.
export function forebrain(p:{grow:number; fold:number; plaque:number}) {
  const {items,pts,part} = drawing();
  const g=p.grow, inv=p.fold;
  const x = 0.63+g*0.97;
  const trace = curve3([[0,1.04,0],[0.44,0.84,0],[0.54,0.38,0],
    [0.59+g*0.24,0.26-0.09*g,0],[0.6+g*0.47,0.22+g*0.25,0],
    [0.61+g*0.85,0.15+g*0.37,0],[x,0.1+g*0.25,0],
    [x+g*0.05-0.27*inv,0.04+g*0.16,0],[x+g*0.08-0.44*inv,0,0]],81);
  const surface=(i:number,side:number,z:number,t:number):V3=>{
    const j=i>80?160-i:i, sign=i>80?-1:1;
    const [a,b]=trace[j], prev=trace[Math.max(0,j-1)], next=trace[Math.min(80,j+1)];
    const dx=j===80?0:next[0]-prev[0],dy=j===0?0:next[1]-prev[1];
    const h=(0.5-t)*0.116/Math.max(1e-6,Math.hypot(dx,dy));
    return [side*(a-dy*h)*(1-0.06*z*z),sign*(b+dx*h),0.18-z*0.62];
  };
  const id=inv>0.14?'ikusmen-kopa':g>0.32?'ikusmen-xixkua':'ikusmen-ildoak';
  for(const [a,b,name,color] of [[0,20,'dientzefaloa','#9683cc'],[20,34,'ikusmen-pedikulua','#b193e6'],[34,80,id,'#d39bdf']] as const){
    const mesh=cachedMesh('begia-neural-'+a,[g,inv],()=>merge([-1,1].flatMap(side=>[0,1].map(turn=>
      patch(b-a,5,(u,v,t)=>surface(turn?160-a-Math.round(u*(b-a)):a+Math.round(u*(b-a)),side,v,t))))));
    part(name,mesh,surface(a===0?12:a===20?28:51,1,0,0.5),color);
  }
  const skin=(side:number,u:number,v:number,t:number):V3=>{
    const y=u*2.08-1.04, centre=Math.exp(-((y/0.214)**2));
    return [side*(1.9-0.22*y*y-0.36*inv*centre-(0.076+0.057*p.plaque*centre)*t),y,0.18-0.62*v];
  };
  for(const [start,end,centre] of [[0,0.33,false],[0.33,0.67,true],[0.67,1,false]] as const) {
    const name=centre && p.plaque>0.04 ? inv>0.13?'kristalinoaren-hobitxoa':'kristalinoaren-plaka' : 'azaleko-ektodermoa';
    part(name,merge([-1,1].map(side=>patch(28,4,(u,v,t)=>skin(side,lerp(start,end,u),v,t)))),
      skin(1,(start+end)/2,0,0.5),centre&&p.plaque>0.04?'#68dbdc':'#f6bd94',{key:'surface-'+start});
  }
  return {items,pts};
}

export const GrooveLesson=poseStage({
  ...section,S:[0,0.2,0.4,0.6,0.8],pose:{grow:0.11,fold:0,plaque:0},
  caption:'Prosentzefaloaren zeharkako ebakia · bi aldeak batera',
  steps:[
    {cam:bilateral,to:{grow:0.29},names:['dientzefaloa','ikusmen-ildoak'],note:'22. eguna · Bi ildo agertzen dira neuroektodermoan.'},
    {cam:bilateral,to:{grow:1},names:[{id:'ikusmen-xixkua',from:0.25},'azaleko-ektodermoa'],note:'Horma kanporantz hazten da, azaleko ektodermoraino.'},
    {cam:lateral,to:{plaque:1},names:['ikusmen-xixkua',{id:'kristalinoaren-plaka',from:0.3},'azaleko-ektodermoa'],note:'Xixkuaren parean loditzen den ektodermoa kristalinoaren plakoda da.'},
    {cam:lateral,to:{fold:1},names:[{id:'ikusmen-kopa',from:0.4},{id:'kristalinoaren-hobitxoa',from:0.4}],note:'Begiratu nola hondoratzen diren bi ehunak aldi berean.'},
    {cam:bilateral,names:['ikusmen-kopa','ikusmen-pedikulua','dientzefaloa'],note:'Pedikuluak kopa eta dientzefaloa lotzen ditu.'},
  ],
},forebrain);

const sideView=orbit(-84,8,5.75,[0,0,-0.23]);
const below=orbit(-9,-70,6,[0,0,-0.28]);
const stump=orbit(-174,-10,3.8,[0,-0.03,-1.24]);
export function opticCup(p:{release:number; whole:number; vessel:number; seal:number}) {
  const {items,pts,part}=drawing();
  const gap=0.61*(1-p.seal);
  const cap=(u:number,v:number,r:number):V3=>{
    const a=lerp(0.94,2.85,u), angle=lerp(-Math.PI+gap/2,0,p.whole)+v*(Math.PI-gap/2)*(1+p.whole);
    return [r*Math.sin(a)*Math.sin(angle),r*Math.sin(a)*Math.cos(angle),r*Math.cos(a)];
  };
  for(const [id,r,width,color] of [['koparen-kanpoko-geruza',0.93,0.07,'#b495ef'],['koparen-barneko-geruza',0.69,0.14,'#f3ab82']] as const) {
    part(id,cachedMesh('begia-cup-'+id,[gap,p.whole],()=>patch(40,64,(u,v,t)=>cap(u,v,r+t*width))),
      cap(id==='koparen-kanpoko-geruza'?0.49:0.23,0,r+width/2),color,{groups:['ikusmen-kopa'],opacity:1-0.7*seg(p.vessel,0,0.3)*(1-p.seal)});
  }
  pts['erretinaren-barrunbea']=cap(0.73,0,0.88);
  pts['ikusmen-kopa']=cap(0.1,0.3,1);
  part('pedikuluaren-kanpoko-geruza',sector(0.218,0.298,-1.69,-0.89,gap),[0.09,0.24,-1.69],'#ac90da',{groups:['ikusmen-pedikulua']});
  part('pedikuluaren-barneko-geruza',sector(0.108,0.218,-1.69,-0.775,gap),[-0.14,0.06,-1.69],'#efad81',{groups:['ikusmen-pedikulua']});
  pts['ikusmen-pedikulua']=[-0.28,0,-1.36];
  if(gap>0.012)pts['ildo-koroidea']=[0,-0.97,0];
  const lensZ=0.8-0.44*p.release;
  part('kristalino-xixkua',oval([0,0,lensZ],[0.37,0.37,0.19+0.11*p.release]),[-0.37,0,lensZ],'#6bd1db',{opacity:0.77});
  if(p.vessel>0.001){
    const line=curve3([[0,-0.18,-1.76],[0,-0.18,-1.04],[0,-0.13,-0.72],[0,-0.04,-0.27],[0,0,0.06]],44);
    const v=line.slice(0,2+Math.round(p.vessel*42));
    part('arteria-hialoidea',thread(v,0.049,[1,0,0]),v[Math.floor(v.length*0.4)],'#ff5663');
    if(p.vessel>0.9)part('arteria-hialoidea',merge([-1,1].map(sign=>thread(curve3([[0,0,0.06],[sign*0.18,0,0.09],[sign*0.32,0,0.2]],14),0.022,[0,1,0]))),[0,-0.18,-1.76],'#ff6a6e',{key:'branches',show:seg(p.vessel,0.9,1)});
  }
  return {items,pts};
}

export const CupLesson=poseStage({
  ...section,S:[0,0.17,0.34,0.5,0.67,0.84],pose:{release:0,whole:0,vessel:0,seal:0},
  caption:'Ikusmen kopa · ebakitik beheko ikuspegira',
  steps:[
    {cam:sideView,names:['koparen-kanpoko-geruza','koparen-barneko-geruza','erretinaren-barrunbea'],note:'Bi pareten arteko tartea eta koparen barrualdea bereizi.'},
    {cam:sideView,to:{release:1},names:['kristalino-xixkua','koparen-barneko-geruza'],note:'5. astea · Kristalinoaren xixkua koparen barnean geratzen da.'},
    {cam:below,to:{whole:1},names:['ikusmen-pedikulua',{id:'ildo-koroidea',from:0.6}],note:'Behetik, ildo berak kopa eta pedikulua zeharkatzen ditu.'},
    {cam:below,to:{vessel:1},names:[{id:'arteria-hialoidea',from:0.2},'kristalino-xixkua'],note:'Jarraitu arteriari pedikulutik kristalinoraino.'},
    {cam:stump,names:['pedikuluaren-kanpoko-geruza','pedikuluaren-barneko-geruza','arteria-hialoidea'],note:'Pedikuluaren ebakian, arteria beheko aldean dago.'},
    {cam:below,to:{seal:1},names:[{id:'ildo-koroidea',from:0.36,until:0.72},'ikusmen-kopa'],note:'7. astea · Ildoaren ertzak elkartu egiten dira arteriaren inguruan.'},
  ],
},opticCup);
