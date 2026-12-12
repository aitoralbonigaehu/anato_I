import { memo } from 'react';
import { bezier, type Pt } from '@/components/kit';

// Coronal profile from astea-1-11. The canal and the cavity share the same
// open contour so the endometrial band cannot seal the opening at the neck.
export const RIM_PATH = 'M494 388 C478 307 415 222 404 188 Q454 172 500 172 Q546 172 596 188 C585 222 522 307 506 388';
export const CANAL = 'M506 388 C502 412 515 434 505 493 L495 493 C485 434 498 412 494 388';
export const SPACE = RIM_PATH + CANAL.slice(CANAL.indexOf(' C')) + 'Z';
const top = bezier([500,172],[530.667,172],[562.667,177.333],[596,188]);
const side = bezier([596,188],[585,222],[522,307],[506,388]);
const fixed = (x: number) => x.toFixed(2);
const xy = ([x,y]: Pt) => fixed(x)+' '+fixed(y);

// Normal coordinates use the actual cubic. A straight line between the
// corners formerly made glands float inside the cavity at high magnification.
function atEdge(face: typeof top, u: number, dist: number, offset = 0): Pt {
  const {x,y} = face(u);
  const a = face(Math.max(0,u-0.002)), b = face(Math.min(1,u+0.002));
  const l = Math.hypot(b.x-a.x,b.y-a.y) || 1;
  const dx = (b.x-a.x)/l, dy = (b.y-a.y)/l;
  return [x+dy*dist+dx*offset, y-dx*dist+dy*offset];
}

const half = [top,side].map((face,which) => {
  const count = which ? 18 : 8;
  const glands = Array.from({length:count},(_,i) => {
    const t = (i+0.47) / count;
    const u = which ? (Math.sqrt(1 + 3*t) - 1) : t;
    const depth = 14.2 + 3.9 * Math.sin(i*1.95) ** 2;
    const curve = Array.from({length:26},(_,j) => {
      const k = j/25;
      return xy(atEdge(face,u,2.1 + k*depth,Math.sin(i*3+13*k)*(0.65+2*k)));
    });
    return 'M' + curve.join('L');
  }).join(' ');
  const weave = Array.from({length:count*6},(_,i) => {
    const u = (i+0.5)/(count*6);
    const v = which ? (Math.sqrt(1+3*u)-1) : u;
    return 'M'+xy(atEdge(face,v,4.2 + (13*i%14)))+'l.85 -.34';
  }).join(' ');
  return {glands,weave};
});

export const Lining = memo(function Lining(){
  return <>
    <path d={RIM_PATH} fill="none" stroke="#813748" strokeWidth="51" strokeLinejoin="round"/>
    <path d={RIM_PATH} fill="none" stroke="url(#w1u-lining)" strokeWidth="47" strokeLinejoin="round"/>
    <path d={RIM_PATH} fill="none" stroke="#ffdac2" strokeWidth="41" strokeLinejoin="round" opacity=".23"/>
    {[-1,1].map(s => <g key={s} transform={s===1 ? undefined : 'translate(1000 0) scale(-1 1)'} strokeLinecap="round" strokeLinejoin="round" fill="none">
      {half.map(({glands,weave},i) => <g key={i}>
        <path d={weave} stroke="#9e425d" opacity=".38" strokeWidth="1.1"/>
        <path d={glands} stroke="#943d58" strokeWidth="5.6" opacity=".6"/>
        <path d={glands} stroke="#ffcdbc" strokeWidth="4.25"/>
        <path d={glands} stroke="#993b59" strokeWidth="1.8"/>
      </g>)}
    </g>)}
    <g fill="none" strokeLinejoin="round">
      <path d={RIM_PATH} stroke="#70263e" strokeWidth="10"/>
      <path d={RIM_PATH} stroke="#ffb5ab" strokeWidth="9" strokeDasharray="3.1 .48"/>
      <path d={RIM_PATH} stroke="#8c324b" strokeWidth="6.8" strokeDasharray="1.6 1.98" strokeDashoffset="-.75"/>
      <path d={RIM_PATH} stroke="#ffe2c8" strokeWidth="3.3"/>
    </g>
  </>;
});

// Make long changing bundles by interpolating between the outer wall and
// the rim, then weave short strokes along each bundle. All paths are static.
function fibre(k: number) {
  const x = 349+55*k, y = 101+71*k;
  const a = Math.sin(k*17)*3.2;
  const h = Math.sin(k*30)*2.5;
  return 'M'+fixed(448+46*k)+' 392 C'+fixed(433+45*k+h)+' 321 '+fixed(350+65*k-a)+' 245 '+fixed(x)+' 189 C'+fixed(x+25*k)+' '+fixed(128+53*k+h)+' 420 '+fixed(y+a)+' 500 '+fixed(y)+' S'+fixed(1000-x-25*k)+' '+fixed(128+53*k-a)+' '+fixed(1000-x)+' 189 C'+fixed(650-65*k+h)+' 245 '+fixed(567-45*k-a)+' 321 '+fixed(552-46*k)+' 392';
}
const fibres = Array.from({length:27},(_,i)=>fibre((i+0.5)/36));
const neckRidges = Array.from({length:8},(_,i)=>{
  const y = 396 + i*11;
  return 'M'+(8+2*Math.sin(i/2))+' '+y+' q14 '+(3+2*Math.cos(i))+' '+(36+3*Math.sin(i*1.2))+' '+(-12+Math.sin(i)*2);
}).join(' ');

export const Muscle = memo(function Muscle(){
  return <g fill="none" strokeLinecap="round">
    {fibres.map((d,i)=><g key={i}>
      <path d={d} stroke={i%3===0?'#802237':'#ffce99'} strokeWidth={i%3===0?2.45:1.55} strokeDasharray={`${9+i%9} ${1+i%4} ${4+i%3} ${3+i%7}`} opacity={i%3===0?0.31:0.29}/>
      <path d={d} stroke={i%2?'#6e122e':'#ffeeb9'} strokeWidth=".87" strokeDashoffset={i*4.92} strokeDasharray="6.2 18 2 7" opacity=".57"/>
    </g>)}
    <path d="M450 392 Q474 400 500 384 Q526 400 550 392" stroke="#ffdbad" strokeWidth="6" opacity=".42"/>
    {[-1,1].map(s=><g key={s} transform={`translate(500 0) scale(${s} 1)`}>
      <path d={neckRidges} stroke="#8b2943" strokeWidth="7" opacity=".62"/>
      <path d={neckRidges} stroke="#f79788" strokeWidth="5" transform="translate(0 1.4)"/>
      <path d={neckRidges} stroke="#ffe2bf" strokeWidth="1.6" transform="translate(0 0.6)" opacity=".72"/>
      <path d="M50 392 C46 419 70 477 32 496 Q9 505 5 493" stroke="#ffd19e" strokeWidth="4" opacity=".46"/>
    </g>)}
  </g>;
});
