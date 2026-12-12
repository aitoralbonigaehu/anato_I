import type { V3 } from '@/lib/three-d/math';
import { curve3, grid, type Mesh } from '@/lib/three-d/mesh';
import { cachedMesh } from '@/lib/three-d/mesh-cache';
import { sectionRelief } from '@/lib/three-d/section-relief';
import type { Item3 } from '@/lib/three-d/scene';
import { mixHex } from '@/components/scenes/week10/model3d';
import { FP0, foldModel } from './fold-model';

// W4/2/p4 s1–2. One folded axis, three expansions in its cranial part
// and a narrower continuation. The parameters control the teaching
// sequence in the two existing sections. They do not assign separate dates.
export type VesiclePose = { pro: number; mes: number; rhomb: number; open: number; clear: number };
export const V0: VesiclePose = { pro: 0, mes: 0, rhomb: 0, open: 0, clear: 0 };
export const regions = [
  { id: 'prosentzefaloa', color: '#678af3', name: 'Aurrekoa', at: 0.075, end: 0.155, rows: 44, cells: 21 },
  { id: 'mesentzefaloa', color: '#4bc7d7', name: 'Erdikoa', at: 0.218, end: 0.28, rows: 36, cells: 16 },
  { id: 'erronbentzefaloa', color: '#b193fa', name: 'Atzekoa', at: 0.363, end: 0.468, rows: 51, cells: 26 },
  { id: 'ornomuina', color: '#548dc5', name: 'Ornomuina', at: 0.672, end: 1, rows: 106, cells: 61 },
] as const;

const N = 800;
// Smoothed midline of the closed fold4 tube. Keeping the positions of
// the earlier cut lets the learner switch from the full embryo to its lumen.
const axis = curve3([
  [0,-1.109,-0.796], [0,-1.041,-0.978], [0,-0.9,-1.123],
  [0,-0.708,-1.188], [0,-0.514,-1.157], [0,-0.346,-1.029],
  [0,-0.217,-0.837], [0,-0.092,-0.599], [0,0.004,-0.322],
  [0,0.044,-0.02], [0,0.021,0.284], [0,-0.062,0.565],
  [0,-0.215,0.793], [0,-0.436,0.965], [0,-0.683,1.067],
  [0,-0.924,1.072], [0,-1.078,0.913],
],N+1);

const clamp = (x:number)=>Math.max(0,Math.min(1,x));
const lerp = (a:number,b:number,u:number)=>a+(b-a)*u;
const dome = (a:number)=>Math.sqrt(Math.max(0,1-(1-clamp(a))**2));
const hill = (u:number,centre:number,w:number)=>Math.exp(-(((u-centre)/w)**2));
export function vesicleProfile(p:VesiclePose, u:number) {
  const x = clamp(u)*N;
  const j = Math.min(N-1,Math.floor(x));
  const A=axis[Math.max(0,j-2)], B=axis[Math.min(N,j+3)];
  const len=Math.hypot(B[1]-A[1],B[2]-A[2]);
  const y=lerp(axis[j][1],axis[j+1][1],x-j), z=lerp(axis[j][2],axis[j+1][2],x-j);
  const ny=(B[2]-A[2])/len, nz=-(B[1]-A[1])/len;
  const size=0.081 + 0.023*(1-clamp((u-0.31)/0.17))
    + 0.125*p.pro*hill(u,regions[0].at,0.058)
    + 0.084*p.mes*hill(u,regions[1].at,0.048)
    + 0.116*p.rhomb*hill(u,regions[2].at,0.066);
  const outer = size*dome(u/0.059)*dome((1-u)/0.025);
  const inner = (size-0.052)*dome((u-0.012)/0.054)*dome((0.993-u)/0.021);
  const point=(angle:number,r:number):V3=>{
    const radial=Math.sin(angle)*r;
    return [Math.cos(angle)*r,y+ny*radial,z+nz*radial];
  };
  return {outer, inner, point, center:[0,y,z] as V3};
}

let shell: Mesh | undefined;
function foldedShell(){
  if(!shell){
    const fixed = foldModel({...FP0,head:1,tail:1,lat:1,neu:1,som:1,amn:0,ves:0,glass:1});
    shell=fixed.items.find(i=>i.key==='wall')!.mesh;
  }
  return shell;
}

const snap=(x:number)=>Math.round(clamp(x)*256)/256;
export function vesicleModel(pose:VesiclePose) {
  const items:Item3[]=[];
  const pts: Record<string,V3> = {};
  const p={pro:snap(pose.pro),mes:snap(pose.mes),rhomb:snap(pose.rhomb),open:snap(pose.open),clear:pose.clear};
  const angle=Math.PI*(1-0.5*p.open);
  if(p.clear<0.98) items.push({key:'wall',quiet:true,mesh:foldedShell(),color:'#f9c9b8',tissue:'epithelium',opacity:0.31*(1-p.clear),outline:false});

  for (let i=0;i<regions.length;i++){
    const {id,color,at,end,rows,cells}=regions[i];
    const start=i ? regions[i-1].end : 0;
    const deps=[i,p.pro,p.mes,p.rhomb,p.open];
    // Lazy table: the outer, deep and two cut surfaces share every sampled
    // profile, including at the four joins. No sampling on a cache hit.
    const rings: ReturnType<typeof vesicleProfile>[] = [];
    const row=(t:number)=>{
      const j=Math.round(rows*t);
      return rings[j]??=vesicleProfile(p,j===rows?end:lerp(start,end,j/rows));
    };
    const tissue = { id, groups: ['hodi-neurala'], calm: true, tissue: 'neural' as const, outline: false };
    const outer = cachedMesh('w4-vesicle-surface',deps,()=>grid(rows,40,(t,f)=>{
      const r=row(t);
      return r.point((2*f-1)*angle,r.outer);
    },[1,0,0]));
    items.push({key:'ves-'+i,mesh:outer,...tissue,color,deep:mixHex(color,'#18103f',0.61)});
    if(p.open>0){
      const lining=cachedMesh('w4-vesicle-inside',deps,()=>grid(rows,26,(t,f)=>{
        const r=row(t);
        return r.point((2*f-1)*angle,r.inner);
      },[-1,0,0]));
      items.push({key:'ves-in-'+i,mesh:lining,...tissue,color:mixHex(color,'#0e2246',0.56),deep:'#0e132b'});
      for (const sd of [-1,1]){
        const face=cachedMesh('w4-vesicle-section',[...deps,sd],()=>grid(rows,1,(t,f)=>{
          const r=row(t);
          return r.point(sd*angle,lerp(r.inner,r.outer,f));
        },[-1,0,0]));
        const mesh=p.open>=0.996?sectionRelief(face,cells,true):face;
        items.push({key:'ves-lip-'+i+'-'+sd,mesh,hit:face,...tissue,color:mixHex(color,'#f8f6ff',0.21),deep:mixHex(color,'#1b1844',0.41)});
      }
    }
    const a=vesicleProfile(p,at);
    pts[id]=a.point(-angle,p.open>0.95?a.outer-0.024:a.outer);
  }
  pts['hodi-neurala']=pts.ornomuina;
  return { items, pts };
}
