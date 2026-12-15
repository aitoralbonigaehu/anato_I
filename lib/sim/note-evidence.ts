import { getWeek } from '@/content/registry';
import { allBlue, sentence, sentenceAnchors, type NotesAnchor } from '@/content/notes-text';
import { claimPaths, readingFrames } from '@/content/passage-focus';
import { relatedViews } from '@/content/notes-illustrations';
import { firstSentence } from '@/content/sentence';
import { blueSteps, taughtBeat } from './skip-blue';
import { doneAt, viewOfBeat } from './beat-completion';

export interface PassageChoice extends NotesAnchor {
  /** Literal words from the notes, when a single assertion needs its own view. */
  fragment?: string;
  /** A particular instant within a transition, in the scene clock. */
  at?: number;
  /** A related view may not show every assertion made in a paragraph. */
  context?: boolean;
}

export interface ReadingPlace {
  id: string;
  /** Position of the sentence relative to the reader, independent of headings and marks above it. */
  offset: number;
  choice: PassageChoice;
  restore?: boolean;
  /** Clear the restored highlight as soon as the student changes step. */
  atStep?: string;
  /** Present only for trips between topics. */
  origin?: ReadingFrame;
}

interface ReadingFrame {
  week: number;
  stageId: string;
  view: string;
  time: number;
}

const illustrations = new Map<string, PassageChoice>();
for (const [week, stageId, step, ids] of relatedViews) {
  const choice = { week, stageId, beat: step - 1, context: true };
  for (const id of ids) illustrations.set(id, choice);
}

export const phraseKey = (text: string) => text.replace(/\u200b/g, '').replace(/\s+/g, ' ').trim();

/** Match across bold/italic runs and PDF spacing, preserving original offsets. */
export function fragmentRange(text: string, fragment: string) {
  const phrase = phraseKey(fragment);
  if (!phrase) return;
  const chars: number[] = [];
  let flat = '';
  for (let i = 0; i < text.length; i++) {
    if (text[i] === '\u200b') continue;
    const c = /\s/.test(text[i]) ? ' ' : text[i];
    if (c === ' ' && flat.endsWith(' ')) continue;
    chars.push(i);
    flat += c;
  }
  const start = flat.indexOf(phrase);
  if (start >= 0) return [chars[start], chars[start + phrase.length - 1] + 1] as const;
}

const cache = new Map<string, PassageChoice[]>();
export function passageChoices(id: string, taughtOnly: boolean): readonly PassageChoice[] {
  const key = Number(taughtOnly) + id;
  const cached = cache.get(key);
  if (cached) return cached;
  const source = sentence(id);
  if (!source || (taughtOnly && allBlue(source))) return [];
  const week = Number(id.slice(1, id.indexOf('/')));
  const shown = phraseKey(source.parts.filter(p => !taughtOnly || !p.u).map(p => p.text).join(''));
  const all: PassageChoice[] = [];
  if (shown) {
    for (const [fragment, stageId, step, at] of claimPaths[id] ?? []) {
      if (shown.includes(phraseKey(fragment))) all.push({ week, stageId, beat: step - 1, fragment, at });
    }
    // A selected fragment can even refer to a neighbouring step. Keep all
    // previously reviewed destinations, e.g. the final map of the arches.
    const frame = readingFrames[id];
    for (const ref of sentenceAnchors.get(id) ?? []) {
      if (all.some(c => c.stageId === ref.stageId && c.beat === ref.beat)) continue;
      all.push(frame && frame[0] === ref.stageId && frame[1] === ref.beat + 1 ? { ...ref, at: frame[2] } : ref);
    }
  }
  const isVisible = (c: PassageChoice) => {
    const s = getWeek(c.week)?.stages.find(stage => stage.id === c.stageId);
    return s && s.beats[c.beat] && !(taughtOnly && blueSteps(s)[c.beat]);
  };
  const visible = all.filter(isVisible);
  // A visible sentence may have its only direct reference in an excluded step.
  if (shown && !visible.length) {
    const illustration = illustrations.get(id);
    if (illustration && isVisible(illustration)) visible.push(illustration);
  }
  cache.set(key, visible);
  return visible;
}

export function describePassage(choice: PassageChoice, taughtOnly: boolean) {
  const stage = getWeek(choice.week)!.stages.find(s => s.id === choice.stageId)!;
  const source = stage.beats[choice.beat];
  const b = taughtOnly ? taughtBeat(source) : source;
  return {
    stage: stage.title,
    label: choice.fragment ?? b.idea ?? firstSentence(b.text),
    time: choice.at ?? doneAt(stage, choice.beat),
    view: viewOfBeat(stage, choice.beat) ?? stage.views[0].id,
  };
}

/** Advance through the literal clauses in the order in which the student
 * reads them. Other related steps remain available from the full chooser. */
export function readingSequence(place: ReadingPlace, taughtOnly: boolean) {
  const { choice } = place;
  if (!choice.fragment || place.origin || place.restore) return;
  const parts = passageChoices(place.id, taughtOnly).filter(c => c.fragment);
  const index = parts.findIndex(c => c.stageId === choice.stageId && c.beat === choice.beat &&
    c.fragment === choice.fragment && c.at === choice.at);
  if (index < 0 || parts.length < 2) return;
  return { parts, index };
}

/** The receiving topic derives the destination solely from the curated index.
 * Both journeys work with browser Back and with storage disabled. */
export function readingUrl(place: ReadingPlace, origin?: ReadingFrame) {
  const home = origin ?? place.origin!;
  const target = origin ? { ...place.choice, ...describePassage(place.choice, true) } : home;
  const q = new URLSearchParams({
    etapa: target.stageId, ikuspegia: target.view, une: String(target.time),
    apunteak: '1', esaldia: place.id, tartea: String(Math.round(place.offset)),
  });
  if (origin) {
    q.set('jatorria', home.stageId);
    q.set('planoa', home.view);
    q.set('unea', String(home.time));
  }
  return `/astea/${target.week}?${q}`;
}

export function linkedReading(params: URLSearchParams, week: number, stageId: string): ReadingPlace | null {
  const id = params.get('esaldia');
  if (!id) return null;
  const choice = illustrations.get(id);
  const source = Number(id.slice(1, id.indexOf('/')));
  if (!choice || choice.week === source) return null;
  const offset = Math.max(-1200, Math.min(1200, Number(params.get('tartea')) || 0));
  if (source === week) return { id, choice, offset, restore: true };
  if (choice.week !== week || choice.stageId !== stageId) return null;
  const home = getWeek(source)?.stages.find(s => s.id === params.get('jatorria'));
  if (!home) return null;
  const view = home.views.find(v => v.id === params.get('planoa'))?.id ?? home.views[0].id;
  const time = Math.max(0, Math.min(1, Number(params.get('unea')) || 0));
  return { id, choice, offset, origin: { week: source, stageId: home.id, view, time } };
}
