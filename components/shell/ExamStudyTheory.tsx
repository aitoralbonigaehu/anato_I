'use client';
import { useState } from 'react';
import { categories, short, calls } from '@/lib/exam-report';
import { finalById, reference, type StudyTopic } from '@/lib/exam-study';
import { photosById } from '@/lib/exam-photos';
import { ExamBoard } from './ExamBoard';
import { NoteEvidence } from './ExamNoteEvidence';
import { rows } from './ExamAnalysis';
import type { Chapter } from './ExamStudyQuestions';
import { num } from './ExamStudyPins';
import review from './exam-review.module.css';
import s from './exam-study.module.css';

export function Drawing({unit:u}:{unit:StudyTopic}){
  const figures=rows[u.topic-1].figures;
  const fig=figures.find(f=>f.code===u.first.figure)??figures[0];
  return <div className={review.review+' '+s.figure}>
    <ExamBoard key={u.topic} topic={u.topic} figure={fig} hidden={false}/>
  </div>;
}

export function Core({unit:u}:{unit:StudyTopic}){
  return <div className={s.core}>
    <h3>{u.first.cue}</h3>
    <ol>{u.first.points.map((text,k)=><li key={k}><span>{num(k+1)}</span>{text}</li>)}</ol>
    <p>{u.theory.core}</p>
  </div>;
}

export function Compare({unit:u}:{unit:StudyTopic}){
  const {theory:t}=u;
  const [blind,hide]=useState(false);
  const [revealed,set]=useState<number[]>([]);
  return <div>
    <div className={s.bar}><h3>{t.heading}</h3>
      <button className={s.subtle} aria-pressed={blind} onClick={()=>{hide(!blind);set([]);}}>{blind?'Taula osoa':'Estali erantzunak'}</button>
    </div>
    <table className={s.comparison}>
      <thead><tr>{t.columns.map(c=><th key={c} scope="col">{c}</th>)}</tr></thead>
      <tbody>{t.rows.map(([a,b,c],i)=><tr key={i}>
        <th scope="row">{a}</th>
        {blind&&!revealed.includes(i)?<td colSpan={2}><button className={s.subtle} onClick={()=>set([...revealed,i])}>Erakutsi +</button></td>:<>
          <td data-field={t.columns[1]}>{b}</td><td data-field={t.columns[2]}>{c}</td></>}
      </tr>)}</tbody>
    </table>
    <p className={s.warning}><b>Kontuz</b> · {t.trap}</p>
    <NoteEvidence anchors={t.anchors}/>
  </div>;
}

const titleOf=(id:string)=>id==='#E7'?'Bentrikulu arteko trenkada':id.startsWith('#')?photosById.get(id.slice(1))?.target:finalById.get(id)?.text;
function Chronology({unit:u}:{unit:StudyTopic}){
  const peaked=Math.max(1,...u.test.history,...u.photos.history);
  return <div className={s.chart}>
    <div><span>Deialdia</span>{short.map((label,k)=><span key={k} title={calls[k]}>{label}</span>)}</div>
    {[u.test.history,[null,null,null,...u.photos.history]].map((history,k)=><div key={k}>
      <b>{k?'Irudiak':'Testa'}</b>
      {history.map((n,j)=><span key={j} data-missing={n===null}>
        {n!==null&&<i style={{opacity:n/peaked*.37}}/>}{n??'—'}
      </span>)}
    </div>)}
    <small>O = Ohikoa · E = Ez-ohikoa · 0 = Aipamenik ez · — = Ez dugu irudi-zerrendarik</small>
  </div>;
}

function Pairs({unit:u}:{unit:StudyTopic}){
  const [mode,pick]=useState(0);
  const photo=mode===1;
  const table=photo?u.photos:u.test;
  const examples=table.questions.flatMap(q=>q.pairs.filter(b=>b.index<q.index).map(b=>({q,b}))).sort((a,b)=>a.b.category-b.b.category);
  const names=categories(photo);
  return <>
    <div className={s.pills}>
      {['Testa','Irudiak','Partzialetatik finalera'].map((m,k)=>
        <button key={m} aria-pressed={mode===k} onClick={()=>pick(k)}>{m}</button>)}
    </div>
    {mode===2?<div>
      <p className={s.hint}>Aurretik egin zirela dakigun partzialak soilik. Helburu bera izateak ez du esan nahi aukerak edo marrazkia berdinak direnik.</p>
      {u.earlier.length===0&&<p>Ez dugu lehenagoko partzial batekin lotura argirik aurkitu.</p>}
      {u.earlier.map(row=><details key={row.id} className={s.fold}>
        <summary>{reference(row.id)} · {titleOf(row.id)}</summary>
        {[row.exact,row.near].map((list,i)=>list.map(q=><p key={q.uid}>
          <b>{i?'Gai-atal bera':'Helburu bera'}</b> · {q.paper} · {q.question}<br/>{q.answer}
        </p>))}
      </details>)}
    </div>:<>
      <p>{photo?rows[u.topic-1].photos:rows[u.topic-1].test}</p>
      {examples.length===0?<p className={s.hint}>Ez dago bi deialdi alderatzeko adina lotura zuzenik. Ikasi taulako bereizketak eta aldatu galderaren noranzkoa.</p>:
      <div>
        {examples.map(({q,b})=><details key={q.id+b.id} className={s.fold}>
          <summary><span className={s.relation} data-grade={b.category}>{names[b.category]}</span> · {short[b.index]} → {short[q.index]} · {b.label}</summary>
          {[b,q].map(t=><div key={t.id} className={s.pair}>
            <small>{reference(t.id)}</small><p>{photo?titleOf(t.id):t.original}</p>
            {!photo&&<strong>{finalById.get(t.id)?.answer}</strong>}
          </div>)}
          <small>{b.note??(photo?'Izena edo ingurua alderatu dugu. Marrazki bera den egiaztatzeko, ireki irudien konparazioa.':'Galderaren helburua alderatu dugu. Aukerak alda daitezke.')}</small>
        </details>)}
      </div>}
    </>}
  </>;
}

export function Patterns({unit:u,change,brief=false}:Chapter&{brief?:boolean}){
  const row=rows[u.topic-1];
  return <div>
    <div className={s.statLine}>
      <span><b>{u.test.hits}/6</b> deialditan testean</span>
      <span><b>{u.photos.hits}/3</b> irudi-zerrendatan</span>
      <span><b>{u.pictures.filter(r=>r.core.length>0).length}</b> irudi testarekin zuzenean lotuta</span>
    </div>
    <Chronology unit={u}/>
    <p className={s.warning}><b>{u.test.hits<2?'Lagin txikia':'Zertan jarri arreta'}</b> · {row.tip}</p>
    {brief?<><p>{row.test}</p><p>{row.photos}</p></>:<>
      <Pairs unit={u}/>
      <div className={s.pills}>
        <button onClick={()=>change(2)}>22 gaiak alderatu →</button>
        <button onClick={()=>u.pictures.length?change(4,u.pictures[0].id):change(1,u.photoGroup)}>Irudiak eta testa →</button>
      </div>
    </>}
  </div>;
}
