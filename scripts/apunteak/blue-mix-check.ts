/**
 * Flags steps whose cited sentences mix taught (black) and not-taught (blue) text:
 *  - a folded step (≥0.6 blue on average) that hides a black sentence (share < 0.3);
 *  - a visible step that cites a fully blue sentence (share ≥ 0.9) — the test asks for [[u:]] there,
 *    but a whole blue sentence usually reads better as its own folded step.
 * Usage: npx tsx scripts/apunteak/blue-mix-check.ts <week>
 */
import { deckOf, blueShare, isNotTaught, expandRef } from '@/content/apunteak';

const week = Number(process.argv[2]);
const deck = deckOf(week);
let n = 0;
for (const s of deck?.items ?? []) {
  if (s.kind !== 'slide') continue;
  s.steps.forEach((st, k) => {
    const ids = st.notes.flatMap(expandRef);
    const shares = ids.map((id) => [id, blueShare(week, id)] as const);
    const folded = isNotTaught(week, st.notes);
    const black = shares.filter(([, b]) => b < 0.3);
    const part = shares.filter(([, b]) => b >= 0.3 && b < 0.9);
    const blue = shares.filter(([, b]) => b >= 0.9);
    const where = `${s.id} › ${k + 1} «${st.head}»`;
    if (folded && part.length) { n++; console.log(`${where}: FOLDED, partly black ${part.map(([i, b]) => `${i} (${b.toFixed(2)})`).join(", ")} — check the black words in the PDF`); }
    if (folded && black.length) { n++; console.log(`${where}: FOLDED but cites black ${black.map(([i]) => i).join(', ')}`); }
    if (!folded && blue.length && black.length) { n++; console.log(`${where}: visible, mixes blue ${blue.map(([i]) => i).join(', ')} with black`); }
  });
}
console.log(n ? `${n} mixed steps in week ${week}` : `week ${week}: no mixed steps`);
