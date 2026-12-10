/**
 * How readable a topic's drawings are, measured against topic 13 (the owner's reference, 2026-12-10):
 * big drawings that fill the frame, few thick parts, few names at once.
 * Usage: npx tsx scripts/apunteak/clarity-check.ts <week> [--all]
 */
import { deckOf, deckSchemeOf } from '@/content/apunteak';
import type { StagePlate } from '@/content/sim-scheme';

const week = Number(process.argv[2]);
const all = process.argv.includes('--all');
const def = deckSchemeOf(week)!;
const used = new Set((deckOf(week)?.items ?? []).flatMap((i) => (i.kind === 'slide' ? [i.stage] : [])));
const nums = (d: string) => (d.match(/-?\d+(\.\d+)?/g) ?? []).map(Number);
// Big = it reaches the gutters (wide) or the top and bottom (tall): round subjects cannot do both.
const LIMITS = { spanX: 98, spanY: 165, width: 4, names: 10, blobs: 0.5 };
let bad = 0;
const rows: string[] = [];
for (const p of (def.plates ?? []) as StagePlate[]) {
  if (!used.has(p.stage)) continue;
  // Unnamed thin lines are the faint context map behind the drawing: not counted.
  const drawn = p.parts.filter((x) => x.kind !== 'label' && x.d && !(x.kind === 'thin' && !x.label && !x.node));
  const xs: number[] = [], ys: number[] = [];
  for (const x of p.parts.filter((q) => q.kind !== 'label' && q.d)) nums(x.d).forEach((v, i) => (i % 2 ? ys : xs).push(v));
  const spanX = Math.max(...xs) - Math.min(...xs), spanY = Math.max(...ys) - Math.min(...ys);
  const lines = drawn.filter((x) => !x.kind || x.kind === 'vessel' || x.kind === 'thin');
  const w = lines.length ? lines.reduce((a, x) => a + (x.width ?? 4), 0) / lines.length : 0;
  const blobShare = drawn.filter((x) => x.kind === 'organ' && !x.solid).length / Math.max(1, drawn.length);
  const lastBeat = Math.max(0, ...p.parts.map((x) => x.at ?? 0));
  const names = p.parts.filter((x) => x.label && (x.at ?? 0) <= lastBeat && (x.labelUntil === undefined || x.labelUntil >= lastBeat) && (x.goneAt === undefined || x.goneAt > lastBeat || x.labelUntil === undefined)).length;
  const faults = [
    spanX < LIMITS.spanX && spanY < LIMITS.spanY && `small (${Math.round(spanX)}×${Math.round(spanY)})`,
    lines.length && w < LIMITS.width && `thin lines (${w.toFixed(1)})`,
    names > LIMITS.names && `${names} names at the end`,
    blobShare > LIMITS.blobs && `mostly pale blobs (${Math.round(blobShare * 100)}%)`,
  ].filter(Boolean);
  if (faults.length) bad++;
  if (faults.length || all) rows.push(`${p.stage}: ${Math.round(spanX)}×${Math.round(spanY)}, line ${w.toFixed(1)}, ${names} names, ${drawn.length} parts, ${Math.round(blobShare * 100)}% blobs${faults.length ? '  ← ' + faults.join(', ') : ''}`);
}
console.log(rows.join('\n'));
console.log(bad ? `${bad} drawings below the topic 13 bar in week ${week}` : `week ${week}: every drawing at the topic 13 bar`);
