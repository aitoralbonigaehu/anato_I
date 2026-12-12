import type { V3 } from '@/lib/three-d/math';
import type { At3 } from '@/components/kit/three/Stage3D';
import { seg } from '@/lib/sim/anim';
import { POSE0, centreline, caudal, type HeartPose } from './model3d';

// Positions are in embryo coordinates. Looking at its face reverses screen
// left/right. The lateral projection makes the otherwise hidden depth legible.
export function loopViews(point:V3){
  return [[point[0],-point[1]],[point[2],-point[1]]] as const;
}
const green='#86eea2',blue='#71def0',amber='#ffac70',violet='#b39bff';
const initial=centreline(POSE0,60);
const initialAtrium=caudal(POSE0,initial).atrium[1];

export function LoopLandmarks({t,at,pose}:{t:number;at:At3;pose:HeartPose}){
  const show=seg(t,.109,.131);
  if(show<.01)return null;
  const line=centreline(pose,60);
  const a=caudal(pose,line);
  const front=seg(t,.695,.719)*(1-seg(t,.79,.799));
  const later=seg(t,.784,.833);
  const ring=(point:V3,colour:string,i:number)=>{
    const p=at(point);
    return p.z>0&&<g key={i}>
      <circle cx={p.x} cy={p.y} r="8" fill="#1e151b" fillOpacity=".53" stroke="#1b0e1e" strokeWidth="4"/>
      <circle cx={p.x} cy={p.y} r="8" fill="none" stroke={colour} strokeWidth="2.5"/>
      <circle cx={p.x} cy={p.y} r="2.6" fill={colour}/>
    </g>;
  };
  return <g opacity={show} pointerEvents="none">
    <g transform="translate(21 366)">
      <rect width="322" height="209" rx="14" fill="#17131a" stroke="#82624d" opacity=".97"/>
      <path d="M161 13v181" stroke="#5d4141"/>
      {[0,1].map(k=>{
        const tx=81+161*k;
        const to=(p:V3)=>{
          const [h,v]=loopViews(p)[k];
          return [tx+h*48,107+v*39] as const;
        };
        const path=(p:readonly V3[])=>p.map((q,j)=>(j?'L':'M')+to(q).join(' ')).join(' ');
        const trace=(p:V3[],col:string,d=11)=>(
          <path d={path(p)} fill="none" stroke={col} strokeWidth={d} strokeLinecap="round" strokeLinejoin="round"/>
        );
        const marker=(p:V3,col:string)=>{
          const [x,y]=to(p);
          return <circle cx={x} cy={y} r={5.3} fill={col} stroke="#291520" strokeWidth="1.85"/>;
        };
        return <g key={k}>
          <text x={tx} y="25" textAnchor="middle" fill="#fbe8d5" fontSize="16" fontWeight={650}>{k?'Albotik':'Aurretik'}</text>
          <path d={`M${tx} 35v138`} stroke="#e9e9ee" strokeOpacity=".47" strokeWidth="1.65" strokeDasharray="4.3 4.3"/>
          <path d={path(initial)} stroke="#adaece" strokeWidth="11" strokeLinecap="round" opacity=".18" fill="none"/>
          {a.atrium.map((c,i)=><g key={i}>{trace([c,a.sinusIn[i],a.horn[i]],violet,7)}{trace([a.end,c],amber,10)}</g>)}
          {trace(line.slice(48),amber)}
          {trace(line.slice(32,50),blue,14)}
          {trace(line.slice(0,34),green)}
          <path d={path([initial[26],line[26]])} stroke="#e1ffdc" strokeWidth="1.7" strokeDasharray="3 2" fill="none"/>
          <path d={path([initialAtrium,a.atrium[1]])} stroke="#ffc794" strokeWidth="1.7" strokeDasharray="3 2" fill="none"/>
          {marker(line[26],green)}{marker(a.atrium[1],amber)}
          <g fontSize="14.8" fontWeight="600" fill="#f6dbc6" textAnchor="middle">
            <text x={tx-38} y="193" fill={k?amber:green}>{k?'Atzea':'Eskuina'}</text>
            <text x={tx+38} y="193" fill={k?green:blue}>{k?'Aurrea':'Ezkerra'}</text>
          </g>
        </g>;
      })}
    </g>
    {front>0&&<g opacity={front}>
      {ring(line[26],green,0)}{ring(line[41],blue,1)}
    </g>}
    {later>0&&<g opacity={later}>
      {ring(line[26],green,0)}{ring(a.atrium[1],amber,2)}
    </g>}
  </g>;
}
