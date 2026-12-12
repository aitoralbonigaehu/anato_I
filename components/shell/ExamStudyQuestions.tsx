'use client';
import { useState } from 'react';
import { asCall } from '@/lib/exam-photos';
import { finalById, priorMatches, references, type StudyTopic, type WrittenQuestion, type PartialExtract } from '@/lib/exam-study';
import { NoteEvidence } from './ExamNoteEvidence';
import { QuestionBank } from './ExamAnalysis';
import { FamilyPractice } from './ExamChoice';
import { QuestionStar } from './QuestionStar';
import s from './exam-study.module.css';

export type Chapter = { unit:StudyTopic; change:(index:number,id?:string)=>void };
const label=(num:number)=>String(num).padStart(2,'0');
const nameOf=(source:PartialExtract)=>source.paper+(source.image?' · Irudia':'');
function Partial({item:q,num}:{item:PartialExtract;num:number}){
  return <details className={s.question}>
    <summary><span>{label(num)}</span><div><small>{nameOf(q)} · Laburtuta</small>{q.question}</div></summary>
    <div className={s.response}>
      <QuestionStar id={'part:'+q.uid}/>
      <strong>{q.answer}</strong>
      {q.exact.length>0&&<p>Helburu bera · {references(q.exact)}</p>}
      {q.near.length>0&&<p>Gai-atal berean · {references(q.near)}</p>}
      <small>{q.source}</small>
    </div>
  </details>;
}

function Written({item:q,num,expanded=false}:{item:WrittenQuestion;num:number;expanded?:boolean}){
  const [picked,pick]=useState('');
  const [source,select]=useState(q.id);
  const [open,show]=useState(expanded);
  const prior=priorMatches(source);
  const facts=q.group.map(id=>asCall(id));
  const negative=/oker|gezur|ez da|salbu|faltsu/i.test(q.original);
  return <article className={s.question}>
    <button className={s.ask} aria-expanded={open} onClick={()=>show(!open)}>
      <span>{label(num)}</span><span><small>{facts.join('  /  ')}{q.group.length>1?' · '+(q.group.length-1)+' errepikapen':''}{q.incomplete?' · Zati bat falta da':''}</small>{q.text}</span>
    </button>
    {open&&<div className={s.response}>
      <QuestionStar id={'test:'+q.group[0]}/>
      {q.group.length>1&&<div className={s.pills}>{q.group.map(id=><button key={id} aria-pressed={id===source} onClick={()=>{select(id);pick('');}}>{asCall(id)}</button>)}</div>}
      <Attempt key={source} id={source} picked={picked} pick={pick} negative={negative}/>
      {picked&&<>
        {prior.exact.length>0&&<p>Helburu bera lehenago · {prior.exact.map(nameOf).join(' / ')}</p>}
        {prior.near.length>0&&<p>Antzeko gaia lehenago · {prior.near.map(nameOf).join(' / ')}</p>}
        {q.bank.length>0&&<details className={s.fold}><summary>Lotutako bankuko fitxak · {q.bank.join(', ')}</summary>
          {q.bank.map(n=><FamilyPractice key={n} id={n}/>)}
        </details>}
      </>}
    </div>}
  </article>;
}

function Attempt({id,picked,pick,negative}:{id:string;picked:string;pick:(letter:string)=>void;negative:boolean}){
  const q=finalById.get(id)!;
  const fragment=q.options.filter(text=>text!=='—').length<2;
  const single=q.key.length===1&&!fragment;
  return <>
    <p>{q.original||q.text}</p>
    {fragment?<small>Aukera bakarra gorde da. Saiatu erantzuten aukerak ikusi gabe.</small>:
      !single&&<small>{q.key?'Aukera bat baino gehiago dator bat apunteekin.':'Kopia honetan ez dago letra ziurrik.'} Ez da puntuatzen.</small>}
    {(!fragment||picked)&&<div className={s.choices}>
      {q.options.map((text,i)=>{
        const letter='ABCDE'[i];
        const right=!!picked&&q.key.includes(letter);
        const wrong=single&&picked===letter&&!right;
        return <button key={letter} disabled={!!picked||text==='—'||!single} data-result={right?'right':wrong?'wrong':undefined}
          onClick={()=>pick(letter)}>
          <span>{letter}</span><span>{text==='—'?'Ez da jaso':text}</span><b>{right?'✓':wrong?'×':''}</b>
        </button>;
      })}
    </div>}
    {!picked?<button className={s.subtle} onClick={()=>pick('?')}>Erantzuna ikusi ↓</button>:
    <div className={s.solution} role="status">
      <strong>{q.key&&!fragment&&q.key.split('').join(' + ')+' · '}{negative&&single?'Hautatu beharrekoa. ':''}{q.answer}</strong>
      <p>{q.why}</p>
      {q.note&&<small>{q.note}</small>}
      <NoteEvidence anchors={q.anchors}/>
      <button className={s.subtle} onClick={()=>pick('')}>Berriro egin ↻</button>
    </div>}
  </>;
}

export function Sample({unit:u}:{unit:StudyTopic}){
  const [num,set]=useState(0);
  const list=[...u.quick,...u.quickParts];
  const q=list[num];
  return <div>
    <div className={s.pills}>{list.map((v,i)=>
      <button key={i} aria-pressed={num===i} onClick={()=>set(i)}>{i+1}. {'group' in v?asCall(v.id):v.paper}</button>)}</div>
    {!u.tests.length&&<p className={s.hint}>Sei finaletan ez dugu galdera zuzenik aurkitu. Kontroleko galdera eta apunteetako bereizketak landu.</p>}
    {q&&('group' in q?<Written key={q.id} item={q} num={num+1} expanded/>:<Partial key={q.uid} item={q} num={num+1}/>)}
    {num+1<list.length&&<button className={s.subtle} onClick={()=>set(num+1)}>Hurrengo galdera →</button>}
    {u.topic===9&&<FamilyPractice id={39}/>}
  </div>;
}

export function Questions({unit:u,change}:Chapter){
  const [tab,set]=useState(u.tests.length?0:1);
  const labels=['Testa · '+u.tests.length,'Partzialak · '+u.parts.length,'Irudiak · '+u.pictures.length,'Bankua + Wuolah'];
  return <div>
    <div className={s.pills}>{labels.map((v,i)=><button key={i} aria-pressed={i===tab} onClick={()=>set(i)}>{v}</button>)}</div>
    {tab===0&&<>
      <p className={s.hint}>{u.tests.length?u.versions.length+' bertsio. Ireki galdera jasotako aukerak ikusteko. Erantzunak apunteetan oinarrituak dira.':'Ez dugu gai honetako galderarik aurkitu sei finaletan. Ikusi partzialak eta bankua.'}</p>
      {u.versions.map((q,i)=><Written key={q.id} item={q} num={i+1}/>)}
    </>}
    {tab===1&&<>
      <p className={s.hint}>Kontrol eta partzialetako aipamenak, laburtuta. Datarik gabekoak eta bildumak bereizita daude. Ez dira finalen kopuruan sartu.</p>
      {u.parts.map((q,i)=><Partial key={q.uid} item={q} num={i+1}/>)}
    </>}
    {tab===2&&<>
      <p className={s.hint}>{u.pictures.length?'Hiru deialditako erregistroak. Izena bakarrik gorde denean, irudia apunteetakoa da.':'Hiru deialdietan ez dugu gai honetako irudirik jaso. Beheko geziekin praktikatu.'}</p>
      {u.pictures.map((r,i)=><details key={r.id} className={s.question}>
        <summary><span>{label(i+1)}</span><div><small>{asCall(r.id)} · {r.photo.image?r.photo.approximate?'Antzeko ikuspegia':'Irudia gordeta':'Izena soilik'}</small>
          {r.id==='E7'?'Bentrikulu arteko trenkada':r.photo.target}</div></summary>
        <div className={s.response}>
          <QuestionStar id={'photo:'+r.id}/>
          <p>{r.tip}</p>
          {r.core.length>0&&<p>Testean zuzenean · {references(r.core)}</p>}
          <div className={s.pills}><button onClick={()=>change(1,r.card.id)}>Irudiak alderatu →</button>
            {r.pin&&<button onClick={()=>change(5,r.pin!.uid)}>Gezia landu →</button>}
            <button onClick={()=>change(4,r.id)}>Testarekin lotu →</button></div>
        </div>
      </details>)}
    </>}
    {tab===3&&<QuestionBank topic={u.topic}/>}
  </div>;
}
