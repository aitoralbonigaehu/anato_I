'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { BEL_PLATES } from '@/content/belortzioak';
import figIndex from '@/content/course-figures-index.json';
import mapJson from '@/content/topic-figure-map.json';
import { KNOWN, readCards, type Cards } from '@/lib/belortzioakCards';
import { figureProgressKeys, readFigureProgress, type FigureProgress } from '@/lib/course-figure-progress';
import { groupLabels, type LabelBox } from '@/lib/figure-label-groups';
import { carryImageProgress } from '@/lib/image-carry';
import { LATER_EVENT, readLater, setLater } from '@/lib/image-later';
import type { PriorityImage } from '@/lib/image-priority';
import { DECK_SCORE_KEY, eskemaKey, PDF_SCORE_KEY } from '@/lib/image-progress-sync';
import { studyKey } from '@/lib/study/storage-scope';
import { Thumb } from './ImagePriority';
import { LandFoot, LandNav } from './LandNav';
import type { Fig } from './CourseFigureDeck';
import m from './image-progress.module.css';

/**
 * "Nire irudiak": how the student is doing with the images from topic 15 on, from everything already answered
 * (Lehentasunak, the PDF tab's red / orange / known names, the figure deck, Belortzioak cards, Irudi-eskema).
 * One big button reviews the weakest images; topics show how far each one is; the weakest images and the ones put
 * aside ("Gerorako") are at hand, each opening a review in /irudiak/lehentasunak (?hasi=…).
 * All of it is read from this browser's stores, which an account syncs (lib/image-progress-sync.ts).
 */

const FIGS = new Map((figIndex as { figures: (Fig & { copies: string[] })[] }).figures.map((f) => [f.id, f]));
const PLATES = new Map(BEL_PLATES.map((p) => [p.id, p]));
const MAP = mapJson as unknown as Record<string, { week: number; topic: number }>;
const WEEKS = Object.values(MAP).map((t) => ({ week: t.week, topic: t.topic }));

type PdfScore = Record<string, { last: 'ok' | 'miss'; ok: number; n: number }>;
type Deck = Record<string, { ok: number; n: number }>;
type Eskema = Record<string, 'ok' | 'miss'>;
type State = 'known' | 'learning' | 'new';

interface Stat {
  x: PriorityImage;
  state: State;
  /** How much is wrong now (higher = weaker). */
  weak: number;
  /** Short plain phrases: "3 izen gorriz", "2 egitura ez dakizkizu". */
  why: string[];
}

function readJson<T>(key: string, fallback: T): T {
  try {
    return (JSON.parse(window.localStorage.getItem(studyKey(key)) ?? 'null') as T) ?? fallback;
  } catch {
    return fallback;
  }
}

/** Each page's label boxes (the PDF tab's ratings are per box). */
const boxCache = new Map<string, Promise<LabelBox[] | null>>();
function boxesOf(page: string) {
  if (!boxCache.has(page))
    boxCache.set(
      page,
      fetch(`/irudiak-pdf/${page}.jpg.json`)
        .then((r) => (r.ok ? r.json() : null))
        .then((d) => (Array.isArray(d?.lines) ? groupLabels(d.lines) : null))
        .catch(() => (boxCache.delete(page), null)),
    );
  return boxCache.get(page)!;
}
const inCrop = (b: LabelBox, [l, t, r, bt]: number[]) => {
  const x = b.x + b.w / 2;
  const y = b.y + b.h / 2;
  return x >= l && x < r && y >= t && y < bt;
};

/** The PDF tab's ratings that fall inside each course figure (and its copies): red, orange, known. */
async function tabRatings(fp: FigureProgress | null): Promise<Map<string, { red: number; orange: number; known: number }>> {
  const out = new Map<string, { red: number; orange: number; known: number }>();
  if (!fp) return out;
  const byPage = new Map<string, string[]>();
  for (const id of [...Object.keys(fp.marks), ...Object.keys(fp.known)]) {
    const page = id.slice(0, id.lastIndexOf('-'));
    byPage.set(page, [...(byPage.get(page) ?? []), id]);
  }
  for (const [page, ids] of byPage) {
    const boxes = await boxesOf(page);
    if (!boxes) continue;
    for (const f of FIGS.values()) {
      if (f.page !== page) continue;
      const r = { red: 0, orange: 0, known: 0 };
      for (const id of new Set(ids)) {
        const box = boxes[Number(id.slice(page.length + 1))];
        if (!box || !inCrop(box, f.crop)) continue;
        if (fp.marks[id] === 1) r.red++;
        else if (fp.marks[id] === 2) r.orange++;
        else if (fp.known[id]) r.known++;
      }
      if (r.red + r.orange + r.known) out.set(f.id, r);
    }
  }
  return out;
}

const hasi = (ids: string[]) => `/irudiak/lehentasunak?hasi=${ids.map(encodeURIComponent).join(',')}`;

export function ImageProgress({ list, topics }: { list: PriorityImage[]; topics: number[] }) {
  const [pdfScore, setPdfScore] = useState<PdfScore>({});
  const [deck, setDeck] = useState<Deck>({});
  const [cards, setCards] = useState<Cards>({});
  const [tab, setTab] = useState<Map<string, { red: number; orange: number; known: number }>>(new Map());
  const [eskema, setEskema] = useState<Record<number, Eskema>>({});
  const [later, setLaterIds] = useState<string[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let live = true;
    const here = new Set(list.map((x) => x.id));
    const loadLater = () => setLaterIds(readLater().filter((id) => here.has(id)));
    const load = () => {
      carryImageProgress();
      setPdfScore(readJson<PdfScore>(PDF_SCORE_KEY, {}));
      setDeck(readJson<Deck>(DECK_SCORE_KEY, {}));
      setCards(readCards());
      setEskema(Object.fromEntries(WEEKS.map(({ week }) => [week, readJson<Eskema>(eskemaKey(week), {})])));
      loadLater();
      void tabRatings(readFigureProgress(figureProgressKeys())).then((t) => live && (setTab(t), setLoaded(true)));
    };
    const raf = requestAnimationFrame(load);
    window.addEventListener('focus', load);
    window.addEventListener('storage', load);
    window.addEventListener(LATER_EVENT, loadLater);
    return () => {
      live = false;
      cancelAnimationFrame(raf);
      window.removeEventListener('focus', load);
      window.removeEventListener('storage', load);
      window.removeEventListener(LATER_EVENT, loadLater);
    };
  }, [list]);

  const stats = useMemo(() => {
    const out = new Map<string, Stat>();
    for (const x of list) {
      const why: string[] = [];
      let weak = 0;
      let state: State = 'new';
      if (x.kind === 'pdf') {
        const f = FIGS.get(x.ref);
        const ids = f ? [f.id, ...f.copies] : [x.ref];
        const s = pdfScore[x.ref];
        const r = { red: 0, orange: 0, known: 0 };
        for (const t of ids.map((id) => tab.get(id))) if (t) (r.red += t.red), (r.orange += t.orange), (r.known += t.known);
        const d = { ok: 0, n: 0 };
        for (const t of ids.map((id) => deck[id])) if (t) (d.ok += t.ok), (d.n += t.n);
        if (r.red) why.push(`${r.red} izen gorriz`);
        if (r.orange) why.push(`${r.orange} laranjaz`);
        if (s?.last === 'miss') why.push('azkenean ez zenekien');
        // the figure deck counts only while it has more misses than hits
        const deckWeak = d.n - d.ok > d.ok;
        if (deckWeak) why.push(`${d.n - d.ok} huts txarteletan`);
        weak = r.red + r.orange * 0.5 + (s?.last === 'miss' ? 2 : 0) + (deckWeak ? 1 : 0);
        const seen = Boolean(s || r.red + r.orange + r.known || d.n);
        // anything wrong now → to review; answered and nothing wrong → known
        state = weak > 0 ? 'learning' : seen ? 'known' : 'new';
      } else {
        const p = PLATES.get(x.ref);
        if (p) {
          const seen = p.items.filter((it) => cards[it.key]).length;
          const known = p.items.filter((it) => (cards[it.key]?.b ?? 0) >= KNOWN).length;
          const wrong = p.items.filter((it) => cards[it.key] && cards[it.key].bad > 0 && cards[it.key].b < KNOWN).length;
          if (wrong) why.push(`${wrong} egitura ez dakizkizu`);
          weak = wrong;
          state = known >= 0.8 * p.items.length ? 'known' : seen ? 'learning' : 'new';
        }
      }
      out.set(x.id, { x, state, weak, why });
    }
    return out;
  }, [list, pdfScore, deck, cards, tab]);

  const all = [...stats.values()];
  const knownN = all.filter((s) => s.state === 'known').length;
  const learningN = all.filter((s) => s.state === 'learning').length;
  const weakest = all.filter((s) => s.weak > 0).sort((a, b) => b.weak - a.weak || a.x.tier - b.x.tier).slice(0, 12);
  const laterStats = later.map((id) => stats.get(id)).filter((s): s is Stat => !!s);

  const byTopic = topics.map((t) => {
    const xs = all.filter((s) => s.x.topics.includes(t));
    const known = xs.filter((s) => s.state === 'known').length;
    const learning = xs.filter((s) => s.state === 'learning').length;
    const weak = xs.filter((s) => s.weak > 0).sort((a, b) => b.weak - a.weak);
    const esk = WEEKS.filter((w) => w.topic === t).flatMap(({ week }) => Object.values(eskema[week] ?? {}));
    const eskOk = esk.filter((v) => v === 'ok').length;
    return { t, n: xs.length, known, learning, weak, esk: esk.length, eskOk, weakSum: weak.reduce((a, s) => a + s.weak, 0) };
  });
  const worstTopic = [...byTopic].filter((x) => x.weakSum > 0).sort((a, b) => b.weakSum / b.n - a.weakSum / a.n)[0]?.t;

  const card = (s: Stat) => (
    <li key={s.x.id} className={`${m.card} ${m[s.state]}`}>
      <button className={m.star} data-on={later.includes(s.x.id) || undefined} aria-pressed={later.includes(s.x.id)} onClick={() => setLater(s.x.id, !later.includes(s.x.id))} title={later.includes(s.x.id) ? 'Gerorako zerrendatik kendu' : 'Gerorako utzi'}>
        {later.includes(s.x.id) ? '★' : '☆'}
      </button>
      <Link href={hasi([s.x.id])} className={m.open} aria-label={`Errepasatu: ${s.x.name}`}>
        <Thumb x={s.x} />
      </Link>
      <p className={m.name}>{s.x.name}</p>
      <p className={m.source}>{s.x.source}</p>
      {s.why.length > 0 && (
        <p className={m.why}>
          {s.why.map((w) => (
            <span key={w}>{w}</span>
          ))}
        </p>
      )}
      <Link href={hasi([s.x.id])} className={`btn small ${m.review}`}>
        Errepasatu ▸
      </Link>
    </li>
  );

  return (
    <div className="landing">
      <LandNav current="nireirudiak" />
      <section className={`ln-hero lab-hero ${m.hero}`}>
        <p className="eyebrow">Irudiak · 15. gaitik aurrera</p>
        <h1>Nire irudiak</h1>
        <p className="hero-lead">Zer dakizun eta zer ez, irudiz irudi. Ahulenetik hasi eta errepasatu.</p>
      </section>

      <section className={`lab ${m.body}`}>
        {/* the summary and the one thing to do */}
        <div className={m.summary}>
          <div className={m.numbers}>
            <p>
              <b>{knownN}</b>
              <span>/{all.length} irudi badakizu</span>
            </p>
            <p className={m.numRed}>
              <b>{learningN}</b>
              <span>errepasatzeko</span>
            </p>
            <p className={m.numStar}>
              <b>{later.length}</b>
              <span>gerorako utzita</span>
            </p>
          </div>
          <span className={m.bigBar} aria-hidden>
            <span className={m.barKnown} style={{ width: `${(knownN / Math.max(1, all.length)) * 100}%` }} />
            <span className={m.barLearning} style={{ width: `${(learningN / Math.max(1, all.length)) * 100}%` }} />
          </span>
          <div className={m.actions}>
            {weakest.length > 0 ? (
              <Link href={hasi(weakest.map((s) => s.x.id))} className={`btn primary ${m.go}`}>
                ▶ Errepasatu ahulenak ({weakest.length})
              </Link>
            ) : (
              <Link href="/irudiak" className={`btn primary ${m.go}`}>
                ▶ Ikasten hasi
              </Link>
            )}
            {later.length > 0 && (
              <Link href={hasi(later)} className={`btn ${m.goLater}`}>
                ★ Gerorakoak errepasatu ({later.length})
              </Link>
            )}
          </div>
          {loaded && !all.some((s) => s.state !== 'new') && (
            <p className={m.empty}>Oraindik ez duzu irudirik landu. &quot;Ikasten hasi&quot; sakatu: erantzuten duzun guztia hemen agertuko da.</p>
          )}
        </div>

        {/* topics */}
        <section className={m.section}>
          <h2 className={m.h2}>Gaika</h2>
          <ul className={m.topics}>
            {byTopic.map((r) => (
              <li key={r.t} className={m.topic} data-worst={r.t === worstTopic || undefined}>
                <span className={m.topicName}>
                  {r.t}. gaia
                  {r.t === worstTopic && <span className={m.worstTag}>ahulena</span>}
                </span>
                <span className={m.topicBar} aria-hidden>
                  <span className={m.barKnown} style={{ width: `${(r.known / Math.max(1, r.n)) * 100}%` }} />
                  <span className={m.barLearning} style={{ width: `${(r.learning / Math.max(1, r.n)) * 100}%` }} />
                </span>
                <span className={m.topicText}>
                  <b>{r.known}</b>/{r.n} badakizu
                  {r.learning > 0 && <> · {r.learning} errepasatzeko</>}
                  {r.esk > 0 && <> · eskeman {Math.round((r.eskOk / r.esk) * 100)}%</>}
                </span>
                <Link href={r.weak.length ? hasi(r.weak.slice(0, 12).map((s) => s.x.id)) : `/irudiak/lehentasunak?gaia=${r.t}`} className={`btn small ${m.topicGo}`}>
                  {r.weak.length ? `Errepasatu (${Math.min(12, r.weak.length)})` : 'Ikasi'} ▸
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* the weakest images */}
        <section className={m.section}>
          <h2 className={m.h2}>Okerren dakizkizunak</h2>
          {weakest.length ? (
            <ol className={m.grid}>{weakest.map(card)}</ol>
          ) : (
            <p className={m.empty}>Ez dago irudi ahulik. &quot;Ez dakit&quot; edo &quot;Erdizka&quot; markatzen dituzunak eta asmatzen ez dituzunak hemen agertuko dira.</p>
          )}
        </section>

        {/* put aside */}
        <section className={m.section}>
          <h2 className={m.h2}>★ Gerorako</h2>
          {laterStats.length ? (
            <ol className={m.grid}>{laterStats.map(card)}</ol>
          ) : (
            <p className={m.empty}>Irudi bat gero errepasatzeko, sakatu bere ☆ izarra (hemen, edo &quot;Irudiak lehentasunez&quot;-en ikasten ari zarenean).</p>
          )}
        </section>
      </section>
      <LandFoot>
        <p>Zure erantzun guztiekin kalkulatzen da (Lehentasunak, PDFetako markak, Belortzioak eta Irudi-eskema). Kontu batekin sartuta, gailu guztietan berdin ikusiko duzu.</p>
      </LandFoot>
    </div>
  );
}
