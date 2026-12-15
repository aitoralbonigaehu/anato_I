import { expect, test } from 'vitest';
import index from '@/content/course-figures-index.json';
import { coursePageTitle, indexedCourseSections, pageTopics } from '@/lib/course-doc-topics';

test('the two figure viewers can filter every PDF figure by exactly one section without changing page ids', () => {
  const sections = indexedCourseSections(index);
  const names = new Map([
    [15, 'Sistema urogenitala'], [16, 'Sistema urogenitala'],
    [17, 'Burua eta lepoa'], [18, 'Burua eta lepoa'],
    [19, 'Nerbio-sistema'], [20, 'Nerbio-sistema'],
    [21, 'Belarria'], [22, 'Begia'],
  ]);
  expect(sections.filter(s => s.file === 'hautaketa-15').map(s => s.title)).toEqual([
    'Sistema urogenitala', 'Burua eta lepoa', 'Begia', 'Belarria', 'Nerbio-sistema',
  ]);
  for (const f of index.figures) {
    const pdf = index.docs[f.doc];
    const matches = sections.filter(s => s.file === pdf.file && f.p >= s.firstPage && f.p <= s.lastPage);
    expect(matches, f.id).toHaveLength(1);
    expect(`${matches[0].file}-${f.p}`).toBe(f.page);
    expect(matches[0].title).toBe(coursePageTitle(f.page, pdf.title));
    if (pdf.file !== 'hautaketa-15') expect(matches[0].title).toBe(pdf.title);
    else for (const topic of pageTopics(f.page)) expect(matches[0].title, f.id).toBe(names.get(topic));
  }
});
