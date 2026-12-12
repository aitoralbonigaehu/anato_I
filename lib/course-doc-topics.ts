/**
 * The topics (by number) of the course PDF figures from topic 15 on. Only the course's 2026–27 selection
 * (`hautaketa-15`) is studied there, one PDF for all of them, so the topics go by page.
 */
const SELECTION = 'hautaketa-15';
const PAGE_TOPICS: Record<number, number[]> = {
  1: [15], 2: [15],
  3: [16], 4: [16], 5: [16], 6: [16],
  7: [17], 8: [17, 18], 9: [18],
  10: [22], // begia
  11: [21], 12: [21], // belarria
  13: [19, 20], 14: [19, 20], 15: [19, 20], 16: [19, 20],
};

/** The topics of a page id (`hautaketa-15-7`), none for the PDFs of topics 1–14. */
export function pageTopics(page: string): number[] {
  const at = page.lastIndexOf('-');
  return page.slice(0, at) === SELECTION ? (PAGE_TOPICS[Number(page.slice(at + 1))] ?? []) : [];
}

/** Study sections of the same PDF. Keep the printed page numbers (also used in saved ratings). */
const systems = [
  { title: 'Sistema urogenitala', firstPage: 1, lastPage: 6 },
  { title: 'Burua eta lepoa', firstPage: 7, lastPage: 9 },
  { title: 'Begia', firstPage: 10, lastPage: 10 },
  { title: 'Belarria', firstPage: 11, lastPage: 12 },
  { title: 'Nerbio-sistema', firstPage: 13, lastPage: 16 },
];

export function courseSections(sources: { file: string; title: string; pages: number }[]) {
  return sources.flatMap(source => {
    const sections = source.file === SELECTION
      ? systems
      : [{ title: source.title, firstPage: 1, lastPage: source.pages }];
    return sections.map(section => ({ ...section, file: source.file }));
  });
}

/** The deck index carries page numbers on the figures rather than their parent documents. */
export function indexedCourseSections(index: {
  docs: { file: string; title: string }[];
  figures: { doc: number; p: number }[];
}) {
  const pages = index.docs.map(() => 0);
  for (const { doc, p } of index.figures) pages[doc] = Math.max(pages[doc], p);
  return courseSections(index.docs.map((source, doc) => ({ ...source, pages: pages[doc] })));
}

export function coursePageTitle(page: string, fallback: string) {
  if (!page.startsWith(`${SELECTION}-`)) return fallback;
  const number = Number(page.slice(SELECTION.length + 1));
  return systems.find(s => s.firstPage <= number && number <= s.lastPage)?.title ?? fallback;
}
