import { BEL_ITEMS, normalizeName, type BelItem, type BelPlate } from '@/content/belortzioak';
import { nearOf } from './belortzioak-structures';

export type RelationScope = 'all' | 'plate' | 'marked';
export type RelationMarks = Record<string, 1 | 2>;
export type RelationScores = Record<string, { last: number; right: boolean }>;
export type Occurrence = (typeof BEL_ITEMS)[number];
export interface Relation {
  /** The question always tests a structure in the selected pool, even when the example is elsewhere. */
  target: Occurrence;
  reference?: Occurrence;
  choices: [BelItem, BelItem];
}

const byKey = new Map(BEL_ITEMS.map((entry) => [entry.item.key, entry]));
const byName = new Map<string, Occurrence[]>();
for (const entry of BEL_ITEMS) {
  // Keep the entire name: a qualifier following a colon or in brackets can identify a different part.
  const name = normalizeName(entry.item.name);
  byName.set(name, [...(byName.get(name) ?? []), entry]);
}

export function otherDrawings(entry: Occurrence) {
  return (byName.get(normalizeName(entry.item.name)) ?? []).filter((x) => x.plate.id !== entry.plate.id);
}

export function relationPool(scope: RelationScope, plate: BelPlate, marks: RelationMarks) {
  if (scope === 'marked') return BEL_ITEMS.filter(({ item }) => marks[item.key]);
  if (scope === 'all') return BEL_ITEMS;
  // Spot needs the original sheet's pixel coordinates, never the transformed ones of a fusion.
  return plate.items.flatMap((item) => byKey.get(item.key) ?? []);
}

function shuffled<T>(items: readonly T[], random: () => number) {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export function buildRelations(pool: Occurrence[], marks: RelationMarks, scores: RelationScores, random = Math.random) {
  const priority = ({ item: { key } }: Occurrence) =>
    scores[key]?.right === false ? 0 : !scores[key] ? (marks[key] ?? 3) : marks[key] ? 4 : 5;
  const pending = shuffled(pool, random).sort((a, b) =>
    priority(a) - priority(b) || (scores[a.item.key]?.last ?? 0) - (scores[b.item.key]?.last ?? 0));
  const round: Relation[] = [];
  const seen = new Set<string>();
  const pairs = new Set<string>();
  while (pending.length && round.length < 8) {
    // Alternate transfer and discrimination within the current priority tier.
    const transfer = round.length % 2 === 0;
    const index = transfer ? pending.findIndex((e) => priority(e) === priority(pending[0]) && otherDrawings(e).length > 0) : -1;
    const [target] = pending.splice(Math.max(0, index), 1);
    const { item, plate } = target;
    const name = normalizeName(item.name);
    if (seen.has(name)) continue;
    const pair = (other: BelItem) => [item.key, other.key].sort().join('|');
    const nearby = nearOf(plate, item, 3).filter((other) => !pairs.has(pair(other)));
    const other = nearby.find((o) => item.group && item.group === o.group) ?? nearby[0];
    if (!other) continue;
    seen.add(name);
    pairs.add(pair(other));
    const reference = transfer ? shuffled(otherDrawings(target), random)[0] : undefined;
    round.push({ target, reference, choices: random() < 0.5 ? [item, other] : [other, item] });
  }
  return round;
}

/** Repeat the same contrast after a miss, but don't reward memorising its button. */
export function retryRelations(misses: Relation[], random = Math.random): Relation[] {
  return shuffled(misses, random).map((question) => {
    const [a, b] = question.choices;
    return { ...question, choices: random() < 0.5 ? [b, a] : [a, b] };
  });
}

/** Relative placement on the sheet only. No anatomical direction is inferred from screen axes. */
export function visualClue({ choices: [a, b], target: { plate } }: Relation) {
  if (a.group && a.group === b.group) return `Biak «${a.group}» taldean ageri dira.`;
  if (a.targets.length !== 1 || b.targets.length !== 1) return 'Begiratu egitura bakoitzaren forma eta kokapena irudi berean.';
  const dx = (a.targets[0][0] - b.targets[0][0]) * plate.size[0];
  const dy = (a.targets[0][1] - b.targets[0][1]) * plate.size[1];
  if (Math.hypot(dx, dy) < Math.max(...plate.size) * 0.015) return 'Bi markak oso hurbil daude. Alderatu argitutako eremuen ertzak.';
  const position = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 'ezkerrerago' : 'eskuinerago') : (dy < 0 ? 'gorago' : 'beherago');
  return `Irudi honetan A marka B marka baino ${position} dago.`;
}
