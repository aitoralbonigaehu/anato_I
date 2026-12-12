'use client';

import { orbit, poseStage, type StageSpec } from '@/components/scenes/week14/common';
import type { V3 } from '@/lib/three-d/math';
import type { At3 } from '@/components/kit/three/Stage3D';
import { LOOK_V2 } from '@/lib/three-d/scene';
import { seg } from '@/lib/sim/anim';
import { mature, primary, villusModel, type VillusOptions, type VillusPose } from './villus-model';

type Spec=StageSpec<VillusPose,VillusOptions>;
const look={...LOOK_V2,ao:.48,aoReach:.018,refineStill:true};
const sync='sinzitiotrofoblastoa', cyto='zitotrofoblastoa', mes='enbrioi-kanpoko-mesodermoa';
const space='biloxka-arteko-espazioa', cap='biloxka-kapilarrak';
const cam=(yaw:number,pitch:number,d:number,x=0,z=0)=>orbit(yaw,pitch,d,[x,0,z],[0,0]);
const common={
  opts:{},caption:'',look,axes:null,fit:false,strictAnchors:true,left:[125,478] as [number,number],right:[132,466] as [number,number],
} as const;
function sequence(t:number){
  const k=t<.30?0:t<.67?1:2;
  return <g pointerEvents="none">
    {['Primarioa','Sekundarioa','Tertziarioa'].map((name,i)=>{
      const x=314+i*186;
      return <g key={i} opacity={i===k?1:.64}>
        <rect x={x-85} y="36" width="170" height="33" rx="16.5" stroke={i===k?'#fbd296':'#655549'} fill={i===k?'#4b3224':'#171313'}/>
        <text x={x} y="58" fontSize="16" fontWeight={i===k?700:500} textAnchor="middle" fill={i===k?'#ffdda0':'#efe1d6'}>{i+1} · {name}</text>
      </g>;
    })}
  </g>;
}
const formation:Spec={
  ...common,pose:primary,S:[0,.07,.30,.47,.56,.67,.84],
  steps:[
    {to:{growth:.15},cam:cam(-31,12,3.98,0,-.22),names:[{id:cyto,p:'biloxka-primarioa',sub:'erdigunean'},{id:sync,sub:'inguruan'}],
      note:'Begiratu 13. eguneko ebakiaren erdiguneari. Zein zelulak betetzen dute?'},
    {to:{growth:1},cam:cam(-48,15,4.76,-.07,-.54),glide:.091,
      names:[{id:'biloxka-primarioa'},cyto],note:'Zitotrofoblastoko zelulak ugaldu ahala biloxka luzatu egiten da.'},
    {to:{meso:1},cam:cam(-15,8,4.47,0,-.12),glide:.065,
      names:[{id:mes,from:.14,sub:'korion-plakatik'},cyto],note:'Jarraitu mesodermoari. Orain zein geruzak inguratzen du?'},
    {cam:cam(3,3,4.32),names:[{id:mes,sub:'erdigunean'},cyto,sync],
      note:'Hiru geruzak bereizten dira. Oraindik ez dago odol-hodirik.'},
    {to:{vessels:1},cam:cam(7,-2,3.96),names:[mes,{id:cap,text:'Odol-hodiak',from:.22}],
      note:'Erreparatu mesodermoan eratzen diren hodiei.'},
    {to:{cells:1},cam:cam(13,6,4.25,0,-.11),names:[{id:'biloxka-tertziarioa'},{id:cap,sub:'odol-zelulak barruan'},sync],
      note:'Zerk bereizten du orain biloxka hau sekundariotik?'},
    {cam:cam(0,0,4.42),names:[{id:cap,sub:'erdigunean'},mes,cyto,sync],
      note:'Alderatu hiru ebakiak. Zer aldatu da erdigunean?'},
  ],
  over:sequence,
};
export const VillusGrowth3D=poseStage(formation,p=>villusModel(p,'evolution'),false,'biloxka-garapena');

const layers=['Endotelioa','Ehun konektiboa','Zitotrofoblastoa','Sinzitiotrofoblastoa'];
const colours=['#ffdc90','#ffb18a','#c5f9cf','#66e4cd'];
// Read the actual points projected by Stage3D, so the small caliper stays
// on the same capillary through zoom, manual rotation and reverse playback.
export function layerOrder(thin:number){return thin>.97?[0,3]:[0,1,2,3];}
function barrierReadout(t:number,at:At3,p:VillusPose,pts:Record<string,V3>,thin:boolean) {
  const active=thin?seg(t,.28,.36):seg(t,.774,.845);
  if(active<.005)return null;
  const cut=Array.from({length:5},(_,i)=>at(pts['gate-'+i]));
  const a=cut[0],b=cut[4];
  const dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy);
  const ax=dx/Math.max(1,len),ay=dy/Math.max(1,len);
  const order=layerOrder(p.thin);
  const contracted=order.length===2;
  const compact=thin?seg(p.thin,.18,.96):0;
  let chosen=thin?-1:Math.min(3,Math.floor(seg(t,.835,.97)*4));
  if(!thin&&t>.988)chosen=-1;
  return <g pointerEvents="none" opacity={active} fontWeight={600} textAnchor="middle">
    {len>22&&a.z>0&&b.z>0&&<g>
      <path d={`M${a.x} ${a.y}L${b.x} ${b.y}`} stroke="#321425" strokeWidth="9" strokeLinecap="round"/>
      {order.map((i,k)=>{
        const u=cut[i],v=cut[i+1];
        const w=Math.hypot(v.x-u.x,v.y-u.y);
        const mid={x:(u.x+v.x)*.5,y:(u.y+v.y)*.5};
        const lab={x:mid.x+ay*54+ax*(k-(order.length-1)/2)*23,y:mid.y-ax*54+ay*(k-(order.length-1)/2)*23};
        if(w<1.6)return null;
        return <g key={i} opacity={chosen===-1||chosen===i?1:.61}>
          <line x1={u.x} y1={u.y} x2={v.x} y2={v.y} stroke={colours[i]} strokeWidth={chosen===i?7:4}/>
          <path d={`M${mid.x} ${mid.y} L${lab.x} ${lab.y}`} stroke="#301e2b" strokeWidth="3.7"/>
          <path d={`M${mid.x} ${mid.y} L${lab.x} ${lab.y}`} stroke={colours[i]} strokeWidth="1.55"/>
          <circle cx={lab.x} cy={lab.y} r="12" fill="#281927" stroke={colours[i]} strokeWidth="2"/>
          <text x={lab.x} y={lab.y+5} fill={colours[i]} fontSize="15">{k+1}</text>
        </g>;
      })}
      {cut.map((pt,i)=><path key={i} d={`M${pt.x-ay*8} ${pt.y+ax*8} l${ay*16} ${-ax*16}`} stroke="#361524" strokeWidth="3"/>)}
    </g>}
    <g>
      <rect x="260" y="36" width="480" height="41" rx="20" fill="#100f16" stroke="#624637"/>
      <text x="500" y="62" fontSize="17" fill="#f3d9b3">{thin?(contracted?'4. hilabetetik aurrera · 2 geruza':compact>0?'Meheketa · biloxka askea':'3. hilabetea · 4 geruza'):'Lehen 3 hilabeteak · barrutik kanpora'}</text>
    </g>
    {contracted&&<g transform="translate(500 574)">
      <rect x="-253" y="-17" width="506" height="28" rx="8" fill="#171015" opacity=".92"/>
      <text y="2" fontSize="14.8" fill="#eadbd1">Desagertuta · <tspan data-label="ehun-konektiboa">ehun konektiboko zelulak</tspan> eta <tspan data-label="zitotrofoblastoa">zitotrofoblastoa</tspan></text>
    </g>}
    {order.map((i,j)=>{
      const x=500+(j-(order.length-1)/2)*200;
      return <g key={i} transform={contracted?'translate(0 -8)':undefined} opacity={(i===1||i===2)?1-compact*.76:1}>
        <rect x={x-98} y="520" width="196" height="39" rx="9" fill="#181318" stroke={colours[i]} strokeOpacity={chosen===i?1:.46}/>
        <text x={x} y="545" fill={colours[i]} fontSize="15.3">{j+1} · {layers[i]}</text>
      </g>;
    })}
  </g>;
}
const barrier:Spec={
  ...common,S:[0,.16,.32,.50,.66,.82],pose:mature,
  steps:[
    {cam:cam(-32,13,5.25,0,-.48),names:['biloxka-tertziarioa',sync],note:'Biloxka tertziario bat zeharka ebakita.'},
    {cam:cam(-16,9,5.4,0,-.1),names:[{id:space,sub:'amaren odola'},sync],note:'Aurkitu amaren odola biloxken artean.'},
    {cam:cam(9,1,4.27),names:[{id:cap,sub:'fetuaren odola'},'endotelioa'],note:'Fetuaren odola kapilarretara iristen da.'},
    {cam:cam(-7,1,4.5),names:[{id:space,sub:'amaren odola'},{id:cap,sub:'fetuaren odola'}],note:'Bi odolen artean dagoena aztertu.'},
    {cam:cam(8,3,4.52),names:['ehun-konektiboa',cyto,sync,cap],note:'Kokatu kapilarra erdigunean. Jarraitu haren paretatik kanporantz.'},
    {cam:cam(0,0,2.15,.539),glide:.081,names:[{id:cap,sub:'fetuaren odola'},{id:space,sub:'amaren odola'}],
      note:'Kapilarraren barrutik abiatuta, zenbat geruza zeharkatu behar dira?'},
  ],
  over:(...args)=>barrierReadout(...args,false),
};
export const Barrier3D=poseStage(barrier,p=>villusModel(p,'barrier'),false,'biloxka-muga');
const thinning:Spec={
  ...common,S:[0,.16,.34,.50,.70,.80,.90],pose:mature,
  steps:[
    {cam:cam(-28,12,5.25,0,-.45),names:['biloxka-tertziarioa'],note:'Biloxka tertziarioaren adar baten ebakia.'},
    {cam:cam(-8,2,4.61),names:[{id:'biloxka-askea'},{id:space}],note:'Begiratu biloxka askearen paretari.'},
    {cam:cam(0,0,2.48,.501),glide:.083,names:[{id:cap,sub:'fetuaren odola'},{id:space,sub:'amaren odola'}],note:'Biloxka aske txikienetan hasten da meheketa. Zein geruza daude tartean?'},
    {to:{thin:1},run:[.04,.78],cam:cam(0,0,1.79,.613),glide:.095,
      names:[{id:cap,sub:'fetuaren odola'},{id:space,sub:'amaren odola'}],note:'Begiratu erdiko bi geruzei. Zer geratzen da desagertutakoan?'},
    {cam:cam(0,0,2.85,.426),names:['endotelioa',sync],note:'Biloxka askeetan mehetzen da muga. Enborrezkoetan ez da mehetzen.'},
    {cam:cam(2,0,3.19,.39),names:[{id:space,sub:'amaren odola'},{id:cap,sub:'fetuaren odola'}],note:'Jarraitu kapilarra kanpoko geruzaraino.'},
    {cam:cam(0,0,2.48,.56),names:['endotelioa',sync],note:'Trukea egiten da, baina odolak ez dira nahasten.'},
  ],
  over:(...args)=>barrierReadout(...args,true),
};
export const VillusThinning3D=poseStage(thinning,p=>villusModel(p,'thinning'),false,'biloxka-askea');
