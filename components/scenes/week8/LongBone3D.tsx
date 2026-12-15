'use client';

import type { V3 } from '@/lib/three-d/math';
import type { At3 } from '@/components/kit/three/Stage3D';
import { orbit, poseStage, type StageSpec } from '@/components/scenes/week14/common';
import { LOOK_V2 } from '@/lib/three-d/scene';
import { seg } from '@/lib/sim/anim';
import { boneModel8, BONE0, type BonePose8, type BoneOptions8 } from './bone-model';

const gold='#ffdc96', lavender='#d8beff';
const STEPS=[0,.14,.26,.42,.56,.72,.84];
const names=['12. asterako','Diafisia eta epifisiak','Jaiotzean','Jaio ondoren','Luzetarako hazkuntza','Hazkundearen amaiera','Hazkundean · alderaketa'];
const cam=(yaw:number,pitch:number,d:number,y=0)=>orbit(yaw,pitch,d,[0,y,0],[0,0]);

function pointer(a:{x:number;y:number},b:{x:number;y:number},tone:string){
  const angle=Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI;
  return <g>
    <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#34182a" strokeWidth="6" strokeLinecap="round"/>
    <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={tone} strokeWidth="3" strokeLinecap="round"/>
    <path d="M-9 -6L1 0L-9 6" transform={`translate(${b.x} ${b.y})rotate(${angle})`} stroke={tone} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3"/>
  </g>;
}
function diagram(t:number,at:At3,p:BonePose8,pts:Record<string,V3>){
  const step=Math.max(0,STEPS.filter(a=>t>=a).length-1);
  const a=(key:string)=>at(pts[key]);
  const early=a('long-anchor');
  const middle=seg(t,.28,.311)*(1-seg(t,.403,.433));
  const magnified=seg(t,.581,.614)*(1-seg(t,.733,.77));
  const showEnd=seg(t,.841,.864);
  const amount=seg(t,.428,.46)*(1-seg(t,.522,.568));
  const plateA=a('plate-a'),plateB=a('plate-b');
  const y0=a('young-tip'),y1=a('long-high');
  return <g pointerEvents="none">
    <g transform="translate(22 46)">
      <rect x="0" y="0" width="243" height={step<6?91:40} rx="12" fill="#141218" stroke="#685146" opacity=".95"/>
      <text x="15" y="25" fontWeight={640} fill={gold} fontSize="16">{step===2&&p.primary<.985?'Jaio aurretik':names[step]}</text>
      {step<6&&['Kartilagoa','Hezurra'].map((n,i)=><g key={n}>
        <circle cx="21" cy={46+24*i} r="5.5" fill={i?'#ffbf74':lavender}/>
        <text x="36" y={51+i*24} fontSize="15" fill="#f3e7e0">{n}</text>
      </g>)}
    </g>
    {middle>.005 && [-1,1].map(side=>{
      const end=a('long-wave-'+side);
      return <g key={side} opacity={middle}>{pointer({x:early.x+27,y:early.y-4*side},{x:end.x+27,y:end.y},gold)}</g>;
    })}
    {amount>.005&&[-1,1].map(side=>{
      const dot=a(side>0?'hezurtzapen-zentro-sekundarioak':'lower-centre');
      return <circle key={side} cx={dot.x} cy={dot.y} r={13+p.secondary*11} stroke={gold} fill="none" strokeWidth="2" strokeDasharray="4.3 3" opacity={amount}/>;
    })}
    {magnified>.005&&plateA.z>0&&plateB.z>0&&<g opacity={magnified}>
      <path d={`M${plateA.x+9} ${plateA.y}h16L${plateB.x+25} ${plateB.y}h-16`} stroke={lavender} strokeWidth="3.1" fill="none" strokeLinecap="round"/>
      {Math.abs(y0.y-y1.y)>12&&<g>
        <line x1={y0.x} y1={y0.y} x2={y0.x+175} y2={y0.y} stroke={gold} strokeDasharray="5 6" strokeWidth="1.7" opacity=".8"/>
        {pointer({x:y0.x+172,y:y0.y},{x:y0.x+172,y:y1.y},gold)}
      </g>}
    </g>}
    {step===5&&<g opacity={seg(t,.72,.746)} transform="translate(24 416)">
      <rect width="229" height="148" rx="14" fill="#17121b" stroke="#887159"/>
      <text x="14" y="25" fill="#f3dcc3" fontWeight={600} fontSize="16">Hazten ari zenean</text>
      <path d="M37 74Q12 43 48 39L78 39Q108 45 87 74Z" fill="#f0aa68" stroke="#ffe0a6" strokeWidth="3"/>
      <path d="M37 91L87 91Q78 107 79 132L45 132Q46 107 37 91Z" fill="#d8884c" stroke="#ffe0a6" strokeWidth="3"/>
      <g data-part="hazkuntza-plaka">
        <path d="M36 75H88V90H36Z" fill="#9164bf"/>
        {Array.from({length:8},(_,j)=><rect key={j} x={37+6.4*j} y="76" width="5.6" height="13" rx="2.4" fill="#dac1fe"/>)}
      </g>
      <g data-label="hazkuntza-plaka">
        <path d="M80 82h32" stroke={lavender} strokeWidth="1.7"/>
        <circle cx="80" cy="82" r="3" fill="#4a245d" stroke="#e1c4ff"/>
        <text x="119" y="79" fill={lavender} fontWeight={600} fontSize="15.8">Hazkuntza</text>
        <text x="119" y="98" fill={lavender} fontWeight={600} fontSize="15.8">plaka</text>
      </g>
    </g>}
    {showEnd>0 && pts['ph-low'] && ['long','ph'].map((key,i)=>{
      const low=a(key+'-low'),high=a(key+'-high');
      const x=Math.max(138,Math.min(850,(low.x+high.x)*.5));
      return <g opacity={showEnd} key={key}>
        <text x={x} y="576" textAnchor="middle" fill={lavender} stroke="#271322" strokeWidth="4" paintOrder="stroke" fontWeight="650" fontSize="16">
          {i?'Plaka 1 · mutur bat':'2 plaka · bi muturrak'}
        </text>
        {(i?[1]:[1,-1]).map(side=>{
          const z=a(key+'-plate-'+side);
          return <g key={side}>
            <circle cx={z.x} cy={z.y} r="5" stroke="#532b66" strokeWidth="1.8" fill={lavender}/>
            {pointer({x:z.x+14,y:z.y},{x:z.x+14,y:z.y-44*side},lavender)}
          </g>;
        })}
      </g>;
    })}
  </g>;
}
const spec:StageSpec<BonePose8,BoneOptions8>={
  S:STEPS,pose:BONE0,opts:{},caption:'',axes:null,fit:false,strictAnchors:true,
  left:[173,405],right:[132,467],look:{...LOOK_V2,ao:.48,aoReach:.026,refineStill:true},
  steps:[
    {to:{primary:.166},cam:cam(-31,11,5.21),names:[{id:'hezurtzapen-zentroak',text:'Zentro primarioa',from:.12},'kartilago-eredua'],
      note:'Bilatu lehen kolore-aldaketa. Erdian ala muturretan gertatu da?'},
    {to:{primary:.204},cam:cam(3,3,5.19),glide:.054,names:['diafisia',{id:'epifisiak',sub:'muturrak'},{id:'epifisiak',p:'lower-end',text:'Epifisia',key:'behekoa',small:true}],
      note:'Kokatu diafisia erdian eta bi epifisiak haren muturretan.'},
    {to:{primary:1},cam:cam(0,0,5.13),names:[{id:'diafisia',sub:'erdigunetik ertzetara'},{id:'epifisiak',sub:'kartilagoa'},{id:'hezurtzapen-zentroak',text:'Zentro primarioa',small:true}],
      note:'Begiratu nola zabaldu den hezurtzapena. Zer kolore dute epifisiek jaiotzean?'},
    {to:{secondary:1},cam:cam(24,7,5.39),glide:.045,names:[{id:'hezurtzapen-zentro-sekundarioak',text:'Zentro sekundarioak',from:.18},{id:'epifisiak',p:'lower-end',sub:'jaio ondoren'}],
      note:'Orain bi epifisiak hezurtzen hasi dira. Non geratu da kartilagoa?'},
    {to:{grow:1},run:[.245,.72],cam:cam(-16,7,2.6,.994),glide:.06,names:[
      {id:'epifisiak',text:'Epifisia'},{id:'diafisia',p:'shaft-top'},{id:'hazkuntza-plaka',sub:'epifisi orria · metafisia'}],
      note:'Jarraitu morez dagoen plakari. Hezurra luzatu ahala ere bere horretan dirau.'},
    {to:{close:1},run:[.13,.702],cam:cam(5,2,6.42),glide:.053,names:['diafisia','epifisiak',{id:'hazkuntza-plaka',until:.65}],
      note:'Luzera maximoan plaka desagertu da. Epifisiak eta diafisia elkartu dira.'},
    {to:{compare:1},run:[0,.775],cam:cam(-4,4,7.43),glide:.037,
      names:[{id:'femurra',from:.06},{id:'falangeak',from:.07},{id:'hazkuntza-plaka',from:.18}],
      note:'Alderatu hazten ari diren bi hezurrak. Zein mutur mugitzen dira bakoitzean?'},
  ],
  over:diagram,
};
export const LongBone3D=poseStage(spec,p=>boneModel8(p),false,'hezur-luzeak');
