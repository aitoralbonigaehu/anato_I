import { notesOf } from '@/content/notes-text';
const [w, re] = [Number(process.argv[2]), new RegExp(process.argv[3], 'i')];
for (const b of notesOf(w)) for (const s of b.sentences) { const t = s.parts.filter(p => !p.u).map(p => p.text).join(''); if (re.test(t)) console.log(s.id, t.slice(0, 200)); }
