'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { LandNav } from './LandNav';
import { calls, categories, examReport, short } from '@/lib/exam-report';
import { QuestionBank, rows, Tree } from './ExamAnalysis';
import shared from './exam-analysis.module.css';
import s from './exam-plan.module.css';
import { ExamReview, useExamProgress } from './ExamReview';
import { ExamStudy } from './ExamStudy';
import { ExamClassGate } from './ExamClassGate';
import { QuestionPage } from './ExamQuestionDesk';
import { ExamCross } from './ExamCross';
import { ExamPins } from './ExamPins';
import links from './exam-links.module.css';
import { ExamDrills } from './ExamDrills';
import { ExamSprint } from './ExamSprint';
import { PhotoTrail } from './ExamPhotoTrail';
import { byNumber, ordered } from '@/lib/exam-photos';
import review from './exam-review.module.css';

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
const formats = ['Ohikoak', 'Guztiak', 'Ez-ohikoak'];
const tabs = ['Konparatu', 'Taula', 'Zuhaitza', 'Galdera-bankua', 'Irudiak'];
const number = (n: number) => n.toFixed(2).replace('.', ',');
const padded = (n: number) => String(n).padStart(2, '0');
const code = (id: string) => id.replace('#','');
const study = '/irudiak/azterketa?irudia=';
const details = [
  'Enuntziatuak bat datoz eta galderaren edukia egiaztatu da. Aukerak alda daitezke.',
  'Beste hitz batzuekin edo beste norabide batean gauza bera eskatzen dute.',
  'Atala bera da, baina egitura, aldea edo eskatutako erlazioa aldatu da.',
  'Ez da antzeko beste kasurik identifikatu hautatutako deialdietan.',
];
type Report = ReturnType<typeof examReport>;
type Entry = Report['items'][number];

function Overview({ report, photos, current, choose }: {
  report: Report; photos: boolean; current: number; choose: (n: number) => void;
}) {
  const [view, switchView] = useState(0);
  const matrix = view === 1;
  const [hover, peek] = useState(0);
  const { cols, counts, total, items } = report;
  const max = Math.max(1,...items.map(r => r.questions.length));
  const names = categories(photos);
  const shown = items[(hover || current)-1];
  const pct = Math.round(100*(total-counts[3])/total);
  const target = rows[shown.topic-1];
  return <section className={s.overview}>
    <div className={s.plot}>
      <div className={s.bar}>
        <h2>{photos ? 'Irudiak' : 'Testa'} <span>· {total} {photos ? 'aipamen' : 'galdera'}</span></h2>
        <div className={s.switcher}>{['Loturak','Deialdiak','Aurrekariak'].map((m,i) =>
          <button key={m} aria-pressed={view === i} onClick={() => switchView(i)}>{m}</button>)}</div>
      </div>
      {view === 2 ? <div className={s.timeline}>
        <p>Deialdi bakoitza aurrekoekin bakarrik alderatuta</p>
        {report.timeline.map((r,i) => <div key={r.index}>
          <b>{short[r.index]}</b>
          {i === 0 ? <span>Lehen lagina · {r.total}</span> :
            <span className={s.stripe}>{r.counts.map((n,k) => n > 0 && <i key={k} data-cat={k} title={names[k]+' · '+n} style={{flex:n}}>{n}</i>)}</span>}
          <strong>{i ? (r.total-r.counts[3])+'/'+r.total : '—'}</strong>
        </div>)}
        <small>Grisez, hautatutako aurreko deialdietan aurrekaririk aurkitu ez zaien kasuak.</small>
      </div> : <>
      <div className={s.chart} data-matrix={matrix} onMouseLeave={() => peek(0)}>
        {matrix && <div className={s.axis}>{cols.map(i => <small key={i}>{short[i]}</small>)}</div>}
        {items.map(r => <button key={r.topic} aria-pressed={current === r.topic} onClick={() => choose(r.topic)}
          onMouseEnter={() => peek(r.topic)} onFocus={() => peek(r.topic)} onBlur={() => peek(0)}
          aria-label={r.topic + '. ' + rows[r.topic-1].title + ' · ' + r.questions.length}>
          {matrix ? <div className={s.blocks}>{r.history.map((n,i) => <i key={i} data-heat={Math.min(3,n)} title={calls[cols[i]]}>{n || '·'}</i>)}</div>
          : <div className={s.stack}>
            <strong>{r.questions.length || '·'}</strong>
            {r.counts.map((n,i) => n > 0 && <i key={i} data-cat={i} style={{height: (n/max)*75+'%'}} />)}
          </div>}
          <span>{r.topic}</span>
        </button>)}
      </div>
      <div className={s.caption}><b>{padded(shown.topic)} · {target.title}</b><span>{shown.hits}/{cols.length} deialdi</span>
        <span>{shown.questions.length} {photos ? 'aipamen' : 'galdera'}</span></div></>}
    </div>
    <div className={s.split}>
      <div className={s.bar}><h2>Antzekotasuna</h2><span>{cols.length} deialdi</span></div>
      <div className={s.ring}>
        <svg viewBox="0 0 100 100" aria-label="Beste deialdi bateko lotura dutenak" role="img">
          {counts.map((n,i) => {
            const start = counts.slice(0,i).reduce((a,b) => a+b,0)/total*100;
            return n > 0 && <circle key={i} cx="50" cy="50" r="42" pathLength="100" fill="none" strokeWidth="11"
              transform="rotate(-90 50 50)" strokeDasharray={Math.max(.15,n/total*100-.6)+' 100'} strokeDashoffset={-start} data-cat={i} />;
          })}
          <text x="50" y="52" textAnchor="middle">{cols.length > 1 ? '%'+pct : '—'}</text>
          <text x="50" y="65" textAnchor="middle">lotuta</text>
        </svg>
        <div>{names.map((name,i) => <div key={i} className={s.key} title={details[i]}><i data-cat={i}/>{name}<b>{counts[i]}</b></div>)}</div>
      </div>
      <p>{cols.length > 1 ? <><b>{report.prior}/{total-report.timeline[0].total}</b> · aurrekaria dutenak, lehen deialdia kenduta.</> : 'Deialdi bakarra dago. Ezin da errepikapena neurtu.'}</p>
      <details><summary>Nola zenbatu da?</summary>
        <p>Grafikoak beste deialdi batekin lotura duten kasuak biltzen ditu, zaharrak eta berriak. Bakoitza behin zenbatzen da, antzekotasun handieneko taldean. Aurrekariak zenbatzean aurreko datak soilik erabili dira.</p>
        <p>{photos ? 'Izenak eta egiturak alderatu dira. Ezin da ziurtatu irudi bera denik.' : 'Enuntziatuen testua eta esanahia alderatu dira. «Zuzena aukeratu» bezalako esaldi orokorretan aukerak ere aztertu dira.'}</p>
        <p>Testuak osatugabeak izan daitezke. Wuolah eta partzialak praktikatzeko erabili dira. Ehunekoa lagin honi dagokio.</p>
      </details>
    </div>
  </section>;
}

function Pairs({ entry, photos }: { entry: Entry; photos: boolean }) {
  const [choice, set] = useState('');
  const [other, compare] = useState('');
  const qs = entry.questions;
  const q = qs.find(t => t.id === choice) ?? [...qs].sort((a,b) => a.category-b.category || b.index-a.index)[0];
  const alt = q?.pairs.find(v => v.id === other) ?? q?.pairs[0];
  if (!q) return <p>Ez dago jasotako galderarik hautaketa honetan. Joan taulara edo zuhaitzera oinarrizko erlazioak lantzeko.</p>;
  const labels = categories(photos);
  return <div>
    <div className={s.chips}>{qs.map(t => <button key={t.id} data-type={t.category} aria-pressed={t.id === q.id}
      title={t.text} onClick={() => {set(t.id); compare('');}}><i data-cat={t.category}/>{code(t.id)}</button>)}</div>
    <div className={s.pair} data-single={!alt}>
      {[q,alt].map((v,i) => v && <section key={v.id}>
        <div className={s.bar}><b>{calls[v.index]} · {code(v.id)}</b>
          {i === 1 && q.pairs.length>1 && <select aria-label="Konparatu beste honekin" value={v.id} onChange={e => compare(e.target.value)}>
            {q.pairs.map(b => <option key={b.id} value={b.id}>{code(b.id)} · {short[b.index]}</option>)}
          </select>}
        </div>
        <h4>{v.original}</h4>
        {v.code ? <Link href={study+v.code}>Irudia landu · {v.code} →</Link> : <p>{v.text}</p>}
      </section>)}
    </div>
    <div className={s.reason}>
      <b><i data-cat={alt?.category ?? 3}/>{labels[alt?.category ?? 3]}</b>
      {alt?.note ?? (alt ? (photos ? alt.label + '. ' + ['Izen bera jaso da. Irudia aldatu egin daiteke.', 'Egitura bera beste une edo ikuspegi batean.', 'Eremu bereko beste egitura bat seinalatu da.'][alt.category] : alt.label + '. ' + details[alt.category]) : details[3])}
    </div>
  </div>;
}

const sections = ['errepasoa','loturak','analisia','proba','gurutzaketak','geziak','ibilbidea','15min','irudiak','pistak','transkripzioak','aurkikuntzak','azterketa-pistak','galderak','berrikusteko','40min'];
const imageSections=[1,4,5];
type ExamPlanProps = {section?:string;group?:string};

export function ExamPlan(props: ExamPlanProps) {
  const router = useRouter();
  return <ExamClassGate onExit={() => router.push('/ikasgela')}>
    <ExamContent {...props} />
  </ExamClassGate>;
}

function ExamContent({section,group}: ExamPlanProps) {
  const { progress, save, temporary } = useExamProgress();
  const [mode, setMode] = useState(Math.max(0,sections.indexOf(section??'')));
  const [gallery, focus] = useState(section==='loturak'?ordered.find(c=>c.id===group)?.id:group);
  function switchMode(i:number, example?:string) {
    const url=new URL(window.location.href);
    url.hash='';
    if(i===0)url.searchParams.delete('atala');
    else url.searchParams.set('atala',sections[i]);
    if(example)url.searchParams.set('multzoa',example);
    else url.searchParams.delete('multzoa');
    window.history.replaceState(null,'',url);
    focus(example);setMode(i);window.scrollTo(0,0);
  }
  const [images, setImages] = useState(false);
  const [filter, setFilter] = useState(0);
  const inTopic=mode===0||mode>=6;
  const linkedTopic=inTopic?rows.find(row=>gallery==='gaia-'+row.topic)?.topic:undefined;
  const selected = linkedTopic ?? rows[(progress.cursor ?? 1)-1]?.topic ?? 1;
  const linkTopic = (n:number)=>{
    const url=new URL(window.location.href);
    url.searchParams.set('multzoa','gaia-'+n);
    window.history.replaceState(null,'',url);
    focus('gaia-'+n);
  };
  const select = (n: number) => {
    if(inTopic)linkTopic(n);
    save({ ...progress, cursor:n });
  };
  const [done, finish] = useState<string[]>([]);
  const [tab, open] = useState(0);
  const report = examReport(images, filter);
  const { cols, items } = report;
  const entry = items[selected-1];
  const active = rows[selected-1];
  const key = (images ? 'p' : 't') + selected;
  const change = (n: number, jump = true) => {
    select(n);
    if (jump) document.getElementById('landu')?.scrollIntoView({ block: 'start' });
  };
  const names = categories(images);
  const analysis = '/irudiak/azterketa/analisia?gaia=' + selected + '&modua=' + (images ? 'irudiak' : 'testa');
  const caution = entry.hits < 2 ? 'Datu gutxi' : entry.counts[0]+entry.counts[1] > 0 ? 'Helburua errepikatu da' : 'Galdera aldatu da';
  const pictureList = active.figures.filter(f => f.exams.length || f.level === 1);
  if(mode===15)return <div className="landing">
    <ExamSprint exit={()=>switchMode(0)} openTopic={n=>{select(n);switchMode(0,'gaia-'+n);}}/>
  </div>;
  if(mode===13||mode===14)return <div className="landing">
    <LandNav current="analisia" examTopic={selected}/>
    <QuestionPage topic={selected} review={mode===14} change={switchMode}/>
  </div>;
  if(mode===0||mode>=7)return <div className="landing">
    {mode===0&&<LandNav current="analisia" examTopic={selected}/>}
    <ExamStudy topic={selected} allHints={mode===12&&!linkedTopic} shortMode={mode===7} photosOnly={mode>=8} classMode={mode>=9?mode:undefined} marks={progress.marks} temporary={temporary}
      select={n=>{select(n);window.scrollTo({top:0,behavior:'instant'});}}
      change={(i,id)=>{save({...progress,cursor:selected});switchMode(i,id);}}
      mark={(n,value)=>save({cursor:n,marks:{...progress.marks,[n]:value}})}/>
  </div>;
  return <div className="landing">
    <LandNav current="analisia" examTopic={selected} />
    <main className={shared.main + ' ' + s.main}>
      <div className={s.top}>
        <div><p className="eyebrow">Anatomia I · 1–22. gaiak</p><h1>Beste batzuk</h1></div>
        <div className={review.mode}>{[0,1,3,2].map(i=><button key={i} aria-pressed={mode===i||(i===1&&imageSections.includes(mode))} onClick={()=>switchMode(i)}>{['Gaiz gai','Irudiak + testa','Analisia','Proba'][i]}</button>)}
          <button aria-pressed={false} onClick={()=>switchMode(15)}>40 min</button></div>
        <div className={s.links}><a href="#gaiak">Gai guztiak ↓</a><Link prefetch={false} href={analysis}>Iturriak eta maiztasunak →</Link><Link prefetch={false} href="/irudiak/azterketa">Irudiak praktikatu →</Link></div>
      </div>
      {imageSections.includes(mode)&&<div className={links.subnav} aria-label="Irudien atalak">
        {imageSections.map((id,i)=><button key={id} aria-pressed={id===mode} onClick={()=>switchMode(id)}>{['Irudiak alderatu','Testa × irudiak','Geziak landu'][i]}</button>)}
      </div>}
      {mode===6&&<p className={s.kicker}>Azken errepasoa · Hautatu ibilbidea</p>}
      {mode===5?<ExamPins initial={gallery} openGroup={id=>switchMode(1,id)} openRow={id=>switchMode(4,id)}
        openTopic={n=>{select(n);switchMode(0);}}/>:mode===4?
        <ExamCross initial={gallery} openGroup={id=>switchMode(1,id)} practice={id=>switchMode(5,id)}/>:
      mode===6 ? <ExamReview practice={()=>switchMode(3,'gaia-'+selected)} openPhoto={id=>switchMode(1,id)} topic={selected} select={select} marks={progress.marks} temporary={temporary}
        mark={(n,value,next)=>{linkTopic(next);save({cursor:next,marks:{...progress.marks,[n]:value}});}}
        photos={()=>{const list=byNumber[selected-1].cards; switchMode(1,(list.find(c=>c.topics[0]===selected)??list[0]).id);}}
        analyse={image=>{setImages(image);setFilter(0);open(0);switchMode(2);}}/> : mode===1?
          <PhotoTrail practice={id=>switchMode(5,id)} cross={id=>switchMode(4,id)} topic={selected} initial={gallery} openTopic={n=>{select(n);switchMode(0);}}/> : mode===3?
          <ExamDrills initial={gallery} openTopic={n=>{select(n);switchMode(0);}} openPhoto={id=>switchMode(1,id)}/> : <>
      <div className={s.tools}>
        <div className={s.switcher}>{['Testa','Irudiak'].map((m,i) =>
          <button key={m} aria-pressed={images === !!i} onClick={() => { setImages(!!i); open(0); }}>{m}</button>)}</div>
        <div className={s.filters}>{formats.map((f,i) => <button key={f} aria-pressed={filter===i} onClick={() => setFilter(i)}>{f}</button>)}</div>
        <span>{cols.map(i => short[i]).join('   ·   ')}</span>
      </div>
      <Overview report={report} photos={images} current={selected} choose={n => change(n,false)} />
      <article className={s.detail} id="landu">
        <div className={s.bar}>
          <div className={s.pager}><button aria-label="Aurreko gaia" disabled={selected===1} onClick={() => change(selected-1)}>←</button>
            <select aria-label="Gaia" value={selected} onChange={e => change(+e.target.value,false)}>
              {rows.map(r => <option key={r.topic} value={r.topic}>{r.topic}. {r.title}</option>)}
            </select>
            <button aria-label="Hurrengo gaia" disabled={selected===22} onClick={() => change(selected+1)}>→</button></div>
          <span>{done.filter(k => k.startsWith(key[0])).length}/22 gai landuta</span>
        </div>
        <div className={s.focus}>
          <div>
            <p className={s.kicker}>{selected}. gaia · {caution}</p>
            <h2>{active.root}</h2>
            <p>{images ? active.photos : tasks[selected-1]}</p>
          </div>
          <div className={s.stats}>
            <div><b>{entry.hits}/{cols.length}</b>deialdi</div>
            <div><b>{entry.questions.length}</b>{images ? 'aipamen' : 'galdera'}</div>
            <div title="Deialdi bakoitzeko batezbestekoa, zeroak barne"><b>{number(entry.mean)}</b>batez beste</div>
            <div title="Batezbestekoarekiko desbideratze absolutuen batezbestekoa"><b>{cols.length>1 ? number(entry.deviation) : '—'}</b>batez besteko desb.</div>
          </div>
        </div>
        <div className={s.tabs}>{tabs.map((t,i) => <button key={i} aria-pressed={i===tab} onClick={() => open(i)}><span>{i+1}</span> {t}</button>)}</div>
        {tab===0 && <>
          <div className={s.breakdown}>{entry.counts.map((n,i) => <span key={i}><i data-cat={i}/>{names[i]} <b>{n}</b></span>)}</div>
          <Pairs key={key+':'+filter} entry={entry} photos={images} />
          <div className={s.notes}>
            <div><b>Deialdi guztiak · {images ? 'irudiak' : 'testa'}</b><p>{images ? active.photos : active.test}</p></div>
            <div><b>{entry.hits < 2 ? 'Lagin txikia · oinarria ziurtatu' : 'Aukerak aldatzen badira'}</b><p>{active.tip}</p></div>
          </div>
        </>}
        {tab===1 && <table className={s.compare}><thead><tr><th>Jatorria</th><th>Lotura</th><th>Emaitza</th></tr></thead>
          <tbody>{active.branches.map((b,i) => <tr key={i}><th>{b.origin}</th><td>{b.link}</td><td>{b.result}</td></tr>)}</tbody>
        </table>}
        {tab===2 && <Tree key={key} row={active} />}
        {tab===3 && <QuestionBank key={selected} topic={selected}/>}
        {tab===4 && <>
          <p>{active.photos}</p>
          <div className={s.figures}>{pictureList.map(f => <Link key={f.code} href={study+f.code}>
            <svg viewBox={f.crop.length===4 ? [f.crop[0]*f.size[0],f.crop[1]*f.size[1],(f.crop[2]-f.crop[0])*f.size[0],(f.crop[3]-f.crop[1])*f.size[1]].join(' ') : '0 0 '+f.size.join(' ')}
              preserveAspectRatio="xMidYMid meet" role="img" aria-label={f.title}>
              <defs><clipPath id={'clip-'+f.code.replace('.','-')}><rect x={f.crop[0]*f.size[0]} y={f.crop[1]*f.size[1]} width={(f.crop[2]-f.crop[0])*f.size[0]} height={(f.crop[3]-f.crop[1])*f.size[1]} /></clipPath></defs>
              <g clipPath={'url(#clip-'+f.code.replace('.','-')+')'}>
                <image href={f.id !== f.page ? '/irudiak-pdf/'+f.page+'.jpg' : '/belortzioak-irudiak/'+f.id+'.webp'} width={f.size[0]} height={f.size[1]} />
              </g>
            </svg>
            <b>{f.code} · {f.title}</b><small>{f.exams.length ? f.exams.join('  /  ') : 'Ikasteko erreferentzia'}</small>
          </Link>)}</div>
          <Link href={study+active.figures[0].code}>{active.figures.length} irudi guztiak landu →</Link>
        </>}
        <div className={s.bottom}><Link href={analysis}>Gaiaren analisi osoa →</Link>
          <button aria-pressed={done.includes(key)} onClick={() => {
            if (done.includes(key)) finish(done.filter(k => k!==key));
            else { finish([...done,key]); if (selected<22) change(selected+1); }
          }}>{done.includes(key) ? '✓ Landuta · desegin' : selected<22 ? 'Badakit · hurrengo gaia →' : 'Badakit ✓'}</button>
        </div>
      </article>
      <section id="gaiak" className={s.all}>
        <div className={s.bar}><h2>Gai guztiak</h2><span>{formats[filter]} · {images ? 'Irudiak' : 'Testa'}</span></div>
        <p>Hautatu gaia xehetasunak ikusteko. Markak saio honetan gordetzen dira.</p>
        <div className={s.breakdown}>{names.map((name,i) => <span key={i}><i data-cat={i}/>{name}</span>)}</div>
        <div className={s.listTitle}><b>Gaia</b><b>Deialdiak</b><b>Loturak</b><b>{images ? 'Irudiak' : 'Galderak'}</b></div>
        {items.map((r,i) => <button key={r.topic} aria-pressed={r.topic===selected} onClick={() => change(r.topic)}>
          <span><b>{padded(r.topic)}</b> {rows[i].title}<small>{images ? rows[i].photos : tasks[i]}</small></span>
          <span>{r.hits}/{cols.length}</span>
          <span className={s.stripe}>{r.counts.map((n,k) => n>0 && <i key={k} data-cat={k} title={names[k]+' · '+n} style={{flex:n}}/>)}</span>
          <b>{r.questions.length}</b>
        </button>)}
      </section>
      </>}
    </main>
  </div>;
}
