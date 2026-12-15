'use client';
import { useState } from 'react';
import { byFamily, type ReviewQuestion } from '@/lib/exam-drills';
import { NoteEvidence } from './ExamNoteEvidence';
import { QuestionStar } from './QuestionStar';
import s from './exam-drills.module.css';

export function ChoiceCard({q,picked,answer}:{q:ReviewQuestion;picked?:number;answer:(value:number)=>void}) {
  const revealed=picked!==undefined;
  const right=picked===q.correct;
  const negative=/oker|gezur|\bez\b|salbu|faltsu/i.test(q.cue);
  return <section className={s.card} aria-label={'Galdera '+q.label}>
    <div className={s.meta}><b>#{q.label}</b><span>{q.adapted?'Moldatua':'Bankuko kopia'}</span><span>{q.topic}. gaia</span></div>
    <h3>{q.cue}</h3>
    <QuestionStar id={'bank:'+q.uid}/>
    <div className={s.options}>
      {q.options.map((o,i)=>{
        const state=!revealed?undefined:i===q.correct?'correct':i===picked?'wrong':'other';
        return <button type="button" key={i} data-state={state} aria-disabled={revealed}
          onClick={()=>{if(!revealed)answer(i);}}>
          <span>{'ABCDE'[i]}</span><span>{o}</span><strong aria-hidden="true">{state==='correct'?'✓':state==='wrong'?'×':''}</strong>
        </button>;
      })}
    </div>
    {revealed&&<div className={s.feedback} data-ok={right} role="status">
      <b>{right?'Ondo!':'Berrikusi'} · {negative?'Hautatu beharreko aukera ':''}{'ABCDE'[q.correct]}{negative?'':' — '+q.options[q.correct]}</b>
      <p>{q.why}</p>
      {q.note&&<small>{q.note}</small>}
      <NoteEvidence key={q.uid} anchors={q.anchors}/>
      <details className={s.evidence}><summary>{q.adapted?'Zein kopiatatik moldatu da?':'Non agertu da?'}</summary>
        <p>{q.source}</p>
        {q.adapted&&<p>Bankuko {q.id}. fitxa · {q.versions.join(', ')}. kopia{q.versions.length>1?'k':''}. Aukerak moldatu dira erantzun bakarra izateko. Ez da agerraldi berria.</p>}
      </details>
    </div>}
  </section>;
}

export function PracticeChoices({items}:{items:ReviewQuestion[]}) {
  const [selected,select]=useState('');
  const [answers,remember]=useState<Record<string,number>>({});
  const q=items.find(item=>item.uid===selected)??items[0];
  if(!q)return null;
  return <div className={s.inline}>
    {items.length>1&&<div className={s.tabs}>{items.map(o=>
      <button key={o.uid} aria-pressed={q.uid===o.uid} onClick={()=>select(o.uid)}>
        {o.label}{o.uid in answers?(answers[o.uid]===o.correct?' ✓':' ×'):''}
      </button>)}</div>}
    <ChoiceCard key={q.uid} q={q} picked={answers[q.uid]} answer={n=>remember({...answers,[q.uid]:n})}/>
    {q.uid in answers&&<div className={s.tabs}>
      <button onClick={()=>remember(Object.fromEntries(Object.entries(answers).filter(([id])=>id!==q.uid)))}>Berriz egin</button>
      {items.some(o=>!(o.uid in answers))&&<button onClick={()=>select(items.find(o=>!(o.uid in answers))!.uid)}>Beste aldaera →</button>}
    </div>}
  </div>;
}
export function FamilyPractice({id,onlyW=false}:{id:number;onlyW?:boolean}){
  const items=byFamily.get(id)?.filter(q=>!onlyW||q.source.includes('Wuolah'))??[];
  if(!items.length)return null;
  return <div className={s.family}>
    <p>{items.length>1?'Galdera bera · '+items.length+' aldaera':'Probatu zeure burua'} · erantzun bakarra</p>
    <PracticeChoices key={String(onlyW)} items={items}/>
    <p>Jatorrizko kopiak ↓</p>
  </div>;
}
