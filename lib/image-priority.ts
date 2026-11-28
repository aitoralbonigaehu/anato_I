/**
 * The course's images from topic 15 on (the course PDFs' figures and the Belortzioak figures) in one list, the
 * most worth studying first. What raises an image:
 *  - a course figure: printed more than once (the same drawing in several PDFs), in this year's PDF, used by
 *    several sections of the notes (content/topic-figure-map.json), naming many structures, with many labels;
 *  - a Belortzioak figure: how many of its structures topics 15+ talk about, and how many sections of the notes
 *    use it.
 * Each kind is scaled by its own best, so both kinds share the top of the list. The page adds the student's own
 * marks on top (client side). Read by components/shell/ImagePriority.tsx.
 */
import figJson from '@/content/course-figures-index.json';
import mapJson from '@/content/topic-figure-map.json';
import linksJson from '@/content/belortzioak-links.json';
import { BEL_PLATES } from '@/content/belortzioak';
import { structKey } from '@/lib/belortzioak-structures';
import { DOC_TOPICS } from '@/lib/course-doc-topics';

export const FIRST_TOPIC = 15;

interface Fig { id: string; page: string; doc: number; p: number; labels: number; names: { n: string; k?: string; id?: string }[]; copies: string[] }
const FIGS = (figJson as { figures: Fig[] }).figures;
const DOCS = (figJson as { docs: { title: string; file: string | null }[] }).docs;
const FIG = new Map(FIGS.map((f) => [f.id, f]));
const THIS_YEAR = DOCS.findIndex((x) => x.title.includes('2026'));
export const docTopics = (doc: number) => DOC_TOPICS[DOCS[doc].file ?? String(doc + 1)] ?? [];
const lead = (f: Fig) => [f, ...f.copies.map((c) => FIG.get(c)!)].sort((a, b) => Number(b.doc === THIS_YEAR) - Number(a.doc === THIS_YEAR) || a.doc - b.doc)[0];

interface MapSec { n: string; pdf: string[]; bel: { plate: string }[]; from?: string }
const MAP = mapJson as unknown as Record<string, { week: number; topic: number; sections: MapSec[] }>;
const LINKS = linksJson as unknown as Record<string, { topics: number[] }>;

export interface PriorityImage {
  /** `pdf:<figure id>` or `bel:<plate id>`. */
  id: string;
  kind: 'pdf' | 'bel';
  /** Course figure id, or Belortzioak plate id. */
  ref: string;
  title: string;
  /** What it shows, in plain words: its main structures (a course figure) or the plate's title. */
  name: string;
  /** Where it comes from, short: "PDF · burua eta lepoa (2026–27), 7. or." */
  source: string;
  topics: number[];
  /** 0–1, scaled within its kind. */
  score: number;
  /** 1 highest … 3. */
  tier: 1 | 2 | 3;
  /** Why it ranks where it does, short phrases for the page. */
  why: string[];
  /** Where it is used in the notes: `<week>#<section>`, for links to the Irudi-eskema. */
  sections: string[];
}

/** Sections (their own figures, not borrowed) that show each course figure or Belortzioak plate. */
function usage() {
  const pdf = new Map<string, string[]>();
  const bel = new Map<string, string[]>();
  for (const t of Object.values(MAP))
    for (const s of t.sections) {
      if (s.from) continue;
      const at = `${t.week}#${s.n}`;
      for (const id of s.pdf) pdf.set(id, [...(pdf.get(id) ?? []), at]);
      for (const p of new Set(s.bel.map((b) => b.plate))) bel.set(p, [...(bel.get(p) ?? []), at]);
    }
  return { pdf, bel };
}

const TIER_1 = 12;
const TIER_2 = 36;
const SPREAD_TOPIC = 0.06;
const SPREAD_KIND = 0.015;


export function buildImagePriority(): PriorityImage[] {
  const use = usage();
  const out: Omit<PriorityImage, 'tier'>[] = [];

  // course figures, one per drawing, the topic's own PDFs
  const pdfRaw: { f: Fig; raw: number; why: string[]; topics: number[] }[] = [];
  for (const f of FIGS) {
    if (lead(f).id !== f.id) continue;
    const all = [f, ...f.copies.map((c) => FIG.get(c)!)];
    const topics = [...new Set(all.flatMap((x) => docTopics(x.doc)))].sort((a, b) => a - b);
    if (!topics.some((t) => t >= FIRST_TOPIC)) continue;
    const secs = use.pdf.get(f.id) ?? [];
    const why: string[] = [];
    let raw = 0;
    if (f.copies.length) (raw += 3 * f.copies.length), why.push(`${f.copies.length + 1} aldiz inprimatua`);
    if (all.some((x) => x.doc === THIS_YEAR)) (raw += 1.5), why.push('aurtengo PDFan');
    raw += Math.min(5, secs.length);
    if (secs.length > 1) why.push(`${secs.length} ataletan`);
    raw += Math.min(10, f.names.length) * 0.35;
    if (f.names.length >= 5) why.push(`${f.names.length} egitura`);
    raw += Math.min(25, f.labels) * 0.08;
    if (f.labels < 3) raw -= 2;
    pdfRaw.push({ f, raw, why, topics });
  }
  const pdfMax = Math.max(...pdfRaw.map((x) => x.raw));
  for (const { f, raw, why, topics } of pdfRaw)
    out.push({
      id: `pdf:${f.id}`,
      kind: 'pdf',
      ref: f.id,
      title: `${DOCS[f.doc].title} · ${f.p}. orria`,
      name: f.names.length ? [...new Set(f.names.map((n) => n.n.replace(/\s*\(.*?\)/g, '')))].slice(0, 3).join(', ') : `${DOCS[f.doc].title.replace(/^Enbriologia · /, '')}, ${f.p}. orria`,
      source: `PDF · ${DOCS[f.doc].title.replace(/^Enbriologia · /, '')}, ${f.p}. or.`,
      topics,
      score: Math.max(0, raw / pdfMax),
      why,
      sections: use.pdf.get(f.id) ?? [],
    });

  // Belortzioak figures: how much of each is topics 15+
  const belRaw: { id: string; title: string; raw: number; why: string[]; topics: number[] }[] = [];
  for (const p of BEL_PLATES) {
    const tops = p.items.map((it) => (LINKS[structKey(it.name)]?.topics ?? []).filter((t) => t >= FIRST_TOPIC));
    const rel = tops.filter((t) => t.length).length;
    const secs = use.bel.get(p.id) ?? [];
    if (!rel && !secs.length) continue;
    const count = new Map<number, number>();
    for (const t of tops.flat()) count.set(t, (count.get(t) ?? 0) + 1);
    const topics = [...count].filter(([, c]) => c >= 2 || count.size === 1).map(([t]) => t).sort((a, b) => a - b);
    const why: string[] = [];
    let raw = Math.min(20, rel) * 0.25 + (rel / p.items.length) * 4 + Math.min(5, secs.length) + Math.min(25, p.items.length) * 0.05;
    if (rel) why.push(`${rel}/${p.items.length} egitura 15. gaitik aurrera`);
    if (secs.length > 1) why.push(`${secs.length} ataletan`);
    if (rel < 2) raw -= 2;
    const sub = p.sub.split(' · ').filter((x) => !p.title.includes(x.replace(/\. enbrioia$/, '')));
    belRaw.push({ id: p.id, title: [p.title, ...sub].join(' · '), raw, why, topics: topics.length ? topics : [...count.keys()].sort((a, b) => a - b) });
  }
  const belMax = Math.max(...belRaw.map((x) => x.raw));
  for (const b of belRaw)
    out.push({ id: `bel:${b.id}`, kind: 'bel', ref: b.id, title: b.title, name: b.title, source: 'Belortzioa', topics: b.topics, score: Math.max(0, b.raw / belMax), why: b.why, sections: use.bel.get(b.id) ?? [] });

  // Spread the top over the topics and both kinds: each image already placed from the same topics (and the same
  // kind) takes a little off the next one's standing, so the first ones are the best of every topic, not twelve
  // figures of one PDF.
  const left = [...out].sort((a, b) => b.score - a.score || a.id.localeCompare(b.id));
  const placed: typeof out = [];
  const seen = new Map<string, number>();
  const keyOf = (x: (typeof out)[number]) => [`t${x.topics.join(',')}`, `k${x.kind}`];
  while (left.length) {
    let best = 0;
    let bestV = -Infinity;
    for (const [i, x] of left.entries()) {
      const [t, k] = keyOf(x);
      const v = x.score - SPREAD_TOPIC * (seen.get(t) ?? 0) - SPREAD_KIND * (seen.get(k) ?? 0);
      if (v > bestV) (bestV = v), (best = i);
    }
    const [x] = left.splice(best, 1);
    for (const k of keyOf(x)) seen.set(k, (seen.get(k) ?? 0) + 1);
    placed.push(x);
  }
  return placed.map((x, i) => ({ ...x, score: Math.round(x.score * 1000) / 1000, tier: i < TIER_1 ? 1 : i < TIER_2 ? 2 : 3 }));
}
