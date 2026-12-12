'use client';

import Link from 'next/link';
import { Fragment, useEffect, useMemo, useState } from 'react';
import { BEL_PLATES } from '@/content/belortzioak';
import figIndex from '@/content/course-figures-index.json';
import { coursePageTitle } from '@/lib/course-doc-topics';
import type { MapTopic } from '@/lib/topic-figure-map-build';
import { LandFoot, LandNav } from './LandNav';
import { Spot } from './BelSpot';
import { Plate, type Fig } from './CourseFigureDeck';
import { studyKey } from '@/lib/study/storage-scope';
import m from './topic-figure-map.module.css';

/**
 * Irudi-eskema: one topic (15 on) read section by section of the notes, with everything that draws it together.
 * On the left the notes' outline; for the section: its key theory (the names in it can be pressed), the
 * structures it names, and every figure that shows them, course PDF figures and Belortzioak figures side by side.
 * Pressing a structure lights it in all of them at once, so it is learnt by where it sits and what it is next to,
 * not one image at a time. "Estali izenak" covers the PDF labels: a pressed structure uncovers only its own label
 * in every figure (recall first, then check).
 */

const FIGS = new Map((figIndex as { figures: Fig[] }).figures.map((f) => [f.id, f]));
const DOCS = (figIndex as { docs: { title: string }[] }).docs;
const PLATES = new Map(BEL_PLATES.map((p) => [p.id, p]));

/** Lower case without accents, one character for one: positions in it are positions in the original text. */
const flat = (s: string) =>
  s
    .toLowerCase()
    .replace(/[áàä]/g, 'a')
    .replace(/[éèë]/g, 'e')
    .replace(/[íìï]/g, 'i')
    .replace(/[óòö]/g, 'o')
    .replace(/[úùü]/g, 'u')
    .replace(/ñ/g, 'n')
    .replace(/[^a-z0-9-]/g, ' ');
/**
 * The data's patterns join words with one space; the text may have more, or a hyphen ("faringe-arkua"). A name
 * must not run on into a hyphenated compound: "baraila" is not "barail-nerbioa".
 */
const sourceOf = (src: string) => src.replace(/ /g, '[ -]+').replace(/\b(?=\||$)/g, '(?![-a-z0-9])');
const reOf = (src: string) => new RegExp(sourceOf(src), 'g');
const cap = (t: string) => (t === t.toUpperCase() ? t.charAt(0) + t.slice(1).toLowerCase() : t);

export interface TopicLink { week: number; topic: number; title: string }

type Ent = MapTopic['entities'][number];
/** Whether a course figure shows a structure: named by it, or under its main word (`rel`). */
const figHas = (f: Fig, e: Ent) => {
  const rel = e.rel ? new RegExp(e.rel) : null;
  return f.names.some((n) => (n.k && n.k === e.k) || (n.id && n.id === e.id) || (!!rel && rel.test(flat(n.n))));
};
/** The section's structures that one of its figures shows: the ones "Non dago?" can ask. */
const askable = (data: MapTopic, si: number) => {
  const s = data.sections[si];
  return s.ents.map((x) => x.e).filter((e) => s.bel.some((b) => b.e === e) || s.pdf.some((id) => FIGS.has(id) && figHas(FIGS.get(id)!, data.entities[e])));
};

/** What the student last answered for each structure of the topic ("Banekien" / "Ez nekien"). */
type Score = Record<string, 'ok' | 'miss'>;
const scoreId = (e: Ent) => e.k ?? e.id ?? e.n;
const SCORE_KEY = (week: number) => `enbrioatlas:irudi-eskema:${week}`;
interface Round {
  /** The structures to place, each in its section. */
  list: { si: number; e: number }[];
  at: number;
  shown: boolean;
  ok: number;
  /** Misses only, across the topic. */
  review: boolean;
}

/** The theory sentence, with the section's structure names as buttons. */
function Sentence({ text, ents, onPick, sel }: { text: string; ents: { e: number; re: RegExp }[]; onPick: (e: number) => void; sel: number | null }) {
  const f = flat(text);
  const spans: { a: number; b: number; e: number }[] = [];
  for (const { e, re } of ents)
    for (const x of f.matchAll(new RegExp(re.source, 'g'))) {
      const a = x.index + (x[0].length - x[0].trimStart().length);
      const b = x.index + x[0].length;
      if (b > a && !spans.some((s) => s.a < b && a < s.b)) spans.push({ a, b, e });
    }
  spans.sort((p, q) => p.a - q.a);
  const out: React.ReactNode[] = [];
  let at = 0;
  spans.forEach((s, i) => {
    out.push(<Fragment key={`t${i}`}>{text.slice(at, s.a)}</Fragment>);
    out.push(
      <button key={`b${i}`} className={`${m.term}${sel === s.e ? ` ${m.isSel}` : ''}`} onClick={() => onPick(s.e)}>
        {text.slice(s.a, s.b)}
      </button>,
    );
    at = s.b;
  });
  out.push(<Fragment key="end">{text.slice(at)}</Fragment>);
  return <>{out}</>;
}

/** How far the student is in a section: a ring that fills with the structures answered, green when all known. */
function SectionMark({ es, result }: { es: number[]; result: (e: number) => 'ok' | 'miss' | undefined }) {
  const done = es.filter((e) => result(e)).length;
  if (!es.length || !done) return null;
  const ok = es.filter((e) => result(e) === 'ok').length;
  const miss = done - ok;
  const tone = ok === es.length ? m.markAll : miss ? m.markMiss : m.markSome;
  return <span className={`${m.mark} ${tone}`} style={{ '--p': `${(done / es.length) * 100}%` } as React.CSSProperties} title={`${ok}/${es.length} banekien${miss ? `, ${miss} huts` : ''}`} />;
}

export function TopicFigureMap({ data, topics }: { data: MapTopic; topics: TopicLink[] }) {
  const [si, setSi] = useState(0);
  const [sel, setSel] = useState<number | null>(null);
  const [cover, setCover] = useState(false);
  /** The "Non dago?" round (labels covered): the section's structures, or the topic's misses. */
  const [ask, setAsk] = useState<Round | null>(null);
  const [score, setScore] = useState<Score>({});

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      try {
        setScore((JSON.parse(window.localStorage.getItem(studyKey(SCORE_KEY(data.week))) ?? 'null') as Score) ?? {});
      } catch {
        setScore({});
      }
    });
    return () => cancelAnimationFrame(raf);
  }, [data.week]);
  const rate = (e: number, r: 'ok' | 'miss') =>
    setScore((old) => {
      const next = { ...old, [scoreId(data.entities[e])]: r };
      try {
        window.localStorage.setItem(studyKey(SCORE_KEY(data.week)), JSON.stringify(next));
      } catch {}
      return next;
    });
  const resultOf = (e: number) => score[scoreId(data.entities[e])];
  const askables = useMemo(() => data.sections.map((_, i) => askable(data, i)), [data]);
  const misses = useMemo(() => askables.flatMap((es, si) => es.filter((e) => score[scoreId(data.entities[e])] === 'miss').map((e) => ({ si, e }))).filter((x, i, a) => a.findIndex((y) => y.e === x.e) === i), [askables, score, data]);

  // `#2.1` opens that section.
  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      const want = decodeURIComponent(window.location.hash.slice(1));
      const i = data.sections.findIndex((s) => s.n === want);
      if (i >= 0) setSi(i);
    });
    return () => cancelAnimationFrame(raf);
  }, [data]);

  const sec = data.sections[si];
  const ents = useMemo(() => sec.ents.map(({ e, c }) => ({ e, c, ent: data.entities[e], re: reOf(data.entities[e].re) })), [sec, data]);
  const go = (i: number, keepRound = false) => {
    setSi(i);
    setSel(null);
    if (!keepRound) setAsk(null);
    const url = new URL(window.location.href);
    url.hash = data.sections[i].n;
    window.history.replaceState(null, '', url);
    document.getElementById('eskema-atala')?.scrollIntoView({ block: 'start', behavior: 'smooth' });
  };

  const selEnt = sel !== null ? data.entities[sel] : null;
  const selRe = selEnt ? new RegExp(sourceOf(selEnt.re)) : null;
  // a structure no figure names by itself shows under its main word ("Hioide hezurra" for the hyoid's body)
  const relRe = selEnt?.rel ? new RegExp(selEnt.rel) : null;
  const pdfHas = (f: Fig) => !!selEnt && figHas(f, selEnt);
  const glow = (text: string) => (!!selRe && selRe.test(flat(text))) || (!!relRe && relRe.test(flat(text)));

  // figures: the ones showing the picked structure first
  const pdf = sec.pdf.map((id) => FIGS.get(id)!).filter(Boolean);
  const bel = sec.bel.map((b) => ({ ...b, plate: PLATES.get(b.plate)! })).filter((b) => b.plate);
  const belFor = (e: number | null) => {
    // one Belortzioak figure per plate: the picked structure's copy where it has one, else the section's first
    const seen = new Map<string, (typeof bel)[number]>();
    for (const b of bel) if (!seen.has(b.plate.id) || b.e === e) seen.set(b.plate.id, b);
    return [...seen.values()];
  };
  const belShown = belFor(sel);
  const pdfSorted = selEnt ? [...pdf].sort((a, b) => Number(pdfHas(b)) - Number(pdfHas(a))) : pdf;
  const belSorted = sel !== null ? [...belShown].sort((a, b) => Number(b.e === sel) - Number(a.e === sel)) : belShown;
  const hits = selEnt ? pdf.filter(pdfHas).length + belShown.filter((b) => b.e === sel).length : 0;

  // "Non dago?": the ones missed last time first, then the new ones, then the known ones
  const rank = (e: number) => (resultOf(e) === 'miss' ? 0 : resultOf(e) === 'ok' ? 2 : 1);
  const startRound = (list: Round['list'], review: boolean) => {
    if (!list.length) return;
    setCover(true);
    setSel(null);
    setAsk({ list, at: 0, shown: false, ok: 0, review });
    if (list[0].si !== si) go(list[0].si, true);
  };
  const sectionRound = () => startRound([...askables[si]].sort((a, b) => rank(a) - rank(b)).map((e) => ({ si, e })), false);
  const cur = ask && ask.at < ask.list.length ? ask.list[ask.at] : null;
  const reveal = () => {
    if (!ask || !cur || ask.shown) return;
    setSel(cur.e);
    setAsk({ ...ask, shown: true });
  };
  const answer = (r: 'ok' | 'miss') => {
    if (!ask || !cur || !ask.shown) return;
    rate(cur.e, r);
    const at = ask.at + 1;
    setSel(null);
    setAsk({ ...ask, at, shown: false, ok: ask.ok + Number(r === 'ok') });
    const next = ask.list[at];
    if (next && next.si !== si) go(next.si, true);
  };
  const quit = () => {
    setAsk(null);
    setCover(false);
    setSel(null);
  };

  // keys: Space shows, 1 / 2 answer, Esc leaves the round
  useEffect(() => {
    if (!ask) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof Element && e.target.closest('input, select, textarea')) return;
      if (e.key === 'Escape') quit();
      else if (!ask.shown && cur && (e.key === ' ' || e.key === 'Enter')) {
        e.preventDefault();
        reveal();
      } else if (ask.shown && e.key === '1') answer('ok');
      else if (ask.shown && e.key === '2') answer('miss');
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <div className="landing">
      <LandNav current="eskema" />
      <section className={`ln-hero lab-hero ${m.hero}`}>
        <p className="eyebrow">Irudi-eskema · {data.topic}. gaia</p>
        <h1>{data.title}</h1>
        <p className="hero-lead">
          Apunteen atal bakoitza, bere irudi guztiekin batera: teoria, PDFetako irudiak eta Belortzioak. <b>Sakatu egitura bat</b> (testuan edo zerrendan): irudi guztietan aldi berean argitzen da, non dagoen
          eta zeren ondoan dagoen ikusteko. Ez dago irudi bakoitza bere aldetik buruz ikasi beharrik.
        </p>
        <ol className={m.steps} aria-label="Nola ikasi">
          <li>
            <b>Irakurri</b> atalaren teoria eta sakatu bere egiturak.
          </li>
          <li>
            <b>Non dago?</b> Izenak estalita, kokatu bakoitza; <kbd>Zuriunea</kbd> erakusteko, <kbd>1</kbd> banekien, <kbd>2</kbd> ez nekien.
          </li>
          <li>
            <b>Hutsak errepasatu</b>: gai osoan huts egindakoak bakarrik, atalak markatuta geratzen dira.
          </li>
        </ol>
        <p className={m.also}>
          Irudi bakoitza osorik, lehentasun handienetik hasita? <Link href="/irudiak/lehentasunak">Irudiak lehentasunez →</Link>
        </p>
        <nav className={m.topics} aria-label="Gaiak">
          {topics.map((t) => (
            <Link key={t.week} href={`/irudiak/gaia/${t.week}`} className={t.week === data.week ? m.isOn : undefined} aria-current={t.week === data.week ? 'page' : undefined} title={t.title}>
              {t.topic}. gaia{/taldea/.test(t.title) ? ` · ${/(\d+)\. taldea/.exec(t.title)?.[1]}. t.` : ''}
            </Link>
          ))}
        </nav>
      </section>

      <section className={`lab ${m.body}`}>
        <nav className={m.outline} aria-label="Apunteen atalak">
          <ol>
            {data.sections.map((s, i) => (
              <li key={s.n} className={s.depth ? m.sub : undefined}>
                <button className={i === si ? m.isOn : undefined} aria-current={i === si} onClick={() => go(i)}>
                  <span className={m.n}>{s.n}</span>
                  <span>{cap(s.title)}</span>
                  <SectionMark es={askables[i]} result={resultOf} />
                  {s.pdf.length + s.bel.length > 0 && <span className={m.count}>{s.pdf.length + new Set(s.bel.map((b) => b.plate)).size}</span>}
                </button>
              </li>
            ))}
          </ol>
        </nav>

        <div className={m.main} id="eskema-atala">
          <header className={m.head}>
            <div>
              <p className="kicker">
                {data.topic}. gaia · {sec.n}. atala
              </p>
              <h2 className={m.title}>{cap(sec.title)}</h2>
            </div>
            <div className={m.tools}>
              <button
                className="btn small primary"
                onClick={sectionRound}
                disabled={!askables[si].length}
                title="Izenak estalita, atal honetako egitura bakoitza: pentsatu non dagoen irudi bakoitzean, erakutsi (Zuriunea) eta esan ea bazenekien (1 / 2)"
              >
                Non dago?
              </button>
              {misses.length > 0 && (
                <button className="btn small" onClick={() => startRound(misses, true)} title="Gai osoan huts egindako egiturak bakarrik, bakoitza bere atalean">
                  Hutsak errepasatu <span className={m.missN}>{misses.length}</span>
                </button>
              )}
              <button className={`btn small${cover ? ' is-on' : ''}`} aria-pressed={cover} onClick={() => (setCover((v) => !v), setAsk(null))} title="PDFetako izenak estali: egitura bat sakatzean haren izena bakarrik agertzen da">
                {cover ? 'Erakutsi izenak' : 'Estali izenak'}
              </button>
              {sec.stage && (
                <Link className="btn small" href={`/astea/${data.week}?etapa=${sec.stage}`}>
                  Simulazioan ↗
                </Link>
              )}
              <button className="btn small" disabled={si === 0} onClick={() => go(si - 1)} aria-label="Aurreko atala">
                ←
              </button>
              <button className="btn small" disabled={si === data.sections.length - 1} onClick={() => go(si + 1)} aria-label="Hurrengo atala">
                →
              </button>
            </div>
          </header>

          {ask && (
            <div className={m.ask} role="status">
              {cur ? (
                <>
                  <span className={m.askN}>
                    {ask.at + 1}/{ask.list.length}
                    {ask.review && ' · hutsak'}
                  </span>
                  <p>
                    Non dago <b>{data.entities[cur.e].n}</b> irudi bakoitzean? Zeren ondoan?
                  </p>
                  {!ask.shown ? (
                    <button className="btn small primary" onClick={reveal} autoFocus>
                      Erakutsi <kbd>Zuriunea</kbd>
                    </button>
                  ) : (
                    <>
                      <button className="btn small primary" onClick={() => answer('ok')} autoFocus>
                        Banekien <kbd>1</kbd>
                      </button>
                      <button className="btn small" onClick={() => answer('miss')}>
                        Ez nekien <kbd>2</kbd>
                      </button>
                    </>
                  )}
                </>
              ) : (
                <>
                  <p>
                    <b>
                      {ask.ok}/{ask.list.length}
                    </b>{' '}
                    banekien.{ask.ok === ask.list.length ? ' Primeran!' : ' Huts egindakoak "Hutsak errepasatu"-n gordeta daude.'}
                  </p>
                  {ask.ok < ask.list.length && (
                    <button className="btn small primary" onClick={() => startRound(ask.list.filter((x) => resultOf(x.e) === 'miss'), ask.review)} autoFocus>
                      Hutsak berriro
                    </button>
                  )}
                  {!ask.review && si < data.sections.length - 1 && (
                    <button className={`btn small${ask.ok === ask.list.length ? ' primary' : ''}`} onClick={() => go(si + 1)} autoFocus={ask.ok === ask.list.length}>
                      Hurrengo atala →
                    </button>
                  )}
                </>
              )}
              <button className="btn small" onClick={quit}>
                {cur ? 'Utzi' : 'Itxi'} <kbd>Esc</kbd>
              </button>
            </div>
          )}

          <div className={m.top}>
            <section className={m.card}>
              <h3>Teoria</h3>
              <ul className={m.theory}>
                {sec.theory.map((t) => (
                  <li key={t.id} className={t.core ? m.core : undefined}>
                    <Sentence text={t.text} ents={ents.map(({ e, re }) => ({ e, re }))} onPick={(e) => setSel((v) => (v === e ? null : e))} sel={sel} />
                  </li>
                ))}
              </ul>
              {sec.theory.some((t) => t.core) && <p className={m.hint}>● Funtsezko esaldiak (apunteetatik hitzez hitz).</p>}
            </section>

            <section className={m.card}>
              <h3>Egiturak</h3>
              <ul className={m.chips}>
                {ents.map(({ e, c, ent }) => (
                  <li key={e}>
                    <button className={sel === e ? m.isSel : undefined} aria-pressed={sel === e} onClick={() => setSel((v) => (v === e ? null : e))}>
                      {resultOf(e) && <span className={resultOf(e) === 'ok' ? m.dotOk : m.dotMiss} aria-label={resultOf(e) === 'ok' ? 'banekien' : 'ez nekien'} />}
                      {ent.n}
                      {c > 1 && <span className={m.times}>{c}</span>}
                    </button>
                  </li>
                ))}
              </ul>
              {selEnt ? (
                <div className={m.selInfo}>
                  <p>
                    <b>{selEnt.n}</b>: {hits ? `${hits} iruditan argituta.` : 'atal honetako irudietan ez da izendatzen.'}
                  </p>
                  <p className={m.links}>
                    {selEnt.k && <Link href={`/belortzioak#egiturak/${encodeURIComponent(selEnt.k)}`}>Irudi guztietan (Egituraka) ↗</Link>}
                    {selEnt.id && <Link href={`/egiturak?egitura=${selEnt.id}`}>Atlasean ↗</Link>}
                  </p>
                </div>
              ) : (
                <p className={m.hint}>Sakatu bat: irudi guztietan argituko da.</p>
              )}
            </section>
          </div>

          {sec.from && (
            <p className={m.hint}>
              Atal honen testuak ez du irudietako egiturarik izendatzen: hauek {sec.from}. atalekoak dira (
              <button type="button" className={m.inline} onClick={() => go(data.sections.findIndex((x) => x.n === sec.from))}>
                {data.sections.find((x) => x.n === sec.from)?.title}
              </button>
              ).
            </p>
          )}
          {pdf.length + belShown.length > 0 ? (
            <ol className={m.figs} aria-label="Atal honetako irudiak">
              {pdfSorted.map((f) => {
                const on = !!selEnt && (pdfHas(f) || false);
                return (
                  <li key={f.id} className={`${m.fig}${selEnt && !on ? ` ${m.isOff}` : ''}`}>
                    <Plate fig={f} glow={glow} covered={(_, text) => cover && !glow(text)} />
                    <p className={m.cap}>
                      <span className={m.kind}>PDF</span> {coursePageTitle(f.page, DOCS[f.doc].title)} · {f.p}. orria
                      {f.copies.length > 0 && <span className={m.rep}> · {f.copies.length + 1} aldiz</span>}
                    </p>
                  </li>
                );
              })}
              {belSorted.map((b) => {
                const on = sel !== null && b.e === sel;
                const item = b.plate.items.find((i) => i.key === b.item)!;
                return (
                  <li key={b.plate.id} className={`${m.fig} ${m.belFig}${sel !== null && !on ? ` ${m.isOff}` : ''}`}>
                    <Spot plate={b.plate} item={item} show={on || (sel === null && !ask)} close={false} />
                    <p className={m.cap}>
                      <span className={m.kind}>Belortzioak</span> {b.plate.title}
                      {(on || (sel === null && !ask)) && <> · {data.entities[b.e].n}</>}
                    </p>
                  </li>
                );
              })}
            </ol>
          ) : (
            <p className={m.hint}>Atal honek ez du irudirik ikasgaiko PDFetan edo Belortzioetan.</p>
          )}
        </div>
      </section>
      <LandFoot>
        <p>Irudiak ikasgaikoak dira. Egiturak apunteetako izenekin bilatu dira; batzuk irudian beste izen batez ager daitezke.</p>
      </LandFoot>
    </div>
  );
}
