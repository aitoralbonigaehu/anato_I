'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { stepMinutes, stepNames, studyTopics } from '@/lib/exam-study';
import { photoSelections } from '@/lib/exam-priorities';
import { classSelections } from '@/lib/exam-class-study';
import type { LocalPassage } from '@/lib/local-class-transcript';
import { ClassTranscript } from './ExamClassTranscript';
import { Findings } from './ExamClassEvidence';
import { ExamHintPhotos } from './ExamHintPhotos';
import { Balanced } from './ExamBalanced';
import { useClassMaterial, useHintCount } from '@/lib/exam-class-context';
import css from './exam-class.module.css';
import { Wordmark } from './LandNav';
import { StudyMenu } from './NavMenu';
import { rows, Tree } from './ExamAnalysis';
import { ExamKeys } from './ExamKeys';
import { Core, Compare, Drawing, Patterns } from './ExamStudyTheory';
import { Questions, Sample, type Chapter } from './ExamStudyQuestions';
import { QuestionLinks, QuestionDesk } from './ExamQuestionDesk';
import { NewQuestions, Priorities, num } from './ExamStudyPins';
import shared from './exam-analysis.module.css';
import s from './exam-study.module.css';

type Mark='again'|'ok';
type Actions={
  topic:number;
  shortMode:boolean;
  photosOnly:boolean;
  classMode?:number;
  allHints?:boolean;
  select:(n:number)=>void;
  change:Chapter['change'];
  marks:Record<number,Mark>;
  mark:(topic:number,m:Mark)=>void;
  temporary:boolean;
};
const anchors=['teoria','galderak','egiturak','ereduak'];
const labels=['Teoria','Galderak','Egiturak','Ereduak'];
const known=(p:Actions)=>Object.values(p.marks).filter(x=>x==='ok').length;
function Picker({actions:p}:{actions:Actions}){
  return <select className={s.picker} aria-label="Gaia hautatu" value={p.allHints?0:p.topic} onChange={e=>+e.target.value?p.select(+e.target.value):p.change(12)}>
    {p.classMode===12&&<option value={0}>Pistak · Gai guztiak</option>}
    {rows.map(r=><option key={r.topic} value={r.topic}>{num(r.topic)} · {r.title} {p.marks[r.topic]==='ok'?'✓':p.marks[r.topic]==='again'?'↻':''}</option>)}
  </select>;
}

function Countdown(){
  const [seconds,remaining]=useState(900);
  const [running,start]=useState(false);
  const end=useRef(0);
  useEffect(()=>{
    if(!running)return;
    const interval=window.setInterval(()=>{
      const now=Math.max(0,Math.ceil((end.current-Date.now())/1000));
      remaining(now);
      if(!now)start(false);
    },250);
    return ()=>window.clearInterval(interval);
  },[running]);
  return <div className={s.clock}>
    <button onClick={()=>{if(!seconds)remaining(900);end.current=Date.now()+(seconds||900)*1000;start(!running);}} aria-label={running?'Tenporizadorea gelditu':'Tenporizadorea hasi'}>
      {running?'Ⅱ':'▶'} {num(Math.floor(seconds/60))}:{num(seconds%60)}
    </button>
    {seconds!==900&&<button aria-label="Denbora berrezarri" onClick={()=>{start(false);remaining(900);}}>↻</button>}
  </div>;
}

function Verdict({actions:p}:{actions:Actions}){
  return <div className={s.verdict}>
    <div><b>Azal dezakezu begiratu gabe?</b>
      <small>{p.temporary?'Saio honetan bakarrik gordeko da.':known(p)+'/22 gai landuta'}</small>
    </div>
    <div className={s.pills}>
      <button onClick={()=>p.mark(p.topic,'again')} aria-pressed={p.marks[p.topic]==='again'}>↻ Berriro</button>
      <button onClick={()=>p.mark(p.topic,'ok')} aria-pressed={p.marks[p.topic]==='ok'}>✓ Badakit</button>
    </div>
  </div>;
}

function Deck({actions:p,chapter:c}:{actions:Actions;chapter:Chapter}){
  const [step,open]=useState(0);
  const {unit:u}=c;
  const row=rows[p.topic-1];
  const last=step===stepNames.length-1;
  function go(k:number){open(k);window.scrollTo({top:0,behavior:'instant'});}
  useEffect(()=>{
    function navigate(e:KeyboardEvent){
      if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.defaultPrevented||document.querySelector('dialog[open]'))return;
      if(e.target instanceof Element&&e.target.closest('input,textarea,select,[contenteditable=true],[role=menu],svg'))return;
      if(e.key==='ArrowRight'&&step<stepNames.length-1){e.preventDefault();go(step+1);}
      if(e.key==='ArrowLeft'&&step>0){e.preventDefault();go(step-1);}
    }
    window.addEventListener('keydown',navigate);
    return ()=>window.removeEventListener('keydown',navigate);
  },[step]);
  const back=()=>p.change(0,'gaia-'+p.topic);
  const target=p.topic===22?'Beste batzuk':'Hurrengo gaia';
  return <div className={s.deck}>
    <header className={s.deckHead}>
      <Link href="/" aria-label="Hasiera"><Wordmark size={19}/></Link>
      <div className={s.deckMenu}><StudyMenu current="hamabost" examTopic={p.topic}/></div>
      <Picker actions={p}/>
      <div className={s.meter}>{step+1} / {stepNames.length}</div>
      <Countdown/>
      <button className={s.closeDeck} onClick={back}>Beste batzuk ↗</button>
      <i style={{width:(step+1)*100/stepNames.length+'%'}}/>
    </header>
    <div className={s.layout}>
      <aside className={s.sidebar}>
        <p>Apunte bisualak</p><b>15 min · {p.topic}. gaia</b>
        {stepNames.map((text,k)=><button key={k} aria-current={k===step?'step':undefined} onClick={()=>go(k)}>
          <span>{num(k+1)}</span><span>{text}</span><small>{stepMinutes[k]}′</small>
        </button>)}
        <button onClick={back}>← Gai osoa</button>
      </aside>
      <main className={s.page+' '+s.slide} key={step}>
        <div className={s.bar}>
          <div className={s.eyebrow}>{num(p.topic)}. gaia · {step?row.title:'Apunte bisualak'} · {stepMinutes[step]} min</div>
          <select className={s.stepSelect} aria-label="Urratsa hautatu" value={step} onChange={e=>go(+e.target.value)}>
            {stepNames.map((name,k)=><option key={k} value={k}>{k+1} · {name}</option>)}
          </select>
        </div>
        <h1>{step?stepNames[step]:row.title}</h1>
        {step===0&&<>
          <Core unit={u}/>
          <p className={s.warning}><b>Gogoratu</b> · {u.first.trap}</p>
          <p className={s.hint}>15 minutu orientagarri. Abiarazi erlojua nahi baduzu. Mugitu ← eta → teklekin edo beheko botoiekin.</p>
        </>}
        {step===1&&<><p className={s.lead}>{u.lesson.lead}</p><Drawing unit={u}/></>}
        {step===2&&<Compare unit={u}/>}
        {step===3&&<div className={shared.main+' '+s.embed}><Tree row={row}/></div>}
        {step===4&&<><QuestionLinks topic={u.topic} change={p.change}/><Sample unit={u}/></>}
        {step===5&&<Priorities {...c} quick/>}
        {step===6&&<><p className={s.hint}>Aurreko galderetan oinarritutako bi ariketa berri.</p><NewQuestions unit={u} compact/></>}
        {step===7&&<>
          <Patterns {...c} brief/>
          <details className={s.fold}><summary>{u.first.cue}</summary>
            {u.first.points.map((line,i)=><p key={i}>{line}</p>)}
          </details>
          <Verdict actions={p}/>
        </>}
      </main>
    </div>
    <footer className={s.foot}>
      <button disabled={!step} onClick={()=>go(step-1)}>← Aurrekoa</button>
      <div>{stepNames.map((name,k)=><button key={k} aria-label={name} title={name} aria-current={step===k?'step':undefined} onClick={()=>go(k)}/>)}</div>
      <button onClick={()=>last?(p.topic<22?p.select(p.topic+1):back()):go(step+1)}>
        {last?target:'Hurrengoa'} →<small>{last?rows[p.topic]?.title:stepNames[step+1]}</small>
      </button>
    </footer>
  </div>;
}

function Index({actions:p}:{actions:Actions}){
  const topicHintCount=useHintCount();
  if(p.classMode===12)return <aside className={s.sidebar}>
    <p>Azterketako pistak</p>
    <button aria-current={p.allHints?'step':undefined} onClick={()=>p.change(12)}><span>✦</span><span>Gai guztiak</span><small>{topicHintCount(0)}</small></button>
    {rows.map(r=><button key={r.topic} aria-current={!p.allHints&&p.topic===r.topic?'step':undefined} onClick={()=>p.select(r.topic)}>
      <span>{num(r.topic)}</span><span>{r.title}</span><small>{topicHintCount(r.topic)}</small>
    </button>)}
  </aside>;
  return <aside className={s.sidebar}>
    <p>{p.classMode?'Klaseko pistak · 1–22':p.photosOnly?'Irudi nagusiak · 1–22':'Beste batzuk · '+known(p)+'/22'}</p>
    {!p.photosOnly&&<button className={s.sprintLink} onClick={()=>p.change(15)}><span>★</span><span>Azterketa aurreko errepasoa</span><small>40 min</small></button>}
    {rows.map(r=><button key={r.topic} aria-current={p.topic===r.topic?'step':undefined} onClick={()=>p.select(r.topic)}>
      <span>{num(r.topic)}</span><span>{r.title}</span><small>{p.photosOnly?(p.classMode?classSelections:photoSelections)[r.topic-1].plates.length:p.marks[r.topic]==='ok'?'✓':p.marks[r.topic]==='again'?'↻':''}</small>
    </button>)}
  </aside>;
}

function Topic({actions:p,chapter:c}:{actions:Actions;chapter:Chapter}){
  const {unit:u}=c;
  const t=p.topic;
  const row=rows[t-1];
  return <main className={s.page}>
    <div className={s.bar}>
      <div className={s.eyebrow}>Beste batzuk · {num(t)}. gaia</div>
      <div className={s.mobilePicker}><Picker actions={p}/></div>
      <div className={s.actions}>
        <details className={s.toolMenu}>
          <summary>Tresnak ⌄</summary>
          <div>
            <button onClick={()=>p.change(15)}>Errepasoa · 40 min</button>
            <button onClick={()=>p.change(6,'gaia-'+t)}>Azken errepasoa</button>
            <button onClick={()=>p.change(3,'gaia-'+t)}>Proba egin</button>
            <button onClick={()=>p.change(1,u.photoGroup)}>Irudiak + testa</button>
            <button onClick={()=>p.change(2)}>Analisia</button>
          </div>
        </details>
        <button className={s.openPhotos} onClick={()=>p.change(8,'gaia-'+t)}>Irudi nagusiak</button>
        <button className={s.ink} onClick={()=>p.change(12)}>Azterketako pistak + irudiak</button>
        <button className={s.openPhotos} onClick={()=>p.change(10,'gaia-'+t)}>Transkripzioak</button>
        <button className={s.ink} onClick={()=>p.change(7,'gaia-'+t)}>Apunte bisualak · 15 min →</button>
      </div>
    </div>
    <h1>{row.title}</h1>
    <QuestionLinks topic={t} change={p.change}/>
    <nav className={s.jumps} aria-label="Gaiaren atalak">
      {labels.map((label,i)=><a key={i} href={'#'+anchors[i]}><span>{num(i+1)}</span> {label}</a>)}
    </nav>
    <section id={anchors[0]} className={s.section}>
      <div className={s.intro}>
        <div><div className={s.eyebrow}>01 · Teoria</div><Core unit={u}/></div>
        <Drawing unit={u}/>
      </div>
      <Compare unit={u}/>
      <details className={s.fold}><summary>Eratorriak · {row.root}</summary>
        <div className={shared.main+' '+s.embed}><Tree row={row}/></div>
      </details>
      <details className={s.fold}><summary>Gehiago landu · {u.lesson.keys.length} gako eta gaien arteko loturak</summary>
        <div className={shared.main+' '+s.embed}><ExamKeys topic={t} go={p.select} practice={()=>p.change(3,'gaia-'+t)} openPhoto={id=>p.change(1,id)}/></div>
      </details>
      <details className={s.fold}><summary>Galdera aldatuz gero · Bi ariketa berri</summary><NewQuestions unit={u}/></details>
    </section>
    <section id={anchors[1]} className={s.section}>
      <div className={s.eyebrow}>02 · Galderak</div><h2>Zer galdetu dute?</h2>
      <QuestionDesk topic={t} change={p.change} embedded/>
      <details className={s.fold}>
        <summary>Galdera-familiak eta irudien arteko loturak</summary>
        <Questions {...c}/>
      </details>
    </section>
    <section id={anchors[2]} className={s.section}>
      <div className={s.eyebrow}>03 · Irudiak · {photoSelections[t-1].points.length} egitura</div>
      <h2>Zer ezagutu behar dut?</h2>
      <div className={css.launch}>
        <button onClick={()=>p.change(9,'gaia-'+t)}>Hautaketa orekatua · Irudiak →</button>
        <button onClick={()=>p.change(10,'gaia-'+t)}>Transkripzioak eta irudiak →</button>
      </div>
      <Priorities {...c}/>
    </section>
    <section id={anchors[3]} className={s.section}>
      <div className={s.eyebrow}>04 · Azterketen analisia</div><h2>Zer errepikatzen da?</h2>
      <Patterns {...c}/>
    </section>
    <Verdict actions={p}/>
    <div className={s.bar}>
      <button className={s.subtle} disabled={t===1} onClick={()=>p.select(t-1)}>← Aurreko gaia</button>
      {t<22?<button className={s.ink} onClick={()=>p.select(t+1)}>{num(t+1)} · {rows[t].title} →</button>:
        <button className={s.ink} onClick={()=>p.change(6,'gaia-'+t)}>Azken errepasoa →</button>}
    </div>
  </main>;
}

function Photos({actions:p,chapter:c}:{actions:Actions;chapter:Chapter}){
  const topicHintCount=useHintCount();
  const {clues:classClues}=useClassMaterial();
  const u=c.unit;
  const t=u.topic;
  const pick=(p.classMode?classSelections:photoSelections)[t-1];
  const [full,setFull]=useState<LocalPassage[]>([]);
  const [practice,setPractice]=useState(false);
  const balanced=p.classMode===9&&!practice;
  const hints=p.classMode===12;
  const scope=p.allHints?0:t;
  return <div className={s.album}>
    <header className={s.deckHead}>
      <Link href="/" aria-label="Hasiera"><Wordmark size={19}/></Link>
      <div className={s.deckMenu}><StudyMenu current={hints?'azterketa-pistak':p.classMode===10?'transkripzioak':p.classMode?'pistak':'irudigakoak'} examTopic={p.topic}/></div>
      <Picker actions={p}/>
      <span className={s.meter}>{hints?topicHintCount(scope)+' pista':balanced?'Hautaketa orekatua':pick.plates.length+' irudi · '+pick.points.length+' gezi'}</span>
      <button className={s.closeDeck} onClick={()=>p.change(0,'gaia-'+t)}>Beste batzuk ↗</button>
    </header>
    <div className={s.layout}>
      <Index actions={p}/>
      {hints?<main className={s.page} key={'hints-'+scope}>
        <h1 className={css.hintHeading}>Azterketako pistak + irudiak</h1>
        <ExamHintPhotos topic={scope}/>
        {!p.allHints&&<div className={css.launch}>
          <button onClick={()=>p.change(12)}>Gai guztietako pistak →</button>
          <button onClick={()=>{setPractice(true);p.change(9,'gaia-'+t);}}>Geziak praktikatu →</button>
        </div>}
      </main>:<main className={s.page} key={t}>
        <div className={s.eyebrow}>{p.classMode?'Klaseko pistak':'Irudi nagusiak'} · {num(t)}. gaia{!balanced&&' · '+pick.plates.length+' irudi'}</div>
        <h1>{rows[t-1].title}</h1>
        <button className={css.hintLink} onClick={()=>p.change(12,'gaia-'+t)}>Azterketako pistak + irudiak · {topicHintCount(t)} →</button>
        {p.classMode?<nav className={css.tabs} aria-label="Klaseko pistak">
          {['Lehentasunak','Transkripzioak','Analisia'].map((name,i)=><button key={name} onClick={()=>p.change(i+9,'gaia-'+t)}
            aria-pressed={p.classMode===i+9}>{name}<small>{[pick.points.length+' gezi',classClues.filter(q=>q.topic===t).length+' ohar','Testa × irudiak'][i]}</small></button>)}
        </nav>:<div className={css.launch}><button onClick={()=>{setPractice(false);p.change(9,'gaia-'+t);}}>Hautaketa orekatua · Klasea eta testa →</button>
          <button onClick={()=>p.change(10,'gaia-'+t)}>Transkripzioak eta irudiak →</button></div>}
        {p.classMode===9&&<div className={s.pills}>
          <button aria-pressed={!practice} onClick={()=>setPractice(false)}>Hautaketa orekatua</button>
          <button aria-pressed={practice} onClick={()=>setPractice(true)}>Geziak praktikatu · {pick.points.length}</button>
        </div>}
        {balanced?<Balanced topic={t}/>:p.classMode===10?<ClassTranscript topic={t} full={full} setFull={setFull}/>:p.classMode===11?<Findings unit={u}/>:
          <Priorities {...c} key={p.classMode??8} standalone classOnly={p.classMode===9}/>}
        <div className={s.bar}>
          <button className={s.subtle} disabled={t===1} onClick={()=>p.select(t-1)}>← Aurreko gaia</button>
          <button className={s.openPhotos} onClick={()=>p.change(7,'gaia-'+t)}>15 min · Gaia errepasatu</button>
          {t<22&&<button className={s.ink} onClick={()=>p.select(t+1)}>Hurrengo gaia →</button>}
        </div>
      </main>}
    </div>
  </div>;
}

export function ExamStudy(p:Actions){
  const chapter={unit:studyTopics[p.topic-1],change:p.change};
  return <div className={s.study}>
    {p.photosOnly?<Photos actions={p} chapter={chapter}/>:p.shortMode?<Deck actions={p} chapter={chapter} key={p.topic}/>:<div className={s.layout}>
      <Index actions={p}/>
      <Topic actions={p} chapter={chapter} key={p.topic}/>
    </div>}
  </div>;
}
