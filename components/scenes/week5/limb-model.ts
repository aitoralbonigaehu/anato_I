import type { V3 } from '@/lib/three-d/math';
import type { Item3 } from '@/lib/three-d/scene';
import { grid } from '@/lib/three-d/mesh';
import { cachedMesh } from '@/lib/three-d/mesh-cache';
import { seg } from '@/lib/sim/anim';

// W5/1/p15–18. A single volume per side. Every section along the shaft
// continues into the plate, including the four troughs between its five
// rays. A digit lengthens out of its ray, never appears as a separate ball.
export interface LimbPose5 { day:number }
export interface LimbOptions5 { dim?: {ids:readonly string[]; k:number} | null }
const mix=(a:number,b:number,k:number)=>a+(b-a)*k;
const clamp=(v:number)=>Math.max(0,Math.min(1,v));
const bell=(v:number,w:number)=>Math.exp(-((v/w)**2));
export const RAYS=[-.8,-.4,0,.4,.8];
export const FURROWS=[-.6,-.2,.2,.6];
const lengths=[[.73,1,1.08,.97,.78],[1,.97,.84,.73,.6]];
const names = [
  ['goiko-gorputz-adarraren-hasikina','besoa','ukondoa','besaurrea','eskumuturra','eskua','esku-plaka','atzamarrak'],
  ['beheko-gorputz-adarraren-hasikina','izterra','belauna','berna','orkatila','oina','oin-plaka','behatzak'],
] as const;
const BOUNDS=[0,.294,.344,.586,.64,1];
const ROWS=[15,7,17,7,37];

// The delay here describes expansion (p18/s6). Appearance of the buds
// in the earlier whole-embryo scene has its own timing (p12/s3).
export function limbSection(day:number,foot:boolean) {
  const local=day-(foot?1.55:0);
  const reach=seg(local,28,44), growth=seg(local,30,54);
  const first=seg(day,39,42), plate=seg(local,41,43);
  const grooves=seg(local,42,44.3), rays=seg(local,41,45.4);
  const second=seg(day,46,48), digits=seg(local,46.6,55.8);
  const side=foot?1:-1;
  const girth=.132+.032*reach+(foot?.016:0);
  const length=.248+.574*reach+.428*growth;
  const base=0.875;
  const root=side*.51;
  const radius=(u:number)=>{
    const wr=bell(u-.615,.052);
    const el=bell(u-.319,.045);
    const body=girth*(1.07+.2*bell(u,.092)-.26*u-.33*wr*first-.215*el*second+.095*bell(u-.42,.066));
    return body*Math.sqrt(1-(1-clamp(u/.073))**2);
  };
  const palmW=mix(girth*.81,foot?.278:.306,first);
  const palmH=.177+.076*reach+.1*growth;
  const end=(foot?.182:.336)*digits;
  const wrist=radius(.64);
  function net(u:number,x:number,front=1):V3 {
    const d=clamp((u-.64)/.36), flat=seg(d,0,.66);
    const spread=seg(d,0,.72);
    const key=Math.min(4,Math.floor((1+x)*2.5));
    const f=(1+x)*5-2*key-1;
    const finger=Math.max(0,1-f*f)**.22;
    const arc=Math.sqrt(Math.max(0,1-x*x));
    const web=1-finger;
    const weight=lengths[foot?1:0][Math.max(0,key)];
    // The full circumference becomes flatter in depth while widening
    // across the plate. The same skin follows the spaces between digits.
    const S=radius(Math.min(.64,u));
    const w=mix(S,palmW,spread)*(1-.09*d*d*(1-first));
    const ridge=Math.cos(5*Math.PI*x);
    const cap=Math.sqrt(Math.max(0,1-f*f));
    const fan=mix(x,RAYS[key],seg(d,.36,.91)*digits);
    const distal=palmH*d*(1-(.34-.18*plate)*fan*fan*flat)
      + seg(d,.53,1)*(.021*grooves*(1-digits)*ridge-.019*grooves*(1-finger)+end*weight*(.843*finger+.157*cap));
    const across=w*x+digits*(foot?.048:.094)*x*d*d*weight*finger;
    const z0=mix(wrist,palmW*mix(.79,.34,plate),spread);
    const keel= .009*rays*ridge*seg(d,.31,.71);
    const tipDepth=(z0+keel)*(1-.65*web*digits*flat)*Math.sqrt(Math.max(0,1-clamp((d-.795)/.205)**2));
    const depth=front*arc*mix(S,tipDepth,seg(d,0,.19));
    const bend=second*seg(u,.27,.68);
    const y=base-length*Math.min(1,u/.64)-distal;
    const dx=side*(.04*growth*bell(u-.32,.205) - .108*bend - .045*digits*d);
    const z=.046*growth*Math.sin(u*Math.PI)-.048*bend+.03*plate*flat*x*x;
    return [root+dx+across,y,z+depth];
  }
  return {local,first,plate,grooves,rays,second,digits,net};
}

export function pairedLimbModel(p:LimbPose5){
  const day=Math.round(p.day*64)/64;
  const items:Item3[]=[];
  const pts:Record<string,V3>={};
  for(const foot of [false,true]){
    const index=Number(foot),side=foot?'foot':'hand';
    const [bud,prox,elbow,mid,wrist,dist,plate,digits]=names[index];
    const g=limbSection(day,foot);
    const net=g.net;
    const ids=[prox,elbow,mid,wrist,dist];
    for(let i=0;i<5;i++){
      const lo=BOUNDS[i],hi=BOUNDS[i+1];
      const id=g.first<.05?bud:i<3 && g.second<.05?'segmentu-proximala':i===3 && g.second<.05?'ertzadura':i===4 && g.second<.05?g.plate>.35?plate:'segmentu-distala':ids[i];
      const groups=i<3?[bud,'segmentu-proximala',ids[i]]:i===3?[bud,'ertzadura',wrist]:[bud,'segmentu-distala',plate,dist,'hatzetako-izpiak','izpiarteko-ildoak',digits];
      const mesh=cachedMesh('week5-paired-limb',[day,index,i],()=>{
        const steps=i===4?160:40;
        const rows=ROWS[i],colours=new Float32Array((rows+1)*(steps+1)*3);
        // Match every node on shared rings. The denser distal strip spends
        // samples around the four notches rather than on the shaft.
        const patch=grid(rows,steps,(r,v)=>{
          const u=r===1?hi:mix(lo,hi,r);
          const a=(v-.5)*Math.PI*2;
          const sign=v<.25||v>.75?-1:1;
          const along=v<.25?-4*v:v>.75?4-4*v:4*v-2;
          const x=mix(Math.sin(a),along,seg(u,.64,.78));
          const ray=Math.cos(Math.PI*5*x);
          const on=g.rays*seg(u,.69,.88)*(1-.67*g.digits);
          const shine=on*Math.max(0,ray)**2;
          const groove=on*Math.max(0,-ray)**3;
          const band=g.first*bell(u-.615,.015)+g.second*bell(u-.32,.013);
          const k=3*(Math.round(rows*r)*(steps+1)+Math.round(steps*v));
          colours[k]=1+.16*shine-.24*groove-.13*band;
          colours[k+1]=1+.38*shine-.47*groove-.36*band;
          colours[k+2]=1+.24*shine-.33*groove-.24*band;
          return net(u,x,sign);
        },[0,0,4]);
        return {...patch,tint:colours};
      });
      items.push({key:side+'-'+i,id,groups,mesh,color:foot?'#eda88d':'#f2b597',deep:'#99415a',tissue:'skin',calm:true,outline:false});
    }
    pts[bud]=net(.36,0);
    pts[prox]=net(.185,0);
    pts[elbow]=net(.319,0);
    pts[mid]=net(.46,0);
    pts[wrist]=net(.615,0);
    pts[dist]=net(.78,0);
    pts[plate]=net(.81,foot?.36:-.36);
    pts[digits]=net(.955,0);
    if(!foot){
      pts['segmentu-proximala']=net(.317,-.1);
      pts['segmentu-distala']=net(.81,-.32);
      pts['ertzadura']=net(.615,0);
      pts['hatzetako-izpiak']=net(.91,-.4);
    }else pts['izpiarteko-ildoak']=net(.954,.6);
    for(const [j,x] of RAYS.entries()) pts[side+'-ray-'+j]=net(.986,x);
    for(const [j,x] of FURROWS.entries()) pts[side+'-groove-'+j]=net(.996,x);
    pts[side+'-top']=net(.068,0);
    for(const [j,u] of [.615,.319].entries()) for(const m of [-1,1]) pts[side+'-joint-'+j+'-'+m]=net(u,.99*m);
  }
  return {items,pts};
}
