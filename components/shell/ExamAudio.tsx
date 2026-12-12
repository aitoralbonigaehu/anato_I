'use client';
import { useState } from 'react';
import { useClassMaterial, type AudioTopic } from '@/lib/exam-class-context';
import { classFigure, num, stamp, type ClassClue } from '@/lib/exam-class-study';
import { matchNames, moment, passages, photoHistory, searchNotes, type Hint } from '@/lib/exam-audio';
import { asCall } from '@/lib/exam-photos';
import { extracts, finalById, priorMatches } from '@/lib/exam-study';
import { calls } from '@/lib/exam-report';
import type { createEvidence } from '@/lib/exam-evidence-order';
import s from './exam-study.module.css';
import c from './exam-audio.module.css';

type Open=(q:Hint)=>void;
type Props={topic:number;hints:Hint[];open:Open;evidence?:ReturnType<typeof createEvidence>};
export function History({code}:{code:string}){
  const found=photoHistory(code);
  if(!found.length)return <small>Ez dugu irudi honi lotutako aurreko gezirik aurkitu.</small>;
  return <section className={c.history}>
    <span className={s.eyebrow}>Aurreko azterketetan</span>
    {found.map(({row,level})=>{
      const prior=priorMatches('#'+row.id).exact;
      return <div key={row.id}>
        <small>{row.photo.call} · {row.photo.no}　/　{matchNames[level]}</small>
        <b>{row.photo.target}</b>
        {(row.core.length>0||prior.length>0)&&<details className={s.fold}>
          <summary>Lotura zuzenak · {row.core.length} test · {prior.length} partzialeko galdera</summary>
          {row.core.map(id=><p key={id}><strong>{asCall(id)}</strong> · {finalById.get(id)?.text}</p>)}
          {prior.map(q=><p key={q.uid}><strong>{q.paper}</strong> · {q.question}</p>)}
        </details>}
      </div>;
    })}
  </section>;
}

function Excerpt({notes,hints,open,evidence}:{notes:ClassClue[]}&Omit<Props,'topic'>){
  const q=notes[0];
  const rank=evidence?.note(q);
  const photo=hints.find(x=>moment(x)===moment(q));
  return <article className={c.excerpt}>
    <div><small>{stamp(q)}</small><span data-exam={q.tag==='Azterketa'}>{rank?.label??q.tag}</span></div>
    {notes.map(note=><p key={note.study}>{note.study}</p>)}
    {rank&&<small className={c.reason}>{rank.reason}</small>}
    {photo&&<button onClick={()=>open(photo)}>Irudia ikusi · {classFigure(photo.code)?.title} ↗</button>}
    <details className={s.fold}><summary>Irakaslearen hitzak</summary>
      <blockquote>{q.text}</blockquote>
      {notes.map(note=><small key={note.why}>{note.why} </small>)}
    </details>
  </article>;
}

export function AudioNotes({topic,hints,open,evidence}:Props){
  const notes=passages(useClassMaterial().clues,topic);
  const tags=['Guztiak','Azterketa','Ahozkoa','Kontrola','Muga edo ñabardura','Irudiaren arrastoa','Kontzeptua'];
  const [tag,choose]=useState(notes.some(([q])=>q.tag==='Azterketa')?'Azterketa':'Guztiak');
  const [query,search]=useState('');
  const filtered=notes.filter(list=>searchNotes(list,query));
  const results=filtered.filter(list=>tag==='Guztiak'||list.some(q=>q.tag===tag));
  if(evidence)results.sort(([a],[b])=>evidence.compare(a,b));
  return <div className={c.notes}>
    <div className={c.search}>
      <input type="search" aria-label="Bilatu klaseko pasarteetan" placeholder="Bilatu egitura, irudia edo minutua…" value={query} onChange={e=>{search(e.target.value);choose('Guztiak');}}/>
      <select aria-label="Pista mota" value={tag} onChange={e=>choose(e.target.value)}>
        {tags.map(v=>{
          const count=filtered.filter(list=>v==='Guztiak'||list.some(q=>q.tag===v)).length;
          return <option key={v} disabled={!count} value={v}>{v} · {count}</option>;
        })}
      </select>
    </div>
    <p className={s.hint} aria-live="polite">{results.length} pasarte · {results.filter(([q])=>hints.some(h=>moment(h)===moment(q))).length} irudirekin. K11 eta K12 behin bakarrik zenbatu dira.</p>
    {results.map(list=><Excerpt key={moment(list[0])} notes={list} hints={hints} open={open} evidence={evidence}/>)}
    {!results.length&&<button className={s.subtle} onClick={()=>{choose('Guztiak');search('');}}>Bilaketa garbitu</button>}
  </div>;
}

function SignalChart({row,hints,open,evidence}:{row:AudioTopic}&Omit<Props,'topic'>){
  const {clues,topics}=useClassMaterial();
  const [chosen,pick]=useState(0);
  const ordered=evidence?[...row.signals].sort(evidence.compareSignals):row.signals;
  const signal=ordered[chosen];
  const rank=evidence?.signal(signal);
  const notes=passages(clues,row.topic);
  const related=notes.filter(([q])=>signal.moments.includes(moment(q)));
  if(evidence)related.sort(([a],[b])=>evidence.compare(a,b));
  const linked=hints.filter(x=>signal.moments.includes(moment(x)));
  const high=Math.max(...row.signals.map(v=>v.hits),1);
  const [session,start,hits]=signal.peak;
  const parts=extracts.filter(q=>signal.parts.includes(q.uid));
  return <div className={c.data}>
    <h3>{num(row.topic)} · {topics[row.topic-1].title}</h3>
    <p>{topics[row.topic-1].tip}</p>
    <div className={c.chart}>
      <div>
        <small>Zenbat bloketan aipatu da? · {row.blocks} guztira</small>
        {evidence&&<small className={c.legend}>Ordena zantzuen arabera · Barrak aipamenen arabera</small>}
        {ordered.map((v,i)=><button key={v.label} aria-pressed={i===chosen} onClick={()=>pick(i)}>
          <span>{v.label}</span><b>{v.hits}</b>
          <i><i style={{width:100*v.hits/high+'%'}}/></i>
        </button>)}
      </div>
      <section>
        <span className={s.eyebrow}>{rank?.label??'Hautatutako egitura'}</span>
        <h3>{signal.label}</h3>
        {rank&&<small className={c.reason}>{rank.reason}</small>}
        <strong>{signal.hits} / {row.blocks} bloke</strong>
        <small>{signal.sessions.map(k=>'K'+num(k)).join(' · ')}</small>
        <div className={c.peak}>
          <small>{hits>1?'Aipamen gehieneko tartea':'Lehen aipamenaren tartea'}</small>
          <b>K{num(session)} · {num(start)}:00–{num(start+2)}:00</b>
          <small>{hits} bloke bi minutuko tartean</small>
        </div>
        {(signal.tests.length>0||parts.length>0)&&<details key={signal.label} className={s.fold} open>
          <summary>Galderetan · {signal.tests.length} test · {parts.length} partzialeko galdera</summary>
          {signal.tests.map(id=><p key={id}><small>{calls['ABCDEF'.indexOf(id[0])]} · {id.slice(1)}</small>{finalById.get(id)?.text}</p>)}
          {parts.map(q=><p key={q.uid}><small>{q.paper}{q.image?' · Irudia':''}</small>{q.question}</p>)}
        </details>}
        <p>{related.length} pasarte hautatu · {linked.length} irudirekin</p>
        {linked.map(q=><button key={moment(q)} onClick={()=>open(q)}>
          <small>K{num(q.session)} · {q.time} {q.explicit?' · Abisua':''}</small>
          {classFigure(q.code)?.title} ↗
        </button>)}
        {!related.length&&<small>Aipamen hauek transkripzio osoan daude, hautatutako pasarteetatik kanpo.</small>}
      </section>
    </div>
    {related.map(list=><Excerpt key={moment(list[0])} notes={list} hints={hints} open={open} evidence={evidence}/>)}
  </div>;
}
export function AudioSignals({topic,hints,open,evidence}:Props){
  const {signals,topics}=useClassMaterial();
  const [n,set]=useState(topic||hints[0]?.topic||1);
  const row=signals.find(r=>r.topic===n);
  return <>
    <div className={c.heading}>
      {!topic&&<select aria-label="Aipamenak gaika" value={n} onChange={e=>set(+e.target.value)}>
        {signals.map(r=><option key={r.topic} value={r.topic}>{num(r.topic)} · {topics[r.topic-1].title}</option>)}
      </select>}
      <details className={s.fold}><summary>Nola zenbatu da?</summary>
        <p>26 grabazioetako transkripzio osoetan terminoak eta haien aldaerak bilatu ditugu. Bloke berean egitura bat hainbat aldiz aipatzen bada, behin zenbatzen da. K12 K11rekin gainjartzen da eta kanpoan geratu da.</p>
        <p>Barra luzeena gai horretan gehien aipatutako terminoari dagokio. Aipamenak ez dira pantailako minutuak edo azterketan agertzeko probabilitateak. Transkripzioak akatsak izan ditzake.</p>
        <p>Bi minutuko tarte finkoak alderatu ditugu. Berdinketan lehenengoa ageri da. Galderak terminoaren arabera lotu dira, gai bereko enuntziatuetan eta haien laburpenetan bilatuta. Loturak ez du esan nahi galdera bera errepikatu denik.</p>
      </details>
    </div>
    {row?.signals.length?<SignalChart key={n+'-'+!!evidence} row={row} hints={hints} open={open} evidence={evidence}/>:<p>Ez dago gai honetarako zenbaketarik.</p>}
  </>;
}
