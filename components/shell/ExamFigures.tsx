'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { BEL_PLATES } from '@/content/belortzioak';
import order from '@/content/exam-image-order.json';
import { studyKey } from '@/lib/study/storage-scope';
import { LandNav } from './LandNav';
import { Spot } from './BelSpot';
import styles from './exam-figures.module.css';

type Figure = typeof order.figures[number];
type Marks = Record<string, 'ok' | 'miss'>;
const plates = new Map(BEL_PLATES.map(p => [p.id, p]));
const names = ['Guztiak', 'Handia', 'Ertaina', 'Txikia'];
const colors = ['', '#b32142', '#925700', '#46638c'];
const storage = 'enbrioatlas:exam-images:v1';
const keyFor = (f: Figure, i: number) => f.id + '/' + i;

function Diagram({ f, selected, hidden, choose }: {
  f: Figure; selected: number; hidden: boolean; choose: (i: number) => void;
}) {
  const plate = plates.get(f.id);
  if (plate) return <Spot plate={plate} item={plate.items[selected]} show close={false} />;
  const [left, top, right, bottom] = f.crop;
  const w = right - left;
  const h = bottom - top;
  // Overlay coordinates are fractions of the cropped panel. Use the actual page
  // dimensions so that square, landscape and portrait pages all fit the viewport.
  const [pageWidth, pageHeight] = f.size;
  const width = w * pageWidth;
  const height = h * pageHeight;
  return <svg viewBox={`0 0 ${width} ${height}`} aria-label={f.source} role="img">
    <defs><clipPath id="exam-panel"><rect width={width} height={height} /></clipPath></defs>
    <image clipPath="url(#exam-panel)" href={`/irudiak-pdf/${f.page}.jpg`} x={-left * pageWidth} y={-top * pageHeight}
      width={pageWidth} height={pageHeight} preserveAspectRatio="none" />
    {f.parts.map(([x, y, a, b, level], i) => (
      <rect key={i} x={x * width} y={y * height} width={a * width} height={b * height}
        rx={2} fill={hidden ? (i === selected ? colors[level] : '#edece5') : colors[level]}
        fillOpacity={hidden ? 1 : i === selected ? 0.18 : 0.035}
        stroke={colors[level]} strokeWidth={i === selected ? 3 : 1}
        vectorEffect="non-scaling-stroke" onClick={() => choose(i)} />
    ))}
  </svg>;
}

export function ExamFigures({ code }: { code?: string }) {
  const first = order.figures.find(f => f.code === code);
  const [topic, setTopic] = useState(first?.topic ?? 0);
  const [level, setLevel] = useState(first ? 0 : 1);
  const [partLevel, setPartLevel] = useState(first ? 0 : 1);
  const [review, setReview] = useState(false);
  const [marks, setMarks] = useState<Marks>({});
  const [cursor, setCursor] = useState(first ? keyFor(first, first.parts.findIndex(p => p[4] === Math.min(...first.parts.map(a => a[4])))) : '');
  const [quiz, setQuiz] = useState(false);
  const [revealed, setRevealed] = useState(false);
  useEffect(() => {
    const read = () => {
      try {
        const saved = JSON.parse(localStorage.getItem(studyKey(storage)) || '{}');
        if (saved && typeof saved === 'object') setMarks(saved);
      } catch { /* The session also works without persistent storage. */ }
    };
    read();
    window.addEventListener('storage', read);
    return () => window.removeEventListener('storage', read);
  }, []);
  const figures = order.figures.filter(f => (!topic || topic === f.topic) && (!level || level === f.level));
  const queue = figures.flatMap(f => f.parts.map((part, i) => ({ f, i, key: keyFor(f, i), level: part[4] }))
    .filter(x => (!partLevel || x.level === partLevel) && (!review || marks[x.key] === 'miss'))
    .sort((a, b) => a.level - b.level));
  const visible = [...new Set(queue.map(x => x.f))];
  const pos = Math.max(0, queue.findIndex(x => x.key === cursor));
  const current = queue[pos];
  const f = current?.f;
  const plate = f && plates.get(f.id);
  const hidden = quiz && !revealed;
  const move = (key = '') => { setCursor(key); setRevealed(false); };
  const pickFigure = (id: string) => move(queue.find(x => x.f.id === id)?.key);
  const step = (n: number) => move(queue[(pos + n + queue.length) % queue.length]?.key);
  function grade(value: 'ok' | 'miss') {
    const updated = { ...marks, [current.key]: value };
    setMarks(updated);
    try { localStorage.setItem(studyKey(storage), JSON.stringify(updated)); } catch { /* Memory only. */ }
    step(1);
  }
  const missed = queue.filter(x => marks[x.key] === 'miss').length;
  return <div className="landing">
    <LandNav current="irudiak" />
    <main className={styles.main}>
      <Link href="/irudiak">← Irudiak</Link> · <Link href={'/irudiak/azterketa/analisia?gaia=' + (topic || f?.topic || 14) + '&modua=irudiak'}>Azterketen analisia eta eskemak →</Link>
      <h1>Azterketarako lehentasunak</h1>
      <details className={styles.info}>
        <summary>Nondik dator ordena? · 3 deialdi, 46 aipamen</summary>
        <p>2023–24ko ohikoan eta 2025–26ko bi deialdietan, 11 aipamen bihotzari edo hodiei dagozkie, 9 plazentari edo enbrioi kanpoko egiturei eta 9 nerbio-sistemari edo begiari. Gainerako 17ak beste sistema batzuetakoak dira.</p>
        <p>Lehenetsi aurretik galdetutako egiturak, haien antzekoak eta gai bakoitzeko mugarriak. Mailak ikasteko orientabideak dira. Aipamenak egiturari dagozkio eta marrazkia alda daiteke.</p>
      </details>
      <div className={styles.filters}>
        <label>Gaia<select value={topic} onChange={e => { setTopic(+e.target.value); move(); }}>
          <option value={0}>Gai guztiak</option>
          {order.titles.map((title, i) => <option key={i} value={i + 1}>{i + 1}. {title}</option>)}
        </select></label>
        <label>Irudiaren lehentasuna<select value={level} onChange={e => { setLevel(+e.target.value); setPartLevel(0); move(); }}>
          {names.map((name, i) => <option key={i} value={i}>{name}</option>)}
        </select></label>
        <label>Atalaren lehentasuna<select value={partLevel} onChange={e => { setPartLevel(+e.target.value); move(); }}>
          {names.map((name, i) => <option key={i} value={i}>{name}</option>)}
        </select></label>
        <button aria-pressed={review} onClick={() => { setReview(!review); move(); }}>Akatsak bakarrik</button>
      </div>
      <div className={styles.row}>
        <b>{visible.length} irudi · {queue.length} atal</b>
        <span>{queue.filter(x => marks[x.key] === 'ok').length} asmatuta · {missed} huts</span>
        <button aria-pressed={quiz} onClick={() => { setQuiz(!quiz); setRevealed(false); }}>
          {quiz ? 'Ikastera itzuli' : 'Probatu izenik gabe'}
        </button>
      </div>
      {!f ? <p>Ez dago atalik hautaketa honetan. <button onClick={() => {
        setReview(false); setLevel(0); setPartLevel(0); move();
      }}>Gaiko irudi guztiak ikusi</button></p> : <>
        <div className={styles.navigation}>
          <button aria-label="Aurreko irudia" onClick={() => pickFigure(visible[(visible.indexOf(f) + visible.length - 1) % visible.length].id)}>←</button>
          <select aria-label="Irudia" value={f.id} onChange={e => pickFigure(e.target.value)}>
            {visible.map(x => <option value={x.id} key={x.id}>{x.code} · {hidden ? x.source : x.title} · {names[x.level]}</option>)}
          </select>
          <button aria-label="Hurrengo irudia" onClick={() => pickFigure(visible[(visible.indexOf(f) + 1) % visible.length].id)}>→</button>
        </div>
        <div className={styles.layout}>
          <div className={styles.paper}>
            <Diagram key={f.id} f={f} selected={current.i} hidden={hidden} choose={i => {
              if (!review && f.parts[i][4] !== partLevel) setPartLevel(0);
              if (!review || marks[keyFor(f, i)] === 'miss') move(keyFor(f, i));
            }} />
          </div>
          <aside className={styles.side}>
            <div className={styles.row}>
              <button onClick={() => step(-1)} aria-label="Aurreko atala">‹</button>
              <b>{pos + 1} / {queue.length}</b>
              <button onClick={() => step(1)} aria-label="Hurrengo atala">›</button>
            </div>
            <div className={styles.row}>{names.slice(1).map((name, k) =>
              <span className={styles.key} key={name}><i style={{ background: colors[k + 1] }} />{name} · {f.parts.filter(p => p[4] === k + 1).length}</span>)}</div>
            {hidden ? <button className={styles.primary} onClick={() => setRevealed(true)}>Erakutsi erantzuna</button> : <>
              <h2>{plate ? plate.items[current.i].name : f.title}</h2>
              {quiz && <div className={styles.row}>
                <button className={styles.primary} onClick={() => grade('ok')}>Asmatu dut</button>
                <button onClick={() => grade('miss')}>Berriro landu</button>
              </div>}
              <p>{order.focus[f.topic - 1]}</p>
              {f.exams.length > 0 && <div className={styles.history}><strong>Galdetutako egiturak</strong>
                {f.exams.map(exam => <p key={exam}>{exam}</p>)}</div>}
              {plate && !quiz && <div className={styles.list}>{queue.filter(x => x.f === f).map(x =>
                <button key={x.key} aria-pressed={current.i === x.i} onClick={() => move(x.key)}>
                  <i style={{ background: colors[x.level] }} />{plate.items[x.i].name}
                </button>)}</div>}
              <small>{f.source}</small>
            </>}
          </aside>
        </div>
      </>}
    </main>
  </div>;
}
