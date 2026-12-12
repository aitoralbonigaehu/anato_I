import type { Deck } from './types';
import type { StudyGuide } from './guide-types';
import { courseGuides } from './guide-course';
import { authoredGuides } from './guide-authored';

/** Reorder whole slides on the server. Steps, links, citations and saved marks keep their original IDs. */
export function planStudy(deck: Deck): { deck: Deck; guide: StudyGuide } {
  const guide = authoredGuides[deck.week] ?? courseGuides[deck.week];
  const items = [...deck.items];
  for (const [slide, before] of guide.moves ?? []) {
    const from = items.findIndex(item => item.id === slide);
    const to = items.findIndex(item => item.id === before);
    if (from < 0 || to < 0 || from === to) continue;
    const [item] = items.splice(from, 1);
    items.splice(from < to ? to - 1 : to, 0, item);
  }
  return { deck: { ...deck, items }, guide };
}
