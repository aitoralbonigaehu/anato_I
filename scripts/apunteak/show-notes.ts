// Prints a topic's notes sentence by sentence, with the ids decks cite and how much of each is blue (not
// taught this year, from content/apunteak/blue-<week>.json; in-sentence blue parts between [[ ]]).
//
//   npx tsx scripts/apunteak/show-notes.ts <week> [id prefix, e.g. w11/2.1]
import { notesOf } from '@/content/notes-text';
import { existsSync, readFileSync } from 'node:fs';

const [week, prefix = ''] = [Number(process.argv[2]), process.argv[3]];
const blueFile = `content/apunteak/blue-${week}.json`;
const blue: Record<string, number> = existsSync(blueFile) ? JSON.parse(readFileSync(blueFile, 'utf8')) : {};
for (const b of notesOf(week))
  for (const s of b.sentences)
    if (s.id.startsWith(prefix)) {
      const share = blue[s.id];
      const tag = share ? ` [urdina ${share}]` : '';
      console.log(`${s.id} (${b.kind})${tag} ${s.parts.map((p) => (p.u ? `[[${p.text}]]` : p.text)).join('')}`);
    }
