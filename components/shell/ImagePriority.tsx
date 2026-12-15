'use client';

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import { BEL_PLATES } from '@/content/belortzioak';
import figIndex from '@/content/course-figures-index.json';
import { readCourseFigureMarks } from '@/lib/course-figure-progress';
import { grade, KNOWN, readCards, writeCards, type Cards } from '@/lib/belortzioakCards';
import type { PriorityImage } from '@/lib/image-priority';
import { carryImageProgress } from '@/lib/image-carry';
import { LATER_EVENT, readLater, setLater } from '@/lib/image-later';
import { studyKey } from '@/lib/study/storage-scope';
import { LandFoot, LandNav } from './LandNav';
import { Spot } from './BelSpot';
import { Plate, type Fig } from './CourseFigureDeck';
import m from './image-priority.module.css';

/**
 * "Irudiak lehentasunez": every image of the course from topic 15 on (course PDF figures and Belortzioak
 * figures) in one list, highest priority first (lib/image-priority.ts; the student's own marks lift an image).
 * The page is built to need no explaining: one "next image" panel with one button on top, three plain groups
 * below (Lehenik / Gero / Denbora baduzu). The button runs through the images of the first group not known yet:
 *  - a course figure comes with its labels covered: recall them, uncover one (tap) or all (Space), then say
 *    whether all were known (1 / 2);
 *  - a Belortzioak figure is asked structure by structure, as on paper: the structure lit, its name hidden.
 *    The answers are the Belortzioak cards themselves (one progress for both pages).
 */

const FIGS = new Map((figIndex as { figures: Fig[] }).figures.map((f) => [f.id, f]));
const PLATES = new Map(BEL_PLATES.map((p) => [p.id, p]));
const PDF_KEY = 'enbrioatlas:irudiak:lehentasunak';
const BEL_MARKS = 'enbrioatlas:belortzioak:marks';
/** Read only from event handlers, never while rendering. */
const clock = () => Date.now();

type PdfScore = Record<string, { last: 'ok' | 'miss'; ok: number; n: number; t?: number }>;
type State = 'known' | 'learning' | 'new';
const STATE_TEXT: Record<State, string> = { known: 'Badakizu', learning: 'Errepasatzeko', new: 'Berria' };
const GROUP = ['Errepasoa', 'Lehenik', 'Gero', 'Denbora baduzu'];
const GROUP_NOTE = ['', 'lehentasun handieneko irudiak', 'hurrengo irudiak', 'gainerako irudi guztiak'];

function readJson<T>(key: string, fallback: T): T {
  try {
    return (JSON.parse(window.localStorage.getItem(studyKey(key)) ?? 'null') as T) ?? fallback;
  } catch {
    return fallback;
  }
}

/** "17–18. gaia", "15. gaia", "15, 19. gaia". */
function topicText(ts: number[]) {
  if (!ts.length) return '';
  const consecutive = ts.every((t, i) => !i || t === ts[i - 1] + 1);
  return ts.length > 1 && consecutive ? `${ts[0]}–${ts[ts.length - 1]}. gaia` : `${ts.join(', ')}. gaia`;
}

/** Mounts its child only once it is near the screen (the list holds a hundred figures). */
function Lazy({ children, ratio }: { children: React.ReactNode; ratio: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((es) => es.some((e) => e.isIntersecting) && (setOn(true), io.disconnect()), { rootMargin: '400px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={m.thumb} style={on ? undefined : { aspectRatio: ratio }}>
      {on && children}
    </div>
  );
}

/** The image small, names showing (the list and the "next" panel). */
export function Thumb({ x }: { x: PriorityImage }) {
  const f = x.kind === 'pdf' ? FIGS.get(x.ref) : undefined;
  const p = x.kind === 'bel' ? PLATES.get(x.ref) : undefined;
  if (f)
    return (
      <Lazy ratio={`${f.crop[2] - f.crop[0]} / ${(f.crop[3] - f.crop[1]) * 1.3}`}>
        <Plate fig={f} covered={() => false} />
      </Lazy>
    );
  if (p)
    return (
      <Lazy ratio={`${p.size[0]} / ${p.size[1]}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/belortzioak-irudiak/${p.id}.webp`} alt="" loading="lazy" />
      </Lazy>
    );
  return null;
}

/** "Gerorako": put an image aside to review later (★ when it is). */
function LaterButton({ id, on, small }: { id: string; on: boolean; small?: boolean }) {
  return (
    <button
      className={small ? m.laterSmall : `btn small ${m.laterBtn}`}
      data-on={on || undefined}
      aria-pressed={on}
      onClick={() => setLater(id, !on)}
      title={on ? 'Gerorako zerrendatik kendu' : 'Gerorako utzi: gero errepasatzeko'}
    >
      {on ? '★' : '☆'}
      {small ? '' : on ? ' Gerorako utzita' : ' Gerorako'}
    </button>
  );
}

interface Run {
  /** The group (tier) this run goes through, and its images not known yet. */
  tier: number;
  queue: string[];
  at: number;
  ok: number;
  missed: string[];
  /** Course figure: labels uncovered one by one, or all. */
  open: Set<number>;
  all: boolean;
  /** Belortzioak figure: the structures to name, which one, shown yet, missed ones (asked again once). */
  items: string[];
  ii: number;
  shown: boolean;
  again: string[];
  right: number;
}

export function ImagePriority({ list, topics }: { list: PriorityImage[]; topics: number[] }) {
  const [pdfScore, setPdfScore] = useState<PdfScore>({});
  const [cards, setCards] = useState<Cards>({});
  const [lift, setLift] = useState<Record<string, number>>({});
  const [topic, setTopic] = useState<number | null>(null);
  const [run, setRun] = useState<Run | null>(null);
  /** "Gerorako": images put aside (lib/image-later.ts), and whether the list shows only them. */
  const [later, setLaterIds] = useState<string[]>([]);
  const [onlyLater, setOnlyLater] = useState(false);

  // progress and the student's own marks (kept in this browser)
  useEffect(() => {
    const load = () => {
      carryImageProgress();
      setPdfScore(readJson<PdfScore>(PDF_KEY, {}));
      setCards(readCards());
      const lifted: Record<string, number> = {};
      const pageMarks = readCourseFigureMarks();
      for (const k of Object.keys(pageMarks)) {
        const page = k.replace(/-\d+$/, '');
        for (const f of FIGS.values()) if (f.page === page) lifted[`pdf:${f.id}`] = Math.min(0.3, (lifted[`pdf:${f.id}`] ?? 0) + 0.1);
      }
      const belMarks = readJson<Record<string, number>>(BEL_MARKS, {});
      for (const k of Object.keys(belMarks)) {
        const plate = k.split(':')[0];
        lifted[`bel:${plate}`] = Math.min(0.3, (lifted[`bel:${plate}`] ?? 0) + 0.05);
      }
      setLift(lifted);
    };
    const here = new Set(list.map((x) => x.id));
    const loadLater = () => setLaterIds(readLater().filter((id) => here.has(id)));
    const raf = requestAnimationFrame(() => (load(), loadLater()));
    // a sync from the account (or another tab) rewrites the stores: read them again
    const onStorage = () => (load(), loadLater());
    window.addEventListener('focus', load);
    window.addEventListener('storage', onStorage);
    window.addEventListener(LATER_EVENT, loadLater);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('focus', load);
      window.removeEventListener('storage', onStorage);
      window.removeEventListener(LATER_EVENT, loadLater);
    };
  }, [list]);

  const stateOf = (x: PriorityImage): State => {
    if (x.kind === 'pdf') return pdfScore[x.ref] ? (pdfScore[x.ref].last === 'ok' ? 'known' : 'learning') : 'new';
    const p = PLATES.get(x.ref);
    if (!p) return 'new';
    const seen = p.items.filter((it) => cards[it.key]).length;
    const known = p.items.filter((it) => (cards[it.key]?.b ?? 0) >= KNOWN).length;
    return known >= 0.8 * p.items.length ? 'known' : seen ? 'learning' : 'new';
  };

  // the order: the list's priority, the student's marks lifting an image a little
  const ordered = useMemo(() => {
    const at = new Map(list.map((x, i) => [x.id, i]));
    return [...list].sort((a, b) => at.get(a.id)! - (lift[a.id] ?? 0) * 40 - (at.get(b.id)! - (lift[b.id] ?? 0) * 40));
  }, [list, lift]);
  const shown = ordered.filter((x) => (topic === null || x.topics.includes(topic)) && (!onlyLater || later.includes(x.id)));
  const byId = useMemo(() => new Map(list.map((x) => [x.id, x])), [list]);
  const rankOf = useMemo(() => new Map(ordered.map((x, i) => [x.id, i + 1])), [ordered]);
  const groups = [1, 2, 3].map((t) => ({ t, xs: shown.filter((x) => x.tier === t) }));
  const knownIn = (xs: PriorityImage[]) => xs.filter((x) => stateOf(x) === 'known').length;
  const todo = (t: number) => shown.filter((x) => x.tier === t && stateOf(x) !== 'known').map((x) => x.id);
  /** The first image not known yet, top down: what the big button starts with. */
  const nextUp = shown.find((x) => stateOf(x) !== 'known');

  // ---- the run ----
  /** Set the run on its `at`-th image (a Belortzioak figure gets its structures, the least known first). */
  function enter(r: Run, at: number): Run {
    const x = byId.get(r.queue[at]);
    const p = x?.kind === 'bel' ? PLATES.get(x.ref) : undefined;
    const items = p ? [...p.items].sort((a, b) => (cards[a.key]?.b ?? 0) - (cards[b.key]?.b ?? 0)).map((it) => it.key) : [];
    return { ...r, at, open: new Set(), all: false, items, ii: 0, shown: false, again: [], right: 0 };
  }
  const begin = (tier: number, queue: string[]) => {
    if (!queue.length) return;
    setRun(enter({ tier, queue, at: 0, ok: 0, missed: [], open: new Set(), all: false, items: [], ii: 0, shown: false, again: [], right: 0 }, 0));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  /** Go through a group's images not known yet; `first` (a card tapped) goes first. */
  const startGroup = (tier: number, first?: string) => {
    const rest = todo(tier);
    begin(tier, first ? [first, ...rest.filter((r) => r !== first)] : rest);
  };
  // links from "Nire irudiak": ?hasi=<id>,<id> starts a review of those images, ?gaia=N opens a topic
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const t = Number(q.get('gaia'));
    const ids = (q.get('hasi') ?? '').split(',').filter((id) => byId.has(id));
    const raf = requestAnimationFrame(() => {
      if (topics.includes(t)) setTopic(t);
      if (q.get('gerorako') === '1') setOnlyLater(true);
      if (ids.length) begin(0, ids);
    });
    return () => cancelAnimationFrame(raf);
    // once, on arrival
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const cur = run && run.at < run.queue.length ? byId.get(run.queue[run.at]) : undefined;
  const curPlate = cur?.kind === 'bel' ? PLATES.get(cur.ref) : undefined;
  const curItem = curPlate && run ? curPlate.items.find((it) => it.key === run.items[run.ii]) : undefined;

  const next = (r: Run, ok: boolean) => setRun(enter({ ...r, ok: r.ok + Number(ok), missed: ok ? r.missed : [...r.missed, r.queue[r.at]] }, r.at + 1));
  const ratePdf = (ok: boolean) => {
    if (!run || !cur) return;
    const prev = pdfScore[cur.ref];
    const nextScore = { ...pdfScore, [cur.ref]: { last: ok ? 'ok' : 'miss', ok: (prev?.ok ?? 0) + Number(ok), n: (prev?.n ?? 0) + 1, t: clock() } } as PdfScore;
    setPdfScore(nextScore);
    try {
      window.localStorage.setItem(studyKey(PDF_KEY), JSON.stringify(nextScore));
    } catch {}
    next(run, ok);
  };
  const rateItem = (ok: boolean) => {
    if (!run || !curItem || !curPlate) return;
    const first = run.ii < curPlate.items.length;
    let right = run.right;
    if (first) {
      const c = { ...cards, [curItem.key]: grade(cards[curItem.key], ok, clock()) };
      setCards(c);
      writeCards(c);
      right += Number(ok);
    }
    const again = !ok && first ? [...run.again, curItem.key] : run.again;
    const items = run.ii + 1 === run.items.length && again.length && first ? [...run.items, ...again] : run.items;
    if (run.ii + 1 < items.length) setRun({ ...run, items, ii: run.ii + 1, shown: false, again, right });
    else next({ ...run, right }, right >= 0.8 * curPlate.items.length);
  };

  // keys: Space shows, 1 / 2 answer, Esc back to the list
  useEffect(() => {
    if (!run) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof Element && e.target.closest('input, select, textarea')) return;
      if (e.key === 'Escape') return setRun(null);
      if (!cur) return;
      const revealed = cur.kind === 'pdf' ? run.all : run.shown;
      if (!revealed && (e.key === ' ' || e.key === 'Enter')) {
        e.preventDefault();
        setRun(cur.kind === 'pdf' ? { ...run, all: true } : { ...run, shown: true });
      } else if (revealed && (e.key === '1' || e.key === '2')) {
        if (cur.kind === 'pdf') ratePdf(e.key === '1');
        else rateItem(e.key === '1');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const runLen = run?.queue.length ?? 0;
  const laterGroup = run ? [1, 2, 3].find((t) => t > run.tier && todo(t).length) : undefined;

  return (
    <div className="landing">
      <LandNav current="lehentasunak" />
      <section className={`ln-hero lab-hero ${m.hero}${run ? ` ${m.hidden}` : ''}`}>
        <p className="eyebrow">Irudiak · 15. gaitik aurrera</p>
        <h1>Irudiak, lehentasunez</h1>
        <Link className="btn small" href="/irudiak/azterketa">Azterketarako lehentasunak · 1–22. gaiak →</Link>
        <p className="hero-lead">Irudi guztiak ordenatuta: goikoak lehenik. Sakatu botoia eta app-ak erakutsiko dizu zein irudi ikasi orain. <Link href="/irudiak/aurrerapena">Nire irudiak: zer dakizun eta zer ez →</Link></p>
      </section>

      <section className={`lab ${m.body}`}>
        {run ? (
          <div className={m.focus}>
            <header className={m.runHead}>
              <button className="btn small" onClick={() => setRun(null)}>
                ← Zerrendara <kbd>Esc</kbd>
              </button>
              <span className={m.runGroup}>
                {GROUP[run.tier]} · {Math.min(run.at + 1, runLen)}/{runLen}
              </span>
              <span className={m.progress} aria-hidden>
                <span style={{ width: `${(run.at / runLen) * 100}%` }} />
              </span>
              {cur && <LaterButton id={cur.id} on={later.includes(cur.id)} />}
            </header>

            {cur ? (
              <>
                <div>
                  <h2 className={m.focusTitle}>{cur.kind === 'pdf' && !run.all ? 'Izendatu irudiko egiturak' : cur.name}</h2>
                  <p className={m.source}>
                    {cur.source} · {topicText(cur.topics)}
                  </p>
                </div>

                {cur.kind === 'pdf' && FIGS.get(cur.ref) ? (
                  <div className={m.stage}>
                    <div className={m.bar}>
                      {!run.all ? (
                        <>
                          <span className={m.say}>
                            <b>Esan buruan</b> estalitako izen bakoitza. <span className={m.soft}>Lauki bat sakatuz, izen hori bakarrik ikusiko duzu.</span>
                          </span>
                          <button className="btn primary" onClick={() => setRun({ ...run, all: true })} autoFocus>
                            Erakutsi izen guztiak <kbd>Zuriunea</kbd>
                          </button>
                        </>
                      ) : (
                        <>
                          <span className={m.say}>
                            <b>Denak asmatu dituzu?</b>
                          </span>
                          <button className={`btn ${m.yes}`} onClick={() => ratePdf(true)} autoFocus>
                            ✓ Bai, denak <kbd>1</kbd>
                          </button>
                          <button className={`btn ${m.no}`} onClick={() => ratePdf(false)}>
                            ✗ Ez, batzuk ez <kbd>2</kbd>
                          </button>
                        </>
                      )}
                    </div>
                    <figure className={m.paper}>
                      <Plate fig={FIGS.get(cur.ref)!} covered={(i) => !run.all && !run.open.has(i)} onToggle={(i) => setRun({ ...run, open: new Set([...run.open, i]) })} />
                    </figure>
                  </div>
                ) : curPlate && curItem ? (
                  <div className={m.stage}>
                    <div className={m.bar}>
                      <span className={m.count}>
                        Egitura {Math.min(run.ii + 1, curPlate.items.length)}/{curPlate.items.length}
                        {run.ii >= curPlate.items.length && ' · berriro'}
                      </span>
                      {!run.shown ? (
                        <>
                          <span className={m.say}>
                            <b>Zer da argitutako egitura?</b> Esan buruan.
                          </span>
                          <button className="btn primary" onClick={() => setRun({ ...run, shown: true })} autoFocus>
                            Erakutsi izena <kbd>Zuriunea</kbd>
                          </button>
                        </>
                      ) : (
                        <>
                          <span className={m.say}>
                            <b className={m.answer}>{curItem.name}</b> <span className={m.soft}>Asmatu duzu?</span>
                          </span>
                          <button className={`btn ${m.yes}`} onClick={() => rateItem(true)} autoFocus>
                            ✓ Bai <kbd>1</kbd>
                          </button>
                          <button className={`btn ${m.no}`} onClick={() => rateItem(false)}>
                            ✗ Ez <kbd>2</kbd>
                          </button>
                        </>
                      )}
                    </div>
                    <figure className={m.paper}>
                      <Spot plate={curPlate} item={curItem} show close={false} />
                    </figure>
                  </div>
                ) : (
                  <button className="btn small" onClick={() => next(run, false)}>
                    Hurrengoa →
                  </button>
                )}
                <p className={m.links}>
                  {cur.sections[0] && <Link href={`/irudiak/gaia/${cur.sections[0]}`}>Apunteetan ikusi ↗</Link>}
                  {cur.kind === 'bel' && <Link href={`/belortzioak?irudia=${cur.ref}`}>Belortzioetan ikusi ↗</Link>}
                </p>
              </>
            ) : (
              <div className={m.done}>
                <p className={m.doneBig}>
                  <b>
                    {run.ok}/{runLen}
                  </b>{' '}
                  irudi jakinda
                </p>
                <p className={m.soft}>{run.missed.length ? 'Asmatu ez dituzunak "Errepasatzeko" geratzen dira zerrendan.' : 'Talde hau badakizu.'}</p>
                <div className={m.doneActions}>
                  {run.missed.length > 0 && (
                    <button className="btn primary" onClick={() => begin(run.tier, run.missed)} autoFocus>
                      Hutsak berriz ({run.missed.length})
                    </button>
                  )}
                  {laterGroup && (
                    <button className={`btn${run.missed.length ? '' : ' primary'}`} onClick={() => startGroup(laterGroup)} autoFocus={!run.missed.length}>
                      Hurrengo taldea: {GROUP[laterGroup]} ▸
                    </button>
                  )}
                  <button className="btn" onClick={() => setRun(null)}>
                    ← Zerrendara
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <>
            {/* one panel, one button: what to study now */}
            {nextUp ? (
              <div className={m.next}>
                <button className={m.nextThumb} onClick={() => startGroup(nextUp.tier)} aria-label={`Ikasi: ${nextUp.name}`}>
                  <Thumb key={nextUp.id} x={nextUp} />
                </button>
                <div className={m.nextText}>
                  <p className={m.nextKicker}>Orain ikasteko</p>
                  <h2 className={m.nextName}>{nextUp.name}</h2>
                  <p className={m.source}>
                    {nextUp.source} · {topicText(nextUp.topics)}
                  </p>
                  {(() => {
                    const g = groups.find((x) => x.t === nextUp.tier)!;
                    return (
                      <p className={m.nextGroup}>
                        <span>
                          {GROUP[g.t]}: <b>{knownIn(g.xs)}</b>/{g.xs.length} badakizu
                        </span>
                        <span className={m.progress} aria-hidden>
                          <span style={{ width: `${(knownIn(g.xs) / g.xs.length) * 100}%` }} />
                        </span>
                      </p>
                    );
                  })()}
                  <button className={`btn primary ${m.go}`} onClick={() => startGroup(nextUp.tier)}>
                    ▶ Ikasten hasi
                  </button>
                  <ol className={m.steps}>
                    <li>Irudia izenik gabe ikusiko duzu.</li>
                    <li>Esan izenak buruan, gero erakutsi.</li>
                    <li>Esan asmatu duzun: app-ak gogoratuko du.</li>
                  </ol>
                </div>
              </div>
            ) : (
              <div className={m.done}>
                <p className={m.doneBig}>Irudi guztiak badakizkizu{topic !== null ? ` (${topic}. gaia)` : ''}.</p>
              </div>
            )}

            <nav className={m.chips} aria-label="Gaia">
              <span className={m.chipsLabel}>Gaia:</span>
              <button className={topic === null ? m.isOn : undefined} onClick={() => setTopic(null)}>
                Guztiak
              </button>
              {topics.map((t) => (
                <button key={t} className={topic === t ? m.isOn : undefined} onClick={() => setTopic(t)}>
                  {t}.
                </button>
              ))}
              <button className={`${m.laterChip}${onlyLater ? ` ${m.isOn}` : ''}`} onClick={() => setOnlyLater((v) => !v)} aria-pressed={onlyLater} title="Gerorako utzitako irudiak bakarrik">
                ★ Gerorako ({later.length})
              </button>
            </nav>
            {onlyLater && !shown.length && <p className={m.soft}>Ez duzu irudirik gerorako utzi. Ikasten ari zarenean, sakatu &quot;☆ Gerorako&quot; irudi bat hemen gordetzeko.</p>}

            {groups.map(({ t, xs }) => {
              if (!xs.length) return null;
              const head = (
                <>
                  <h2>
                    <span className={m.groupNo}>{t}</span> {GROUP[t]}
                    <span className={m.groupNote}>
                      {GROUP_NOTE[t]} · {xs.length}
                    </span>
                  </h2>
                  <span className={m.progress} aria-hidden>
                    <span style={{ width: `${(knownIn(xs) / xs.length) * 100}%` }} />
                  </span>
                  <span className={m.count}>{knownIn(xs)} badakizu</span>
                </>
              );
              const grid = (
                <ol className={m.grid}>
                  {xs.map((x) => {
                    const st = stateOf(x);
                    return (
                      <li key={x.id} className={`${m.card} ${m[st]}`}>
                        <LaterButton id={x.id} on={later.includes(x.id)} small />
                        <button className={m.open} onClick={() => startGroup(t, x.id)} aria-label={`Ikasi: ${x.name}`}>
                          <Thumb x={x} />
                        </button>
                        <div className={m.meta}>
                          <p className={m.title}>
                            <span className={m.rank}>{rankOf.get(x.id)}.</span> {x.name}
                          </p>
                          <p className={m.sourceSmall}>
                            {x.source} · {topicText(x.topics)}
                          </p>
                          <p className={m.state}>
                            <span className={m.dot} /> {STATE_TEXT[st]}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              );
              return t < 3 || onlyLater ? (
                <section key={t} className={m.group}>
                  <header className={m.groupHead}>{head}</header>
                  {grid}
                </section>
              ) : (
                <details key={t} className={m.group}>
                  <summary className={m.groupHead}>{head}</summary>
                  {grid}
                </details>
              );
            })}
          </>
        )}
      </section>
      <LandFoot>
        <p>Ordena irudietatik eta apunteetatik kalkulatzen da; zuk markatutako irudiak gora igotzen dira. Zure erantzunak gailu honetan gordetzen dira.</p>
      </LandFoot>
    </div>
  );
}
