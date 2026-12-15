// Flags facts a deck states that its cited notes do not: every number (days, weeks, mm, %, ordinals as
// digits) in a step must appear in the sentences THAT STEP cites; in the lead, «Gakoa» lines, warnings and
// questions, in the sentences the slide cites. A flagged number is either invented (remove it) or its
// sentence is cited elsewhere (cite it here too).
//
//   npx tsx scripts/apunteak/fact-check.ts <week> [--show]   (--show prints the cited sentences under each finding)
//
// Exits 1 on any finding. A number the notes give in words («bi buelta eta erdi») can be flagged: keep it
// only if you can quote the sentence that says it (the report lists each one kept, with its sentence id).
import { deckOf, expandRef, slideRefs, type DeckSlide } from '@/content/apunteak';
import { readFileSync } from 'node:fs';

const week = Number(process.argv[2]);
const show = process.argv.includes('--show');
const deck = deckOf(week);
if (!deck) throw new Error(`no deck for week ${week}`);
const src = readFileSync(`content/notes-text/w${week}.ts`, 'utf8');
const blocks: { section: string; sentences: { id: string; parts: { text: string }[] }[] }[] = JSON.parse(src.slice(src.indexOf('= [') + 2, src.lastIndexOf('];') + 1));
const text = new Map(blocks.flatMap((b) => b.sentences.map((s) => [s.id, s.parts.map((p) => p.text).join('')] as const)));
const norm = (t: string) =>
  t
    .replace(/\[\[[a-z]+:/g, '')
    .replace(/\]\]/g, '')
    .replace(/(atal\p{L}*) \((\d+(?:\.\d+)*)\)/gu, '$2 $1'); // «atalean (3.4)» is a pointer like «3.4 atalean»
const sections = new Set(blocks.map((b) => b.section));
/**
 * Numbers in a text, except pointers to a section of the notes that exists («3.1 atalean»). A fraction's
 * parts come as «2/3» (checked as one, against «2/3», «⅔» or «bi heren»).
 */
const nums = (t: string) =>
  [...norm(t).matchAll(/\d+\/\d+|\d+(?:[.,]\d+)?(\.? atal)?/g)]
    .filter((m) => !(m[1] && sections.has(m[0].replace(/\.? atal$/, ''))))
    .map((m) => m[0].replace(/\.? atal$/, '').replace(',', '.'));
/** Small numbers the notes often spell out: cardinal and ordinal stems. */
const WORDS: Record<string, string[]> = {
  '1': ['bat', 'lehen'], '2': ['bi', 'bina', 'bigarren', 'biak', 'bikote'], '3': ['hiru', 'hirugarren'], '4': ['lau', 'laugarren'],
  '5': ['bost', 'bosgarren'], '6': ['sei', 'seigarren'], '7': ['zazpi'], '8': ['zortzi'], '9': ['bederatzi'], '10': ['hamar'],
};
const VULGAR: Record<string, string> = { '½': '1/2', '⅓': '1/3', '⅔': '2/3', '¼': '1/4', '¾': '3/4', '⅕': '1/5', '⅖': '2/5', '⅗': '3/5', '⅘': '4/5' };
/** «heren», «laurden», «bosten», «zortziren»: the notes' words for thirds, quarters, fifths and eighths. */
const PART: Record<string, string> = { '2': 'erdi', '3': 'heren', '4': 'laurden', '5': 'bosten', '8': 'zortziren' };
const said = (corpus: string, n: string) =>
  new RegExp(`(^|[^\\d])${n.replace('.', '\\.')}([^\\d]|$)`).test(corpus) ||
  (WORDS[n] ?? []).some((w) => new RegExp(`(^|[^a-zà-ÿ])${w}`, 'i').test(corpus));
const has = (refs: string[], n: string) => {
  const corpus = refs
    .flatMap(expandRef)
    .map((id) => text.get(id) ?? '')
    .join(' ')
    .replace(/[½⅓⅔¼¾⅕⅖⅗⅘]/g, (c) => ` ${VULGAR[c]} `)
    .replace(/,/g, '.');
  if (n.includes('/')) {
    if (corpus.includes(n)) return true;
    const [num, den] = n.split('/');
    return !!PART[den] && new RegExp(PART[den], 'i').test(corpus) && (num === '1' || said(corpus, num));
  }
  if (said(corpus, n)) return true;
  // «2.5» said as «bi … eta erdi»
  const half = /^(\d+)\.5$/.exec(n);
  return !!half && said(corpus, half[1]) && /eta erdi/i.test(corpus);
};
const out: string[] = [];
for (const s of deck.items.filter((i): i is DeckSlide => i.kind === 'slide')) {
  const all = slideRefs(s);
  const cite = (refs: string[]) => (show ? '\n' + refs.flatMap(expandRef).map((id) => `    ${id}: ${text.get(id)}`).join('\n') : '');
  for (const st of s.steps) for (const n of nums(st.text)) if (!has(st.notes, n)) out.push(`${s.id} › «${st.head}»: ${n} not in the sentences this step cites${show ? `\n  «${norm(st.text)}»` : ''}${cite(st.notes)}`);
  for (const t of [s.lead, ...s.exam, ...s.ask.flat(), ...(s.warn ?? []).map((w) => w.text)])
    for (const n of nums(t)) if (!has(all, n)) out.push(`${s.id}: ${n} not in any sentence this slide cites («${norm(t).slice(0, show ? 400 : 60)}…»)`);
}
for (const o of out) console.log(o);
console.log(out.length ? `${out.length} unsupported numbers in week ${week}` : `week ${week}: every number is in its notes`);
process.exit(out.length ? 1 : 0);
