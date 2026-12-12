'use client';
import { useRef, useState } from 'react';
import { classCodes, classFigure, num, stamp, type ClassClue } from '@/lib/exam-class-study';
import { useClassMaterial } from '@/lib/exam-class-context';
import { readLocalTranscript, type LocalPassage } from '@/lib/local-class-transcript';
import { CourseFigure } from './ExamBoard';
import c from './exam-class.module.css';
import s from './exam-study.module.css';

type Entry=LocalPassage & {notes:ClassClue[]};
const id=(q:LocalPassage)=>q.session+'-'+q.time;
const normalize=(s:string)=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const sessions=['','','','','','4. gaiaren amaiera eta 5. gaia','','','','','','11. gaia · 39 min','11. gaia · 23 min','','','14. gaia · I','14. gaia · II','','','','','19. gaia · 52 min','19. gaia · 13 min','20. gaia · II','20. gaia · I'];

function Illustrated({entry:q}:{entry:Entry}){
  const dialog=useRef<HTMLDialogElement>(null);
  const code=q.notes.find(x=>x.code)?.code;
  const figure=code&&classFigure(code);
  const art=figure&&<CourseFigure figure={figure} blind={false} open={[]} toggle={()=>{}}/>;
  const approx=code==='20.07'||(q.session===26&&q.time==='07:52');
  return <article className={c.reading}>
    <span className={s.eyebrow}>{stamp(q)}　 /　 {sessions[q.session]||(q.topic+'. gaia')}</span>
    {figure?<figure>
      <button className={c.art} aria-label="Irudia handitu" onClick={()=>dialog.current?.showModal()}>{art}</button>
      <figcaption>{approx?'Erreferentzia osagarria':'Azalpenetik ondorioztatua'} · {figure.source}</figcaption>
      <dialog ref={dialog} className={c.zoom}><button className={s.ink} onClick={()=>dialog.current?.close()}>Itxi ×</button>{art}</dialog>
    </figure>:<small>Pasarte honetarako ez dago irudi zehatzik identifikatuta.</small>}
    <blockquote>{q.text}</blockquote>
    {q.notes.map(note=><div className={c.context} key={note.study}>
      <span className={s.eyebrow}>{note.tag}</span>
      <b>{note.study}</b><p>{note.why}</p>
    </div>)}
  </article>;
}
export function ClassTranscript({topic,full,setFull}:{topic:number;full:LocalPassage[];setFull:(value:LocalPassage[])=>void}){
  const {clues:classClues}=useClassMaterial();
  const notesByStamp=new Map<string,ClassClue[]>();
  for (const q of classClues) {
    const key=id(q);
    notesByStamp.set(key,[...(notesByStamp.get(key)??[]),q]);
  }
  const excerpts=Array.from(notesByStamp.values(),notes=>({...notes[0],notes}));
  const [query,search]=useState('');
  const [filter,choose]=useState(full.length?'Guztiak':'Irudiekin');
  const [all,across]=useState(false);
  const [selected,open]=useState('');
  const [error,warn]=useState('');
  const [recording,setRecording]=useState(0);
  const content=useRef<HTMLDivElement>(null);
  const pool=full.length?full.map(q=>({...q,notes:notesByStamp.get(id(q))??[]})):excerpts;
  const words=normalize(query.trim()).split(/\s+/);
  const scope=pool.filter(x=>all||x.topic===topic);
  const sessionsInScope=Array.from(new Set(scope.map(x=>x.session)));
  const priority=classCodes(topic);
  const list=scope.filter(q=>{
    if(recording&&q.session!==recording)return false;
    if(filter!=='Guztiak'&&!q.notes.some(n=>filter==='Irudiekin'?n.code:filter==='Lehentasuna'?
      (all?classCodes(n.topic):priority).has(n.code):n.tag===filter))return false;
    const value=normalize([stamp(q),q.text,...q.notes.flatMap(n=>[n.study,n.why,n.code,classFigure(n.code)?.title])].join(' '));
    return words.every(w=>value.includes(w));
  });
  const position=Math.max(0,list.findIndex(x=>id(x)===selected));
  const active=list[position];
  function go(x:Entry){
    open(id(x));
    if(matchMedia('(max-width: 760px)').matches)content.current?.scrollIntoView({block:'start'});
  }
  async function load(file:File){
    try{
      const data=await readLocalTranscript(file);
      setFull(data);warn('');choose('Guztiak');search('');open('');setRecording(0);
    }catch(e){warn(e instanceof Error?e.message:'Ezin izan da fitxategia ireki.');}
  }
  return <div>
    <div className={c.tools}>
      <input type="search" aria-label="Bilatu transkripzioetan" value={query} onChange={e=>{open('');search(e.target.value);}} placeholder="Bilatu hitza, kodea edo minutua…"/>
      <select aria-label="Pasarte mota" value={filter} onChange={e=>{choose(e.target.value);open('');}}>
        {['Irudiekin','Lehentasuna','Guztiak','Azterketa','Ahozkoa','Kontrola','Muga edo ñabardura','Kontzeptua'].map(v=><option key={v}>{v}</option>)}
      </select>
      <select aria-label="Grabazioa" value={recording} onChange={e=>{setRecording(+e.target.value);open('');}}>
        <option value="0">Grabazio guztiak</option>
        {sessionsInScope.map(k=><option key={k} value={k}>K{num(k)} · {sessions[k]||scope.find(q=>q.session===k)?.topic+'. gaia'}</option>)}
      </select>
    </div>
    <div className={s.bar}>
      <label><input type="checkbox" checked={all} onChange={e=>{across(e.target.checked);setRecording(0);open('');}}/> 22 gaietan bilatu</label>
      <small aria-live="polite">{list.length} pasarte · {full.length?'Testu osoa':'Hautatutako pasarteak'}</small>
    </div>
    <details className={s.fold}>
      <summary>{full.length?'26 transkripzioak irekita':'26 transkripzio osoak ireki'}</summary>
      <p>{excerpts.length} pasarte hautatu ditugu. Klase osoak irakurtzeko, ireki «Anatomia I - EnbrioAtlas - 26 transkripzioak.json». Zure gailuan soilik irakurriko da. Fitxa ixtean edo berritzean berriz hautatu beharko duzu.</p>
      {full.length?<button className={s.subtle} onClick={()=>{setFull([]);open('');}}>Testu osoa itxi</button>:
        <input aria-label="Transkripzioen JSON fitxategia" type="file" accept=".json" onChange={e=>{const file=e.target.files?.[0];if(file)void load(file);e.target.value='';}}/>}
      {error&&<p role="alert">{error}</p>}
    </details>
    {active?<div className={c.reader}>
      <div className={c.entries} aria-label="Pasarteak">
        {list.map(q=><button key={id(q)} aria-current={q===active?'step':undefined} onClick={()=>go(q)}>
          <small>K{num(q.session)}　{q.time}　{q.notes[0]?.tag}</small>
          <span>{classFigure(q.notes[0]?.code)?.title||q.notes[0]?.study||q.text}</span>
        </button>)}
      </div>
      <div ref={content} className={c.right}>
        <div className={s.bar}>
          <button className={s.subtle} disabled={!position} onClick={()=>go(list[position-1])}>← Aurrekoa</button>
          <small>{position+1} / {list.length}</small>
          <button className={s.subtle} disabled={position===list.length-1} onClick={()=>go(list[position+1])}>Hurrengoa →</button>
        </div>
        <Illustrated key={id(active)} entry={active}/>
      </div>
    </div>:<p className={s.hint}>Ez dago bat datorren pasarterik. Hautatu «Guztiak» edo bilatu beste hitz bat.</p>}
    <p className={s.hint}>Minutuak blokearen hasiera adierazten du. Orria grabazio bakoitzaren PDFari dagokio. Orientazioak, faseak eta egituren kokapenak iradokitzen dute irudia. Transkripzioak akatsak izan ditzake.</p>
  </div>;
}
