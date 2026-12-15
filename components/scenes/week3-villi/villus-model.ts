import type { V3 } from '@/lib/three-d/math';
import type { Item3 } from '@/lib/three-d/scene';
import { grid, merge, type Mesh } from '@/lib/three-d/mesh';
import { bitsMesh, type Bit } from '@/lib/three-d/cell-batch';
import { cachedMesh } from '@/lib/three-d/mesh-cache';
import { seg } from '@/lib/sim/anim';

// Section shown on the course sheets astea-3-3 and karena-1 (C, D).
// Lengths are diagrammatic. All labels, traced boundaries, layers and the
// moving capillary on the positive x radius use the same section geometry.
export interface VillusPose {
  growth:number;
  meso:number;
  vessels:number;
  cells:number;
  thin:number;
}
export interface VillusOptions { dim?:{ids:readonly string[]; k:number}|null }
export const primary:VillusPose={growth:0,meso:0,vessels:0,cells:0,thin:0};
export const mature:VillusPose={growth:1,meso:1,vessels:1,cells:1,thin:0};
const tau=2*Math.PI;
const mix=(a:number,b:number,q:number)=>a+(b-a)*q;
const q=(x:number)=>Math.round(x*100)/100;
const edge=(a:number)=>1+.046*Math.sin(3*a)+.019*Math.sin(7*a)-.014*Math.sin(5*a)-.201*Math.sin(a)*Math.cos(a/2)**24;
const point=(a:number,r:number,z:number):V3=>[r*Math.cos(a),r*Math.sin(a),z];
const barrel=(a:number,r:number,z:number)=>point(a,edge(a)*r,z);
const at=(c:V3,a:number,r:number,z:number):V3=>[c[0]+Math.cos(a)*r,c[1]+Math.sin(a)*r,z];
const sync='sinzitiotrofoblastoa', cyto='zitotrofoblastoa', endo='endotelioa';
const cap='biloxka-kapilarrak', wall='karena-muga', space='biloxka-arteko-espazioa';
const types=['biloxka-primarioa','biloxka-sekundarioa','biloxka-tertziarioa'];

export function villusProfile(p:VillusPose){
  const outer=.69+.13*p.growth;
  const inner=outer-.11;
  const core=(inner-.138*(1-p.thin))*p.meso;
  const radius=(.178+.05*p.thin)*p.vessels;
  const width=.04*p.vessels;
  const x=mix(.205,inner-radius,p.thin);
  const gates=[x+radius-width,x+radius,core,inner,outer];
  const vessels=[
    {c:[x,0,0] as V3,r:radius,wall:width},
    {c:[-.186-.09*p.thin,.224+.072*p.thin,0] as V3,r:(.136+.034*p.thin)*p.vessels,wall:.034*p.vessels},
    {c:[-.198-.055*p.thin,-.21-.13*p.thin,0] as V3,r:(.169+.043*p.thin)*p.vessels,wall:.041*p.vessels},
  ];
  return {outer,inner,core,gates,vessels};
}
export function villusModel(pose:VillusPose,study:'evolution'|'barrier'|'thinning'){
  const p={growth:q(pose.growth),meso:q(pose.meso),vessels:q(pose.vessels),cells:q(pose.cells),thin:q(pose.thin)};
  const {outer,inner,core,gates,vessels}=villusProfile(p);
  const items:Item3[]=[],pts:Record<string,V3>={};
  const evolving=study==='evolution';
  const mes=evolving?'enbrioi-kanpoko-mesodermoa':'ehun-konektiboa';
  const kind=types[p.cells>0?2:p.meso>.06?1:0];
  const groups=evolving?[kind]:[kind,wall,'biloxka-askea','karena-mugaren-meheketa'];
  const layer=(key:string,id:string,color:string,mesh:Mesh,extra:Partial<Item3>={})=>{
    items.push({key:'villus-'+key,id,groups,mesh,color,outline:false,calm:true,tissue:'epithelium',...extra});
  };
  const batch=(key:string,id:string,color:string,arr:Bit[],col=0,extra?:Partial<Item3>)=>{
    if(!arr.length)return;
    const mesh=cachedMesh('biloxka-'+key,[p.growth,p.meso,p.vessels,p.cells,p.thin],()=>bitsMesh(arr,key==='blood'||key==='maternal'?8:5,key==='blood'||key==='maternal'?18:10,true,col)!);
    layer(key,id,color,mesh,extra);
  };
  function disc(key:string,id:string,r0:number,r1:number,z:number,color:string){
    if(r1-r0<.0005)return;
    layer(key,id,color,cachedMesh('biloxka-disc',[r0,r1,z],()=>grid(5,88,(u,v)=>barrel(v*tau,mix(r0,r1,u),z),[0,0,2])));
  }
  // Seamless multinucleated outside. It is continuous, unlike the cells
  // on the next ring. Gentle relief on the shaft keeps its contour legible.
  const length=.41+1.01*p.growth;
  const shaft=cachedMesh('biloxka-surface',[outer,length],()=>merge([
    grid(31,88,(u,v)=>{
      const a=v*tau;
      const r=outer*(1+u*(.125*u-.032+.044*Math.sin(a*4+u*5))+.014*Math.sin(a*17+u*3)*Math.sin(u*29));
      const [x,y,z]=barrel(a,r,-length*u);
      return [x-.063*u*u,y+.036*u,z];
    }),
    grid(4,88,(u,v)=>{
      const a=tau*v;
      const [x,y]=barrel(a,outer*u*(1.093+.044*Math.sin(a*4+5)+.014*Math.sin(a*17+3)*Math.sin(29)),0);
      return [x-.063,y+.036,-length];
    },[0,0,-3]),
  ]));
  layer('shaft',sync,'#398d84',shaft,{deep:'#183345'});
  disc('sync',sync,inner,outer,0,'#5ac5ab');
  const sn:Bit[]=[];
  for(let i=0;i<42;i++){
    const a=tau*(i+.22*Math.sin(37*i))/42;
    sn.push({c:barrel(a,outer-.055+.022*Math.sin(1.37*i),.007),r:[.015+.003*Math.sin(i),.03,.01],a:a+.33*Math.sin(i*1.6)});
  }
  batch('sync-nuclei',sync,'#214752',sn);
  const ct:Bit[]=[],cn:Bit[]=[];
  if(inner-core>.001){
    disc('cytobase',cyto,core,inner,.001,'#397e77');
    // Keep peripheral cells in place while the central mass yields to
    // extra-embryonic mesoderm. A ring narrows only as the front reaches it.
    const counts=[32,25,18,11,4,1];
    for(let i=0;i<counts.length;i++){
      const n=counts[i];
      const high=inner*(1-i*.1944);
      const low=Math.max(core,i===counts.length-1?0:inner*(1-(i+1)*.1944));
      if(high-low<.002)break;
      for(let j=0;j<n;j++){
        const a=tau*(j+.41*i+.026*Math.sin(11*j))/n;
        const w=(high-low)*edge(a);
        const mid=(high+low)*.5;
        const len=i===counts.length-1?w:edge(a)*Math.PI*mid/n;
        const h=Math.min(1,w/.08);
        ct.push({c:barrel(a,mid,.009),r:[w*.49,len*.976,.031*h],a});
        cn.push({c:barrel(a,mid+w*.095*Math.sin(j),.009+.03*h),r:[Math.min(.021,w*.21),Math.min(.029,len*.46),.012*h],a:a+.53*Math.cos(i+j*170)});
      }
    }
    batch('cyto',cyto,'#abdfbd',ct,.78);
    batch('cyto-nuclei',cyto,'#336c78',cn);
  }
  if(core>.0001){
    disc('core',p.thin>.97?'biloxka-askea':mes,0,core,.004,evolving?'#f7c596':'#f3a277');
    const cc:Bit[]=[],nc:Bit[]=[];
    const conn=1-p.thin;
    const near=(o:V3)=>vessels.some(v=>v.r>.004 && Math.hypot(o[0]-v.c[0],o[1]-v.c[1])<v.r+.041);
    for(let j=0;j<68&&conn>.015;j++){
      const a=2.399963*j;
      const r=Math.sqrt((j+.4)/68)*.534;
      const o=barrel(a,r,.013);
      const size=seg(core,r,r+.046)*conn;
      if(near(o)||size<.02)continue;
      cc.push({c:o,r:[.019*size,.042*size,.009*size],a:a+.98*Math.cos(j)});
      nc.push({c:[o[0],o[1],.013+.009*size],r:[.009*size,.019*size,.006*size],a:a+.98*Math.cos(j)});
    }
    batch('meso',mes,'#fbdaba',cc);
    batch('meso-nuclei',mes,'#a45762',nc);
  }

  if(p.vessels>.01){
    const border:Bit[]=[],bn:Bit[]=[],red:Bit[]=[];
    const vid=evolving?cap:endo;
    const blood= vessels.map(({c,r,wall:w},i)=>{
      const m=cachedMesh('biloxka-lumen',[c[0],c[1],r,w],()=>grid(3,36,(u,v)=>at(c,tau*v,u*(r-w*.6),.022-.016*(1-u*u)),[0,0,3]));
      for(let j=0;j<10;j++){
        const a=tau*(j+.45)/10;
        const o=at(c,a,r-w/2,.031);
        border.push({c:o,r:[w*.58,(r-w*.49)*.324,w*.45],a});
        bn.push({c:[o[0],o[1],.031+w*.41],r:[w*.243,r*.13,w*.16],a});
      }
      for(let j=0;j<4;j++){
        const h=(r-w)*p.cells;
        const a=j*tau/4+.37*(i+1);
        if(h>.001)red.push({c:at(c,a,h*.533,.017),r:[h*.255,h*.35,h*.124],a:a-.6});
      }
      return m;
    });
    layer('capillary',cap,'#842641',merge([blood[0],blood[1]]),{deep:'#481b38',tissue:'vessel'});
    layer('capillary-blue',cap,'#505897',blood[2],{deep:'#30245b',tissue:'vessel'});
    batch('endo',vid,'#ffde97',border,.4);
    batch('endo-nuclei',vid,'#995657',bn);
    batch('blood',cap,'#ef4e50',red,0,{tissue:'vessel'});
  }
  if(!evolving){
    const out:Bit[]=[];
    for(let i=0;i<29;i++){
      const a=(i+.44)*tau/29;
      // Leave the measuring radius clear, even with a small camera tilt.
      if(Math.cos(a)>.971)continue;
      const r=1.04+.14*Math.sin(i*37)+.33*(i%2);
      out.push({c:barrel(a,r,-.12-.13*(1+Math.sin(39*i))),a:a+.58*i,r:[.048,.079,.03]});
    }
    batch('maternal',space,'#d74856',out,0,{tissue:'vessel',groups:['amaren-odol-hodiak']});
    pts[space]=out[0].c;
    pts['amaren-odol-hodiak']=out[1].c;
  }
  pts[sync]=barrel(evolving?-.48:-.227,outer-.055,.02);
  if(p.thin<=.97)pts[cyto]=barrel(-2.66,(inner+Math.max(core,inner-.138))*.5,.04);
  if(p.thin<=.97)pts[mes]=barrel(2.94,core*.688,.018);
  pts[cap]=[vessels[0].c[0],0,.022];
  pts[endo]=[gates[0]+(gates[1]-gates[0])*.5,0,.048];
  pts[wall]=[gates[0],0,.042];
  pts['biloxka-askea']=pts['karena-mugaren-meheketa']=pts[wall];
  pts[types[0]]=[-.038,.02,.025];
  pts[types[1]]=[-.23,.074,.024];
  pts[types[2]]=[-.184,.234,.036];
  for(let i=0;i<gates.length;i++)pts['gate-'+i]=[gates[i],0,.056];
  return {items,pts};
}
