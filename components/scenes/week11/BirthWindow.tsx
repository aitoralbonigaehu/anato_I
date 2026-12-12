import { useScene, seg } from '@/components/kit';
import { K } from './common';
import { birthStage, caseBlend, P3 } from './Birth';

// Same state as the cut atrium. A residual slit is a different example,
// never a movement which separates two already fused septa.
export function birthWindow(t:number) {
  const b=birthStage(t);
  const slit=caseBlend(t);
  const press=b.patent?.7:b.press;
  const gap=52*(1-press);
  const flow=b.patent?seg(t,P3[6]-.055,P3[6]-.03):0;
  return {...b,press,slit,gap,flow};
}

function blood(x:number,y:number,red:boolean,k:number) {
  return <g transform={`translate(${x} ${y}) rotate(${20+50*Math.sin(k*7.7)})`}>
    <ellipse rx={5.2} ry={3.5} fill={red?'#fa685e':'#64c1ff'} stroke={red?'#ff9b83':'#aae1ff'} strokeWidth={1.1}/>
    <ellipse rx={2.8} ry={1.35} fill={red?'#a43341':'#3e539c'}/>
  </g>;
}

// All positions are in the same frontal cut. The comparison uses a
// separate viewport so that the two cases cannot be mistaken for a tear.
function rim(x:number,gap:number,fuse:number,scale:number,slit=false){
  const inner=x+gap;
  return <g transform={`translate(${x} 0) scale(${scale}) translate(${-x} 0)`}>
    <path d={`M${x-23} 0h23v79q-2 14 -14 10q-9 -4 -9 -18Z`} fill={K.secundum} stroke={K.secundumDeep} strokeWidth={1.7}/>
    <path d={`M${x-5} 0v76q0 7 -6 8`} stroke="#ffcee0" strokeWidth="3" fill="none"/>
    <path d={`M${inner} 39q6 -9 12 -3 Q${inner+13+.1*gap} 85 ${x+16} 133h-16Q${inner} 82 ${inner} 39Z`} fill={K.primum} stroke={K.primumDeep} strokeWidth={1.7}/>
    {fuse>0 && <path d={`M${x-7} 34h17v${52*fuse}h-17Z`} fill="#f3b9ab" opacity={slit?.42:1}/>}
    {!slit&&fuse>0&&fuse<1&&<path d={`M${x-11} ${34+52*fuse}h25`} stroke="#ffd679" strokeWidth="4" strokeLinecap="round"/>}
  </g>;
}

export function BirthWindow({t}:{t:number}){
  const {showLabels,numberOf,quiz,studyMotion}=useScene();
  if(!showLabels||numberOf||quiz||studyMotion||t<=P3[1])return null;
  const k=birthWindow(t);
  const inward=seg(t,P3[2],P3[3]);
  const x=124;
  const selected=k.slit>=.5;
  const markerX=140+k.gap;
  const fused=t>=P3[4];
  return <g transform="translate(24 354)" pointerEvents="none" opacity={seg(t,P3[1],P3[1]+.017)}>
    <rect width="302" height="218" rx="14" fill="#121321" stroke="#674751" strokeWidth="1.5" opacity=".97"/>
    <g textAnchor="middle" fontSize="16" fontWeight="650" fill="#ffebce">
      <text x="151" y="26">{t<P3[2]?'Birika zainetatik':t<P3[3]?'Ezkerreko presioa ↑':!fused?'Balbula bultzatzen da':t<P3[5]?'Fusioa · 1. urtean zehar':'Bi kasu · aurretik'}</text>
      {t<P3[5]?<>
        <g transform="translate(0 41)">
          <path d="M124 0C48 0 15 13 15 68S55 133 124 133Z" fill="#17284b"/>
          <path d="M124 0C219 0 283 6 283 68S222 133 124 133Z" fill="#8f2737" opacity={.12+.55*k.laFill}/>
          {rim(x,k.gap,k.fuse,1)}
          {Array.from({length:13},(_,i)=>{
            const a=(i*.382+t*5)%1;
            return <g key={i} opacity={seg(k.laFill,i/15,(i+2)/15)}>{blood(265-53*a,19+((i*37)%95)+6*Math.sin(a*6.28),true,i+a)}</g>;
          })}
          <g opacity={inward*(1-seg(t,P3[4]-.012,P3[4]+.017))} stroke="#ffcf66" strokeWidth="3.8" strokeLinecap="round" fill="none">
            {[45,68,91].map(y=><path key={y} d={`M${markerX+42} ${y}h-37l9 -7m-9 7l9 7`}/>)}
          </g>
          <text x="59" y="75" fill="#9bd1ff">Eskuina</text>
          {t<P3[2]&&<text x="235" y="75" fill="#fff5ed" stroke="#482130" strokeWidth="5" paintOrder="stroke">Ezkerra</text>}
        </g>
        <circle cx="23" cy="197" r="5.6" fill={K.secundum}/><text x="81" y="202" fill={K.secundum}>Secundum</text>
        <circle cx="174" cy="197" r="5.6" fill={K.primum}/><text x="220" y="202" fill={K.primum}>Primum</text>
      </>:<>
        {[false,true].map(variant=><g key={String(variant)} transform={`translate(${variant?225:77} 40)`}>
          <rect x="-68" y="-6" width="136" height="146" rx="9" stroke={(variant===selected)?'#f2bf6a':'#454050'} fill="#1e1b2b"/>
          <path d="M0 0h-60v132H0Z" fill="#162745"/>
          <path d="M0 0h60v132H0Z" fill="#542337"/>
          {rim(0,variant?15.6:0,variant?k.fuse:1,1,variant)}
          {variant&&<>
            <path d="M-43 110Q7.8 110 7.8 85V42Q7.8 17 45 17" stroke="#92daff" strokeDasharray="4.3 4.3" strokeWidth="2" fill="none"/>
            <path d="M38 11l9 6 -9 6" fill="none" stroke="#92daff" strokeWidth="2"/>
            <g opacity={k.flow}>
              {blood(46,27,true,6)}{blood(32,42,true,2)}{blood(48,64,true,7)}
              {[0,1,2,3].map(i=>{
                const f=(t*8+i/4)%1;
                return <g key={i}>{blood(f<.3?-43+50.8*f/.3:f<.7?7.8:7.8+36*(f-.7)/.3, f<.3?110-14*(f/.3)**5:f<.7?96-68*(f-.3)/.4:17+11*((1-f)/.3)**5,false,f)}</g>;
              })}
              <g opacity={k.mixLA}>{blood(36,58,false,4)}{blood(50,42,false,3)}</g>
            </g>
          </>}
          <text y="165" fill={variant?'#a6dcff':'#f6dcc0'}>{variant?'Arraildura':'Fusio osoa'}</text>
        </g>)}
      </>}
    </g>
  </g>;
}
