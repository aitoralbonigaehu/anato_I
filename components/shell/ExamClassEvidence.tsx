'use client';
import { classSelections, stamp, num, panelPassages, relatedPanels, type ClassClue } from '@/lib/exam-class-study';
import { priorMatches, reference, type StudyTopic } from '@/lib/exam-study';
import { bankById, groupNames, linkTypes, photosById } from '@/lib/exam-photos';
import { bridgeSummary, compareWithin } from '@/lib/exam-locations';
import { useClassMaterial } from '@/lib/exam-class-context';
import s from './exam-study.module.css';
import c from './exam-class.module.css';

export function Passage({clue:q}:{clue:ClassClue}) {
  return <div className={c.passage}>
    <span className={s.eyebrow}>{stamp(q)} · {q.tag}</span>
    <blockquote>{q.text}</blockquote>
    <b>{q.study}</b><p>{q.why}</p>
  </div>;
}

export function ClassEvidence({topic,code,uid}:{topic:number;code:string;uid:string}){
  const point=classSelections[topic-1].points.find(x=>x.uid===uid)!;
  const panel=panelPassages(useClassMaterial().clues,topic,code);
  const card=point.pin.board.card;
  const bank=Array.from(new Set(card.links.flatMap(x=>x.bank)));
  const past=Array.from(new Set(point.refs.flatMap(id=>priorMatches(id).exact)));
  return <div>
    {panel.length>0?<details className={s.fold} open>
      <summary>Klaseko loturak ({panel.length})</summary>
      <small>{relatedPanels(topic,code).includes(panel[0].code)?'Kontzeptu bera · Beste irudi bat':'Irudia azalpenetik ondorioztatu da'}</small>
      <Passage clue={panel[0]}/>
      {panel.length>1&&<details className={s.fold}><summary>Beste pasarteak</summary>
        {panel.slice(1).map(q=><Passage key={stamp(q)+q.study} clue={q}/>)}
      </details>}
    </details>:<p className={s.hint}>Ez da marrazki honi zuzenean lotzeko pasarte argirik aurkitu.</p>}
    {past.map(x=><details key={x.uid} className={s.fold}>
      <summary>{x.paper} · Helburu bera</summary><p>{x.question}</p><strong>{x.answer}</strong>
    </details>)}
    {(card.links.length>0||bank.length>0)&&<details className={s.fold}>
      <summary>{card.title} · Testa eta bankua</summary>
      <p className={s.hint}>Irudi multzoaren loturak. Gezi zehatzaren iturriak goian daude.</p>
      {card.links.map((x,i)=><div className={c.context} key={i}>
        <small>{linkTypes[x.kind]} · {x.exams.map(reference).join(' / ')}</small>
        <b>{x.prompt}</b><p>{x.why}</p>
        {x.bank.map(id=><p key={id}><strong>#{id}</strong> {bankById.get(id)?.name}
          {bankById.get(id)?.w.map(w=><small key={w}> · Wuolah {w}</small>)}</p>)}
      </div>)}
    </details>}
  </div>;
}

const summary=bridgeSummary(compareWithin(0));
const advice=[[26,'43:41'],[26,'44:25'],[26,'44:49'],[26,'46:02'],[26,'47:45'],[26,'48:08'],[24,'20:38'],[23,'45:13'],[19,'21:21']] as const;
export function Findings({unit:u}:{unit:StudyTopic}){
  const {clues:classClues,topics:classTopics}=useClassMaterial();
  const keyTips=advice.flatMap(([i,t])=>classClues.filter(q=>q.session===i&&q.time===t));
  const n=u.topic;
  const {tip,series,terms}=classTopics[n-1];
  const cards=[...new Set(u.pictures.map(p=>p.card))];
  const direct=u.pictures.filter(p=>p.core.length);
  const leads=classClues.filter(q=>q.topic===n&&q.session!==12&&q.tag==='Azterketa');
  return <div className={c.findings}>
    <p>{tip}</p>
    <div className={c.metrics}>
      <span><b>{u.pictures.length}</b> irudi-galdera</span>
      <span><b>{u.tests.length}</b> test-galdera</span>
      <span><b>{u.parts.length}</b> partzialeko pasarte</span>
    </div>
    <h3>Klasean zenbat aldiz itzuli dira gai honetara?</h3>
    <p className={s.hint}>Hitz-zati hauek bilatu dira · {terms.split('|').map(v=>v.replaceAll('.',' ')).join(' / ')}</p>
    {series.map(row=>{
      const bins=Array.from({length:Math.ceil(row.seconds/120)},()=>0);
      row.times.forEach(t=>{bins[Math.floor(parseInt(t)/2)]++;});
      return <div key={row.session} className={c.time}>
        <b>K{num(row.session)} · {row.times.length} bloke</b>
        <div className={c.chart}>{bins.map((v,i)=><i key={i} style={{height:(v?Math.min(100,24+v*15):9)+'%'}} data-hit={v>0}
          title={num(i*2)+':00 – '+num(i*2+2)+':00 · '+v}/>)}</div>
        <small>{row.times.length?row.times.join(' · '):'Ez dago aipamenik'}</small>
      </div>;
    })}
    <p className={s.hint}>Barra bakoitzak bi minutu hartzen ditu. Garaierak hitza duten blokeak erakusten ditu. Ez dakigu zenbat denbora egon zen irudia pantailan. K11 eta K12 gainjartzen dira, eta K11 bakarrik zenbatu da.</p>
    {leads.length>0&&<details className={s.fold}><summary>Azterketari buruz esandakoa · {leads.length}</summary>
      {leads.map(q=><Passage clue={q} key={stamp(q)+q.study}/>)}
    </details>}
    <h3>Irudietatik testera</h3>
    <p>{u.pictures.length?u.pictures.length+' irudi-galderetatik '+direct.length+'k lotura zuzena dute test batekin.':'Ez dugu gai honetako gezi dokumentaturik. Klaseko azalpenak eta apunteak dira abiapuntua.'}</p>
    {cards.map(card=><details className={s.fold} key={card.id}><summary>{card.title} · {groupNames[card.group]}</summary>
      <p>{card.summary}</p>
      {u.pictures.filter(row=>row.card===card).map(row=>{
        const ph=photosById.get(row.id)!;
        return <div key={row.id} className={c.context}>
          <small>{reference('#'+row.id)} · {ph.image?ph.approximate?'Antzeko ikuspegia':'Irudia gordeta':'Izena soilik'}</small>
          <b>{ph.target}</b>
          {([['Zuzena',row.core],['Aukeretan',row.option],['Gai-atal bera',row.zone]] as const).map(([label,list])=>
            list.length>0&&<p key={label}>{label} · {list.map(reference).join(' / ')}</p>)}
          <p>{row.tip}</p>
        </div>;
      })}
    </details>)}
    <details className={s.fold}><summary>22 gaiak · Nola aukeratu ditugu irudiak?</summary>
      <p>Lehenetsi ditugu irakaslearen abisu zehatzak, aurreko geziak eta erraz nahasten diren egiturak. Marrazki berean fasea edo gezia aldatzen bada, landu biak. Ordena ikasteko gomendioa da.</p>
      <p>{summary.total} irudi-galdera eta 111 test alderatuta, {summary.count[0]} irudi testeko galdera edo erantzunarekin lotu dira zuzenean, {summary.count[1]} aukerekin edo zalantzazko loturekin eta {summary.count[2]} inguruko kontzeptuekin bakarrik. Wuolah eta partzialak ez dira deialdi gehigarri gisa zenbatu.</p>
      <p>Marrazki bera eta beste gezi bat ageri dira garezurrean, korionean eta garun-besikuletan. Bihotzean, begian, hodi genitaletan eta barearen inguruan orri bereko panelak aldatu dira.</p>
      <p>26 grabazioetako azalpenak eta 26–27ko hautaketaren 16 orriak alderatu ditugu. Azken hori 15–22 gaiei dagokie. 1–14 gaietako irudiak ere ikasi. Ahozkoan begia eta belarria oro har alde batera uzten dira, baina biak hautaketan daude.</p>
    </details>
    <details className={s.fold}><summary>Azken azterketa · Izenak, ahozkoa eta testeko irizpideak</summary>
      {keyTips.map(q=><Passage key={stamp(q)+q.study} clue={q}/>)}
    </details>
  </div>;
}
