'use client';

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import { BEL_PLATES, type BelPlate } from '@/content/belortzioak';
import figIndex from '@/content/course-figures-index.json';
import { grade, KNOWN, readCards, writeCards, type Cards } from '@/lib/belortzioakCards';
import type { PriorityImage } from '@/lib/image-priority';
import { studyKey } from '@/lib/study/storage-scope';
import { LandFoot, LandNav } from './LandNav';
import { Spot } from './BelSpot';
import { Plate, type Fig } from './CourseFigureDeck';
import m from './image-priority.module.css';

/**
 * "Irudiak lehentasunez": every image of the course from topic 15 on (course PDF figures and Belortzioak
 * figures) in one list, highest priority first (lib/image-priority.ts; the student's own marks lift an image).
 * "Hasi" walks the list from the top, skipping what is already known:
 *  - a course figure comes with its labels covered: recall them, uncover one (tap) or all (Space), then say
 *    whether it was known (1 / 2);
 *  - a Belortzioak figure is asked structure by structure, as on paper: the structure lit, its name hidden.
 *    The answers are the Belortzioak cards themselves (one progress for both pages).
 */

const FIGS = new Map((figIndex as { figures: Fig[] }).figures.map((f) => [f.id, f]));
const PLATES = new Map(BEL_PLATES.map((p) => [p.id, p]));
const PDF_KEY = 'enbrioatlas:irudiak:lehentasunak';
const PDF_MARKS = 'irudiak-pdf-marks-v1';
const BEL_MARKS = 'enbrioatlas:belortzioak:marks';
/** Read only from event handlers, never while rendering. */
const clock = () => Date.now();

type PdfScore = Record<string, { last: 'ok' | 'miss'; ok: number; n: number }>;
type State = 'known' | 'learning' | 'new';
const STATE_TEXT: Record<State, string> = { known: 'Badakizu', learning: 'Ikasten', new: 'Berria' };
const TIER_TEXT = ['', 'Lehentasun handiena', 'Ondoren', 'Gainerakoak'];
const STARS = ['', '★★★', '★★', '★'];

function readJson<T>(key: string, fallback: T, scoped = true): T {
  try {
    return (JSON.parse(window.localStorage.getItem(scoped ? studyKey(key) : key) ?? 'null') as T) ?? fallback;
  } catch {
    return fallback;
  }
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

interface Run {
  queue: string[];
  at: number;
  ok: number;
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
  const [kind, setKind] = useState<'all' | 'pdf' | 'bel'>('all');
  const [run, setRun] = useState<Run | null>(null);

  // progress and the student's own marks (kept in this browser)
  useEffect(() => {
    const load = () => {
      setPdfScore(readJson<PdfScore>(PDF_KEY, {}));
      setCards(readCards());
      const lifted: Record<string, number> = {};
      const pageMarks = readJson<Record<string, number>>(PDF_MARKS, {}, false);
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
    const raf = requestAnimationFrame(load);
    window.addEventListener('focus', load);
    return () => (cancelAnimationFrame(raf), window.removeEventListener('focus', load));
  }, []);

  const stateOf = (x: PriorityImage): State => {
    if (x.kind === 'pdf') return pdfScore[x.ref] ? (pdfScore[x.ref].last === 'ok' ? 'known' : 'learning') : 'new';
    const p = PLATES.get(x.ref);
    if (!p) return 'new';
    const seen = p.items.filter((it) => cards[it.key]).length;
    const known = p.items.filter((it) => (cards[it.key]?.b ?? 0) >= KNOWN).length;
    return known >= 0.8 * p.items.length ? 'known' : seen ? 'learning' : 'new';
  };
  const plateShare = (p: BelPlate) => p.items.filter((it) => (cards[it.key]?.b ?? 0) >= KNOWN).length / p.items.length;

  // the order: the list's priority, the student's marks lifting an image a little
  const ordered = useMemo(() => {
    const at = new Map(list.map((x, i) => [x.id, i]));
    return [...list].sort((a, b) => at.get(a.id)! - (lift[a.id] ?? 0) * 40 - (at.get(b.id)! - (lift[b.id] ?? 0) * 40));
  }, [list, lift]);
  const shown = ordered.filter((x) => (topic === null || x.topics.includes(topic)) && (kind === 'all' || x.kind === kind));
  const byId = useMemo(() => new Map(list.map((x) => [x.id, x])), [list]);
  const rankOf = useMemo(() => new Map(ordered.map((x, i) => [x.id, i + 1])), [ordered]);

  // ---- the run ----
  const begin = (queue: string[]) => {
    if (!queue.length) return;
    setRun(enter({ queue, at: 0, ok: 0, open: new Set(), all: false, items: [], ii: 0, shown: false, again: [], right: 0 }, 0));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  /** Set the run on its `at`-th image (a Belortzioak figure gets its structures, the least known first). */
  function enter(r: Run, at: number): Run {
    const x = byId.get(r.queue[at]);
    const p = x?.kind === 'bel' ? PLATES.get(x.ref) : undefined;
    const items = p ? [...p.items].sort((a, b) => (cards[a.key]?.b ?? 0) - (cards[b.key]?.b ?? 0)).map((it) => it.key) : [];
    return { ...r, at, open: new Set(), all: false, items, ii: 0, shown: false, again: [], right: 0 };
  }
  const startFrom = (id?: string) => {
    const rest = shown.filter((x) => stateOf(x) !== 'known').map((x) => x.id);
    begin(id ? [id, ...rest.filter((r) => r !== id)] : rest);
  };
  const cur = run && run.at < run.queue.length ? byId.get(run.queue[run.at]) : undefined;
  const curPlate = cur?.kind === 'bel' ? PLATES.get(cur.ref) : undefined;
  const curItem = curPlate && run ? curPlate.items.find((it) => it.key === run.items[run.ii]) : undefined;

  const next = (r: Run, ok: boolean) => setRun(enter({ ...r, ok: r.ok + Number(ok) }, r.at + 1));
  const ratePdf = (ok: boolean) => {
    if (!run || !cur) return;
    const prev = pdfScore[cur.ref];
    const nextScore = { ...pdfScore, [cur.ref]: { last: ok ? 'ok' : 'miss', ok: (prev?.ok ?? 0) + Number(ok), n: (prev?.n ?? 0) + 1 } } as PdfScore;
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

  // keys: Space shows, 1 / 2 answer, Esc stops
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

  const tiers = [1, 2, 3].map((t) => ({ t, xs: shown.filter((x) => x.tier === t) }));
  const knownIn = (xs: PriorityImage[]) => xs.filter((x) => stateOf(x) === 'known').length;

  return (
    <div className="landing">
      <LandNav current="lehentasunak" />
      <section className={`ln-hero lab-hero ${m.hero}${run ? ` ${m.heroSmall}` : ''}`}>
        <p className="eyebrow">Irudiak · lehentasunez</p>
        <h1 className={run ? m.hidden : undefined}>Irudi guztiak, lehentasun handienetik hasita</h1>
        <p className={`hero-lead${run ? ` ${m.hidden}` : ''}`}>
          15. gaitik aurrerako irudi guztiak, PDFetakoak eta Belortzioak, zerrenda bakarrean. Goian: hainbat aldiz inprimatuak, aurtengo PDFekoak, apunteetako atal askok erabiltzen dituztenak eta egitura asko dituztenak;
          zuk markatutakoak ere gora igotzen dira. <b>Hasi</b> sakatu eta goitik behera joango zara, dagoeneko dakizkizunak saltatuz.
        </p>
      </section>

      <section className={`lab ${m.body}`}>
        {run ? (
          <div className={m.focus}>
            {cur ? (
              <>
                <header className={m.focusHead}>
                  <div>
                    <p className="kicker">
                      {run.at + 1}/{run.queue.length} · {rankOf.get(cur.id)}. lehentasuna · {STARS[cur.tier]}
                    </p>
                    <h2 className={m.focusTitle}>{cur.title}</h2>
                    <p className={m.why}>{cur.why.join(' · ')}</p>
                  </div>
                  <button className="btn small" onClick={() => setRun(null)}>
                    Utzi <kbd>Esc</kbd>
                  </button>
                </header>

                {cur.kind === 'pdf' && FIGS.get(cur.ref) ? (
                  <div className={m.stage}>
                    <div className={m.bar}>
                      {!run.all ? (
                        <>
                          <span className={m.hint}>Esan izen bakoitza buruan; sakatu laukia bat ikusteko.</span>
                          <button className="btn small primary" onClick={() => setRun({ ...run, all: true })} autoFocus>
                            Denak erakutsi <kbd>Zuriunea</kbd>
                          </button>
                        </>
                      ) : (
                        <>
                          <span className={m.hint}>Denak jakin dituzu?</span>
                          <button className="btn small primary" onClick={() => ratePdf(true)} autoFocus>
                            Banekien <kbd>1</kbd>
                          </button>
                          <button className="btn small" onClick={() => ratePdf(false)}>
                            Ez nekien <kbd>2</kbd>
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
                        {Math.min(run.ii + 1, curPlate.items.length)}/{curPlate.items.length}
                        {run.ii >= curPlate.items.length && ' · berriro'}
                      </span>
                      {!run.shown ? (
                        <>
                          <span className={m.hint}>Zer da argitutakoa?</span>
                          <button className="btn small primary" onClick={() => setRun({ ...run, shown: true })} autoFocus>
                            Erakutsi <kbd>Zuriunea</kbd>
                          </button>
                        </>
                      ) : (
                        <>
                          <b className={m.answer}>{curItem.name}</b>
                          <button className="btn small primary" onClick={() => rateItem(true)} autoFocus>
                            Banekien <kbd>1</kbd>
                          </button>
                          <button className="btn small" onClick={() => rateItem(false)}>
                            Ez nekien <kbd>2</kbd>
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
                {cur.sections[0] && (
                  <p className={m.links}>
                    <Link href={`/irudiak/gaia/${cur.sections[0]}`}>Apunteetan, bere atalean ↗</Link>
                    {cur.kind === 'bel' && <Link href={`/belortzioak?irudia=${cur.ref}`}>Belortzioetan ↗</Link>}
                  </p>
                )}
              </>
            ) : (
              <div className={m.done}>
                <p>
                  <b>
                    {run.ok}/{run.queue.length}
                  </b>{' '}
                  irudi jakinda. Ez dakizkizunak zerrendan geratzen dira, &quot;Ikasten&quot; markarekin.
                </p>
                <button className="btn small primary" onClick={() => startFrom()} autoFocus>
                  Jarraitu
                </button>
                <button className="btn small" onClick={() => setRun(null)}>
                  Zerrendara
                </button>
              </div>
            )}
          </div>
        ) : (
          <>
            <div className={m.controls}>
              <nav className={m.chips} aria-label="Gaia">
                <button className={topic === null ? m.isOn : undefined} onClick={() => setTopic(null)}>
                  Gai guztiak
                </button>
                {topics.map((t) => (
                  <button key={t} className={topic === t ? m.isOn : undefined} onClick={() => setTopic(t)}>
                    {t}. gaia
                  </button>
                ))}
              </nav>
              <nav className={m.chips} aria-label="Mota">
                {(
                  [
                    ['all', 'Denak'],
                    ['pdf', 'PDFetakoak'],
                    ['bel', 'Belortzioak'],
                  ] as const
                ).map(([k, t]) => (
                  <button key={k} className={kind === k ? m.isOn : undefined} onClick={() => setKind(k)}>
                    {t}
                  </button>
                ))}
              </nav>
              <button className={`btn primary ${m.start}`} onClick={() => startFrom()} disabled={!shown.some((x) => stateOf(x) !== 'known')}>
                Hasi goitik ▸
              </button>
            </div>

            {tiers.map(({ t, xs }) =>
              xs.length ? (
                <section key={t} className={m.tier}>
                  <header className={m.tierHead}>
                    <h2>
                      <span className={m.stars}>{STARS[t]}</span> {TIER_TEXT[t]}
                    </h2>
                    <span className={m.progress}>
                      <span style={{ width: `${(knownIn(xs) / xs.length) * 100}%` }} />
                    </span>
                    <span className={m.count}>
                      {knownIn(xs)}/{xs.length} badakizu
                    </span>
                  </header>
                  <ol className={m.grid}>
                    {xs.map((x) => {
                      const st = stateOf(x);
                      const p = x.kind === 'bel' ? PLATES.get(x.ref) : undefined;
                      const f = x.kind === 'pdf' ? FIGS.get(x.ref) : undefined;
                      return (
                        <li key={x.id} className={`${m.card} ${m[st]}`}>
                          <span className={m.rank}>{rankOf.get(x.id)}</span>
                          <button className={m.open} onClick={() => startFrom(x.id)} aria-label={`Ikasi: ${x.title}`}>
                            {f ? (
                              <Lazy ratio={`${f.crop[2] - f.crop[0]} / ${(f.crop[3] - f.crop[1]) * 1.3}`}>
                                <Plate fig={f} covered={() => false} />
                              </Lazy>
                            ) : p ? (
                              <Lazy ratio={`${p.size[0]} / ${p.size[1]}`}>
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img src={`/belortzioak-irudiak/${p.id}.webp`} alt="" loading="lazy" />
                              </Lazy>
                            ) : null}
                          </button>
                          <div className={m.meta}>
                            <p className={m.title}>
                              <span className={m.kind}>{x.kind === 'pdf' ? 'PDF' : 'Belortzioak'}</span> {x.title}
                            </p>
                            <p className={m.why}>{[...(lift[x.id] ? ['zuk markatua'] : []), ...x.why].join(' · ')}</p>
                            <p className={m.foot}>
                              <span className={m.state}>
                                {STATE_TEXT[st]}
                                {p && st !== 'new' && ` · ${Math.round(plateShare(p) * 100)}%`}
                              </span>
                              <span className={m.topicsOf}>{x.topics.map((t) => `${t}.`).join(' ')} gaia</span>
                            </p>
                          </div>
                        </li>
                      );
                    })}
                  </ol>
                </section>
              ) : null,
            )}
          </>
        )}
      </section>
      <LandFoot>
        <p>Lehentasuna irudietatik eta apunteetatik kalkulatzen da; zure markek eta erantzunek ordena eta egoera aldatzen dute gailu honetan.</p>
      </LandFoot>
    </div>
  );
}
