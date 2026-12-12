import type { At3 } from '@/components/kit/three/Stage3D';
import { seg } from '@/lib/sim/anim';
import { regions, vesicleProfile, type VesiclePose } from './vesicle-model';

// A moving section plane, not a particle moving in the neural tube.
export function sectionAt(t:number) {
  const [a,b,c,d]=regions.map(r=>r.at);
  if(t<0.24)return a;
  if(t<0.4)return a+(b-a)*seg(t,0.24,0.291);
  if(t<0.58)return b+(c-b)*seg(t,0.4,0.457);
  if(t<0.637)return c+(a-c)*seg(t,0.58,0.637);
  if(t<0.75)return a+(0.438-a)*seg(t,0.637,0.75);
  return 0.438+(d-0.438)*seg(t,0.75,0.923);
}
export function brainCaliper(t:number,at:At3,p:VesiclePose){
  if(t<0.08)return null;
  const r=vesicleProfile(p,sectionAt(t));
  const [a,b]=[-1,1].map(s=>at(r.point(s*Math.PI/2,r.outer)));
  if(a.z<=0||b.z<=0||Math.hypot(a.x-b.x,a.y-b.y)<16)return null;
  return <g opacity={seg(t,.08,.105)} pointerEvents="none">
    <path d={`M${a.x} ${a.y}L${b.x} ${b.y}`} stroke="#180e28" strokeWidth="3.5" opacity=".58"/>
    <path d={`M${a.x} ${a.y}L${b.x} ${b.y}`} stroke="#ffe0a2" strokeWidth="2.1" strokeDasharray="5 3"/>
    {[a,b].map((q,i)=><circle key={i} cx={q.x} cy={q.y} r="4.7" fill="#ffda88" stroke="#311533" strokeWidth="1.7"/>)}
  </g>;
}
export function brainSection(t:number,p:VesiclePose) {
  if(t<0.08)return null;
  const u=sectionAt(t);
  const zone=regions.find(r=>u<=r.end)??regions[3];
  const r=vesicleProfile(p,u);
  const cord=vesicleProfile(p,regions[3].at);
  const show=seg(t,.08,.125);
  function slice(x:number,ring:typeof r,colour:string,title:string,guide:boolean){
    const R=ring.outer*228, I=ring.inner*228;
    return <g transform={`translate(${x} 94)`}>
      <circle r={R} fill={colour} stroke="#f7fcff" strokeOpacity=".67" strokeWidth="1.6"/>
      <circle r={I} fill="#171c34" stroke="#e0eaff" strokeWidth="1.6"/>
      <circle r={(R+I)/2} fill="none" stroke="#251e4e" opacity=".67" strokeWidth="4.1" strokeDasharray="2.8 3.5"/>
      {guide&&<>
        <path d={`M0 ${-R}V${R}`} stroke="#ffe0a2" strokeDasharray="4 3" strokeWidth="1.75"/>
        <circle cy={-R} r="3.9" fill="#ffda88" stroke="#311533" strokeWidth="1.4"/>
        <circle cy={R} r="3.9" fill="#ffda88" stroke="#311533" strokeWidth="1.4"/>
      </>}
      <text y="83" textAnchor="middle" fill="#ebe9f8" fontWeight={550} fontSize={14.5}>{title}</text>
    </g>;
  }
  // During the final comparison leave the last wide section in view.
  const final=u>regions[2].end;
  const other=final?regions[2]:zone;
  return {show,left:[132,339] as [number,number],node:(
    <g transform="translate(22 377)" opacity={show} pointerEvents="none">
      <rect width="266" height="196" rx="15" fill="#0f1221" fillOpacity=".93" stroke="#c7cfee" strokeOpacity=".34"/>
      <text x="133" y="24" fontSize="14.5" fontWeight="550" fill="#ffdfa3" textAnchor="middle">Zeharkako ebakiak</text>
      {slice(71,final?vesicleProfile(p,other.at):r,other.color,other.name,!final)}
      {slice(198,final?r:cord,regions[3].color,regions[3].name,final)}
    </g>
  )};
}
