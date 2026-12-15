'use client';
import { useId, useState } from 'react';
import { finalById, references } from '@/lib/exam-study';
import { bankById } from '@/lib/exam-photos';
import { questionList, questionGroups, matchingQuestions, kindLabels, examSource, type QuestionItem, type Filter } from '@/lib/exam-question-list';
import { useQuestionMarks } from '@/lib/exam-question-marks';
import { byNumber as rows } from '@/lib/exam-photos';
import { NoteEvidence } from './ExamNoteEvidence';
import { PinImage } from './ExamPinImage';
import type { Chapter } from './ExamStudyQuestions';
import c from './exam-question-desk.module.css';
import s from './exam-study.module.css';

const num=(n:number)=>String(n).padStart(2,'0');
const filters:Filter[]=['all','test','part','photo','bank','wuolah'];
const names={...kindLabels,all:'Guztiak',wuolah:'Wuolah'};
const letters='ABCDE';

function Question({q,index,marked,toggle,ready}:{q:QuestionItem;index:number;marked:boolean;toggle:(id:string)=>void;ready:boolean}){
  const [visible,reveal]=useState(false);
  const [expanded,expand]=useState(false);
  const [source,select]=useState('');
  const [picked,pick]=useState('');
  const answerId=useId();
  const test=q.kind==='test'?finalById.get(source||q.test.id):undefined;
  const bank=q.kind==='bank'?q.bank:undefined;
  const photo=q.kind==='photo'?q.photo:undefined;
  const part=q.kind==='part'?q.part:undefined;
  const options=test?.options??bank?.options??[];
  const valid=options.filter(text=>text!=='—').length>=2;
  const key=bank?letters[bank.correct]:valid?test?.key??'':'';
  const uncertain=!!test&&(!valid||key.length!==1);
  const anchors=test?.anchors??bank?.anchors;
  const answer=test?.answer??(bank?bank.options[bank.correct]:undefined)??part?.answer??
    (photo?.id==='E7'?'Bentrikulu arteko trenkada':photo?.photo.target);
  const why=test?.why??bank?.why??photo?.tip;
  const note=test?.note||bank?.note;
  const prompt=test?.original||test?.text||q.title;
  const canExpand=!!photo?.pin||valid;
  return <article className={c.card} data-marked={marked}>
    <div className={c.meta}>
      <span>{num(index+1)}　/　{num(q.topic)}. gaia · {kindLabels[q.kind]}</span>
      <button className={c.star} disabled={!ready} aria-pressed={marked}
        aria-label={(marked?'Kendu berrikuspenetik':'Markatu berrikusteko')+' · '+(index+1)+'. galdera'}
        onClick={()=>toggle(q.id)}>
        <span aria-hidden>{marked?'★':'☆'}</span>{marked?'Markatuta':'Markatu'}
      </button>
    </div>
    <small className={c.source}>{q.source}</small>
    <h3>{prompt}</h3>
    {test&&test.group.length>1&&<div className={s.pills}>
      {test.group.map(id=><button key={id} aria-pressed={id===test.id} onClick={()=>{select(id);pick('');reveal(false);}}>
        {examSource(id)}
      </button>)}
    </div>}
    {test?.incomplete&&<small>Transkripzioa osatu gabe dago.</small>}
    {photo&&!photo.pin&&<small>Ez dago gezi fidagarririk gordeta.</small>}
    {expanded&&photo?.pin&&<div className={c.photo}><PinImage pin={photo.pin} blind={!visible}/></div>}
    {valid&&expanded&&<div className={s.choices}>
      {options.map((text,i)=>{
        const letter=letters[i];
        const good=visible&&key.includes(letter);
        const bad=visible&&!!key&&picked===letter&&!good;
        return <button key={i} disabled={visible||text==='—'||key.length!==1}
          data-result={good?'right':bad?'wrong':undefined}
          onClick={()=>{pick(letter);reveal(true);}}>
          <span>{letter}</span><span>{text==='—'?'Ez da jaso':text}</span><b>{good?'✓':bad?'×':''}</b>
        </button>;
      })}
    </div>}
    <div className={c.controls}>
      {canExpand&&<button className={s.subtle} aria-expanded={expanded} onClick={()=>expand(!expanded)}>
        {photo?'Irudia':'Aukerak'} {expanded?'ezkutatu':'ikusi'}
      </button>}
      <button className={c.show} aria-expanded={visible} aria-controls={answerId} onClick={()=>{pick('');reveal(!visible);}}>
        {visible?'Erantzuna ezkutatu ↑':'Erantzuna ikusi ↓'}
      </button>
    </div>
    <div id={answerId} hidden={!visible}>
      {visible&&<div className={c.answer} role="status">
        {uncertain&&<small>{key.length>1?'Apunteen arabera, hainbat aukera dira bateragarriak.':'Kopia honek ez du letra bakarra ziurtatzen.'}</small>}
        {photo&&<small>{photo.photo.image?'Jasotako identifikazioa':photo.pin?'Gordetako izena · ikasteko gezia berreraiki da':'Gordetako izena · gezirik gabe'}</small>}
        <strong>{key&&key.split('').join(' + ')+' · '}{answer}</strong>
        {why&&<p>{why}</p>}
        {note&&<small>{note}</small>}
        {part&&<>
          {part.exact.length>0&&<p>Helburu bera · {references(part.exact)}</p>}
          <small>{part.source}</small>
        </>}
        {photo&&photo.core.length>0&&<p>Lotutako testak · {references(photo.core)}</p>}
        {anchors&&anchors.length>0&&<NoteEvidence anchors={anchors}/>}
      </div>}
    </div>
    {bank&&<details className={s.fold}>
      <summary>{bank.adapted?'Moldatutako ariketa · Jatorrizko kopiak':'Jatorria eta kopiak'} · {bank.versions.length}</summary>
      {bank.versions.map(v=>{
        const original=bankById.get(bank.id)!.variants[v-1];
        return <div key={v} className={c.original}>
          <small>#{bank.id}.{v} · {original.source}</small>
          <p>{bankById.get(bank.id)!.name}</p>
          {original.options.map((text,i)=><div key={i}>{text}</div>)}
        </div>;
      })}
    </details>}
  </article>;
}

type DeskProps={topic:number;change:Chapter['change'];review?:boolean;embedded?:boolean};
export function QuestionLinks({topic,change}:DeskProps){
  const {marked}=useQuestionMarks();
  return <div className={c.links}>
    <button onClick={()=>change(13,'gaia-'+topic)}>Galdera guztiak →</button>
    <button onClick={()=>change(14,'gaia-'+topic)}>★ Berrikusteko · {marked.size}</button>
  </div>;
}

export function QuestionDesk({topic,change,review=false,embedded=false}:DeskProps){
  const {marked,toggle,ready,temporary}=useQuestionMarks();
  const [filter,choose]=useState<Filter>('all');
  const [query,search]=useState('');
  const [only,limit]=useState(0);
  const [round,reset]=useState(0);
  const [unfolded,unfold]=useState(!embedded);
  const saved=questionList.filter(q=>marked.has(q.id));
  const pool=review?saved.filter(q=>!only||only===q.topic):questionGroups[topic-1];
  const list=matchingQuestions(pool,query,filter);
  const go=(n:number)=>change(13,'gaia-'+n);
  const hasFilter=query!==''||filter!=='all'||only!==0;
  return <div className={c.desk}>
    {!embedded&&<div className={c.back}>
      <button onClick={()=>change(0,'gaia-'+topic)}>← Beste batzuk</button>
      {review?<button onClick={()=>go(only||topic)}>Galdera guztiak →</button>:
        <button onClick={()=>change(14,'gaia-'+topic)}>★ Berrikusteko · {saved.length}</button>}
    </div>}
    {!embedded&&<h1>{review?'Berrikusteko':num(topic)+' · '+rows[topic-1].title}</h1>}
    {embedded&&<QuestionLinks topic={topic} change={change}/>}
    <div className={c.tools}>
      {!embedded&&<select aria-label="Galderak gaika" value={review?only:topic}
        onChange={e=>{choose('all');search('');if(review)limit(+e.target.value);else go(+e.target.value);}}>
        {review&&<option value={0}>Gai guztiak · {saved.length}</option>}
        {rows.map(r=><option key={r.topic} value={r.topic}>
          {num(r.topic)} · {r.title}{review?' · '+saved.filter(q=>q.topic===r.topic).length:''}
        </option>)}
      </select>}
      <input type="search" aria-label="Bilatu galderetan" placeholder="Bilatu galdera edo deialdia…" value={query} onChange={e=>search(e.target.value)}/>
    </div>
    <div className={c.filters} role="group" aria-label="Galdera motak">
      {filters.map(f=><button key={f} aria-pressed={filter===f} onClick={()=>choose(f)}>
        {names[f]} <b>{matchingQuestions(pool,query,f).length}</b>
      </button>)}
    </div>
    {review&&<small className={c.note}>Markatutako galderak gai guztietatik. Sakatu ★ berrikuspenetik kentzeko.</small>}
    {temporary?<p role="status">Markak saio honetan bakarrik gordeko dira.</p>:<small className={c.note}>Markak nabigatzaile honetan gordetzen dira.</small>}
    <div className={c.line}>
      <span aria-live="polite">{list.length} fitxa</span>
      {list.length>0&&<button onClick={()=>reset(round+1)}>Erantzun guztiak ezkutatu ↑</button>}
    </div>
    {list.length>0&&<small className={c.note}>Berdinak diren testak fitxa berean daude. Bankuko aldaerak eta ariketa moldatuak ez dira deialdi gehigarriak.</small>}
    {!list.length&&ready&&<div className={c.empty}>
      {review&&!saved.length?<><h3>Ez duzu galderarik markatu oraindik.</h3>
        <p>Sakatu ☆ Markatu galdera baten ondoan. Hemen agertuko da, erantzuna ezkutatuta.</p>
        <button className={s.ink} onClick={()=>go(topic)}>Galderak ikusi →</button></>:<>
        <p>Ez dago bat datorren galderarik.</p>
        {hasFilter&&<button className={s.subtle} onClick={()=>{choose('all');search('');limit(0);}}>Iragazkiak garbitu</button>}
      </>}
    </div>}
    <div key={round}>
      {(unfolded?list:list.slice(0,4)).map((q,i)=><Question key={q.id} q={q} index={i} ready={ready} toggle={toggle} marked={marked.has(q.id)}/>)}
    </div>
    {embedded&&list.length>4&&<button className={s.ink} aria-expanded={unfolded} onClick={()=>unfold(!unfolded)}>{unfolded?'Laburtu ↑':'Beste '+(list.length-4)+' galdera ikusi ↓'}</button>}
    {!review&&!embedded&&<div className={c.back}>
      {topic>1&&<button onClick={()=>go(topic-1)}>← Aurreko gaia</button>}
      {topic<22&&<button onClick={()=>go(topic+1)}>Hurrengo gaia →</button>}
    </div>}
  </div>;
}

export function QuestionPage(props:DeskProps){
  return <div className={s.study}><main className={c.page}>
    <QuestionDesk key={props.review?'review':props.topic} {...props}/>
  </main></div>;
}
