import type { Deck, DeckSlide, NotesRef } from './types';
import { liveSchemeOf, type LiveSchemeDef } from '@/content/sim-scheme';
import { DECK_13 } from './w13';
import { DECK_14 } from './w14';
import { DECK_23 } from './w23';
import { DECK_24 } from './w24';
import { SCHEME_14 } from './scheme14';
import { SCHEME_23 } from './scheme23';
import { SCHEME_24 } from './scheme24';
import BLUE_13 from './blue-13.json';
import BLUE_14 from './blue-14.json';
import BLUE_23 from './blue-23.json';
import BLUE_24 from './blue-24.json';

export type { Deck, DeckItem, DeckRecap, DeckSlide, DeckStep, DeckWarning, NotesRef } from './types';

const DECKS: Record<number, Deck> = { 13: DECK_13, 14: DECK_14, 23: DECK_23, 24: DECK_24 };
const BLUE: Record<number, Record<string, number>> = { 13: BLUE_13, 14: BLUE_14, 23: BLUE_23, 24: BLUE_24 };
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
