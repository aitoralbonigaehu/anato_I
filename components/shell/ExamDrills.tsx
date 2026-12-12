'use client';
import { useState, useSyncExternalStore } from 'react';
import { studyKey } from '@/lib/study/storage-scope';
import { adapted, allDrills, drillById, familyCount, familyResults, imageDrills, makeDeck, photoLinksFor, topicNames, type ReviewQuestion } from '@/lib/exam-drills';
import { byFamily, originals } from '@/lib/exam-drills';
import { asCall } from '@/lib/exam-photos';
import { pinForPhoto } from '@/lib/exam-locations';
import { ExamPinReview } from './ExamPinReview';
import { ChoiceCard } from './ExamChoice';
import s from './exam-drills.module.css';

type Session={name:string;ids:string[];picks:Record<string,number>;index:number};
type Log={seen:string[];wrong:string[];session?:Session};
const logKey='enbrioatlas:azterketa:proba:v1';
const empty='{"seen":[],"wrong":[]}';
function snapshot(){
  try{return localStorage.getItem(studyKey(logKey))||empty;}catch{return empty;}
}
function subscribe(cb:()=>void){
  window.addEventListener('storage',cb);
  window.addEventListener('exam-practice',cb);
  return ()=>{window.removeEventListener('storage',cb);window.removeEventListener('exam-practice',cb);};
}
function fromIds(ids:string[]){return ids.flatMap(id=>drillById.get(id)??[]);}
function parse(log:string):Log {
  try {
    const {seen,wrong,session}=JSON.parse(log);
    const valid=(list:unknown):list is string[]=>Array.isArray(list)&&list.every(v=>typeof v==='string');
    if(valid(seen)&&valid(wrong)) {
      const current=session&&valid(session.ids)&&session.ids.length&&session.ids.every((id:string)=>drillById.has(id))
        &&Number.isInteger(session.index)&&session.index>=0&&session.index<=session.ids.length&&session.picks;
      return {seen:seen.filter(id=>drillById.has(id)),wrong:wrong.filter(id=>drillById.has(id)),session:current?session:undefined};
    }
  } catch { /* Continue without unusable progress. */ }
  return {seen:[],wrong:[]};
}
const topicDecks=topicNames.map(u=>({...u,items:allDrills.filter(q=>q.topic===u.topic)}));
const modes=[
  {id:'laburra',name:'10 galdera',text:'Lehentasuneko 10 gai, galdera bana.',pool:allDrills,limit:10},
  {id:'luzea',name:'20 galdera',text:'Gaiak nahastuta, zenbakiak errepikatu gabe.',pool:allDrills,limit:20},
  {id:'irudiak',name:'Iruditik testera',text:'Irudi-helburuekin lotutako 10 galdera.',pool:imageDrills,limit:10},
  {id:'aldaerak',name:'Aldaerak',text:familyCount(adapted)+' galdera · '+adapted.length+' ariketa moldatu.',pool:adapted},
];
function jump(){document.getElementById('ariketa')?.scrollIntoView({block:'start'});}
type Props={initial?:string;openTopic:(n:number)=>void;openPhoto:(id:string)=>void};
export function ExamDrills({initial,openTopic,openPhoto}:Props){
  const saved=useSyncExternalStore(subscribe,snapshot,()=>empty);
  const [local,setLocal]=useState<Log>();
  const log=local??parse(saved);
  const session=log.session;
  const [menu,showMenu]=useState(!!initial);
  const items=fromIds(session?.ids??[]);
  const wrong=fromIds(log.wrong);
  const history=fromIds(log.seen);
  const focused=topicDecks.find(u=>initial==='gaia-'+u.topic);
  const [number,lookup]=useState(initial?.match(/^fitxa-(\d+)$/)?.[1]??'');
  const family=byFamily.get(+number);
  const [topic,choose]=useState(focused?.topic??family?.[0]?.topic??14);
  const group=topicDecks[topic-1];
  function save(next:Log) {
    try {
      localStorage.setItem(studyKey(logKey),JSON.stringify(next));
      window.dispatchEvent(new Event('exam-practice'));
      setLocal(undefined);
    } catch {setLocal(next);}
  }
  function start(name:string,pool:ReviewQuestion[],limit?:number){
    const deck=makeDeck(pool,log.seen,limit);
    if(!deck.length)return;
    const url=new URL(window.location.href);
    url.searchParams.delete('multzoa');
    window.history.replaceState(null,'',url);
    save({...log,session:{name,ids:deck.map(q=>q.uid),picks:{},index:0}});
    showMenu(false);
    jump();
  }
  const live=session&&session.index<items.length;
  const score=familyResults(items,session?.picks??{});
  const q=session&&items[session.index];
  const errors=items.filter(o=>session&&o.uid in session.picks&&session.picks[o.uid]!==o.correct);
  const picked=q&&session?.picks[q.uid];
  const linked=q?photoLinksFor(q.id):[];
  const link=linked.find(c=>c.refs.some(id=>pinForPhoto.has(id)));
  const ref=link?.refs.find(id=>pinForPhoto.has(id));
  const pin=ref?pinForPhoto.get(ref):undefined;
  function select(index:number){
    if(!q||!session||picked!==undefined)return;
    const keep=log.wrong.filter(id=>id!==q.uid);
    save({seen:[...new Set([...log.seen,q.uid])],wrong:index===q.correct?keep:[...keep,q.uid],
      session:{...session,picks:{...session.picks,[q.uid]:index}}});
  }
  const mistakeGroups=topicDecks.map(u=>({...u,n:familyCount(errors.filter(o=>o.topic===u.topic))}))
    .filter(u=>u.n).sort((a,b)=>b.n-a.n);
  return <section className={s.practice}>
    <div id="ariketa" className={s.run}>
      {menu||!session?<div className={s.setup}>
        <div>
          <div className={s.meta}><b>Testa · 5 aukera</b><span>{familyCount(allDrills)} fitxa · {allDrills.length} ariketa</span></div>
          <h2>{focused&&group===focused?group.title:'Zenbat egin nahi dituzu?'}</h2>
          {live&&<button className={s.resume} onClick={()=>{showMenu(false);jump();}}>Jarraitu · {session.name} · {session.index+1}/{items.length} →</button>}
          <div className={s.pick}>
            <select aria-label="Probako gaia" value={topic} onChange={e=>choose(+e.target.value)}>
              {topicDecks.map(u=><option key={u.topic} value={u.topic}>{u.topic}. {u.title}</option>)}
            </select>
            <button className={s.action} disabled={!group.items.length} onClick={()=>start(group.title,group.items)}>Hasi · {group.items.length} →</button>
          </div>
          <div className={s.paths}>
            {modes.map(m=><button key={m.id} data-focus={initial===m.id} onClick={()=>start(m.name,m.pool,m.limit)}>
              <b>{m.name} →</b>{m.text}
            </button>)}
          </div>
          <form className={s.lookup} onSubmit={event=>{event.preventDefault();if(family)start('Fitxa '+family[0].label.split('.')[0],family);}}>
            <label htmlFor="fitxa">Bankuko zenbakia</label>
            <input id="fitxa" type="text" inputMode="numeric" maxLength={3} placeholder={'1–'+byFamily.size}
              value={number} onChange={event=>lookup(event.target.value.replace(/\D/g,''))}/>
            <button type="submit" disabled={!family}>{family?'Egin · '+family.length+' →':'Bilatu →'}</button>
          </form>
          {number&&!family&&<small>Idatzi 1etik {byFamily.size}ra arteko zenbakia.</small>}
          <small>{originals.length} ariketak bankuko bost aukerak gordetzen dituzte. Beste {allDrills.length-originals.length} ariketak moldatuta daude. Fitxa bateko aldaerek puntu bakarra balio dute.</small>
          <small>{live?'Beste proba bat hastean, unekoa ordeztuko da. Akatsak gordeko dira.':'Itzuli laburretan egin gabeko aldaerei ematen zaie lehentasuna.'}</small>
        </div>
        <aside className={s.score}>
          <div className={s.meta}><b>Zure errepasoa</b></div>
          <h2>{familyCount(history)} <span>/ {familyCount(allDrills)}</span></h2>
          <p>Galdera landuak, aldaerak behin bakarrik zenbatuta.</p>
          <progress aria-label="Galdera landuak" max={familyCount(allDrills)} value={familyCount(history)}/>
          <button disabled={!wrong.length} onClick={()=>start('Akatsak',wrong)}>Akatsak berriro · {wrong.length} ↻</button>
          <small>{local?'Saio honetan bakarrik gordeta.':'Gailu honetan gordeta.'} Ondo erantzundako aldaerak akatsen zerrendatik irteten dira.</small>
        </aside>
      </div>:q?<div className={s.active}>
        <section>
          <div className={s.ruler}><b>{session.name} · {session.index+1} / {items.length}</b>
            <button onClick={()=>showMenu(true)}>Eten eta gorde</button></div>
          <progress aria-label="Erantzundakoak" max={items.length} value={Object.keys(session.picks).length}/>
          <ChoiceCard key={q.uid} q={q} picked={picked} answer={select}/>
          {picked!==undefined&&pin&&ref&&link&&<ExamPinReview key={'pin-'+q.uid} pin={pin} context={asCall(ref)} hint={link.spot} expanded={session.name==='Iruditik testera'}/>}
          {picked!==undefined&&<div className={s.advance}>
            <button className={s.action} onClick={()=>{save({...log,session:{...session,index:session.index+1}});jump();}}>
              {session.index+1<items.length?'Hurrengoa →':'Emaitzak ikusi →'}
            </button>
          </div>}
        </section>
        <aside className={s.score}>
          <div className={s.meta}><b>Zuzen</b></div>
          <h2>{score.correct} <span>/ {score.total}</span></h2>
          <p>{score.total} galderetatik {score.finished} osatuta. Zenbaki bakoitzeko aldaera guztiak asmatu behar dira.</p>
          <div className={s.dots}>{items.map(o=><i key={o.uid} data-status={o.uid in session.picks?(session.picks[o.uid]===o.correct?'yes':'no'):o===q?'now':''}/>)}</div>
          {picked===undefined?<small>Irakurri enuntziatua osorik. «Okerra» edo «EZ» agertzen bada, bilatu salbuespena.</small>:<>
            <button onClick={()=>openTopic(q.topic)}>{q.topic}. gaia errepasatu →</button>
            {linked.map(c=><button key={c.id} onClick={()=>openPhoto(c.id)}>Irudia · {c.title} →</button>)}
            <small>Proba gordeta dago. Itzuli hona jarraitzeko.</small>
          </>}
        </aside>
      </div>:<div className={s.finish} aria-live="polite">
        <div className={s.meta}><b>{session.name} · emaitzak</b></div>
        <h2>{score.correct} / {score.total} galdera zuzen</h2>
        <p>{items.length-errors.length} / {items.length} ariketa asmatu dituzu. Galdera bakoitzak puntu bakarra du, aldaera guztiak asmatuz gero.</p>
        <div className={s.tabs}>{errors.length>0&&<button className={s.action} onClick={()=>start('Akatsak',errors)}>Akatsak berriro · {errors.length} ↻</button>}
          <button onClick={()=>{showMenu(true);jump();}}>Beste proba bat →</button></div>
        {mistakeGroups.length>0&&<h3>Hasi hemendik</h3>}
        {mistakeGroups.map(u=><button key={u.topic} className={s.missed} onClick={()=>openTopic(u.topic)}>{u.topic}. {u.title} · {u.n} galdera ↗</button>)}
        {errors.map(o=><details key={o.uid} className={s.evidence}>
          <summary>#{o.label} · {o.cue}</summary>
          <ChoiceCard q={o} picked={session.picks[o.uid]} answer={()=>{}}/>
        </details>)}
      </div>}
    </div>
    <div id="gaiak" className={s.gridTitle}><h2>Gaiz gai</h2><p>Lehen zenbakiak landutako galderak adierazten ditu. Bigarrenak gaiko galdera guztiak. Jatorrizko kopiak eta osatu gabeko galderak Galdera-bankuan daude.</p></div>
    <div className={s.grid}>{topicDecks.map(u=>{
      const done=familyCount(u.items.filter(o=>log.seen.includes(o.uid)));
      const total=familyCount(u.items);
      const n=u.items.filter(o=>log.wrong.includes(o.uid)).length;
      return <button key={u.topic} disabled={!total} onClick={()=>start(u.title,u.items)}>
        <span>{String(u.topic).padStart(2,'0')}</span><b>{u.title}</b><span>{done}/{total}</span>
        <progress value={done} max={total||1}/><small>{n?n+' akats · ':''}{u.items.length} ariketa →</small>
      </button>;
    })}</div>
  </section>;
}
