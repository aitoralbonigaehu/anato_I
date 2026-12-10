// Checks that every step of a topic's «Apunte bisualak» deck has its own picture. On its beat, the plate
// must either change (a part appears, goes, thins, is renamed or gets its name) or light a part the
// step's text names (content/apunteak/named.ts, the same match the slides use to make parts glow). Two
// steps of a slide must not show the same picture. And every structure the text marks ([[k:…]],
// [[<group>:…]], [[x:…]]) should be drawn and named on the plate by then: that last check is a word
// match, so read each finding — a process or a property («era ez simetrikoan», «odol oxigenatua») is fine;
// a structure means the drawing does not show what the text says.
//
//   npx tsx scripts/apunteak/step-check.ts <week> [--strict]
//
// Without --strict only the first two checks fail the run; --strict fails on unnamed structures too.
import { deckOf, deckSchemeOf, stepNotTaught, type DeckSlide } from '@/content/apunteak';
import { markedNames, namedParts, names } from '@/content/apunteak/named';
import { partStateAt } from '@/content/sim-scheme';

const week = Number(process.argv[2]);
const strict = process.argv.includes('--strict');
const deck = deckOf(week);
const def = deckSchemeOf(week);
if (!deck || !def) throw new Error(`no deck or scheme for week ${week}`);

const fails: string[] = [];
const notes: string[] = [];
for (const s of deck.items.filter((i): i is DeckSlide => i.kind === 'slide')) {
  const pictures: { beat: number; stage: string; lit: string }[] = [];
  s.steps.forEach((st, k) => {
    const stage = st.stage ?? s.stage;
    const plate = def.plates.find((p) => p.stage === stage);
    if (!plate) return void fails.push(`${s.id} ${k + 1}: no plate for stage ${stage}`);
    const b = st.beat;
    const where = `${s.id} › ${k + 1} «${st.head}» (beat ${b})`;
    const lit = namedParts(plate, b, st.text).map((p) => p.id).sort().join(',');
    const changes =
      plate.parts.some((p) => p.at === b || p.goneAt === b || p.thinAt === b || p.renamed?.at === b || p.labelFrom === b || p.labelUntil === b - 1 || p.alsoAt?.includes(b)) ||
      !!plate.views?.some((v) => v.at === b) ||
      !!plate.rules?.some((r) => r.at === b); // the rule line under the drawing is part of the picture
    if (k > 0 && !changes && !lit)
      (stepNotTaught(week, st) ? notes : fails).push(`${where}: the picture is the previous one — nothing new is drawn and nothing the text names lights up${stepNotTaught(week, st) ? ' (blue step, folded by default)' : ''}`);
    const twin = pictures.findIndex((p) => p.beat === b && p.stage === stage && p.lit === lit);
    if (twin >= 0) (stepNotTaught(week, st) ? notes : fails).push(`${where}: same picture as step ${twin + 1}${stepNotTaught(week, st) ? ' (blue step, folded by default)' : ''}`);
    pictures.push({ beat: b, stage, lit });
    const drawn = plate.parts
      .filter((p) => partStateAt(p, b).shown)
      .flatMap((p) => [p.label, p.renamed && b >= p.renamed.at ? p.renamed.label : undefined].filter((x): x is string => !!x));
    for (const name of markedNames(st.text)) if (!drawn.some((label) => names(name, label))) notes.push(`${where}: «${name}» is not drawn and named on the plate`);
  });
}
for (const f of fails) console.log(f);
for (const n of notes) console.log(`  ${n}`);
const bad = fails.length + (strict ? notes.length : 0);
console.log(bad ? `${fails.length} steps without their own picture, ${notes.length} names to check in week ${week}` : `week ${week}: every step has its own picture (${notes.length} names to check)`);
process.exit(bad ? 1 : 0);
