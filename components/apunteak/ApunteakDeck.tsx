'use client';

import Link from 'next/link';
import { Wordmark } from '@/components/shell/LandNav';
import { StudyMenu } from '@/components/shell/NavMenu';
import { Fragment, useEffect, useEffectEvent, useRef, useState, useSyncExternalStore, type RefObject, type CSSProperties, type ReactNode } from 'react';
import { deckSchemeOf, stepNotTaught, type Deck, type DeckItem, type DeckRecap, type DeckSlide } from '@/content/apunteak';
import type { StudyGuide } from '@/content/apunteak/guide-types';
import { partStateAt, plateOf, recapTree, stageIndexOf, type LiveSchemeDef, type PlateView, type RecapCell, type StagePlate } from '@/content/sim-scheme';
import { topicLabel } from '@/content/topic-no';
import { namedParts } from '@/content/apunteak/named';
import { GUTTER_CHARS, PLATE_H, wrap } from '@/components/shell/scheme/EskemaPlate';
import { StudyPlate } from './StudyPlate';
import { VisualMap } from './VisualMap';
import { mapColors, mapMentions, visibleParts, type StudyPart } from '@/content/apunteak/study-map';
import { setReadingMode, useReadingMode } from './grades';
import { COL_MIN, RecapBlock, type RecapQuiz } from '@/components/shell/scheme/EskemaRecap';
import { markWeak, useWeakNames } from '@/components/shell/scheme/weakNames';
import eskema from '@/components/shell/scheme/eskema.module.css';
import { gradeOf, setFocusMode, setFullNotes, setGrade, setRailFolded, useFocusMode, useFullNotes, useGrades, useRailFolded, type Grade } from './grades';
import { Highlighter } from './Highlighter';
import { clearSlideHighlights, countBySlide, useHighlights, type HlMap } from './highlights';
import { DeckTopicPicker } from './DeckTopicPicker';
import { IconExpand, IconShrink } from '@/components/shell/icons';
import styles from './apunteak.module.css';

export interface DeckStage {
  id: string;
  title: string;
  has3D: boolean;
  /** Start time (0..1) of each beat in the simulator: «3D» opens the stage there. */
  beatAt: number[];
}

interface Props {
  deck: Deck;
  guide: StudyGuide;
  definitions: Record<string, { name: string; definition: string; fate?: string }>;
  stages: DeckStage[];
  /** The original notes sentences each slide cites, in order (blue = not mentioned this year). */
  original: Record<string, { text: string; blue: boolean }[]>;
}

type Page = { kind: 'cover'; id: 'azala' } | DeckItem | { kind: 'summary'; id: 'laburpena' };

/* ——— Where we are: the hash names the page, so a link or a reload keeps it (no state to restore). ——— */
const hashListeners = new Set<() => void>();
const readHash = () => decodeURIComponent(window.location.hash.slice(1));
function useHash() {
  return useSyncExternalStore(
    (cb) => {
      hashListeners.add(cb);
      window.addEventListener('hashchange', cb);
      return () => {
        hashListeners.delete(cb);
        window.removeEventListener('hashchange', cb);
      };
    },
    readHash,
    () => '',
  );
}
function goTo(id: string) {
  window.history.replaceState(null, '', `#${id}`);
  hashListeners.forEach((f) => f());
  window.scrollTo({ top: 0 });
}

const GRADES: { g: Grade; label: string; key: string }[] = [
  { g: 'ez', label: 'Ez dakit', key: '1' },
  { g: 'zalantza', label: 'Zalantza', key: '2' },
  { g: 'bai', label: 'Badakit', key: '3' },
];

/*
 * ——— Inline marks: [[k:…]] key, [[x:…]] gone, [[n:…]] number, [[u:…]] blue, [[<group>:…]] origin. ———
 * The history app's lesson: a highlighter, not an underline. Key words get a yellow marker; origin
 * words are written in their lineage's colour on a soft marker of the same colour (the drawing uses
 * the same colour); numbers are bold violet. On the active step the markers draw in, one after
 * another. Pointing at an origin word lights that lineage in the drawing, and the reverse.
 */
function Marked({
  text,
  def,
  litGroup = null,
  onGroup,
}: {
  text: string;
  def: LiveSchemeDef;
  litGroup?: string | null;
  onGroup?: (group: string | null) => void;
}) {
  const out: ReactNode[] = [];
  const re = /\[\[([a-z0-9]+):(.*?)\]\]/g;
  let last = 0;
  let n = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const [, tag, body] = m;
    const group = def.groups.find((g) => g.id === tag);
    const drawn = group || tag === 'k';
    const style = { ...(group ? { '--c': group.color } : {}), ...(drawn ? { '--d': `${120 + 140 * n++}ms` } : {}) } as CSSProperties;
    out.push(
      <span
        key={m.index}
        className={
          group
            ? `${styles.mOrigin} ${litGroup === group.id ? styles.mLit : ''}`
            : tag === 'k'
              ? styles.mKey
              : tag === 'x'
                ? styles.mGone
                : tag === 'u'
                  ? styles.mBlue
                  : styles.mNum
        }
        style={style}
        title={group ? `Jatorria: ${group.title}` : tag === 'u' ? 'Apunteetan urdinez: aurten klasean ez da aipatu' : tag === 'x' ? 'Desagertzen da' : undefined}
        onPointerEnter={group && onGroup ? () => onGroup(group.id) : undefined}
        onPointerLeave={group && onGroup ? () => onGroup(null) : undefined}
      >
        {body}
      </span>,
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}

/** The course's default drawing: seen from the front, the embryo's right on the viewer's left. */
/**
 * Names that show at a beat, spread apart in each side gutter so none sits on another (the slides
 * show every name at once by the last step). Keeps each name's order and pulls it as little as it
 * can from where the plate put it; the leader still joins it to its part.
 */
function spreadNames(plate: StagePlate, beat: number): StagePlate {
  const LH = 11;
  const GAP = 3;
  const items = plate.parts
    .map((p) => ({ p, st: partStateAt(p, beat) }))
    .filter(({ p, st }) => st.shown && st.label && p.labelAt && p.labelAt[0] !== 150)
    .map(({ p, st }) => {
      const n = wrap(st.label!).length + (st.sub ? wrap(st.sub, GUTTER_CHARS + 3).length : 0);
      return { id: p.id, left: p.labelAt![0] < 150, y: p.labelAt![1], h: n * LH + 3 };
    });
  const moved = new Map<string, number>();
  for (const left of [true, false]) {
    const col = items.filter((i) => i.left === left).sort((a, b) => a.y - b.y);
    if (col.length < 2) continue;
    const top = col.map((i) => i.y - i.h / 2);
    for (let k = 1; k < col.length; k++) top[k] = Math.max(top[k], top[k - 1] + col[k - 1].h + GAP);
    const floor = PLATE_H - 2;
    if (top[col.length - 1] + col[col.length - 1].h > floor) {
      top[col.length - 1] = floor - col[col.length - 1].h;
      for (let k = col.length - 2; k >= 0; k--) top[k] = Math.min(top[k], top[k + 1] - col[k].h - GAP);
    }
    col.forEach((i, k) => {
      const y = top[k] + i.h / 2;
      if (Math.abs(y - i.y) > 0.5) moved.set(i.id, y);
    });
  }
  if (!moved.size) return plate;
  return { ...plate, parts: plate.parts.map((p) => (moved.has(p.id) ? { ...p, labelAt: [p.labelAt![0], moved.get(p.id)!] as [number, number] } : p)) };
}

const FRONT_VIEW: PlateView = { name: 'Aurretik ikusita', left: 'eskuina', right: 'ezkerra' };

/** The lineage a scheme node belongs to (its part's own group wins). */
const groupOfPart = (def: LiveSchemeDef, p: { group?: string; node?: string }) =>
  p.group ?? (p.node ? def.nodes.find((x) => x.id === p.node)?.group : undefined);

/** A line wholly in blue (`[[u:…]]` from start to end): not mentioned in class this year. */
const allBlue = (text: string) => /^\[\[u:[^\]]*\]\]$/.test(text.trim());
/** Every step of the slide is blue: the whole slide was not mentioned this year. */
const slideNotTaught = (week: number, s: DeckSlide) => s.steps.every((st) => stepNotTaught(week, st));

type StudyBlock = StudyGuide['blocks'][number] & { number: number; slides: DeckSlide[] };

/** Split first so a hidden opening slide cannot move its neighbours into the previous block. */
function studyBlocks(guide: StudyGuide, slides: DeckSlide[], week: number, full: boolean): StudyBlock[] {
  const starts = guide.blocks.map(block => slides.findIndex(s => s.id === block.start));
  return guide.blocks.map((block, i) => ({
    ...block,
    number: i + 1,
    slides: slides.slice(starts[i], starts[i + 1]).filter(s => full || !slideNotTaught(week, s)),
  })).filter(block => block.slides.length > 0);
}

/**
 * «Apunte bisualak»: the topic's notes, reorganised into study slides. Each slide puts the stage's
 * drawing large on the left (it builds as you go through the steps, like the simulator's Eskema) and
 * the notes on the right, every sentence kept; the notes' own figure opens full size; «Errepasoa»
 * slides close each section with the lineage trees. Arrow keys walk steps, then slides.
 */
export function ApunteakDeck({ deck, guide, stages, original, definitions }: Props) {
  const def: LiveSchemeDef = deckSchemeOf(deck.week) ?? { week: deck.week, title: deck.title, groups: [], nodes: [], plates: [] };
  const pages: Page[] = [{ kind: 'cover', id: 'azala' }, ...deck.items, { kind: 'summary', id: 'laburpena' }];
  const hash = useHash();
  const at = Math.max(0, pages.findIndex((p) => p.id === hash));
  const page = pages[at];
  const grades = useGrades(deck.week);
  const hls = useHighlights(deck.week);
  const hlCount = countBySlide(hls);
  const full = useFullNotes();
  const [railOpen, setRailOpen] = useState(false);
  const [review, setReview] = useState<string[]>([]);
  /** «Fokua»: no top bar, only the slide; the index rail folds away on its own switch. */
  const focus = useFocusMode();
  const folded = useRailFolded();

  const slides = deck.items.filter((i): i is DeckSlide => i.kind === 'slide');
  const stageIndex = stageIndexOf(stages.map((s) => s.id));
  const titleOf = (p: Page) =>
    p.kind === 'cover' ? 'Azala' : p.kind === 'summary' ? 'Laburpena' : p.kind === 'recap' ? `Errepasoa ${def.recaps?.find((r) => r.id === p.recap)?.number ?? ''}` : p.title;
  const go = (k: number) => {
    if (!pages[k]) return;
    if (!review.includes(pages[k].id)) setReview([]);
    goTo(pages[k].id);
  };
  const blocks = studyBlocks(guide, slides, deck.week, full);
  const inScope = blocks.flatMap(block => block.slides);
  const weak = inScope.filter(s => ['ez', 'zalantza'].includes(grades[s.id]));
  const reviewIndex = review.indexOf(page.id);
  const startReview = () => {
    if (!weak.length) return;
    setReview(weak.map(s => s.id));
    goTo(weak[0].id);
  };
  // «Aurten emandakoa»: the arrows step over what the notes set wholly in blue — a slide, or a review
  // whose slides are all blue. The index still opens them (marked blue), and «Osoa» walks through them.
  const skipped = (k: number) => {
    const p = pages[k];
    if (reviewIndex >= 0 && p && p.kind !== 'cover' && p.kind !== 'summary') return !review.includes(p.id);
    if (full || !p) return false;
    if (p.kind === 'slide') return slideNotTaught(deck.week, p);
    if (p.kind !== 'recap') return false;
    const own: DeckSlide[] = [];
    for (let j = k - 1; j > 0 && pages[j].kind !== 'recap'; j--) if (pages[j].kind === 'slide') own.push(pages[j] as DeckSlide);
    return own.length > 0 && own.every((x) => slideNotTaught(deck.week, x));
  };
  const nextAt = (() => {
    let k = at + 1;
    while (k < pages.length - 1 && skipped(k)) k++;
    return k;
  })();
  const prevAt = (() => {
    let k = at - 1;
    while (k > 0 && skipped(k)) k--;
    return k;
  })();
  const prev = prevAt >= 0 ? pages[prevAt] : null;
  const next = nextAt < pages.length ? pages[nextAt] : null;
  const known = inScope.filter((s) => gradeOf(grades, s.id) === 'bai').length;

  // «Fokua» as in the simulator: the bars go and the browser goes full screen; leaving one leaves both.
  const enterFocus = () => {
    setFocusMode(true);
    const el = document.documentElement;
    if (el.requestFullscreen && !document.fullscreenElement) void el.requestFullscreen().catch(() => {});
  };
  const leaveFocus = () => {
    setFocusMode(false);
    if (document.fullscreenElement) void document.exitFullscreen().catch(() => {});
  };
  const onFullscreen = useEffectEvent(() => {
    if (!document.fullscreenElement && focus) setFocusMode(false);
  });
  useEffect(() => {
    const f = () => onFullscreen();
    document.addEventListener('fullscreenchange', f);
    return () => document.removeEventListener('fullscreenchange', f);
  }, []);

  // Keys for the whole page: grades (1/2/3) and, on pages without steps, the arrows.
  const onKey = useEffectEvent((e: KeyboardEvent) => {
    if (e.defaultPrevented || document.querySelector('[aria-modal="true"]') || (e.target instanceof Element && e.target.closest('input, textarea, [contenteditable]'))) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === 'f' || e.key === 'F') return focus ? leaveFocus() : enterFocus();
    if (e.key === 'i' || e.key === 'I') return setRailFolded(!folded);
    if (e.key === 'Escape' && focus) return leaveFocus();
    if (page.kind === 'slide') {
      const g = GRADES.find((x) => x.key === e.key);
      if (g) setGrade(deck.week, page.id, gradeOf(grades, page.id) === g.g ? null : g.g);
      return; // the slide walks its own steps with the arrows
    }
    if (e.key === 'ArrowRight' || e.key === 'PageDown') go(nextAt);
    if (e.key === 'ArrowLeft' || e.key === 'PageUp') go(prevAt);
  });
  useEffect(() => {
    const h = (e: KeyboardEvent) => onKey(e);
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, []);

  // Keep the source section numbers next to individual items, including optional ones.
  const rail = deck.items.map((it) => {
    const blockIndex = guide.blocks.findIndex(block => block.start === it.id);
    const g = it.kind === 'slide' ? gradeOf(grades, it.id) : null;
    const blue = it.kind === 'slide' && slideNotTaught(deck.week, it);
    return (
      <Fragment key={it.id}>
        {blockIndex >= 0 && (
          <li className={styles.railHead}>
            <b>{blockIndex + 1}</b> {guide.blocks[blockIndex].title}
          </li>
        )}
        <li>
          <button
            type="button"
            className={`${styles.railItem} ${it.kind === 'recap' ? styles.railRecap : ''} ${blue ? styles.railBlue : ''} ${page.id === it.id ? styles.railOn : ''}`}
            title={blue ? 'Apunteetan urdinez: aurten klasean ez da aipatu' : undefined}
            aria-current={page.id === it.id ? 'page' : undefined}
            onClick={() => {
              setReview([]);
              goTo(it.id);
              setRailOpen(false);
            }}
          >
            {it.kind === 'recap' ? <span className={styles.railIcon}>↺</span> : <span className={`${styles.dot} ${g ? styles[`dot_${g}`] : ''}`} aria-hidden="true" />}
            <span>{it.kind === 'slide' ? it.title : titleOf(it)}</span>
            {it.kind === 'slide' && (
              <em>
                {(hlCount.get(it.id) ?? 0) > 0 && (
                  <i className={styles.railHl} title="Azpimarrak dituzu hemen">
                    ✎
                  </i>
                )}
                {blue ? 'aurten ez' : it.section}
              </em>
            )}
          </button>
        </li>
      </Fragment>
    );
  });

  return (
    <div className={`${styles.page} ${focus ? styles.focus : ''} ${folded ? styles.folded : ''}`}>
      {/* In «Fokua» the bar is gone: two quiet corner keys bring back the index and the bar. */}
      {(focus || folded) && (
        <div className={styles.cornerKeys}>
          <button
            type="button"
            className={folded ? undefined : styles.cornerDrawer}
            onClick={() => (folded ? setRailFolded(false) : setRailOpen((o) => !o))}
            title="Aurkibidea (I)"
          >
            ☰ Aurkibidea
          </button>
          {focus && (
            <button type="button" className="icon-btn" onClick={leaveFocus} aria-label="Irten foku modutik" data-tip="Irten: barrak berriro · F" data-tip-pos="left">
              <IconShrink size={16} />
            </button>
          )}
        </div>
      )}
      <header className={styles.top}>
        <Link href="/" className={styles.brand} aria-label="EnbrioAtlas, hasiera">
          <Wordmark size={20} />
        </Link>
        <StudyMenu current="apunteak" />
        <DeckTopicPicker key={deck.week} week={deck.week} />
        <button type="button" className={styles.railToggle} onClick={() => setRailOpen((o) => !o)} aria-expanded={railOpen}>
          ☰ Aurkibidea
        </button>
        <span className={styles.count}>
          {at + 1} / {pages.length}
        </span>
        <span className={styles.knownPill} title="«Badakit» markatutako diapositibak">
          ✓ {known}/{inScope.length}
        </span>
        <div className={styles.mode} role="group" aria-label="Zer erakutsi">
          <button type="button" aria-pressed={!full} className={!full ? styles.modeOn : ''} onClick={() => { setReview([]); setFullNotes(false); }} title="Apunteetan urdinez dagoena (aurten klasean aipatu gabea) tolestuta">
            Aurten emandakoa
          </button>
          <button type="button" aria-pressed={full} className={full ? styles.modeOn : ''} onClick={() => { setReview([]); setFullNotes(true); }} title="Apunte osoak, urdinezkoak barne">
            Osoa
          </button>
        </div>
        <Legend def={def} />
        <button type="button" className="icon-btn" onClick={enterFocus} aria-label="Pantaila osoa" data-tip="Pantaila osoan ikusi · F" data-tip-pos="bottom-end">
          <IconExpand size={15} />
        </button>
        <Link href={`/astea/${deck.week}`} className={styles.topLink}>
          Simulagailua →
        </Link>
      </header>

      <div className={styles.body}>
        <nav className={`${styles.rail} ${railOpen ? styles.railShown : ''}`} aria-label="Aurkibidea">
          <button type="button" className={styles.railFold} onClick={() => setRailFolded(true)} title="Aurkibidea tolestu (I)">
            ‹ Tolestu
          </button>
          <ul>
            <li>
              <button type="button" className={`${styles.railItem} ${page.kind === 'cover' ? styles.railOn : ''}`} onClick={() => { go(0); setRailOpen(false); }}>
                <span className={styles.railIcon}>◇</span>
                <span>Gaiaren mapa</span>
              </button>
            </li>
            {rail}
            <li>
              <button type="button" className={`${styles.railItem} ${page.kind === 'summary' ? styles.railOn : ''}`} onClick={() => { go(pages.length - 1); setRailOpen(false); }}>
                <span className={styles.railIcon}>≡</span>
                <span>Laburpena</span>
              </button>
            </li>
          </ul>
        </nav>
        {railOpen && <button type="button" className={styles.railScrim} aria-label="Itxi aurkibidea" onClick={() => setRailOpen(false)} />}

        <main className={styles.main}>
          {page.kind === 'cover' && <Cover deck={deck} question={guide.question} blocks={blocks} grades={grades} onStart={() => go(nextAt)} weak={weak.length} onReview={startReview} />}
          {page.kind === 'slide' && (
            <SlideView
              key={page.id}
              slide={page}
              recap={reviewIndex >= 0 || deck.items.some(item => item.kind === 'recap') ? undefined : blocks.find(b => b.slides.at(-1)?.id === page.id)}
              definitions={definitions}
              review={reviewIndex >= 0 ? { index: reviewIndex, total: review.length, exit: () => setReview([]) } : null}
              def={def}
              stage={stages.find((s) => s.id === page.stage)!}
              stages={stages}
              week={deck.week}
              number={slides.indexOf(page) + 1}
              total={slides.length}
              original={original[page.id] ?? []}
              full={full}
              onPrev={() => go(prevAt)}
              onNext={() => go(nextAt)}
            />
          )}
          {page.kind === 'recap' && <RecapPage key={page.id} item={page} def={def} stageIndex={stageIndex} stages={stages} week={deck.week} />}
          {page.kind === 'summary' && <Summary deck={deck} blocks={blocks} def={def} grades={grades} full={full} hls={hls} weak={weak.length} onReview={startReview} />}
        </main>
      </div>

      <footer className={styles.foot}>
        <button type="button" className={styles.prev} aria-label="Aurreko diapositiba" disabled={!prev} onClick={() => go(prevAt)}>
          <span aria-hidden="true">←</span>
          <span>
            <b>Aurrekoa</b>
            {prev && <small>{titleOf(prev)}</small>}
          </span>
        </button>

        <div className={styles.footMid}>
          {page.kind === 'slide' ? (
            <div className={styles.grades} role="group" aria-label="Nola dakizu diapositiba hau?">
              {GRADES.map(({ g, label, key }) => (
                <button
                  key={g}
                  type="button"
                  className={`${styles.grade} ${styles[`grade_${g}`]} ${gradeOf(grades, page.id) === g ? styles.gradeOn : ''}`}
                  aria-pressed={gradeOf(grades, page.id) === g}
                  onClick={() => setGrade(deck.week, page.id, gradeOf(grades, page.id) === g ? null : g)}
                >
                  {label} <kbd>{key}</kbd>
                </button>
              ))}
            </div>
          ) : (
            <p className={styles.footHint}>← → teklak: aurrera eta atzera</p>
          )}
          <ol className={styles.track} aria-label="Diapositibak">
            {pages.map((p, k) => {
              const g = p.kind === 'slide' ? gradeOf(grades, p.id) : null;
              const blue = p.kind === 'slide' && slideNotTaught(deck.week, p);
              return (
                <li key={p.id}>
                  <button
                    type="button"
                    className={`${styles.seg} ${p.kind === 'recap' ? styles.segRecap : ''} ${blue && !g ? styles.segBlue : ''} ${g ? styles[`seg_${g}`] : ''} ${k === at ? styles.segOn : ''}`}
                    title={titleOf(p)}
                    aria-label={titleOf(p)}
                    onClick={() => go(k)}
                  />
                </li>
              );
            })}
          </ol>
        </div>

        {next ? (
          <button type="button" className={styles.next} aria-label="Hurrengo diapositiba" onClick={() => go(nextAt)}>
            <span>
              <b>Hurrengoa</b>
              <small>{titleOf(next)}</small>
            </span>
            <span aria-hidden="true">→</span>
          </button>
        ) : (
          <Link href={`/astea/${deck.week}`} className={styles.next}>
            <span>
              <b>Simulagailua</b>
              <small>Ikusi gaia 3Dn</small>
            </span>
            <span aria-hidden="true">→</span>
          </Link>
        )}
      </footer>
    </div>
  );
}

/* ——— The colour key (the history app's lesson: every colour on screen says what it means). ——— */
function Legend({ def }: { def: LiveSchemeDef }) {
  return (
    <details className={styles.legend}>
      <summary>Koloreak</summary>
      <div className={styles.legendBox}>
        <p>
          <span className={styles.mKey}>Hitz gakoa</span> ikasi beharrekoa
        </p>
        <p>
          <span className={styles.mGone}>Marratua</span> desagertzen da
        </p>
        <p>
          <span className={styles.mNum}>%80 · 5. astea</span> zenbakiak eta garaiak
        </p>
        <p>
          <span className={styles.mBlue}>Urdinez</span> apunteetan urdinez: aurten klasean ez da aipatu
        </p>
        {def.groups.length > 0 && <p className={styles.legendSub}>Kolore bakoitzak jatorri bat adierazten du. Jarri kurtsorea hitzaren gainean irudian nabarmentzeko.</p>}
        <ul>
          {def.groups.map((g) => (
            <li key={g.id}>
              <span className={styles.mOrigin} style={{ '--c': g.color } as CSSProperties}>
                {g.short}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </details>
  );
}

/* ——— Cover: the topic map, and how to use the slides. ——— */
type ReviewActions = { weak: number; onReview: () => void };

function ReviewButton({ weak, onReview }: ReviewActions) {
  return weak > 0 && (
    <button type="button" className={styles.ghost} onClick={onReview}>
      Berrikusi zalantzak eta akatsak ({weak})
    </button>
  );
}

type RouteProps = { deck: Deck; blocks: StudyBlock[]; grades: Record<string, Grade> };

function Cover({ deck, question, blocks, grades, onStart, weak, onReview }: ReviewActions & RouteProps & { question: string; onStart: () => void }) {
  return (
    <section className={styles.cover}>
      <p className={styles.kick}>{topicLabel(deck.week)} · Apunte bisualak</p>
      <h1 className={styles.coverTitle}>{deck.title}</h1>
      <p className={styles.coverLead}>{question}</p>
      <div className={styles.actions}>
        <button type="button" className={styles.start} onClick={onStart}>Hasi ikasten →</button>
        <ReviewButton weak={weak} onReview={onReview} />
        <button type="button" className={styles.linkButton} onClick={() => goTo('laburpena')}>
          {deck.extraNotes?.length ? 'Laburpena eta gainerako apunteak' : 'Ikusi laburpena'}
        </button>
      </div>
      <ol className={styles.map} aria-label="Ikasteko ibilbidea">
        {blocks.map(({ start, number, title, prompt, slides }) => {
          const known = slides.filter(s => gradeOf(grades, s.id) === 'bai').length;
          return (
            <li key={start}>
              <button type="button" className={styles.mapCard} onClick={() => goTo(slides[0].id)}>
                <b aria-hidden="true">{number}</b>
                <span>{title}<small>{prompt}</small></span>
                <span className={styles.blockProgress} aria-label={`Badakit: ${known}/${slides.length}`}>
                  <span>{known}/{slides.length}</span>
                  <progress value={known} max={slides.length} aria-label="Badakit" />
                </span>
                <span aria-hidden="true">→</span>
              </button>
            </li>
          );
        })}
      </ol>
      <p className={styles.tip}>Jarraitu irudiari urratsez urrats. Gero, sakatu <b>Probatu</b> izenak ezkutatzeko eta galderei buruz erantzuteko.</p>
    </section>
  );
}

/** A map key can describe the final, untaught beat. Mixed slides have a taught-only exam list. */
function mapTakeaway(slide: DeckSlide, week: number, full: boolean) {
  const mixed = !full && slide.steps.some(step => stepNotTaught(week, step) || step.plainText);
  if (!mixed) return slide.map?.key ?? slide.lead;
  return slide.exam.find(line => line.length <= 135 && !allBlue(line)) ?? slide.lead;
}

function BlockRecall({ block, week, full }: { block: StudyBlock; week: number; full: boolean }) {
  return (
    <aside className={styles.blockRecall}>
      <p className={styles.kick}>Errepasoa · {block.title}</p>
      <p>{block.prompt}</p>
      <details>
        <summary>Ikusi gakoak</summary>
        <ol>
          {block.slides.map(s => (
            <li key={s.id}>
              {s === block.slides.at(-1) ? <b>{s.title}</b> : <button type="button" onClick={() => goTo(s.id)}>{s.title} ↗</button>}
              <span>{mapTakeaway(s, week, full)}</span>
            </li>
          ))}
        </ol>
      </details>
    </aside>
  );
}

/* ——— One slide: the drawing large, the notes beside it. ——— */
function SlideView({
  slide,
  recap,
  definitions,
  review,
  def,
  stage,
  stages,
  week,
  number,
  total,
  original,
  full,
  onPrev,
  onNext,
}: {
  slide: DeckSlide;
  recap?: StudyBlock;
  definitions: Props['definitions'];
  review: { index: number; total: number; exit: () => void } | null;
  def: LiveSchemeDef;
  stage: DeckStage;
  stages: DeckStage[];
  week: number;
  number: number;
  total: number;
  original: { text: string; blue: boolean }[];
  full: boolean;
  onPrev: () => void;
  onNext: () => void;
}) {
  const wholeBlue = slideNotTaught(week, slide);
  const blueStep = slide.steps.map((s) => stepNotTaught(week, s));
  /** Folded steps: blue ones, in «Aurten emandakoa», unless the whole slide is blue or the step was opened. */
  const [opened, setOpened] = useState<ReadonlySet<number>>(new Set());
  const folded = (k: number) => !full && !wholeBlue && blueStep[k] && !opened.has(k);
  const firstOpen = slide.steps.findIndex((_, k) => !folded(k));
  const [chosen, setStep] = useState(Math.max(0, firstOpen));
  const step = folded(chosen) ? Math.max(0, firstOpen) : chosen;
  const reading = useReadingMode();
  const [quiz, setQuiz] = useState(false);
  const guided = !reading && !quiz;
  const open = slide.steps.map((_, k) => k).filter(k => !folded(k));
  const pos = open.indexOf(step);
  const last = pos === open.length - 1;
  const questions = slide.ask.filter(([q]) => full || wholeBlue || !allBlue(q));
  const exam = slide.exam.map((x, k) => [x, k] as const).filter(([x]) => full || wholeBlue || !allBlue(x));
  const [view, setView] = useState<'eskema' | number>('eskema');
  const [big, setBig] = useState<number | null>(null);
  const [asked, setAsked] = useState<ReadonlySet<number>>(new Set());
  const [hover, setHover] = useState<string | null>(null);
  /** An origin word pointed at in the text: its lineage lights in the drawing. */
  const [hoverGroup, setHoverGroup] = useState<string | null>(null);
  const [pointed, setPointed] = useState<StudyPart | null>(null);
  const [zoomed, setZoomed] = useState(false);
  const [comparing, setStart] = useState(false);
  const articleRef = useRef<HTMLElement>(null);
  const hls = useHighlights(week);
  const myHls = countBySlide(hls).get(slide.id) ?? 0;
  const switchStep = (k: number) => {
    if (folded(k)) setOpened(o => new Set(o).add(k));
    setStep(k);
    setStart(false);
    setView('eskema');
    setHover(null);
    setHoverGroup(null);
    setPointed(null);
  };
  const changeMode = (mode: 'guide' | 'reading' | 'quiz') => {
    if (mode !== 'quiz') setReadingMode(mode === 'reading');
    setQuiz(mode === 'quiz');
    setAsked(new Set());
    switchStep(step);
  };
  const advance = (delta: 1 | -1) => {
    const k = open[pos + delta];
    if (k !== undefined) switchStep(k);
    else if (delta > 0) onNext();
    else onPrev();
  };

  const cur = slide.steps[step];
  const stageId = cur.stage ?? slide.stage;
  const plate = plateOf(def, stageId);
  const firstBeat = slide.map ? slide.steps[firstOpen].beat : 0;
  const start = comparing && cur.beat > firstBeat;
  const beat = start ? firstBeat : cur.beat;
  const markedStep = (k: number) => {
    const item = slide.steps[k];
    const text = full ? item.text : item.plainText ?? item.text;
    if (!slide.map || k !== step || start) return <Marked text={text} def={def} litGroup={litGroup} onGroup={setHoverGroup} />;
    const mentions = mapMentions(text, visibleParts(slide.map, beat));
    if (!mentions.length) return text;
    return <>
      {mentions.map(({ start, end, part }, i) => (
        <Fragment key={start}>
          {text.slice(mentions[i - 1]?.end ?? 0, start)}
          <span className={`${styles.mOrigin} ${pointed === part ? styles.mLit : ''}`}
            style={{ '--c': mapColors[part.color] } as CSSProperties}
            onPointerEnter={() => setPointed(part)} onPointerLeave={() => setPointed(null)}>
            {text.slice(start, end)}
          </span>
        </Fragment>
      ))}
      {text.slice(mentions[mentions.length - 1].end)}
    </>;
  };
  const stageInfo = stages.find((s) => s.id === stageId) ?? stage;
  const said = new Set((plate?.parts ?? []).filter((p) => p.node && partStateAt(p, beat).fresh).map((p) => p.node!));
  /** What the step's text names glows on the drawing too, also when the step adds nothing new to it. */
  const saidParts = new Set(start || !plate ? [] : namedParts(plate, beat, cur.text).map((p) => p.id));
  const pv = [...(plate?.views ?? [])].reverse().find((v) => v.at <= beat)?.view ?? plate?.view ?? FRONT_VIEW;
  const shownParts = (plate?.parts ?? []).filter((p) => partStateAt(p, beat).shown);
  const lit = new Set(
    hover ? [hover] : hoverGroup ? shownParts.filter((p) => p.node && groupOfPart(def, p) === hoverGroup).map((p) => p.node!) : [],
  );
  /** The lineage lit right now, from either side: the words of that colour light too. */
  const litGroup = hoverGroup ?? (hover ? (def.nodes.find((x) => x.id === hover)?.group ?? null) : null);
  /** The colour key under the drawing: only the lineages this drawing shows. */
  const plateGroups = def.groups.filter((g) => shownParts.some((p) => groupOfPart(def, p) === g.id));
  const rule = slide.map ? mapTakeaway(slide, week, full) : [...(plate?.rules ?? [])].reverse().find((r) => r.at <= beat)?.text;
  const t = stageInfo.beatAt[beat] ?? 0;
  const threeD = `/astea/${week}?etapa=${stageId}${stageInfo.has3D ? '&ikuspegia=3d' : ''}${t > 0 ? `&une=${Math.min(1, t + 0.005).toFixed(3)}` : ''}`;

  const onKey = useEffectEvent((e: KeyboardEvent) => {
    if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || (e.target instanceof Element && e.target.closest('input, textarea, [contenteditable]'))) return;
    if (big !== null) {
      if (e.key === 'Escape') setBig(null);
      return;
    }
    if (zoomed && e.key === 'Escape') {
      e.preventDefault();
      setZoomed(false);
      return;
    }
    if (document.querySelector('[aria-modal="true"]')) return;
    if (e.key === ' ' && e.target instanceof Element && e.target.closest('button, a, summary, [role="button"]')) return;
    if (['ArrowRight', 'ArrowDown', 'PageDown', ' '].includes(e.key)) {
      e.preventDefault();
      advance(1);
    }
    if (['ArrowLeft', 'ArrowUp', 'PageUp'].includes(e.key)) {
      e.preventDefault();
      advance(-1);
    }
  });
  useEffect(() => {
    const h = (e: KeyboardEvent) => onKey(e);
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, []);

  useEffect(() => {
    const article = articleRef.current;
    const col = article?.querySelector<HTMLElement>(`.${styles.text}`);
    if (!article || !col) return;
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
    const current = col.querySelector<HTMLElement>('[aria-current="step"]');
    if (window.innerWidth >= 1000) {
      const y = current && reading && !quiz ? current.getBoundingClientRect().top - col.getBoundingClientRect().top + col.scrollTop - 58 : 0;
      col.scrollTo({ top: Math.max(0, y), behavior });
    } else if (article.getBoundingClientRect().top < -20) {
      article.querySelector('figure')?.scrollIntoView({ block: 'start', behavior });
    }
  }, [step, reading, quiz]);

  const figures = slide.figures ?? [];
  return (
    <article ref={articleRef} className={`${styles.slide} ${wholeBlue ? styles.slideBlue : ''}`} data-guided={guided || undefined} aria-labelledby={`t-${slide.id}`}>
      <Highlighter week={week} slideId={slide.id} map={hls} root={articleRef} />
      <header className={styles.slideHead}>
        <p className={styles.kick}>
          {topicLabel(week)} · {slide.section} · {number}/{total}
          {review && <button className={styles.reviewExit} type="button" onClick={review.exit}>Errepasoa {review.index + 1}/{review.total} · Irten ×</button>}
          {wholeBlue && <i className={styles.blueTag}>urdinez · aurten ez</i>}
        </p>
        <h1 id={`t-${slide.id}`} className={styles.title}>
          {slide.title}
        </h1>
        {!quiz && <p className={styles.lead} data-hl="lead">
          <Marked text={slide.lead} def={def} litGroup={litGroup} onGroup={setHoverGroup} />
        </p>}
        {wholeBlue && (
          <p className={styles.blueBanner}>
            <b>Aurten ez da aipatu.</b> Apunteetan urdinez dago: irakasleak aurten klasean ez du aipatu. Hemen dago, ezer gal ez dadin.
          </p>
        )}
      </header>

      <div className={styles.grid}>
        {/* ——— The picture: large, like a photo plate ——— */}
        <figure className={`${styles.visual} ${zoomed ? styles.largeVisual : ''}`}>
          <div className={styles.viewTabs} role="group" aria-label="Irudia">
            <button type="button" aria-pressed={view === 'eskema' && !start} className={view === 'eskema' && !start ? styles.tabOn : ''} onClick={() => { setView('eskema'); setStart(false); }}>
              Eskema
            </button>
            {!quiz && figures.map((f, k) => (
              <button key={f.file} type="button" aria-pressed={view === k} className={view === k ? styles.tabOn : ''} onClick={() => setView(k)}>
                Irudia{figures.length > 1 ? ` ${k + 1}` : ''}
              </button>
            ))}
            {cur.beat > firstBeat && view === 'eskema' && (
              <button type="button" className={start ? styles.tabOn : ''} aria-pressed={start} onClick={() => setStart(!start)}>
                {start ? 'Itzuli urratsera' : 'Hasierarekin alderatu'}
              </button>
            )}
            <button type="button" className={styles.expandMap} aria-pressed={zoomed} aria-label={zoomed ? 'Txikitu irudia' : 'Handitu irudia'}
              title={zoomed ? 'Txikitu irudia' : 'Handitu irudia'} onClick={() => setZoomed(!zoomed)}>
              {zoomed ? <IconShrink size={16} /> : <IconExpand size={16} />}
            </button>
            <a className={styles.threeD} href={threeD} title="Ireki simulagailua urrats honetan">
              {stageInfo.has3D ? '3D' : 'Simulagailua'} ↗
            </a>
          </div>

          {view === 'eskema' ? (
            <>
              {slide.map ? (
                <div className={styles.mapBox}>
                  <div className={styles.viewHead}><b>{slide.map.views?.[beat] ?? slide.map.view}</b></div>
                  <VisualMap map={slide.map} key={`${beat}-${quiz}`} beat={beat} quiz={quiz} pointed={pointed} onPoint={setPointed} />
                </div>
              ) : plate && (
              <div className={styles.plateBox}>
                <div className={styles.viewHead}>
                  <b>{pv.name}</b>
                  {pv.top && <span>{pv.top}</span>}
                </div>
                <StudyPlate key={stageId} def={def} plate={spreadNames(plate, beat)} beat={beat} lit={lit} said={said} saidParts={saidParts} onHoverNode={setHover} definitions={definitions} quiz={quiz} />
                <div className={styles.viewFoot}>
                  <span>{pv.left && `◀ ${pv.left}`}</span>
                  <span className={styles.plateTag}>{start ? 'Hasieran' : quiz ? '' : plate.title}</span>
                  <span>{pv.right && `${pv.right} ▶`}</span>
                </div>
              </div>
              )}
              {rule && !start && !quiz && <p className={styles.rule}>{rule}</p>}
              <div className={styles.stepper} role="group" aria-label="Irudiaren urratsak">
                {slide.steps.map((s, k) => (
                  <button
                    key={k}
                    type="button"
                    className={`${styles.stepDot} ${k === step && !start ? styles.stepDotOn : ''} ${k < step ? styles.stepDotDone : ''} ${blueStep[k] ? styles.stepDotBlue : ''}`}
                    aria-label={`${k + 1}. urratsa${quiz ? '' : ' · ' + s.head}${blueStep[k] ? ' (aurten aipatu gabea)' : ''}`}
                    aria-pressed={k === step && !start}
                    title={quiz ? undefined : s.head}
                    onClick={() => switchStep(k)}
                  >
                    {k + 1}
                  </button>
                ))}
                <span className={styles.stepCount}>{start ? 'Hasieran' : `${pos + 1} / ${open.length}`}</span>
              </div>
              {!quiz && plateGroups.length > 0 && (
                <ul className={styles.plateKey} aria-label="Koloreak: jatorria">
                  {plateGroups.map((g) => (
                    <li
                      key={g.id}
                      className={litGroup === g.id ? styles.plateKeyOn : undefined}
                      style={{ '--c': g.color } as CSSProperties}
                      onPointerEnter={() => setHoverGroup(g.id)}
                      onPointerLeave={() => setHoverGroup(null)}
                    >
                      {g.short}
                    </li>
                  ))}
                </ul>
              )}
            </>
          ) : (
            <>
              <button type="button" className={styles.photo} onClick={() => setBig(view)} title="Handitu">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/apunteak/${week}/${figures[view].file}`} alt={figures[view].caption} />
                <span className={styles.zoom}>⤢ Handitu</span>
              </button>
              <figcaption className={styles.caption}>{figures[view].caption}</figcaption>
            </>
          )}
        </figure>

        {/* ——— The notes, reorganised ——— */}
        <div className={styles.text}>
          <div className={styles.studyModes} role="group" aria-label="Ikasteko modua">
            <button type="button" aria-pressed={guided} onClick={() => changeMode('guide')}>Urratsez urrats</button>
            <button type="button" aria-pressed={reading && !quiz} onClick={() => changeMode('reading')}>Testu osoa</button>
            <button type="button" aria-pressed={quiz} onClick={() => changeMode('quiz')}>Probatu</button>
          </div>
          {guided && (
            <section className={styles.guide}>
              <div className={styles.progress} aria-hidden="true">
                {open.map(k => <span key={k} className={k <= step ? styles.progressDone : ''} />)}
              </div>
              <div aria-live="polite" aria-atomic="true">
                <p className={styles.kick}>{pos + 1}. urratsa · {open.length} guztira {blueStep[step] && <i className={styles.blueTag}>aurten ez</i>}</p>
                <h2>{cur.head}</h2>
                <p className={styles.explanation} data-hl={`s${step}`}>
                  {markedStep(step)}
                </p>
              </div>
              <div className={styles.actions}>
                <button type="button" className={styles.ghost} disabled={pos === 0} onClick={() => advance(-1)} aria-label="Aurreko urratsa">←</button>
                <button type="button" className={styles.solid} onClick={() => last ? changeMode('quiz') : advance(1)}>
                  {last ? 'Probatu zeure burua' : 'Hurrengo urratsa'} →
                </button>
              </div>
              {last && recap && <BlockRecall block={recap} week={week} full={full} />}
              <h3>Urrats guztiak</h3>
            </section>
          )}
          {quiz && (
            <section className={styles.challenge}>
              <h2>Zer ikusten duzu?</h2>
              <p>Identifikatu egiturak irudian eta azaldu zer aldatu den. Ondoren, egiaztatu erantzunak.</p>
            </section>
          )}
          {!quiz && <>
          <ol className={`${styles.steps} ${guided ? styles.outline : ''}`}>
            {slide.steps.map((s, k) =>
              folded(k) ? (
                <li key={k} className={styles.step}>
                  <button
                    type="button"
                    className={styles.stepFolded}
                    onClick={() => switchStep(k)}
                  >
                    <span className={styles.stepNo}>{k + 1}</span>
                    <span>
                      <b>{s.head}</b> · aurten aipatu gabea <em>Ireki ▾</em>
                    </span>
                  </button>
                </li>
              ) : (
              <li key={k} className={`${styles.step} ${k === step ? styles.stepOn : ''} ${blueStep[k] && !wholeBlue ? styles.stepBlue : ''}`}>
                {/* Not a <button>: its words must be selectable, to highlight them. */}
                <div
                  role="button"
                  tabIndex={0}
                  className={styles.stepHit}
                  onClick={() => { if (window.getSelection()?.isCollapsed !== false) switchStep(k); }}
                  onKeyDown={e => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      switchStep(k);
                    }
                  }}
                  aria-current={k === step ? 'step' : undefined}
                >
                  <span className={styles.stepNo}>{k + 1}</span>
                  <span className={styles.stepBody}>
                    <b>
                      {s.head}
                      {blueStep[k] && !wholeBlue && <i className={styles.blueTag}>aurten ez</i>}
                    </b>
                    {!guided && <span data-hl={`s${k}`}>
                      {markedStep(k)}
                    </span>}
                  </span>
                </div>
              </li>
              ),
            )}
          </ol>

          {slide.warn && (
            <aside className={styles.warn}>
              <b>Kontuz</b>
              <ul>
                {slide.warn.map((w, k) => (
                  <li key={k} data-hl={`w${k}`}>
                    <Marked text={w.text} def={def} />
                  </li>
                ))}
              </ul>
            </aside>
          )}

          {exam.length > 0 && <aside className={styles.exam} data-hl-dark>
            <b>Gakoa · gogoratu azterketarako</b>
            <ul>
              {exam.map(([x, k]) => (
                  <li key={k} data-hl={`e${k}`}>
                    <Marked text={x} def={def} />
                  </li>
                ))}
            </ul>
          </aside>}

          <p className={styles.hlHint}>
            {myHls > 0 ? (
              <>
                ✎ {myHls} azpimarra diapositiba honetan ·{' '}
                <button type="button" onClick={() => clearSlideHighlights(week, slide.id)}>
                  Kendu denak
                </button>
              </>
            ) : (
              <>✎ Hautatu hitzak eta aukeratu kolore bat azpimarratzeko (H: horia)</>
            )}
          </p>

          </>}
          {questions.length > 0 && (
            <section className={styles.ask} aria-label="Galdetu zeure buruari">
              <b>Galdetu zeure buruari</b>
              {questions.map(([q, a], k) => (
                <button
                  key={q}
                  type="button"
                  className={`${styles.q} ${asked.has(k) ? styles.qOpen : ''}`}
                  aria-expanded={asked.has(k)}
                  onClick={() => setAsked(prev => {
                    const next = new Set(prev);
                    if (next.has(k)) next.delete(k);
                    else next.add(k);
                    return next;
                  })}
                >
                  <span><Marked text={q} def={def} /></span>
                  <em>{asked.has(k) ? <Marked text={a} def={def} /> : 'Sakatu erantzuna ikusteko'}</em>
                </button>
              ))}
            </section>
          )}
          {quiz && recap && <BlockRecall block={recap} week={week} full={full} />}
          {quiz ? (
            <div className={styles.actions}>
              <button type="button" className={styles.ghost} onClick={() => changeMode('guide')}>Berrikusi</button>
              <button type="button" className={styles.solid} onClick={onNext}>Hurrengo diapositiba →</button>
            </div>
          ) : original.length > 0 && (
          <details className={styles.orig}>
            <summary>
              Apunte originalak · {original.length} esaldi
              {original.some((x) => x.blue) && <span className={styles.mBlue}> (urdinez: aurten aipatu gabea)</span>}
            </summary>
            <ol>
              {original.map((s, k) => (
                <li key={k} className={s.blue ? styles.origBlue : undefined}>
                  {s.text}
                </li>
              ))}
            </ol>
          </details>
          )}
        </div>
      </div>

      {big !== null && (
        <div className={styles.lightbox} role="dialog" aria-modal="true" aria-label={figures[big].caption}>
          <button type="button" className={styles.lightScrim} onClick={() => setBig(null)} aria-label="Itxi" />
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/apunteak/${week}/${figures[big].file}`} alt={figures[big].caption} />
            <figcaption>{figures[big].caption}</figcaption>
          </figure>
          <button type="button" className={styles.lightClose} onClick={() => setBig(null)} aria-label="Itxi (Esc)">
            ✕
          </button>
        </div>
      )}
    </article>
  );
}

/* ——— A section recap: the lineage trees whole, the lines that must stick, and a self-test. ——— */
/**
 * The whole recap in the window on desktop (owner: no scrolling to see it all): the page's zoom is the
 * room the main column has over the page's natural height, between 70 % (still readable; below it the page scrolls) and 100 %.
 */
function useFitZoom(box: RefObject<HTMLElement | null>): number {
  const [zoom, setZoom] = useState(1);
  const fit = useEffectEvent(() => {
    const el = box.current;
    const main = el?.parentElement;
    if (!el || !main) return;
    if (window.innerWidth < 1000) return setZoom(1);
    const cs = getComputedStyle(main);
    const own = getComputedStyle(el);
    const pad = parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom);
    const room = main.clientHeight - pad;
    const now = Number(own.zoom) || 1;
    // The page's height at 100 %, its margins included (they zoom with it).
    const natural = el.getBoundingClientRect().height / now + parseFloat(own.marginTop) + parseFloat(own.marginBottom);
    let z = Math.floor((room / natural) * 100) / 100;
    // Still spilling over at this zoom (text wraps differently): shrink by what spills.
    if (main.scrollHeight > main.clientHeight + 1) z = Math.min(z, Math.floor(((now * room) / (main.scrollHeight - pad)) * 100) / 100);
    if (natural > 0) setZoom(Math.max(0.7, Math.min(1, z)));
  });
  useEffect(() => {
    const el = box.current;
    const main = el?.parentElement;
    if (!el || !main) return;
    const ro = new ResizeObserver(() => fit());
    ro.observe(main);
    ro.observe(el);
    return () => ro.disconnect();
  }, [box]);
  // Once more after each zoom: the new width rewraps the text.
  useEffect(() => {
    const r = requestAnimationFrame(() => fit());
    return () => cancelAnimationFrame(r);
  }, [zoom]);
  return zoom;
}

function RecapPage({ item, def, stageIndex, stages, week }: { item: DeckRecap; def: LiveSchemeDef; stageIndex: ReadonlyMap<string, number>; stages: DeckStage[]; week: number }) {
  const recap = def.recaps!.find((r) => r.id === item.recap)!;
  const tree = recapTree(def, stageIndex, recap);
  const [quiz, setQuiz] = useState<RecapQuiz | null>(null);
  const weak = useWeakNames(week);
  const asked = tree.groups.flatMap((g) => g.cells.filter((c) => c.depth > 0));
  const shown = quiz ? asked.filter((c) => quiz.revealed.has(c.key)).length : 0;
  const grades = quiz ? Object.values(quiz.grades) : [];
  const knew = grades.filter(Boolean).length;
  const reveal = (key: string) => setQuiz((q) => (q ? { ...q, revealed: new Set(q.revealed).add(key) } : q));
  const grade = (c: RecapCell, ok: boolean) => {
    setQuiz((q) => (q ? { ...q, grades: { ...q.grades, [c.key]: ok } } : q));
    markWeak(week, c.node.id, !ok);
  };
  const box = useRef<HTMLElement>(null);
  const zoom = useFitZoom(box);
  return (
    <article ref={box} className={styles.recapPage} style={{ zoom }} aria-labelledby={`t-${item.id}`}>
      <header className={styles.slideHead}>
        <p className={styles.kick}>↺ Errepasoa · {recap.number}</p>
        <h1 id={`t-${item.id}`} className={styles.title}>
          {recap.title}
        </h1>
        <p className={styles.lead}>Nondik dator bakoitza, zer geratzen den eta zer desagertzen den: {recap.stages.map((s) => stages.find((x) => x.id === s)?.title ?? s).join(' · ')}.</p>
      </header>
      <div className={eskema.recapBlocks} style={{ '--block-min': `${tree.cols * COL_MIN}px` } as CSSProperties}>
        {tree.groups.map((g, gi) => (
          <RecapBlock key={g.group.id} g={g} cols={tree.cols} order={gi} quiz={quiz} weak={weak} hovered={null} onHover={() => {}} onReveal={reveal} onGrade={grade} />
        ))}
      </div>
      <section className={eskema.recapKeys} aria-label="Argi izan">
        <b>Argi izan</b>
        <ol>
          {recap.keys.map((k, i) => (
            <li key={i} style={{ '--i': i } as CSSProperties}>
              {k}
            </li>
          ))}
        </ol>
      </section>
      <div className={styles.recapBar}>
        {quiz ? (
          <p>
            <b>{shown}</b>/{asked.length} izen
            {grades.length > 0 && (
              <>
                {' '}· <span className={styles.okTxt}>✓ {knew}</span> <span className={styles.badTxt}>✗ {grades.length - knew}</span>
              </>
            )}
          </p>
        ) : (
          <p>Lehenik begiratu; gero ezkutatu izenak eta esan buruz.</p>
        )}
        {quiz ? (
          shown < asked.length ? (
            <button type="button" className={styles.ghost} onClick={() => setQuiz((q) => (q ? { ...q, revealed: new Set(asked.map((c) => c.key)) } : q))}>
              Erakutsi denak
            </button>
          ) : (
            <button type="button" className={styles.ghost} onClick={() => setQuiz(null)}>
              Utzi proba
            </button>
          )
        ) : (
          <button type="button" className={styles.solid} onClick={() => setQuiz({ revealed: new Set(), grades: {} })}>
            Probatu: izenak ezkutatu
          </button>
        )}
      </div>
    </article>
  );
}

/* ——— The end: every exam line of the topic on one page, with what is still not known. ——— */
function Summary({ deck, blocks, def, grades, full, hls, weak, onReview }: ReviewActions & RouteProps & { def: LiveSchemeDef; full: boolean; hls: HlMap }) {
  const slides = blocks.flatMap(block => block.slides);
  const skipped = deck.items.filter((i): i is DeckSlide => i.kind === 'slide' && !full && slideNotTaught(deck.week, i));
  const todo = slides.filter((s) => gradeOf(grades, s.id) !== 'bai');
  /** The student's own highlights, slide by slide in deck order, block by block in reading order. */
  const blockOrder = (b: string) => (b === 'lead' ? 0 : b[0] === 's' ? 1 : b[0] === 'w' ? 2 : 3) * 100 + (Number(b.slice(1)) || 0);
  const mine = deck.items
    .filter((i): i is DeckSlide => i.kind === 'slide')
    .map((sl) => ({
      sl,
      list: Object.entries(hls)
        .filter(([k]) => k.startsWith(`${sl.id}|`))
        .sort(([a], [b]) => blockOrder(a.split('|')[1]) - blockOrder(b.split('|')[1]))
        .flatMap(([, l]) => l),
    }))
    .filter((x) => x.list.length > 0);
  return (
    <section className={styles.summary}>
      <p className={styles.kick}>Laburpena</p>
      <h1 className={styles.title}>Gai osoa, orri batean</h1>
      <p className={styles.lead}>
        {todo.length === 0
          ? 'Diapositiba guztiak «Badakit» markatuta. Saiatu irudietako egiturak izenik gabe identifikatzen.'
          : `${todo.length} diapositiba berrikusteko (ez «Badakit»). Sakatu izenburu bat hara joateko.`}
        {skipped.length > 0 && (
          <>
            {' '}
            <span className={styles.mBlue}>Aurten aipatu gabeak (urdinez, ez daude hemen): {skipped.map((s) => s.title).join(' · ')}.</span>
          </>
        )}
      </p>
      {weak > 0 && <div className={styles.actions}><ReviewButton weak={weak} onReview={onReview} /></div>}
      {deck.extraNotes?.length ? (
        <section className={styles.extra}>
          <h2>Gainerako apunteak</h2>
          {deck.extraNotes.map(({ title, sentences }, index) => (
            <details key={index}>
              <summary>{title} · {sentences.length} esaldi</summary>
              {sentences.map((s, i) => <p key={i} className={s.blue ? styles.origBlue : undefined}>{s.text}</p>)}
            </details>
          ))}
        </section>
      ) : null}
      {mine.length > 0 && (
        <section className={styles.myHls} aria-label="Nire azpimarrak">
          <h2>✎ Nire azpimarrak</h2>
          <ol>
            {mine.map(({ sl, list }) => (
              <li key={sl.id}>
                <button type="button" onClick={() => goTo(sl.id)}>
                  <em>{sl.section}</em> {sl.title}
                </button>
                <p>
                  {list.map((h, k) => (
                    <mark key={k} className={styles[`hlm_${h.c}`]}>
                      {h.t}
                    </mark>
                  ))}
                </p>
              </li>
            ))}
          </ol>
        </section>
      )}
      {blocks.map(block => (
        <section key={block.start} className={styles.sumBlock}>
          <h2><span>{block.number}</span> {block.title}</h2>
          <p>{block.prompt}</p>
          <div className={styles.sumGrid}>
            {block.slides.map((s) => {
              const g = gradeOf(grades, s.id);
              return (
                <article key={s.id} className={`${styles.sumCard} ${g ? styles[`sum_${g}`] : ''}`}>
                  <button type="button" onClick={() => goTo(s.id)}>
                    <em>{s.section}</em> {s.title}
                  </button>
                  <ul>
                    {s.exam.filter((x) => full || !allBlue(x)).map((x, k) => (
                      <li key={k}>
                        <Marked text={x} def={def} />
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </section>
      ))}
    </section>
  );
}
