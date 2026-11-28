'use client';

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import index from '@/content/course-figures-index.json';
import { studyKey } from '@/lib/study/storage-scope';
import { noteRecall } from '@/lib/study/activity';
import d from './course-figure-deck.module.css';

/**
 * "Irudi nagusiak": the course PDFs' figures as a deck to study, the most telling first. A figure printed in
 * more than one document (the same drawing again, found by scripts/course-figures-index.py) comes once, marked
 * with how many times it is printed, and its copies can be laid side by side (the labels sometimes differ).
 * Pages where the student marked labels in "PDFetako irudiak" come next. Each card hides the figure's labels:
 * recall them, uncover one or all, then say whether they were known; a miss comes back three cards later.
 * The structures a figure names link to Belortzioak by structure (or to the atlas).
 */

interface Name { n: string; k?: string; id?: string }
export interface Fig { id: string; page: string; doc: number; p: number; i: number; crop: number[]; labels: number; names: Name[]; copies: string[] }
interface Line { text: string; x: number; y: number; w: number; h: number }
type Filter = 'nagusiak' | 'errepikatuak' | 'markatuak' | 'denak';
interface Score { ok: number; n: number }

const DATA = index as { docs: { title: string; file: string | null }[]; figures: Fig[] };
const BY_ID = new Map(DATA.figures.map((f) => [f.id, f]));
const SCORE_KEY = 'enbrioatlas:irudiak:nagusiak';
const MARK_KEY = 'irudiak-pdf-marks-v1';
const src = (page: string) => `/irudiak-pdf/${page}.jpg`;
/** This year's document wins among copies of one drawing; otherwise the first printed. */
const THIS_YEAR = DATA.docs.findIndex((x) => x.title.includes('2026'));
const lead = (f: Fig) => [f, ...f.copies.map((c) => BY_ID.get(c)!)].sort((a, b) => Number(b.doc === THIS_YEAR) - Number(a.doc === THIS_YEAR) || a.doc - b.doc)[0];
/** One card per drawing. */
const CARDS = DATA.figures.filter((f) => lead(f).id === f.id);

function readJson<T>(key: string, fallback: T): T {
  try {
    return (JSON.parse(window.localStorage.getItem(studyKey(key)) ?? 'null') as T) ?? fallback;
  } catch {
    return fallback;
  }
}

/** Pages with labels the student marked (red or orange) in the PDF figures tab. */
const markedPages = (): Map<string, number> => {
  const marks = readJson<Record<string, number>>(MARK_KEY, {});
  const m = new Map<string, number>();
  for (const k of Object.keys(marks)) {
    const page = k.replace(/-\d+$/, '');
    m.set(page, (m.get(page) ?? 0) + 1);
  }
  return m;
};

const weight = (f: Fig, marked: Map<string, number>) =>
  3 * f.copies.length + (marked.has(f.page) ? 2 + Math.min(4, marked.get(f.page)!) : 0) + Math.min(6, f.names.length) * 0.5 + Math.min(20, f.labels) * 0.05;

// ---- one figure, its labels covered ---------------------------------------------------------------------------

/** A label printed on two or three lines is one label: a line that overlaps the one above sideways, nearly
 * touches it and carries on from it joins its box, uncovered together. It carries on when it starts in lower case
 * or with "(", when the line above ends in a hyphen, or when the two are centred on each other (a capital line
 * aligned with the one above on its left or right edge is the next label of a column, a box of its own). */
const carriesOn = (above: Line, line: Line) => {
  const up = above.text.trim();
  if (/^[a-zñç(]/.test(line.text.trim()) || /-$/.test(up)) return true;
  // "Hasierako / Hozi-zelulak": a word that needs its noun; "EPIPLOI / TXIKIA": one capital word, then more
  if (/(ko|ren|en)$/i.test(up) && !/\s/.test(up)) return true;
  if (!/\s/.test(up) && up === up.toUpperCase() && /[A-Z]/.test(up) && line.text.trim() === line.text.trim().toUpperCase()) return true;
  // centred on each other: the middles meet, the edges do not
  const tol = 0.4 * line.h;
  const centred = Math.abs(above.x + above.w / 2 - (line.x + line.w / 2)) < 1.5 * line.h;
  return centred && Math.abs(above.x - line.x) > tol && Math.abs(above.x + above.w - (line.x + line.w)) > tol;
};
function groups(lines: Line[]): Line[] {
  const out: Line[] = [];
  /** Each box's last line (the one the next line carries on from). */
  const last = new Map<Line, Line>();
  for (const ln of [...lines].sort((a, b) => a.y - b.y || a.x - b.x)) {
    const g = out.find((o) => {
      const over = Math.min(o.x + o.w, ln.x + ln.w) - Math.max(o.x, ln.x);
      return over > 0.4 * Math.min(o.w, ln.w) && ln.y - (o.y + o.h) < 0.8 * ln.h && ln.y >= o.y && carriesOn(last.get(o) ?? o, ln);
    });
    if (!g) {
      const box = { ...ln };
      out.push(box);
      last.set(box, ln);
      continue;
    }
    last.set(g, ln);
    const x1 = Math.max(g.x + g.w, ln.x + ln.w);
    const y1 = Math.max(g.y + g.h, ln.y + ln.h);
    g.x = Math.min(g.x, ln.x);
    g.y = Math.min(g.y, ln.y);
    g.w = x1 - g.x;
    g.h = y1 - g.y;
    g.text = `${g.text} ${ln.text}`;
  }
  return out;
}

export function Plate({ fig, covered, onToggle, glow }: { fig: Fig; covered: (i: number, text: string) => boolean; onToggle?: (i: number) => void; glow?: (text: string) => boolean }) {
  const [size, setSize] = useState<[number, number] | null>(null);
  const [lines, setLines] = useState<Line[]>([]);
  useEffect(() => {
    const ctl = new AbortController();
    fetch(`${src(fig.page)}.json`, { signal: ctl.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((j: { lines?: Line[] } | Line[] | null) => {
        if (ctl.signal.aborted) return;
        setLines((Array.isArray(j) ? j : j?.lines) ?? []);
      })
      .catch(() => {});
    return () => ctl.abort();
  }, [fig.page]);
  useEffect(() => {
    const img = new Image();
    img.onload = () => setSize([img.naturalWidth, img.naturalHeight]);
    img.src = src(fig.page);
  }, [fig.page]);

  const [l, t, r, b] = fig.crop;
  const inside = groups(lines.filter((ln) => l <= ln.x + ln.w / 2 && ln.x + ln.w / 2 <= r && t <= ln.y + ln.h / 2 && ln.y + ln.h / 2 <= b));
  if (!size) return <div className={d.loading} style={{ aspectRatio: `${r - l} / ${(b - t) * 1.3}` }} />;
  const [W, H] = size;
  const pad = 0.004;
  return (
    <svg className={d.plate} viewBox={`${l * W} ${t * H} ${(r - l) * W} ${(b - t) * H}`} role="img" aria-label={`${DATA.docs[fig.doc].title}, ${fig.p}. orria`}>
      <image href={src(fig.page)} width={W} height={H} />
      {inside.map((ln, i) => {
        const hide = covered(i, ln.text);
        const lit = !!glow?.(ln.text);
        return (
          <rect
            key={i}
            className={`${hide ? d.cover : d.uncovered}${lit ? ` ${d.glow}` : ''}`}
            x={(ln.x - pad) * W}
            y={(ln.y - pad) * H}
            width={(ln.w + 2 * pad) * W}
            height={(ln.h + 2 * pad) * H}
            rx={Math.min(ln.h * H * 0.25, 8)}
            onClick={onToggle ? () => onToggle(i) : undefined}
          >
            {hide && <title>Sakatu izena ikusteko</title>}
          </rect>
        );
      })}
    </svg>
  );
}

// ---- the deck -------------------------------------------------------------------------------------------------

export function CourseFigureDeck() {
  const [filter, setFilter] = useState<Filter>('nagusiak');
  const [doc, setDoc] = useState<number | -1>(-1);
  const [marked, setMarked] = useState<Map<string, number>>(new Map());
  const [scores, setScores] = useState<Record<string, Score>>({});
  const [queue, setQueue] = useState<string[] | null>(null);
  const [shown, setShown] = useState<string | null>(null);
  const [open, setOpen] = useState<Set<number>>(new Set());
  const [all, setAll] = useState(false);
  const [compare, setCompare] = useState(false);
  const [done, setDone] = useState({ ok: 0, n: 0 });
  const top = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      setMarked(markedPages());
      setScores(readJson(SCORE_KEY, {}));
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  const deck = useMemo(() => {
    const pool = CARDS.filter((f) => doc === -1 || f.doc === doc || f.copies.some((c) => BY_ID.get(c)!.doc === doc));
    const pick =
      filter === 'errepikatuak'
        ? pool.filter((f) => f.copies.length)
        : filter === 'markatuak'
          ? pool.filter((f) => marked.has(f.page) || f.copies.some((c) => marked.has(BY_ID.get(c)!.page)))
          : filter === 'nagusiak'
            ? pool.filter((f) => f.copies.length || marked.has(f.page) || f.names.length >= 4)
            : pool;
    return filter === 'denak' ? pick : [...pick].sort((a, b) => weight(b, marked) - weight(a, marked));
  }, [filter, doc, marked]);

  const cur = BY_ID.get(queue?.[0] ?? shown ?? deck[0]?.id ?? '') ?? null;
  const copies = cur ? cur.copies.map((c) => BY_ID.get(c)!) : [];

  const reset = () => {
    setOpen(new Set());
    setAll(false);
    setCompare(false);
  };
  const start = () => {
    // never seen or last missed first, then the rest in the deck's order
    const rank = (f: Fig) => (!scores[f.id] ? 0 : scores[f.id].ok < scores[f.id].n ? 1 : 2);
    setQueue([...deck].sort((a, b) => rank(a) - rank(b)).map((f) => f.id));
    setDone({ ok: 0, n: 0 });
    reset();
    top.current?.scrollIntoView({ block: 'start', behavior: 'smooth' });
  };
  const rate = (knew: boolean) => {
    if (!cur || !queue) return;
    const next = { ...scores, [cur.id]: { ok: (scores[cur.id]?.ok ?? 0) + (knew ? 1 : 0), n: (scores[cur.id]?.n ?? 0) + 1 } };
    setScores(next);
    try {
      window.localStorage.setItem(studyKey(SCORE_KEY), JSON.stringify(next));
    } catch {}
    noteRecall(knew);
    const rest = queue.slice(1);
    // a miss comes back three cards later (once per session)
    if (!knew && !queue.slice(1).includes(cur.id)) rest.splice(Math.min(3, rest.length), 0, cur.id);
    setDone({ ok: done.ok + (knew ? 1 : 0), n: done.n + 1 });
    setQueue(rest);
    reset();
  };

  // Keys: space uncovers all, 1 / 2 answer, arrows browse when no session runs.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof Element && e.target.closest('input, select, textarea, button, a')) return;
      if (e.key === ' ') {
        e.preventDefault();
        setAll(true);
      } else if (queue?.length && all && (e.key === '1' || e.key === '2')) rate(e.key === '1');
      else if (!queue && (e.key === 'ArrowRight' || e.key === 'ArrowLeft') && cur) {
        const at = deck.findIndex((f) => f.id === cur.id);
        const to = deck[Math.max(0, Math.min(deck.length - 1, at + (e.key === 'ArrowRight' ? 1 : -1)))];
        if (to) (setShown(to.id), reset());
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const inSession = !!queue?.length;
  const finished = !!queue && !queue.length;
  const covered = (i: number) => !all && !open.has(i);
  const toggle = (i: number) =>
    setOpen((s) => {
      const n = new Set(s);
      if (n.has(i)) n.delete(i);
      else n.add(i);
      return n;
    });
  const at = cur ? deck.findIndex((f) => f.id === cur.id) : -1;

  return (
    <div className={d.wrap} ref={top}>
      <div className={d.bar}>
        <div className="qz-kinds" role="group" aria-label="Zein irudi">
          {(
            [
              ['nagusiak', 'Nagusiak', 'Behin baino gehiagotan inprimatuak, zuk markatuak eta egitura asko izendatzen dituztenak, garrantziaren arabera'],
              ['errepikatuak', 'Errepikatuak', 'Dokumentu batean baino gehiagotan agertzen den irudi bera'],
              ['markatuak', 'Nik markatuak', '«PDFetako irudiak» atalean izenak markatu dituzun orriak'],
              ['denak', 'Denak', 'PDFetako irudi guztiak, dokumentuen ordenan'],
            ] as [Filter, string, string][]
          ).map(([k, label, title]) => (
            <button key={k} className={filter === k ? 'is-on' : ''} title={title} onClick={() => (setFilter(k), setQueue(null), setShown(null), reset())}>
              {label}
            </button>
          ))}
        </div>
        <select className={d.select} value={doc} onChange={(e) => (setDoc(Number(e.target.value)), setQueue(null), setShown(null), reset())} aria-label="Dokumentua">
          <option value={-1}>Dokumentu guztiak</option>
          {DATA.docs.map((x, i) => (
            <option key={i} value={i}>
              {x.title}
            </option>
          ))}
        </select>
        <span className={d.count}>{deck.length} irudi</span>
        <button className={`btn small primary ${d.startBtn}`} onClick={start} disabled={!deck.length}>
          {inSession ? 'Hasi berriro' : 'Hasi errepasoa'}
        </button>
      </div>

      {finished && (
        <div className={d.result} role="status">
          <b>
            {done.ok}/{done.n}
          </b>{' '}
          irudi izen guztiekin gogoratuta.
          <button className="btn small primary" onClick={start}>
            Berriro
          </button>
          <button className="btn small" onClick={() => setQueue(null)}>
            Arakatu
          </button>
        </div>
      )}

      {!deck.length && <p className={d.empty}>{filter === 'markatuak' ? 'Ez duzu izenik markatu oraindik «PDFetako irudiak» atalean.' : 'Ez dago irudirik hemen.'}</p>}

      {cur && !finished && (
        <div className={d.main}>
          <div className={d.stage}>
            <div className={`${d.plates}${compare && copies.length ? ` ${d.isCompare}` : ''}`}>
              <figure className={d.fig}>
                <Plate fig={cur} covered={covered} onToggle={toggle} />
                {compare && <figcaption>{DATA.docs[cur.doc].title} · {cur.p}. orria</figcaption>}
              </figure>
              {compare &&
                copies.map((c) => (
                  <figure key={c.id} className={d.fig}>
                    <Plate fig={c} covered={() => !all} />
                    <figcaption>
                      {DATA.docs[c.doc].title} · {c.p}. orria
                    </figcaption>
                  </figure>
                ))}
            </div>
            <div className={d.actions}>
              {!all ? (
                <>
                  <button className="btn primary" onClick={() => setAll(true)}>
                    Erakutsi izen guztiak <kbd>Zuriunea</kbd>
                  </button>
                  <span className={d.hint}>Gogoratu izen bakoitza lehenik; sakatu laukitxo bat izen hori bakarrik ikusteko.</span>
                </>
              ) : inSession ? (
                <>
                  <button className="btn primary" onClick={() => rate(true)}>
                    Banekien <kbd>1</kbd>
                  </button>
                  <button className="btn" onClick={() => rate(false)}>
                    Ez nekien <kbd>2</kbd>
                  </button>
                  <span className={d.hint}>Ez dakizuna berriz agertuko da hiru irudi barru.</span>
                </>
              ) : (
                <button className="btn" onClick={() => (setAll(false), setOpen(new Set()))}>
                  Estali berriro
                </button>
              )}
            </div>
          </div>

          <aside className={d.side}>
            <p className="kicker">
              {inSession ? `Errepasoa · ${queue!.length} falta` : `${at + 1} / ${deck.length}`}
            </p>
            <h3 className={d.title}>{DATA.docs[cur.doc].title}</h3>
            <p className={d.sub}>
              {cur.p}. orria{cur.i > 0 ? ` · ${cur.i + 1}. irudia` : ''}
              {scores[cur.id] && (
                <span>
                  {' '}
                  · {scores[cur.id].ok}/{scores[cur.id].n} gogoratua
                </span>
              )}
            </p>
            <div className={d.badges}>
              {copies.length > 0 && <span className={d.badgeRep}>{copies.length + 1} aldiz inprimatua</span>}
              {(marked.has(cur.page) || copies.some((c) => marked.has(c.page))) && <span className={d.badgeMark}>Zuk markatua</span>}
            </div>
            {copies.length > 0 && (
              <section className={d.block}>
                <h4>Beste kopiak</h4>
                <ul className={d.copyList}>
                  {copies.map((c) => (
                    <li key={c.id}>
                      {DATA.docs[c.doc].title} · {c.p}. orria
                    </li>
                  ))}
                </ul>
                <button className={`btn small${compare ? ' is-on' : ''}`} aria-pressed={compare} onClick={() => setCompare((v) => !v)}>
                  {compare ? 'Bakarra' : 'Alboz albo'}
                </button>
              </section>
            )}
            {cur.names.length > 0 && (
              <section className={d.block}>
                <h4>Irudi honetako egiturak</h4>
                <p className={d.hint}>Egitura bakoitza beste irudi guztietan, ondokoekin eta apunteekin.</p>
                <ul className={d.names}>
                  {cur.names.map((n) => (
                    <li key={n.n}>
                      {n.k ? (
                        <Link href={`/belortzioak#egiturak/${encodeURIComponent(n.k)}`}>{all ? n.n : '•••'}</Link>
                      ) : (
                        <Link href={`/egiturak?egitura=${n.id}`}>{all ? n.n : '•••'}</Link>
                      )}
                    </li>
                  ))}
                </ul>
              </section>
            )}
            {!inSession && (
              <div className={d.nav}>
                <button className="btn small" disabled={at <= 0} onClick={() => (setShown(deck[at - 1].id), reset())} aria-label="Aurrekoa">
                  ←
                </button>
                <button className="btn small" disabled={at >= deck.length - 1} onClick={() => (setShown(deck[at + 1].id), reset())} aria-label="Hurrengoa">
                  →
                </button>
              </div>
            )}
          </aside>
        </div>
      )}
    </div>
  );
}
