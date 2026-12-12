import type { V3 } from '@/lib/three-d/math';
import type { Item3 } from '@/lib/three-d/scene';
import { grid, merge, tube, type Mesh } from '@/lib/three-d/mesh';
import { cachedMesh } from '@/lib/three-d/mesh-cache';
import { bitsMesh, type Bit } from '@/lib/three-d/cell-batch';
import { seg } from '@/lib/sim/anim';

// Longitudinal section, w8/4/p12–22, course sheet 08.15.
// The growing shaft, the two ends and their plates share section rings.
// Only the shaft length changes during growth. The ends move with the
// plate, with one stationary end in the phalanx comparison.
export interface BonePose8 { primary:number; secondary:number; grow:number; close:number; compare:number }
export interface BoneOptions8 {dim?:{ids:readonly string[]; k:number}|null}
export const BONE0:BonePose8={primary:0,secondary:0,grow:0,close:0,compare:0};
const cartilage='kartilago-eredua',primary='hezurtzapen-zentroak',secondary='hezurtzapen-zentro-sekundarioak';
const shaft='diafisia',ends='epifisiak',plate='hazkuntza-plaka';
const mix=(a:number,b:number,q:number)=>a+(b-a)*q;
const gauss=(x:number)=>Math.exp(-x*x);
const q=(v:number)=>Math.round(v*100)/100;
type Material='bone'|'cartilage'|'plate';
interface Band { lo:number;hi:number;material:Material;id:string;groups:string[] }
export function boneProfile(p:BonePose8,phalanx=false){
  const pair=p.compare>0;
  const x0=pair?(phalanx ? .71:-.64):0;
  const scale=phalanx ? .607:1;
  const g=pair?p.compare:p.grow;
  const advance=pair?1:p.primary;
  const tips=pair?1:p.secondary;
  const joined=pair?0:p.close;
  const seat=.622, top=.713;
  const gap=(top-seat)*(1-joined);
  function centre(u:number){
    const t=Math.abs(u);
    return x0+scale*((phalanx ? .02:.041)*Math.cos(3.1*u)-.015+(phalanx?0:.101)*seg(u,.7,.937)
      -.014*Math.sin(6*u)*Math.min(1,1.8*t));
  }
  function height(u:number){
    const reach=phalanx&&u<0?0:g*Math.min(Math.abs(u)/seat,1);
    return scale*(1.09*u+Math.sign(u)*.324*reach);
  }
  function width(u:number){
    const t=Math.abs(u), lower=u<0;
    const base=phalanx ? .172:.195;
    const flare=phalanx?lower ? .052:.129:lower ? .145:.139;
    const taper=lower ? .22:.193;
    const end=Math.min(1,Math.max(0,(t-.867)/.133));
    return scale*(base+.055*t*t+flare*gauss((t-.856)/taper))*Math.sqrt(1-end*end);
  }
  function front(u:number,x:number):[number,number,number] {
    const z=scale*Math.min(1,(1-Math.abs(u))*32)*(.006-.034*(1-x*x)+.0023*Math.cos(21*x+12*u));
    return [centre(u)+x*width(u),height(u),z];
  }
  const bands:Band[]=[];
  function band(side:number,lo:number,hi:number,material:Material,id:string,groups:string[]){
    if(hi-lo<.00001)return;
    const common=pair?[phalanx?'falangeak':'femurra']:[];
    bands.push({lo:side>0?lo:-hi,hi:side>0?hi:-lo,material,id,groups:[...common,...groups]});
  }
  for(const s of [-1,1]){
    const lowerClosed=phalanx&&s<0;
    const first=seat*advance;
    band(s,0,first,'bone',shaft,[primary]);
    band(s,first,seat,'cartilage',shaft,[cartilage]);
    const start=seat+(lowerClosed?0:gap);
    const from=mix(.858,start,tips);
    const to=mix(.858,1,tips);
    const a=lowerClosed?seat:top;
    if(!lowerClosed)band(s,seat,start,tips>.6?'plate':'cartilage',tips>.6?plate:shaft,[cartilage]);
    if(tips===0)band(s,a,1,'cartilage',ends,[cartilage]);
    else{
      band(s,start,from,'cartilage',ends,[cartilage]);
      band(s,from,to,'bone',ends,[secondary]);
      band(s,to,1,'cartilage',ends,[cartilage]);
    }
  }
  bands.sort((a,b)=>a.lo-b.lo);
  return {advance,tips,joined,gap,seat,top,scale,centre,height,width,front,bands};
}

export function boneModel8(input:BonePose8){
  const p={primary:q(input.primary),secondary:q(input.secondary),grow:q(input.grow),close:q(input.close),
    compare:input.compare>0?Math.max(.001,q(input.compare)):0};
  const items:Item3[]=[],pts:Record<string,V3>={};
  const paired=p.compare>0;
  for(const phalanx of paired?[false,true]:[false]){
    const prefix=phalanx?'ph':'long';
    const {advance,tips,seat,gap,scale,centre,height,width,front,bands}=boneProfile(p,phalanx);
    const key=[+phalanx,p.primary,p.secondary,p.grow,p.close,p.compare];
    // Merge like bands. In particular, both epiphyses remain selectable as
    // a pair even while their ossification centres are still tiny.
    const distinct=[...new Set(bands.map(b=>b.id+'-'+b.material))];
    for(const sig of distinct){
      const parts=bands.filter(b=>b.id+'-'+b.material===sig);
      const {id,groups,material}=parts[0];
      const oss=material==='bone',growth=material==='plate';
      const cached=(suffix:string,make:(b:Band)=>Mesh)=>cachedMesh('bone8-'+sig+'-'+suffix,key,()=>merge(parts.map(make)));
      const layers=(b:Band)=>Math.max(4,Math.ceil((Math.max(-b.lo,b.hi)>.9?97:52)*(b.hi-b.lo)));
      const push=(suffix:string,mesh:Mesh,color:string,deep:string)=>{
        items.push({key:prefix+'-'+sig+'-'+suffix,id,groups,mesh,color,deep,tissue:oss?'bone':'cartilage',outline:false,calm:true});
      };
      // Each piece has a real semicircular back. The two ivory lips meet
      // the back at exactly the same x,y,z as the recessed cut.
      const backing=cached('back',b=>grid(layers(b),28,(u,v)=>{
        const h=mix(b.lo,b.hi,u),a=Math.PI*v;
        const x=Math.cos(a);
        const [px,py,z]=front(h,x);
        return [px,py,z-width(h)*.89*Math.sin(a)];
      }));
      push('back',backing,oss?'#f9d59b':growth?'#c5a5ff':'#ac9ddd',oss?'#a46748':'#5f4b8e');
      const cut=cached('cut',b=>grid(layers(b),18,(u,v)=>front(mix(b.lo,b.hi,u),(v*2-1)*.86),[0,0,3]));
      push('cut',cut,oss?id===shaft?'#e0955b':'#d99b69':growth?'#935bb9':'#8c76bd',oss?'#913540':'#4a3276');
      const rim=cached('rim',b=>merge([-1,1].map(side=>grid(layers(b),5,(u,v)=>{
        const point=front(mix(b.lo,b.hi,u),side*mix(.86,1,v));
        point[2]+=scale*.013*Math.sin(v*Math.PI);
        return point;
      },[0,0,3]))));
      push('rim',rim,oss?'#ffe6b4':growth?'#ead9fa':'#d6c6ff',oss?'#b8784e':'#825baa');
      // Column-shaped cells span the unossified strip, whereas the two
      // chondral ends have round, irregularly staggered cell profiles.
      if(!oss){
        for(const nuclei of [false,true]){
          const mesh=cached('cells-'+Number(nuclei),b=>{
            const dots:Bit[]=[];
            const n=growth?4:Math.max(1,Math.ceil((b.hi-b.lo)*20));
            const ht=Math.abs(height(b.hi)-height(b.lo))/n;
            for(let i=0;i<n;i++){
              const u=mix(b.lo,b.hi,(i+.5)/n);
              const w=width(u)*.805;
              const cols=Math.max(2,Math.round(w/(scale*(growth ? .021:.033))));
              for(let j=0;j<cols;j++){
                const drift=growth ? .01:.185*(i%2?1:-1);
                const x=.805*((j+.5+drift)*2/cols-1);
                const c=front(u,x);
                const radius=Math.min(.019*scale,ht*.31);
                c[2]+=radius*(nuclei ? .97:.11);
                const k=nuclei ? .46:1;
                dots.push({c,a:growth?0:.51*Math.sin(j+37*i),r:[.89*w/cols*k,Math.min(.435*ht,scale*.026)*k,radius*k]});
              }
            }
            return bitsMesh(dots,4,8,true,growth ? .6:0)!;
          });
          push('cells-'+Number(nuclei),mesh,nuclei?'#52376a':growth?'#edceff':'#c6afe5',nuclei?'#241635':'#7b54a1');
        }
      }else{
        const network=cached('branches',b=>{
          const pieces:Mesh[]=[];
          // Curved branching profiles in the section, following figure D.
          // End points are defined in the current band, never on a plate.
          const span=b.hi-b.lo;
          const sign=b.lo>=0?1:-1;
          const h=(t:number)=>mix(sign>0?b.lo:b.hi,sign>0?b.hi:b.lo,t);
          const paths=id===shaft?8:4;
          for(let j=0;j<paths;j++){
            const start=j? .068+((j-1)/paths)*.766:0;
            const end=j?Math.min(.934,start+.202+.174*Math.sin(3*j)**2):.955;
            const side=j%2===0?-1:1;
            const path=Array.from({length:10},(_,i)=>{
              const k=i/9,t=mix(start,end,k);
              const x=.069*Math.sin(t*7.7)+(j?side*(.58+.062*Math.cos(37*j))*k**1.4:0);
              const a=front(h(t),x);
              a[2]+=.009*scale;
              return a;
            });
            const r=(j ? .008:.015)*scale*Math.min(1,span/.115);
            pieces.push(tube(path,{ref:[0,0,1],radius:x=>r*(1-.63*x),sides:7,capEnd:true}));
          }
          return merge(pieces);
        });
        push('branches',network,'#aa4a32','#6c2131');
        const islands=cached('mineral',b=>{
          const bits:Bit[]=[];
          for(let j=0;j<42;j++){
            const t=.07+.85*(j+.5)/42;
            const x=(j%2?1:-1)*(.27+.483*Math.abs(Math.sin(j*13.9)));
            const u=mix(b.lo,b.hi,t);
            const c=front(u,x);
            c[2]+=.005*scale;
            const r=Math.min(scale*.012,.086*(b.hi-b.lo),width(u)*.08);
            bits.push({c,r:[r*.69,r*1.72,r*.718],a:.656*Math.sin(j*2.7)});
          }
          return bitsMesh(bits,4,8,true)!;
        });
        push('mineral',islands,'#ffdb98','#a05448');
      }
    }
    const mid=seat+gap*.5;
    pts[prefix+'-low']=front(-1,0);
    pts[prefix+'-high']=front(1,0);
    pts[prefix+'-anchor']=front(0,0);
    for(const s of [-1,1]){
      pts[prefix+'-plate-'+s]=front(s*mid,.89);
      pts[prefix+'-tip-'+s]=front(s*.994,.15);
      pts[prefix+'-wave-'+s]=front(s*seat*advance,.04);
    }
    if(phalanx)pts.falangeak=front(-.23,.46);
    else{
      pts.femurra=front(.18,-.53);
      pts[shaft]=front(-.23,-.52);
      pts[ends]=front(.888,.19);
      pts['lower-end']=front(-.84,.211);
      pts[plate]=front(mid,-.375);
      pts['plate-edge']=front(mid,.865);
      pts['plate-a']=front(seat,.83);
      pts['plate-b']=front(seat+gap,.83);
      pts['shaft-top']=front(.477,-.244);
      pts[cartilage]=front(tips>.25?mid:-.887,-.5);
      pts[primary]=front(.02,.07);
      pts[secondary]=front(.854,-.335);
      pts['lower-centre']=front(-.854,.316);
      pts['young-tip']=[centre(1),1.09,.025];
    }
  }
  return {items,pts};
}
