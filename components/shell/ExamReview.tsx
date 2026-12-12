'use client';

import { useState, useSyncExternalStore } from 'react';
import { studyKey } from '@/lib/study/storage-scope';
import items from '@/content/azterketa/first.json';
import { examReport, short } from '@/lib/exam-report';
import { rows, QuestionBank, Tree } from './ExamAnalysis';
import { ExamKeys } from './ExamKeys';
import { ExamBoard } from './ExamBoard';
import s from './exam-review.module.css';

const ordinary = examReport(false,0);
const photoReport = examReport(true,0);
const key = 'enbrioatlas:azterketa:azkena:v1';
type Progress = { cursor?: number; marks: Record<number, 'again'|'ok'> };
const fallback = '{"marks":{}}';
function snapshot() {
  try { return localStorage.getItem(studyKey(key)) || fallback; }
  catch { return fallback; }
}
function subscribe(cb:()=>void) {
  window.addEventListener('storage',cb);
  window.addEventListener('exam-review',cb);
  return ()=>{window.removeEventListener('storage',cb);window.removeEventListener('exam-review',cb);};
}
function parse(raw: string): Progress {
  try {
    const v = JSON.parse(raw);
    if(v?.marks && typeof v.marks==='object') return v;
  } catch { /* Continue without saved progress. */ }
  return {marks:{}};
}
export function useExamProgress() {
  const saved = useSyncExternalStore(subscribe,snapshot,()=>fallback);
  const [temporary, setTemporary] = useState<Progress>();
  const progress = temporary ?? parse(saved);
  function save(next:Progress) {
    try {
      localStorage.setItem(studyKey(key),JSON.stringify(next));
      window.dispatchEvent(new Event('exam-review'));
      setTemporary(undefined);
    } catch { setTemporary(next); }
  }
  return {progress,save,temporary:!!temporary};
}
const padded=(n:number)=>String(n).padStart(2,'0');
const byNumber = [...items].sort((a,b)=>a.topic-b.topic);
const schedule = [6,12,22,0,-1];
const routes = ['6 gai','12 gai','22 gai','1 → 22','Berriro'];
const byTopic = new Map(items.map(item=>[item.topic,item]));
const methods = ['Gakoak','Azterketetan','Eratorriak','Galdera-bankua'];
type Props = { practice:()=>void; openPhoto:(id:string)=>void; topic: number; select: (n:number)=>void; marks: Progress['marks']; mark: (n:number,value:'again'|'ok',next:number)=>void; analyse: (images:boolean)=>void; temporary:boolean; photos:()=>void };
export function ExamReview({practice,openPhoto,topic,select,marks,mark,analyse,temporary,photos}:Props) {
  const [path,route] = useState(2);
  const [recall,hide] = useState(false);
  const [shown,show] = useState(0);
  const [section,view] = useState(0);
  const [complete,finish] = useState(false);
  const [seen,track] = useState<number[]>([]);
  const pending = items.filter(q=>marks[q.topic]==='again');
  const currentPath = path===4 && !pending.length ? 2 : path;
  const order = currentPath===4 ? pending : currentPath===3?byNumber:items.slice(0,schedule[currentPath]);
  const pos = order.findIndex(q=>q.topic===topic);
  const item = byTopic.get(topic) ?? items[0];
  const row = rows[topic-1];
  const figure = row.figures.find(f=>f.code===item.figure) ?? row.figures[0];
  const test = ordinary.items[topic-1];
  const images = photoReport.items[topic-1];
  const covered = recall && shown!==topic;
  const mastered=order.filter(q=>marks[q.topic]==='ok').length;
  function go(n:number, jump=false) {
    finish(false);show(0);select(n);
    if(jump)document.getElementById('orria')?.scrollIntoView({block:'start'});
  }
  function choose(i:number) {
    const list = i===4?pending:i===3?byNumber:items.slice(0,schedule[i]);
    if(!list.length)return;
    route(i); track([]);
    go((i===3 ? list[0] : list.find(q=>marks[q.topic]!=='ok')??list[0]).topic);
  }
  function grade(value:'again'|'ok') {
    const done = [...seen,topic];
    const next = [...order.slice(pos+1),...order.slice(0,pos)].find(q=>!done.includes(q.topic));
    track(done);
    if(!next)finish(true);
    mark(topic,value,next?.topic ?? topic);
    show(0);
    document.getElementById('orria')?.scrollIntoView({block:'start'});
  }
  return <section className={s.review}>
    <div className={s.routes}>
      <div className={s.routeButtons}>{routes.map((label,i)=><button key={i} disabled={i===4&&!pending.length} onClick={()=>choose(i)} aria-pressed={i===currentPath}>{label}{i===4?' · '+pending.length:''}</button>)}</div>
      <span>{temporary?'Saio honetan bakarrik':Object.values(marks).filter(v=>v==='ok').length+' / 22 ikasita'}</span>
    </div>
    <div className={s.track} data-size={order.length} aria-label="Ibilbideko gaiak">
      {order.map((q,i)=><button key={q.topic} aria-label={q.topic+'. gaia · '+q.title} title={q.title} data-mark={marks[q.topic]} aria-current={q.topic===topic?'step':undefined} onClick={()=>go(q.topic)}>{padded(q.topic)}{i===pos&&<i/>}</button>)}
    </div>
    <div id="orria" className={s.sheet}>
      {complete ? <div className={s.finished} aria-live="polite">
        <p className={s.kicker}>Itzulia amaituta</p><h2>{pending.length ? pending.length+' gai berrikusteko' : 'Prest zeure burua probatzeko?'}</h2>
        <p>{Object.values(marks).filter(v=>v==='ok').length} / 22 gai markatu dituzu ikasita. Gorde erantzunak ezkutuan hurrengo itzulian.</p>
        <div className={s.actions}>{pending.length>0&&<button className={s.primary} onClick={()=>{hide(true);choose(4);}}>Zalantzak berriro →</button>}
          <button onClick={()=>{hide(true);choose(path===0?1:2);}}>{path===0?'12 gai':'22 gai'} · erantzunik gabe</button>
          <button onClick={()=>analyse(true)}>Irudien analisia →</button></div>
      </div> : <>
        <div className={s.copy}>
          <div className={s.row}>
            <p className={s.kicker}>{padded(topic)}. gaia · {pos+1}/{order.length}</p>
            <button className={s.recall} onClick={()=>{hide(!recall);show(0);}} aria-pressed={recall}>{recall?'Ikasi':'Neure burua probatu'}</button>
          </div>
          <h2>{item.title}</h2>
          <div className={s.evidence}>
            <button onClick={()=>analyse(false)}><b>{test.hits}/{ordinary.cols.length}</b> ohikotan · {test.questions.length} galdera</button>
            <button onClick={()=>analyse(true)}><b>{images.questions.length}</b> irudi-aipamen ↗</button>
            <button onClick={photos}><b>Lotu irudiekin →</b></button>
          </div>
          <h3>{item.cue}</h3>
          {covered ? <div className={s.think}>
            <p>Azaldu hiru gakoak ozen. Ondoren, identifikatu marrazkiko egiturak.</p>
            <button className={s.primary} onClick={()=>show(topic)}>Erantzuna ikusi ↓</button>
          </div> : <>
            <ol className={s.points}>{item.points.map((p,i)=>{
              const [title,...detail]=p.split(' → ');
              return <li key={i}><span>{i+1}</span><div>{detail.length?<><b>{title}</b> → {detail.join(' → ')}</>:p}</div></li>;
            })}</ol>
            <div className={s.trap}><b>Kontuz</b> {item.trap}</div>
          </>}
          <div className={s.actions}>
            <button aria-label="Aurrekoa" disabled={pos<1} onClick={()=>go(order[pos-1].topic,true)}>←</button>
            {!covered&&<><button onClick={()=>grade('again')}>Berriro {marks[topic]==='again'?'↻':''}</button>
            <button className={s.primary} onClick={()=>grade('ok')}>Badakit {marks[topic]==='ok'?'✓':'→'}</button></>}
            <button aria-label="Hurrengoa" disabled={pos===order.length-1} onClick={()=>go(order[pos+1].topic,true)}>→</button>
          </div>
        </div>
        <ExamBoard key={topic+'-'+covered} topic={topic} figure={figure} hidden={covered}/>
      </>}
    </div>
    <div className={s.sub}>
      <div className={s.nav}>{methods.map((m,i)=><button key={m} aria-pressed={section===i} onClick={()=>view(i)}>{m}</button>)}</div>
      {section===0 ? <ExamKeys key={topic} topic={topic} openPhoto={openPhoto} practice={practice} go={n=>{route(3);track([]);go(n,true);}}/> : section===1 ? <div className={s.facts}>
        <div><h3>Testa · {test.hits < 2?'Lagin txikia':'Ohikoak'}</h3><p>{row.test}</p>
          {test.questions.map(q=><div key={q.id}><b>{short[q.index]} · {q.id}</b> {q.original}</div>)}
        </div>
        <div><h3>Irudietan kokatu</h3><p>{row.photos}</p>
          {images.questions.map(q=><a key={q.id} href={'/irudiak/azterketa?irudia='+q.code}><b>{short[q.index]} · {q.id.slice(1)}</b> {q.text} ↗</a>)}
          <h3>Enuntziatua aldatzen bada</h3><p>{row.tip}</p>
          <button onClick={()=>analyse(false)}>Deialdiak alderatu →</button>
        </div>
      </div>:section===2?<Tree key={topic} row={row}/>:<QuestionBank key={topic} topic={topic}/>}
    </div>
    <section id="gaiak" className={s.index}>
      <div className={s.row}><h2>Gai guztiak</h2><span>{mastered}/{order.length} bide honetan</span></div>
      <p>Zenbakiz ordenatuta. Hasierako ibilbideak errepikatutako kontzeptuak eta irudietan agertutako egiturak lehenesten ditu. Maiztasunak laginari dagozkio.</p>
      <div>{byNumber.map(q=><button key={q.topic} aria-current={q.topic===topic?'true':undefined} onClick={()=>{route(3);track([]);go(q.topic,true);}}>
        <b>{padded(q.topic)}</b> {q.title}<span>{marks[q.topic]==='again'?'↻':marks[q.topic]==='ok'?'✓':'→'}</span>
      </button>)}</div>
    </section>
  </section>;
}
