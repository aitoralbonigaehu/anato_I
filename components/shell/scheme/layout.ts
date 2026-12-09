import type { LiveSchemeDef, SchemeNode } from '@/content/sim-scheme';

/**
 * Lane layout of a live scheme ("Mapa"): one horizontal lane per embryonic origin, columns from the
 * origin (left) to the adult vessel (right). Adult end points (fates with no children) sit in the
 * last column so every lane reads "jatorria → heldua". Assemblies (the inferior vena cava) stand as a
 * vertical spine at the right whose segments line up with the nodes they come from.
 * Pure: the same input always draws the same picture (SSR-safe, testable).
 */

export const MAP = {
  pad: 14,
  colW: 156,
  gap: 34,
  cols: 4,
  laneHead: 22,
  /** Room above the first lane for the column heads ("Jatorria … Helduan"). */
  head: 16,
  laneGap: 12,
  rowGap: 7,
  spineW: 96,
  labelLine: 13.5,
  subLine: 11.5,
  labelChars: 23,
  subChars: 30,
};

/** Greedy word wrap to at most `max` lines; the last one ends in "…" if cut. */
export function wrap(text: string, chars: number, max = 3): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let cur = '';
  for (const w of words) {
    if (!cur) cur = w;
    else if ((cur + ' ' + w).length <= chars) cur += ' ' + w;
    else {
      lines.push(cur);
      cur = w;
    }
  }
  if (cur) lines.push(cur);
  if (lines.length > max) {
    const cut = lines.slice(0, max);
    cut[max - 1] = cut[max - 1].replace(/\s*\S*$/, '') + ' …';
    return cut;
  }
  return lines;
}

export interface MapNode {
  node: SchemeNode;
  col: number;
  x: number;
  y: number;
  w: number;
  h: number;
  label: string[];
  sub: string[];
  late: string[];
}

export interface MapLane {
  id: string;
  y: number;
  h: number;
  color: string;
  title: string;
  note?: string;
}

export interface MapEdge {
  id: string;
  d: string;
  kind: 'tree' | 'join';
  from: string;
  to: string;
  color: string;
  label?: string;
  lx?: number;
  ly?: number;
}

export interface MapSpine {
  id: string;
  label: string;
  sub?: string;
  x: number;
  w: number;
  structureId?: string;
  /** Top to bottom; `ny` = the row of the node the segment comes from. */
  segs: { node: string; label: string; structureId?: string; y0: number; y1: number; color: string; ny: number }[];
}

export interface MapLayout {
  w: number;
  h: number;
  lanes: MapLane[];
  nodes: Map<string, MapNode>;
  edges: MapEdge[];
  spines: MapSpine[];
}

const nodeHeight = (label: string[], sub: string[], late: string[]) =>
  8 + label.length * MAP.labelLine + sub.length * MAP.subLine + (late.length ? 3 + late.length * MAP.subLine : 0) + 7;

/**
 * Lays out the nodes in `show` (all of them when omitted). Lanes with nothing to show are left out, so
 * the map grows as the topic plays.
 */
export function layoutMap(def: LiveSchemeDef, show?: ReadonlySet<string>, lateShown?: ReadonlySet<string>): MapLayout {
  const shown = def.nodes.filter((n) => !show || show.has(n.id));
  const shownIds = new Set(shown.map((n) => n.id));
  const byId = new Map(def.nodes.map((m) => [m.id, m]));
  const kids = new Map<string, SchemeNode[]>();
  for (const n of shown) if (n.parentId && shownIds.has(n.parentId)) kids.set(n.parentId, [...(kids.get(n.parentId) ?? []), n]);
  const depth = (n: SchemeNode): number => {
    let d = 0;
    let p = n.parentId;
    while (p && d < 6) {
      d++;
      p = byId.get(p)?.parentId;
    }
    return d;
  };
  const colOf = (n: SchemeNode) => {
    const d = Math.min(MAP.cols - 1, depth(n));
    const leaf = !(kids.get(n.id)?.length);
    return (n.kind === 'fate' || n.kind === 'shunt') && leaf && n.parentId ? MAP.cols - 1 : d;
  };

  const spineOn = (def.assemblies ?? []).some((a) => a.parts.some((p) => shownIds.has(p.node)));
  const w = MAP.pad * 2 + MAP.cols * MAP.colW + (MAP.cols - 1) * MAP.gap + (spineOn ? MAP.gap + MAP.spineW : 0);

  const nodes = new Map<string, MapNode>();
  const lanes: MapLane[] = [];
  let y = MAP.pad + MAP.head;
  for (const g of def.groups) {
    const gn = shown.filter((n) => n.group === g.id);
    if (!gn.length) continue;
    const top = y;
    y += MAP.laneHead;
    // Rows: depth-first, a parent on the row of its first child, so lines run straight then fork.
    const rows: SchemeNode[][] = [];
    const placed = new Map<string, number>();
    const visit = (n: SchemeNode) => {
      const ch = kids.get(n.id) ?? [];
      if (!ch.length) {
        placed.set(n.id, rows.length);
        rows.push([n]);
        return;
      }
      const start = rows.length;
      ch.forEach(visit);
      placed.set(n.id, start);
      rows[start].push(n);
    };
    gn.filter((n) => !n.parentId || !shownIds.has(n.parentId)).forEach(visit);
    for (const row of rows) {
      const items = row.map((n) => {
        // A side tag (ESK / EZK) takes the box's top-right corner: the first line wraps sooner.
        const label = wrap(n.label, n.side && n.side !== 'bi' && n.side !== 'erdi' ? MAP.labelChars - 4 : MAP.labelChars, 3);
        const sub = n.sub ? wrap(n.sub, MAP.subChars, 2) : [];
        const late = n.late && lateShown?.has(n.id) ? wrap(`→ ${n.late.label}`, MAP.subChars, 2) : [];
        return { n, label, sub, late, h: nodeHeight(label, sub, late) };
      });
      const rh = Math.max(...items.map((i) => i.h));
      for (const it of items) {
        const col = colOf(it.n);
        nodes.set(it.n.id, { node: it.n, col, x: MAP.pad + col * (MAP.colW + MAP.gap), y, w: MAP.colW, h: it.h, label: it.label, sub: it.sub, late: it.late });
      }
      y += rh + MAP.rowGap;
    }
    lanes.push({ id: g.id, y: top, h: y - top - MAP.rowGap, color: g.color, title: g.title, note: g.originNote });
    y += MAP.laneGap;
  }

  const color = (n: SchemeNode) => def.groups.find((g) => g.id === n.group)?.color ?? '#888';
  const edges: MapEdge[] = [];
  for (const m of nodes.values()) {
    const p = m.node.parentId ? nodes.get(m.node.parentId) : undefined;
    if (p) {
      const sx = p.x + p.w;
      const sy = p.y + Math.min(p.h / 2, 16);
      const tx = m.x;
      const ty = m.y + Math.min(m.h / 2, 16);
      const mx = sx + Math.max(14, (tx - sx) * 0.5);
      edges.push({ id: `t:${m.node.id}`, kind: 'tree', from: p.node.id, to: m.node.id, color: color(m.node), d: `M${sx},${sy} C${mx},${sy} ${mx},${ty} ${tx},${ty}` });
    }
    for (const j of m.node.joins ?? []) {
      const t = nodes.get(j.to);
      if (!t) continue;
      const sy = m.y + Math.min(m.h / 2, 16);
      const ty = t.y + Math.min(t.h / 2, 16);
      let d: string;
      let lx: number;
      let ly: number;
      if (t.col > m.col) {
        const sx = m.x + m.w;
        const tx = t.x - 4;
        const mx = (sx + tx) / 2;
        d = `M${sx},${sy} C${mx},${sy} ${mx},${ty} ${tx},${ty}`;
        lx = mx;
        ly = (sy + ty) / 2;
      } else {
        // Same or earlier column: a bracket round the right edge of both boxes.
        const sx = m.x + m.w;
        const tx = t.x + t.w + 4;
        const bx = Math.max(sx, tx) + 16 + Math.min(14, Math.abs(ty - sy) / 30);
        d = `M${sx},${sy} C${bx},${sy} ${bx},${ty} ${tx},${ty}`;
        lx = bx - 4;
        ly = (sy + ty) / 2;
      }
      edges.push({ id: `j:${m.node.id}>${j.to}`, kind: 'join', from: m.node.id, to: j.to, color: color(m.node), d, label: j.label, lx, ly });
    }
  }

  const spines: MapSpine[] = [];
  if (spineOn) {
    const x = w - MAP.pad - MAP.spineW + 6;
    for (const a of def.assemblies ?? []) {
      const ys = a.parts.map((p) => {
        const n = nodes.get(p.node);
        const src = def.nodes.find((q) => q.id === p.node);
        return { p, ny: n ? n.y + Math.min(n.h / 2, 16) : null, color: src ? color(src) : '#888' };
      });
      const known = ys.filter((v) => v.ny !== null).map((v) => v.ny!) as number[];
      if (!known.length) continue;
      // Each segment is a block beside the node it comes from, joined to the next by a thin vessel line;
      // parts not formed yet wait as empty slots under the last one, so the spine shows what is coming.
      const SEG = 34;
      let last = -Infinity;
      const segs = ys.map((v) => {
        const ny = Math.max(v.ny ?? last + SEG + 10, last + SEG + 6);
        last = ny;
        return { node: v.p.node, label: v.p.label, structureId: v.p.structureId, ny, color: v.color, y0: ny - SEG / 2, y1: ny + SEG / 2 };
      });
      spines.push({ id: a.id, label: a.label, sub: a.sub, x, w: 16, structureId: a.structureId, segs });
    }
  }

  return { w, h: y - MAP.laneGap + MAP.pad, lanes, nodes, edges, spines };
}
