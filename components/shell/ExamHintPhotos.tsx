'use client';

import { useRef, useState } from 'react';
import { classFigure, num, stamp } from '@/lib/exam-class-study';
import { useClassMaterial, useHintPhotos } from '@/lib/exam-class-context';
import { moment, passages, photoHistory, type Hint } from '@/lib/exam-audio';
import { AudioNotes, AudioSignals, History } from './ExamAudio';
import a from './exam-audio.module.css';
import { CourseFigure } from './ExamBoard';
import s from './exam-study.module.css';
import c from './exam-hint-photos.module.css';

export function ExamHintPhotos({topic}:{topic:number}) {
  const hintPhotos=useHintPhotos();
  const hints=topic ? hintPhotos.filter(q=>q.topic===topic) : hintPhotos;
  return <AudioDesk key={topic} topic={topic} hints={hints}/>;
}

function AudioDesk({topic,hints}:{topic:number;hints:Hint[]}){
  const {clues,signals}=useClassMaterial();
  const [view,setView]=useState(0);
  const [focus,pick]=useState(0);
  const start=useRef<HTMLDivElement>(null);
  const notes=passages(clues,topic);
  const warnings=notes.filter(list=>list.some(q=>q.tag==='Azterketa')).length;
  const count=signals.filter(r=>!topic||r.topic===topic).reduce((sum,r)=>sum+r.blocks,0);
  function open(q:Hint){
    pick(hints.indexOf(q));
    setView(0);
    start.current?.scrollIntoView({block:'start'});
    start.current?.focus({preventScroll:true});
  }
  return <div ref={start} tabIndex={-1} className={a.desk}>
    <nav className={a.tabs} aria-label="Grabazioen azterketa">
      {['Irudiak','Pasarteak','Aipamenak'].map((name,i)=><button key={i} aria-pressed={i===view} onClick={()=>setView(i)}>
        {name}<small>{[hints.length+' pista',warnings?warnings+' abisu':notes.length+' pasarte',count.toLocaleString('eu-ES')+' bloke'][i]}</small>
      </button>)}
    </nav>
    <div hidden={view!==0}>{view===0&&<HintReader hints={hints} initial={focus} remember={pick}/>}</div>
    <div hidden={view!==1}><AudioNotes topic={topic} hints={hints} open={open}/></div>
    <div hidden={view!==2}><AudioSignals topic={topic} hints={hints} open={open}/></div>
  </div>;
}

function HintReader({hints,initial,remember}:{hints:Hint[];initial:number;remember:(n:number)=>void}) {
  const [filter,choose]=useState('all');
  const [index,select]=useState(initial);
  const top=useRef<HTMLDivElement>(null);
  const dialog=useRef<HTMLDialogElement>(null);
  const warnings=hints.filter(q=>q.explicit);
  const linked=hints.filter(q=>photoHistory(q.code).length);
  const list=filter==='warnings'?warnings:filter==='history'?linked:hints;
  const current=list[index];
  if(!current)return <p>Ez dago irudi batekin lotutako pistarik gai honetan.</p>;
  const figure=classFigure(current.code)!;
  const art=<CourseFigure figure={figure} blind={false} open={[]} toggle={()=>{}}/>;
  const related=current.code==='20.07'||(current.session===26&&current.time==='07:52');
  const others=hints.filter(q=>q.code===current.code&&moment(q)!==moment(current));

  function move(i:number){
    remember(hints.indexOf(list[i]));
    select(i);
  }
  function jump(i:number) {
    move(i);
    top.current?.focus({preventScroll:true});
    top.current?.scrollIntoView({block:'start'});
  }

  return <div ref={top} tabIndex={-1} className={c.reader}>
    <div className={c.toolbar}>
      <select aria-label="Irudien iragazkia" className={a.filter} value={filter} onChange={e=>{
        const next=e.target.value;
        choose(next);select(0);remember(hints.indexOf((next==='history'?linked:next==='warnings'?warnings:hints)[0]));
      }}>
        <option value="all">Pista guztiak · {hints.length}</option>
        {warnings.length>0&&<option value="warnings">Abisuak · {warnings.length}</option>}
        {linked.length>0&&<option value="history">Aurrekariak · {linked.length}</option>}
      </select>
      <div className={c.nav}>
        <button aria-label="Aurreko pista" onClick={()=>move(index-1)} disabled={index===0}>←</button>
        <span>{index+1} / {list.length}</span>
        <button aria-label="Hurrengo pista" onClick={()=>move(index+1)} disabled={index===list.length-1}>→</button>
      </div>
    </div>
    <article key={index} className={c.spread} aria-live="polite">
      <div className={c.lead}>
        <span className={s.eyebrow}>{num(current.topic)}. gaia · {current.explicit?'Azterketako abisua':current.priority?'Lehentasunezko pista':'Klaseko pista'}</span>
        <h3>{figure.title}</h3>
        <blockquote>«{current.excerpt}»</blockquote>
        <small>{stamp(current)}</small>
      </div>
      <figure>
        <button className={c.art} aria-label="Irudia handitu" onClick={()=>dialog.current?.showModal()}>
          {art}<span aria-hidden="true">⤢</span>
        </button>
        <figcaption>{related?'Erreferentzia osagarria':'Azalpenetik ondorioztatutako irudia'} · {figure.source}</figcaption>
        {others.length>0&&<div className={a.more}>Irudi honi lotutako beste pasarteak
          {others.map(q=><button key={moment(q)} onClick={()=>{
            const i=hints.indexOf(q);
            choose('all');select(i);remember(i);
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
        <span>{num(q.topic)}</span>
        <b>{classFigure(q.code)?.title}</b>
        <small>{q.explicit?'Abisua · ':''}K{num(q.session)} · {q.time}</small>
      </button>)}
    </div>
  </div>;
}
