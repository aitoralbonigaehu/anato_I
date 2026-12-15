'use client';
import { useState } from 'react';
import { lessons, topicNames } from '@/lib/exam-drills';
import { asCall, testsById, photosById, photographicLinks } from '@/lib/exam-photos';
import { NoteEvidence } from './ExamNoteEvidence';
import s from './exam-drills.module.css';

type Props={topic:number;go:(n:number)=>void;openPhoto:(id:string)=>void;practice:()=>void};
export function ExamKeys({topic,go,openPhoto,practice}:Props) {
  const unit=lessons[topic-1];
  const [unfold,setUnfold]=useState<number[]>([]);
  const all=unfold.length===unit.keys.length;
  const refs=new Set(unit.keys.flatMap(k=>k.exams));
  const tests=[...refs].filter(r=>r[0]!=='#');
  const photos=refs.size-tests.length;
  return <section className={s.keys}>
    <div className={s.keyIntro}>
      <div><h3>{unit.title}</h3><p>{unit.lead}</p></div>
      <div className={s.tabs}>
        <button aria-pressed={all} onClick={()=>setUnfold(all?[]:unit.keys.map((_,i)=>i))}>{all?'Estali dena':'Ireki denak'} · {unit.keys.length}</button>
        <button className={s.action} onClick={practice}>Testa egin →</button>
      </div>
    </div>
    <div className={s.columns}>
      <div className={s.keysList}>
        {unit.keys.map((key,i)=>{
          const open=unfold.includes(i);
          const testIds=key.exams.filter(r=>!r.startsWith('#'));
          const imageIds=key.exams.filter(r=>r.startsWith('#')).map(r=>r.slice(1));
          return <div key={i} className={s.entry}>
            <button aria-expanded={open} onClick={()=>setUnfold(open?unfold.filter(n=>n!==i):[...unfold,i])}>
              <span>{String(i+1).padStart(2,'0')}</span>
              <span>{key.cue}
                {!!key.exams.length&&<small>
                  {testIds.length>0&&<span>{testIds.length} test</span>}
                  {imageIds.length>0&&<span>{imageIds.length} irudi-aipamen</span>}
                </small>}
              </span><b aria-hidden="true">{open?'−':'+'}</b>
            </button>
            {open&&<div className={s.solution}>
              <b>{key.answer}</b><p>{key.why}</p>
              {imageIds.map(id=>{
                const record=photosById.get(id)!;
                const link=photographicLinks.find(c=>c.refs.includes(id))!;
                return <button className={s.toPhoto} key={id} onClick={()=>openPhoto(link.id)}>
                  {asCall(id)} · {record.target} {record.image?'':'(zerrenda)'} ↗
                </button>;
              })}
              {testIds.length>0&&<details className={s.evidence}>
                <summary>Testean nola galdetu dute? · {testIds.length}</summary>
                {testIds.map(id=><p key={id}><b>{asCall(id)}</b> {testsById.get(id)?.original||testsById.get(id)?.text}</p>)}
              </details>}
              <NoteEvidence anchors={key.anchors}/>
            </div>}
          </div>;
        })}
      </div>
      <aside className={s.bridges}>
        <div><h4>Erreparatu honi</h4><p>{unit.trap}</p></div>
        <h4>Beste gai batean</h4>
        {unit.bridges.map(b=><button key={b.to} onClick={()=>go(b.to)}>
          <small>{b.to}. gaia · {topicNames[b.to-1].title} ↗</small><b>{b.label}</b>{b.why}
        </button>)}
        <small>Gako horiekin lotuta · {tests.length} test eta {photos} irudi-aipamen. Galdera bera hainbat gakotan azal daiteke, baita beste gai batzuetan ere.</small>
      </aside>
    </div>
  </section>;
}
