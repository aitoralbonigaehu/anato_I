'use client';

import Link from 'next/link';
import { useState } from 'react';
import { LandNav } from './LandNav';
import { QuestionBank, rows, Tree } from './ExamAnalysis';
import shared from './exam-analysis.module.css';
import s from './exam-plan.module.css';

const tasks = [
  'Esan zer galdu duen blastozistoak 6. egunerako.',
  'Bereizi 2. asteko barrunbeak eta 3. asteko egiturak.',
  'Azaldu epiblastotik hiru geruzetara doan bidea.',
  'Lotu tolespen bakoitza bere kausarekin. Gero esan somita kopuruak.',
  'Kokatu gorputz-adarren hasikinak eta fetu-aroaren hasiera.',
  'Bereizi korion leuna eta hostotsua. Konparatu karena-muga hilabeteka.',
  'Marraztu zeloma bi orrien artean eta kokatu septum transversuma.',
  'Lotu esfenoidearen hiru zatiak kartilagoekin. Gehitu tenporala eta okzipitala.',
  'Bereizi miotomaren bi atalak eta begi-niniko muskuluen salbuespena.',
  'Konparatu arteria-konoa, enbor arteriosoa eta zain-sinua.',
  'Bereizi zulo obalaren itxiera eta bentrikulu arteko trenkada.',
  'Marraztu bi nerbio atzekariak. Aldatu aldea eta esan zer inguratzen duten.',
  'Egin beheko kabaren jatorria bi norabideetan. Bereizi jaiotzako itxierak.',
  'Sailkatu organoak peritoneoarekiko. Bereizi aurreko eta atzeko mesogastrioak.',
  'Banatu nefrona eta hodi biltzaileak bi jatorritan.',
  'Konparatu Wolff eta Müller. Esan zer geratzen den hodi bakoitzetik.',
  'Lotu arku bakoitza nerbioarekin. Gero egin poltsak aparte.',
  'Lotu ezpainaren erdialdea ahosabaiarekin. Bereizi ukimena eta dastamena.',
  'Bereizi gandor neurala eta hodi neurala. Konparatu plaka motorra eta sentsitiboa.',
  'Joan xixkutik eratorrira eta itzuli. Gehitu bentrikulua eta hipofisiaren bi jatorriak.',
  'Kokatu koklea-hodia eta Cortiren organoa. Azaldu tinpano-mintzaren geruzak.',
  'Bereizi kristalinoa eta erretina. Errepasatu III, IV eta VI nerbioak.',
];
const names = ['O 21','E 21','O 23','O 23–24','O 25–26','E 25–26'];
const routes = ['Errepikatua', 'Aldakorra', 'Datu gutxi'];
const formats = ['Ohikoak', 'Guztiak', 'Ez-ohikoak'];

export function ExamPlan() {
  const [images, setImages] = useState(false);
  const [filter, setFilter] = useState(0);
  const [size, setSize] = useState(5);
  const [selected, select] = useState(0);
  const [done, finish] = useState<string[]>([]);
  const [table, display] = useState(false);
  const cols = names.map((_, i) => i).filter(i => (!images || i >= 3) && (filter === 1 || (filter === 0 ? i !== 1 && i !== 5 : i === 1 || i === 5)));
  const plan = rows.map(r => {
    const list = (images ? r.pictures : r.tests).filter(q => cols.includes(q.index));
    const ids = new Set(list.map(q => q.id));
    const hits = new Set(list.map(q => q.index)).size;
    const patterns = r.patterns.map(p => {
      const refs = p.refs.filter(id => ids.has(id));
      return { ...p, refs, n: new Set(refs.map(id => id.replace('#','')[0])).size };
    }).filter(p => p.n > 1).sort((a,b) => b.n - a.n || Number(b.same) - Number(a.same));
    const exact = patterns.find(p => p.same);
    const top = patterns[0];
    const kind = hits < 2 ? 2 : exact ? 0 : 1;
    return { ...r, hits, list, top, exact, kind, key: (images ? 'p' : 't') + r.topic };
  }).sort((a,b) => b.hits - a.hits || (b.top?.n ?? 0) - (a.top?.n ?? 0) || b.list.length - a.list.length || a.kind - b.kind);
  const batch = plan.slice(0, size);
  const active = batch.find(p => p.topic === selected) ?? batch[0];
  const index = batch.indexOf(active);
  const count = batch.filter(p => done.includes(p.key)).length;
  const total = plan.reduce((sum, p) => sum + p.list.length, 0);
  const included = batch.reduce((sum, p) => sum + p.list.length, 0);
  const change = (n: number) => {
    select(n);
    document.getElementById('landu')?.scrollIntoView({ block: 'start' });
  };
  const practice = '/irudiak/azterketa?irudia=';
  const analysis = '/irudiak/azterketa/analisia?gaia=' + active.topic + '&modua=' + (images ? 'irudiak' : 'testa');
  return <div className="landing">
    <LandNav current="analisia" />
    <main className={shared.main}>
      <div className={shared.bar}>
        <h1 className={s.title}>Azterketa</h1>
        <div className={shared.tabs}><Link href="/irudiak/azterketa">Irudiak praktikatu</Link> · <Link href={analysis}>Analisi osoa →</Link></div>
      </div>
      <div className={s.tools}>
        <div className={shared.tabs}>{['Testa','Irudiak'].map((m,i) =>
          <button key={m} aria-pressed={images === !!i} onClick={() => { setImages(!!i); select(0); }}>{m}</button>)}</div>
        <select aria-label="Deialdiak" value={filter} onChange={e => { setFilter(+e.target.value); select(0); }}>
          {formats.map((f,i) => <option value={i} key={f}>{f}</option>)}
        </select>
        <div className={shared.tabs}>{[5,10,22].map(n => <button key={n} aria-pressed={size === n} onClick={() => { setSize(n); select(0); }}>{n} gai</button>)}</div>
      </div>
      <div className={s.overview}>
        <div><small>{formats[filter].toUpperCase()}  /  {cols.length} DEIALDI</small>
          <h2>{included} / {total} {images ? 'aipamen' : 'galdera'}</h2>
          <div className={s.meter}><i style={{width: included/total*100+'%'}} /></div>
          <p>Hautatutako {size} gaietan bildu da laginaren %{Math.round(included/total*100)}. Kopia batzuk osatugabeak dira.</p></div>
        <div><small>LEHEN URRATSA  /  {plan[0].topic}. GAIA</small>
          <p>{images ? plan[0].photos : tasks[plan[0].topic - 1]}</p>
          <button onClick={() => change(plan[0].topic)}>Hortik hasi →</button></div>
        <div><small>KONTUZ  /  {count} GAI LANDUTA</small>
          <p>{cols.length < 2 ? 'Deialdi bakarra dago. Ezin da errepikapenik ondorioztatu.' : 'Gaia maiz agertu arren, galdera alda daiteke. Gai aldakorretan, landu zuhaitz osoa eta egin kontrako bidea ere.'}</p>
          <details><summary>Nola ordenatu dira?</summary>
            <p>Lehenik, zenbat deialditan agertu den gaia. Berdinketan, kontzeptu nagusiaren maiztasuna eta galdera kopurua. Wuolah eta partzialak praktikatzeko dira. Ehunekoa iraganeko banaketa da.</p></details></div>
      </div>
      <div className={s.columns}>
        <section className={s.rank} id="plana">
          <div className={shared.bar}><h3>Ikasteko ordena</h3><span>{count} / {batch.length}</span></div>
          <div className={s.cap}><span>Gaia</span><span>Deialdiak</span><span>{images ? 'Irudiak' : 'Galderak'}</span></div>
          {batch.map(p => <button className={s.line} key={p.topic} aria-pressed={p === active} onClick={() => change(p.topic)}>
            <span><b>{done.includes(p.key) ? '✓ ' : ''}{p.topic}. {p.title}</b>
              <em data-state={p.kind}>{routes[p.kind]}</em>
              {p.top && <small className={s.concept}>{p.top.name} · {p.top.n}/{cols.length}</small>}
            </span>
            <span>{p.hits}/{cols.length}<span className={s.dots}>{cols.map(i => <i key={i} title={names[i]} data-lit={p.list.some(q => q.index === i)} />)}</span></span>
            <strong>{p.list.length}</strong>
          </button>)}
          <small>{cols.map(i => names[i]).join('  ·  ')}. Markak deialdiaren araberakoak dira.</small>
          {size < 22 && <button className={s.more} onClick={() => setSize(22)}>22 gaiak ikusi ↓</button>}
          <p><small>«Errepikatua» agertzen da gutxienez bi deialditan helburu bera aurkitu denean. «Aldakorra» denean gaia errepikatu da, baina helburua aldatu da. Lagin txikiak ez du garrantzi txikia esan nahi.</small></p>
        </section>
        <article className={s.card} id="landu">
          <div className={shared.bar}><b>{index+1} / {size}  ·  {routes[active.kind]}</b><a href="#plana">Ordena ↑</a></div>
          <h2>{active.topic}. {active.title}</h2>
          <p className={shared.insight}><strong>{active.kind === 2 ? 'Oinarria ziurtatu' : active.kind === 1 ? 'Aukerak aldatzen dira' : 'Hau ondo jakin'}</strong>
            {images ? active.photos : tasks[active.topic-1]}</p>
          <div className={s.signal}>
            {active.top ? <><b>{active.top.n}/{cols.length}</b><div>{active.top.name}<small>{active.top.same ? 'Helburu bera' : 'Antzeko kontzeptua'} · {active.top.refs.map(id => id.replace('#','')).join(' · ')}</small></div></> :
              <p>{active.hits < 2 ? 'Ez dago nahikoa datu galdera bera errepikatzen dela esateko.' : 'Gaia errepikatu da. Ez dugu kontzeptu nagusi bera identifikatu bi deialditan.'}</p>}
          </div>
          {active.exact && active.exact !== active.top && <p><b>Helburu bera · {active.exact.n}/{cols.length}</b> {active.exact.name}</p>}
          {active.list.length > 0 && <details className={s.evidence} open={images}>
            <summary>{active.list.length} {images ? 'irudi-aipamen' : 'galdera'} · Ikusi iturriak</summary>
            {active.list.map(q => <div key={q.id}><b>{names[q.index]} · {q.id.replace('#','')}</b><span>{q.text}</span>
              {q.code && <Link href={practice+q.code}>{q.code} →</Link>}</div>)}
          </details>}
          {images && <Link className={s.jump} href={practice+active.figures[0].code}>Landu {active.topic}. gaiko irudiak →</Link>}
          <div className={shared.tabs}>{['Zuhaitza','Taula'].map((m,i) =>
            <button key={m} aria-pressed={table === !!i} onClick={() => display(!!i)}>{m}</button>)}</div>
          {table ? <table className={s.compare}><thead><tr><th>Jatorria</th><th>Lotura</th><th>Emaitza</th></tr></thead>
            <tbody>{active.branches.map((b,i) => <tr key={i}><th>{b.origin}</th><td>{b.link}</td><td>{b.result}</td></tr>)}</tbody>
          </table> : <Tree key={active.key} row={active} />}
          <div className={shared.bar}>
            <button aria-pressed={done.includes(active.key)} onClick={() => {
              if (done.includes(active.key)) finish(done.filter(k => k !== active.key));
              else {
                finish([...done, active.key]);
                const next = [...batch.slice(index+1), ...batch.slice(0,index)].find(p => !done.includes(p.key));
                if (next) change(next.topic);
              }
            }}>{done.includes(active.key) ? '✓ Landuta · desegin' : 'Badakit · hurrengoa →'}</button>
            <Link href={analysis}>Gaiaren analisi osoa →</Link>
          </div>
          <small>Markak saio honetan gordetzen dira. Zuhaitzak eta bankuak lagin osoko erreferentziak dituzte.</small>
          <QuestionBank key={active.topic} topic={active.topic} />
        </article>
      </div>
    </main>
  </div>;
}
