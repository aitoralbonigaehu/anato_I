import type { LiveSchemeDef, SchemeAssembly, SchemeNode, SchemePoint } from './types';

/** A point on the topic's timeline as one sortable number (stage × 1000 + beat). */
export const orderOf = (stageIndex: ReadonlyMap<string, number>, p: SchemePoint) => (stageIndex.get(p.stage) ?? 999) * 1000 + p.beat;

export interface SchemeState {
  now: number;
  /** Nodes already formed. */
  visible: Set<string>;
  /** Nodes the current beat names (new or lit again). */
  active: Set<string>;
  /** Nodes born on this very beat (drawn in). */
  fresh: Set<string>;
  /** Nodes whose later change (`late`) has happened. */
  lateShown: Set<string>;
  /** Nodes whose later change happens on this beat. */
  lateFresh: Set<string>;
  /** Ancestors of the active nodes (their origin trail). */
  path: Set<string>;
  /** Groups whose origin has entered the scheme. */
  groups: Set<string>;
  /** The node to follow when the beat names none: the latest one formed. */
  latest: string | null;
  ruleShown: boolean;
}

export const stageIndexOf = (stageIds: readonly string[]) => new Map(stageIds.map((id, i) => [id, i]));

export function nodeMap(def: LiveSchemeDef) {
  return new Map(def.nodes.map((n) => [n.id, n]));
}

/** Root → node, following `parentId`. */
export function lineageOf(byId: ReadonlyMap<string, SchemeNode>, id: string): SchemeNode[] {
  const out: SchemeNode[] = [];
  let cur = byId.get(id);
  let guard = 0;
  while (cur && guard++ < 12) {
    out.unshift(cur);
    cur = cur.parentId ? byId.get(cur.parentId) : undefined;
  }
  return out;
}

export function schemeStateAt(def: LiveSchemeDef, stageIndex: ReadonlyMap<string, number>, pos: SchemePoint): SchemeState {
  const now = orderOf(stageIndex, pos);
  const byId = nodeMap(def);
  const visible = new Set<string>();
  const active = new Set<string>();
  const fresh = new Set<string>();
  const lateShown = new Set<string>();
  const lateFresh = new Set<string>();
  let latest: SchemeNode | null = null;
  let latestOrd = -1;
  for (const n of def.nodes) {
    const born = orderOf(stageIndex, n.at);
    if (born > now) continue;
    visible.add(n.id);
    if (born >= latestOrd) {
      latestOrd = born;
      latest = n;
    }
    if (born === now) {
      fresh.add(n.id);
      active.add(n.id);
    }
    if (n.alsoAt?.some((p) => orderOf(stageIndex, p) === now)) active.add(n.id);
    if (n.late) {
      const lo = orderOf(stageIndex, n.late.at);
      if (lo <= now) lateShown.add(n.id);
      if (lo === now) {
        lateFresh.add(n.id);
        active.add(n.id);
      }
      if (lo >= latestOrd && lo <= now) {
        latestOrd = lo;
        latest = n;
      }
    }
  }
  const path = new Set<string>();
  for (const id of active) for (const a of lineageOf(byId, id).slice(0, -1)) path.add(a.id);
  const groups = new Set<string>();
  for (const g of def.groups) if (orderOf(stageIndex, g.at) <= now) groups.add(g.id);
  for (const id of visible) groups.add(byId.get(id)!.group);
  return {
    now,
    visible,
    active,
    fresh,
    lateShown,
    lateFresh,
    path,
    groups,
    latest: latest?.id ?? null,
    ruleShown: !!def.rule && orderOf(stageIndex, def.rule.at) <= now,
  };
}

/** Scheme nodes that stand for a registry structure (its own id first, then `match`). */
export function nodesForStructure(def: LiveSchemeDef, structureId: string): SchemeNode[] {
  const own = def.nodes.filter((n) => n.structureId === structureId);
  const also = def.nodes.filter((n) => n.structureId !== structureId && n.match?.includes(structureId));
  return [...own, ...also];
}

export function assemblyForStructure(def: LiveSchemeDef, structureId: string): SchemeAssembly | null {
  return def.assemblies?.find((a) => a.structureId === structureId || a.parts.some((p) => p.structureId === structureId)) ?? null;
}

/** Assemblies that use this node as one of their parts. */
export function assembliesOfNode(def: LiveSchemeDef, nodeId: string): SchemeAssembly[] {
  return def.assemblies?.filter((a) => a.parts.some((p) => p.node === nodeId)) ?? [];
}

/** The node to show for a hovered/picked structure: one formed already, preferring one lit now. */
export function bestNodeFor(def: LiveSchemeDef, structureId: string, st: SchemeState): SchemeNode | null {
  const cands = nodesForStructure(def, structureId).filter((n) => st.visible.has(n.id));
  if (!cands.length) return null;
  return cands.find((n) => st.active.has(n.id)) ?? cands[0];
}

/** Nodes that drain into this one (`joins`), formed already. */
export function inflowOf(def: LiveSchemeDef, nodeId: string, visible: ReadonlySet<string>): SchemeNode[] {
  return def.nodes.filter((n) => visible.has(n.id) && n.joins?.some((j) => j.to === nodeId));
}
