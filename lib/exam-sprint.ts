import atlas from '@/content/exam-image-order.json';
import { hitsMinutes, sprint, type Mark } from '@/content/azterketa/sprint';
import { calls, short } from './exam-report';
import { studyTopics } from './exam-study';
import { priorities } from './exam-priorities';
import { photosById } from './exam-photos';
import type { ExamPin } from './exam-locations';

const letters = 'ABCDEF';
// E and F are the two calls of the last course: the nearest evidence.
const recent = 'EF';
const callOf = (id: string) => letters.indexOf(id.replace('#', '')[0]);
const isPhoto = (id: string) => id.startsWith('#');

/** What the chips beside a line say: last year's two calls, earlier calls, bank count, this year's partial. */
export function tags(mark: Mark) {
  const refs = mark.refs ?? [];
  const last = [4, 5].flatMap(index => {
    const ids = refs.filter(id => callOf(id) === index);
    if (!ids.length) return [];
    const photo = ids.every(isPhoto);
    return [{ index, photo, label: short[index] + (photo ? ' · irudia' : ''), title: calls[index] + ' · ' + ids.map(id => id.replace('#', 'irudia ')).join(', ') }];
  });
  const earlier = [...new Set(refs.map(callOf).filter(index => index >= 0 && index < 4))].sort();
  return {
    last, earlier: earlier.map(index => short[index]),
    bank: mark.n ?? 0, partial: !!mark.p,
    hot: last.length > 0,
    any: refs.length > 0 || !!mark.n || !!mark.p,
  };
}

export type SprintPhoto = { pin: ExamPin; name: string; refs: string[] };

export const sprintTopics = sprint.map(entry => {
  const unit = studyTopics[entry.topic - 1];
  // Questions of the six calls, per call: tests plus structures pointed at in pictures.
  const presence = letters.split('').map((letter, index) => ({
    index, tests: unit.tests.filter(q => q.id[0] === letter).length,
    photos: unit.pictures.filter(row => row.id[0] === letter).length,
  }));
  const asked = unit.tests.filter(q => recent.includes(q.id[0])).map(q => ({
    id: q.id, call: callOf(q.id), question: q.original ?? q.text, answer: q.answer, why: q.why,
  }));
  const pointed = unit.pictures.filter(row => recent.includes(row.id[0])).map(row => ({
    id: row.id, call: callOf(row.id), target: photosById.get(row.id)!.target,
  }));
  const rank = (refs: string[]) => refs.some(id => isPhoto(id) && recent.includes(id[1])) ? 0 : refs.some(isPhoto) ? 1 : 2;
  const seen = new Set<string>();
  const photos: SprintPhoto[] = [...(priorities.get(entry.topic)?.items ?? [])]
    .filter(item => item.pin)
    .sort((a, b) => rank(a.refs) - rank(b.refs) || a.index - b.index)
    .filter(item => !seen.has(item.uid) && !!seen.add(item.uid))
    .slice(0, entry.minutes >= 2.5 ? 4 : 3)
    .map(item => ({ pin: item.pin!, name: item.name, refs: item.refs }));
  return {
    ...entry, title: atlas.titles[entry.topic - 1], heading: unit.theory.heading,
    core: unit.theory.core, trap: unit.theory.trap, presence, asked, pointed, photos,
  };
});
export type SprintUnit = typeof sprintTopics[number];

export const totalMinutes = hitsMinutes + sprint.reduce((sum, t) => sum + t.minutes, 0);
/** Where a steady reader should be after `minutes`: 0 = the opening list, n = topic n, 23 = done. */
export function paceAt(minutes: number) {
  let end = hitsMinutes;
  if (minutes < end) return 0;
  for (const t of sprint) {
    end += t.minutes;
    if (minutes < end) return t.topic;
  }
  return sprint.length + 1;
}
export const minutesLabel = (n: number) => String(n).replace('.', ',') + ' min';
