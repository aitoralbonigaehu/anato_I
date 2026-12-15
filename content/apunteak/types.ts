/**
 * «Apunte bisualak»: the topic's notes reorganised into study slides (one idea per slide), each
 * beside the simplified stage drawing that builds with its steps, plus the notes' own figures.
 *
 * Inline marks in every text (the colour legend on the page explains them):
 * - `[[k:…]]` key term to learn (warm highlight);
 * - `[[x:…]]` what disappears (struck, grey);
 * - `[[n:…]]` a number, a week, a percentage (mono);
 * - `[[<group id>:…]]` an origin, coloured like its lineage in the drawing and the trees (vit, umb…);
 * - `[[u:…]]` set in blue in the notes: not mentioned in class this year (also in exam lines and questions).
 *
 * Whole steps in blue are found from `blue-<week>.json` (scripts/apunteak/blue.py reads the notes PDF):
 * a step whose cited sentences are mostly blue is shown as «aurten aipatu gabea», folded by default.
 *
 * Every sentence of the original notes is cited by some slide (`notes` on the slide, its steps or its
 * warnings): `tests/apunteak.test.ts` checks that nothing is skipped.
 */

/** A notes reference: `w13/2.1.1/p3/s1` or a range in one paragraph, `w13/2.1.1/p3/s1-s4`. */
export type NotesRef = string;

export interface DeckStep {
  /** Explicit classification for steps adapted from a simulator narration. */
  untaught?: boolean;
  plainText?: string;
  /** Few words: what this step is about. */
  head: string;
  text: string;
  /** Moment of the drawing this step shows (beat of `stage`, default the slide's stage). */
  beat: number;
  stage?: string;
  notes: NotesRef[];
}

export interface DeckWarning {
  text: string;
  notes: NotesRef[];
}

export interface DeckSlide {
  map?: import('./study-map').StudyMap;
  kind: 'slide';
  id: string;
  /** The notes' section number ("2.1.1"). */
  section: string;
  title: string;
  /** Simulator stage whose drawing goes beside the text (and where «3D» opens). */
  stage: string;
  /** The idea in one or two full sentences. */
  lead: string;
  /** Notes sentences the lead itself states. */
  notes?: NotesRef[];
  steps: DeckStep[];
  /** «Gogoratu azterketarako»: what must stick, in full sentences. */
  exam: string[];
  /** «Kontuz»: traps the notes warn about. */
  warn?: DeckWarning[];
  /** Quick questions (answer hidden until clicked). */
  ask: [string, string][];
  /** The notes' own figure(s) for this slide (files in /public/apunteak/<week>/). */
  figures?: { file: string; caption: string }[];
}

/** A section recap: the simulator's recap trees drawn inline (by recap id). */
export interface DeckRecap {
  kind: 'recap';
  id: string;
  recap: string;
}

export type DeckItem = DeckSlide | DeckRecap;

export interface Deck {
  /** Source sections without a corresponding simulator scene. */
  extraNotes?: { title: string; sentences: { text: string; blue: boolean }[] }[];
  week: number;
  title: string;
  /** Notes sections, for the index and the cover map. */
  sections: { number: string; title: string }[];
  items: DeckItem[];
}
