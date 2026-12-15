/**
 * Builds the data of content/belortzioak-links.json: for every structure named in the Belortzioak figures (one entry per
 * `sameKey`), the notes sentences that name it, the registry structure it is (definition, where, origin, fate,
 * pitfall, related) and the first simulator stage that shows it. The by-structure study view reads it lazily.
 *
 * tests/belortzioak-links.test.ts regenerates the file (it needs the full registry, which only vitest can load:
 * the scenes import CSS modules). Run `npx vitest run tests/belortzioak-links` after changing the figures, the
 * notes or the registry; it writes the new file and fails once.
 */
import { BEL_ITEMS, normalizeName, sameKey } from '@/content/belortzioak';
import { allBlue, notesOf, sentenceAnchors, sentenceText } from '@/content/notes-text';
import { appearances, structures, weeks } from '@/content/registry';
import { topicNo } from '@/content/topic-no';
import { NOTES, sectionLabel } from '@/content/notes';
import { linkKeys, notesPattern, structKey, type BelLinks } from '@/lib/belortzioak-structures';

export function buildBelLinks(): Record<string, BelLinks> {
const keys = linkKeys(BEL_ITEMS);
/** Words too general to find a structure by when the whole name is not in the notes. */
const STOP = new Set(['eskuineko', 'ezkerreko', 'goiko', 'beheko', 'aurreko', 'atzeko', 'kanpoko', 'barneko', 'tarteko', 'eremua', 'atala', 'goragunea', 'arteria', 'arteriak', 'zaina', 'zainak', 'nerbio', 'nerbioa', 'hezurra', 'muskulua', 'eta']);

// ---- registry match: the structure's name or one of its other names, singular or plural ----------------
const byName = new Map<string, string>();
const variants = (k: string) => [k, k.replace(/k$/, ''), k.replace(/ak$/, 'a'), `${k}k`];
for (const s of structures.values())
  for (const n of [s.name, ...(s.aka ?? [])])
    for (const v of variants(structKey(n))) if (!byName.has(v)) byName.set(v, s.id);

// ---- notes sentences, normalised once ------------------------------------------------------------------
interface Sent { week: number; section: string; id: string; text: string; norm: string; head: boolean; bold: string }
const sents: Sent[] = [];
for (const w of weeks) {
  for (const b of notesOf(w.week)) {
    if (b.kind === 'title' || b.kind === 'toc') continue;
    for (const s of b.sentences) {
      if (allBlue(s)) continue;
      const text = sentenceText(s).replace(/​/g, '').replace(/\s+/g, ' ').trim();
      if (text.length < 8) continue;
      sents.push({
        week: w.week, section: b.section, id: s.id, text, norm: normalizeName(text),
        head: b.kind === 'h1' || b.kind === 'h2',
        bold: normalizeName(s.parts.filter((p) => p.b).map((p) => p.text).join(' ')),
      });
    }
  }
}

const sectionTitle = (week: number, section: string) => {
  const c = (NOTES[week] ?? []).find((x) => x.n === section || x.n.split(/[–-]/)[0] === section);
  return c ? sectionLabel(c) : `${section}.`;
};
const clip = (t: string, re: RegExp) => {
  if (t.length <= 240) return t;
  const m = re.exec(normalizeName(t));
  // the normalised and the original text differ only in punctuation and spacing: start near the match
  const at = m ? Math.max(0, Math.round((m.index / Math.max(1, normalizeName(t).length)) * t.length) - 90) : 0;
  const cut = t.slice(at, at + 240);
  return `${at > 0 ? '…' : ''}${cut.replace(/\s\S*$/, '')}…`;
};

const out: Record<string, BelLinks> = {};
for (const [key, name] of keys) {
  const id = byName.get(key) ?? variants(key).map((v) => byName.get(v)).find(Boolean);
  const reg = id ? structures.get(id) : undefined;
  // the figure's name, then the atlas's names for it; failing those, every word of the name in one sentence
  const phrases = [...new Set([key, sameKey(name), ...(reg ? [reg.name, ...(reg.aka ?? [])].map(sameKey) : [])])].filter(Boolean);
  const phraseRe = new RegExp(phrases.map(notesPattern).join('|'));
  let re = phraseRe;
  let hits = sents.filter((s) => re.test(s.norm));
  let loose = false;
  if (!hits.length) {
    const words = key.split(' ').filter((w) => w.length >= 4 && !STOP.has(w));
    if (words.length >= 2) {
      const res = words.map((w) => new RegExp(`\\b${w.length >= 5 ? w.replace(/(ak|a|k|oa|ea)$/, '') : w}[a-z]{0,9}\\b`));
      hits = sents.filter((s) => res.every((r) => r.test(s.norm)));
      re = res[res.length - 1];
      loose = hits.length > 0;
    }
  }
  // the topics that talk about it most, then the best sentences there: headings and bold first, short ones
  const perWeek = new Map<number, number>();
  for (const h of hits) perWeek.set(h.week, (perWeek.get(h.week) ?? 0) + (h.head ? 3 : 1));
  const topWeeks = [...perWeek].sort((a, b) => b[1] - a[1] || a[0] - b[0]).slice(0, 3).map(([w]) => w);
  const score = (s: Sent) => (s.head ? 4 : 0) + (re.test(s.bold) ? 3 : 0) + (s.text.length < 200 ? 1 : 0);
  const notes: BelLinks['notes'] = [];
  const seenSection = new Set<string>();
  for (const w of topWeeks) {
    const best = hits.filter((h) => h.week === w && !h.head).sort((a, b) => score(b) - score(a));
    for (const h of best) {
      const sec = `${w}/${h.section}`;
      if (seenSection.has(sec)) continue;
      seenSection.add(sec);
      const anchor = sentenceAnchors.get(h.id)?.[0];
      notes.push({ topic: topicNo(w), week: w, section: h.section, title: sectionTitle(w, h.section), text: clip(h.text, re), stage: anchor?.stageId });
      if (notes.filter((n) => n.week === w).length >= 2 || notes.length >= 4) break;
    }
    if (notes.length >= 4) break;
  }
  const s = reg;
  const first = id ? appearances.get(id)?.[0] : undefined;
  out[key] = {
    name,
    mentions: hits.length,
    ...(loose ? { loose: true } : {}),
    topics: [...perWeek.keys()].sort((a, b) => a - b).map((w) => topicNo(w)).filter((t, i, a) => a.indexOf(t) === i),
    notes,
    ...(s ? {
      id: s.id,
      atlas: {
        definition: s.definition, location: s.location, origin: s.origin, fate: s.fate, caution: s.caution,
        related: (s.related ?? []).map((r) => structures.get(r)?.name).filter((x): x is string => !!x).slice(0, 6),
      },
      ...(first ? { stage: { week: first.week.week, topic: topicNo(first.week.week), id: first.stage.id, title: first.stage.title } } : {}),
    } : {}),
  };
}

return out;
}
