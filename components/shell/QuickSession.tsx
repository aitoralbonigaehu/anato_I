'use client';

import Link from 'next/link';
import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import { BEL_PLATES, type BelSystem } from '@/content/belortzioak';
import quickFigures from '@/content/quick-figures.json';
import { grade, readCards, writeCards, type Cards } from '@/lib/belortzioakCards';
import { emptyFigureProgress, figureProgressKeys, migrateFigurePage, readFigureProgress, updateFigureProgress, type FigureProgress } from '@/lib/course-figure-progress';
import { carryImageProgress } from '@/lib/image-carry';
import { askedIn, belNames, buildSession, isName, pdfState, QUICK_BLOCKS, tally, type Kind, type NameState, type QImage, type QuickFigure, type Stop, type Tally } from '@/lib/quick-session';
import { noteRecall } from '@/lib/study/activity';
import { studyKey } from '@/lib/study/storage-scope';
import { Spot } from './BelSpot';
import { EmptyLineCover } from './EmptyLineCover';
import { LandFoot, LandNav } from './LandNav';
import q from './quick-session.module.css';

/**
 * "Saio azkarra": the fastest way through the course's images. One button starts a short session that mixes the
 * course PDF figures and the Belortzioak figures and asks one name at a time, the image staying on screen while
 * its names are asked:
 *  - a course figure has its labels covered and one of them lit: say it, uncover it, say whether you knew it;
 *  - a Belortzioak figure has one structure lit, its name hidden.
 * Everything works from the keyboard (Space, 1 / 2, Z to take an answer back). What was missed comes back at the
 * end of its image, and first in the next session; then new names in course order; then the names known longest
 * ago (lib/quick-session.ts). The answers are the PDF tab's ratings and the Belortzioak cards: one progress.
 */

const FIGS = quickFigures as unknown as QuickFigure[];
const FIG = new Map(FIGS.map((f) => [f.id, f]));
const PLATE = new Map(BEL_PLATES.map((p) => [p.id, p]));
const BLOCK = new Map(QUICK_BLOCKS.map((b) => [b.id, b]));
const pageSrc = (page: string) => `/irudiak-pdf/${page}.jpg`;

interface Base {
  id: string;
  kind: Kind;
  ref: string;
  block: string;
  order: number;
  keys: string[];
}
/** Every image with the names it can ask, in course order. */
const BASE: Base[] = [
  ...FIGS.map((f, order): Base => ({ id: `pdf:${f.id}`, kind: 'pdf', ref: f.id, block: f.block, order, keys: f.boxes.filter((b) => isName(b.text)).map((b) => `${f.page}-${b.i}`) })),
  ...BEL_PLATES.flatMap((p, order): Base[] => {
    const block = QUICK_BLOCKS.find((b) => b.systems.includes(p.system as BelSystem));
    return block ? [{ id: `bel:${p.id}`, kind: 'bel', ref: p.id, block: block.id, order, keys: p.items.map((it) => it.key) }] : [];
  }),
];

/** Each image's names with what they stand at in the stores. */
const statesOf = (fp: FigureProgress, cards: Cards, now: number): QImage[] =>
  BASE.map((x) => ({
    id: x.id,
    kind: x.kind,
    ref: x.ref,
    block: x.block,
    order: x.order,
    names: x.kind === 'pdf' ? x.keys.map((key) => ({ key, state: pdfState(fp.marks[key], fp.known[key]), t: fp.at?.[key] ?? 0 })) : belNames(x.keys, cards, now),
  }));
const inChoice = (x: QImage, prefs: Prefs) => (prefs.kind === 'both' || x.kind === prefs.kind) && (!prefs.blocks.length || prefs.blocks.includes(x.block));

const SIZES = [
  { n: 40, label: '5 min' },
  { n: 80, label: '10 min' },
  { n: 160, label: '20 min' },
];
type KindPick = 'both' | Kind;
interface Prefs {
  size: number;
  kind: KindPick;
  /** Parts of the course picked; none means all of them. */
  blocks: string[];
  mode: 'smart' | 'weak';
}
const PREFS_KEY = 'enbrioatlas:saio-azkarra';
const DEFAULTS: Prefs = { size: 40, kind: 'both', blocks: [], mode: 'smart' };

function readPrefs(): Prefs {
  let saved: Partial<Prefs> = {};
  try {
    saved = (JSON.parse(window.localStorage.getItem(studyKey(PREFS_KEY)) ?? 'null') as Partial<Prefs>) ?? {};
  } catch {}
  // a link can open the page on one part of the course or one kind of image: ?blokea=burua&mota=bel
  const query = new URLSearchParams(window.location.search);
  const kind = query.get('mota') ?? saved.kind;
  const blocks = query.get('blokea')?.split(',') ?? saved.blocks ?? [];
  return {
    size: SIZES.some((s) => s.n === saved.size) ? saved.size! : DEFAULTS.size,
    kind: kind === 'pdf' || kind === 'bel' ? kind : 'both',
    blocks: Array.isArray(blocks) ? blocks.filter((b) => BLOCK.has(b)) : [],
    mode: saved.mode === 'weak' ? 'weak' : 'smart',
  };
}

type Rating = 'known' | 1 | 2 | null;
const ratingOf = (state: NameState | undefined): Rating => (state === 'miss' ? 1 : state === 'half' ? 2 : state === 'known' ? 'known' : null);

interface Run {
  stops: Stop[];
  /** The stop on screen, and its names still to ask (the first one is asked now). */
  si: number;
  queue: string[];
  /** Names missed once and asked again at the end of their image. */
  retried: string[];
  shown: boolean;
  /** First answers (the ones saved and counted). */
  result: Record<string, boolean>;
  /** What each name of the session's images stood at when it began. */
  before: Record<string, NameState>;
  total: number;
  startedAt: number;
  endedAt: number | null;
}

const clockText = (ms: number) => {
  const s = Math.max(0, Math.round(ms / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
};

// ---- a course figure, one label asked -------------------------------------------------------------------------

type Look = 'cover' | 'ask' | 'shown' | 'ok' | 'miss' | 'open';

function Figure({ fig, look, onReveal }: { fig: QuickFigure; look: (key: string) => Look; onReveal: () => void }) {
  const [l, t, r, b] = fig.crop;
  const { w: W, h: H } = fig;
  const pad = 0.004;
  const clip = useId().replace(/:/g, '');
  return (
    <svg className={q.plate} viewBox={`${l * W} ${t * H} ${(r - l) * W} ${(b - t) * H}`} role="img" aria-label={fig.source}>
      {/* only the figure: the element is wider or taller than it, and the rest of the page must not show there */}
      <clipPath id={clip}>
        <rect x={l * W} y={t * H} width={(r - l) * W} height={(b - t) * H} />
      </clipPath>
      <image href={pageSrc(fig.page)} width={W} height={H} clipPath={`url(#${clip})`} />
      <EmptyLineCover page={fig.page} width={W} height={H} clipPath={`url(#${clip})`} />
      {fig.boxes.map((box) => {
        if (!isName(box.text)) return null;
        const state = look(`${fig.page}-${box.i}`);
        if (state === 'open') return null;
        return (
          <rect
            key={box.i}
            className={q[state]}
            x={(box.x - pad) * W}
            y={(box.y - pad) * H}
            width={(box.w + 2 * pad) * W}
            height={(box.h + 2 * pad) * H}
            rx={Math.min(box.h * H * 0.25, 8)}
            onClick={state === 'ask' ? onReveal : undefined}
          />
        );
      })}
    </svg>
  );
}

/** A label as it is printed, enlarged: the answer, readable whatever the figure's size on screen. */
function Lupa({ fig, box, scale = 1 }: { fig: QuickFigure; box: QuickFigure['boxes'][number]; scale?: number }) {
  const pad = 0.004;
  const w = (box.w + 2 * pad) * fig.w;
  const h = (box.h + 2 * pad) * fig.h;
  // a printed line is about 1.15 % of the page tall; the bar it sits in keeps one height
  const px = Math.min(64, Math.max(36, ((box.h + 2 * pad) / 0.0115) * 18)) * scale;
  const clip = useId().replace(/:/g, '');
  const x = (box.x - pad) * fig.w;
  const y = (box.y - pad) * fig.h;
  return (
    <svg className={q.lupa} viewBox={`${x} ${y} ${w} ${h}`} style={{ height: px, aspectRatio: `${w} / ${h}` }} role="img" aria-label={box.text}>
      <clipPath id={clip}>
        <rect x={x} y={y} width={w} height={h} />
      </clipPath>
      <image href={pageSrc(fig.page)} width={fig.w} height={fig.h} clipPath={`url(#${clip})`} />
      <EmptyLineCover page={fig.page} width={fig.w} height={fig.h} clipPath={`url(#${clip})`} />
    </svg>
  );
}

/** A name of the session, wherever it is from: the printed label, or the Belortzioak name. */
function NameChip({ image, name }: { image: string; name: string }) {
  const fig = image.startsWith('pdf:') ? FIG.get(image.slice(4)) : undefined;
  if (fig) {
    const box = fig.boxes.find((b) => `${fig.page}-${b.i}` === name);
    return box ? <Lupa fig={fig} box={box} scale={0.62} /> : null;
  }
  const item = PLATE.get(image.slice(4))?.items.find((it) => it.key === name);
  return item ? <span className={q.missName}>{item.name}</span> : null;
}

const imageTitle = (id: string) => {
  const fig = id.startsWith('pdf:') ? FIG.get(id.slice(4)) : undefined;
  if (fig) return `${BLOCK.get(fig.block)?.no}. gaia · ${fig.source}`;
  return `Belortzioa · ${PLATE.get(id.slice(4))?.title ?? ''}`;
};

// ---- the page -------------------------------------------------------------------------------------------------

export function QuickSession() {
  const [fp, setFp] = useState<FigureProgress>(emptyFigureProgress);
  const [cards, setCards] = useState<Cards>({});
  /** When the stores were read (a card is due or not as of then). */
  const [readAt, setReadAt] = useState(0);
  const [prefs, setPrefs] = useState<Prefs>(DEFAULTS);
  const [run, setRun] = useState<Run | null>(null);
  const [tick, setTick] = useState(0);
  const writes = useRef<Promise<unknown>>(Promise.resolve());
  const undo = useRef<{ run: Run; restore: () => void } | null>(null);
  const revealedAt = useRef(0);

  /** Read the stores (after the answers still being written). */
  const load = useCallback(() => {
    void writes.current.then(() => {
      carryImageProgress();
      setFp(readFigureProgress(figureProgressKeys()) ?? emptyFigureProgress);
      setCards(readCards());
      setReadAt(Date.now());
    });
  }, []);

  useEffect(() => {
    let live = true;
    const raf = requestAnimationFrame(() => {
      setPrefs(readPrefs());
      load();
      // ratings saved with an older numbering of a page's labels are moved to today's first
      const keys = figureProgressKeys();
      const pending = Object.keys(readFigureProgress(keys)?.pending ?? {});
      void Promise.all(
        pending.map(async (page) => {
          const lines = await fetch(`${pageSrc(page)}.json`)
            .then((r) => (r.ok ? r.json() : null))
            .then((d) => d?.lines)
            .catch(() => null);
          if (Array.isArray(lines) && lines.length) await updateFigureProgress(keys, emptyFigureProgress, (cur) => migrateFigurePage(cur, page, lines));
        }),
      ).then(() => live && pending.length && load());
    });
    const onStorage = () => load();
    window.addEventListener('storage', onStorage);
    return () => {
      live = false;
      cancelAnimationFrame(raf);
      window.removeEventListener('storage', onStorage);
    };
  }, [load]);

  const change = (next: Partial<Prefs>) => {
    const value = { ...prefs, ...next };
    setPrefs(value);
    try {
      window.localStorage.setItem(studyKey(PREFS_KEY), JSON.stringify(value));
    } catch {}
  };

  // ---- what there is to study ----
  const images = useMemo(() => statesOf(fp, cards, readAt), [fp, cards, readAt]);
  const ofKind = useMemo(() => images.filter((x) => prefs.kind === 'both' || x.kind === prefs.kind), [images, prefs.kind]);
  const picked = useMemo(() => images.filter((x) => inChoice(x, prefs)), [images, prefs]);
  const plan = useMemo(() => buildSession(picked, { size: prefs.size, mode: prefs.mode }), [picked, prefs.size, prefs.mode]);
  const pickedTally = tally(picked);
  const planNames = askedIn(plan);
  const planStates = useMemo(() => {
    const state = new Map(picked.flatMap((x) => x.names.map((n) => [n.key, n.state] as const)));
    const out: Tally = { weak: 0, fresh: 0, known: 0 };
    for (const key of plan.flatMap((s) => s.ask)) {
      const st = state.get(key);
      if (st === 'new') out.fresh++;
      else if (st === 'known') out.known++;
      else out.weak++;
    }
    return out;
  }, [picked, plan]);

  // ---- the session ----
  /**
   * Start a session from the stores as they are now (after the answers still being written): the plan on the
   * page may be a moment old. `only`: these names again (the last session's misses) instead of a new plan.
   */
  const begin = (only?: Stop[]) => {
    void writes.current.then(() => {
      const now = Date.now();
      const fresh = statesOf(readFigureProgress(figureProgressKeys()) ?? emptyFigureProgress, readCards(), now);
      const stops = only ?? buildSession(fresh.filter((x) => inChoice(x, prefs)), { size: prefs.size, mode: prefs.mode });
      if (!stops.length) return load();
      const used = new Set(stops.map((s) => s.image));
      const before: Record<string, NameState> = {};
      for (const x of fresh) if (used.has(x.id)) for (const n of x.names) before[n.key] = n.state;
      undo.current = null;
      setTick(now);
      setRun({ stops, si: 0, queue: stops[0].ask, retried: [], shown: false, result: {}, before, total: askedIn(stops), startedAt: now, endedAt: null });
    });
  };
  const leave = () => {
    setRun(null);
    load();
  };

  const stop = run && !run.endedAt ? run.stops[run.si] : undefined;
  const asked = stop && run ? run.queue[0] : undefined;
  const fig = stop?.image.startsWith('pdf:') ? FIG.get(stop.image.slice(4)) : undefined;
  const plate = stop?.image.startsWith('bel:') ? PLATE.get(stop.image.slice(4)) : undefined;
  const askedBox = fig && asked ? fig.boxes.find((b) => `${fig.page}-${b.i}` === asked) : undefined;
  const askedItem = plate && asked ? plate.items.find((it) => it.key === asked) : undefined;

  const savePdf = (id: string, rating: Rating) => {
    const keys = figureProgressKeys();
    writes.current = writes.current
      .then(() =>
        updateFigureProgress(keys, emptyFigureProgress, (cur) => {
          // a page whose old ratings are still waiting to be moved keeps them: nothing is written over them
          if (Object.hasOwn(cur.pending, id.slice(0, id.lastIndexOf('-')))) return cur;
          const marks = { ...cur.marks };
          const known = { ...cur.known };
          if (rating === 1 || rating === 2) marks[id] = rating;
          else delete marks[id];
          if (rating === 'known') known[id] = 1;
          else delete known[id];
          return { ...cur, marks, known };
        }),
      )
      .catch(() => {});
  };

  const reveal = () => {
    if (!run || run.shown || run.endedAt) return;
    revealedAt.current = Date.now();
    setRun({ ...run, shown: true });
  };

  const answer = (ok: boolean) => {
    if (!run || run.endedAt || !run.shown || !stop || !asked) return;
    const now = Date.now();
    const first = !(asked in run.result);
    let restore = () => {};
    if (first) {
      if (stop.image.startsWith('pdf:')) {
        const prev = ratingOf(run.before[asked]);
        savePdf(asked, ok ? 'known' : 1);
        restore = () => savePdf(asked, prev);
      } else {
        const all = readCards();
        const prev = all[asked];
        writeCards({ ...all, [asked]: grade(prev, ok, now) });
        restore = () => {
          const back = readCards();
          if (prev) back[asked] = prev;
          else delete back[asked];
          writeCards(back);
        };
      }
      noteRecall(ok);
    }
    undo.current = { run, restore };
    // a miss is asked once more, after the image's other names
    const again = !ok && !run.retried.includes(asked);
    const queue = [...run.queue.slice(1), ...(again ? [asked] : [])];
    const next = { ...run, result: first ? { ...run.result, [asked]: ok } : run.result, retried: again ? [...run.retried, asked] : run.retried, shown: false };
    if (queue.length) setRun({ ...next, queue });
    else if (run.si + 1 < run.stops.length) setRun({ ...next, si: run.si + 1, queue: run.stops[run.si + 1].ask });
    else {
      setRun({ ...next, queue: [], endedAt: now });
      load();
    }
  };

  const takeBack = () => {
    const last = undo.current;
    if (!last) return;
    last.restore();
    undo.current = null;
    setRun(last.run);
    if (last.run && run?.endedAt) load();
  };

  const missed = run ? Object.keys(run.result).filter((k) => !run.result[k]) : [];
  /** The missed names again, image by image. */
  const missedStops = (): Stop[] => (run ? run.stops.map((s) => ({ image: s.image, ask: s.ask.filter((k) => run.result[k] === false) })).filter((s) => s.ask.length) : []);

  // keys: Space shows (and, pressed again, "I knew it"), 1 / 2 answer, Z takes the last answer back, Esc leaves
  useEffect(() => {
    if (!run) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.repeat) return;
      if (e.key === 'Escape') return leave();
      if (e.key === 'z' || e.key === 'Z' || e.key === 'Backspace') return takeBack();
      if (run.endedAt) {
        // Enter starts the next session; not the Space still being pressed from the last answers
        if (e.key === 'Enter' && Date.now() - run.endedAt > 600) (e.preventDefault(), begin());
        else if (e.key === ' ') e.preventDefault();
        return;
      }
      const space = e.key === ' ' || e.key === 'Enter';
      if (!run.shown) {
        if (space) (e.preventDefault(), reveal());
        return;
      }
      if (e.key === '1' || e.key === 'ArrowRight' || (space && Date.now() - revealedAt.current > 250)) (e.preventDefault(), answer(true));
      else if (e.key === '2' || e.key === 'ArrowLeft' || e.key === 'x' || e.key === 'X') (e.preventDefault(), answer(false));
      else if (space) e.preventDefault();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  // the clock, and the page behind kept still
  const running = !!run && !run.endedAt;
  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setTick(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [running]);
  const open = !!run;
  useEffect(() => {
    if (!open) return;
    const was = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = was;
    };
  }, [open]);
  // the next image is fetched while this one is studied
  const nextImage = run && !run.endedAt ? run.stops[run.si + 1]?.image : undefined;
  useEffect(() => {
    if (!nextImage) return;
    const img = new Image();
    const f = nextImage.startsWith('pdf:') ? FIG.get(nextImage.slice(4)) : undefined;
    img.src = f ? pageSrc(f.page) : `/belortzioak-irudiak/${nextImage.slice(4)}.webp`;
  }, [nextImage]);

  const answeredN = run ? Object.keys(run.result).length : 0;
  const rightN = run ? Object.values(run.result).filter(Boolean).length : 0;
  const elapsed = run ? (run.endedAt ?? Math.max(tick, run.startedAt)) - run.startedAt : 0;
  const lookOf = (key: string): Look => {
    if (!run) return 'cover';
    if (key === asked) return run.shown ? 'shown' : 'ask';
    if (run.queue.includes(key)) return 'cover';
    if (key in run.result) return run.result[key] ? 'ok' : 'miss';
    return run.before[key] === 'known' ? 'open' : 'cover';
  };
  const retry = !!asked && !!run && asked in run.result;
  const stopAsked = stop ? stop.ask.length : 0;
  const stopDone = stop && run ? stop.ask.filter((k) => k in run.result).length : 0;

  const blockTally = (id: string) => tally(ofKind.filter((x) => x.block === id));
  const toggleBlock = (id: string) => change({ blocks: prefs.blocks.includes(id) ? prefs.blocks.filter((b) => b !== id) : [...prefs.blocks, id] });

  return (
    <div className="landing">
      <LandNav current="azkar" />
      <section className={`ln-hero lab-hero ${q.hero}`}>
        <p className="eyebrow">Irudiak · Belortzioak</p>
        <h1>Saio azkarra</h1>
        <p className="hero-lead">PDFetako irudiak eta Belortzioak nahasian, izenez izen: pentsatu, erakutsi, erantzun. Huts egindakoa lehenago itzuliko da; dakizuna, gerorago.</p>
      </section>

      <section className={`lab ${q.body}`}>
        <div className={q.launch}>
          <div className={q.opts}>
            <div className={q.opt}>
              <span className={q.optLabel}>Zer</span>
              <div className={q.seg} role="group" aria-label="Zer ikasi">
                {(
                  [
                    ['both', 'Biak nahasian'],
                    ['pdf', 'PDFetako irudiak'],
                    ['bel', 'Belortzioak'],
                  ] as const
                ).map(([id, label]) => (
                  <button key={id} aria-pressed={prefs.kind === id} onClick={() => change({ kind: id })}>
                    {label}
                  </button>
                ))}
              </div>
            </div>
            <div className={q.opt}>
              <span className={q.optLabel}>Zenbat</span>
              <div className={q.seg} role="group" aria-label="Saioaren iraupena">
                {SIZES.map((s) => (
                  <button key={s.n} aria-pressed={prefs.size === s.n} onClick={() => change({ size: s.n })}>
                    {s.label} <small>{s.n} izen</small>
                  </button>
                ))}
              </div>
            </div>
            <div className={q.opt}>
              <span className={q.optLabel}>Nola</span>
              <div className={q.seg} role="group" aria-label="Zer galdetu">
                <button aria-pressed={prefs.mode === 'smart'} onClick={() => change({ mode: 'smart' })} title="Lehenik huts egindakoak eta errepasoa tokatzen zaienak, gero izen berriak, eta lekua badago aspaldi ikusitakoak">
                  Errepasoa, gero berriak
                </button>
                <button aria-pressed={prefs.mode === 'weak'} onClick={() => change({ mode: 'weak' })} title="Huts egindako eta errepasoa tokatzen zaien izenak bakarrik">
                  Errepasoa bakarrik <small>{pickedTally.weak}</small>
                </button>
              </div>
            </div>
          </div>

          <div className={q.go}>
            {planNames ? (
              <>
                <p className={q.goBig}>
                  <b>{planNames}</b> izen <span>· {plan.length} irudi</span>
                </p>
                <p className={q.goSplit}>
                  {planStates.weak > 0 && (
                    <span className={q.isWeak}>
                      <i /> {planStates.weak} errepasatzeko
                    </span>
                  )}
                  {planStates.fresh > 0 && (
                    <span className={q.isFresh}>
                      <i /> {planStates.fresh} berri
                    </span>
                  )}
                  {planStates.known > 0 && (
                    <span className={q.isKnown}>
                      <i /> {planStates.known} aspaldikoak
                    </span>
                  )}
                </p>
              </>
            ) : (
              <p className={q.goNone}>{prefs.mode === 'weak' ? 'Ez duzu errepasatzekorik hemen. Aukeratu «Errepasoa, gero berriak» aurrera egiteko.' : 'Ez dago irudirik aukera honekin.'}</p>
            )}
            <button className={`btn primary ${q.start}`} disabled={!planNames} onClick={() => begin()}>
              ▶ Hasi saioa
            </button>
            <p className={q.keys}>
              <kbd>Zuriunea</kbd> erakutsi (berriz sakatuta: banekien) · <kbd>1</kbd> banekien · <kbd>2</kbd> ez nekien · <kbd>Z</kbd> desegin
            </p>
          </div>
        </div>

        <div className={q.blocksHead}>
          <h2>Zer gai</h2>
          <button className={q.all} aria-pressed={!prefs.blocks.length} onClick={() => change({ blocks: [] })}>
            Gai guztiak
          </button>
          <p className={q.legend}>
            <span className={q.isKnown}>
              <i /> badakizu
            </span>
            <span className={q.isWeak}>
              <i /> errepasatzeko
            </span>
            <span className={q.isFresh}>
              <i /> berriak
            </span>
          </p>
        </div>
        <div className={q.blocks}>
          {QUICK_BLOCKS.map((b) => {
            const t = blockTally(b.id);
            const total = t.weak + t.fresh + t.known;
            const on = prefs.blocks.includes(b.id);
            return (
              <button key={b.id} className={q.block} aria-pressed={on} disabled={!total} onClick={() => toggleBlock(b.id)}>
                <span className={q.blockNo}>{b.no}</span>
                <span className={q.blockTitle}>{b.title}</span>
                <span className={q.stack} aria-hidden>
                  {total > 0 && (
                    <>
                      <i className={q.barKnown} style={{ width: `${(t.known / total) * 100}%` }} />
                      <i className={q.barWeak} style={{ width: `${(t.weak / total) * 100}%` }} />
                    </>
                  )}
                </span>
                <span className={q.blockCount}>
                  {total ? (
                    <>
                      <b>{t.known}</b>/{total} izen{t.weak > 0 && <em> · {t.weak} errepasatzeko</em>}
                    </>
                  ) : (
                    'irudirik ez mota honetan'
                  )}
                </span>
              </button>
            );
          })}
        </div>
        <p className={q.more}>
          Erantzunak PDFetako irudien marketan eta Belortzioen txarteletan gordetzen dira: <Link href="/irudiak">Irudiak</Link>, <Link href="/belortzioak">Belortzioak</Link> eta <Link href="/irudiak/aurrerapena">Nire irudiak</Link> orrietan berdin ikusiko dituzu.
        </p>
      </section>
      <LandFoot />

      {run && (
        <div className={q.run} role="region" aria-label="Saio azkarra">
          <header className={q.top}>
            <button className="btn small" onClick={leave}>
              ← Irten <kbd>Esc</kbd>
            </button>
            <span className={q.where}>{stop ? imageTitle(stop.image) : 'Saioa amaituta'}</span>
            <span className={q.meter} role="progressbar" aria-valuemin={0} aria-valuemax={run.total} aria-valuenow={answeredN} aria-label="Saioaren aurrerapena">
              <i style={{ width: `${(answeredN / run.total) * 100}%` }} />
            </span>
            <span className={q.count}>
              {answeredN}/{run.total}
            </span>
            <span className={q.okN} title="Lehen saiakeran asmatuak">
              ✓ {rightN}
            </span>
            <span className={q.badN} title="Lehen saiakeran huts">
              ✗ {answeredN - rightN}
            </span>
            <span className={q.clock}>{clockText(elapsed)}</span>
          </header>

          {stop ? (
            <>
              <main className={q.stage}>
                {/* the key remounts the figure with its image, so the last one never shows under new labels */}
                {/* the figure as large as the room allows, whole, its paper hugging it */}
                <div className={q.fit} style={{ ['--ar' as string]: fig ? ((fig.crop[2] - fig.crop[0]) * fig.w) / ((fig.crop[3] - fig.crop[1]) * fig.h) : plate ? plate.size[0] / plate.size[1] : 1 }}>
                  {fig ? <Figure key={fig.id} fig={fig} look={lookOf} onReveal={reveal} /> : plate && askedItem ? <Spot key={plate.id} plate={plate} item={askedItem} show close={false} /> : null}
                </div>
              </main>
              <footer className={q.bar}>
                <div className={q.prompt}>
                  <span className={q.step}>
                    {retry ? <b className={q.again}>Berriz</b> : null} Irudi honetan {Math.min(stopDone + 1, stopAsked)}/{stopAsked}
                  </span>
                  {!run.shown ? (
                    <span className={q.say}>
                      <b>{fig ? 'Zer dio argitutako laukiak?' : 'Zer da argitutako egitura?'}</b> Esan buruan.
                    </span>
                  ) : (
                    <span className={q.say}>{fig && askedBox ? <Lupa fig={fig} box={askedBox} /> : <b className={q.answer}>{askedItem?.name}</b>}</span>
                  )}
                </div>
                {!run.shown ? (
                  <button className={`btn primary ${q.big}`} onClick={reveal}>
                    Erakutsi <kbd>Zuriunea</kbd>
                  </button>
                ) : (
                  <>
                    <button className={`btn ${q.big} ${q.yes}`} onClick={() => answer(true)}>
                      ✓ Banekien <kbd>1</kbd>
                    </button>
                    <button className={`btn ${q.big} ${q.no}`} onClick={() => answer(false)}>
                      ✗ Ez nekien <kbd>2</kbd>
                    </button>
                  </>
                )}
              </footer>
            </>
          ) : (
            <main className={q.end}>
              <div className={q.score} style={{ ['--p' as string]: `${(rightN / Math.max(1, run.total)) * 100}%` }}>
                <b>{rightN}</b>
                <small>/{run.total}</small>
              </div>
              <p className={q.endLead}>
                {missed.length === 0 ? 'Dena lehen saiakeran.' : 'Huts egindakoak hurrengo saioaren hasieran itzuliko dira.'}
                <span>
                  {clockText(elapsed)} · {Math.round(run.total / Math.max(1 / 60, elapsed / 60000))} izen minutuko
                </span>
              </p>
              <div className={q.endActions}>
                {missed.length > 0 && (
                  <button className="btn lg" onClick={() => begin(missedStops())}>
                    Hutsak berriz ({missed.length})
                  </button>
                )}
                <button className="btn primary lg" onClick={() => begin()}>
                  ▶ Beste saio bat <kbd>Enter</kbd>
                </button>
                <button className="btn lg ghost" onClick={leave}>
                  Amaitu
                </button>
              </div>
              {missed.length > 0 && (
                <div className={q.missed}>
                  <h3>Huts egindakoak</h3>
                  {run.stops
                    .filter((s) => s.ask.some((k) => run.result[k] === false))
                    .map((s) => (
                      <div key={s.image} className={q.missRow}>
                        <span className={q.missWhere}>{imageTitle(s.image)}</span>
                        <span className={q.missNames}>
                          {s.ask
                            .filter((k) => run.result[k] === false)
                            .map((k) => (
                              <NameChip key={k} image={s.image} name={k} />
                            ))}
                        </span>
                      </div>
                    ))}
                </div>
              )}
            </main>
          )}
        </div>
      )}
    </div>
  );
}
