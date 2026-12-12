'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';
import { asCall, bankById, byNumber, caseFigures, evidenceFor, groupNames, linkTypes, ordered, patterns, photoCalls, photoCount, photographicLinks, photosById, testsById, usedSources, usedTests, type PhotoCard } from '@/lib/exam-photos';
import { FamilyPractice } from './ExamChoice';
import { CourseFigure, ExamBoard, type ExamFigure } from './ExamBoard';
import { confirmedPair } from '@/lib/exam-photos';
import s from './photo-trail.module.css';

function PhotoPair({card}:{card:PhotoCard}) {
  const sources=evidenceFor(card);
  const confirmed=confirmedPair(card);
  const figures=caseFigures(card);
  const [picked,pick]=useState(0);
  const [blind,hide]=useState(false);
  const [compare,pair]=useState(true);
  const [uncovered,reveal]=useState<string[]>([]);
  const dialog=useRef<HTMLDialogElement>(null);
  const current=figures[picked];
  function render(f:ExamFigure) {
    return <CourseFigure figure={f} blind={blind}
      open={f.parts.flatMap((_,i)=>uncovered.includes(f.id+'/'+i)?[i]:[])}
      toggle={i=>reveal(prev=>[...prev,f.id+'/'+i])}/>;
  }
  const both = compare && figures.length>1;
  return <section className={s.media}>
    {confirmed.length>0&&!blind&&<div className={s.match}>
      {confirmed.map(e=><span key={e.id}><b>{asCall(e.id)}</b> {e.target}</span>)}
    </div>}
    <div className={s.row}>
      <div className={s.segment}>
        <button aria-pressed={both} disabled={figures.length===1} onClick={()=>pair(true)}>Konparatu</button>
        <button aria-pressed={!both} onClick={()=>pair(false)}>Banan-banan</button>
      </div>
      <button onClick={()=>{hide(!blind);reveal([]);}}>{blind?'Emaitzak ikusi':'Izenak ezkutatu'}</button>
    </div>
    {!both&&<div className={s.pick}>{figures.map((f,i)=><button key={f.id} onClick={()=>pick(i)} aria-pressed={picked===i}>{blind?i+1+'. irudia':f.title}</button>)}</div>}
    <div className={s.faces} data-pair={both} data-three={both && figures.length%3===0}>
      {(both?figures:[current]).map(f=>{
        const linked=sources.filter(e=>e.figure.id===f.id);
        const hasLabels=f.parts.some(p=>p[2]>0 && p[3]>0);
        const template=linked.some(e=>e.image&&!e.approximate);
        return <article key={f.id} className={s.face}>
          <div className={s.row}>
            <span>{template?'Marrazkia apunteetan':linked.length?'Erreferentzia':'Osagarria'}</span>
            <button type="button" onClick={()=>{pick(figures.indexOf(f));dialog.current?.showModal();}}>Handitu ↗</button>
          </div>
          <div className={s.illustration}>{render(f)}</div>
          {linked.length>0 ? linked.map(e=><p key={e.id}>
            <b>{asCall(e.id)}</b> {blind?'Zer seinalatuko zenuke?':e.target}
            {(!e.image||e.approximate)&&<small>{e.image?'Ikuspegi baliokidea':'Jatorrizko irudia falta da'}</small>}
          </p>) : <p>{blind?'Zer dago aldamenean?':f.title}</p>}
          <div className={s.source}>
            {blind&&!hasLabels?<span>Belortzioa · izenik gabe</span>:<span>{f.code} · {f.source}</span>}
            <Link prefetch={false} href={'/irudiak/azterketa?irudia='+f.code}>{f.id==='18-19#sabaia'?'Ondoko panela':'Landu'} →</Link>
          </div>
        </article>;
      })}
    </div>
    {blind?<p className={s.description}>Kokatu egiturak irudian erantzuna erakutsi aurretik. Zenbakiak banan-banan sakatu ditzakezu.</p>:
      <p className={s.description}>{card.summary}</p>}
    <dialog className={s.dialog} ref={dialog} aria-label="Konparazioko irudia">
      <div className={s.row}><b>{blind?card.title:current.title}</b><div className={s.pick}>
        <button onClick={()=>{hide(!blind);reveal([]);}}>{blind?'Erakutsi':'Ezkutatu'}</button>
        <button onClick={()=>dialog.current?.close()}>Itxi ×</button>
      </div></div>
      <div className={s.zoom}>{render(current)}</div>
      <div className={s.row}><button disabled={picked===0} onClick={()=>pick(picked-1)}>← Aurrekoa</button>
        <span>{picked+1} / {figures.length}</span><button disabled={picked===figures.length-1} onClick={()=>pick(picked+1)}>Hurrengoa →</button></div>
    </dialog>
  </section>;
}

export function Transfer({card,onTopic}:{card:PhotoCard;onTopic:(n:number)=>void}) {
  return <div className={s.transfer}>
    <h3>Iruditik testera</h3>
    {card.links.map((link,i)=><div className={s.bridge} key={i}>
      <div className={s.row}><span data-kind={link.kind}>{linkTypes[link.kind]}</span>
        <span>{link.exams.map(asCall).join('   /   ')}</span></div>
      <h4>{link.prompt}</h4>
      <p>{link.why}</p>
      <details>
        <summary>Ikusi jatorrizko galderak · {link.exams.length} test{link.bank.length?' eta '+link.bank.length+' fitxa':''}</summary>
        {link.exams.map(id=>{
          const q=testsById.get(id)!;
          return <div key={id}><b>{asCall(id)}</b> {q.original || q.text}
            <button onClick={()=>onTopic(q.topic)}>{q.topic}. gaia →</button></div>;
        })}
        {link.bank.map(n=>{
          const b=bankById.get(n)!;
          return <details key={n}><summary>#{String(n).padStart(3,'0')} {b.name}{b.w.length>0?' · Wuolah '+b.w.join(', '):''}</summary>
            <FamilyPractice id={n}/>
            {b.variants.map((v,j)=><div key={j} className={s.original}><b>{n}.{j+1} · {v.source}</b>
              {v.options.map((o,k)=><p key={k}>{o}</p>)}</div>)}
          </details>;
        })}
      </details>
    </div>)}
  </div>;
}

export function PhotoLesson({card,onTopic}:{card:PhotoCard;onTopic:(n:number)=>void}) {
  const [answer,show]=useState(false);
  const [parts,extra]=useState(false);
  return <section className={s.lesson}>
    <PhotoPair card={card}/>
    <div className={s.steps}>
      {[['01','Lehenik',card.spot],['02','Gezia mugituz gero',card.near],['03','Denbora baduzu',card.extra]].map(([num,name,text])=>
        <div key={num}><b><i>{num}</i>{name}</b><p>{text}</p></div>)}
    </div>
    <div className={s.recall}>
      <div><small>Proba · erantzun ozen</small><h3>{card.cue}</h3>{answer&&<p>{card.answer}</p>}</div>
      <button aria-expanded={answer} onClick={()=>show(!answer)}>{answer?'Ezkutatu':'Egiaztatu →'}</button>
    </div>
    {card.partials.length>0&&<div className={s.partials}>
      <b>Partzialetan ere bai</b>{card.partials.map(v=><p key={v}>{v}</p>)}
    </div>}
    <Transfer card={card} onTopic={onTopic}/>
    <button className={s.practice} aria-expanded={parts} onClick={()=>extra(!parts)}>{parts?'Irudia itxi':'Landu erreferentzia irudi bat banan-banan'} {parts?'−':'+'}</button>
    {parts&&<ExamBoard topic={0} figure={caseFigures(card)[0]} hidden/>}
  </section>;
}

export function PhotoTrail({topic,openTopic,initial,practice,cross}:{practice:(id:string)=>void;cross:(id:string)=>void;topic:number;openTopic:(n:number)=>void;initial?:string}) {
  const [which,set]=useState(initial||ordered[0].id);
  const [filter,limit]=useState(0);
  const [type,chooseType]=useState('');
  const [query,search]=useState('');
  const card=ordered.find(q=>q.id===which)??ordered[0];
  const index=ordered.indexOf(card);
  const normalized=query.toLocaleLowerCase().trim();
  const options=ordered.filter(q=>(!type||q.group===type)&&(!filter||q.topics.includes(filter))&&(!normalized||
    [q.title,q.spot,q.near,q.extra,q.summary,...evidenceFor(q).map(e=>e.target),...q.links.map(l=>l.prompt+' '+l.why)].join(' ').toLocaleLowerCase().includes(normalized)));
  const current=options.indexOf(card);
  const here=byNumber[topic-1];
  function choose(q:PhotoCard,scroll=true) {
    const url=new URL(window.location.href);
    url.hash='';
    url.searchParams.set('atala','loturak');
    url.searchParams.set('multzoa',q.id);
    window.history.replaceState(null,'',url);
    set(q.id);
    if(scroll)document.getElementById('photo-case')?.scrollIntoView({block:'start'});
  }
  function apply(n:number) {
    limit(n);search('');chooseType('');
    const next=n?byNumber[n-1].cards:ordered;
    choose(next.find(c=>c.topics[0]===n)??next[0],false);
  }
  return <div className={s.root}>
    <div className={s.intro}>
      <div><p>Irudien eta testaren arteko loturak</p><h2>Zer aldatzen da gezia mugitzean?</h2></div>
      <div className={s.numbers}>
        <span><b>{photoCount}/{photosById.size}</b> irudi gordeta</span>
        <span><b>{usedTests.size}</b> test lotuta</span>
        <span><b>{usedSources.size}</b> bankuko fitxa</span>
      </div>
    </div>
    <div className={s.rollup}>
      {['same','serie','target','near'].map(t=>{
        const matches=ordered.filter(v=>v.group===t);
        return <button key={t} aria-pressed={type===t} onClick={()=>{search('');limit(0);chooseType(type===t?'':t);if(type!==t)choose(matches[0],false);}}>
          <b>{matches.length}</b><span>{groupNames[t]}</span></button>;
      })}
    </div>
    <details className={s.explain}><summary>Nola alderatu dira argazkiak? · {photoCalls.map(c=>c.name+'  '+c.saved+'/'+c.total).join('    ·    ')}</summary>
      <p>{photoCalls.map(c=>c.name+' · '+c.saved+' irudi / '+c.total+' aipamen').join('   /   ')}. 23–24ko zerrendak izenak bakarrik jasotzen ditu. 25–26ko ohikoko 12. irudia falta da.</p>
      <p>Ikasleen kopiak apunteetako marrazkiekin alderatu dira. «Marrazki bera» esateko, bi kopietan egitura multzoaren trazua eta antolamendua bat datoz, ebaketa aldatu arren. «Lamina bereko beste panela» beste urrats edo ikuspegi bat da. Belortzioetan antzeko ikuspegia erakusten da.</p>
      <p>Zenbakiek multzoak adierazten dituzte. Galdera bakoitza behin zenbatzen da iturri bakoitzean, hainbat lotura izan arren. Irudiak, testak eta bankuko fitxak ez dira batu. Partzialak eta «ANATO 3. PARTZIALA» bilduma ez dira final berri gisa zenbatu.</p>
      <p>O = ohikoa. E = ez-ohikoa. Egin beharreko ordena ikasteko proposamena da. Ez da hurrengo deialdiaren probabilitatea.</p>
    </details>
    <div className={s.layout}>
      <aside className={s.side}>
        <div className={s.inputs}>
          <select aria-label="Irudien gaia" value={filter} onChange={e=>apply(Number(e.target.value))}>
            <option value={0}>Gai guztiak · 1–22</option>
            {byNumber.map(row=><option key={row.topic} value={row.topic}>{row.topic}. {row.title}</option>)}
          </select>
          <input type="search" aria-label="Bilatu irudietan" placeholder="Bilatu egitura bat…" value={query} onChange={e=>search(e.target.value)}/>
          {type&&<button onClick={()=>chooseType('')}>{groupNames[type]} ×</button>}
          {filter!==topic&&!query&&<button onClick={()=>apply(topic)}>{here.topic}. gaiko loturak →</button>}
        </div>
        <div className={s.list}>
          {patterns.map(group=>{
            const cases=options.filter(c=>group.groups.includes(c.group));
            return cases.length>0&&<div key={group.title}><h3>{group.title}</h3>
              {cases.map(v=><button key={v.id} aria-current={card===v?'true':undefined} onClick={()=>choose(v)}>
                <span>{String(ordered.indexOf(v)+1).padStart(2,'0')}</span>
                <div>{v.title}<small>{v.topics.join(' · ')}. gaia {v.refs.length>0?' / '+v.refs.length+' argazki-aipamen':''}</small></div>
              </button>)}</div>;
          })}
          {!options.length&&<p>Ez da emaitzarik aurkitu. <button onClick={()=>apply(0)}>Garbitu</button></p>}
        </div>
      </aside>
      <section id="photo-case" className={s.main}>
        <div className={s.row}>
          <span className={s.group}>{groupNames[card.group]}</span>
          <div className={s.pick}><button aria-label="Aurreko lotura" disabled={current<=0} onClick={()=>choose(options[current-1])}>←</button>
            <span>{current>=0?(current+1)+' / '+options.length:'#'+(index+1)}</span>
            <button aria-label="Hurrengo lotura" disabled={current<0||current===options.length-1} onClick={()=>choose(options[current+1])}>→</button></div>
        </div>
        <div className={s.row}><h2>{card.title}</h2><div className={s.pick}>{card.topics.map(n=><button key={n} onClick={()=>openTopic(n)}>{n}. gaia ↗</button>)}</div></div>
        <div className={s.launch}><button onClick={()=>practice(card.id)}>Geziak landu →</button>
          {!!card.refs.length&&<button onClick={()=>cross(card.refs[0])}>Testarekin alderatu ↗</button>}</div>
        <PhotoLesson key={card.id} card={card} onTopic={openTopic}/>
        <div className={s.foot}>
          {current>0&&<button onClick={()=>choose(options[current-1])}>← Aurrekoa</button>}
          {current>=0 && current<options.length-1&&<button onClick={()=>choose(options[current+1])}>{options[current+1].title} →</button>}
        </div>
      </section>
    </div>
    <section id="gaiak" className={s.all}><h2>Irudiak gaika</h2><p>{photographicLinks.length} lotura multzo. Gai bat baino gehiago lantzen dituztenak dagozkien gai guztietan ageri dira.</p>
      {byNumber.map(row=><div key={row.topic}><b>{row.topic}. {row.title}</b>
        <div>{row.cards.map(c=><button key={c.id} onClick={()=>{limit(0);chooseType('');search('');choose(c);}}>{c.title} →</button>)}</div>
      </div>)}
    </section>
  </div>;
}
