import type { LiveSchemeDef, PlatePart, SchemeGroup, SchemeNode, SchemePoint, SchemeRecap, StagePlate } from './types';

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
  };
}

/** Scheme nodes that stand for a registry structure (its own id first, then `match`). */
export function nodesForStructure(def: LiveSchemeDef, structureId: string): SchemeNode[] {
  const own = def.nodes.filter((n) => n.structureId === structureId);
  const also = def.nodes.filter((n) => n.structureId !== structureId && n.match?.includes(structureId));
  return [...own, ...also];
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

/* ——— Stage drawings and the stage tree (the Eskema panel) ——— */

export const plateOf = (def: LiveSchemeDef, stageId: string): StagePlate | null => def.plates.find((p) => p.stage === stageId) ?? null;

/** How a drawing part looks on a beat of its stage. */
export interface PartState {
  shown: boolean;
  /** Appears on this very beat (drawn in). */
  fresh: boolean;
  gone: boolean;
  thin: boolean;
  /** The name to show (after `renamed`), or null when hidden on this beat. */
  label: string | null;
  sub: string | null;
  /** Renamed on this very beat. */
  renamedNow: boolean;
  ligament: boolean;
}

export function partStateAt(p: PlatePart, beat: number): PartState {
  const at = p.at ?? 0;
  const shown = beat >= at || !!p.alsoAt?.includes(beat);
  const gone = p.goneAt !== undefined && beat >= p.goneAt;
  const thin = p.thinAt !== undefined && beat >= p.thinAt;
  const ren = p.renamed && beat >= p.renamed.at ? p.renamed : null;
  const name = ren ? ren.label : p.label;
  const labelOn = shown && !!name && beat >= (p.labelFrom ?? -1) && (p.labelUntil === undefined || beat <= p.labelUntil);
  return {
    shown,
    fresh: shown && beat === at && !p.alsoAt?.includes(beat),
    gone,
    thin,
    label: labelOn ? name! : null,
    sub: labelOn ? (ren ? ren.sub ?? null : p.sub ?? null) : null,
    renamedNow: !!ren && ren.at === beat,
    ligament: !!ren?.ligament,
  };
}

/** The latest rule line reached on this beat. */
/** Steps (after the first) where the stage's drawing or its rule changes: marked on the playback bar. */
export function plateChanges(plate: StagePlate): Set<number> {
  const changes = new Set<number>();
  for (const p of plate.parts) [p.at, p.goneAt, p.thinAt, p.renamed?.at, p.labelFrom].forEach((b) => b !== undefined && b > 0 && changes.add(b));
  plate.rules?.forEach((r) => r.at > 0 && changes.add(r.at));
  return changes;
}

export const ruleAt = (plate: StagePlate, beat: number) => [...(plate.rules ?? [])].reverse().find((r) => r.at <= beat)?.text ?? null;

export interface TreeRow {
  node: SchemeNode;
  depth: number;
  /** Named on this very beat (grows in). */
  fresh: boolean;
  /** Its later change (`late`) has happened / happens now. */
  lateOn: boolean;
  lateFresh: boolean;
  /** Formed in an earlier stage (context, drawn quieter). */
  before: boolean;
  /** Last child of its parent (for the connector's elbow). */
  lastChild: boolean;
}

/**
 * The stage's tree on this beat: the subtrees of `plate.tree`, keeping only nodes already named.
 * Rows appear on the beat the narration names them, so the tree grows as the stage plays.
 */
export function stageTree(def: LiveSchemeDef, stageIndex: ReadonlyMap<string, number>, plate: StagePlate, pos: SchemePoint): TreeRow[] {
  const now = orderOf(stageIndex, pos);
  const stageStart = orderOf(stageIndex, { stage: pos.stage, beat: 0 });
  const byId = nodeMap(def);
  const formed = (n: SchemeNode) => orderOf(stageIndex, n.at) <= now;
  const kids = (id: string) =>
    def.nodes.filter((n) => n.parentId === id && formed(n)).sort((a, b) => orderOf(stageIndex, a.at) - orderOf(stageIndex, b.at));
  const rows: TreeRow[] = [];
  // A root listed after an ancestor already in the tree is drawn once, under its ancestor.
  const seen = new Set<string>();
  const walk = (n: SchemeNode, depth: number, lastChild: boolean) => {
    if (seen.has(n.id)) return;
    seen.add(n.id);
    const born = orderOf(stageIndex, n.at);
    const lateOrd = n.late ? orderOf(stageIndex, n.late.at) : Infinity;
    rows.push({ node: n, depth, fresh: born === now, lateOn: lateOrd <= now, lateFresh: lateOrd === now, before: born < stageStart, lastChild });
    const ks = kids(n.id);
    ks.forEach((k, i) => walk(k, depth + 1, i === ks.length - 1));
  };
  plate.tree.forEach((id) => {
    const n = byId.get(id);
    if (n && formed(n)) walk(n, 0, true);
  });
  return rows;
}

// ——— Section recap: the section's lineage trees, laid out left to right ———

export type RecapKind = 'origin' | 'way' | 'fate' | 'gone' | 'adult' | 'ligament';

export interface RecapCell {
  /** Unique within the recap (a renamed node's adult name is `<id>:late`). */
  key: string;
  /** The scheme node (for an adult name, the node it renames). */
  node: SchemeNode;
  label: string;
  sub?: string;
  kind: RecapKind;
  /** Column (0 = origin). */
  depth: number;
  /** Row, in rows from the group's top (a parent sits midway between its children). */
  row: number;
  parent?: string;
}

export interface RecapGroup {
  group: SchemeGroup;
  cells: RecapCell[];
  rows: number;
}

/** The recap a stage closes (its section's last stage), if any. */
export const recapEndingAt = (def: LiveSchemeDef, stageId: string) => def.recaps?.find((r) => r.stages[r.stages.length - 1] === stageId) ?? null;

/** The recap of the section a stage belongs to, else the last one before it (the panel's «Errepasoa» key). */
export function recapFor(def: LiveSchemeDef, stageIndex: ReadonlyMap<string, number>, stageId: string): SchemeRecap | null {
  const recaps = def.recaps ?? [];
  const here = recaps.find((r) => r.stages.includes(stageId));
  if (here) return here;
  const at = stageIndex.get(stageId) ?? -1;
  return [...recaps].reverse().find((r) => (stageIndex.get(r.stages[r.stages.length - 1]) ?? 999) < at) ?? null;
}

/** The recap's trees: per group, every node known by the section's end (or the picked ones and where they come from). */
/** The most columns a recap sheet draws legibly. */
export const RECAP_MAX_COLS = 4;

/**
 * A long lineage (the ear: plakoda → hobitxoa → xixkua → sakulu atala → sakulua → koklea → Corti) is
 * wider than the sheet: then a step with a single successor shares its card with it («A → B»), so every
 * name stays and the tree fits. Trees that fit are drawn one name per card.
 */
export function recapTree(def: LiveSchemeDef, stageIndex: ReadonlyMap<string, number>, recap: SchemeRecap): { groups: RecapGroup[]; cols: number } {
  const plain = recapTreeOf(def, stageIndex, recap, false);
  return plain.cols <= RECAP_MAX_COLS ? plain : recapTreeOf(def, stageIndex, recap, true);
}

function recapTreeOf(def: LiveSchemeDef, stageIndex: ReadonlyMap<string, number>, recap: SchemeRecap, pair: boolean): { groups: RecapGroup[]; cols: number } {
  const end = stageIndex.get(recap.stages[recap.stages.length - 1]) ?? -1;
  const known = (p: SchemePoint) => (stageIndex.get(p.stage) ?? 999) <= end;
  const byId = nodeMap(def);
  const order = (n: SchemeNode) => orderOf(stageIndex, n.at);
  let cols = 1;
  const groups: RecapGroup[] = [];
  for (const gid of recap.groups) {
    const group = def.groups.find((g) => g.id === gid);
    if (!group) continue;
    let nodes = def.nodes.filter((n) => n.group === gid && known(n.at));
    const pick = recap.pick?.[gid];
    if (pick) {
      const keep = new Set<string>();
      for (const id of pick) for (const n of lineageOf(byId, id)) keep.add(n.id);
      nodes = nodes.filter((n) => keep.has(n.id));
    }
    const ids = new Set(nodes.map((n) => n.id));
    const kids = (id: string | undefined) => nodes.filter((n) => (n.parentId && ids.has(n.parentId) ? n.parentId : undefined) === id).sort((a, b) => order(a) - order(b));
    const cells: RecapCell[] = [];
    let next = 0;
    const kindOf = (n: SchemeNode, depth: number): RecapKind => (n.kind === 'origin' || depth === 0 ? 'origin' : n.kind === 'gone' ? 'gone' : n.kind === 'fate' ? 'fate' : 'way');
    const place = (first: SchemeNode, depth: number, parent?: string): number => {
      let n = first;
      let label = n.label;
      // Pairing: a node with one successor (and no later name) shares its card with it.
      const only = kids(n.id);
      if (pair && only.length === 1 && !(n.late && known(n.late.at))) {
        n = only[0];
        label = `${first.label} → ${n.label}`;
      }
      const children = kids(n.id);
      const late = n.late && known(n.late.at) ? n.late : null;
      const cell: RecapCell = { key: n.id, node: n, label, sub: n.sub, kind: kindOf(first.kind === 'origin' ? first : n, depth), depth, row: 0, parent };
      cells.push(cell);
      const rows: number[] = children.map((c) => place(c, depth + 1, n.id));
      if (late) {
        const row = next++;
        cells.push({ key: `${n.id}:late`, node: n, label: late.label, sub: late.sub, kind: late.gone ? 'ligament' : 'adult', depth: depth + 1, row, parent: n.id });
        rows.push(row);
        cols = Math.max(cols, depth + 2);
      }
      cell.row = rows.length ? (Math.min(...rows) + Math.max(...rows)) / 2 : next++;
      cols = Math.max(cols, depth + 1);
      return cell.row;
    };
    for (const root of kids(undefined)) place(root, 0);
    if (cells.length) groups.push({ group, cells, rows: next });
  }
  return { groups, cols };
}
