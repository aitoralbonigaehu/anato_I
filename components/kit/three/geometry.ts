import { BufferAttribute, BufferGeometry, InstancedBufferAttribute, InstancedBufferGeometry } from 'three';
import type { Mesh } from '@/lib/three-d/mesh';
import type { Stream3 } from '@/lib/three-d/scene';

const vertexAttributes = [
  ['position', 'pos', 3], ['normal', 'nrm', 3], ['uv', 'uv', 2],
  ['aTint', 'tint', 3], ['aRest', 'rest', 3],
] as const;

export function geometryOf(m: Mesh, stream?: Stream3) {
  const g = stream ? new InstancedBufferGeometry() : new BufferGeometry();
  for (const [name, field, size] of vertexAttributes) {
    const data = m[field];
    if (data) g.setAttribute(name, new BufferAttribute(data, size));
  }
  g.setIndex(new BufferAttribute(m.idx, 1));
  if (stream && g instanceof InstancedBufferGeometry) {
    g.setAttribute('aCell', new InstancedBufferAttribute(stream.cells, 4));
    g.setAttribute('aGate', new InstancedBufferAttribute(stream.gates, 1));
    g.instanceCount = stream.gates.length;
  }
  return g;
}

/** Same layout and buffer sizes: point at the new immutable mesh, never copy INTO a cached older pose. */
export function updateGeometry(g: BufferGeometry, mesh: Mesh) {
  let changed = false;
  for (const [name, field] of vertexAttributes) {
    const data = mesh[field];
    if (!data) continue;
    const attr = g.getAttribute(name) as BufferAttribute;
    if (attr.array === data) continue;
    attr.array = data;
    attr.needsUpdate = true;
    changed = true;
  }
  if (g.index!.array !== mesh.idx) {
    g.index!.array = mesh.idx;
    g.index!.needsUpdate = true;
    changed = true;
  }
  return changed;
}
