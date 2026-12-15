/**
 * The Belortzioak figures read by structure instead of by figure: every name the course figures ask, with each
 * figure it appears in, what lies next to it there, and (from content/belortzioak-links.json, built by
 * scripts/belortzioak-links.ts) what the notes and the atlas say about it.
 */
import { BEL_SYSTEMS, normalizeName, sameKey, type BelItem, type BelPlate, type BelSystem } from '@/content/belortzioak';

type Pt = [number, number];

export interface BelLinks {
  name: string;
  /** Notes sentences that name it, in every topic. */
  mentions: number;
  /** Not the whole name: sentences with every telling word of it (the notes word it otherwise). */
  loose?: boolean;
  /** Topic numbers whose notes name it. */
  topics: number[];
  /** The best sentences, two per topic at most, from the topics that name it most. */
  notes: { topic: number; week: number; section: string; title: string; text: string; stage?: string }[];
  /** Registry structure, when the name is one the simulator knows. */
  id?: string;
  atlas?: { definition: string; location?: string; origin?: string; fate?: string; caution?: string; related: string[] };
  stage?: { week: number; topic: number; id: string; title: string };
}

export interface BelCopy {
  plate: BelPlate;
  item: BelItem;
  /** The other structures of that figure closest to it, nearest first. */
  near: BelItem[];
}

export interface BelStructure {
  key: string;
  name: string;
  group?: string;
  systems: BelSystem[];
  copies: BelCopy[];
}

/** The regular expression (over normalised text) that finds a name in the notes, inflected: Basque declines
 * the last word of the phrase, so that word keeps its stem and takes any ending. */
export function notesPattern(key: string): string {
  const all = key.split(' ').filter(Boolean);
  const last = all.pop() ?? '';
  const words = all.map(wordAlt);
  const cut = last.replace(/(ak|a|k)$/, '');
  const stem = last.length >= 6 || cut.length >= 3 ? cut : last;
  // the case endings Basque adds to the last word (not any letters: "orno" must not find "ornomuina")
  const tail = `(${SUFFIX})?`;
  return `\\b${[...words, `${stem}${tail}`].join(' ')}\\b`;
}

const SUFFIX = [
  'a', 'ak', 'aren', 'arena', 'arekin', 'arentzat', 'ari', 'an', 'ean', 'etan', 'ko', 'ako', 'eko', 'etako', 'ra', 'era', 'etara',
  'rantz', 'aino', 'araino', 'raino', 'tik', 'tatik', 'etatik', 'etik', 'atik', 'ri', 'ei', 'en', 'ek', 'ok', 'z', 'ez', 'ekin',
  'entzat', 'rik', 'ik', 'ren', 'n', 'k', 'ekiko', 'arteko', 'aldera',
].sort((a, b) => b.length - a.length).join('|');

/** The notes' other spellings of a word: "eskumako" for "eskuineko", "laugarren" for "4". */
const ORDINAL = ['', 'lehen(engo)?', 'bigarren', 'hirugarren', 'laugarren', 'bosgarren', 'seigarren'];
export function wordAlt(w: string): string {
  if (/^[1-6]$/.test(w)) return `(${w}|${ORDINAL[Number(w)]})`;
  if (w === 'eskuineko') return '(eskuineko|eskumako)';
  if (w === 'ezkerreko') return '(ezkerreko|ezkerrako)';
  return w;
}

/** One structure across figures: `sameKey`, with the course's two spellings of a double r ("urorrektala" and
 * "urorektala") read as one. */
export const structKey = (name: string) => sameKey(name).replace(/rr/g, 'r');

// Name matching in the generated index also picks up the vertebral pedicle,
// thyroid isthmus and sinovaginal bulbs. Those entries concern different drawings.
const homonyms: Record<string, { id: string; topics: number[] }> = {
  'p06:11': { id: 'pedikulua', topics: [3, 6] },
  'p33:istmoa': { id: 'tiroide-istmoa', topics: [19] },
  'p35:5': { id: 'bulbo-sinubaginalak', topics: [19] },
};

export function figureLinks(s: BelStructure, entry?: BelLinks): BelLinks | undefined {
  const mismatch = homonyms[s.copies[0].item.key];
  if (!entry || !mismatch || mismatch.id !== entry.id) return entry;
  const notes = entry.notes.filter((n) => mismatch.topics.includes(n.topic));
  return { name: entry.name, notes, mentions: notes.length, topics: [...new Set(notes.map((n) => n.topic))] };
}

/** Separate atlas references from groups explicitly printed on the same sheet.
 * A short quiz answer or a word shared by two labels is not an atlas link. */
export function figureRelations(s: BelStructure, structures: ReadonlyMap<string, BelStructure>, entry?: BelLinks) {
  const atlas = new Map<string, string>();
  for (const name of entry?.atlas?.related ?? []) {
    const target = structures.get(structKey(name));
    if (!target || target.key === s.key) continue;
    const label = normalizeName(name);
    if (target.copies.some(({ item }) => normalizeName(item.name) === label || normalizeName(item.name.replace(/\(.*?\)/g, '')) === label)) {
      atlas.set(target.key, name);
    }
  }
  const groups = new Map<string, Map<string, string>>();
  for (const { plate, item } of s.copies) {
    if (!item.group) continue;
    for (const peer of plate.items) {
      if (peer.group !== item.group) continue;
      const key = structKey(peer.name);
      if (key === s.key || !structures.has(key)) continue;
      if (!groups.has(item.group)) groups.set(item.group, new Map());
      groups.get(item.group)!.set(key, peer.name);
    }
  }
  return { atlas, groups };
}

/** One entry per structure (`structKey`), with the name of its first copy. */
export function linkKeys(items: { plate: BelPlate; item: BelItem }[]): Map<string, string> {
  const m = new Map<string, string>();
  for (const x of items) {
    const k = structKey(x.item.name);
    if (k && !m.has(k)) m.set(k, x.item.name.replace(/\s*\(.*?\)\s*/g, ' ').replace(/:.*$/, '').trim());
  }
  return m;
}

const dist = (a: Pt, b: Pt, ar: number) => Math.hypot((a[0] - b[0]) * ar, a[1] - b[1]);
const centre = (it: BelItem): Pt => {
  const ring = it.area?.[0]?.[0];
  if (ring?.length) return [ring.reduce((s, p) => s + p[0], 0) / ring.length, ring.reduce((s, p) => s + p[1], 0) / ring.length];
  return it.targets[0];
};
/** Closest other structures on the figure (pointed-at places, or the middle of a traced extent). */
export function nearOf(plate: BelPlate, item: BelItem, n = 4): BelItem[] {
  const ar = plate.size[0] / plate.size[1];
  const mine = [...item.targets, centre(item)];
  const self = structKey(item.name);
  return plate.items
    .filter((o) => o.key !== item.key && structKey(o.name) !== self)
    .map((o) => ({ o, d: Math.min(...mine.flatMap((a) => [...o.targets, centre(o)].map((b) => dist(a, b, ar)))) }))
    .sort((a, b) => a.d - b.d)
    .slice(0, n)
    .map((x) => x.o);
}

const ORDER = new Map(BEL_SYSTEMS.map((s, i) => [s.id, i]));
/** Embryo order within a structure: 1st, 2nd, 3rd embryo, then the cut views. */
const embryoNo = (p: BelPlate) => Number(/(\d)\. enbrioia/.exec(p.sub)?.[1] ?? 9);

export function buildStructures(items: { plate: BelPlate; item: BelItem }[]): BelStructure[] {
  const by = new Map<string, BelStructure>();
  for (const { plate, item } of items) {
    if (plate.system === 'fusio') continue;
    const key = structKey(item.name);
    if (!key) continue;
    let s = by.get(key);
    if (!s) {
      s = { key, name: item.name.replace(/\s*\(.*?\)\s*/g, ' ').replace(/:.*$/, '').trim(), group: item.group, systems: [], copies: [] };
      by.set(key, s);
    }
    if (!s.systems.includes(plate.system)) s.systems.push(plate.system);
    s.copies.push({ plate, item, near: nearOf(plate, item) });
  }
  for (const s of by.values()) {
    s.systems.sort((a, b) => ORDER.get(a)! - ORDER.get(b)!);
    s.copies.sort((a, b) => embryoNo(a.plate) - embryoNo(b.plate) || a.plate.id.localeCompare(b.plate.id));
  }
  return [...by.values()].sort((a, b) => b.copies.length - a.copies.length || a.name.localeCompare(b.name, 'eu'));
}

/** What lies next to a structure across all its figures, most often first (ties: nearer first). */
export function neighbours(s: BelStructure, n = 8): { key: string; name: string; times: number }[] {
  const m = new Map<string, { key: string; name: string; times: number; rank: number }>();
  for (const c of s.copies)
    c.near.forEach((o, i) => {
      const k = structKey(o.name);
      const e = m.get(k) ?? { key: k, name: o.name.replace(/\s*\(.*?\)\s*/g, ' ').replace(/:.*$/, '').trim(), times: 0, rank: 0 };
      e.times++;
      e.rank += i;
      m.set(k, e);
    });
  return [...m.values()].sort((a, b) => b.times - a.times || a.rank - b.rank).slice(0, n).map(({ key, name, times }) => ({ key, name, times }));
}
