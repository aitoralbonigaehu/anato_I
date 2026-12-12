'use client';
import { useState,useSyncExternalStore } from 'react';
import { studyKey } from '@/lib/study/storage-scope';
import { asCall } from '@/lib/exam-photos';
import { byStudyOrder,createPinDeck,examPins,orderForGroup,pinById,pins,pinSets,platesCount,samePanel,type ExamPin } from '@/lib/exam-locations';
import { PinImage } from './ExamPinImage';
import s from './exam-links.module.css';

type RecordSet=Record<string,'again'|'ok'>;
type Saved={marks:RecordSet;round?:{title:string;ids:string[];index:number}};
const cacheKey='enbrioatlas:azterketa:geziak:v1';
const empty='{"marks":{}}';
function snapshot(){
  try{return localStorage.getItem(studyKey(cacheKey))||empty;}catch{return empty;}
}
function subscribe(cb:()=>void){
  window.addEventListener('storage',cb);
  window.addEventListener('exam-pins',cb);
  return ()=>{window.removeEventListener('storage',cb);window.removeEventListener('exam-pins',cb);};
}
function parse(raw:string):Saved {
  try {
    const value=JSON.parse(raw) as Saved;
    const r=value.round;
    if(value.marks&&typeof value.marks==='object')return {
      marks:value.marks, round:r&&Array.isArray(r.ids)&&r.ids.length&&r.ids.every(id=>pinById.has(id))&&Number.isInteger(r.index)&&r.index>=0&&r.index<=r.ids.length?r:undefined,
    };
  } catch { /* Ignore obsolete formats. */ }
  return {marks:{}};
}
const ids=(qs:ExamPin[])=>qs.map(q=>q.uid);
const first=examPins.filter(p=>p.tier===0);
const secondary=byStudyOrder.filter(p=>!p.refs.length);
const totalRecords=examPins.flatMap(p=>p.refs).length;
const byPlate=(pin:ExamPin)=>[pin,...orderForGroup(pin.board.card.id).filter(p=>p!==pin)];
const jump=()=>document.getElementById('gezia')?.scrollIntoView({block:'start'});
type Props={initial?:string;openGroup:(id:string)=>void;openRow:(id:string)=>void;openTopic:(n:number)=>void};
export function useExamPinMarks(){
  const [temporary,keep]=useState<Saved>();
  const record=useSyncExternalStore(subscribe,snapshot,()=>empty);
  const state=temporary??parse(record);
  function persist(next:Saved){
    try{
      localStorage.setItem(studyKey(cacheKey),JSON.stringify(next));
      window.dispatchEvent(new Event('exam-pins'));
      keep(undefined);
    }catch{keep(next);}
  }
  return {state,persist,temporary:!!temporary};
}
export function ExamPins({initial,openGroup,openRow,openTopic}:Props){
  const {state,persist,temporary}=useExamPinMarks();
  const [target,focus]=useState(initial);
  const from=target?pinById.get(target)??orderForGroup(target)[0]:undefined;
  const [menu,showMenu]=useState(false);
  const [result,reveal]=useState(false);
  const [look,lookAt]=useState('');
  const current=from?{title:'Multzoko geziak',ids:ids(byPlate(from)),index:0}:state.round;
  const now=current?pinById.get(current.ids[current.index]):undefined;
  const nearby=now?samePanel(now):[];
  const card=(result&&nearby.find(p=>p.uid===look))||now;
  const wrong=byStudyOrder.filter(p=>state.marks[p.uid]==='again');
  const seen=Object.keys(state.marks).filter(id=>pinById.has(id)&&state.marks[id]==='ok');
  function write(next:Saved){
    persist(next);
    focus(undefined);
    const url=new URL(window.location.href);
    if(url.searchParams.has('multzoa')){
      url.searchParams.delete('multzoa');
      window.history.replaceState(null,'',url);
    }
  }
  function start(title:string,pool:ExamPin[],n?:number) {
    if(!pool.length)return;
    const picks=n?createPinDeck(pool,n,seen):pool;
    write({...state,round:{title,ids:ids(picks),index:0}});
    lookAt('');reveal(false);showMenu(false);jump();
  }
  function next(mark:'ok'|'again'){
    if(!now||!current)return;
    write({marks:{...state.marks,[now.uid]:mark},round:{...current,index:current.index+1}});
    lookAt('');reveal(false);jump();
  }
  const title=now&&current?current.title+' · '+(current.index+1)+' / '+current.ids.length:'';
  const display=!menu&&now&&current&&card;
  const missed=current?.ids.map(id=>pinById.get(id)!).filter(p=>state.marks[p.uid]==='again')??[];
  const preview=!!from&&!!state.round&&state.round.index<state.round.ids.length;
  return <section className={s.root}>
    <div id="gezia" className={s.stage}>
      {display&&now&&current&&card?<div className={s.pinQuiz}>
        <section>
          <div className={s.secondary}><b>{title}</b><button onClick={()=>{showMenu(true);reveal(false);lookAt('');}}>Ibilbideak</button></div>
          <PinImage pin={card} blind={!result}/>
          <div className={s.secondary}><small>Ikasteko gezia · {now.board.figure.source}</small><small>{now.topic}. gaia</small></div>
        </section>
        <div className={s.answer}>
          {!result?<><b>Esan izena ozen</b><h2>Zer seinalatzen du geziak?</h2>
            <p>Eman egituraren izena. Gero esan nondik datorren edo zer egitura duen ondoan.</p>
            <button className={s.primary} onClick={()=>reveal(true)}>Erantzuna ikusi ↓</button>
            {preview&&<small>Kalifikatzean aurreko ibilbidea ordeztuko da. Markak gordeko dira.</small>}
          </>:<>
            <b>{card===now?'Erantzuna':'Irudi bereko beste egitura bat'}</b>
            <h2 aria-live="polite">{card.name}</h2>
            <div className={s.origins}>
              {card.refs.length?card.refs.map(r=><button key={r.id} onClick={()=>openRow(r.id)}>
                {asCall(r.id)} · {r.image?r.approximate?'antzeko ikuspegia':'irudia gordeta':'zerrenda'} ↗
              </button>):<small>Inguruko egitura · ikasteko proposamena</small>}
            </div>
            <p>{card.links[0]?.tip??card.board.card.near}</p>
            {nearby.length>1&&<div className={s.nearby}>
              <h4>Mugitu gezia</h4>
              <div>{nearby.map((q,i)=><button key={q.uid} onClick={()=>lookAt(q.uid)} aria-pressed={q===card}>
                {q===now?'Hasierakoa':q.refs.length?asCall(q.refs[0].id):'Bestea '+(i+1)}
              </button>)}</div>
            </div>}
            {card!==now&&<small>Kalifikatu hasierako egitura · <b>{now.name}</b></small>}
            <div className={s.actions}><button onClick={()=>next('again')}>Berriro ↻</button>
              <button className={s.primary} onClick={()=>next('ok')}>Badakit ✓</button></div>
            <div className={s.plain}>
              <button onClick={()=>openGroup(now.board.card.id)}>Testarekin lotu →</button>
              <button onClick={()=>openTopic(now.topic)}>{now.topic}. gaia →</button>
            </div>
          </>}
        </div>
      </div>:<>
        <div className={s.crossHeader}>
          <div><b>Irudi-proba · {platesCount} irudi eta {pins.length} kokapen</b>
            <h2>{current&&!now?'Itzulia amaitu duzu':'Gezi bera, beste egitura bat'}</h2></div>
          <div className={s.actions}>
            {current&&now&&<button className={s.primary} onClick={()=>{showMenu(false);jump();}}>Jarraitu · {current.index+1}/{current.ids.length} →</button>}
            <button disabled={!wrong.length} onClick={()=>start('Akatsak',wrong)}>Berriro · {wrong.length} ↻</button>
          </div>
        </div>
        {current&&!now&&<div className={s.complete}><b>{current.ids.length-missed.length} / {current.ids.length} «Badakit» markatuta</b>
          {missed.length>0&&<button onClick={()=>start('Azken akatsak',missed)}>Azken itzuliko {missed.length} berrikusi →</button>}</div>}
        <div className={s.modes}>
          <button onClick={()=>start('Testa eta irudiak',first)}><b>01 · Bietan</b><strong>{first.length}</strong>Testean zuzenean galdetutako egiturak.</button>
          <button onClick={()=>start('Azterketakoak',examPins,15)}><b>02 · Azterketa</b><strong>15</strong>Finaletako helburuak, irudi desberdinetan.</button>
          <button onClick={()=>start('Finaletakoak',examPins)}><b>03 · Guztiak</b><strong>{examPins.length}</strong>Finaletan jasotako {totalRecords} aipamenen kokapenak.</button>
          <button onClick={()=>start('Ingurukoak',secondary,15)}><b>04 · Gezia mugitu</b><strong>15</strong>Inguruko egiturak apunteetatik, ikasteko.</button>
        </div>
        <small>{seen.length} / {pins.length} ikasita · {temporary?'Saio honetan bakarrik':'Gailu honetan gordeta'}. Beste ibilbide bat hastean, ikasitakoen eta zalantzen markak gordetzen dira.</small>
      </>}
    </div>
    <details className={s.guide}><summary>Nondik datoz geziak eta irudiak?</summary>
      <p>Gezi gorriak praktikatzeko jarri dira, apunteetako eta Belortzioetako irudietan. Deialdi bat agertzeak esan nahi du egitura hori jaso zela. Ez du ziurtatzen gezia puntu horretan zegoenik edo marrazki bera erabili zutenik.</p>
      <p>46 aipamenetatik {totalRecords} lotu dira puntu jakin batekin. Korion hostotsuaren bi aipamenek puntu bera dute. «Espinala» eta eremu laringotrakiala ez dira puntu zehatz gisa zenbatu. Kopia zalantzazkoen xehetasunak erantzunarekin batera ageri dira.</p>
      <p>«Badakit» eta «Berriro» aukerak autoebaluaziorako dira. Beste egituretara mugitzean, hasierako geziaren erantzuna bakarrik kalifikatzen da.</p>
    </details>
    <div className={s.groupIntro} id="gaiak"><h2>Irudiak gaiz gai</h2>
      <p>Lehenik, finaletako helburuak. Gero, antzeko ikuspegietan bereizteko beste egitura batzuk.</p></div>
    <div className={s.subjects}>{pinSets.map(u=>{
      const exams=u.items.filter(q=>q.refs.length).length;
      const done=u.items.filter(q=>state.marks[q.uid]==='ok').length;
      return <button key={u.topic} disabled={!u.items.length} onClick={()=>start(u.topic+'. gaia',u.items)}>
        <b>{u.topic}. {u.title}</b><small>{exams?exams+' azterketako · ':''}{u.items.length-exams} ikasteko</small>
        <span>{done}/{u.items.length} →</span>
      </button>;
    })}</div>
  </section>;
}
