import { mix3, type V3 } from '@/lib/three-d/math';
import { grid, merge, type Mesh } from '@/lib/three-d/mesh';
import { cachedBlob, cachedMesh, cachedTube } from '@/lib/three-d/mesh-cache';
import { LOOK_V2, type Item3 } from '@/lib/three-d/scene';

export const section = {
  opts: {} as { dim?: { ids: readonly string[]; k: number } | null },
  fit: false as const, near: 1, axes: null, look: { ...LOOK_V2, refineStill: true },
};

export function drawing() {
  const items: Item3[] = [];
  const pts: Record<string,V3> = {};
  const part = (id: string, mesh: Mesh, point: V3, color: string, extra: Partial<Item3> = {}) => {
    items.push({key:id, id, mesh, color, outline:false, ...extra});
    pts[id] = point;
  };
  return { items, pts, part };
}

export const oval = (center: V3, radii: V3) => cachedBlob({center,radii,rings:16,sides:24});
export const thread = (path: V3[], width: number, ref: V3 = [0,0,1]) =>
  cachedTube(path,{radius:()=>width,ref,sides:width>0.065?32:12,capStart:true,capEnd:true});

// Closed patch with two independent dimensions and a visible cut face.
// Parametric edges share all samples with the adjoining faces.
export function patch(n: number,m: number,point:(u:number,v:number,t:number)=>V3) {
  const face = (a: number,b: number,k: number,fn: typeof point) => {
    const u = Math.floor(a/2)/a, v = Math.floor(b/2)/b;
    return grid(a,b,(i,j)=>fn(i,j,k),mix3(fn(u,v,k),fn(u,v,k?0.98:0.02),-1));
  };
  return merge([0,1].flatMap(k=>[
    face(n,m,k,point),
    face(n,2,k,(u,t,v)=>point(u,v,t)),
    face(m,2,k,(v,t,u)=>point(u,v,t)),
  ]));
}

// Optical axis goes from the posterior pole to the lens along +z.
// Open the inferior sector around pi, independently of the observer's cut.
export function sector(r0:number,r1:number,z0:number,z1:number,gap:number) {
  return cachedMesh('begia-sector',[r0,r1,z0,z1,gap],()=>patch(72,2,(u,v,t)=>{
    const a=(u-0.5)*(2*Math.PI-gap), r=r0+t*(r1-r0);
    return [r*Math.sin(a),r*Math.cos(a),z0+(z1-z0)*v];
  }));
}
