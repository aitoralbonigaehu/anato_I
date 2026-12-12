'use client';

import { useMemo, useRef, useState } from 'react';
import { classFigure, num, stamp } from '@/lib/exam-class-study';
import { useClassMaterial, useHintPhotos } from '@/lib/exam-class-context';
import { moment, passages, photoHistory, type Hint } from '@/lib/exam-audio';
import { createEvidence } from '@/lib/exam-evidence-order';
import { AudioNotes, AudioSignals, History } from './ExamAudio';
import { Balanced } from './ExamBalanced';
import a from './exam-audio.module.css';
import { CourseFigure } from './ExamBoard';
import s from './exam-study.module.css';
import c from './exam-hint-photos.module.css';

export function ExamHintPhotos({topic}:{topic:number}) {
  const hintPhotos=useHintPhotos();
  const hints=topic ? hintPhotos.filter(q=>q.topic===topic) : hintPhotos;
  return <AudioDesk key={topic} topic={topic} hints={hints}/>;
}

function AudioDesk({topic,hints:original}:{topic:number;hints:Hint[]}){
  const {clues,signals}=useClassMaterial();
  const [evidenceOn,order]=useState(true);
  const evidence=useMemo(()=>createEvidence(clues,signals),[clues,signals]);
  const ranked=evidenceOn?evidence:undefined;
  const hints=useMemo(()=>ranked?[...original].sort(ranked.compare):original,[original,ranked]);
  const [view,setView]=useState(3);
  const [focus,pick]=useState(0);
  const [filter,choose]=useState('all');
  const start=useRef<HTMLDivElement>(null);
  const notes=passages(clues,topic);
  const warnings=notes.filter(list=>list.some(q=>q.tag==='Azterketa')).length;
  const count=signals.filter(r=>!topic||r.topic===topic).reduce((sum,r)=>sum+r.blocks,0);
  function open(q:Hint){
    const position=hints.findIndex(h=>moment(h)===moment(q));
    if(position<0)return;
    choose('all');
    pick(position);
    setView(0);
    start.current?.scrollIntoView({block:'start'});
    start.current?.focus({preventScroll:true});
  }
  return <div ref={start} tabIndex={-1} className={a.desk}>
    <nav className={a.tabs} aria-label="Grabazioen azterketa">
      <button aria-pressed={view===3} onClick={()=>setView(3)}>Hautaketa<small>Bi itzuli</small></button>
      {['Irudiak','Pasarteak','Aipamenak'].map((name,i)=><button key={i} aria-pressed={i===view} onClick={()=>setView(i)}>
        {name}<small>{[hints.length+' pista',warnings?warnings+' abisu':notes.length+' pasarte',count.toLocaleString('eu-ES')+' bloke'][i]}</small>
      </button>)}
    </nav>
    <div hidden={view!==3}><Balanced topic={topic} open={open}/></div>
    {view!==3&&<label className={c.order}>
      Ordenatu
      <select value={evidenceOn?'evidence':'original'} onChange={e=>{
        order(e.target.value==='evidence');pick(0);
      }}>
        <option value="evidence">Azterketako zantzuak ↓</option>
        <option value="original">{view===2?'Aipamen kopurua ↓':'Ohiko ordena'}</option>
      </select>
    </label>}
    <div hidden={view!==0}>{view===0&&<HintReader hints={hints} index={focus} select={pick}
      filter={filter} choose={choose} evidence={ranked}/>}</div>
    <div hidden={view!==1}><AudioNotes topic={topic} hints={hints} open={open} evidence={ranked}/></div>
    <div hidden={view!==2}><AudioSignals topic={topic} hints={hints} open={open} evidence={ranked}/></div>
  </div>;
}

function HintReader({hints,index,select,filter,choose,evidence}:{
  hints:Hint[];index:number;select:(n:number)=>void;filter:string;choose:(v:string)=>void;
  evidence?:ReturnType<typeof createEvidence>;
}) {
  const top=useRef<HTMLDivElement>(null);
  const dialog=useRef<HTMLDialogElement>(null);
  const warnings=hints.filter(q=>q.explicit);
  const linked=hints.filter(q=>photoHistory(q.code).length);
  const list=filter==='warnings'?warnings:filter==='history'?linked:hints;
  const current=list[index];
  if(!current)return <p>Ez dago irudi batekin lotutako pistarik gai honetan.</p>;
  const figure=classFigure(current.code)!;
  const rank=evidence?.note(current);
  const art=<CourseFigure figure={figure} blind={false} open={[]} toggle={()=>{}}/>;
  const related=current.code==='20.07'||(current.session===26&&current.time==='07:52');
  const others=hints.filter(q=>q.code===current.code&&moment(q)!==moment(current));

  function jump(i:number) {
    select(i);
    top.current?.focus({preventScroll:true});
    top.current?.scrollIntoView({block:'start'});
  }

  return <div ref={top} tabIndex={-1} className={c.reader}>
    <div className={c.toolbar}>
      <select aria-label="Irudien iragazkia" className={a.filter} value={filter} onChange={e=>{
        choose(e.target.value);select(0);
      }}>
        <option value="all">Pista guztiak · {hints.length}</option>
        {warnings.length>0&&<option value="warnings">Abisuak · {warnings.length}</option>}
        {linked.length>0&&<option value="history">Aurrekariak · {linked.length}</option>}
      </select>
      <div className={c.nav}>
        <button aria-label="Aurreko pista" onClick={()=>select(index-1)} disabled={index===0}>←</button>
        <span>{index+1} / {list.length}</span>
        <button aria-label="Hurrengo pista" onClick={()=>select(index+1)} disabled={index===list.length-1}>→</button>
      </div>
    </div>
    <article key={moment(current)} className={c.spread} aria-live="polite">
      <div className={c.lead}>
        <span className={s.eyebrow}>{num(current.topic)}. gaia · {rank?rank.label:current.explicit?'Azterketako abisua':current.priority?'Lehentasunezko pista':'Klaseko pista'}</span>
        <h3>{figure.title}</h3>
        <blockquote>«{current.excerpt}»</blockquote>
        <small>{stamp(current)}</small>
        {rank&&<div className={c.reason}>{rank.reason}</div>}
      </div>
      <figure>
        <button className={c.art} aria-label="Irudia handitu" onClick={()=>dialog.current?.showModal()}>
          {art}<span aria-hidden="true">⤢</span>
        </button>
        <figcaption>{related?'Erreferentzia osagarria':'Azalpenetik ondorioztatutako irudia'} · {figure.source}</figcaption>
        {others.length>0&&<div className={a.more}>Irudi honi lotutako beste pasarteak
          {others.map(q=><button key={moment(q)} onClick={()=>{
            choose('all');select(hints.indexOf(q));
            top.current?.scrollIntoView({block:'start'});
          }}>K{num(q.session)} · {q.time} ↗</button>)}
        </div>}
        <dialog ref={dialog} className={c.zoom} aria-label={figure.title}>
          <button className={s.ink} onClick={()=>dialog.current?.close()}>Itxi ×</button>
          {art}
        </dialog>
      </figure>
      <div className={c.task}>
        <span className={s.eyebrow}>Zer ikasi?</span>
        <p>{current.study}</p>
        <details className={s.fold}>
          <summary>Pasarte osoa eta irudiaren lotura</summary>
          <p>{current.text}</p>
          <p><strong>Zergatik irudi hau? </strong>{current.why}</p>
        </details>
        <History code={current.code}/>
      </div>
    </article>
    <div className={c.index} aria-label="Pisten zerrenda" role="group">
      {list.map((q,i)=><button key={q.session+'-'+q.time+'-'+i} aria-current={index===i?'step':undefined} onClick={()=>jump(i)}>
        <span>{evidence?'#'+(i+1):num(q.topic)}</span>
        <b>{evidence&&num(q.topic)+' · '}{classFigure(q.code)?.title}</b>
        <small>{q.explicit?'Abisua · ':''}K{num(q.session)} · {q.time}</small>
      </button>)}
    </div>
  </div>;
}
