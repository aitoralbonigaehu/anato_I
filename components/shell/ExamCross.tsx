'use client';
import { useState } from 'react';
import { short } from '@/lib/exam-report';
import { asCall, photoCalls, testsById } from '@/lib/exam-photos';
import { bridgeSummary, buckets, compareWithin, types, when, type LinkRow } from '@/lib/exam-locations';
import { finalById } from '@/lib/exam-study';
import { NoteEvidence } from './ExamNoteEvidence';
import { PinImage } from './ExamPinImage';
import s from './exam-links.module.css';

const cols='ABCDEF'.split('');
const levels=[...types,'Loturarik gabe'];
const targetLabel=(r:LinkRow)=>r.id==='E7'?'Bentrikulu arteko trenkada':r.photo.target;
type Props={openGroup:(id:string)=>void;practice:(id:string)=>void;initial?:string};
function StudyLink({row,openGroup,practice}:{row:LinkRow}&Props) {
  const {photo,pin}=row;
  return <article className={s.detail} id="xehetasuna">
    <div className={s.secondary}><b>{asCall(row.id)} · {photo.topic}. gaia</b>
      <span>{photo.image?photo.approximate?'Antzeko ikuspegia':'Irudia gordeta':'Izena soilik'}</span></div>
    <h3>{targetLabel(row)}</h3>
    {pin&&<PinImage pin={pin}/>}
    {pin&&<small>Ikasteko gezia · {pin.board.figure.source} {pin.name!==photo.target?' · '+pin.name:''}</small>}
    <p>{row.tip}</p>
    <div className={s.actions}>
      <button onClick={()=>openGroup(row.card.id)}>Irudiak alderatu →</button>
      {pin&&<button className={s.primary} onClick={()=>practice(pin.uid)}>Geziak landu →</button>}
    </div>
    {buckets.map((name,i)=>row[name].length>0&&<div key={name} data-strength={i} className={s.tests}>
      <h4><i/>{types[i]} · {row[name].length}</h4>
      {row[name].map(id=>{
        const item=testsById.get(id)!;
        const answer=finalById.get(id)!;
        return <details key={id}><summary><b>{asCall(id)}</b> {item.text}</summary>
          <p>Jasotako enuntziatua · {item.original||item.text}</p>
          <strong>{answer.answer}</strong>
          <p>{answer.why}</p>
          {answer.note&&<small>{answer.note}</small>}
          <NoteEvidence anchors={answer.anchors}/>
        </details>;
      })}
    </div>)}
    {!buckets.some(name=>row[name].length)&&<small>Aukeratutako testetan ez da loturarik dokumentatu.</small>}
    <a href="#gaiak">Taulara itzuli ↑</a>
  </article>;
}
export function ExamCross({initial,openGroup,practice}:Props){
  const [scope,setScope]=useState(0);
  const [date,setDate]=useState('');
  const [strength,setStrength]=useState(-1);
  const [which,select]=useState(initial||'E14');
  const [order,sort]=useState(false);
  const [query,search]=useState('');
  const all=compareWithin(scope,date);
  const {count,total,testCounts}=bridgeSummary(all);
  const term=query.trim().toLowerCase();
  const matches=all.filter(r=>(strength<0||r.level===strength)&&(!term||
    [r.photo.target,r.card.title,r.tip,r.photo.topic+'. gaia'].join(' ').toLowerCase().includes(term)));
  if(order)matches.sort((a,b)=>a.photo.topic-b.photo.topic||a.id.localeCompare(b.id));
  const row=matches.find(r=>r.id===which)??matches[0];
  const visibleCols=cols.filter(c=>scope===3?'ACDE'.includes(c):scope===4?'BF'.includes(c):true);
  function open(id:string){
    select(id);
    const url=new URL(window.location.href);
    url.searchParams.set('multzoa',id);
    url.hash='';
    window.history.replaceState(null,'',url);
    if(window.innerWidth<=930)document.getElementById('xehetasuna')?.scrollIntoView({block:'start'});
  }
  function clean(){search('');setStrength(-1);}
  return <section className={s.root}>
    <div className={s.crossHeader}>
      <div><b>Testa × irudiak</b><h2>Zer ageri da bietan?</h2></div>
      <div className={s.actions}>
        <select aria-label="Irudien deialdia" value={date} onChange={e=>{setDate(e.target.value);clean();}}>
          <option value="">Irudi guztiak</option>
          {photoCalls.map(c=><option key={c.letter} value={c.letter}>{c.name} · {c.total} aipamen</option>)}
        </select>
        <select aria-label="Alderatzeko testak" value={scope} onChange={e=>{setScope(+e.target.value);clean();}}>
          {when.map((label,i)=><option key={i} value={i}>{label}</option>)}
        </select>
      </div>
    </div>
    <div className={s.readout}>
      <div><strong>{count[0]} <span>/ {total}</span></strong>
        <p>irudi-helburu testean zuzenean galdetuta edo erantzuteko giltzarri.</p></div>
      <div>
        <div className={s.stacked} aria-hidden="true">{count.map((n,i)=>n>0&&<span key={i} style={{flex:n}} data-strength={i}>{n}</span>)}</div>
        <div className={s.legend}>{levels.map((label,i)=>count[i]>0&&<button key={i} aria-pressed={strength===i} data-strength={i}
          onClick={()=>setStrength(strength===i?-1:i)}><i/>{label} · {count[i]}</button>)}</div>
      </div>
    </div>
    <details className={s.guide}>
      <summary>{testCounts[0]} test-galdera lotura zuzenarekin · Nola irakurri zenbakiak?</summary>
      <p>Errenkada bakoitza azterketa bateko irudi-helburu bat da. Irudirik gabeko zerrendak ere sartu dira. Zutabe bakoitza test baten deialdia da. Zenbakiak lotutako test-galderak dira, eta koloreak loturarik estuena adierazten du.</p>
      <p>Berdez, egitura bera enuntziatuan edo erantzunaren gakoan. Urdinez, bestelako aukeretan edo zehaztu gabeko kopian. Okrez, gai horretako beste egitura edo prozesu bat. Errenkada bakoitza mailarik estuenean behin bakarrik zenbatzen da.</p>
      <p>{testCounts[0]} test-galdera desberdin lotu dira zuzenean. Aukerak eta zalantzak ere kontatuz gero, {testCounts[1]}. Hautatutako egituren inguruko kontzeptuak gehituta, {testCounts[2]}. Multzo osoen analisiak lotura zabalagoak ere biltzen ditu.</p>
      <p>O = ohikoa. E = ez-ohikoa. «Aurreko testetan» aukerak irudiaren aurreko deialdiak soilik hartzen ditu. Kopia osatugabeetan agerpenak falta daitezke. Partzialak eta Wuolah-ko kopiak ez dira final berri gisa zenbatu.</p>
    </details>
    <div className={s.matrix}>
      <div id="gaiak" style={{scrollMarginTop:80}}>
        <div className={s.search}>
          <input type="search" value={query} onChange={e=>search(e.target.value)} placeholder="Bilatu egitura edo kontzeptua…" aria-label="Bilatu egituretan"/>
          <button onClick={()=>sort(!order)} aria-pressed={order}>1 → 22</button>
          <button onClick={clean} disabled={strength===-1&&!query}>Denak · {matches.length}</button>
        </div>
        <div className={s.table}>
          <div className={s.tableHead} style={{gridTemplateColumns:'minmax(0,1fr) repeat('+visibleCols.length+',var(--cell))'}}>
            <span>Irudia ↓<br/>Testa →</span>
            {visibleCols.map(c=><b key={c}>{short[cols.indexOf(c)].replace(' ','\n')}</b>)}
          </div>
          {matches.map(r=><button key={r.id} aria-pressed={row===r} onClick={()=>open(r.id)}
            style={{gridTemplateColumns:'minmax(0,1fr) repeat('+visibleCols.length+',var(--cell))'}}>
            <span><small>{asCall(r.id)} · {r.photo.topic}. gaia</small>{targetLabel(r)}</span>
            {visibleCols.map(letter=>{
              const hits=buckets.map(k=>r[k].filter(id=>id.startsWith(letter)));
              const level=hits.findIndex(ids=>ids.length>0);
              return <span key={letter} data-strength={level} aria-label={short[cols.indexOf(letter)]+(level<0?' · loturarik gabe':' · '+levels[level]+' · '+hits.flat().length)}>
                {level<0?'·':hits.flat().length}
              </span>;
            })}
          </button>)}
          {!matches.length&&<p>Ez dago emaitzarik. <button onClick={clean}>Kendu iragazkiak</button></p>}
        </div>
      </div>
      {row&&<StudyLink key={row.id} row={row} openGroup={openGroup} practice={practice}/>}
    </div>
  </section>;
}
