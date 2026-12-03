/**
 * Builds content/topic-figure-map.json: for each topic from 15 on, every section of the notes with
 *  - its key theory (the topic's "funtsezkoa" sentences, lib/klasea/importance; the first sentences otherwise),
 *  - the structures the section names, most named first (registry structures and Belortzioak structures, one
 *    identity each, a short name inside a longer one dropped),
 *  - the course PDF figures that show those structures (content/course-figures-index.json; the topic's own PDFs
 *    weigh double; one card per drawing),
 *  - the Belortzioak figures where those structures are pointed at.
 * The topic figure map page (components/shell/TopicFigureMap.tsx) reads it: picking a structure lights it in
 * every figure of the section at once.
 *
 * tests/topic-figure-map.test.ts regenerates the file (the registry loads only under vitest).
 */
import { BEL_ITEMS, normalizeName, sameKey } from '@/content/belortzioak';
import { allBlue, firstAnchorInSection, notesOf, sentenceAnchors, sentenceText } from '@/content/notes-text';
import { getWeek, structures } from '@/content/registry';
import { topicNo } from '@/content/topic-no';
import { computeImportance } from '@/lib/klasea/importance';
import { NOTES } from '@/content/notes';
import { buildStructures, notesPattern, structKey, type BelLinks } from '@/lib/belortzioak-structures';
import linksJson from '@/content/belortzioak-links.json';
import figJson from '@/content/course-figures-index.json';
import { DOC_TOPICS } from '@/lib/course-doc-topics';

export const MAP_WEEKS = [15, 16, 17, 18, 19, 20, 21, 22];


export interface MapEntity {
  /** Display name. */
  n: string;
  /** Belortzioak structure key. */
  k?: string;
  /** Registry structure id. */
  id?: string;
  /** Regular expression source over normalised text that finds it (labels, sentences). */
  re: string;
  /**
   * For a structure no course figure names: the figure labels that show it under its main word ("Hioide hezurra"
   * for "hioidearen gorputza"), as a regular expression over normalised label text.
   */
  rel?: string;
}
export interface MapSection {
  n: string;
  title: string;
  depth: number;
  stage?: string;
  theory: { id: string; text: string; core: boolean; stage?: string }[];
  /** Index into the topic's entities, with how many sentences name it. */
  ents: { e: number; c: number }[];
  pdf: string[];
  bel: { plate: string; item: string; e: number }[];
  /** The section's own text names nothing a figure shows: these figures are its parent section's (`from`). */
  from?: string;
}
export interface MapTopic {
  week: number;
  topic: number;
  title: string;
  entities: MapEntity[];
  sections: MapSection[];
}

const links = linksJson as unknown as Record<string, BelLinks>;
interface Fig { id: string; page: string; doc: number; names: { n: string; k?: string; id?: string }[]; copies: string[] }
const FIGS = (figJson as { docs: { title: string; file: string | null }[]; figures: Fig[] }).figures;
const DOCS = (figJson as { docs: { title: string; file: string | null }[] }).docs;
const FIG = new Map(FIGS.map((f) => [f.id, f]));
const THIS_YEAR = DOCS.findIndex((x) => x.title.includes('2026'));
const lead = (f: Fig) => [f, ...f.copies.map((c) => FIG.get(c)!)].sort((a, b) => Number(b.doc === THIS_YEAR) - Number(a.doc === THIS_YEAR) || a.doc - b.doc)[0];
const docTopics = (doc: number) => DOC_TOPICS[DOCS[doc].file ?? String(doc + 1)] ?? [];

const GENERAL = new Set([
  'nerbioa', 'gongoila', 'dortsala', 'bentrala', 'erraiak', 'mesoa', 'hezurra', 'arteria', 'muskulua', 'zelulak', 'hodia', 'atala',
  'eremua', 'geruza', 'mintza', 'barrunbea', 'epitelioa', 'lotailua', 'kortexa', 'kupula',
  // directions are not structures
  'kraneala', 'kaudala', 'zefalikoa', 'mediala', 'laterala', 'proximala', 'distala', 'dortsal', 'bentral',
]);
/** A name worth finding a structure by: two words or more, or one long word that is not a general one. */
const telling = (name: string) => {
  const k = normalizeName(name.replace(/\(.*?\)/g, ''));
  return !GENERAL.has(k) && (k.includes(' ') || k.length >= 6);
};

/** Every structure that can be named: Belortzioak structures (with their registry id when known), then the
 * registry structures not among them. One identity per thing. */
function entities(): { ent: MapEntity; pats: RegExp[] }[] {
  const out: { ent: MapEntity; pats: RegExp[] }[] = [];
  const byId = new Set<string>();
  for (const [k, v] of Object.entries(links)) {
    const s = v.id ? structures.get(v.id) : undefined;
    const names = [k, ...(s ? [s.name, ...(s.aka ?? [])].filter(telling).map(sameKey) : [])].filter(Boolean);
    const src = [...new Set(names)].map(notesPattern).join('|');
    out.push({ ent: { n: v.name, k, ...(v.id ? { id: v.id } : {}), re: src }, pats: [new RegExp(src)] });
    if (v.id) byId.add(v.id);
  }
  // a registry structure that is a Belortzioak one under the same name joins it (one identity)
  const compact = (n: string) => structKey(n).replace(/ /g, '');
  const byKey = new Map(out.map((o) => [compact(o.ent.n), o]));
  for (const s of structures.values()) {
    if (byId.has(s.id)) continue;
    const twin = byKey.get(compact(s.name));
    if (twin) {
      if (!twin.ent.id) twin.ent.id = s.id;
      continue;
    }
    const names = [...new Set([s.name, ...(s.aka ?? [])].filter(telling).map(sameKey))];
    if (!names.length) continue;
    const src = names.map(notesPattern).join('|');
    const o = { ent: { n: s.name, id: s.id, re: src }, pats: [new RegExp(src)] };
    out.push(o);
    byKey.set(compact(s.name), o);
  }
  // cut planes are ways of looking, not structures
  return out.filter(({ ent }) => telling(ent.n) && !/^plano\b/i.test(ent.n));
}

const same = (a: { k?: string; id?: string }, b: { k?: string; id?: string }) => (!!a.k && a.k === b.k) || (!!a.id && a.id === b.id);

/** Words that name a kind of tissue or a part of a whole, not which structure: "hioide hezurra" and "hioidearen
 * gorputza" both come down to "hioide". Positions, ordinals and sizes stay telling ("erdiko" vs "aurreko" hestea). */
const PLAIN = new Set([
  'nerbio', 'hezur', 'kartilago', 'muskulu', 'arteria', 'guruin', 'gorputz', 'adar', 'nagusi', 'atal', 'zati', 'ezkata',
  'nerbioa', 'hezurra', 'kartilagoa', 'muskulua', 'guruina', 'gorputza', 'adarra', 'nagusia', 'atala', 'zatia',
]);
const CASE = /(arentzat|arekin|aren|arena|etatik|etako|etara|ekiko|arteko|ekin|entzat|etan|ean|eko|ako|ren|tik|ari|ak|ek|en|ko|ra|a|k|n)$/;
/** The one telling word of a name, stemmed, when it has exactly one: "hioidearen gorputza" and "hioide hezurra"
 * both come down to "hioide"; "prozesu maxilarra" and "goiko maxilarra" do not meet ("prozesu" is kept). */
function coreWord(name: string): string | undefined {
  const words = normalizeName(name.replace(/\(.*?\)/g, ''))
    .split(/[ -]+/)
    .filter(Boolean)
    .map((w) => ({ w, st: w.replace(CASE, '') }))
    .filter(({ w, st }) => !PLAIN.has(w) && !PLAIN.has(st));
  return words.length === 1 && words[0].st.length >= 5 ? words[0].st : undefined;
}

export function buildTopicFigureMap(): Record<number, MapTopic> {
  const all = entities();
  // a structure no figure names by itself: the figure names that come down to the same one word stand for it
  // ("Hioide hezurra" for "hioidearen gorputza"), never a figure name with another telling word in it
  const named = new Set(FIGS.flatMap((f) => f.names.flatMap((n) => [n.k && `k:${n.k}`, n.id && `i:${n.id}`].filter(Boolean) as string[])));
  const byCore = new Map<string, Set<string>>();
  for (const f of FIGS)
    for (const n of f.names) {
      const c = coreWord(n.n);
      if (c) byCore.set(c, (byCore.get(c) ?? new Set()).add(sameKey(n.n.replace(/\(.*?\)/g, ''))));
    }
  for (const { ent } of all) {
    if ((ent.k && named.has(`k:${ent.k}`)) || (ent.id && named.has(`i:${ent.id}`))) continue;
    const c = coreWord(ent.n);
    const names = c ? byCore.get(c) : undefined;
    if (names?.size) ent.rel = [...names].map(notesPattern).join('|');
  }
  const belStructs = new Map(buildStructures(BEL_ITEMS).map((s) => [s.key, s]));
  const out: Record<number, MapTopic> = {};

  for (const wk of MAP_WEEKS) {
    const week = getWeek(wk);
    if (!week) continue;
    const topic = topicNo(wk);
    const imp = computeImportance(week);
    const blocks = notesOf(wk);
    const used: MapEntity[] = [];
    const idx = (e: MapEntity) => {
      let i = used.indexOf(e);
      if (i < 0) i = used.push(e) - 1;
      return i;
    };

    // sections in reading order, from the headings
    const order: { n: string; title: string; depth: number }[] = [];
    for (const b of blocks)
      if ((b.kind === 'h1' || b.kind === 'h2') && b.section !== 'intro' && !order.some((o) => o.n === b.section)) {
        const title = b.sentences.map(sentenceText).join(' ').replace(/​/g, '').replace(/^\s*[\d.]+\s*/, '').trim();
        // the notes index's title where it has one (some headings in the PDF run on into a remark)
        const curated = (NOTES[wk] ?? []).find((c) => c.n === b.section)?.title;
        order.push({ n: b.section, title: curated ?? title, depth: b.section.split('.').length - 1 });
      }

    const sections: MapSection[] = [];
    for (const sec of order) {
      const body = blocks.filter((b) => b.section === sec.n && (b.kind === 'p' || b.kind === 'li' || b.kind === 'caption'));
      const sents = body.flatMap((b) => b.sentences).filter((s) => !allBlue(s)).map((s) => ({ id: s.id, text: sentenceText(s).replace(/​/g, '').replace(/\s+/g, ' ').trim() })).filter((s) => /\p{L}{3}/u.test(s.text));
      if (!sents.length) continue;

      // structures named (the heading counts too), a name inside a longer one in the same sentence not counted
      const count = new Map<MapEntity, number>();
      for (const s of [{ text: sec.title }, ...sents]) {
        const norm = normalizeName(s.text);
        const hits = all.filter(({ pats }) => pats.some((p) => p.test(norm))).map(({ ent }) => ent);
        const keep = hits.filter((e) => !hits.some((o) => o !== e && normalizeName(o.n).length > normalizeName(e.n).length && normalizeName(o.n).includes(normalizeName(e.n))));
        for (const e of keep) count.set(e, (count.get(e) ?? 0) + 1);
      }
      const ents = [...count].sort((a, b) => b[1] - a[1]).slice(0, 16);

      // theory: the core sentences of the section, else its first ones
      const core = sents.filter((s) => imp.get(s.id)?.tier === 'funtsezkoa');
      const pick = (core.length ? core : sents.slice(0, 3)).slice(0, 7);
      const theory = pick.map((s) => ({ id: s.id, text: s.text, core: core.includes(s), ...(sentenceAnchors.get(s.id)?.[0] ? { stage: sentenceAnchors.get(s.id)![0].stageId } : {}) }));

      // PDF figures: how many of the section's structures each names (weighted), the topic's own PDFs double
      const scored = new Map<string, number>();
      for (const f of FIGS) {
        const l = lead(f);
        let sc = 0;
        for (const [e, c] of ents) {
          if (f.names.some((n) => same(n, e))) sc += 1 + Math.min(c, 3) * 0.3;
          else if (e.rel && f.names.some((n) => new RegExp(e.rel!).test(normalizeName(n.n.replace(/\(.*?\)/g, ''))))) sc += 0.7 + Math.min(c, 3) * 0.2;
        }
        if (!sc) continue;
        if ([f, ...f.copies.map((c) => FIG.get(c)!)].some((x) => docTopics(x.doc).includes(topic))) sc *= 2;
        scored.set(l.id, Math.max(scored.get(l.id) ?? 0, sc));
      }
      const pdf = [...scored].filter(([, s]) => s >= 2.6).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([id]) => id);

      // Belortzioak figures: the copies of the section's structures, most named first, one per figure and structure
      const bel: MapSection['bel'] = [];
      for (const [e] of ents) {
        if (!e.k) continue;
        const st = belStructs.get(structKey(e.n)) ?? belStructs.get(e.k);
        for (const cp of st?.copies ?? []) if (bel.length < 8 && !bel.some((b) => b.plate === cp.plate.id && b.e === idx(e))) bel.push({ plate: cp.plate.id, item: cp.item.key, e: idx(e) });
      }

      sections.push({
        n: sec.n,
        title: sec.title,
        depth: sec.depth,
        ...(firstAnchorInSection(wk, sec.n) ? { stage: firstAnchorInSection(wk, sec.n)!.stageId } : {}),
        theory,
        ents: ents.map(([e, c]) => ({ e: idx(e), c })),
        pdf,
        bel,
      });
    }
    // a section whose text names nothing a figure shows takes its parent section's figures (and structures),
    // else the nearest section's before it, else after it (a short section between two longer ones)
    const own = sections.filter((x) => x.pdf.length + x.bel.length);
    for (const [i, s] of sections.entries()) {
      if (s.pdf.length + s.bel.length) continue;
      const parts = s.n.split('.');
      const parent = parts
        .map((_, j) => parts.slice(0, parts.length - 1 - j).join('.'))
        .map((n) => own.find((p) => p.n === n))
        .find(Boolean);
      const near = parent ?? [...sections.slice(0, i)].reverse().find((p) => own.includes(p)) ?? sections.slice(i + 1).find((p) => own.includes(p));
      if (!near) continue;
      s.pdf = near.pdf;
      s.bel = near.bel;
      s.from = near.n;
      for (const pe of near.ents) if (!s.ents.some((x) => x.e === pe.e) && s.ents.length < 16) s.ents.push({ e: pe.e, c: 0 });
    }
    out[wk] = { week: wk, topic, title: week.title, entities: used, sections };
  }
  return out;
}
