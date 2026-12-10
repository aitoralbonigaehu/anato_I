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

