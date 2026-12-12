import type { V3 } from '@/lib/three-d/math';
import type { Item3 } from '@/lib/three-d/scene';
import { grid, merge, tube, type Mesh } from '@/lib/three-d/mesh';
import { cachedMesh } from '@/lib/three-d/mesh-cache';
import { bitsMesh, type Bit } from '@/lib/three-d/cell-batch';
import { sectionRelief } from '@/lib/three-d/section-relief';
import { seg } from '@/lib/sim/anim';

// Section 2.2, and the course's sections 09.03 and 09.04. Each cell has
// one origin and one continuous itinerary. The border is the same surface
// for the two lateral journeys and for the projected tracking marks.
export interface WallPose9 {
  identify:number; axial:number; ribs:number; preview:number;
  derm:number; myo:number; side:number;
}
export interface WallOptions9 {dim?:{ids:readonly string[]; k:number}|null}
export const W0:WallPose9={identify:0,axial:0,ribs:0,preview:0,derm:0,myo:0,side:0};
const mix=(a:number,b:number,q:number)=>a+(b-a)*q;
const tau=Math.PI*2;
const scl='esklerotoma',neural='hodi-neurala',noto='notokorda',bound='somitaren-alboko-muga';
const dorsal='somitaren-atzeko-pareta',medial='somitaren-erdialdeko-pareta',anterior='somitaren-aurreko-pareta';
const outer='aurre-alboko-muskulu-zelulak',inner='muskulu-zelula-atze-erdialdekoak';
const derm='dermatoma',myo='miotoma',wall='paretako-orria';
const base='#ea887b',soma='somitak';
export const border9=(u:number,z=0):V3=>[.799+.048*u,.293-.327*u,z];
export const sheet9=(u:number,z=0):V3=>[.824+.348*Math.sin(u*1.72),.102-.638*u,z];
const high=(x:number)=>.785-.544*x*x;
const edge=(u:number,z=0):V3=>[.525+.218*u,.555-.112*u-.084*u*u,z];
const low=(a:number,z=0):V3=>[.525+.211*Math.cos(a),.292+.201*Math.sin(a)-.064*Math.cos(a),z];
const mirror=(p:V3):V3=>[-p[0],p[1],p[2]];
const mix3=(a:V3,b:V3,k:number):V3=>[mix(a[0],b[0],k),mix(a[1],b[1],k),mix(a[2],b[2],k)];
const steer=(a:V3,b:V3,c:V3,k:number)=>mix3(mix3(a,b,k),mix3(b,c,k),k);
export function wallPath9(kind:'rib'|'muscle'|'ventral'|'axial'|'medial',t:number,j=0):V3{
  const stagger=(j%3)*.035;
  if(kind==='ventral'||kind==='medial'){
    const sign=kind==='ventral'?1:-1;
    const a=edge(sign*(1-.067*j),.052);
    const c:V3=[.519+sign*(.019+.026*j),.406-sign*(.018+.012*j)-.035*(j%2),.063];
    return steer(a,[a[0]+sign*.023,.318-sign*.093,.09],c,t);
  }
  if(kind==='axial'){
    const a=low(3.018+.098*j);
    const u=j/21;
    const c:V3=[.185+.082*Math.cos(u*2.7),.67-.957*u,.03+.03*Math.sin(j)];
    return steer(a,[.304,.157,.068],c,t);
  }
  const muscle=kind==='muscle';
  const a=muscle?edge(.954-.066*j,.06):low(5.62+.094*j,.028);
  const gate=border9((muscle ? .34:.692)+stagger,.063);
  // One plane, two visibly separate crossing points.
  if(t<=.51)return steer(a,[.722,muscle ? .27:.025,.075],gate,t/.51);
  const g=(t-.51)/.49;
  const u=(muscle ? .535:.212)+.036*j;
  const q:[number,number,number]=[...sheet9(g*u,.061)];
  q[0]+=(muscle ? .012:-.031)*g;
  return mix3(gate,q,seg(g,0,.285));
}

const frame=(x:number,y:number,rx:number,ry:number,z:number,a:number):V3=>[x+rx*Math.cos(a),y+ry*Math.sin(a),z];
function tubeFace(id:string,x:number,y:number,rx:number,ry:number,hole:number){
  const spot=(u:number,v:number,z:number)=>frame(x,y,mix(rx*hole,rx,u),mix(ry*Math.sqrt(hole),ry,u),z,v*tau);
  const rim=cachedMesh('wall9-rim-'+id,[],()=>sectionRelief(grid(78,1,(u,v)=>spot(v,u,0),[0,0,3]),id===noto?18:48));
  const barrel=cachedMesh('wall9-tube-'+id,[],()=>merge([
    grid(6,70,(u,v)=>spot(1,v,-u*.72)),
    grid(5,70,(u,v)=>spot(0,1-v,-u*.72)),
    grid(2,70,(u,v)=>spot(u,v,-.72),[0,0,-3]),
  ]));
  return {rim,barrel};
}
function tissueSheet(name:string,curve:(u:number,z:number)=>V3,width:number){
  const at=(u:number,side:number,z:number):V3=>{
    const a=curve(Math.min(1,u+.01),0),b=curve(Math.max(0,u-.01),0);
    const dx=a[0]-b[0],dy=a[1]-b[1],m=Math.hypot(dx,dy);
    const p=curve(u,z);
    return [p[0]-dy*width*(side-.5)/m,p[1]+dx*width*(side-.5)/m,z];
  };
  const cell=cachedMesh('wall9-lamina-'+name,[],()=>sectionRelief(grid(85,1,(u,v)=>at(u,v,.002),[0,0,2]),name==='skin'?86:29));
  const volume=cachedMesh('wall9-lamina-back-'+name,[],()=>merge([
    grid(64,2,(u,v)=>at(u,0,-v*.72)),grid(64,2,(u,v)=>at(1-u,1,-v*.72)),
    grid(64,1,(u,v)=>at(u,v,-.72),[0,0,-3]),
    grid(2,1,(u,v)=>at(0,u,-v*.72)),grid(2,1,(u,v)=>at(1,1-u,-v*.72)),
  ]));
  return {cell,volume};
}
interface Group {id:string;color:string;dots:Bit[];nuclei:Bit[];groups:string[]}
export function somiteModel9(p:WallPose9){
  const items:Item3[]=[],pts:Record<string,V3>={};
  const add=(key:string,id:string|undefined,mesh:Mesh,color:string,tissue:Item3['tissue'],more:Partial<Item3>={})=>{
    items.push({key:'s9-'+key,id,mesh,color,tissue,outline:false,calm:true,...more});
  };
  // Context in the same cut plane as figure B. The shallow backdrop is
  // recessed, so the travelling cells remain visible from a tilted view.
  const bed=cachedMesh('wall9-bed',[],()=>{
    const field=grid(64,18,(u,v)=>{
      const x=(u*2-1)*.86;
      const base=-.368+.53*x*x+.038*Math.cos(8*x);
      return [x,mix(base,high(x),v),-.111-.064*Math.sin(Math.PI*v)];
    },[0,0,3]);
    const tint=new Float32Array(field.pos.length);
    for(let i=0;i<field.pos.length;i+=3){
      const x=field.pos[i],y=field.pos[i+1];
      const l=.84+.19*Math.sin(y*6)+.093*Math.cos(x*16+8*y)+.046*Math.sin(39*x+6*y);
      tint.set([l,l*.94,l*1.08],i);
    }
    return {...field,tint};
  });
  add('bed',undefined,bed,'#985160','mesenchyme',{quiet:true,ground:true});
  for(const side of [-1,1]){
    const {rim,barrel}=tubeFace('aorta-'+side,.53*side,-.151,.14,.136,.771);
    add('aorta'+side,undefined,rim,'#fa8791','vessel',{quiet:true});
    add('aorta-wall'+side,undefined,barrel,'#862a44','vessel',{quiet:true});
    add('aorta-floor'+side,undefined,cachedMesh('s9-blood',[side],()=>grid(3,36,(u,v)=>
      frame(.53*side,-.151,.113*u,.122*u,-.042,v*tau),[0,0,3])),'#681b35','vessel',{quiet:true});
  }
  for(const [id,y,rx,ry,hole,c] of [[neural,.312,.176,.346,.235,'#63b3ee'],[noto,-.141,.088,.065,.025,'#b27de1']] as const){
    const {rim,barrel}=tubeFace(id,0,y,rx,ry,hole);
    add(id+'-rim',id,rim,c,'neural',{ground:true});
    add(id+'-body',id,barrel,id===neural?'#3775bd':'#986abd','neural');
    pts[id]=[-rx*.655,y,.02];
  }
  const ecto=tissueSheet('skin',(u,z)=>[mix(-1.164,1.164,u),high(mix(-1.164,1.164,u)),z],.052);
  add('ecto',undefined,ecto.cell,'#92c4f6','epithelium',{quiet:true});
  add('ecto-b',undefined,ecto.volume,'#789bce','epithelium',{quiet:true});
  for(const side of [-1,1]){
    const pd=tissueSheet('wall'+side,(u,z)=>{
      const v=sheet9(u,z);
      return side<0?mirror(v):v;
    },.115);
    add('wall'+side,wall,pd.cell,'#e1a694','mesenchyme');
    add('wall-b'+side,wall,pd.volume,'#ba7975','mesenchyme');
    if(p.ribs>0){
      const curtain=cachedMesh('wall9-boundary',[side],()=>grid(4,3,(u,v)=>{
        const b=border9(u,-.72*v);
        return side<0?mirror(b):b;
      }));
      const lip=cachedMesh('wall9-frontier',[side],()=>tube([0,.5,1].map(u=>{
        const q=border9(u,.04);
        return side<0?mirror(q):q;
      }),{radius:()=>.0095,ref:[0,0,1],sides:10,capStart:true,capEnd:true}));
      add('border'+side,bound,curtain,'#57d995','membrane',{opacity:.34,show:seg(p.ribs,0,.13)});
      add('border-edge'+side,bound,lip,'#86ffc3','membrane',{show:seg(p.ribs,0,.13)});
    }
  }
  pts[bound]=mirror(border9(.46,.045));
  pts[wall]=mirror(sheet9(.405));
  const sets=new Map<string,Group>();
  function cell(id:string,color:string,c:V3,w:number,h:number,angle=0,groups:string[]=[],back=false){
    const key=(back?'depth-':'')+id;
    let group=sets.get(key);
    if(!group){
      group={id,color,dots:[],nuclei:[],groups:[soma,...groups]};
      sets.set(key,group);
    }
    const r=back ? .038:.026;
    for(const side of [-1,1]){
      const [x,y,z]=c;
      group.dots.push({a:side*angle,c:[x*side,y,z],r:[w,h,r]});
      if(!back)group.nuclei.push({a:side*angle,c:[x*side,y,z+.92*r],r:[w*.452,h*.441,.0087]});
    }
  }
  const migrating=p.axial>.05;
  for(let i=0;i<36;i++){
    const a=2.235+3.54*i/35;
    const initial:[number,number,number]=[...low(a)];
    if(i<6){
      const joint=mix3(edge(-1),low(2.84),i/6);
      initial[0]=joint[0]+.022*Math.sin(i/6*Math.PI);
      initial[1]=joint[1];
    }
    const theta=i*2.39996323;
    const level=.5+.5*Math.cos(theta);
    const upper=i<19;
    const dest:[number,number,number]=upper?
      [.221+.099*level,.669-.728*i/18,.014+.021*Math.sin(theta)]:
      [.039+.314*level,-.321+(i%4)*.078,.016+.017*Math.cos(theta)];
    if(!upper&&dest[0]<.142&&dest[1]>-.23)dest[1]=-.264;
    dest[0]+=.011*Math.sin(theta*3.1);
    dest[1]+=.018*Math.sin(theta*1.5);
    const k=seg(p.axial,.17*(i%4)/3,.881+.118*(i%5)/4);
    const c=steer(initial,[.383,.124-.148*Number(!upper),.079],dest,k);
    const id=migrating?scl:i<15?medial:anterior;
    cell(id,migrating?'#ffc180':p.identify>.25?i<15?'#e984ad':'#ee9470':base,c,.028-.006*k,.037-.021*k,a+theta*k,[medial,anterior]);
    for(let d=1;d<4;d++){
      if(i%2!==0)continue;
      cell(id,migrating?'#bc745b':'#c46462',[c[0],c[1],-.112*d-.028],.033,.042,a+theta*k,[medial,anterior],true);
    }
  }
  // The lateral cells initially close the somite. They unroll to reach
  // the edge of the parietal layer, instead of leaving a hole at rest.
  for(let j=0;j<7;j++){
    const t=j/6;
    const a=steer(low(5.89),[.778,.292,0],edge(1),t);
    const k=seg(p.axial,0,.955);
    const c=steer(a,[.63,.118,.053],[.407-.113*t,-.086-.03*t,.025],k);
    const id=migrating?scl:anterior;
    cell(id,migrating?'#ffc384':base,c,.024,.024,.43*j,[anterior]);
    for(let i=1;i<=3;i++)cell(id,'#b9685e',[c[0],c[1],-.113*i],.03,.026,.64,[anterior],true);
  }
  for(let i=0;i<12;i++){
    const u=(i-5.5)/9.1;
    const a=edge(u);
    const id=p.derm>.12?derm:dorsal;
    const color=p.derm>.12?'#ed878f':p.identify>.2?'#f89973':base;
    cell(id,color,a,.024,.048,-.325-.5*u,[dorsal,'dermatomiotoma']);
    for(let j=1;j<=4;j++)cell(id,'#b65f64',[a[0],a[1],-.096*j],.032,.048,-.325-.5*u,[dorsal,'dermatomiotoma'],true);
  }
  const lateral=p.ribs>.001;
  for(let i=0;i<8;i++){
    const k=i===0?p.ribs:seg(p.ribs,.187*(i%4)/3,.782+.21*(i%4)/3);
    const pt=wallPath9('rib',k,i);
    cell(migrating?scl:anterior,lateral?'#ffc484':base,pt,.025,.02,.57*i,[anterior]);
  }
  // Both lips contribute to the myotome. Only part of the anterolateral
  // lip follows the second route across the boundary (p9/s4 and s6).
  for(const innerSide of [true,false]){
    for(let j=0;j<7;j++){
      const k=j===0?p.myo:seg(p.myo,.15*(j%3),.764+.233*(j%3)/2);
      const c=wallPath9(innerSide?'medial':'ventral',k,j);
      const sideId=innerSide?inner:outer;
      const id=k>.93?myo:p.derm>.04||p.preview>.04?sideId:dorsal;
      cell(id,id===myo?'#ff9b43':p.preview>.04?'#ffd56d':base,c,.023+.009*k,.03-.014*k,-.47,[dorsal,sideId]);
      for(let d=1;d<4;d++)cell(id,p.preview>.04?'#ce762c':'#bc6456',[c[0],c[1],-.122*d],.039,.044,-.36,[dorsal,sideId],true);
    }
  }
  for(let j=0;j<7;j++){
    const k=j===0?p.side:seg(p.side,.18*(j%4)/3,.721+.271*j/6);
    const c:[number,number,number]=[...wallPath9('muscle',k,j)];
    if(j)c[2]+=.04*(1-k);
    cell(p.preview>.025?outer:dorsal,p.preview>.025?'#ffde6f':base,c,.025,.022+.011*(1-k),.51-j*.17,[dorsal]);
  }
  for(const [name,group] of sets){
    for(const nuclei of [false,true]){
      const cells=nuclei?group.nuclei:group.dots;
      if(!cells.length)continue;
      const mesh=cachedMesh('somite-cells-'+name+(nuclei?'-n':''),[p.axial,p.ribs,p.derm,p.myo,p.side],
        ()=>bitsMesh(cells,name.startsWith('depth')?4:6,name.startsWith('depth')?7:11,true,group.id===derm ? .65:.14)!);
      add(name+'-'+Number(nuclei),group.id,mesh,nuclei?group.id===scl?'#914c49':'#7b3441':group.color,
        group.id===myo?'muscle':'mesenchyme',{groups:group.groups});
    }
  }
  pts[soma]=pts[dorsal]=mirror(edge(0,.026));
  pts[medial]=mirror(low(Math.PI,.027));
  pts[anterior]=mirror(low(1.48*Math.PI,.037));
  pts[scl]=[-.281,.227,.03];
  pts[derm]=pts.dermatomiotoma=pts[dorsal];
  pts[inner]=mirror(wallPath9('medial',p.myo,2));
  pts[outer]=mirror(wallPath9('muscle',p.side,1));
  pts[myo]=mirror(wallPath9('ventral',p.myo,1));
  pts.ornoak=[-.202,-.24,.04];
  for(const [name,k] of [['rib',p.ribs],['muscle',p.side],['ventral',p.myo],['medial',p.myo]] as const){
    pts['trace-'+name]=mirror(wallPath9(name,k));
  }
  return {items,pts};
}
