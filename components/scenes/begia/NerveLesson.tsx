'use client';

import { orbit, poseStage } from '@/components/scenes/week14/common';
import { lerp, seg } from '@/lib/sim/anim';
import { cachedMesh } from '@/lib/three-d/mesh-cache';
import { merge } from '@/lib/three-d/mesh';
import { drawing, section, sector, thread } from './section';

const cam=orbit(8,10,5.4,[0,0,-0.1]);
const side=orbit(41,15,5.7,[0,0,-0.1]);
const bundles=Array.from({length:92},(_,i)=>{
  const a=i*2.399963, r=Math.sqrt((i+0.5)/92)*0.81;
  return {x:r*Math.cos(a),y:r*Math.sin(a)};
}).filter(({x,y})=> Math.hypot(x,y)>0.34 && (y>0 || Math.abs(x)>0.225));
export function nerve(p:{growth:number; closure:number; circulation:number}){
  const {items,pts,part}=drawing();
  const gap=0.64*(1-p.closure), scale=p.closure;
  part('pedikuluaren-kanpoko-geruza',sector(0.9,1,-0.92,0.65,gap),[0.95,0,0.65],'#bc90d7',{groups:['ikusmen-pedikulua','nerbio-optikoa']});
  part('pedikuluaren-barneko-geruza',sector(0.4-0.395*scale,0.9,-0.92,0.65,gap),[-0.58,0.45,0.65],'#d69277',{groups:['ikusmen-pedikulua','nerbio-optikoa']});
  pts['ikusmen-pedikulua']=[0.6,0.7,0.65];
  pts['nerbio-optikoa']=[0.72,0.64,0.65];
  if(gap>0.005)pts['ildo-koroidea']=[0,-0.75,0.65];
  const count=Math.floor(5+(bundles.length-5)*p.growth);
  const axons=cachedMesh('begia-nerve',[count],()=>merge(bundles.slice(0,count).map(({x,y})=>
    thread([[x,y,-0.95],[x,y,0.69]],0.052,[0,1,0]))));
  part('axoiak',axons,[bundles[0].x,bundles[0].y,0.69],'#ffd292',{groups:['nerbio-optikoa']});
  const artery=p.circulation<0.5?'arteria-hialoidea':'erretinaren-erdiko-arteria';
  const x=-0.132*scale,y=lerp(-0.49,-0.072,scale);
  part(artery,thread([[x,y,-1],[x,y,0.78]],0.092,[0,1,0]),[x,y,0.78],'#ec4e60');
  if(p.circulation>0.001)part('erretinaren-erdiko-zaina',thread([[0.124,-0.07,-1],[0.124,-0.07,0.78]],0.109,[0,1,0]),[0.124,-0.07,0.78],'#599eef',{show:seg(p.circulation,0,0.72)});
  return {items,pts};
}

export const NerveLesson=poseStage({
  ...section,S:[0,0.25,0.5,0.75],pose:{growth:0,closure:0,circulation:0},
  caption:'Pedikuluaren zeharkako ebakia · begitik garunerantz',
  steps:[
    {cam,names:['ikusmen-pedikulua','ildo-koroidea','arteria-hialoidea','axoiak'],note:'Arteria beheko ildotik sartzen da.'},
    {cam:side,to:{growth:0.66},names:['axoiak','nerbio-optikoa'],note:'Zelula ganglionarren axoiak pedikuluan biltzen dira.'},
    {cam,to:{closure:1,growth:1},names:['pedikuluaren-kanpoko-geruza','pedikuluaren-barneko-geruza','axoiak'],note:'Ildoa itxi eta pedikuluaren barrunbea desagertzen da.'},
    {cam,to:{circulation:1},names:['erretinaren-erdiko-arteria','erretinaren-erdiko-zaina'],note:'Arteriaren zati proximalak iraun egiten du. Zaina haren ondoan doa.'},
  ],
},nerve);
