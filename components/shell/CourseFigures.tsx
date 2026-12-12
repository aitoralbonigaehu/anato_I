'use client';

import { groupLabels, type LabelLine as Line } from '@/lib/figure-label-groups';
import { EmptyLineCover } from './EmptyLineCover';
import { carryImageProgress } from '@/lib/image-carry';
import { courseSections } from '@/lib/course-doc-topics';
import {
  emptyFigureProgress,
  figureProgressKeys,
  migrateFigurePage,
  readFigureProgress,
  updateFigureProgress,
  type FigureProgress,
  type Known,
  type Mark,
  type Marks,
} from '@/lib/course-figure-progress';
import { type CSSProperties, useCallback, useEffect, useId, useRef, useState } from 'react';
import legacyPanels from '@/content/course-figure-panels-legacy.json';
import recentPanels from '@/content/course-figure-panels-recent.json';
import { IconBook, IconNext, IconPrev, IconRestart, IconSearch, IconSliders, IconTag } from './icons';
import styles from './CourseFigures.module.css';

/**
 * `file` is the image-name prefix. Topics 1–14 have every figure of the course PDFs; from topic 15 on only the
 * course's 2026–27 selection is studied (`hautaketa-15`, its page numbers are the PDF's). The earlier 15+ PDFs'
 * pages stay in public/irudiak-pdf, out of this list: what was rated on them is carried over (lib/image-carry.ts).
 */
// scripts/course-figures-index.py reads these physical PDFs before the viewer splits them by system.
const documents = courseSections([
  { title: 'Enbriologia · 1. astea', pages: 20, file: 'astea-1' },
  { title: 'Enbriologia · 2. astea', pages: 2, file: 'astea-2' },
  { title: 'Enbriologia · 3. astea', pages: 8, file: 'astea-3' },
  { title: 'Enbriologia · enbrioi-aroa', pages: 5, file: 'enbrioi-aroa' },
  { title: 'Enbriologia · karena', pages: 3, file: 'karena' },
  { title: 'Enbriologia · gorputz-barrunbeak', pages: 4, file: '5' },
  { title: 'Hezur-sistema', pages: 4, file: '1' },
  { title: 'Enbriologia · hezur-sistema', pages: 4, file: '4' },
  { title: 'Muskulu-sistema', pages: 3, file: '2' },
  { title: 'Enbriologia · muskulu-sistema', pages: 2, file: '3' },
  { title: 'Enbriologia · zirkulazio-sistema', pages: 13, file: '7' },
  { title: 'Enbriologia · liseri-aparatua', pages: 8, file: '6' },
  { title: 'Enbriologia · 15. gaitik aurrera (2026–27)', pages: 16, file: 'hautaketa-15' },
]);
type Counts = { total: number; known: number; red: number; orange: number };
const noCounts: Counts = { total: 0, known: 0, red: 0, orange: 0 };
/** A figure (panel) of a page with names matching the current review filter, in course order. */
type Target = { doc: number; page: number; panel: number; labels: string[] };
type Rating = Mark | 'known' | null;
type ReviewFilter = 'red' | 'red-orange';

function matchesReview(mark: Mark | undefined, filter: ReviewFilter) {
  return mark === 1 || (mark === 2 && filter === 'red-orange');
}

function withRating(progress: FigureProgress, id: string, rating: Rating): FigureProgress {
  const marks = { ...progress.marks };
  const known = { ...progress.known };
  if (rating === 1 || rating === 2) marks[id] = rating;
  else delete marks[id];
  if (rating === 'known') known[id] = 1;
  else delete known[id];
  return { ...progress, marks, known };
}

const inCrop = (line: Line, [left, top, right, bottom]: number[]) => {
  const x = line.x + line.w / 2;
  const y = line.y + line.h / 2;
  return x >= left && x < right && y >= top && y < bottom;
};

/** Cache both groupings' common input. Failed requests can be retried. */
const pageLabels = new Map<string, Promise<{ lines: Line[]; boxes: Line[] } | null>>();
function labelsOf(page: string) {
  const cached = pageLabels.get(page);
  if (cached) return cached;
  const request = fetch(`/irudiak-pdf/${page}.jpg.json`)
    .then(response => {
      if (!response.ok) throw new Error('OCR page unavailable');
      return response.json();
    })
    .then(data => {
      if (!Array.isArray(data?.lines) || data.lines.length === 0) throw new Error('OCR lines unavailable');
      return { lines: data.lines as Line[], boxes: groupLabels(data.lines) };
    })
    .catch(() => {
      pageLabels.delete(page);
      return null;
    });
  pageLabels.set(page, request);
  return request;
}

/** The figures holding names matching the selected review marks, in document order. */
async function targetsOf(marks: Marks, filter: ReviewFilter): Promise<Target[]> {
  const where = new Map<string, [number, number]>();
  documents.forEach((d, doc) => { for (let p = d.firstPage; p <= d.lastPage; p++) where.set(pageId(doc, p), [doc, p]); });
  const byPage = new Map<string, number[]>();
  for (const [key, mark] of Object.entries(marks)) {
    if (!matchesReview(mark, filter)) continue;
    const page = key.replace(/-\d+$/, '');
    byPage.set(page, [...(byPage.get(page) ?? []), Number(key.slice(page.length + 1))]);
  }
  const out: Target[] = [];
  for (const [page, indexes] of byPage) {
    const at = where.get(page);
    const boxes = at && (await labelsOf(page))?.boxes;
    if (!at || !boxes) continue;
    panelsFor(page).forEach((crop, panel) => {
      const labels = indexes.filter(i => boxes[i] && inCrop(boxes[i], crop)).map(i => `${page}-${i}`);
      if (labels.length) out.push({ doc: at[0], page: at[1], panel, labels });
    });
  }
  return out.sort((a, b) => a.doc - b.doc || a.page - b.page || a.panel - b.panel);
}
const panelsByPage: Record<string, number[][]> = { ...legacyPanels, ...recentPanels };
const fullPage = [[0, 0, 1, 1]];

function pageId(doc: number, page: number) {
  return `${documents[doc].file}-${page}`;
}

function panelsFor(id: string) {
  return panelsByPage[id] ?? fullPage;
}

const percent = (fraction: number) => `${fraction * 100}%`;

/** The crop and the OCR hit areas share the source page's coordinates. */
function CourseFigure({
  id,
  title,
  crop,
  marks,
  ready,
  retry,
  markingEnabled,
  studyMode,
  revealed,
  known,
  coverKnown,
  reviewFilter,
  activeIndex,
  onMark,
  onReveal,
  onRate,
  onClosePopover,
  onCounts,
}: {
  id: string;
  title: string;
  crop: number[];
  marks: Marks;
  /** The saved marks for this page use the current box numbering. */
  ready: boolean;
  retry: number;
  markingEnabled: boolean;
  studyMode: boolean;
  revealed: Set<number>;
  /** Names rated "Badakit" (saved): shown uncovered with a green edge, unless `coverKnown`. */
  known: Known;
  coverKnown: boolean;
  reviewFilter: ReviewFilter | null;
  activeIndex: number | null;
  onMark: (index: number) => void;
  onReveal: (index: number) => void;
  onRate: (index: number, value: Mark | null) => void;
  onClosePopover: () => void;
  onCounts: (counts: Counts) => void;
}) {
  const [lines, setLines] = useState<Line[]>([]);
  const [imageSize, setImageSize] = useState<[number, number] | null>(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const popoverRef = useRef<HTMLDivElement>(null);
  const rawId = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const anchorName = `--study-spot-${rawId}`;
  const popoverId = `study-rate-${rawId}`;
  const src = `/irudiak-pdf/${id}.jpg${attempt ? `?retry=${attempt}` : ''}`;

  useEffect(() => {
    let live = true;
    const load = () => {
      void labelsOf(id).then(labels => {
        if (live && labels) setLines(labels.boxes);
      });
    };
    load();
    window.addEventListener('online', load);
    return () => {
      live = false;
      window.removeEventListener('online', load);
    };
  }, [id, attempt, retry]);

  const [left, top, right, bottom] = crop;
  const inFigure = lines
    .map((line, index) => ({ line, index }))
    .filter(({ line }) => inCrop(line, crop));
  const visibleLines = reviewFilter
    ? inFigure.filter(({ index }) => matchesReview(marks[`${id}-${index}`], reviewFilter))
    : inFigure;

  // what this figure's names stand at (saved ratings), for the bar above
  const total = inFigure.length;
  const knownN = inFigure.filter(({ index }) => known[`${id}-${index}`] && !marks[`${id}-${index}`]).length;
  const redN = inFigure.filter(({ index }) => marks[`${id}-${index}`] === 1).length;
  const orangeN = inFigure.filter(({ index }) => marks[`${id}-${index}`] === 2).length;
  useEffect(() => {
    onCounts({ total, known: knownN, red: redN, orange: orangeN });
  }, [onCounts, total, knownN, redN, orangeN]);

  useEffect(() => {
    const el = popoverRef.current;
    if (!el || typeof el.showPopover !== 'function') return;
    if (studyMode && activeIndex !== null) {
      if (!el.matches(':popover-open')) {
        try { el.showPopover(); } catch { /* ignore if disconnected */ }
      }
    } else if (el.matches(':popover-open')) {
      try { el.hidePopover(); } catch { /* ignore */ }
    }
  }, [studyMode, activeIndex]);

  useEffect(() => {
    if (!studyMode || activeIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (event.key === '1') {
        event.preventDefault();
        onRate(activeIndex, 1);
      } else if (event.key === '2') {
        event.preventDefault();
        onRate(activeIndex, 2);
      } else if (event.key === '3') {
        event.preventDefault();
        onRate(activeIndex, null);
      } else if (event.key === 'Escape') {
        onClosePopover();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [studyMode, activeIndex, onRate, onClosePopover]);

  const width = right - left;
  const height = bottom - top;
  const ratio = imageSize ? (imageSize[0] * width) / (imageSize[1] * height) : 1.42 * width / height;
  if (failed) {
    return (
      <div className={styles.message}>
        <p role="status">Irudia ezin izan da kargatu.</p>
        <button type="button" className={styles.control} onClick={() => { setAttempt(value => value + 1); setFailed(false); }}>
          Saiatu berriro
        </button>
      </div>
    );
  }

  const showSpots = imageSize && ready && (studyMode || markingEnabled);
  const activeMark = activeIndex !== null ? marks[`${id}-${activeIndex}`] : undefined;
  const activeKnown = activeIndex !== null && activeMark === undefined && Boolean(known[`${id}-${activeIndex}`]);
  const supportsPopover = typeof HTMLElement !== 'undefined' && Object.hasOwn(HTMLElement.prototype, 'popover');

  return (
    <div className={styles.stage}>
      <figure className={styles.figure} style={{ aspectRatio: ratio }} aria-busy={!imageSize}>
        {/* The original PDF raster contains both the illustration and the printed annotations. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={title}
          draggable={false}
          style={{ width: percent(1 / width), left: percent(-left / width), top: percent(-top / height) }}
          // the first figure comes in the page's own HTML and may have loaded before React listens
          ref={img => { if (!imageSize && img?.complete && img.naturalWidth) setImageSize([img.naturalWidth, img.naturalHeight]); }}
          onLoad={event => setImageSize([event.currentTarget.naturalWidth, event.currentTarget.naturalHeight])}
          onError={() => setFailed(true)}
        />
        {imageSize && <EmptyLineCover page={id} src={src} width={imageSize[0]} height={imageSize[1]} crop={crop} />}
        {!imageSize && <span className={styles.loading} role="status">Irudia kargatzen…</span>}
        {showSpots && visibleLines.map(({ line, index }) => {
          const x0 = Math.max(line.x, left);
          const y0 = Math.max(line.y, top);
          const mark = marks[`${id}-${index}`];
          const savedKnown = mark === undefined && Boolean(known[`${id}-${index}`]);
          // a name already known stays uncovered when coming back; red and orange ones are covered again to retry
          const isHidden = studyMode && !revealed.has(index) && !(savedKnown && !coverKnown);
          const isActive = studyMode && activeIndex === index;
          const isKnown = studyMode && !isHidden && savedKnown;
          const spotStyle: CSSProperties = {
            left: percent((x0 - left) / width),
            top: percent((y0 - top) / height),
            width: percent((Math.min(line.x + line.w, right) - x0) / width),
            height: percent((Math.min(line.y + line.h, bottom) - y0) / height),
            ...(isActive ? ({ anchorName } as CSSProperties) : {}),
          };
          const markLabel = mark === 1 ? 'gorriz markatuta' : 'laranjaz markatuta';
          const ariaLabel = isHidden
            ? `Ezkutatutako izena${mark === 1 ? ' (ez nekien)' : mark === 2 ? ' (erdizka)' : savedKnown ? ' (banekien)' : ''}. Sakatu erakusteko`
            : mark
              ? `${line.text} (${markLabel})`
              : line.text;
          return (
            <button
              type="button"
              key={index}
              className={styles.spot}
              data-mark={isHidden ? undefined : mark}
              data-was={isHidden ? (mark ?? (savedKnown ? 'known' : undefined)) : undefined}
              data-study={studyMode ? (isHidden ? 'hidden' : 'revealed') : undefined}
              data-active={isActive ? 'true' : undefined}
              data-known={isKnown ? 'true' : undefined}
              aria-label={ariaLabel}
              aria-pressed={studyMode ? !isHidden : Boolean(mark)}
              style={spotStyle}
              onClick={() => (studyMode ? onReveal(index) : onMark(index))}
            />
          );
        })}
      </figure>
      {studyMode && (
        <div
          ref={popoverRef}
          id={popoverId}
          popover="auto"
          className={styles.ratePopover}
          data-fallback-open={!supportsPopover && activeIndex !== null ? 'true' : undefined}
          style={{ positionAnchor: anchorName } as CSSProperties}
          onToggle={event => {
            if (event.newState === 'closed' && !event.currentTarget.matches(':popover-open')) {
              onClosePopover();
            }
          }}
        >
          {activeIndex !== null && (
            <div className={styles.rateGroup} role="group" aria-label="Baloratu izena">
              <button
                type="button"
                className={`${styles.rateBtn} ${styles.rateRed}`}
                aria-pressed={activeMark === 1}
                onClick={() => onRate(activeIndex, 1)}
              >
                <i className={styles.red} aria-hidden="true" />
                Ez dakit
              </button>
              <button
                type="button"
                className={`${styles.rateBtn} ${styles.rateOrange}`}
                aria-pressed={activeMark === 2}
                onClick={() => onRate(activeIndex, 2)}
              >
                <i className={styles.orange} aria-hidden="true" />
                Erdizka
              </button>
              <button
                type="button"
                className={`${styles.rateBtn} ${styles.rateKnown}`}
                aria-pressed={activeKnown}
                onClick={() => onRate(activeIndex, null)}
              >
                <i className={styles.green} aria-hidden="true" />
                Badakit
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export function CourseFigures() {
  const [{ doc, page, panel }, setSelection] = useState({ doc: 0, page: 1, panel: 0 });
  const [markingEnabled, setMarkingEnabled] = useState(true);
  const [studyMode, setStudyMode] = useState(true);
  const [revealed, setRevealed] = useState<Set<number>>(() => new Set());
  /** "Ezkutatu denak": the names already known are covered too, until the figure changes. */
  const [coverKnown, setCoverKnown] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [counts, setCounts] = useState<Counts>(noCounts);
  const [progress, setProgress] = useState<FigureProgress | null>(null);
  const unsaved = useRef(new Map<string, Rating>());
  const writeQueue = useRef(Promise.resolve());
  const [retry, setRetry] = useState(0);
  /** "Hutsak bakarrik": review the selected marks, figure after figure. */
  const [focus, setFocus] = useState(false);
  const [reviewFilter, setReviewFilter] = useState<ReviewFilter>('red-orange');
  const [targets, setTargets] = useState<Target[] | null>(null);

  const withUnsaved = useCallback((saved: FigureProgress) => {
    let next = saved;
    for (const [id, rating] of unsaved.current) {
      const page = id.slice(0, id.lastIndexOf('-'));
      if (!Object.hasOwn(saved.pending, page)) next = withRating(next, id, rating);
    }
    return next;
  }, []);

  useEffect(() => {
    const keys = figureProgressKeys();
    let live = true;
    const load = () => {
      if (!live) return;
      carryImageProgress();
      const saved = readFigureProgress(keys);
      if (saved) setProgress(withUnsaved(saved));
      else setProgress(current => current ?? emptyFigureProgress);
    };
    queueMicrotask(load);
    const onStorage = (event: StorageEvent) => {
      if (event.key === null || Object.values(keys).includes(event.key)) load();
      if (event.key === keys.marks || event.key === keys.known || event.key === keys.grouping) {
        setRetry(attempt => attempt + 1);
      }
    };
    const retryOnConnect = () => setRetry(attempt => attempt + 1);
    window.addEventListener('storage', onStorage);
    window.addEventListener('online', retryOnConnect);
    return () => {
      live = false;
      window.removeEventListener('storage', onStorage);
      window.removeEventListener('online', retryOnConnect);
    };
  }, [withUnsaved]);

  const document = documents[doc];
  const id = pageId(doc, page);
  const panels = panelsFor(id);
  const first = page === document.firstPage && panel === 0;
  const last = page === document.lastPage && panel === panels.length - 1;
  const { marks, known, pending } = progress ?? emptyFigureProgress;
  const progressReady = progress !== null;
  const needsMigration = Object.hasOwn(pending, id);
  const pendingRatings = Object.values(pending).some(page =>
    Object.values(page.marks).some(mark => matchesReview(mark, reviewFilter)),
  );

  useEffect(() => {
    if (!progressReady) return;
    let live = true;
    const keys = figureProgressKeys();
    const saved = readFigureProgress(keys);
    // Each page is independently usable as soon as we have its OCR data.
    void Promise.all(Object.keys(saved?.pending ?? {}).map(async page => {
      const labels = await labelsOf(page);
      if (!live || !labels) return;
      const moved = await updateFigureProgress(keys, emptyFigureProgress, current =>
        live ? migrateFigurePage(current, page, labels.lines) : current,
      );
      if (live && moved.saved) {
        carryImageProgress();
        setProgress(withUnsaved(readFigureProgress(keys) ?? moved.value));
      }
    }));
    return () => { live = false; };
  }, [id, progressReady, retry, withUnsaved]);

  // Keep the review figures current as the ratings or filter change.
  const jumpPending = useRef(false);
  useEffect(() => {
    if (!focus) return;
    let live = true;
    targetsOf(marks, reviewFilter).then(list => {
      if (!live) return;
      setTargets(list);
      if (jumpPending.current && list.length > 0) {
        jumpPending.current = false;
        const here = list.some(t => t.doc === doc && t.page === page && t.panel === panel);
        if (!here && list[0]) selectFigure(list[0]);
      }
    });
    return () => { live = false; };
    // the figure shown is read only for the first jump
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focus, marks, retry, reviewFilter]);
  const order = (t: { doc: number; page: number; panel: number }) => t.doc * 1e6 + t.page * 1e3 + t.panel;
  const here = order({ doc, page, panel });
  const prevTarget = targets?.filter(t => order(t) < here).at(-1);
  const nextTarget = targets?.find(t => order(t) > here);
  const targetAt = targets ? targets.findIndex(t => order(t) === here) : -1;
  const gaps = new Set(targets?.flatMap(target => target.labels)).size;

  function toggleFocus() {
    clearStudySession();
    if (focus) {
      setFocus(false);
      return;
    }
    jumpPending.current = true;
    setTargets(null);
    setFocus(true);
    setStudyMode(true);
  }

  function changeReviewFilter(filter: ReviewFilter) {
    clearStudySession();
    jumpPending.current = true;
    setTargets(null);
    setReviewFilter(filter);
  }

  function clearStudySession() {
    setRevealed(new Set());
    setCoverKnown(false);
    setActiveIndex(null);
  }

  function selectFigure(next: { doc: number; page: number; panel: number }) {
    setSelection(next);
    clearStudySession();
  }

  function step(direction: -1 | 1) {
    if (focus) {
      const to = direction > 0 ? nextTarget : prevTarget;
      if (to) selectFigure(to);
      return;
    }
    const nextPanel = panel + direction;
    if (nextPanel >= 0 && nextPanel < panels.length) {
      selectFigure({ doc, page, panel: nextPanel });
      return;
    }
    const nextPage = page + direction;
    if (nextPage < document.firstPage || nextPage > document.lastPage) return;
    selectFigure({ doc, page: nextPage, panel: direction > 0 ? 0 : panelsFor(pageId(doc, nextPage)).length - 1 });
  }

  function saveRating(index: number, rate: (previous?: Mark) => Rating) {
    const keys = figureProgressKeys();
    const label = `${id}-${index}`;
    writeQueue.current = writeQueue.current.then(async () => {
      const result = await updateFigureProgress(keys, progress ?? emptyFigureProgress, saved => {
        const current = withUnsaved(saved);
        if (Object.hasOwn(current.pending, id)) return current;
        const rating = rate(current.marks[label]);
        unsaved.current.set(label, rating);
        return withRating(current, label, rating);
      });
      if (result.saved) {
        for (const label of unsaved.current.keys()) {
          const page = label.slice(0, label.lastIndexOf('-'));
          if (!Object.hasOwn(result.value.pending, page)) unsaved.current.delete(label);
        }
      }
      setProgress(withUnsaved(result.saved ? readFigureProgress(keys) ?? result.value : result.value));
    });
  }

  function mark(index: number) {
    saveRating(index, previous => previous === 1 ? 2 : previous === 2 ? null : 1);
  }

  function revealSpot(index: number) {
    setRevealed(prev => {
      if (prev.has(index)) return prev;
      const next = new Set(prev);
      next.add(index);
      return next;
    });
    setActiveIndex(index);
  }

  function rateSpot(index: number, value: Mark | null) {
    saveRating(index, () => value ?? 'known');
    setActiveIndex(null);
  }

  function changeStudyMode(enabled: boolean) {
    if (enabled === studyMode) return;
    clearStudySession();
    if (!enabled) {
      setFocus(false);
      setMarkingEnabled(true);
    }
    setStudyMode(enabled);
  }

  return (
    <div className={styles.root}>
      <div className={styles.toolbar}>
        <div className={styles.modePicker} role="group" aria-label="Irudiak erabiltzeko modua">
          <button type="button" className={styles.control} aria-pressed={studyMode} onClick={() => changeStudyMode(true)}>
            <IconBook size={17} /> Ikasi
          </button>
          <button type="button" className={styles.control} aria-pressed={!studyMode} onClick={() => changeStudyMode(false)}>
            <IconSearch size={16} /> Arakatu
          </button>
        </div>
        <div className={styles.filters}>
          <label>
            <span>Dokumentua</span>
            <select className="study-select" title={document.title} disabled={focus} value={doc} onChange={event => {
              const next = Number(event.target.value);
              selectFigure({ doc: next, page: documents[next].firstPage, panel: 0 });
            }}>
              {documents.map((item, index) => <option key={item.title} value={index}>{item.title}</option>)}
            </select>
            <b className={styles.documentName} aria-hidden="true">{document.title}</b>
          </label>
          <label>
            <span>PDFko orria</span>
            <select className="study-select" disabled={focus} value={page} onChange={event => selectFigure({ doc, page: Number(event.target.value), panel: 0 })}>
              {Array.from({ length: document.lastPage - document.firstPage + 1 }, (_, index) => {
                const number = document.firstPage + index;
                return <option key={number} value={number}>{number}</option>;
              })}
            </select>
          </label>
        </div>
        <nav className={styles.paging} aria-label="PDFetako irudien nabigazioa">
          <button type="button" className={styles.control} title={focus ? 'Aurreko hutsa' : 'Aurrekoa'} disabled={focus ? !prevTarget : first} onClick={() => step(-1)}>
            <IconPrev size={18} /><span>{focus ? 'Aurreko hutsa' : 'Aurrekoa'}</span>
          </button>
          <span className={styles.position} aria-live="polite" aria-atomic="true">
            <b>{page}. orria</b> · {panel + 1}/{panels.length} irudia
            {focus && targets && targets.length > 0 && (
              <span className={styles.focusPos}>Hutsak dituzten irudiak · {targetAt >= 0 ? `${targetAt + 1}/` : ''}{targets.length}</span>
            )}
          </span>
          <button type="button" className={styles.control} title={focus ? 'Hurrengo hutsa' : 'Hurrengoa'} disabled={focus ? !nextTarget : last} onClick={() => step(1)}>
            <span>{focus ? 'Hurrengo hutsa' : 'Hurrengoa'}</span><IconNext size={18} />
          </button>
        </nav>
      </div>
      <div className={styles.markingBar} data-review={focus}>
        <button
          type="button"
          className={`${styles.control} ${styles.markingToggle} ${styles.focusToggle}`}
          aria-pressed={focus}
          onClick={toggleFocus}
          title="Berrikusi markatutako izenak, irudiz irudi"
        >
          <IconSliders size={16} />
          Hutsak bakarrik{focus && targets ? ` (${gaps})` : ''}
        </button>
        {focus && (
          <div className={styles.reviewControls}>
            <label className={styles.reviewFilter}>
              Berrikusteko markak
              <select
                className="study-select"
                value={reviewFilter}
                onChange={event => changeReviewFilter(event.target.value === 'red' ? 'red' : 'red-orange')}
              >
                <option value="red-orange">Ez dakit + Erdizka</option>
                <option value="red">Ez dakit bakarrik</option>
              </select>
            </label>
            {targets?.[0] && (
              <button type="button" className={styles.control} onClick={() => selectFigure(targets[0])}>
                <IconRestart size={16} /> Hasi berriro
              </button>
            )}
          </div>
        )}
        {studyMode ? (
          <>
            <p className={styles.legend} aria-live="polite">
              {focus && targets && targets.length === 0 ? (
                pendingRatings
                  ? <span>Gordetako marka batzuk egokitzeko daude.</span>
                  : <span>{reviewFilter === 'red'
                    ? 'Ez dago «Ez dakit» gisa markatutako izenik.'
                    : 'Ez dago «Ez dakit» edo «Erdizka» gisa markatutako izenik.'}</span>
              ) : (
                <span>{focus
                  ? reviewFilter === 'red'
                    ? 'Gorriz markatutako izenak daude estalita.'
                    : 'Gorriz eta laranjaz markatutako izenak daude estalita.'
                  : 'Sakatu kaxa bat izena ikusteko eta baloratzeko.'}</span>
              )}
              {counts.total > 0 && !needsMigration && (
                <span className={styles.tally} aria-label="Irudi honetako izenak">
                  {!focus && <span className={styles.legendStep} title="Badakit"><i className={styles.green} aria-hidden="true" /><span className="sr-only">Badakit </span>{counts.known}</span>}
                  <span className={styles.legendStep} title="Ez dakit"><i className={styles.red} aria-hidden="true" /><span className="sr-only">Ez dakit </span>{counts.red}</span>
                  {(!focus || reviewFilter === 'red-orange') && <span className={styles.legendStep} title="Erdizka"><i className={styles.orange} aria-hidden="true" /><span className="sr-only">Erdizka </span>{counts.orange}</span>}
                  {!focus && <span className={styles.studyCount}>
                    {counts.known}/{counts.total} badakizu
                    <span aria-hidden="true"><i style={{ width: percent(counts.known / counts.total) }} /></span>
                  </span>}
                </span>
              )}
            </p>
            <button
              type="button"
              className={`${styles.control} ${styles.resetBtn}`}
              disabled={revealed.size === 0 && (focus || coverKnown || counts.known === 0)}
              onClick={() => { clearStudySession(); setCoverKnown(!focus); }}
            >
              <IconRestart size={16} /> Ezkutatu denak
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              className={`${styles.control} ${styles.markingToggle}`}
              aria-pressed={markingEnabled}
              onClick={() => setMarkingEnabled(enabled => !enabled)}
            >
              <IconTag size={16} />
              Markatu izenak
            </button>
            {markingEnabled && <p className={styles.legend}>
              <span>Sakatu irudiko izena</span>
              <span className={styles.legendSequence}>
                <span className={styles.legendStep}><i className={styles.red} aria-hidden="true" /> Ez dakit</span>
                <span aria-hidden="true">→</span>
                <span className={styles.legendStep}><i className={styles.orange} aria-hidden="true" /> Erdizka</span>
                <span aria-hidden="true">→</span>
                <span>Kendu</span>
              </span>
            </p>}
            {!markingEnabled && <p className={styles.legend}>Irudiak jatorrizko izenekin eta geziekin.</p>}
          </>
        )}
      </div>
      <CourseFigure
        key={id}
        id={id}
        title={`${document.title}, ${page}. orria, ${panel + 1}. irudia`}
        crop={panels[panel]}
        marks={marks}
        ready={progressReady && !needsMigration}
        retry={retry}
        markingEnabled={markingEnabled}
        studyMode={studyMode}
        revealed={revealed}
        known={known}
        coverKnown={coverKnown}
        reviewFilter={focus && studyMode ? reviewFilter : null}
        activeIndex={activeIndex}
        onMark={mark}
        onReveal={revealSpot}
        onRate={rateSpot}
        onClosePopover={() => setActiveIndex(null)}
        onCounts={setCounts}
      />
      {needsMigration && (
        <div className={styles.message}>
          <p role="status">Orri honetako markak egokitzeko daude.</p>
          <button type="button" className={styles.control} onClick={() => setRetry(attempt => attempt + 1)}>
            Saiatu berriro
          </button>
        </div>
      )}
      <p className={styles.note}>Markak gailu honetan gordetzen dira.</p>
    </div>
  );
}
