'use client';

import { lazy, memo, Suspense, useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore, type CSSProperties, type MouseEvent as ReactMouseEvent, type ReactNode } from 'react';
import { getWeek } from '@/content/registry';
import { allBlue, blockText, expandNotes, hasBlue, firstAnchorInSection, notesOf, sectionConfig, sentence, type NotesBlock, type NotesPart } from '@/content/notes-text';
import { describePassage, fragmentRange, passageChoices, type PassageChoice, type ReadingPlace } from '@/lib/sim/note-evidence';
import styles from './notes-evidence.module.css';
import type { StageDef } from '@/lib/sim/types';
import { blueSteps } from '@/lib/sim/skip-blue';
import { IconClose, IconList, IconMoon, IconSun } from './icons';
import { useTheme } from './theme';
import { topicNo } from '@/content/topic-no';
import { readingDetail, type DetailRoute } from '@/lib/sim/reading-detail';

const ReadingDetail = lazy(() => import('./ReadingDetail'));

/* ——— Reading preferences (text size, paper/dark), remembered per browser ——— */

const PREFS_KEY = 'enbrioatlas:notes-reading';
interface Reading {
  font: number;
  /** Paper or dark sheet; null = follow the app's look (paper in light mode, dark in dark mode). */
  paper: boolean | null;
  /** Skip the text the original sets in blue or grey (not taught this year): topics 15+. On by default. */
  skipBlue: boolean;
}
const DEFAULT_READING: Reading = { font: 16, paper: null, skipBlue: true };
const readingListeners = new Set<() => void>();
let reading: Reading | undefined;
const readReading = (): Reading => {
  if (!reading) {
    try {
      // Stored as `showBlue` (opt-in to the full text): the old `skipBlue: false` saved with every font change is ignored.
      const saved = JSON.parse(window.localStorage.getItem(PREFS_KEY) ?? 'null') as (Partial<Omit<Reading, 'skipBlue'>> & { showBlue?: boolean }) | null;
      reading = { font: Math.min(22, Math.max(13, Number(saved?.font) || 16)), paper: typeof saved?.paper === 'boolean' ? saved.paper : null, skipBlue: saved?.showBlue !== true };
    } catch {
      reading = DEFAULT_READING;
    }
  }
  return reading;
};
const setReading = (next: Partial<Reading>) => {
  reading = { ...readReading(), ...next };
  try {
    const { skipBlue, ...rest } = reading;
    window.localStorage.setItem(PREFS_KEY, JSON.stringify({ ...rest, showBlue: !skipBlue }));
  } catch {
    // Storage unavailable: the setting lasts for this page only.
  }
  readingListeners.forEach((fn) => fn());
};
const subscribeReading = (fn: () => void) => {
  readingListeners.add(fn);
  return () => {
    readingListeners.delete(fn);
  };
};

/** The "skip blue" mode is on and this topic's notes mark blue text: the simulator skips blue steps too. */
export function useSkipBlue(week: number) {
  const { skipBlue } = useSyncExternalStore(subscribeReading, readReading, () => DEFAULT_READING);
  return skipBlue && hasBlue(week);
}

/* ——— The document ——— */

const isHeading = (b: NotesBlock) => b.kind === 'h1' || b.kind === 'h2';
// List glyphs of the originals (kept verbatim, only hung in the margin).
const BULLET = /^([●•○◦▪➔\-–]​?\s*)/;

function Parts({ parts, hang, fragment }: { parts: NotesPart[]; hang?: boolean; fragment?: string }) {
  const range = fragment && fragmentRange(parts.map(p => p.text).join(''), fragment);
  return parts.map((p, i) => {
    let text: ReactNode = p.text;
    if (range) {
      const offset = parts.slice(0, i).reduce((n, part) => n + part.text.length, 0);
      const a = Math.max(0, range[0] - offset), b = Math.min(p.text.length, range[1] - offset);
      if (b > a) text = <>{p.text.slice(0, a)}<mark className={styles.fragment}>{p.text.slice(a, b)}</mark>{p.text.slice(b)}</>;
    }
    if (hang && i === 0) {
      const m = BULLET.exec(p.text);
      if (m && typeof text === 'string') text = (
        <>
          <span className="notes-bullet">{m[1]}</span>
          {p.text.slice(m[1].length)}
        </>
      );
    }
    if (p.i) text = <em>{text}</em>;
    const cls = p.u ? 'notes-u' : undefined;
    return p.b ? <strong key={i} className={cls}>{text}</strong> : <span key={i} className={cls}>{text}</span>;
  });
}

interface DocProps {
  week: number;
  skipBlue: boolean;
  choosing: string | null;
  fragment?: string;
  blocks: NotesBlock[];
  /** Sentences of the current stage, the current step and the sentence being "read" now. */
  stageIds: Set<string>;
  activeKey: string;
  current: string | undefined;
  /** First sentence of each step of this stage → step numbers (shown as markers in the text). */
  markers: Map<string, number[]>;
  activeBeat: number;
}

/**
 * The original text, verbatim. Memoised and free of handlers (the panel delegates clicks and hovers),
 * so playback frames don't re-render ~200 sentences; it re-renders only when the step or the lit
 * sentence changes. DOM data attributes carry the sentence ids the sync uses.
 */
const NotesDoc = memo(function NotesDoc({ week, skipBlue, choosing, fragment, blocks, stageIds, activeKey, current, markers, activeBeat }: DocProps) {
  const active = new Set(activeKey ? activeKey.split('|') : []);
  const keyboardStart = current && (passageChoices(current, skipBlue).length || readingDetail(current)) ? current :
    blocks.flatMap(b => b.sentences).find(s => passageChoices(s.id, skipBlue).length || readingDetail(s.id))?.id;
  return blocks.map((b) => {
    const config = sectionConfig(week, b.section);
    const uncovered = !!config?.note && !config.stages.length;
    const passage = b.sentences.some((s) => stageIds.has(s.id));
    const now = b.sentences.some((s) => active.has(s.id));
    const Tag = b.kind === 'title' ? 'h1' : b.kind === 'h1' ? 'h2' : b.kind === 'h2' ? 'h3' : 'p';
    const linked = b.kind === 'caption' && b.sentences.find(s => passageChoices(s.id, skipBlue).length || readingDetail(s.id));
    // A wholly blue block goes when blue is skipped, unless a step of this stage starts in it (its marker stays).
    const blue = b.sentences.every(allBlue) && !b.sentences.some((s) => markers.has(s.id));
    return (
      <div
        key={b.id}
        className={`notes-block notes-${b.kind}${passage ? ' is-passage' : ''}${now ? ' is-now' : ''}${uncovered ? ' is-uncovered' : ''}${b.kind === 'toc' && b.section.includes('.') ? ' is-sub' : ''}${blue ? ' is-blue' : ''}`}
        data-heading-section={isHeading(b) ? b.section : undefined}
      >
        {isHeading(b) && uncovered && <span className="notes-section-note">{config.note}</span>}
        <Tag>
          {b.kind === 'toc' && b.section !== 'intro' ? (
            <button className="notes-toc-link" data-goto-section={b.section}>
              <Parts parts={b.sentences.flatMap((s) => s.parts)} />
            </button>
          ) : (
            b.sentences.map((s) => {
              const starts = markers.get(s.id);
              // Additional destinations are listed in the chooser. A row of
              // three or four adjacent numbers interrupts a sentence mid-line.
              const steps = starts && starts.length > 1 ? [starts.includes(activeBeat) ? activeBeat : starts[0]] : starts;
              const choices = passageChoices(s.id, skipBlue);
              const detail = readingDetail(s.id);
              const count = detail ? 1 : choices.length;
              const related = choices[0]?.context;
              const cross = related && choices[0].week !== week;
              const cls = `notes-s${allBlue(s) ? ' is-blue' : ''}${count ? ' is-linked' : ''}${active.has(s.id) ? ' is-active' : ''}${s.id === current || s.id === choosing ? ' is-current' : ''}`;
              return (
                <span key={s.id} className={cls} data-sentence={s.id}>
                  {steps?.map((k) => (
                    <button key={k} className={`notes-step${k === activeBeat ? ' is-on' : ''}`} data-beat={k} aria-label={`${k + 1}. urratsa`}>
                      {String(k + 1).padStart(2, '0')}
                    </button>
                  ))}
                  {count ? (
                    <span className={styles.trigger} role="button" data-choice-count={count}
                      data-detail={detail?.kind} aria-haspopup={detail ? 'dialog' : undefined}
                      tabIndex={s.id === keyboardStart ? 0 : -1}
                      aria-expanded={count > 1 || cross ? s.id === choosing : undefined}>
                      <Parts parts={skipBlue && fragment && current === s.id ? s.parts.filter(p => !p.u) : s.parts} hang={b.kind === 'li'} fragment={current === s.id ? fragment : undefined} />
                      {count > 1 && <span className={styles.multiple} aria-label={`${count} une`}>{count}</span>}
                      {related && <span className={styles.related} title="Lotutako irudia" aria-label="Lotutako irudia">{cross ? `↗ ${topicNo(choices[0].week)}` : '↗'}</span>}
                      {detail && s === b.sentences.at(-1) && b.kind !== 'caption' &&
                        <span className={styles.detailMark} title="Ikusi mugimendua" aria-label="Ikusi mugimendua">▶</span>}
                    </span>
                  ) : <Parts parts={s.parts} hang={b.kind === 'li'} />}
                </span>
              );
            })
          )}
          {linked && <button className="notes-caption-go" type="button" data-caption={linked.id}>Simulazioan ikusi</button>}
        </Tag>
      </div>
    );
  });
});

/* ——— Panel ——— */

interface Props {
  week: number;
  stage: StageDef;
  activeBeat: number;
  /** 0..1 progress through the active step (which of its sentences is being read). */
  progress: number;
  /** Kimu keeps the reviewed formation passage visible while precursor steps play. */
  sourceBeat?: number;
  readingPlace?: ReadingPlace | null;
  reduced?: boolean;
  onGoto: (anchor: PassageChoice, place?: ReadingPlace) => void;
  onRead?: () => void;
  onOmitBlue?: () => void;
  onDismiss: () => void;
}

export function NotesPanel({ week, stage, activeBeat: playbackBeat, progress, sourceBeat, readingPlace: origin, reduced = false, onGoto, onRead, onOmitBlue, onDismiss }: Props) {
  const activeBeat = sourceBeat ?? playbackBeat;
  // Keep the bookmark in the simulator, but let automatic reading follow the
  // next explanation as soon as the learner steps away from the cited frame.
  const readingPlace = origin && (origin.restore ||
    (origin.choice.stageId === stage.id && origin.choice.beat === activeBeat)) ? origin : null;
  const blocks = notesOf(week);
  const scroller = useRef<HTMLDivElement>(null);
  const frame = useRef<number | null>(null);
  const placed = useRef(false);
  const [follow, setFollow] = useState(true);
  // null until measured; '' while reading above the first heading (title page, index).
  const [readingSection, setReadingSection] = useState<string | null>(null);
  const [away, setAway] = useState<'up' | 'down' | null>(null);
  const [hint, setHint] = useState<string | null>(null);
  const [tocOpen, setTocOpen] = useState(false);
  const [choosing, setChoosing] = useState<string | null>(null);
  const [detail, setDetail] = useState<{ id: string; route: DetailRoute } | null>(null);
  const options = useRef<HTMLDivElement>(null);
  const choiceOffset = useRef(0);
  const { font, paper: chosen, skipBlue: skipChosen } = useSyncExternalStore(subscribeReading, readReading, () => DEFAULT_READING);
  const blueable = useMemo(() => hasBlue(week), [week]);
  const skipBlue = blueable && skipChosen;
  // Unless the student chose a sheet, the notes follow the app's look: paper on paper, dark in the dark.
  const { theme } = useTheme();
  const paper = chosen ?? theme === 'light';

  const stageIds = useMemo(() => new Set(stage.beats.flatMap((b) => expandNotes(b.notes))), [stage]);
  const markers = useMemo(() => {
    // Each step is marked once, at its first sentence in reading order.
    const order = new Map(blocks.flatMap((b) => b.sentences).map((s, i) => [s.id, i] as const));
    const m = new Map<string, number[]>();
    // "Skip blue": the steps the simulator skips get no marker (their text is hidden too).
    const skipped = skipBlue ? blueSteps(stage) : [];
    stage.beats.forEach((b, k) => {
      if (skipped[k]) return;
      const first = expandNotes(b.notes).filter(id => !skipBlue || !sentence(id) || !allBlue(sentence(id)!))
        .sort((x, y) => (order.get(x) ?? 0) - (order.get(y) ?? 0))[0];
      if (first) m.set(first, [...(m.get(first) ?? []), k]);
    });
    return m;
  }, [blocks, stage, skipBlue]);
  const activeIds = useMemo(() => expandNotes(stage.beats[activeBeat]?.notes)
    .filter(id => !skipBlue || !sentence(id) || !allBlue(sentence(id)!)), [stage, activeBeat, skipBlue]);
  // Hold the original assertion while its animation is examined, even
  // when the visual evidence comes from an adjacent step.
  const current = (() => {
    if (readingPlace) return readingPlace.id;
    if (!activeIds.length) return undefined;
    const played = sourceBeat !== undefined ? 0 : Math.min(activeIds.length - 1, Math.floor(Math.max(0, Math.min(0.999, progress)) * activeIds.length));
    return activeIds[played];
  })();
  const target = current ?? activeIds[0];
  const headings = useMemo(() => blocks.filter(isHeading), [blocks]);
  const activeSection = useMemo(() => blocks.find((b) => b.sentences.some((s) => s.id === activeIds[0]))?.section, [blocks, activeIds]);
  const section = readingSection ?? activeSection ?? '';

  const nodeOf = (id: string) => scroller.current?.querySelector<HTMLElement>(`[data-sentence="${CSS.escape(id)}"]`) ?? null;
  const offsetOf = (node: HTMLElement) => {
    const root = scroller.current!;
    return root.scrollTop + node.getBoundingClientRect().top - root.getBoundingClientRect().top;
  };
  const scrollToNode = (node: HTMLElement, smooth: boolean) => {
    const root = scroller.current;
    if (root) root.scrollTo({ top: Math.max(0, offsetOf(node) - root.clientHeight / 3), behavior: smooth ? 'smooth' : 'instant' });
  };

  // Step numbers can reflow the document. Restore relative to the selected
  // sentence, not to the start of the entire chapter.
  useLayoutEffect(() => {
    if (!readingPlace || !scroller.current) return;
    const root = scroller.current;
    const node = nodeOf(readingPlace.id);
    if (!node || !node.getClientRects().length) return;
    const delta = Math.min(root.clientHeight - 40, readingPlace.offset);
    root.scrollTop = offsetOf(node) - delta;
    if (readingPlace.restore) {
      // Drawers are still visibility:hidden at the start of their transition.
      const link = node.querySelector<HTMLElement>('[data-choice-count]');
      let frames = 0;
      const focus = () => {
        if (!link || !link.isConnected) return;
        if (window.getComputedStyle(link).visibility !== 'hidden') link.focus({ preventScroll: true });
        else if (++frames < 12) raf = requestAnimationFrame(focus);
      };
      let raf = requestAnimationFrame(focus);
      return () => cancelAnimationFrame(raf);
    }
  }, [readingPlace]);

  // The measure runs a frame later, so it reads the lit sentence from a ref, never a stale render.
  const targetRef = useRef(target);
  useEffect(() => {
    targetRef.current = target;
  });

  /** On scroll: which section the reading line is in, and whether the lit passage is out of view. */
  const onScroll = () => {
    if (frame.current !== null) return;
    frame.current = requestAnimationFrame(() => {
      frame.current = null;
      const root = scroller.current;
      if (!root) return;
      const box = root.getBoundingClientRect();
      const line = box.top + root.clientHeight / 3 + 4;
      let seen = '';
      for (const el of root.querySelectorAll<HTMLElement>('[data-heading-section]')) {
        if (!el.offsetParent) continue; // a blue heading hidden by "skip blue"
        if (el.getBoundingClientRect().top <= line) seen = el.dataset.headingSection ?? '';
        else break;
      }
      setReadingSection(seen);
      const id = targetRef.current;
      const node = id ? root.querySelector<HTMLElement>(`[data-sentence="${CSS.escape(id)}"]`) : null;
      if (!node) return setAway(null);
      const r = node.getBoundingClientRect();
      setAway(r.bottom < box.top + 8 ? 'up' : r.top > box.bottom - 8 ? 'down' : null);
    });
  };
  const pauseFollow = () => setFollow(false);
  const resume = () => {
    setFollow(true);
    const node = target ? nodeOf(target) : null;
    if (node) scrollToNode(node, true);
  };

  // Follow the lit sentence: instantly when the panel opens, smoothly from step to step.
  useEffect(() => {
    if (!target) return;
    const node = nodeOf(target);
    if (!node) return;
    if (follow && !readingPlace) {
      scrollToNode(node, placed.current);
      placed.current = true;
    }
    onScroll(); // re-check the section and whether the new step is out of view
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target, follow, stage, readingPlace]);
  // A reflow (window resize, focus mode, font size) moves the text: put the lit sentence back.
  const followRef = useRef(follow);
  useEffect(() => {
    followRef.current = follow && !readingPlace;
  });
  useEffect(() => {
    const root = scroller.current;
    if (!root) return;
    // Reflow = the text column changes height (width or font size); the panel's own height does not count.
    const doc = root.firstElementChild;
    let height = doc?.clientHeight ?? 0;
    const ro = new ResizeObserver(() => {
      if (!doc || doc.clientHeight === height) return;
      height = doc.clientHeight;
      const id = targetRef.current;
      const node = id ? root.querySelector<HTMLElement>(`[data-sentence="${CSS.escape(id)}"]`) : null;
      if (node && followRef.current) scrollToNode(node, false);
      onScroll();
    });
    if (doc) ro.observe(doc);
    return () => ro.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(
    () => () => {
      if (frame.current !== null) cancelAnimationFrame(frame.current);
      frame.current = null; // a remount (Strict Mode, HMR) must be able to measure again
    },
    [],
  );

  // The index closes on Escape or a click anywhere outside it.
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!tocOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      e.stopPropagation();
      setTocOpen(false);
    };
    const onDown = (e: PointerEvent) => {
      if (!bar.current?.contains(e.target as Node)) setTocOpen(false);
    };
    window.addEventListener('keydown', onKey, true);
    window.addEventListener('pointerdown', onDown);
    return () => {
      window.removeEventListener('keydown', onKey, true);
      window.removeEventListener('pointerdown', onDown);
    };
  }, [tocOpen]);

  const anchorOf = (id: string): PassageChoice | undefined => {
    const refs = passageChoices(id, skipBlue);
    return refs.find((r) => r.week === week && r.stageId === stage.id && r.beat === activeBeat) ?? refs.find((r) => r.week === week && r.stageId === stage.id) ?? refs[0];
  };
  const describe = (ref: PassageChoice) => {
    const s = getWeek(ref.week)?.stages.find((x) => x.id === ref.stageId);
    if (!s) return null;
    if (ref.context) return `Lotutako irudia · ${ref.week !== week ? topicNo(ref.week) + '. gaia · ' : ''}${s.title}`;
    return ref.stageId === stage.id ? `${ref.beat + 1}/${s.beats.length}. urratsa` : `${s.title} · ${ref.beat + 1}/${s.beats.length}`;
  };
  const gotoSection = (to: string) => {
    setTocOpen(false);
    setChoosing(null);
    setFollow(false);
    let node = scroller.current?.querySelector<HTMLElement>(`[data-heading-section="${CSS.escape(to)}"]`);
    // A hidden (blue) heading: land on the first visible block after it.
    while (node && !node.offsetParent) node = node.nextElementSibling as HTMLElement | null;
    if (node) scroller.current!.scrollTo({ top: Math.max(0, offsetOf(node) - 12), behavior: 'smooth' });
    const ref = firstAnchorInSection(week, to);
    if (ref) onGoto(ref);
  };

  const openPassage = (id: string, choice: PassageChoice) => {
    const root = scroller.current;
    const node = nodeOf(id);
    const offset = choosing === id ? choiceOffset.current : node && root ? node.getBoundingClientRect().top - root.getBoundingClientRect().top : 0;
    setChoosing(null);
    setHint(null);
    setFollow(true);
    onGoto(choice, { id, choice, offset });
  };
  const closeOptions = () => {
    if (choosing) nodeOf(choosing)?.querySelector<HTMLElement>('[data-choice-count]')?.focus({ preventScroll: true });
    setChoosing(null);
  };
  useEffect(() => {
    if (!choosing) return;
    const first = options.current?.querySelector<HTMLButtonElement>('button[data-jump]');
    if (options.current) options.current.scrollTop = 0;
    first?.focus({ preventScroll: true });
    const selected = nodeOf(choosing), root = scroller.current;
    if (selected && root) {
      const h = selected.getBoundingClientRect().height;
      const inset = Math.max(12, Math.min(choiceOffset.current, root.clientHeight - h - 12));
      root.scrollTop = offsetOf(selected) - inset;
    }
    const escape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      event.stopPropagation();
      closeOptions();
    };
    window.addEventListener('keydown', escape, true);
    return () => window.removeEventListener('keydown', escape, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [choosing]);

  // Delegated handlers: the document itself stays memoised.
  const onClick = (e: ReactMouseEvent) => {
    const el = e.target as HTMLElement;
    const step = el.closest<HTMLElement>('[data-beat]');
    if (step) {
      setFollow(true);
      setChoosing(null);
      return onGoto({ week, stageId: stage.id, beat: Number(step.dataset.beat) });
    }
    const sec = el.closest<HTMLElement>('[data-goto-section]');
    if (sec) return gotoSection(sec.dataset.gotoSection!);
    if (e.detail && window.getSelection()?.toString()) return; // selecting text to copy
    const s = el.closest<HTMLElement>('[data-sentence]');
    const id = s?.dataset.sentence ?? el.closest<HTMLElement>('[data-caption]')?.dataset.caption;
    if (!id) return;
    const route = readingDetail(id);
    if (route) {
      onRead?.();
      setFollow(false);
      setHint(null);
      setChoosing(null);
      setDetail({ id, route });
      return;
    }
    const refs = passageChoices(id, skipBlue);
    if (refs.length === 1 && refs[0].week === week) return openPassage(id, refs[0]);
    if (!refs.length) return;
    const node = nodeOf(id);
    if (node && scroller.current) choiceOffset.current = node.getBoundingClientRect().top - scroller.current.getBoundingClientRect().top;
    onRead?.();
    setFollow(false);
    setChoosing(choosing === id ? null : id);
  };
  const onOver = (e: ReactMouseEvent) => {
    const el = e.target as HTMLElement;
    const step = el.closest<HTMLElement>('[data-beat]');
    if (step) return setHint(`Joan ${Number(step.dataset.beat) + 1}. urratsera`);
    if (el.closest('[data-goto-section]')) return setHint('Joan atal honetara');
    const s = el.closest<HTMLElement>('[data-sentence]');
    if (s && readingDetail(s.dataset.sentence!)) return setHint('Ikusi prozesua pausoz pauso');
    if (s && passageChoices(s.dataset.sentence!, skipBlue).length > 1) return setHint('Aukeratu esaldiaren zein zati ikusi');
    const ref = s && anchorOf(s.dataset.sentence!);
    setHint(ref ? describe(ref) : null);
  };

  const crumbs = (() => {
    const top = headings.find((h) => h.kind === 'h1' && h.section === section.split('.')[0]);
    const sub = section.includes('.') ? headings.find((h) => h.section === section) : undefined;
    return [top, sub].filter((h): h is NotesBlock => !!h).map(blockText);
  })();

  return (
    <div className={`notes-panel${paper ? ' is-paper' : ''}${skipBlue ? ' is-skip-blue' : ''}`} style={{ '--notes-font': `${font}px` } as CSSProperties}>
      <div className="notes-head">
        <div className="notes-name">
          <strong>Apunteak</strong>
          <small>{topicNo(week)}. gaia · jatorrizko testua{skipBlue ? ' · aurten emandakoa' : ''}</small>
        </div>
        <div className="notes-tools">
          <button className="icon-btn notes-size" onClick={() => setReading({ font: font - 1 })} disabled={font <= 13} aria-label="Letra txikiagoa" data-tip="Letra txikiagoa" data-tip-pos="bottom">
            A<sup>−</sup>
          </button>
          <button className="icon-btn notes-size" onClick={() => setReading({ font: font + 1 })} disabled={font >= 22} aria-label="Letra handiagoa" data-tip="Letra handiagoa" data-tip-pos="bottom">
            A<sup>+</sup>
          </button>
          {blueable && (
            <button
              className={`icon-btn notes-blue-btn${skipBlue ? ' is-on' : ''}`}
              onClick={() => {
                setChoosing(null);
                if (!skipBlue) onOmitBlue?.();
                setReading({ skipBlue: !skipBlue });
              }}
              aria-pressed={skipBlue}
              aria-label={skipBlue ? 'Urdina erakutsi: aurten eman ez dena' : 'Urdina saltatu: aurten eman ez dena'}
              data-tip={skipBlue ? 'Urdina erakutsi (aurten ez da eman)' : 'Urdina saltatu (aurten ez da eman)'}
              data-tip-pos="bottom"
            >
              <span className="notes-blue-swatch" aria-hidden />
            </button>
          )}
          <button className="icon-btn" onClick={() => setReading({ paper: !paper })} aria-pressed={paper} aria-label={paper ? 'Itxura iluna' : 'Paper itxura'} data-tip={paper ? 'Itxura iluna' : 'Paper itxura'} data-tip-pos="bottom">
            {paper ? <IconMoon size={16} /> : <IconSun size={16} />}
          </button>
          <button className="icon-btn" onClick={onDismiss} aria-label="Apunteak itxi" data-tip="Apunteak itxi · N" data-tip-pos="bottom-end">
            <IconClose size={16} />
          </button>
        </div>
      </div>

      <div className="notes-bar" ref={bar}>
        <button className={`notes-toc-btn${tocOpen ? ' is-on' : ''}`} onClick={() => setTocOpen((v) => !v)} aria-expanded={tocOpen} aria-label="Aurkibidea">
          <IconList size={15} />
        </button>
        <p className="notes-crumbs" title={crumbs.join(' › ')}>
          {crumbs.length ? crumbs.map((c, i) => <span key={i}>{c}</span>) : <span>{topicNo(week)}. gaia</span>}
        </p>
        {tocOpen && (
          <nav className="notes-toc-pop" aria-label="Apunteen aurkibidea">
            {headings.filter((h) => !(skipBlue && h.sentences.every(allBlue))).map((h) => {
              const config = sectionConfig(week, h.section);
              const off = !!config?.note && !config.stages.length;
              return (
                <button key={h.id} className={`${h.kind === 'h2' ? 'is-sub' : ''}${h.section === section ? ' is-on' : ''}${off ? ' is-off' : ''}`} onClick={() => gotoSection(h.section)}>
                  {blockText(h)}
                  {h.section === activeSection && <i aria-label="Simulazioa hemen dago" />}
                </button>
              );
            })}
          </nav>
        )}
      </div>

      {!activeIds.length && <p className="notes-unmapped">Urrats honen xehetasuna ez dago gai honetako jatorrizko apunteetan.</p>}

      <div
        ref={scroller}
        className="notes-scroll"
        onScroll={onScroll}
        onScrollEnd={onScroll}
        onWheel={pauseFollow}
        onTouchMove={pauseFollow}
        onClick={onClick}
        onMouseOver={onOver}
        onMouseLeave={() => setHint(null)}
        onPointerDown={(e) => {
          if (e.target === e.currentTarget) pauseFollow(); // scrollbar drag
        }}
        onKeyDown={(e) => {
          if ((e.target as HTMLElement).matches('[data-choice-count]')) {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              e.stopPropagation();
              (e.target as HTMLElement).click();
              return;
            }
            if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
              const links = Array.from(e.currentTarget.querySelectorAll<HTMLElement>('[data-choice-count]'));
              const next = links[links.indexOf(e.target as HTMLElement) + (e.key === 'ArrowUp' ? -1 : 1)];
              if (next) {
                e.preventDefault();
                e.stopPropagation();
                pauseFollow();
                next.focus({ preventScroll: true });
                next.scrollIntoView({ block: 'nearest' });
                return;
              }
            }
          }
          if (['PageDown', 'PageUp', 'Home', 'End', 'ArrowDown', 'ArrowUp', ' '].includes(e.key)) {
            e.stopPropagation();
            pauseFollow();
          }
        }}
        tabIndex={0}
        aria-label="Jatorrizko apunteak"
      >
        <div className="notes-doc">
          <NotesDoc week={week} skipBlue={skipBlue} choosing={choosing} blocks={blocks} stageIds={stageIds} activeKey={activeIds.join('|')} current={current} markers={markers} activeBeat={activeBeat}
            fragment={readingPlace?.id === current ? readingPlace?.choice.fragment : undefined} />
        </div>
      </div>

      {detail && <Suspense fallback={<div className={styles.loading} role="status">Irudia prestatzen…</div>}>
        <ReadingDetail {...detail} reduced={reduced} onClose={() => {
          setDetail(null);
          requestAnimationFrame(() => nodeOf(detail.id)?.querySelector<HTMLElement>('[data-detail]')?.focus({ preventScroll: true }));
        }}/>
      </Suspense>}
      {choosing && (
        <div ref={options} className={styles.paths} role="group" aria-label="Esaldia simulazioan"
          onKeyDown={e => e.stopPropagation()}>
          <div className={styles.pathTitle}>
            <strong>{passageChoices(choosing, skipBlue)[0]?.context ? 'Lotutako irudia beste gai batean' : 'Zer ikusi nahi duzu?'}</strong>
            <button type="button" aria-label="Itxi aukerak" onClick={closeOptions}><IconClose size={16}/></button>
          </div>
          {passageChoices(choosing, skipBlue).map((ref, i) => {
            const { label, stage: heading } = describePassage(ref, skipBlue);
            return <button type="button" key={i} data-jump className={styles.path}
              onClick={() => openPassage(choosing, ref)}>
              <span><small>{ref.week !== week && `${topicNo(ref.week)}. gaia · `}{heading} · {ref.beat + 1}. urratsa</small>
                {ref.fragment ? <>«{label}»</> : label}
              </span>
              <span aria-hidden>→</span>
            </button>;
          })}
        </div>
      )}
      {!choosing && !follow && away && (
        <button className="notes-follow" onClick={resume}>
          <span aria-hidden>{away === 'up' ? '↑' : '↓'}</span> Unekora itzuli
        </button>
      )}
      {!choosing && <p className={`notes-hint${hint ? ' is-on' : ''}`} aria-live="polite">
        {hint ? (
          <>
            <span aria-hidden>▶</span> {hint}
          </>
        ) : (
          'Sakatu esaldi bat simulazioan ikusteko. ↗ Lotutako irudia'
        )}
      </p>}
    </div>
  );
}
