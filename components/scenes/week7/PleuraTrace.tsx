import type { At3 } from '@/components/kit/three/Stage3D';
import type { V3 } from '@/lib/three-d/math';
import { seg } from '@/lib/sim/anim';
import type { TrunkPose } from './trunk-model';
import { PLEURA } from './timing';

const gold='#ffdc8c', blue='#86dcff';
function layers() {
  return <g transform="translate(22 401)">
    <rect width="247" height="177" rx="14" fill="#19151b" stroke="#886755" strokeWidth="1.3"/>
    <text x="15" y="24" fill={gold} fontSize="15.3" fontWeight={650}>4. astea · 3 geruza</text>
    <path d="M22 53 C89 53 130 43 219 53 L219 110 C130 100 89 110 22 110Z" fill="#ad6074"/>
    {[0,1].map(side=><g key={side} transform={`translate(0 ${side*59})`}>
      {Array.from({length:15},(_,j)=>{
        const x=22+13.4*j;
        const y=49-4.1*Math.sin(Math.PI*j/14);
        return <g key={j}>
          <rect x={x-1} y={y-5.8} width="12.9" height="14.6" rx="4" fill="#f3aabb" stroke="#8f484e" strokeWidth=".8"/>
          <ellipse cx={x+5.3} cy={y+1} rx="2.8" ry="3.7" fill="#8f445a"/>
        </g>;
      })}
    </g>)}
    {Array.from({length:16},(_,i)=><ellipse key={i} cx={33+(i%8)*23} cy={60+Math.floor(i/8)*34+2.6*Math.cos(i)} rx="5.6" ry="2.3" fill="#813d62" transform={`rotate(${i%2?-12:18} ${33+(i%8)*23} 77)`}/>)}
    <circle cx="59" cy="79" r="13" fill="#faf2b6" stroke="#bd7738" strokeWidth="2"/>
    {[-1,0,1].map(j=><circle key={j} cx={59+5.5*j} cy={76+5*Math.abs(j)} r="3.6" fill="#d79728" stroke="#9e6124"/>)}
    <ellipse cx="176" cy="75" rx="21" ry="15" fill="#95beff" stroke="#67304a" strokeWidth="2"/>
    <ellipse cx="176" cy="75" rx="16" ry="10" fill="#223467"/>
    <path d="M217 47h12v64h-12 M213 77h16" fill="none" stroke="#fddca2" strokeWidth="1.65"/>
    <g fontSize="14.2" fill="#f8eadd">
      <text x="15" y="140">Bi aldeetan · paretako orria</text>
      <text x="15" y="161">Erdian · mesenkima</text>
    </g>
  </g>;
}

export function pleuraTrace(t:number,at:At3,p:TrunkPose,pts:Record<string,V3>){
  const S=PLEURA.steps;
  if(t<S[3]||t>S[6]||!pts['fold-tip-1'])return null;
  const panel=seg(t,.337,.355)*(1-seg(t,.425,.447));
  const joining=seg(t,.42,.445)*(1-seg(t,.548,.585));
  const moving=seg(t,.532,.56)*(1-seg(t,.628,.648));
  const to=(key:string)=>at(pts[key]);
  const m=to('fold-lens');
  const unit=Math.max(.001,Math.min(1,p.m));
  const active=joining>moving?joining:moving;
  const joined=p.p>.992;
  return <g pointerEvents="none">
    {panel>.001 && m.z>0&&<g opacity={panel*unit}>
      <path d={`M254 428Q295 399 ${m.x} ${m.y}`} fill="none" stroke={gold} strokeDasharray="4 4" strokeWidth="1.7"/>
      <circle cx={m.x} cy={m.y} r="23" stroke={gold} fill="#ffdd9512" strokeWidth="2"/>
      {layers()}
    </g>}
    {[-1,1].map(side=>{
      const tip=to('fold-tip-'+side),base=to('fold-base-'+side);
      const target=to('fold-contact');
      if(tip.z<=0||base.z<=0)return null;
      const line=Array.from({length:17},(_,j)=>to('fold-path-'+side+'-'+j));
      const d=line.map((a,i)=>(i?'L':'M')+a.x+' '+a.y).join(' ');
      const tx=tip.x+(target.x-tip.x)*.58,ty=tip.y+(target.y-tip.y)*.58;
      const angle=Math.atan2(target.y-tip.y,target.x-tip.x)*180/Math.PI;
      return <g key={side}>
        {joining>.005 && <g opacity={joining}>
          {Math.hypot(tip.x-target.x,tip.y-target.y)>21&&<g>
            <line x1={tip.x} y1={tip.y} x2={target.x} y2={target.y} stroke={gold} strokeDasharray="5 6" strokeWidth="2.1"/>
            <path d="M-5 -6L4 0L-5 6" transform={`translate(${tx} ${ty}) rotate(${angle})`} stroke={gold} strokeWidth="3" fill="none" strokeLinecap="round"/>
          </g>}
          {(!joined||side===1)&&<circle cx={tip.x} cy={tip.y} r={joined?10:6} stroke={gold} fill="#8f3d37" strokeWidth="2.7"/>}
        </g>}
        {moving>.005&&<g opacity={moving}>
          <path d={d} fill="none" stroke="#161c33" strokeWidth="5"/>
          <path d={d} fill="none" stroke={blue} strokeWidth="2.2" strokeDasharray="5 4"/>
          <circle cx={line[0].x} cy={line[0].y} r="5.4" fill="none" stroke={blue} strokeWidth="2"/>
          <circle cx={base.x} cy={base.y} r="7" stroke={blue} strokeWidth="2.4" fill="#16426a"/>
          {side===1&&<circle cx={target.x} cy={target.y} r="6" stroke={gold} strokeWidth="2.4" fill="#79353c"/>}
        </g>}
      </g>;
    })}
    {active>.005 && <g opacity={active} transform="translate(22 449)">
      <rect x="0" y="0" width="249" height="108" rx="13" fill="#17131a" stroke="#705544"/>
      <g fontSize="15" fontWeight={600}>
        <text x="16" y="27" fill="#ffe4c7">{moving>joining?'Birikak haztean':'5. astea'}</text>
        <circle cx="22" cy="53" r="5" fill={gold}/>
        <text x="36" y="58" fill={gold}>{joined?'Erpinak elkartuta':'Erpinak erdialderantz'}</text>
        <circle cx="22" cy="82" r="5" fill={moving>joining?blue:'#b5adc5'}/>
        <text x="36" y="87" fill={moving>joining?blue:'#e5dcec'}>{moving>joining?'Oinaldeak aurrerantz':joined?'2 pleura + perikardio 1':'Barrunbe bakarra'}</text>
      </g>
    </g>}
  </g>;
}
