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
