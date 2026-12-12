'use client';

import Link from 'next/link';
import { useState } from 'react';
import { FamilyPractice } from './ExamChoice';
import { LandNav } from './LandNav';
import topics from '@/content/exam-analysis.json';
import bank from '@/content/exam-bank.json';
import atlas from '@/content/exam-image-order.json';
import s from './exam-analysis.module.css';

const exams = ['Ohikoa 2021', 'Ez-ohikoa 2021', 'Ohikoa 2023', 'Ohikoa 2023–24', 'Ohikoa 2025–26', 'Ez-ohikoa 2025–26'];
const letters = 'ABCDEF';
const labels = ['O 21', 'E 21', 'O 23', 'O 23–24', 'O 25–26', 'E 25–26'];
export const rows = topics.map(t => {
  const figures = atlas.figures.filter(f => f.topic === t.topic);
  const pictures = figures.flatMap(f => f.exams.map(exam => {
    const [date, n, text] = exam.split(' · ');
    const index = exams.indexOf(date);
    return { id: '#' + letters[index] + Number(n), index, text, code: f.code };
  })).sort((a, b) => a.index - b.index || Number(a.id.slice(2)) - Number(b.id.slice(2)));
  const tests = t.questions.map(q => ({ ...q, index: letters.indexOf(q.id[0]), code: '' }));
  return { ...t, title: atlas.titles[t.topic - 1], figures, pictures, tests };
});
const all = rows.flatMap(r => [...r.tests, ...r.pictures]);
const date = (id: string) => exams[letters.indexOf(id.replace('#', '')[0])];
const study = (code: string) => '/irudiak/azterketa?irudia=' + code;

export function QuestionBank({ topic }: { topic: number }) {
  const [onlyW, limit] = useState(false);
  const { practice, tip } = topics[topic - 1];
  const items = bank.filter(b => b.topic === topic && (!onlyW || b.w.length));
  const groups = [...new Set(items.map(b => b.group))];
  const count = (group: string) => items.filter(b => b.group === group);
  const number = (id: number) => String(id).padStart(3, '0');
  return <section className={s.bank}>
    <div className={s.bar}>
      <h3>Galdera-banku bateratua</h3>
      <button aria-pressed={onlyW} onClick={() => limit(!onlyW)}>Wuolah bakarrik</button>
    </div>
    <p>{items.length} fitxa · {items.flatMap(b => b.w).length} Wuolah aipamen</p>
    <p className={s.insight}><strong>Hasi {number(practice)} fitxatik</strong>{tip}</p>
    <small>Jatorrizko zenbakiak gorde dira. Ireki multzoa aukerak eta iturriak ikusteko. Fitxa bat hainbat deialditan ager daiteke.</small>
    {groups.sort((a,b) => Number(bank[practice - 1].group === b) - Number(bank[practice - 1].group === a) || count(b).length - count(a).length).map(group => {
      const section = count(group).sort((a,b) => Number(b.id === practice) - Number(a.id === practice));
      const wuolah = section.flatMap(b => b.w);
      return <details key={group}>
        <summary>{group} · {section.length} fitxa · {wuolah.length} W</summary>
        {section.map(b => <details key={b.id}>
          <summary>{number(b.id)} · {b.name} {b.w.length > 0 && <small> · W {b.w.join(', ')}</small>}</summary>
          <FamilyPractice key={String(onlyW)} id={b.id} onlyW={onlyW}/>
          {b.variants.map((v, i) => (!onlyW || v.source.includes('Wuolah')) && <div className={s.variant} key={i}>
            <strong>{number(b.id)}{b.variants.length > 1 ? '.' + (i + 1) : ''} {v.options.length < 5 ? ' · Kopia osatugabea' : ''}</strong>
            <small>{v.source}</small>
            {v.options.map((o, k) => <div key={k}>{o}</div>)}
          </div>)}
        </details>)}
      </details>;
    })}
  </section>;
}

function Patterns({ row, photo, cols }: { row: typeof rows[number]; photo: boolean; cols: number[] }) {
  const patterns = row.patterns.map(p => {
    const refs = p.refs.filter(id => id.startsWith('#') === photo && cols.includes(exams.indexOf(date(id))));
    return { ...p, refs, count: new Set(refs.map(date)).size };
  }).filter(p => p.count > 1).sort((a,b) => b.count - a.count);
  if (!patterns.length) return <small>Ez da bi deialditan errepikatutako lotura argirik aurkitu hautaketa honetan.</small>;
  return <div className={s.patterns}>{patterns.map(p =>
    <div key={p.name}><b>{p.count}/{cols.length}</b><div>{p.name}
      <small>{p.same ? 'Helburu bera' : 'Antzeko kontzeptua'} · {p.refs.map(id => id.replace('#', '')).join(' · ')}</small>
    </div></div>)}
    <small>Deialdi desberdinak. Galdera bera hainbat loturatan ager daiteke.</small>
  </div>;
}

export function Tree({ row }: { row: typeof rows[number] }) {
  const [mode, change] = useState(0);
  const [open, show] = useState<number[]>([]);
  const [source, inspect] = useState('');
  return <section className={s.tree}>
    <div className={s.bar}>
      <h3>Zer jakin behar dut?</h3>
      <div className={s.tabs}>{['Ikasi', 'Ezkutatu emaitza', 'Ezkutatu jatorria'].map((m, i) =>
        <button key={m} aria-pressed={i === mode} onClick={() => { change(i); show([]); inspect(''); }}>{m}</button>)}</div>
    </div>
    <div className={s.root}>{row.root}</div>
    {row.branches.map((b, i) => {
      const shown = !mode || open.includes(i);
      const reveal = <button className={s.cover} onClick={() => show([...open, i])}>Erakutsi +</button>;
      const item = b.refs.includes(source) && all.find(q => q.id === source);
      return <div key={i} className={s.branch}>
        <div className={s.flow}>
          <div>{mode === 2 && !shown ? reveal : <b>{b.origin}</b>}</div>
          <div className={s.arrow}>{b.link}<span aria-hidden="true" /></div>
          <div>{mode === 1 && !shown ? reveal : b.result}</div>
        </div>
        {shown && <div className={s.refs}>{b.refs.length ? b.refs.map(id =>
          <button key={id} title={date(id)} aria-pressed={id === source} onClick={() => inspect(source === id ? '' : id)}>{id.startsWith('#') ? 'Irudia ' + id.slice(1) : id}</button>) : <small>Oinarria · erreferentzia zuzenik gabe</small>}</div>}
        {shown && item && <div className={s.quote}><b>{date(item.id)} · {item.id.replace('#', '')}</b> {item.text} {item.code && <Link href={study(item.code)}>Ikusi {item.code} →</Link>}</div>}
      </div>;
    })}
    <small>Kodea sakatu lotutako galdera ikusteko. Adar batek galdera ebazteko hainbat aukera azal ditzake.</small>
    <p><Link href={`/eratorriak#a${row.topic > 20 ? row.topic + 2 : row.topic}-eskemak`}>Eratorriak · {row.topic}. gaiko eskemak →</Link></p>
  </section>;
}

export function ExamAnalysis({ initial, images }: { initial: number; images: boolean }) {
  const [topic, set] = useState(initial);
  const [photo, mode] = useState(images);
  const [filter, restrict] = useState(0);
  const [rank, sort] = useState(false);
  const cols = exams.map((_, i) => i).filter(i => (!photo || i >= 3) && (!filter || (filter === 1 ? i !== 1 && i !== 5 : i === 1 || i === 5)));
  const matrix = rows.map(r => {
    const entries = (photo ? r.pictures : r.tests).filter(q => cols.includes(q.index));
    const counts = cols.map(i => entries.filter(q => q.index === i).length);
    return { ...r, entries, counts, hits: counts.filter(Boolean).length };
  });
  const row = matrix[topic - 1];
  const sorted = rank ? [...matrix].sort((a,b) => b.hits - a.hits || b.entries.length - a.entries.length) : matrix;
  const n = matrix.reduce((sum, r) => sum + r.entries.length, 0);
  function go(t: number, pictures = photo, scroll = false) {
    set(t); mode(pictures);
    window.history.replaceState(null, '', '?gaia=' + t + '&modua=' + (pictures ? 'irudiak' : 'testa'));
    if (scroll) document.getElementById('gaia')?.scrollIntoView();
  }
  return <div className="landing">
    <LandNav current="analisia" />
    <main className={s.main}>
      <div className={s.bar}><Link href="/azterketa">← Azterketa</Link><Link href="/irudiak/azterketa">Lehentasunen arabera praktikatu →</Link></div>
      <h1>Azterketen analisia</h1>
      <div className={s.intro}>
        <button onClick={() => { restrict(1); go(14, false, true); }}><b>4/4 ohiko</b>Peritoneo barruan ala kanpoan? 14. gaian beti galdetu dute lagin honetan.</button>
        <button onClick={() => { restrict(0); go(8, false, true); }}><b>6/6 test</b>Garezurra beti. Esfenoidea hirutan, tenporala bitan eta okzipitala behin.</button>
        <button onClick={() => { restrict(0); go(10, true, true); }}><b>11/46 irudi</b>Bihotza eta hodiak. Bi ohikoetan endokardio-hodia edo hodiak.</button>
      </div>
      <details className={s.notes}>
        <summary>Iturriak · 111 test-galdera, 46 irudi-aipamen eta bankuko 158 fitxa</summary>
        <p>Banku bateratuko 257 aukera-multzoak eta Wuolah-ko 179 sarrerak gurutzatu dira. Wuolah-k 79 zenbakia birritan erabiltzen du. 79a jaiotzari dagokio eta 79b arteria-konoari. Bankuko zenbakiak mantendu dira, zenbait fitxa apunteen arabera beste gai batera eramanda. W kopuruak bankuko aipamenak dira, ez deialdi gehiago.</p>
        <p>Bi ikasgeletako kopiak deialdika batu dira. Test bakoitza gai nagusi bakarrean zenbatu da. Enuntziatuak laburtuta daude. A, C eta D deialdietan 16, 18 eta 19 galdera berreskuratu dira, hurrenez hurren. B eta E deialdietan 20na eta F deialdian 18. 2023ko urtarrila eta 2023–24 ikasturtea bereizita daude.</p>
        <p>Irudien zerrendak D, E eta F deialdietan bakarrik daude. Zenbakiak zerrendako posizioak dira. Izen bera errepikatzeak ez du esan nahi argazki bera erabili denik. Marrazkiak ikasteko erreferentziak dira. Hutsuneek informazio falta ere adieraz dezakete.</p>
        <p>Partzialak loturak bilatzeko erabili dira. Ez dira maiztasunetan sartu. Eskemek ikasteko loturak erakusten dituzte. Ez dira hurrengo azterketaren probabilitateak.</p>
      </details>
      <div className={s.controls}>
        <div className={s.tabs}>{['Testa', 'Irudiak'].map((m, i) => <button key={m} aria-pressed={photo === !!i} onClick={() => go(topic, !!i)}>{m}</button>)}</div>
        <select aria-label="Deialdiak" value={filter} onChange={e => restrict(+e.target.value)}>
          <option value="0">Deialdi guztiak</option><option value="1">Ohikoak</option><option value="2">Ez-ohikoak</option>
        </select>
        <select aria-label="Gaia" value={topic} onChange={e => go(+e.target.value)}>
          {rows.map(r => <option key={r.topic} value={r.topic}>{r.topic}. {r.title}</option>)}
        </select>
      </div>
      <div className={s.layout}>
        <section className={s.map} id="taula">
          <div className={s.bar}><b>{n} {photo ? 'aipamen' : 'galdera'} · {cols.length} deialdi</b>
            <button aria-pressed={rank} onClick={() => sort(!rank)}>{rank ? 'Gaika ordenatu' : 'Maiztasunez ↓'}</button>
          </div>
          <div className={s.grid} style={{ gridTemplateColumns: 'minmax(0,1fr) repeat(' + cols.length + ', minmax(22px, 7%)) 30px' }}>
            <div className={s.head}><span>Gaia</span>{cols.map(i => <b key={i} title={exams[i]}>{letters[i]}</b>)}<b>Σ</b></div>
            {sorted.map(r => <button key={r.topic} aria-pressed={topic === r.topic} onClick={() => go(r.topic, photo, true)}>
              <span>{r.topic}. {r.title}</span>
              {r.counts.map((v, k) => <i key={k} title={exams[cols[k]] + ' · ' + v} data-value={Math.min(v, 3)}>{v || '·'}</i>)}<b>{r.entries.length}</b>
            </button>)}
          </div>
          <div className={s.legend}>{cols.map(i => <span key={i}><b>{letters[i]}</b> {exams[i]}</span>)}</div>
          <small>Gelaxka bakoitzean galdera edo aipamen kopurua. Puntuak jasotako alerik ez dagoela adierazten du.</small>
        </section>
        <article className={s.detail} id="gaia">
          <div className={s.bar}><b>{topic}. GAIA · {photo ? 'IRUDIAK' : 'TESTA'}</b><a href="#taula" className={s.up}>Gaiak ↑</a></div>
          <h2>{row.title}</h2>
          <div className={s.counts}><b>{row.hits}/{cols.length} deialdi</b> · {row.entries.length} {photo ? 'aipamen' : 'galdera'}
            {cols.map((i, k) => <span key={i} data-active={!!row.counts[k]}>{labels[i]} · {row.counts[k]}</span>)}</div>
          <p className={s.insight}><strong>{filter ? 'Lagin osoko eredua' : 'Zer errepikatzen da?'}</strong>{photo ? row.photos : row.test}</p>
          <Patterns row={row} photo={photo} cols={cols} />
          <Tree key={topic} row={row} />
          <QuestionBank key={'bank' + topic} topic={topic} />
          <h3>{photo ? 'Zer seinalatu zuten?' : 'Zer galdetu zuten?'} · {row.entries.length}</h3>
          {!row.entries.length && <p>Ez dugu hautaketa honetako adibiderik aurkitu. Erabili goiko eskema gaia prestatzeko.</p>}
          {row.entries.map(q => <div key={q.id} className={s.entry}>
            <b>{q.id.replace('#', '')}</b><div><small>{exams[q.index]}</small>{q.text}</div>
            {q.code && <Link href={study(q.code)}>{q.code} →</Link>}
          </div>)}
          {!photo && row.partial !== '—' && <p className={s.insight}><strong>Partzialetako lotura</strong>{row.partial}</p>}
          <h3>{photo ? 'Testarekin lotu' : 'Irudian identifikatu'}</h3>
          <p>{photo ? row.test : row.photos}</p>
          <div className={s.bar}><button onClick={() => go(topic, !photo, true)}>{photo ? 'Ikusi testa' : 'Ikusi irudiak'} →</button>
            {row.figures.length > 0 && <Link href={study(row.figures[0].code)}>{row.figures.length} irudi landu →</Link>}</div>
        </article>
      </div>
    </main>
  </div>;
}
