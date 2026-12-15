// Checks every plate of a topic's «Apunte bisualak» scheme, beat by beat, for the faults a screenshot
// shows too late: two names in one gutter overlapping, a name running off the top (under the view's
// words) or the bottom, and a single word too long for its gutter (it would be cut at the frame's edge).
//
//   npx tsx scripts/apunteak/label-check.ts <week>
//
// Prints one line per fault and exits 1 if there is any. Same geometry as EskemaPlate (11-unit lines,
// names wrapped at 17 characters, subs at 20, at most 3 lines each).
import { deckSchemeOf } from '@/content/apunteak';
import { partStateAt } from '@/content/sim-scheme';
import { getWeek } from '@/content/registry';

const GUTTER = 17;
const wrap = (text: string, max: number) => {
  const out: string[] = [];
  let line = '';
  for (const w of text.split(' ')) {
    if (line && (line + ' ' + w).length > max) {
      out.push(line);
      line = w;
    } else line = line ? `${line} ${w}` : w;
  }
  if (line) out.push(line);
  return out;
};
const week = Number(process.argv[2]);
const def = deckSchemeOf(week);
if (!def) throw new Error(`no scheme for week ${week}`);
const w = getWeek(week)!;
const faults = new Set<string>();
for (const pl of def.plates) {
  const n = w.stages.find((s) => s.id === pl.stage)?.beats.length ?? 0;
  for (let b = 0; b < n; b++) {
    const boxes = pl.parts.flatMap((p) => {
      const st = partStateAt(p, b);
      if (!st.label || !p.labelAt) return [];
      const [x, y] = p.labelAt;
      const side = x < 150 ? 'L' : x > 150 ? 'R' : 'M';
      const lw = side === 'M' ? 26 : GUTTER;
      for (const word of [st.label, st.sub ?? ''].join(' ').split(' ')) if (word.length > (side === 'M' ? 30 : GUTTER + 3)) faults.add(`${pl.stage}/${p.id}: word «${word}» too long for the gutter (break it: «aurikulu- bentrikularra»)`);
      const nameLines = wrap(st.label, lw).length;
      const subLines = st.sub ? wrap(st.sub, side === 'M' ? 30 : GUTTER + 3).length : 0;
      if (nameLines > 3) faults.add(`${pl.stage}/${p.id}: the name needs ${nameLines} lines and the plate cuts it at 3 — reword it shorter, keeping the structure's name whole`);
      if (subLines > 3) faults.add(`${pl.stage}/${p.id}: the sub needs ${subLines} lines and is cut at 3 — shorten it`);
      const lines = Math.min(3, nameLines) + Math.min(3, subLines);
      const top = y - ((lines - 1) * 11) / 2 - 7;
      return [{ id: p.id, side, top, bot: top + lines * 11 + 1, name: st.label.toLowerCase() }];
    });
    const seen = new Map<string, string>();
    for (const a of boxes) {
      if (seen.has(a.name)) faults.add(`${pl.stage}: «${a.name}» is written twice («${seen.get(a.name)}», «${a.id}») (beat ${b}) — end the old one with labelUntil`);
      seen.set(a.name, a.id);
      if (a.top < 0) faults.add(`${pl.stage}/${a.id}: runs above the frame into the view words (beat ${b})`);
      if (a.bot > 190) faults.add(`${pl.stage}/${a.id}: runs off the bottom (beat ${b})`);
      for (const c of boxes) if (a.id < c.id && a.side === c.side && a.side !== 'M' && a.top < c.bot && c.top < a.bot) faults.add(`${pl.stage}: «${a.id}» and «${c.id}» overlap (beat ${b})`);
    }
  }
}
// The words printed around a plate say where things are, never what they are («anpulua / makula» is not a side).
const SIDE_WORD = /eskuin|ezker|aurre|atze|goi|behe|burua|buztan|kanpo|barru|erdi|bizkar|sabel|kraneal|kaudal|zefal|dortsal|bentral|medial|lateral|trenkada|azal|sakon|ahoa|sudurra/i;
for (const pl of def.plates)
  for (const v of [pl.view, ...(pl.views ?? []).map((x) => x.view)])
    for (const word of [v?.top, v?.left, v?.right]) if (word && !SIDE_WORD.test(word)) faults.add(`${pl.stage}: view word «${word}» is not an orientation (say what lies on that side: eskuina, aurrea, goian…)`);
// Eskema mode: a node without a registry structure shows as a row that lights nothing in the 3D.
const unlinked = def.nodes.filter((n) => !n.structureId);
if (unlinked.length) console.log(`note: ${unlinked.length}/${def.nodes.length} nodes without structureId: ${unlinked.map((n) => n.id).join(', ')}`);
for (const f of faults) console.log(f);
console.log(faults.size ? `${faults.size} label faults in week ${week}` : `week ${week}: labels ok`);
process.exit(faults.size ? 1 : 0);
