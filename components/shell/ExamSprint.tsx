'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { hitsMinutes, sprintHits, type Block, type Leaf, type Mark } from '@/content/azterketa/sprint';
import { minutesLabel, paceAt, sprintTopics, tags, totalMinutes, type SprintUnit } from '@/lib/exam-sprint';
import { calls, short } from '@/lib/exam-report';
import { studyKey } from '@/lib/study/storage-scope';
import { PinImage } from './ExamPinImage';
import s from './exam-sprint.module.css';

const storage = 'enbrioatlas:azterketa:40min:v1';
const pad = (n: number) => String(n).padStart(2, '0');
function snapshot() {
  try { return localStorage.getItem(studyKey(storage)) || '[]'; }
  catch { return '[]'; }
}
function subscribe(cb: () => void) {
  window.addEventListener('storage', cb);
  window.addEventListener('exam-sprint', cb);
  return () => { window.removeEventListener('storage', cb); window.removeEventListener('exam-sprint', cb); };
}
function parse(raw: string): number[] {
  try {
    const saved = JSON.parse(raw);
    if (Array.isArray(saved)) return saved.filter(n => Number.isInteger(n));
  } catch { /* The page also works without saved marks. */ }
  return [];
}
const jump = (id: string) => document.getElementById(id)?.scrollIntoView({ block: 'start' });

function Tags({ mark }: { mark: Mark }) {
  const t = tags(mark);
  if (!t.any) return null;
  return <span className={s.tags}>
    {t.last.map(x => <i key={x.index} data-kind="last" title={x.title}>{x.label}</i>)}
    {t.earlier.length > 0 && <i data-kind="earlier" title={'Lehenagoko deialdiak: ' + t.earlier.join(', ')}>+{t.earlier.length}</i>}
    {t.bank > 0 && <i data-kind="bank" title={'Galdera-bankuan ' + t.bank + ' agerraldi'}>×{t.bank}</i>}
    {t.partial && <i data-kind="partial" title="2026–27ko partzial batean galdetua">P 26–27</i>}
  </span>;
}

function Branch({ node, root }: { node: Leaf; root?: boolean }) {
  return <li>
    <div className={s.node} data-root={root || undefined} data-leaf={!node.k || undefined} data-hot={tags(node).hot || undefined}>
      <b>{node.t}</b>{node.s && <small>{node.s}</small>}<Tags mark={node} />
    </div>
    {node.k && <ul>{node.k.map((child, i) => <Branch key={i} node={child} />)}</ul>}
  </li>;
}

function Scheme({ block }: { block: Block }) {
  return <figure className={s.scheme} data-kind={block.kind}>
    <figcaption>{block.title}</figcaption>
    {block.kind === 'tree' && <ul className={s.tree}><Branch node={block.root} root /></ul>}
    {block.kind === 'chain' && <>
      <ol className={s.chain}>{block.steps.map((step, i) => <li key={i} data-hot={tags(step).hot || undefined}>
        <b>{step.t}</b>{step.s && <small>{step.s}</small>}<Tags mark={step} />
      </li>)}</ol>
      {block.note && <p className={s.note}>{block.note}</p>}
    </>}
    {block.kind === 'versus' && <div className={s.versus}>{block.sides.map((side, i) => <section key={i} data-side={i}>
      <h4>{side.name}<Tags mark={side} /></h4>
      {side.sub && <p>{side.sub}</p>}
      <ul>{side.items.map((item, k) => <li key={k} data-hot={tags(item).hot || undefined}>
        <b>{item.t}</b>{item.s && <small>{item.s}</small>}<Tags mark={item} />
      </li>)}</ul>
    </section>)}</div>}
    {block.kind === 'table' && <table className={s.table} data-cols={block.cols.length}>
      <thead><tr>{block.cols.map(col => <th key={col} scope="col">{col}</th>)}</tr></thead>
      <tbody>{block.rows.map((row, i) => <tr key={i} data-hot={tags(row).hot || undefined}>
        {row.c.map((cell, k) => k ? <td key={k}>{cell}{k === row.c.length - 1 && <Tags mark={row} />}</td> : <th key={k} scope="row">{cell}</th>)}
      </tr>)}</tbody>
    </table>}
  </figure>;
}

/** Pictures are heavy: mount a topic's arrows only when the reader gets near it. */
function Photos({ unit, hide }: { unit: SprintUnit; hide: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const [near, arrive] = useState(() => typeof window !== 'undefined' && !('IntersectionObserver' in window));
  const [open, reveal] = useState<string[]>([]);
  useEffect(() => {
    const el = box.current;
    if (!el || near) return;
    const watch = new IntersectionObserver(entries => { if (entries.some(e => e.isIntersecting)) arrive(true); }, { rootMargin: '900px 0px' });
    watch.observe(el);
    return () => watch.disconnect();
  }, [near]);
  return <div className={s.photos} ref={box} data-count={unit.photos.length}>
    {unit.photos.map(photo => {
      const covered = hide && !open.includes(photo.pin.uid);
      return <figure key={photo.pin.uid}>
        {near ? <PinImage pin={photo.pin} blind={covered} /> : <div className={s.wait} />}
        <figcaption>
          {covered ? <button onClick={() => reveal([...open, photo.pin.uid])}>Zer seinalatzen du? · Erakutsi</button> : <b>{photo.name}</b>}
          <Tags mark={{ refs: photo.refs }} />
        </figcaption>
      </figure>;
    })}
  </div>;
}

function Topic({ unit, done, toggle, hide, open }: {
  unit: SprintUnit; done: boolean; toggle: () => void; hide: boolean; open: (topic: number) => void;
}) {
  const lastYear = [...unit.asked.map(q => ({ ...q, photo: false })), ...unit.pointed.map(p => ({ ...p, question: 'Irudian seinalatuta', answer: p.target, photo: true }))]
    .sort((a, b) => a.call - b.call || Number(a.photo) - Number(b.photo));
  return <section className={s.topic} id={'g' + unit.topic} data-done={done || undefined} aria-labelledby={'g' + unit.topic + '-t'}>
    <header>
      <span className={s.no}>{pad(unit.topic)}</span>
      <div>
        <h2 id={'g' + unit.topic + '-t'}>{unit.heading}</h2>
        <p className={s.core}>{unit.core}</p>
      </div>
      <div className={s.meta}>
        <span className={s.calls} role="img" aria-label={'Deialdiak: ' + unit.presence.filter(c => c.tests + c.photos).map(c => short[c.index]).join(', ')}>
          {unit.presence.map(c => <i key={c.index} data-on={c.tests + c.photos > 0 || undefined} data-last={c.index > 3 || undefined}
            title={calls[c.index] + ' · ' + c.tests + ' test' + (c.photos ? ' · ' + c.photos + ' irudi' : '')}>{c.tests + c.photos || ''}</i>)}
        </span>
        <span className={s.min}>{minutesLabel(unit.minutes)}</span>
      </div>
    </header>
    <div className={s.body} data-solo={!lastYear.length || undefined}>
      <div className={s.schemes}>{unit.blocks.map((block, i) => <Scheme key={i} block={block} />)}</div>
      {lastYear.length > 0 && <aside className={s.asked}>
        <h3>Iaz galdetua</h3>
        <ul>{lastYear.map(q => <li key={q.id + (q.photo ? 'p' : '')}>
          <i data-kind="last">{short[q.call]}{q.photo ? ' · irudia' : ''}</i>
          <span>{q.question}</span>
          <b>{q.answer}</b>
        </li>)}</ul>
      </aside>}
    </div>
    {unit.photos.length > 0 && <>
      <h3 className={s.sub}>Irudi probableenak <small>gezi gorriak seinalatzen duena</small></h3>
      <Photos unit={unit} hide={hide} />
    </>}
    <footer>
      <p className={s.trap}><b>Tranpa</b>{unit.trap}</p>
      <div>
        <button className={s.more} onClick={() => open(unit.topic)}>Gai osoa →</button>
        <button className={s.done} aria-pressed={done} onClick={toggle}>{done ? '✓ Eginda' : 'Eginda · hurrengoa ↓'}</button>
      </div>
    </footer>
  </section>;
}

function useClock() {
  const [elapsed, set] = useState(0);
  const [running, run] = useState(false);
  const from = useRef(0);
  useEffect(() => {
    if (!running) return;
    from.current = Date.now() - elapsed * 1000;
    const tick = window.setInterval(() => set(Math.floor((Date.now() - from.current) / 1000)), 500);
    return () => window.clearInterval(tick);
    // Restart the interval only when the clock is switched on or off.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running]);
  return { elapsed, running, toggle: () => run(!running), reset: () => { run(false); set(0); } };
}

export function ExamSprint({ exit, openTopic }: { exit: () => void; openTopic: (topic: number) => void }) {
  const saved = useSyncExternalStore(subscribe, snapshot, () => '[]');
  const [memory, remember] = useState<number[]>();
  const done = memory ?? parse(saved);
  const [hide, cover] = useState(false);
  const clock = useClock();
  function mark(topic: number) {
    const finished = !done.includes(topic);
    const next = finished ? [...done, topic] : done.filter(n => n !== topic);
    try {
      localStorage.setItem(studyKey(storage), JSON.stringify(next));
      window.dispatchEvent(new Event('exam-sprint'));
      remember(undefined);
    } catch { remember(next); }
    if (finished) jump(topic < sprintTopics.length ? 'g' + (topic + 1) : 'amaiera');
  }
  const total = totalMinutes * 60;
  const left = Math.max(0, total - clock.elapsed);
  const started = clock.running || clock.elapsed > 0;
  const pace = started ? paceAt(clock.elapsed / 60) : -1;
  return <main className={s.sprint}>
    <header className={s.hero}>
      <div>
        <button className={s.back} onClick={exit}>← Beste batzuk</button>
        <h1>40 minutuan, dena</h1>
        <p>22 gaiak, gai bakoitza bere eskeman. Iazko ohikoan eta ez-ohikoan galdetutakoa markatuta dago, eta irudi bakoitzean gezi probableenak.</p>
      </div>
      <dl className={s.legend}>
        <div><dt><span className={s.tags}><i data-kind="last">O 25–26</i><i data-kind="last">E 25–26</i></span></dt><dd>Iazko ohikoan edo ez-ohikoan galdetua</dd></div>
        <div><dt><span className={s.tags}><i data-kind="earlier">+2</i></span></dt><dd>Lehenagoko deialdi kopurua (2021–2024)</dd></div>
        <div><dt><span className={s.tags}><i data-kind="bank">×17</i></span></dt><dd>Galdera-bankuko agerraldiak</dd></div>
        <div><dt><span className={s.tags}><i data-kind="partial">P 26–27</i></span></dt><dd>Aurtengo partzial batean galdetua</dd></div>
        <div><dt><span className={s.calls}><i data-on>2</i><i/><i data-on>1</i><i/><i data-on data-last>1</i><i data-last/></span></dt><dd>Sei deialdiak, 2021etik 2025–26ra. Azken biak, iazkoak</dd></div>
      </dl>
    </header>

    <nav className={s.dock} aria-label="Errepasoaren ibilbidea">
      <div className={s.clock}>
        <button onClick={clock.toggle} aria-label={clock.running ? 'Erlojua gelditu' : 'Erlojua abiarazi'}>
          {clock.running ? 'Ⅱ' : '▶'} {pad(Math.floor(left / 60))}:{pad(left % 60)}
        </button>
        {started && <button onClick={clock.reset} aria-label="Erlojua berrezarri">↻</button>}
      </div>
      <ol className={s.ruler}>
        <li style={{ flexGrow: hitsMinutes }}><button onClick={() => jump('gehien')} data-now={pace === 0 || undefined} title="Gehien errepikatzen dena">★</button></li>
        {sprintTopics.map(t => <li key={t.topic} style={{ flexGrow: t.minutes }}>
          <button onClick={() => jump('g' + t.topic)} data-done={done.includes(t.topic) || undefined} data-now={pace === t.topic || undefined}
            title={t.topic + '. ' + t.title + ' · ' + minutesLabel(t.minutes)}>{t.topic}</button>
        </li>)}
      </ol>
      <span className={s.count}>{done.length}/22</span>
      <button className={s.cover} aria-pressed={hide} onClick={() => cover(!hide)}>{hide ? 'Izenak erakutsi' : 'Izenak ezkutatu'}</button>
    </nav>

    <section className={s.hits} id="gehien" aria-labelledby="gehien-t">
      <header>
        <h2 id="gehien-t">Lehenik, gehien errepikatzen dena</h2>
        <span className={s.min}>{minutesLabel(hitsMinutes)}</span>
      </header>
      <ol>{sprintHits.map((hit, i) => <li key={i} data-hot={tags(hit).hot || undefined}>
        <button onClick={() => jump('g' + hit.topic)} title={hit.topic + '. gaira joan'}>
          <strong>×{hit.n}</strong>
          <span>{hit.q}</span>
          <b>{hit.a}</b>
          <Tags mark={{ refs: hit.refs, p: hit.p }} />
          <em>{hit.topic}. gaia</em>
        </button>
      </li>)}</ol>
    </section>

    {sprintTopics.map(unit => <Topic key={unit.topic} unit={unit} done={done.includes(unit.topic)} hide={hide}
      toggle={() => mark(unit.topic)} open={openTopic} />)}

    <section className={s.end} id="amaiera">
      <h2>{done.length === 22 ? 'Errepasoa eginda' : done.length + '/22 gai eginda'}</h2>
      <p>Zalantza utzi dizun gaia berriro ireki goiko erregelatik, edo itzuli gaien orrira galderekin praktikatzeko.</p>
      <div>
        <button onClick={() => window.scrollTo({ top: 0 })}>↑ Hasierara</button>
        <button className={s.done} onClick={exit}>Beste batzuk →</button>
      </div>
    </section>
  </main>;
}
