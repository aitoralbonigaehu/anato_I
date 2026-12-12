'use client';

import { orbit, poseStage, type StageSpec } from '@/components/scenes/week14/common';
import type { At3 } from '@/components/kit/three/Stage3D';
import type { V3 } from '@/lib/three-d/math';
import { LOOK_V2 } from '@/lib/three-d/scene';
import { Hud } from '@/components/scenes/week1/common';
import { seg } from '@/lib/sim/anim';
import { LIMB_DAYS, LIMB_RUN, LIMB_STEPS, limbDay } from './limb-clock';
import { pairedLimbModel, type LimbPose5, type LimbOptions5 } from './limb-model';

function guide(t:number, at:At3, pose:LimbPose5, points:Record<string,V3>){
  const showPlate=seg(t,.337,.375)*(1-seg(t,.64,.676));
  const high=seg(t,.17,.22)*(1-seg(t,.325,.355));
  const lower=seg(t,.654,.71);
  const position=(key:string)=>at(points[key]);
  return <>
    <Hud value={Math.round(pose.day)} unit=". eguna" caption="Enbrioiaren adina" />
    {['hand','foot'].map((side,i)=>{
      const centre=position(side+'-top');
      const palm=position(side+'-ray-2');
      const name=i?'Behekoa':'Goikoa';
      const x=Math.min(790,Math.max(324,centre.x*(1-showPlate)+palm.x*showPlate));
      const y=(i && Math.abs(centre.x-position('hand-top').x)<112)?99:67-22*seg(t,.835,.89);
      return <g key={side} pointerEvents="none">
        <text x={x} y={y} textAnchor="middle" fill="#fff0d9" fontSize="16" stroke="#181217" strokeWidth="4" paintOrder="stroke" fontWeight={580}>{name}</text>
        {[0,1].map(j=>{
          const a=position(side+'-joint-'+j+'--1'),b=position(side+'-joint-'+j+'-1');
          const start=i?b:a,end=i?a:b;
          const show=j?lower*seg(pose.day,46,47.85):Math.max(high*seg(pose.day,39.1,41),lower);
          if(!show || a.z<=0 || b.z<=0)return null;
          return <g key={j} opacity={show}>
            <path d={`M${start.x} ${start.y} Q${(a.x+b.x)/2} ${(a.y+b.y)/2+7} ${end.x} ${end.y}`} fill="none" stroke="#50202e" strokeWidth="4.3"/>
            <path d={`M${start.x} ${start.y} Q${(a.x+b.x)/2} ${(a.y+b.y)/2+7} ${end.x} ${end.y}`} fill="none" stroke="#ffdf91" strokeWidth="2.3" strokeDasharray="5 3.2"/>
            <circle cx={end.x} cy={end.y} r="10.8" fill="#43232a" stroke="#ffdf91" strokeWidth="1.7"/>
            <text x={end.x} y={end.y+4.4} fontSize="13" textAnchor="middle" fill="#ffdf91" fontWeight={700}>{j+1}</text>
          </g>;
        })}
        {showPlate>.001 && Array.from({length:4},(_,j)=>{
          const q=position(side+'-groove-'+j);
          const dx=(j-1.5)*7;
          return q.z>0 && <g key={j} opacity={showPlate*seg(pose.day,i?43.9:42.35,i?45.45:43.96)}>
            <path d={`M${q.x} ${q.y} l${dx} 27`} stroke="#ffe8be" strokeWidth="1.65"/>
            <circle cx={q.x} cy={q.y} r="3.6" fill="#522437" stroke="#ffd889" strokeWidth="1.6"/>
            <text x={q.x+dx} y={q.y+42} fontSize="14" fontWeight={650} fill="#ffdf94" textAnchor="middle">{j+1}</text>
          </g>;
        })}
      </g>;
    })}
    {t>.827 && <text x={500} y={555} opacity={seg(t,.827,.883)} fontWeight={600} fill="#ffdf94" fontSize="15" textAnchor="middle">Behekoaren hedapena · 1–2 egun geroago</text>}
  </>;
}

const cam=(yaw:number,elev:number,d:number,y:number)=>orbit(yaw,elev,d,[0,y,0],[0,0]);
const step=(i:number)=>({to:{day:LIMB_DAYS[i+1]},run:LIMB_RUN});
const spec:StageSpec<LimbPose5,LimbOptions5>={
  S:LIMB_STEPS,pose:{day:LIMB_DAYS[0]},opts:{},
  caption:'',look:{...LOOK_V2,ao:.53,aoReach:.027,refineStill:true},
  axes:null,strictAnchors:true,fit:false,right:[176,468],left:[150,450],
  steps:[
    {...step(0),cam:cam(-4,8,2.83,.444),
      names:[{id:'goiko-gorputz-adarraren-hasikina',text:'Goiko hasikina'},{id:'beheko-gorputz-adarraren-hasikina',text:'Beheko hasikina'}],
      note:'Begiratu egun bereko bi hasikinei. Zein da luzeagoa?'},
    {...step(1),cam:cam(-6,4,3.32,.257),glide:.08,
      names:[{id:'segmentu-proximala',sub:'gorputzetik gertu'},{id:'segmentu-distala',sub:'gorputzetik urrun'},{id:'ertzadura',p:'orkatila',text:'Lehen ertzadura',from:.37}],
      note:'Bilatu lehen estugunea. Bi atal bereizten ditu.'},
    {...step(2),cam:cam(22,5,2.41,-.285),glide:.085,
      names:[{id:'esku-plaka',sub:'atal distala'},{id:'oin-plaka',sub:'atal distala'}],
      note:'Biratu plaka alboz. Mutur distala zenbat lautu den ikusiko duzu.'},
    {...step(3),cam:cam(-3,-8,2.21,-.37),glide:.068,
      names:[{id:'hatzetako-izpiak',sub:'izpi bakoitzetik hatz bat'},{id:'izpiarteko-ildoak',sub:'lau ildo',from:.27}],
      note:'Zenbatu lau ildoak. Begiratu haien arteko izpiei.'},
    {...step(4),cam:cam(-6,5,4.32,.042),glide:.071,
      names:['besoa','besaurrea','eskua','izterra','berna','oina'],
      note:'Zein atal dago bi ertzaduren artean? Alderatu besaurrea eta berna.'},
    {...step(5),cam:cam(1,1,4.98,-.226),glide:.07,
      names:['ukondoa','eskumuturra','belauna','orkatila',{id:'atzamarrak',from:.42},{id:'behatzak',from:.62}],
      note:'Lotu ertzadura bakoitza giltzadura batekin. Ukondoa eta belauna gorputzetik hurbilago daude.'},
  ],
  over:guide,
};
const Paired=poseStage<LimbPose5,LimbOptions5>(spec,p=>pairedLimbModel(p),false,'gorputz-adarrak-5');
export const LimbComparison=Object.assign(Paired,{modelDay:(t:number)=>Math.round(limbDay(t))});
