/** Extra close-ups opened from the reader. These aren't new mandatory
 * stages: section 3 in topic 1 is explicitly outside the assessed course.
 * The phase is the moment the reader sees first, not an instruction to play. */
export type DetailKind = 'meiosis' | 'sperm' | 'follicle' | 'exchange';
export type DetailRoute = { kind: DetailKind; phase: number; plate?: number };

export function readingDetail(id: string): DetailRoute | undefined {
  if (id.startsWith('w6/4/p18/')) {
    const n = Number(id.split('/s')[1]);
    if (n >= 1 && n <= 4) return { kind: 'exchange', phase: [3, 1, 2, 4][n - 1] };
  }
  if (!id.startsWith('w1/')) return;
  const hit = /^w1\/(2|3|3\.1|3\.2)\/p(\d+)\/s(\d+)$/.exec(id);
  if (!hit) return;
  const [, section, para, sentence] = hit;
  const p = Number(para), s = Number(sentence);
  const division = (phase: number, plate = 3): DetailRoute => ({ kind: 'meiosis', phase, plate });
  if (section === '2') {
    if (p === 9 && (s === 4 || s === 5)) return division(s === 4 ? 2 : 0);
    if (p === 10) return division(0);
    return;
  }
  if (p < 3) return;
  if (section === '3') return division(s === 2 ? 2 : 0);
  if (section === '3.1') {
    if (p === 3) return division(s <= 3 ? 0 : s === 4 ? 2 : s <= 6 ? 3 : 5, 4);
    if (p === 4) return division(5, 4);
    // Loss of cytoplasm, nuclear compaction and acrosome formation are
    // concurrent changes, not additional meiotic divisions.
    if (p <= 10) return { kind: 'sperm', phase: [0, 3, 2, 1, 4, 4][p - 5], plate: 5 };
    return;
  }
  if (p <= 6 || (p === 9 && s > 1)) return division(0, 6);
  if (p < 16) {
    const phase = p <= 9 ? 0 : p <= 11 ? (s === 2 && p === 11 ? 2 : 1)
      : p <= 13 ? 2 : p === 14 && s < 3 ? s + 2 : 5;
    return { kind: 'follicle', phase };
  }
  if (p === 16) return division(s === 3 ? 1 : 0, 7);
  if (p === 17) return division(s === 1 ? 2 : 3, 7);
  if (p === 18) return division(s === 2 || s === 3 ? 4 : 3, 7);
  if (p === 19 && s === 1) return { kind: 'follicle', phase: 5 };
  if (p === 19) return division(s === 2 ? 2 : s < 5 ? 4 : 5, 7);
  if (p === 20) return division(2, 7);
}
