'use client';

import Link from 'next/link';
import { Fragment, useEffect, useId, useMemo, useRef, useState } from 'react';
import { BEL_ITEMS, BEL_SYSTEMS, normalizeName, type BelItem, type BelPlate, type BelSystem } from '@/content/belortzioak';
import { buildStructures, neighbours, structKey, type BelLinks, type BelStructure } from '@/lib/belortzioak-structures';
import { studyKey } from '@/lib/study/storage-scope';
import { noteRecall } from '@/lib/study/activity';
import { evaluateBelLocation } from './Belortzioak';
import { Spot } from './BelSpot';

export { Spot };
import c from './bel-structures.module.css';

/**
 * Belortzioak read by structure: the course figures repeat structures (the same vessel in the 2nd and the 3rd
 * embryo, the cloaca in three figures), and a structure is learnt where it sits, not as one more arrow. Pick a
 * structure: it is lit in every figure that names it, side by side and in embryo order, with what lies next to
 * it in each; under them, what the notes and the atlas say about it. "Aurkitu" asks for it in every figure in
 * turn (tap it), then shows the answer and the relations, so the student places it before reading about it.
 */

type Pt = [number, number];
type Filter = 'errepikatuak' | 'denak';
interface Score { ok: number; n: number; at: number }
type Scores = Record<string, Score>;

const STRUCTURES = buildStructures(BEL_ITEMS);
const BY_KEY = new Map(STRUCTURES.map((s) => [s.key, s]));
const REPEATED = STRUCTURES.filter((s) => s.copies.length > 1);
const SCORE_KEY = 'enbrioatlas:belortzioak:egiturak';
const SYS = new Map(BEL_SYSTEMS.map((x) => [x.id, x]));
const imgOf = (id: string) => `/belortzioak-irudiak/${id}.webp`;
const clock = () => Date.now();

let linksCache: Record<string, BelLinks> | null = null;
function useLinks() {
  const [links, setLinks] = useState(linksCache);
  useEffect(() => {
    if (linksCache) return;
    let live = true;
    void import('@/content/belortzioak-links.json').then((m) => {
      linksCache = m.default as unknown as Record<string, BelLinks>;
      if (live) setLinks(linksCache);
    });
    return () => {
      live = false;
    };
  }, []);
  return links;
}

const readScores = (): Scores => {
  try {
    return JSON.parse(window.localStorage.getItem(studyKey(SCORE_KEY)) ?? '{}') as Scores;
  } catch {
    return {};
  }
};

// ---- the notes sentence with the name marked ---------------------------------------------------------------

function Marked({ text, name }: { text: string; name: string }) {
  // The name's telling words, by stem: the notes decline them ("kloakaren", "aorta-arkuak").
  const stems = normalizeName(name)
    .split(' ')
    .filter((w) => w.length >= 4)
    .map((w) => (w.length >= 6 ? w.replace(/(ak|a|k)$/, '') : w));
  if (!stems.length) return <>{text}</>;
  const re = new RegExp(`(${stems.map((s) => `${s}[\\p{L}]*`).join('|')})`, 'giu');
  const parts = text.split(re);
  return (
    <>
      {parts.map((p, i) => (i % 2 ? <mark key={i}>{p}</mark> : <Fragment key={i}>{p}</Fragment>))}
    </>
  );
}

// ---- the view ----------------------------------------------------------------------------------------------

interface Props {
  /** Open a figure in the by-figure view with this structure lit. */
  onOpen: (plate: BelPlate, key: string) => void;
  /** The structure to show first (from the by-figure view). */
  start?: string | null;
}

interface Ask {
  /** Structures still to ask, in order. */
  queue: string[];
  /** Index of the copy asked now, in the structure's copies. */
  copy: number;
  taps: ({ at: Pt; right: boolean } | null)[];
  done: boolean;
  ok: number;
  n: number;
}

export function BelStructures({ onOpen, start }: Props) {
  const links = useLinks();
  const [filter, setFilter] = useState<Filter>(() => (start && BY_KEY.get(start)?.copies.length === 1 ? 'denak' : 'errepikatuak'));
  const [system, setSystem] = useState<BelSystem | 'denak'>('denak');
  const [query, setQuery] = useState('');
  const [key, setKey] = useState<string>(() => (start && BY_KEY.has(start) ? start : REPEATED[0].key));
  const [close, setClose] = useState(false);
  const [near, setNear] = useState<string | null>(null);
  const [ask, setAsk] = useState<Ask | null>(null);
  const [scores, setScores] = useState<Scores>({});
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const raf = requestAnimationFrame(() => setScores(readScores()));
    return () => cancelAnimationFrame(raf);
  }, []);

  const list = useMemo(() => {
    const q = normalizeName(query);
    return (filter === 'errepikatuak' && !q ? REPEATED : STRUCTURES).filter(
      (s) => (system === 'denak' || s.systems.includes(system)) && (!q || normalizeName(s.name).includes(q) || normalizeName(s.group ?? '').includes(q)),
    );
  }, [filter, system, query]);

  const asking = ask && !ask.done ? ask.queue[0] : null;
  const st = BY_KEY.get(asking ?? key) ?? STRUCTURES[0];
  const info = links?.[st.key];
  const nb = useMemo(() => neighbours(st), [st]);
  const hidden = !!ask && !ask.done;
  const allTapped = hidden && ask.taps.every(Boolean);
  /** While a structure is being asked, nothing may lead away from it (answered: the relations open up). */
  const locked = hidden && !allTapped;

  // The list keeps the structure shown in view.
  useEffect(() => {
    listRef.current?.querySelector<HTMLElement>('[aria-current="true"]')?.scrollIntoView({ block: 'nearest' });
  }, [st.key]);

  const choose = (k: string) => {
    setKey(k);
    setNear(null);
    setAsk(null);
    const url = new URL(window.location.href);
    url.hash = `egiturak/${encodeURIComponent(k)}`;
    window.history.replaceState(null, '', url);
  };

  // ---- practice: find it in every figure ----
  const startAsk = (from: BelStructure[]) => {
    // the ones never tried or last missed first, then the rest, as the list orders them
    const weight = (s: BelStructure) => {
      const sc = scores[s.key];
      return !sc ? 0 : sc.ok < sc.n ? 1 : 2;
    };
    const queue = [...from].sort((a, b) => weight(a) - weight(b)).map((s) => s.key);
    if (!queue.length) return;
    setNear(null);
    setAsk({ queue, copy: 0, taps: BY_KEY.get(queue[0])!.copies.map(() => null), done: false, ok: 0, n: 0 });
  };
  const tapAt = (i: number, p: Pt) => {
    if (!ask || ask.done || i !== ask.copy || ask.taps[i]) return;
    const cp = st.copies[i];
    const { right } = evaluateBelLocation(cp.plate, cp.item, p);
    const taps = ask.taps.map((t, j) => (j === i ? { at: p, right } : t));
    setAsk({ ...ask, taps, copy: i + 1 });
    if (i + 1 === st.copies.length) {
      const ok = taps.every((t) => t?.right);
      const next = { ...scores, [st.key]: { ok: (scores[st.key]?.ok ?? 0) + (ok ? 1 : 0), n: (scores[st.key]?.n ?? 0) + 1, at: clock() } };
      setScores(next);
      try {
        window.localStorage.setItem(studyKey(SCORE_KEY), JSON.stringify(next));
      } catch {}
      noteRecall(ok);
    }
  };
  const nextAsk = () => {
    if (!ask) return;
    const right = ask.taps.every((t) => t?.right);
    const queue = ask.queue.slice(1);
    const ok = ask.ok + (right ? 1 : 0);
    if (!queue.length) return setAsk({ ...ask, queue: [st.key], done: true, ok, n: ask.n + 1 });
    setKey(queue[0]);
    setAsk({ queue, copy: 0, taps: BY_KEY.get(queue[0])!.copies.map(() => null), done: false, ok, n: ask.n + 1 });
  };

  const sc = scores[st.key];
  const nearItem = (cp: BelStructure['copies'][number]) => (near ? cp.plate.items.find((o) => structKey(o.name) === near) ?? null : null);
  const cols = Math.min(3, st.copies.length);

  return (
    <section className={`lab ${c.wrap}`} aria-label="Egituraka">
      <div className={c.bar}>
        <input className={c.search} type="search" placeholder="Bilatu egitura bat…" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Bilatu egitura" />
        <div className="qz-kinds" role="group" aria-label="Zerrenda">
          <button className={filter === 'errepikatuak' ? 'is-on' : ''} onClick={() => setFilter('errepikatuak')} title="Irudi batean baino gehiagotan agertzen direnak">
            Errepikatuak <span className={c.n}>{REPEATED.length}</span>
          </button>
          <button className={filter === 'denak' ? 'is-on' : ''} onClick={() => setFilter('denak')}>
            Denak <span className={c.n}>{STRUCTURES.length}</span>
          </button>
        </div>
        <select className={c.select} value={system} onChange={(e) => setSystem(e.target.value as BelSystem | 'denak')} aria-label="Sistema">
          <option value="denak">Sistema guztiak</option>
          {BEL_SYSTEMS.map((x) => (
            <option key={x.id} value={x.id}>
              {x.short}
            </option>
          ))}
        </select>
        <button className={`btn small primary ${c.askBtn}`} onClick={() => startAsk(list)} disabled={!list.length} title="Zerrendako egitura bakoitza, irudi guztietan: sakatu non dagoen">
          Aurkitu irudi guztietan
        </button>
      </div>

      <div className={c.body}>
        <ol className={c.list} ref={listRef} aria-label="Egiturak">
          {list.map((s) => {
            const r = scores[s.key];
            return (
              <li key={s.key}>
                <button className={s.key === st.key ? c.isOn : undefined} aria-current={s.key === st.key} onClick={() => choose(s.key)} disabled={hidden}>
                  <span className={c.name}>{s.name}</span>
                  {s.copies.length > 1 && <span className={c.times} title={`${s.copies.length} irudi`}>×{s.copies.length}</span>}
                  {r && <span className={r.ok >= r.n ? c.dotOk : c.dotBad} title={`${r.ok}/${r.n} aldiz irudi guztietan aurkitua`} />}
                </button>
              </li>
            );
          })}
          {!list.length && <li className={c.empty}>Ez dago egiturarik bilaketa honekin.</li>}
        </ol>

        <div className={c.main}>
          <header className={c.head}>
            <div>
              <p className="kicker">
                {st.systems.map((x) => SYS.get(x)?.short).join(' · ')}
                {st.group && !BEL_SYSTEMS.some((x) => x.title === st.group || x.short === st.group) && <> · {st.group}</>}
              </p>
              <h2 className={c.title}>{hidden ? <>Non dago <b>{st.name}</b>?</> : st.name}</h2>
              <p className={c.sub}>
                {hidden
                  ? `Sakatu irudi bakoitzean, ordenan (${Math.min(ask!.copy + 1, st.copies.length)}/${st.copies.length}).`
                  : st.copies.length > 1
                    ? `${st.copies.length} iruditan: ${[...new Set(st.copies.map((cp) => cp.plate.sub.split(' · ')[0]))].join(' → ')}`
                    : `Irudi batean: ${st.copies[0].plate.title}`}
                {sc && !hidden && <span className={c.score}> · {sc.ok}/{sc.n} aurkitua</span>}
              </p>
            </div>
            <div className={c.headTools}>
              <button className={`btn small${close ? ' is-on' : ''}`} aria-pressed={close} onClick={() => setClose((v) => !v)} title="Egituraren ingurura hurbildu, ala irudi osoa">
                {close ? 'Irudi osoa' : 'Hurbildu'}
              </button>
              {ask && (
                <button className="btn small" onClick={() => setAsk(null)}>
                  Utzi proba
                </button>
              )}
            </div>
          </header>

          {ask?.done && (
            <div className={c.result} role="status">
              <b>
                {ask.ok}/{ask.n}
              </b>{' '}
              egitura irudi guztietan ondo aurkituta.
              <button className="btn small primary" onClick={() => startAsk(list)}>
                Berriro
              </button>
            </div>
          )}

          <ol className={c.copies} style={{ ['--cols' as string]: cols }} aria-label="Irudiak">
            {st.copies.map((cp, i) => {
              const tap = ask && !ask.done ? ask.taps[i] : null;
              const show = !hidden || !!tap;
              const current = hidden && i === ask!.copy;
              return (
                <li key={cp.item.key} className={`${c.copy}${current ? ` ${c.isCurrent}` : ''}${hidden && !current && !tap ? ` ${c.isWaiting}` : ''}`}>
                  <div className={c.copyHead}>
                    <span className={c.copyN}>{i + 1}</span>
                    <span className={c.copyT} title={cp.plate.title}>
                      <b>{cp.plate.title}</b>
                      <span>{cp.plate.sub}</span>
                    </span>
                    {!hidden && (
                      <button className={c.open} onClick={() => onOpen(cp.plate, cp.item.key)} title="Irudi osoa, izen guztiekin">
                        Ireki ↗
                      </button>
                    )}
                  </div>
                  <Spot plate={cp.plate} item={cp.item} other={show ? nearItem(cp) : null} show={show} close={close && show} tap={tap} onTap={current ? (p) => tapAt(i, p) : undefined} />
                  {tap && <p className={tap.right ? c.ok : c.bad}>{tap.right ? 'Bai, hor dago.' : 'Ez: argituta dagoena da.'}</p>}
                  {show && cp.near.length > 0 && (
                    <p className={c.nearLine}>
                      <span>Ondoan:</span>
                      {cp.near.slice(0, 3).map((o) => (
                        <button key={o.key} className={near === structKey(o.name) ? c.isNear : undefined} onMouseEnter={() => setNear(structKey(o.name))} onMouseLeave={() => setNear(null)} onFocus={() => setNear(structKey(o.name))} onBlur={() => setNear(null)} onClick={() => !locked && choose(structKey(o.name))} disabled={locked}>
                          {o.name.replace(/\s*\(.*?\)\s*/g, ' ').trim()}
                        </button>
                      ))}
                    </p>
                  )}
                </li>
              );
            })}
          </ol>

          {allTapped && (
            <div className={c.nextRow}>
              <button className="btn primary" onClick={nextAsk} autoFocus>
                {ask!.queue.length > 1 ? 'Hurrengo egitura →' : 'Amaitu'}
              </button>
              <span>Irakurri behean zer dioten apunteek, hurrengora pasatu aurretik.</span>
            </div>
          )}

          {(!hidden || allTapped) && (
            <div className={c.cards}>
              {nb.length > 0 && (
                <section className={c.card}>
                  <h3>Beti ondoan</h3>
                  <p className={c.hint}>Irudietan haren ondoan dagoena; zenbakia: zenbat iruditan.</p>
                  <ul className={c.chips}>
                    {nb.map((x) => (
                      <li key={x.key}>
                        <button onMouseEnter={() => setNear(x.key)} onMouseLeave={() => setNear(null)} onClick={() => !locked && choose(x.key)} disabled={locked} className={near === x.key ? c.isNear : undefined}>
                          {x.name}
                          {x.times > 1 && <span className={c.times}>×{x.times}</span>}
                        </button>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              <section className={c.card}>
                <h3>Apunteetan</h3>
                {!links ? (
                  <p className={c.hint}>Kargatzen…</p>
                ) : info?.notes.length ? (
                  <>
                    <p className={c.hint}>
                      {info.loose ? 'Izen osoa ez dago apunteetan; haren hitzak dituzten esaldiak:' : `${info.mentions} aldiz aipatua`} · {info.topics.map((t) => `${t}.`).join(', ')} gaia
                    </p>
                    <ul className={c.notes}>
                      {info.notes.map((n, i) => (
                        <li key={i}>
                          <span className={c.where}>
                            {n.topic}. gaia · {n.title}
                          </span>
                          <q>
                            <Marked text={n.text} name={st.name} />
                          </q>
                          <span className={c.goRow}>
                            {n.stage && (
                              <Link className={c.go} href={`/astea/${n.week}?etapa=${n.stage}${info.id ? `&egitura=${info.id}` : ''}`}>
                                Simulazioan ↗
                              </Link>
                            )}
                            {n.week >= 15 && n.week <= 24 && (
                              <Link className={c.go} href={`/irudiak/gaia/${n.week}#${n.section}`} title="Apunteen atal hau, bere irudi guztiekin">
                                Irudi-eskeman ↗
                              </Link>
                            )}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <p className={c.hint}>Apunteek ez dute izen hau aipatzen (irudietako anatomia da).</p>
                )}
              </section>

              {info?.atlas && (
                <section className={c.card}>
                  <h3>Atlasean</h3>
                  <p>{info.atlas.definition}</p>
                  <dl className={c.facts}>
                    {info.atlas.location && (
                      <>
                        <dt>Non</dt>
                        <dd>{info.atlas.location}</dd>
                      </>
                    )}
                    {info.atlas.origin && (
                      <>
                        <dt>Jatorria</dt>
                        <dd>{info.atlas.origin}</dd>
                      </>
                    )}
                    {info.atlas.fate && (
                      <>
                        <dt>Gero</dt>
                        <dd>{info.atlas.fate}</dd>
                      </>
                    )}
                    {info.atlas.caution && (
                      <>
                        <dt className={c.kontuz}>Kontuz</dt>
                        <dd>{info.atlas.caution}</dd>
                      </>
                    )}
                  </dl>
                  <p className={c.links}>
                    {info.stage && (
                      <Link href={`/astea/${info.stage.week}?etapa=${info.stage.id}&egitura=${info.id}`}>
                        {info.stage.topic}. gaia · {info.stage.title} ↗
                      </Link>
                    )}
                    <Link href={`/egiturak?egitura=${info.id}`}>Egituren atlasa ↗</Link>
                  </p>
                </section>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export const BEL_STRUCTURE_KEYS = new Set(STRUCTURES.map((s) => s.key));
