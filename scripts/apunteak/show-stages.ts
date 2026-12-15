// Prints a topic's simulator stages with each beat's index, the notes it cites and its idea: the beats a
// deck's steps and a scheme's plate parts sync with.   npx tsx scripts/apunteak/show-stages.ts <week>
import { getWeek } from '@/content/registry';
const week = Number(process.argv[2]);
const w = getWeek(week)!;
for (const s of w.stages) {
  console.log(`\n## ${s.id} — ${s.title} (${s.day}) views: ${s.views.map((v) => v.id).join(',')}`);
  s.beats.forEach((b, i) => console.log(`  ${i}: [${(b.notes ?? []).join(' ')}] ${b.idea}`));
}
