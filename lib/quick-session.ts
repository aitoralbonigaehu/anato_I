/**
 * "Saio azkarra": one short session over the course's images, name by name. A course PDF figure asks one covered
 * label at a time; a Belortzioak figure asks one lit structure at a time. This file is the session's plan (pure,
 * tested in tests/quick-session.test.ts): which images come, in which order, and which names of each are asked.
 *
 * The answers go to the stores the other pages already use (the PDF tab's ratings per label,
 * lib/course-figure-progress.ts; the Belortzioak cards, lib/belortzioakCards.ts), so there is one progress.
 */
import type { BelSystem } from '@/content/belortzioak';
import type { Card, Cards } from '@/lib/belortzioakCards';
import { KNOWN, MIN } from '@/lib/belortzioakCards';

/** A course figure with its label boxes (content/quick-figures.json, built by lib/quick-figures-build.ts). */
export interface QuickFigure {
  /** The figure's id in content/course-figures-index.json (`<page>#<panel>`). */
  id: string;
  page: string;
  /** The figure's part of the page: left, top, right, bottom (page fractions). */
  crop: [number, number, number, number];
  /** The page image's size in pixels. */
  w: number;
  h: number;
  block: string;
  /** Where it is printed, short: "zirkulazio-sistema, 4. or." */
  source: string;
  /** Label boxes inside the figure: the box's number on its page (the PDF tab's rating id is `<page>-<i>`), its
   * place (page fractions) and what it says. */
  boxes: { i: number; x: number; y: number; w: number; h: number; text: string }[];
}

/** The course in nine parts: the PDF figures go by topic, the Belortzioak figures by system. */
export interface QuickBlock {
  id: string;
  /** Topic numbers as the app shows them. */
  no: string;
  title: string;
  /** Course PDFs (file prefixes) of topics 1–14, or topics of the 2026–27 selection. */
  docs?: string[];
  topics?: number[];
  systems: BelSystem[];
}

export const QUICK_BLOCKS: QuickBlock[] = [
  { id: 'hasiera', no: '1–6', title: 'Lehen asteak, enbrioia eta karena', docs: ['astea-1', 'astea-2', 'astea-3', 'enbrioi-aroa', 'karena'], systems: ['azala', 'blastoak'] },
  { id: 'barrunbeak', no: '7', title: 'Gorputzaren barrunbeak', docs: ['5'], systems: [] },
  { id: 'lokomozioa', no: '8–9', title: 'Hezurrak eta muskuluak', docs: ['1', '4', '2', '3'], systems: ['muskulu'] },
  { id: 'zirkulazioa', no: '10–13', title: 'Zirkulazio-sistema', docs: ['7'], systems: ['kardio'] },
  { id: 'digestioa', no: '14', title: 'Digestio- eta arnas-aparatua', docs: ['6'], systems: ['digestio', 'arnas'] },
  { id: 'urogenitala', no: '15–16', title: 'Sistema urogenitala', topics: [15, 16], systems: ['urogenital'] },
  { id: 'burua', no: '17–18', title: 'Burua eta lepoa', topics: [17, 18], systems: [] },
  { id: 'nerbioa', no: '19–20', title: 'Nerbio-sistema', topics: [19, 20], systems: ['nerbio'] },
  { id: 'zentzumenak', no: '21–22', title: 'Belarria eta begia', topics: [21, 22], systems: [] },
];

/** A label too short to be a name (a panel letter, a number, a scrap of a word) is not asked. */
export const isName = (text: string) => text.replace(/[^\p{L}]/gu, '').length >= 4;

export type NameState = 'miss' | 'half' | 'new' | 'known';
export type Kind = 'pdf' | 'bel';

export interface QName {
  /** PDF: the label's rating id (`<page>-<box>`); Belortzioak: the card's key. */
  key: string;
  state: NameState;
  /** When it was last answered (ms; 0 unknown): the names known longest ago are reviewed first. */
  t: number;
}

export interface QImage {
  /** `pdf:<figure id>` or `bel:<plate id>`. */
  id: string;
  kind: Kind;
  ref: string;
  block: string;
  /** Course order within its kind. */
  order: number;
  names: QName[];
}

/** One stop of a session: an image and the names of it that are asked, in order. */
export interface Stop {
  image: string;
  ask: string[];
}

/** The PDF tab's rating of a label: 1 red ("ez dakit"), 2 orange ("erdizka"), known, or none yet. */
export function pdfState(mark: 1 | 2 | undefined, known: unknown): NameState {
  return mark === 1 ? 'miss' : mark === 2 ? 'half' : known ? 'known' : 'new';
}

/**
 * A Belortzioak card: just missed or due while still being learnt, due for its review, or known until it is due
 * (a card answered right has its next review set later; a miss sets it a minute away).
 */
export function belState(card: Card | undefined, now: number): NameState {
  if (!card) return 'new';
  if (card.due - now > MIN) return 'known';
  return card.b < KNOWN ? 'miss' : 'half';
}

export const belNames = (keys: readonly string[], cards: Cards, now: number): QName[] =>
  keys.map((key) => ({ key, state: belState(cards[key], now), t: cards[key]?.due ?? 0 }));

export interface Tally {
  weak: number;
  fresh: number;
  known: number;
}

export function tally(images: readonly QImage[]): Tally {
  const out = { weak: 0, fresh: 0, known: 0 };
  for (const x of images)
    for (const n of x.names) {
      if (n.state === 'new') out.fresh++;
      else if (n.state === 'known') out.known++;
      else out.weak++;
    }
  return out;
}

/** How many names one image asks at most in a session (the rest wait for the next one). */
export const PER_IMAGE = 12;
const RANK: Record<NameState, number> = { miss: 0, half: 1, new: 2, known: 3 };

export interface SessionChoice {
  /** How many names the session asks. */
  size: number;
  /** `weak`: only what was missed or is due; `smart`: those first, then new names, then the oldest known. */
  mode: 'smart' | 'weak';
}

/** Two lists taken in turn, so course figures and Belortzioak figures alternate. */
function alternate<T extends { kind: Kind }>(xs: T[]): T[] {
  const a = xs.filter((x) => x.kind === 'pdf');
  const b = xs.filter((x) => x.kind === 'bel');
  const out: T[] = [];
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    if (a[i]) out.push(a[i]);
    if (b[i]) out.push(b[i]);
  }
  return out;
}

/**
 * The session: first the images with names missed or due (the most of them first), each asking those names and
 * then its new ones; then the images still new, in course order; and, if there is room, the names known longest
 * ago. An image comes once, with at most PER_IMAGE names, and stays on screen while its names are asked.
 */
export function buildSession(images: readonly QImage[], { size, mode }: SessionChoice): Stop[] {
  const weakOf = (x: QImage) => x.names.filter((n) => n.state === 'miss' || n.state === 'half').length;
  const freshOf = (x: QImage) => x.names.filter((n) => n.state === 'new').length;
  const withWeak = alternate(images.filter((x) => weakOf(x) > 0).sort((a, b) => weakOf(b) - weakOf(a) || a.order - b.order));
  const withFresh = alternate(images.filter((x) => !weakOf(x) && freshOf(x) > 0).sort((a, b) => a.order - b.order));
  const oldest = (x: QImage) => Math.min(...x.names.map((n) => n.t));
  const allKnown = alternate(images.filter((x) => x.names.length > 0 && !weakOf(x) && !freshOf(x)).sort((a, b) => oldest(a) - oldest(b) || a.order - b.order));

  const stops: Stop[] = [];
  let left = size;
  const take = (x: QImage, wanted: (n: QName) => boolean) => {
    if (left <= 0) return;
    const ask = x.names
      .filter(wanted)
      .map((n, i) => ({ n, i }))
      .sort((a, b) => RANK[a.n.state] - RANK[b.n.state] || a.n.t - b.n.t || a.i - b.i)
      .slice(0, Math.min(PER_IMAGE, left))
      .map(({ n }) => n.key);
    if (!ask.length) return;
    stops.push({ image: x.id, ask });
    left -= ask.length;
  };
  for (const x of withWeak) take(x, (n) => (mode === 'weak' ? n.state === 'miss' || n.state === 'half' : n.state !== 'known'));
  if (mode === 'weak') return stops;
  for (const x of withFresh) take(x, (n) => n.state === 'new');
  for (const x of allKnown) take(x, () => true);
  return stops;
}

export const askedIn = (stops: readonly Stop[]) => stops.reduce((n, s) => n + s.ask.length, 0);
