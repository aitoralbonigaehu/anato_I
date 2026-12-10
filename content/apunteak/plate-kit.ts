import type { PlatePart } from '@/content/sim-scheme';

/**
 * Shared helpers for the «Apunte bisualak» stage plates (300 × 190 frame, midline x = 150, names in the
 * gutters x ≤ 92 / x ≥ 208). Every new topic's `scheme<N>-plates.ts` imports these instead of copying them.
 */

/** An oval as absolute cubic curves (every path stays in absolute commands). */
export const blob = (cx: number, cy: number, rx: number, ry: number) => {
  const k = ry * 1.33;
  return `M${cx - rx},${cy} C${cx - rx},${cy - k} ${cx + rx},${cy - k} ${cx + rx},${cy} C${cx + rx},${cy + k} ${cx - rx},${cy + k} ${cx - rx},${cy} Z`;
};

/** Label lines as the plate draws them (names wrap at 17 characters, at most 3 lines each). */
const wrapCount = (t: string | undefined, max: number) => {
  if (!t) return 0;
  let n = 0;
  let line = '';
  for (const w of t.split(' ')) {
    if (line && (line + ' ' + w).length > max) {
      n++;
      line = w;
    } else line = line ? `${line} ${w}` : w;
  }
  return Math.min(3, n + (line ? 1 : 0));
};
const LH = 11;
const TOP = 28;
const BOTTOM = 189;
/**
 * Spreads the names in each gutter so no two that show on the same beat overlap: in order of their
 * wished height, each goes below the ones already placed that share a beat with it; a column that runs
 * off the bottom is pushed back up. Leaders keep their pins, so each name still points at its part.
 */
export function spreadLabels(parts: PlatePart[]): PlatePart[] {
  const span = (p: PlatePart) => [Math.max(p.at ?? 0, p.labelFrom ?? 0), p.labelUntil ?? 99] as const;
  const meet = (a: PlatePart, b: PlatePart) => span(a)[0] <= span(b)[1] && span(b)[0] <= span(a)[1];
  const lines = (p: PlatePart) =>
    Math.max(wrapCount(p.label, 17) + wrapCount(p.sub, 20), p.renamed ? wrapCount(p.renamed.label, 17) + wrapCount(p.renamed.sub ?? p.sub, 20) : 0);
  const placed = new Map<string, { top: number; h: number }>();
  for (const left of [true, false]) {
    const col = parts.filter((p) => p.labelAt && p.labelAt[0] !== 150 && p.labelAt[0] < 150 === left).sort((a, b) => a.labelAt![1] - b.labelAt![1]);
    const box = (p: PlatePart) => placed.get(p.id)!;
    for (const p of col) {
      const h = lines(p) * LH + 1;
      let top = Math.max(TOP, p.labelAt![1] - (lines(p) - 1) * (LH / 2) - 7);
      for (const q of col) if (placed.has(q.id) && meet(p, q)) top = Math.max(top, box(q).top + box(q).h + 2);
      placed.set(p.id, { top, h });
    }
    // Bottom-up, in the order the forward pass stacked them: each stays above the ones below it.
    const order = [...col].sort((a, b) => box(a).top - box(b).top);
    for (let i = order.length - 1; i >= 0; i--) {
      const b = box(order[i]);
      let bottom = BOTTOM;
      for (let j = i + 1; j < order.length; j++) if (meet(order[i], order[j])) bottom = Math.min(bottom, box(order[j]).top - 2);
      if (b.top + b.h > bottom) b.top = bottom - b.h;
    }
  }
  return parts.map((p) => {
    const b = placed.get(p.id);
    return b ? { ...p, labelAt: [p.labelAt![0], Math.round(b.top + 7 + ((b.h - 1) / LH - 1) * (LH / 2))] as [number, number] } : p;
  });
}


/* ── Study-plate finishing (owner, 2026-12-10: «los dibujos tienen que ser más entendibles», topic 13 = the bar) ── */

type Pt = [number, number];
const ARGS: Record<string, number> = { M: 2, L: 2, T: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, A: 7, Z: 0 };

/**
 * Walks an SVG path, mapping every point with `map` (absolute) or `scale` (relative deltas, radii).
 * Returns the new path and the absolute points it passes through (for the bounding box).
 */
function walkPath(d: string, map: (p: Pt) => Pt, s: number): { d: string; pts: Pt[] } {
  const tok = d.match(/[a-zA-Z]|-?\d*\.?\d+(?:e-?\d+)?/g) ?? [];
  const out: string[] = [];
  const pts: Pt[] = [];
  let cur: Pt = [0, 0];
  let start: Pt = [0, 0];
  let cmd = '';
  let i = 0;
  const r = (v: number) => String(Math.round(v * 100) / 100);
  while (i < tok.length) {
    if (/[a-zA-Z]/.test(tok[i])) {
      cmd = tok[i++];
      if (cmd === 'Z' || cmd === 'z') {
        out.push(cmd);
        cur = start;
        continue;
      }
    } else if (cmd === 'M') cmd = 'L';
    else if (cmd === 'm') cmd = 'l';
    const up = cmd.toUpperCase();
    const rel = cmd !== up;
    const n = ARGS[up];
    const a = tok.slice(i, i + n).map(Number);
    i += n;
    const res: number[] = [];
    if (up === 'H' || up === 'V') {
      const abs: Pt = up === 'H' ? [rel ? cur[0] + a[0] : a[0], cur[1]] : [cur[0], rel ? cur[1] + a[0] : a[0]];
      const m = map(abs);
      res.push(rel ? a[0] * s : up === 'H' ? m[0] : m[1]);
      cur = abs;
    } else if (up === 'A') {
      const abs: Pt = rel ? [cur[0] + a[5], cur[1] + a[6]] : [a[5], a[6]];
      const m = map(abs);
      res.push(a[0] * s, a[1] * s, a[2], a[3], a[4], ...(rel ? [a[5] * s, a[6] * s] : m));
      cur = abs;
    } else {
      for (let k = 0; k < n; k += 2) {
        const abs: Pt = rel ? [cur[0] + a[k], cur[1] + a[k + 1]] : [a[k], a[k + 1]];
        pts.push(abs);
        res.push(...(rel ? [a[k] * s, a[k + 1] * s] : map(abs)));
        if (k === n - 2) cur = abs;
      }
    }
    pts.push(cur);
    if (up === 'M') start = cur;
    out.push(`${cmd}${res.map(r).join(',')}`);
  }
  return { d: out.join(' '), pts };
}

const MID = 150;
const CY = 99;

/**
 * Brings an older plate up to the topic 13 bar: the drawing grows to fill the frame between the name
 * gutters (midline kept, lines thicken with it), and the named organs that are the subject (not the
 * big body outlines) are filled strongly instead of as pale landmarks.
 */
export function studyPlate<T extends { parts: PlatePart[]; notes?: { text: string; x: number; y: number; at?: number }[] }>(pl: T): T {
  const drawn = pl.parts.filter((p) => p.kind !== 'label' && p.d);
  const all = drawn.flatMap((p) => walkPath(p.d, (q) => q, 1).pts);
  if (!all.length) return pl;
  const xs = all.map((p) => p[0]);
  const ys = all.map((p) => p[1]);
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const cy = (y0 + y1) / 2;
  const half = Math.max(MID - x0, x1 - MID, 1);
  const s = Math.min(54 / half, 172 / Math.max(1, y1 - y0), 1.7);
  const grow = s > 1.06;
  const k = grow ? s : 1;
  const map = (p: Pt): Pt => [MID + (p[0] - MID) * k, CY + (p[1] - cy) * k];
  const box = (d: string) => {
    const q = walkPath(d, (z) => z, 1).pts;
    const qx = q.map((z) => z[0]);
    const qy = q.map((z) => z[1]);
    return (Math.max(...qx) - Math.min(...qx)) * (Math.max(...qy) - Math.min(...qy));
  };
  const area = (x1 - x0) * (y1 - y0);
  const clampY = (y: number) => Math.min(184, Math.max(14, y));
  const parts = pl.parts.map((p) => {
    const q: PlatePart = { ...p };
    if (grow && p.d && p.kind !== 'label') q.d = walkPath(p.d, map, k).d;
    if (grow && p.pin) q.pin = map(p.pin);
    if (grow && p.labelAt) q.labelAt = [p.labelAt[0], p.labelAt[0] === MID ? clampY(map([MID, p.labelAt[1]])[1]) : clampY(CY + (p.labelAt[1] - cy) * k)];
    if (p.kind !== 'organ' && p.kind !== 'label' && p.kind !== 'flow') {
      const w = (p.width ?? 6) * k;
      q.width = Math.round(Math.max(p.kind === 'thin' ? 2.5 : 4, w) * 10) / 10;
    }
    if (p.kind === 'organ' && p.label && !p.solid && box(p.d) < area * 0.3) q.solid = true;
    return q;
  });
  const notes = grow && pl.notes ? pl.notes.map((n) => { const [x, y] = map([n.x, n.y]); return { ...n, x, y }; }) : pl.notes;
  return { ...pl, parts, notes };
}
