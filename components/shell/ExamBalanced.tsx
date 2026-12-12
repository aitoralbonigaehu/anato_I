'use client';
import { useMemo, useRef, useState } from 'react';
import { bankById, asCall } from '@/lib/exam-photos';
import { useClassMaterial } from '@/lib/exam-class-context';
import { num, stamp } from '@/lib/exam-class-study';
import { extracts, finalById } from '@/lib/exam-study';
import { studyPlan, overlap, supplementNotes, type Plan, type PlanImage } from '@/lib/exam-balanced';
import { moment, type Hint } from '@/lib/exam-audio';
import { CourseFigure } from './ExamBoard';
import { History } from './ExamAudio';
import c from './exam-balanced.module.css';
import s from './exam-study.module.css';

type Open=(q:Hint)=>void;
function Method({plan}:{plan?:Plan}){
  const [direct,options,area]=overlap.all.count;
  return <details className={s.fold}>
    <summary>Zergatik irudi hauek? · {direct}/{overlap.all.total} lotura zuzen</summary>
    <div className={c.method}>
      <p>Lehenik, irakasleak nabarmendutakoa eta testetik irudira eraman daitekeena. Gai bakoitzean beste ikuspegi bat ere landuko duzu, aurreko gezia aldatzen bada prest egoteko.</p>
      <div className={c.scale} aria-hidden>{[direct,options,area].map((n,i)=><i key={i} style={{flex:n}}/>)}</div>
      <div className={c.key}>{['Galdera edo erantzuna','Aukera edo zalantza','Kontzeptu hurbila'].map((l,i)=><span key={l}><b>{overlap.all.count[i]}</b> {l}</span>)}</div>
      <p>{overlap.all.total} irudi-galderetatik {overlap.same}ek lotura zuzena dute deialdi bereko testarekin eta {overlap.earlier}k aurreko test batekin. Bi multzoak gainjar daitezke. Aipamen kopurua ez da hurrengo azterketaren probabilitatea.</p>
      {plan&&<p>{num(plan.topic)}. gaia · {plan.total?plan.total+' irudi-galdera dokumentatu dira. Testarekiko lotura zuzenak: '+plan.direct+'.':'Ez dugu gai honetako irudi-galderarik dokumentatuta. Klaseko azalpenak eta galdera idatziak hartu ditugu oinarri.'}</p>}
      <p>K17 · 00:00 — Irudiak urtero alda daitezke. K26 · 44:49 — Begiari eta belarriari buruzko muga Belortzioei dagokie. Biak mantendu ditugu irudien atalean.</p>
      <h4>Irudi osagarriei buruzko mugak</h4>
      {Object.values(supplementNotes).map(text=><p key={text}>{text}</p>)}
    </div>
  </details>;
}

function Evidence({item,plan,open}:{item:PlanImage;plan:Plan;open?:Open}){
  const {focus,tasks,notes,terms,pins}=item;
  const primary=notes[0];
  const refs=new Set(tasks.flatMap(t=>t.parts));
  const tests=[...new Set(tasks.flatMap(t=>t.tests))];
  const bank=[...new Set(tasks.flatMap(t=>t.bank))];
  const extra=[...new Set([...focus.map(q=>q.why),...tasks.map(q=>q.why),...item.warnings.map(q=>q.study)])].filter(x=>x!==item.prompt);
  return <div className={c.study}>
    <span className={s.eyebrow}>Zer jakin behar dut?</span>
    <h3>{item.caption}</h3>
    <p>{item.prompt}</p>
    {extra.length>0&&<details className={s.fold}>
      <summary>Gezia aldatzen bada · {focus.find(q=>q.why===extra[0])?.label??tasks.find(q=>q.why===extra[0])?.label??'Beste egitura bat'}</summary>
      {extra.map(step=><p key={step}>{step}</p>)}
    </details>}
    {pins.length>0&&<div className={c.pins}><small>Irudiko geziak · Saiatu begiratu gabe</small>
      {pins.slice(0,4).map(q=><details key={q.uid}><summary>{q.name}</summary><p>{q.reason}</p></details>)}
    </div>}
    {(focus.length>0||primary)&&<div className={c.source}>
      <small>Irudia azalpenetik ondorioztatu da</small>
      {primary&&<><small>{stamp(primary)} · {primary.explicit?'Azterketako abisua':'Irudiarekin lotutako pasartea'}</small>
        <blockquote>«{primary.excerpt}»</blockquote></>}
      {focus.filter(q=>!primary||moment(primary)!==q.session+'/'+q.time).map(q=>
        <small key={q.time+q.label}>K{num(q.session)} · {q.time} · {q.label}</small>)}
      {open&&primary&&<button onClick={()=>open(primary)}>Pasartea eta irudia ireki ↗</button>}
    </div>}
    {tasks.length>0&&<details className={s.fold}>
      <summary>Galderatik irudira · {tests.length+refs.size+bank.length} erreferentzia</summary>
      <small>Galdera hauek irudia lantzeko erabili ditugu. Ez dago zertan gezi bera izan.</small>
      {tests.map(id=><p key={id}><strong>Testa · {asCall(id)}</strong>　{finalById.get(id)?.text}</p>)}
      {extracts.filter(q=>refs.has(q.uid)).map(q=><p key={q.uid}><strong>{q.paper}</strong>　{q.question}</p>)}
      {bank.map(id=><p key={id}><strong>Bankua · #{id}</strong>　{bankById.get(id)?.name}</p>)}
    </details>}
    {terms.length>0&&<details className={s.fold}><summary>Klaseko aipamenak · {terms.length} termino</summary>
      <small>Irudiari lotutako pasarteetako terminoak, gai osoko {plan.blocks} blokeetan zenbatuta. Ez dute gezia baieztatzen.</small>
      {terms.map(x=><p key={x.label}>{x.label} · <strong>{x.hits} bloke</strong></p>)}
    </details>}
    <History code={item.code}/>
  </div>;
}

function Card({item,plan,open}:{item:PlanImage;plan:Plan;open?:Open}){
  const [blind,hide]=useState(false);
  const [shown,show]=useState<number[]>([]);
  const dialog=useRef<HTMLDialogElement>(null);
  const fig=item.figure;
  const art=<CourseFigure figure={fig} blind={blind} open={shown} toggle={i=>show(old=>old.includes(i)?old.filter(n=>n!==i):[...old,i])}/>;
  const canMask=fig.parts.some(p=>p[2]>0&&p[3]>0);
  return <article className={c.card}>
    <div>
      <div className={c.art}>{art}</div>
      <div className={c.actions}>
        <button onClick={()=>dialog.current?.showModal()}>Handitu ⤢</button>
        {canMask?<button aria-pressed={blind} onClick={()=>{show([]);hide(!blind);}}>{blind?'Izenak erakutsi':'Izenak estali'}</button>:<small>Jatorrizko irudia · estalkirik gabe</small>}
      </div>
      <small>{fig.source} · {fig.code}</small>
      <dialog className={c.zoom} ref={dialog} aria-label="Irudia handituta">
        <button className={s.ink} onClick={()=>dialog.current?.close()}>Itxi ×</button>{art}
      </dialog>
      {!blind&&<div className={c.tags}>
        {item.warnings.length>0&&<span>Abisu zuzena</span>}
        {item.focus.length>0&&<span>Klasean landua</span>}
        {item.tasks.length>0&&<span>Galderatik irudira</span>}
        <span>{item.exact.length?'Panel bera azterketan':'Panel bera egiaztatu gabe'}</span>
      </div>}
    </div>
    {blind?<div className={c.study}><h3>Zein egitura ikusten dituzu?</h3>
      <p>Kokatu irudia eta identifikatu egiturak. Sakatu zenbakiak banan-banan izenak ikusteko.</p>
      <button className={s.ink} onClick={()=>hide(false)}>Egiaztatu →</button></div>:<Evidence plan={plan} item={item} open={open}/>}
  </article>;
}

export function Balanced({topic,open}:{topic:number;open?:Open}){
  const material=useClassMaterial();
  const plans=useMemo(()=>studyPlan(material),[material]);
  const scope=topic?[plans[topic-1]]:plans;
  const [mode,choose]=useState(0);
  const [index,select]=useState(0);
  const top=useRef<HTMLDivElement>(null);
  const first=scope.flatMap(p=>p.first);
  const review=scope.flatMap(p=>p.review);
  const groups=[first,review,[...first,...review].filter(p=>!p.exact.length)];
  const list=groups[mode];
  if(!topic)list.sort((a,b)=>{
    for(let i=0;i<a.cues.length;i++)if(a.cues[i]!==b.cues[i])return b.cues[i]-a.cues[i];
    return a.topic-b.topic;
  });
  const item=list[index];
  if(!item)return <p>Ez dago irudirik multzo honetan.</p>;
  const plan=plans[item.topic-1];
  function jump(i:number){
    select(i);
    top.current?.focus({preventScroll:true});
    top.current?.scrollIntoView({block:'start'});
  }
  return <div className={c.wrap} ref={top} tabIndex={-1}>
    <div className={c.toolbar}>
      <div className={c.group} role="group" aria-label="Ikasteko txanda">
        {['Lehenik','Osatu','Beste ikuspegiak'].map((name,i)=>groups[i].length>0&&<button key={name}
          aria-pressed={mode===i} onClick={()=>{choose(i);select(0);}}>{name} <b>{groups[i].length}</b></button>)}
      </div>
      <div className={c.step}>
        <button aria-label="Aurreko irudia" disabled={!index} onClick={()=>select(index-1)}>←</button>
        <span aria-live="polite">{index+1} / {list.length}</span>
        <button aria-label="Hurrengo irudia" disabled={index===list.length-1} onClick={()=>select(index+1)}>→</button>
      </div>
    </div>
    <p className={c.intro}>{['Hasi hemen. Irakaslearen abisuak eta gezi berriak lantzeko irudiak.','Bigarren itzulia. Alderatu beste fase, ebaki eta egitura batzuk.','Bi txandetako iragazkia. Ez dugu panel bera aurreko azterketa batean egiaztatu.'][mode]}</p>
    <div className={c.heading}>{num(item.topic)}. gaia　/　{item.figure.title}</div>
    <Card key={item.code} item={item} plan={plan} open={open}/>
    <div className={s.bar}>
      {index+1<list.length?<button className={s.ink} onClick={()=>jump(index+1)}>Hurrengo irudia →</button>
        :mode===0&&review.length>0?<button className={s.ink} onClick={()=>{choose(1);jump(0);}}>Osatu · Bigarren itzulia →</button>
        :<button className={s.subtle} onClick={()=>jump(0)}>Hasierara ↑</button>}
    </div>
    {supplementNotes[item.topic]&&<p className={c.notice}>{supplementNotes[item.topic]}</p>}
    {plan.omitted.map(x=><p className={c.notice} key={x.code}>{x.label} · K{num(x.session)} · {x.time} · {x.why}</p>)}
    <Method plan={plan}/>
    <div className={c.index} role="group" aria-label="Hautatutako irudiak">
      {list.map((p,i)=><button key={p.code} aria-current={index===i?'step':undefined} onClick={()=>jump(i)}>
        <small>{num(i+1)}　/　{num(p.topic)}. gaia</small>
        <b>{p.caption}</b>
        <small>{p.warnings.length?'Abisua':p.focus.length?'Klasean landua':p.tasks.length?'Galderatik irudira':'Ikusizko bereizketa'}</small>
      </button>)}
    </div>
  </div>;
}
