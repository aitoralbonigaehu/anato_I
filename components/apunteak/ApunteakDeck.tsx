'use client';

import Link from 'next/link';
import { Wordmark } from '@/components/shell/LandNav';
import { StudyMenu } from '@/components/shell/NavMenu';
import { Fragment, useEffect, useEffectEvent, useRef, useState, useSyncExternalStore, type RefObject, type CSSProperties, type ReactNode } from 'react';
import { DECK_WEEKS, deckOf, deckSchemeOf, isNotTaught, type Deck, type DeckItem, type DeckRecap, type DeckSlide } from '@/content/apunteak';
import { partStateAt, plateOf, recapTree, stageIndexOf, type LiveSchemeDef, type PlateView, type RecapCell, type StagePlate } from '@/content/sim-scheme';
import { topicNo } from '@/content/topic-no';
import { namedParts } from '@/content/apunteak/named';
import { EskemaPlate, GUTTER_CHARS, PLATE_H, wrap } from '@/components/shell/scheme/EskemaPlate';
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
  /** Start time (0..1) of each beat in the simulator: «3D» opens the stage there. */
  beatAt: number[];
}

interface Props {
  deck: Deck;
  topic: number;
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
  const re = /\[\[([a-z]+):(.*?)\]\]/g;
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
const slideNotTaught = (week: number, s: DeckSlide) => s.steps.every((st) => isNotTaught(week, st.notes));

/**
 * «Apunte bisualak»: the topic's notes, reorganised into study slides. Each slide puts the stage's
 * drawing large on the left (it builds as you go through the steps, like the simulator's Eskema) and
 * the notes on the right, every sentence kept; the notes' own figure opens full size; «Errepasoa»
 * slides close each section with the lineage trees. Arrow keys walk steps, then slides.
 */
export function ApunteakDeck({ deck, topic, stages, original }: Props) {
  const def = deckSchemeOf(deck.week)!;
  const pages: Page[] = [{ kind: 'cover', id: 'azala' }, ...deck.items, { kind: 'summary', id: 'laburpena' }];
  const hash = useHash();
  const at = Math.max(0, pages.findIndex((p) => p.id === hash));
  const page = pages[at];
  const grades = useGrades(deck.week);
  const hls = useHighlights(deck.week);
  const hlCount = countBySlide(hls);
  const full = useFullNotes();
  const [railOpen, setRailOpen] = useState(false);
  /** «Fokua»: no top bar, only the slide; the index rail folds away on its own switch. */
  const focus = useFocusMode();
  const folded = useRailFolded();

  const slides = deck.items.filter((i): i is DeckSlide => i.kind === 'slide');
  const stageIndex = stageIndexOf(stages.map((s) => s.id));
  const titleOf = (p: Page) =>
    p.kind === 'cover' ? 'Azala' : p.kind === 'summary' ? 'Laburpena' : p.kind === 'recap' ? `Errepasoa ${def.recaps?.find((r) => r.id === p.recap)?.number ?? ''}` : p.title;
  const sectionOf = (number: string) =>
    [...deck.sections].sort((a, b) => b.number.length - a.number.length).find((s) => number === s.number || number.startsWith(`${s.number}.`)) ?? deck.sections[0];
  const go = (k: number) => k >= 0 && k < pages.length && goTo(pages[k].id);
  // «Aurten emandakoa»: the arrows step over what the notes set wholly in blue — a slide, or a review
  // whose slides are all blue. The index still opens them (marked blue), and «Osoa» walks through them.
  const skipped = (k: number) => {
    const p = pages[k];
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
  const known = slides.filter((s) => gradeOf(grades, s.id) === 'bai').length;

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
    if (e.target instanceof HTMLElement && e.target.closest('input, textarea, [contenteditable]')) return;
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

  // The rail: sections, their slides and recaps, each slide with its grade.
  const firstOfSection = new Map<string, string>();
  for (const it of deck.items) if (it.kind === 'slide') {
    const head = sectionOf(it.section).number.split('.')[0];
    if (!firstOfSection.has(head)) firstOfSection.set(head, it.id);
  }
  const rail = deck.items.map((it) => {
    const head = [...firstOfSection].find(([, id]) => id === it.id)?.[0];
    const top = head ? deck.sections.find((s) => s.number === head) : null;
    const g = it.kind === 'slide' ? gradeOf(grades, it.id) : null;
    const blue = it.kind === 'slide' && slideNotTaught(deck.week, it);
    return (
      <Fragment key={it.id}>
        {top && (
          <li className={styles.railHead}>
            <b>{top.number}</b> {top.title}
          </li>
        )}
        <li>
          <button
            type="button"
            className={`${styles.railItem} ${it.kind === 'recap' ? styles.railRecap : ''} ${blue ? styles.railBlue : ''} ${page.id === it.id ? styles.railOn : ''}`}
            title={blue ? 'Apunteetan urdinez: aurten klasean ez da aipatu' : undefined}
            aria-current={page.id === it.id ? 'page' : undefined}
            onClick={() => {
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
          ✓ {known}/{slides.length}
        </span>
        <div className={styles.mode} role="group" aria-label="Zer erakutsi">
          <button type="button" aria-pressed={!full} className={!full ? styles.modeOn : ''} onClick={() => setFullNotes(false)} title="Apunteetan urdinez dagoena (aurten klasean aipatu gabea) tolestuta">
            Aurten emandakoa
          </button>
          <button type="button" aria-pressed={full} className={full ? styles.modeOn : ''} onClick={() => setFullNotes(true)} title="Apunte osoak, urdinezkoak barne">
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
              <button type="button" className={`${styles.railItem} ${page.kind === 'cover' ? styles.railOn : ''}`} onClick={() => goTo('azala')}>
                <span className={styles.railIcon}>◇</span>
                <span>Gaiaren mapa</span>
              </button>
            </li>
            {rail}
            <li>
              <button type="button" className={`${styles.railItem} ${page.kind === 'summary' ? styles.railOn : ''}`} onClick={() => goTo('laburpena')}>
                <span className={styles.railIcon}>≡</span>
                <span>Laburpena</span>
              </button>
            </li>
          </ul>
        </nav>
        {railOpen && <button type="button" className={styles.railScrim} aria-label="Itxi aurkibidea" onClick={() => setRailOpen(false)} />}

        <main className={styles.main}>
          {page.kind === 'cover' && <Cover deck={deck} topic={topic} sectionOf={sectionOf} onStart={() => go(1)} />}
          {page.kind === 'slide' && (
            <SlideView
              key={page.id}
              slide={page}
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
          {page.kind === 'summary' && <Summary deck={deck} def={def} grades={grades} full={full} hls={hls} />}
        </main>
      </div>

      <footer className={styles.foot}>
        <button type="button" className={styles.prev} disabled={!prev} onClick={() => go(prevAt)}>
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
          <button type="button" className={styles.next} onClick={() => go(nextAt)}>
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
        <p className={styles.legendSub}>Letra koloreduna = jatorria (eskeman kolore bera; gainean jarri eta marrazkian pizten da):</p>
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
function Cover({ deck, topic, sectionOf, onStart }: { deck: Deck; topic: number; sectionOf: (n: string) => { number: string; title: string }; onStart: () => void }) {
  const slides = deck.items.filter((i): i is DeckSlide => i.kind === 'slide');
  const tops = deck.sections.filter((s) => !s.number.includes('.'));
  return (
    <section className={styles.cover}>
      <p className={styles.kick}>
        {topicNo(deck.week)}. gaia · Apunte bisualak
      </p>
      <h1 className={styles.coverTitle}>{deck.title}</h1>
      <p className={styles.coverLead}>
        Komisioaren apunteak, datu bat ere galdu gabe, baina ordenatuta: diapositiba bakoitzean ideia bat, eta ondoan haren eskema, urratsez urrats eraikitzen dena.
      </p>
      <ol className={styles.how}>
        <li>
          <b>Begiratu irudia.</b> Urrats bakoitzak eskema eraikitzen du; ← → teklekin aurrera eta atzera.
        </li>
        <li>
          <b>Irakurri testua.</b> Apunteetako esaldi guztiak daude; kolorez, nondik datorren egitura bakoitza.
        </li>
        <li>
          <b>Markatu zer dakizun.</b> Ez dakit · Zalantza · Badakit; atal bakoitzaren amaieran, errepasoa.
        </li>
      </ol>
      <div className={styles.map}>
        {tops.map((t) => {
          const mine = slides.filter((s) => sectionOf(s.section).number.split('.')[0] === t.number);
          return (
            <button key={t.number} type="button" className={styles.mapCard} onClick={() => mine[0] && goTo(mine[0].id)}>
              <b>{t.number}</b>
              <span>{t.title}</span>
              <small>{mine.map((s) => s.title).join(' · ')}</small>
            </button>
          );
        })}
      </div>
      <button type="button" className={styles.start} onClick={onStart}>
        Hasi →
      </button>
    </section>
  );
}

/* ——— One slide: the drawing large, the notes beside it. ——— */
function SlideView({
  slide,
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
  const blueStep = slide.steps.map((s) => isNotTaught(week, s.notes));
  /** Folded steps: blue ones, in «Aurten emandakoa», unless the whole slide is blue or the step was opened. */
  const [opened, setOpened] = useState<ReadonlySet<number>>(new Set());
  const folded = (k: number) => !full && !wholeBlue && blueStep[k] && !opened.has(k);
  const firstOpen = slide.steps.findIndex((_, k) => !folded(k));
  const [step, setStep] = useState(Math.max(0, firstOpen));
  const [view, setView] = useState<'eskema' | number>('eskema');
  const [big, setBig] = useState<number | null>(null);
  const [asked, setAsked] = useState<ReadonlySet<number>>(new Set());
  const [hover, setHover] = useState<string | null>(null);
  /** An origin word pointed at in the text: its lineage lights in the drawing. */
  const [hoverGroup, setHoverGroup] = useState<string | null>(null);
  const [start, setStart] = useState(false);
  const articleRef = useRef<HTMLElement>(null);
  const hls = useHighlights(week);
  const myHls = countBySlide(hls).get(slide.id) ?? 0;
  /** Choose a step, unless the click ended a text selection (the student is highlighting). */
  const pickStep = (k: number) => {
    const sel = window.getSelection();
    if (sel && !sel.isCollapsed) return;
    setStep(k);
    setStart(false);
    setView('eskema');
  };

  const cur = slide.steps[step];
  const stageId = cur.stage ?? slide.stage;
  const plate = plateOf(def, stageId)!;
  const beat = start ? 0 : cur.beat;
  const stageInfo = stages.find((s) => s.id === stageId) ?? stage;
  const said = new Set(plate.parts.filter((p) => p.node && partStateAt(p, beat).fresh).map((p) => p.node!));
  /** What the step's text names glows on the drawing too, also when the step adds nothing new to it. */
  const saidParts = new Set(start ? [] : namedParts(plate, beat, cur.text).map((p) => p.id));
  const pv = [...(plate.views ?? [])].reverse().find((v) => v.at <= beat)?.view ?? plate.view ?? FRONT_VIEW;
  const shownParts = plate.parts.filter((p) => partStateAt(p, beat).shown);
  const lit = new Set(
    hover ? [hover] : hoverGroup ? shownParts.filter((p) => p.node && groupOfPart(def, p) === hoverGroup).map((p) => p.node!) : [],
  );
  /** The lineage lit right now, from either side: the words of that colour light too. */
  const litGroup = hoverGroup ?? (hover ? (def.nodes.find((x) => x.id === hover)?.group ?? null) : null);
  /** The colour key under the drawing: only the lineages this drawing shows. */
  const plateGroups = def.groups.filter((g) => shownParts.some((p) => groupOfPart(def, p) === g.id));
  const rule = [...(plate.rules ?? [])].reverse().find((r) => r.at <= beat)?.text;
  const t = stageInfo.beatAt[beat] ?? 0;
  const threeD = `/astea/${week}?etapa=${stageId}&ikuspegia=3d${t > 0 ? `&une=${Math.min(1, t + 0.005).toFixed(3)}` : ''}`;

  const onKey = useEffectEvent((e: KeyboardEvent) => {
    if (e.target instanceof HTMLElement && e.target.closest('input, textarea, [contenteditable]')) return;
    if (big !== null) {
      if (e.key === 'Escape') setBig(null);
      return;
    }
    const open = slide.steps.map((_, k) => k).filter((k) => !folded(k));
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ') {
      e.preventDefault();
      const k = open.find((x) => x > step);
      if (k !== undefined) {
        setStep(k);
        setStart(false);
      } else onNext();
    }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp' || e.key === 'PageUp') {
      e.preventDefault();
      const k = [...open].reverse().find((x) => x < step);
      if (k !== undefined) {
        setStep(k);
        setStart(false);
      } else onPrev();
    }
  });
  useEffect(() => {
    const h = (e: KeyboardEvent) => onKey(e);
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, []);

  // The step being read stays in sight in the text column (it scrolls on its own on wide screens).
  // Owner: stepping on, the text follows by itself: the step read now rises near the top of its column.
  useEffect(() => {
    const li = articleRef.current?.querySelector<HTMLElement>('[aria-current="step"]')?.closest('li');
    if (!li) return;
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    const col = li.closest<HTMLElement>(`.${styles.text}`);
    if (col && col.scrollHeight > col.clientHeight + 2) {
      const top = li.getBoundingClientRect().top - col.getBoundingClientRect().top + col.scrollTop;
      col.scrollTo({ top: Math.max(0, top - Math.min(56, col.clientHeight * 0.12)), behavior });
    } else li.scrollIntoView({ block: 'nearest', behavior });
  }, [step]);

  const figures = slide.figures ?? [];
  return (
    <article ref={articleRef} className={`${styles.slide} ${wholeBlue ? styles.slideBlue : ''}`} aria-labelledby={`t-${slide.id}`}>
      <Highlighter week={week} slideId={slide.id} map={hls} root={articleRef} />
      <header className={styles.slideHead}>
        <p className={styles.kick}>
          {slide.section} · {number}/{total}
          {wholeBlue && <i className={styles.blueTag}>urdinez · aurten ez</i>}
        </p>
        <h1 id={`t-${slide.id}`} className={styles.title}>
          {slide.title}
        </h1>
        <p className={styles.lead} data-hl="lead">
          <Marked text={slide.lead} def={def} litGroup={litGroup} onGroup={setHoverGroup} />
        </p>
        {wholeBlue && (
          <p className={styles.blueBanner}>
            <b>Aurten ez da aipatu.</b> Apunteetan urdinez dago: irakasleak aurten klasean ez du aipatu. Hemen dago, ezer gal ez dadin.
          </p>
        )}
      </header>

      <div className={styles.grid}>
        {/* ——— The picture: large, like a photo plate ——— */}
        <figure className={styles.visual}>
          <div className={styles.viewTabs} role="tablist" aria-label="Irudia">
            <button type="button" role="tab" aria-selected={view === 'eskema'} className={view === 'eskema' ? styles.tabOn : ''} onClick={() => setView('eskema')}>
              Eskema
            </button>
            {figures.map((f, k) => (
              <button key={f.file} type="button" role="tab" aria-selected={view === k} className={view === k ? styles.tabOn : ''} onClick={() => setView(k)}>
                Apunteetako irudia{figures.length > 1 ? ` ${k + 1}` : ''}
              </button>
            ))}
            <a className={styles.threeD} href={threeD} title="Ireki simulagailua urrats honetan">
              Ikusi 3Dn ▶
            </a>
          </div>

          {view === 'eskema' ? (
            <>
              <div className={styles.plateBox}>
                <div className={styles.viewHead}>
                  <b>{pv.name}</b>
                  {pv.top && <span>{pv.top}</span>}
                </div>
                <EskemaPlate def={def} plate={spreadNames(plate, beat)} beat={beat} lit={lit} said={said} saidParts={saidParts} onHoverNode={setHover} onPickNode={() => {}} />
                <div className={styles.viewFoot}>
                  <span>{pv.left && `◀ ${pv.left}`}</span>
                  <span className={styles.plateTag}>{start ? 'Hasieran' : plate.title}</span>
                  <span>{pv.right && `${pv.right} ▶`}</span>
                </div>
              </div>
              {rule && !start && <p className={styles.rule}>{rule}</p>}
              <div className={styles.stepper}>
                {slide.steps.map((s, k) => (
                  <button
                    key={k}
                    type="button"
                    className={`${styles.stepDot} ${k === step && !start ? styles.stepDotOn : ''} ${k < step ? styles.stepDotDone : ''} ${blueStep[k] ? styles.stepDotBlue : ''}`}
                    aria-label={`${k + 1}. urratsa: ${s.head}${blueStep[k] ? ' (aurten aipatu gabea)' : ''}`}
                    onClick={() => {
                      setOpened((o) => new Set(o).add(k));
                      setStep(k);
                      setStart(false);
                    }}
                  >
                    {k + 1}
                  </button>
                ))}
                <button
                  type="button"
                  className={`${styles.startBtn} ${start ? styles.startOn : ''}`}
                  aria-pressed={start}
                  onPointerEnter={() => setStart(true)}
                  onPointerLeave={() => setStart(false)}
                  onFocus={() => setStart(true)}
                  onBlur={() => setStart(false)}
                  title="Nola zegoen hasieran"
                >
                  ◐ Hasieran
                </button>
              </div>
              {plateGroups.length > 0 && (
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
          <ol className={styles.steps}>
            {slide.steps.map((s, k) =>
              folded(k) ? (
                <li key={k} className={styles.step}>
                  <button
                    type="button"
                    className={styles.stepFolded}
                    onClick={() => {
                      setOpened((o) => new Set(o).add(k));
                      setStep(k);
                      setStart(false);
                      setView('eskema');
                    }}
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
                  onClick={() => pickStep(k)}
                  onKeyDown={(e) => e.key === 'Enter' && pickStep(k)}
                  aria-current={k === step ? 'step' : undefined}
                >
                  <span className={styles.stepNo}>{k + 1}</span>
                  <span className={styles.stepBody}>
                    <b>
                      {s.head}
                      {blueStep[k] && !wholeBlue && <i className={styles.blueTag}>aurten ez</i>}
                    </b>
                    <span data-hl={`s${k}`}>
                      <Marked text={s.text} def={def} litGroup={litGroup} onGroup={setHoverGroup} />
                    </span>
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
                    {w.text}
                  </li>
                ))}
              </ul>
            </aside>
          )}

          <aside className={styles.exam} data-hl-dark>
            <b>Gakoa · gogoratu azterketarako</b>
            <ul>
              {slide.exam
                .map((x, k) => [x, k] as const)
                .filter(([x]) => full || wholeBlue || !allBlue(x))
                .map(([x, k]) => (
                  <li key={k} data-hl={`e${k}`}>
                    <Marked text={x} def={def} />
                  </li>
                ))}
            </ul>
          </aside>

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

          <section className={styles.ask} aria-label="Galdetu zeure buruari">
            <b>Galdetu zeure buruari</b>
            {slide.ask.map(([q, a], k) => (full || wholeBlue || !allBlue(q)) && (
              <button
                key={k}
                type="button"
                className={`${styles.q} ${asked.has(k) ? styles.qOpen : ''}`}
                aria-expanded={asked.has(k)}
                onClick={() => setAsked((s) => new Set(s).add(k))}
              >
                <span>
                  <Marked text={q} def={def} />
                </span>
                <em>{asked.has(k) ? a : 'Sakatu erantzuna ikusteko'}</em>
              </button>
            ))}
          </section>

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
function Summary({ deck, def, grades, full, hls }: { deck: Deck; def: LiveSchemeDef; grades: Record<string, Grade>; full: boolean; hls: HlMap }) {
  const slides = deck.items.filter((i): i is DeckSlide => i.kind === 'slide' && (full || !slideNotTaught(deck.week, i)));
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
          ? 'Diapositiba guztiak «Badakit» markatuta. Probatu errepasoak izenak ezkutatuta.'
          : `${todo.length} diapositiba berrikusteko (ez «Badakit»). Sakatu izenburu bat hara joateko.`}
        {skipped.length > 0 && (
          <>
            {' '}
            <span className={styles.mBlue}>Aurten aipatu gabeak (urdinez, ez daude hemen): {skipped.map((s) => s.title).join(' · ')}.</span>
          </>
        )}
      </p>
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
      <div className={styles.sumGrid}>
        {slides.map((s) => {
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
  );
}
