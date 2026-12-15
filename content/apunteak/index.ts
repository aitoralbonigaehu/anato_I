import type { Deck, DeckSlide, NotesRef } from './types';
import { liveSchemeOf, type LiveSchemeDef } from '@/content/sim-scheme';
import { DECK_7 } from './w7';
import { DECK_10 } from './w10';
import { DECK_11 } from './w11';
import { DECK_12 } from './w12';
import { DECK_13 } from './w13';
import { DECK_14 } from './w14';
import { DECK_15 } from './w15';
import { DECK_16 } from './w16';
import { DECK_23 } from './w23';
import { DECK_24 } from './w24';
import { SCHEME_14 } from './scheme14';
import { SCHEME_23 } from './scheme23';
import { SCHEME_24 } from './scheme24';
import BLUE_7 from './blue-7.json';
import BLUE_8 from './blue-8.json';
import BLUE_9 from './blue-9.json';
import BLUE_17 from './blue-17.json';
import BLUE_18 from './blue-18.json';
import BLUE_19 from './blue-19.json';
import BLUE_20 from './blue-20.json';
import BLUE_21 from './blue-21.json';
import BLUE_22 from './blue-22.json';
import BLUE_10 from './blue-10.json';
import BLUE_11 from './blue-11.json';
import BLUE_12 from './blue-12.json';
import BLUE_13 from './blue-13.json';
import BLUE_14 from './blue-14.json';
import BLUE_15 from './blue-15.json';
import BLUE_16 from './blue-16.json';
import BLUE_23 from './blue-23.json';
import BLUE_24 from './blue-24.json';

export type { Deck, DeckItem, DeckRecap, DeckSlide, DeckStep, DeckWarning, NotesRef } from './types';

const DECKS: Record<number, Deck> = { 7: DECK_7, 10: DECK_10, 11: DECK_11, 12: DECK_12, 13: DECK_13, 14: DECK_14, 15: DECK_15, 16: DECK_16, 23: DECK_23, 24: DECK_24 };
const BLUE: Record<number, Record<string, number>> = {
  7: BLUE_7, 8: BLUE_8, 9: BLUE_9, 10: BLUE_10, 11: BLUE_11, 12: BLUE_12, 13: BLUE_13,
  14: BLUE_14, 15: BLUE_15, 16: BLUE_16, 17: BLUE_17, 18: BLUE_18, 19: BLUE_19,
  20: BLUE_20, 21: BLUE_21, 22: BLUE_22, 23: BLUE_23, 24: BLUE_24,
};
/** Schemes drawn for the slides only (the simulator's Eskema does not offer them). */
const DECK_SCHEMES: Record<number, LiveSchemeDef> = { 14: SCHEME_14, 23: SCHEME_23, 24: SCHEME_24 };

/** The scheme a deck draws: the simulator's own when it has one, else the deck's. */
export const deckSchemeOf = (week: number): LiveSchemeDef | null => liveSchemeOf(week) ?? DECK_SCHEMES[week] ?? null;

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

/**
 * A deck step is folded as «not this year» when its sentences are mostly blue, unless its text marks its
 * blue part ([[u:…]]) and leaves black words outside it: those words were said in class and must show.
 */
export function stepNotTaught(week: number, step: { text: string; notes: NotesRef[]; untaught?: boolean }) {
  if (step.untaught !== undefined) return step.untaught;
  if (!isNotTaught(week, step.notes)) return false;
  if (!step.text.includes('[[u:')) return true;
  const black = step.text.replace(/\[\[u:[^\]]*\]\]/g, ' ').replace(/\[\[[a-z0-9]+:([^\]]*)\]\]/g, '$1');
  return !/[A-Za-zÀ-ÿ]{3,}/.test(black);
}
