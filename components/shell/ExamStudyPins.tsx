'use client';
import { useRef, useState } from 'react';
import { classSelections } from '@/lib/exam-class-study';
import { pinById } from '@/lib/exam-locations';
import { photoSelections, type PhotoPoint } from '@/lib/exam-priorities';
import { reference, finalById, type StudyTopic } from '@/lib/exam-study';
import { confirmedPair, photosById } from '@/lib/exam-photos';
import { PinImage } from './ExamPinImage';
import { CourseFigure } from './ExamBoard';
import { useExamPinMarks } from './ExamPins';
import { NoteEvidence } from './ExamNoteEvidence';
import { ClassEvidence } from './ExamClassEvidence';
import type { Chapter } from './ExamStudyQuestions';
import s from './exam-study.module.css';
import c from './exam-class-pins.module.css';

export const num=(n:number)=>String(n).padStart(2,'0');
function Sources({item,change}:{item:PhotoPoint;change:Chapter['change']}){
  return <div className={s.sources}>
    {!item.refs.length&&<small>Ikasteko proposamena · Zuzeneko aipamenik gabe</small>}
    {item.refs.map(id=>{
      const photo=id.startsWith('#')&&photosById.get(id.slice(1));
      const q=finalById.get(id);
      return photo?<button key={id} onClick={()=>change(4,photo.id)}>{reference(id)} · {photo.image?photo.approximate?'Antzeko ikuspegia':'Gordeta':'Izena soilik'} ↗</button>:
        q?<details key={id}><summary>{reference(id)} ↓</summary><p>{q.text}</p><b>{q.answer}</b><p>{q.why}</p></details>:null;
    })}
  </div>;
}
function label(p:PhotoPoint){
  if(p.refs.some(id=>['#D1','#D9','#D10','#E7','#F13'].includes(id)))return 'Irudiko eremua · Zehaztu gabe';
  if(p.refs.some(id=>id.startsWith('#')))return p.pin.refs.length?'Irudian galdetua':'Beste irudi batean galdetua';
  return p.refs.length?'Testean galdetua':'Ikasteko proposamena';
}
function Explanation({point:p,change,why}:{point:PhotoPoint;change:Chapter['change'];why?:string}){
  const card=p.pin.board.card;
  const pair=confirmedPair(card);
  const related=pair.some(record=>p.pin.refs.some(r=>r.id===record.id));
  return <div className={s.clue} aria-live="polite">
    <span className={s.tag}>{label(p)}</span>
    <h3>{p.name}</h3>
    {why?<p>{why}</p>:<>
      {p.spot&&<p>{p.spot.find}</p>}
      <p>{p.reason}</p>
    </>}
    {p.spot&&<p className={s.hint}><b>Ez nahastu</b> · {p.spot.distinguish}</p>}
    {p.uid==='14.27-2'&&<small>14.27 marrazkiko errotuluak «gastroduodenala» dio. 3.4 ataleko testuari jarraituz, gibeletik duodenora doana lotailu duodenohepatikoa da.</small>}
    {(!why||p.refs.length>0)&&<Sources item={p} change={change}/>}
    {related&&<details className={s.fold}>
      <summary>{card.group==='same'?'Marrazki bera, beste gezia':'Lamina bera, beste panela'}</summary>
      <p>{card.summary}</p><button className={s.subtle} onClick={()=>change(1,card.id)}>Biak alderatu →</button>
    </details>}
  </div>;
}

export function Priorities({unit:u,change,quick=false,standalone=false,classOnly=false}:Chapter&{quick?:boolean;standalone?:boolean;classOnly?:boolean}){
  const {state,persist,temporary}=useExamPinMarks();
  const classSet=classOnly?classSelections[u.topic-1]:undefined;
  const ranked:typeof photoSelections[number]=classSet??photoSelections[u.topic-1];
  const listRef=useRef<HTMLOListElement>(null);
  const viewerRef=useRef<HTMLDivElement>(null);
  function jump(toList=false){
    if(!classOnly)return;
    requestAnimationFrame(()=>{
      const node=toList?listRef.current:viewerRef.current;
      node?.focus({preventScroll:true});
      node?.scrollIntoView({block:'start'});
    });
  }
  const [short,limit]=useState(quick);
  const [selected,focus]=useState('');
  const [round,begin]=useState<string[]|null>(quick?ranked.points.slice(0,5).map(p=>p.uid):null);
  const [position,set]=useState(0);
  const [revealed,reveal]=useState(false);
  const [hint,guide]=useState(false);
  const [labels,showLabels]=useState(false);
  const pool=short?ranked.points.slice(0,5):ranked.points;
  const plates=ranked.plates.filter(plate=>plate.targets.some(p=>pool.includes(p)));
  const missed=pool.filter(p=>state.marks[p.uid]==='again');
  const done=pool.filter(p=>state.marks[p.uid]==='ok');
  const blind=round!==null;
  const complete=round!==null&&position>=round.length;
  const item=pool.find(p=>p.uid===(round?round[position]:selected))??pool[0];
  const plate=plates.find(p=>p.code===item.pin.board.code)!;
  const targets=plate.targets.filter(p=>pool.includes(p));
  const order=plates.flatMap(p=>p.targets.filter(x=>pool.includes(x)));
  const index=order.indexOf(item);
  const visible=!blind||revealed;
  function reset(){
    reveal(false);guide(false);showLabels(false);
  }
  function choose(id:string){
    focus(id);reset();jump();
  }
  function play(list:PhotoPoint[]|null){
    begin(list?.map(p=>p.uid)??null);set(0);reset();focus(item.uid);jump(!list);
  }
  function grade(value:'ok'|'again'){
    persist({...state,marks:{...state.marks,[item.uid]:value}});
    set(position+1);reset();jump();
  }
  const next=()=>choose(order[(index+1)%order.length].uid);
  const prev=()=>choose(order[(order.length+index-1)%order.length].uid);
  const runAgain=()=>play(missed.length?missed:pool);
  return <div className={s.focused}>
    {!quick&&<div className={s.bar}>
      <div className={s.pills}>
        <button aria-pressed={!blind} onClick={()=>play(null)}>Ikasi</button>
        <button aria-pressed={blind&&!complete} onClick={()=>play(pool)}>Probatu · {pool.length}</button>
        {missed.length>0&&<button onClick={()=>play(missed)}>Berriro · {missed.length}</button>}
      </div>
      {!classOnly&&!blind&&pool.length>0&&ranked.points.length>5&&<div className={s.pills}>
        <button aria-pressed={short} onClick={()=>{limit(true);choose('');}}>Lehenengo 5ak</button>
        <button aria-pressed={!short} onClick={()=>{limit(false);choose('');}}>Hautatuak · {ranked.points.length}</button>
      </div>}
      {!standalone&&<button className={s.subtle} onClick={()=>change(8,'gaia-'+u.topic)}>Irudiak bakarrik ↗</button>}
    </div>}
    {classOnly&&!blind&&<ol ref={listRef} tabIndex={-1} className={c.ranking} aria-label="Irudiak lehentasunaren arabera">
      {plates.map((p,i)=><li key={p.code} data-current={plate===p}>
        <button className={c.thumb} onClick={()=>choose(p.targets[0].uid)} aria-label={(i+1)+'. irudia ireki · '+p.board.figure.title}>
          <span aria-hidden="true"><CourseFigure figure={p.board.figure} pin={p.targets[0].pin} blind open={[]} toggle={()=>{}}/></span>
          <b>{num(i+1)}</b>
        </button>
        <div>
          <div className={c.title}>{p.board.figure.title}</div>
          {p.targets.map(t=><button key={t.uid} className={c.target} aria-pressed={t===item} onClick={()=>choose(t.uid)}>
            <span>{t.name}</span>
            <span aria-label={state.marks[t.uid]==='ok'?'Badakit':state.marks[t.uid]==='again'?'Berriro':undefined}>
              {state.marks[t.uid]==='ok'?'✓':state.marks[t.uid]==='again'?'↻':'↗'}
            </span>
          </button>)}
        </div>
      </li>)}
    </ol>}
    {!classOnly&&!blind&&plates.length>1&&<div className={s.film} aria-label="Hautatutako irudiak">
      {plates.map((p,i)=><button key={p.code} aria-pressed={plate===p} title={p.board.figure.title}
        onClick={()=>choose(p.targets[0].uid)} aria-label={(i+1)+'. irudia · '+p.board.figure.title}>
        <span aria-hidden="true"><CourseFigure figure={p.board.figure} blind={false} open={[]} toggle={()=>{}}/></span>
        <small>{num(i+1)} · {p.targets.filter(x=>pool.includes(x)).length} gezi</small>
      </button>)}
    </div>}
    {complete?<div ref={viewerRef} tabIndex={classOnly?-1:undefined} className={s.completed}>
      <span className={s.eyebrow}>Saioa amaituta</span><h3>{done.length}/{pool.length} · Badakit</h3>
      <p>{missed.length?missed.map(p=>p.name).join(' · '):'Birpasatu duzun irudi bakoitzean, azaldu nola bereizten den ondoko egitura.'}</p>
      <div className={s.pills}><button onClick={runAgain}>{missed.length?'Zailenak errepikatu':'Berriro probatu'}</button>
        <button onClick={()=>play(null)}>Izenekin ikasi</button>
      </div>
    </div>:<div ref={viewerRef} tabIndex={classOnly?-1:undefined} className={classOnly?s.viewer+' '+c.viewer:s.viewer}>
      <div className={s.photo}>
        <div className={s.bar}>
          <b>{blind?'Zer seinalatzen du geziak?':plate.board.figure.title}</b>
          <small>{blind?(position+1)+' / '+round.length:(plates.indexOf(plate)+1)+' / '+plates.length+' irudi'}</small>
        </div>
        <PinImage key={item.uid} pin={item.pin} blind={!visible||!labels}/>
        <div className={s.bar}>
          <small>{visible?'Ikasteko gezia · '+item.pin.board.figure.source:'Esan izena begiratu gabe.'}</small>
          {classOnly?!blind&&<button className={s.subtle} onClick={()=>jump(true)}>Zerrendara ↑</button>:
            visible&&<button className={s.subtle} onClick={()=>showLabels(!labels)}>{labels?'Etiketak estali':'Jatorrizko etiketak'}</button>}
        </div>
        {!blind&&<div className={s.bar}>
          <button className={s.subtle} onClick={prev}>← Aurrekoa</button>
          <small>{index+1} / {order.length} gezi</small>
          <button className={s.subtle} onClick={next}>Hurrengoa →</button>
        </div>}
      </div>
      <div className={s.guide}>
        {!classOnly&&!blind&&<div className={s.priorityList}>
          {targets.map(p=><button key={p.uid} aria-pressed={item===p} onClick={()=>choose(p.uid)}>
            <span>{num(p.index+1)}</span><span>{p.name}</span><span>{state.marks[p.uid]==='ok'?'✓':state.marks[p.uid]==='again'?'↻':'›'}</span>
          </button>)}
        </div>}
        {visible?<Explanation point={item} change={change} why={classSet?.points.find(p=>p.uid===item.uid)?.why}/>:<>
          <span className={s.eyebrow}>Gezia · {position+1}/{round?.length}</span>
          <h3>Zein egitura da?</h3>
          {!classOnly&&item.spot&&<button className={s.subtle} onClick={()=>guide(!hint)}>{hint?'Pista ezkutatu':'Pista bat nahi dut'}</button>}
          {hint&&item.spot&&<p>{item.spot.find}</p>}
        </>}
        {blind?<div className={s.bar}>
          {revealed?<><button className={s.subtle} onClick={()=>grade('again')}>↻ Berriro</button>
            <button className={s.ink} onClick={()=>grade('ok')}>Badakit ✓</button></>:
            <button className={s.ink} onClick={()=>reveal(true)}>Erantzuna ikusi ↓</button>}
        </div>:<button className={s.ink} onClick={()=>play(pool)}>Probatu izenik gabe →</button>}
        {quick&&blind&&<button className={s.subtle} onClick={()=>play(null)}>Izenekin ikasi</button>}
        {classOnly&&visible&&<ClassEvidence key={item.uid} topic={u.topic} code={plate.code} uid={item.uid}/>}
      </div>
    </div>}
    {temporary&&<small>Markak saio honetan bakarrik gordeko dira.</small>}
    {!quick&&!classOnly&&!blind&&<details className={s.fold}>
      <summary>Zergatik irudi hauek?</summary>
      <p>{ranked.rule}</p>
      <p>Azterketako irudiak, gezi batez erraz nahasten diren egiturak eta garapeneko aldaketak lehenetsi ditugu. Testean galdetutakoa zeharkako arrastoa da irudi baterako. Laginak ez du hurrengo deialdia iragartzen.</p>
      {u.topic===14&&<p>Hasierako zerrendak bost helburu digestiboetatik hiru jasotzen zituen. Koledokoa eta kloaka gehitu ditugu. Hodi laringotrakialaren eskualdea arnas-aparatuari dagokio.</p>}
    </details>}
  </div>;
}

export function NewQuestions({unit:u,compact=false}:{unit:StudyTopic;compact?:boolean}){
  const v=u.visual;
  const pin=pinById.get(v.uid)!;
  return <div className={s.newGrid} data-full={compact}>
    <div>
      <span className={s.tag}>Testa · Balizko galdera</span>
      <h3>{u.turn.question}</h3>
      <p>{u.turn.pattern}</p>
      <details className={s.fold}><summary>Erantzuna ikusi</summary>
        <strong>{u.turn.answer}</strong><p>{u.turn.why}</p>
        <NoteEvidence anchors={u.turn.anchors}/>
      </details>
    </div>
    <div>
      <span className={s.tag}>Irudia · Beste gezi bat</span>
      <h3>{v.question}</h3>
      <PinImage pin={pin} blind/>
      <details className={s.fold}><summary>Erantzuna ikusi</summary>
        <strong>{v.answer}</strong><p>{v.why}</p>
        <p className={s.hint}>{v.evidence}</p>
      </details>
    </div>
  </div>;
}
