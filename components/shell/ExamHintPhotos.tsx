'use client';

import { useRef, useState } from 'react';
import { classFigure, num, stamp } from '@/lib/exam-class-study';
import { hintPhotos } from '@/lib/exam-hint-photos';
import { CourseFigure } from './ExamBoard';
import s from './exam-study.module.css';
import c from './exam-hint-photos.module.css';

export function ExamHintPhotos({topic}:{topic:number}) {
  const hints=topic ? hintPhotos.filter(q=>q.topic===topic) : hintPhotos;
  return <HintReader key={topic} hints={hints}/>;
}

function HintReader({hints}:{hints:typeof hintPhotos}) {
  const [onlyWarnings,filter]=useState(false);
  const [index,select]=useState(0);
  const top=useRef<HTMLDivElement>(null);
  const dialog=useRef<HTMLDialogElement>(null);
  const warnings=hints.filter(q=>q.explicit);
  const list=onlyWarnings ? warnings : hints;
  const current=list[index];
  if(!current)return <p>Ez dago irudi batekin lotutako pistarik gai honetan.</p>;
  const figure=classFigure(current.code)!;
  const art=<CourseFigure figure={figure} blind={false} open={[]} toggle={()=>{}}/>;
  const related=current.code==='20.07'||(current.session===26&&current.time==='07:52');

  function jump(i:number) {
    select(i);
    top.current?.focus({preventScroll:true});
    top.current?.scrollIntoView({block:'start'});
  }

  return <div ref={top} tabIndex={-1} className={c.reader}>
    <div className={c.toolbar}>
      {warnings.length>0&&warnings.length<hints.length&&<button className={c.filter} aria-pressed={onlyWarnings}
        onClick={()=>{select(0);filter(!onlyWarnings);}}>Abisuak soilik · {warnings.length}</button>}
      <div className={c.nav}>
        <button aria-label="Aurreko pista" onClick={()=>select(index-1)} disabled={index===0}>←</button>
        <span>{index+1} / {list.length}</span>
        <button aria-label="Hurrengo pista" onClick={()=>select(index+1)} disabled={index===list.length-1}>→</button>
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
      </div>
    </article>
    <div className={c.index} aria-label="Pisten zerrenda" role="group">
      {list.map((q,i)=><button key={q.session+'-'+q.time+'-'+i} aria-current={index===i?'step':undefined} onClick={()=>jump(i)}>
        <span>{num(q.topic)}</span>
        <b>{classFigure(q.code)?.title}</b>
        <small>{q.explicit?'Abisua · ':''}{q.time}</small>
      </button>)}
    </div>
  </div>;
}
