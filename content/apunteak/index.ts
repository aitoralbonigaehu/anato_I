import type { Deck, DeckSlide, NotesRef } from './types';
import { DECK_13 } from './w13';
import BLUE_13 from './blue-13.json';

export type { Deck, DeckItem, DeckRecap, DeckSlide, DeckStep, DeckWarning, NotesRef } from './types';

const DECKS: Record<number, Deck> = { 13: DECK_13 };
const BLUE: Record<number, Record<string, number>> = { 13: BLUE_13 };

export const deckOf = (week: number): Deck | null => DECKS[week] ?? null;
export const DECK_WEEKS = Object.keys(DECKS).map(Number);

/** `w13/2.1/p3/s1-s3` → the sentence ids it names. */
export function expandRef(ref: NotesRef): string[] {
  const m = /^(.*\/)s(\d+)(?:-s(\d+))?$/.exec(ref);
  if (!m) return [ref];
  const a = Number(m[2]);
  const b = m[3] ? Number(m[3]) : a;
  return Array.from({ length: b - a + 1 }, (_, i) => `${m[1]}s${a + i}`);
}

/** Every notes sentence a slide cites (lead, steps, warnings), in order, without repeats. */
export function slideRefs(s: DeckSlide): string[] {
  const refs = [...(s.notes ?? []), ...s.steps.flatMap((st) => st.notes), ...(s.warn ?? []).flatMap((w) => w.notes)];
  return [...new Set(refs.flatMap(expandRef))];
}

/** Share (0..1) of a notes sentence set in blue in the original: not mentioned in class this year. */
export const blueShare = (week: number, sentenceId: string) => BLUE[week]?.[sentenceId] ?? 0;

/** A step (or any list of refs) is «not mentioned this year» when its sentences are mostly blue. */
export function isNotTaught(week: number, refs: NotesRef[]) {
  const ids = refs.flatMap(expandRef);
  return ids.length > 0 && ids.reduce((a, id) => a + blueShare(week, id), 0) / ids.length >= 0.6;
}
