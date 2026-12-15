import { allDrills, type ReviewQuestion } from './exam-drills';
import { studyTopics, finalById, type PartialExtract, type WrittenQuestion } from './exam-study';
import { calls } from './exam-report';
import type { LinkRow } from './exam-locations';

export const examSource=(id:string)=>calls['ABCDEF'.indexOf(id[0])]+' · '+id.slice(1);
export type QuestionItem={
  id:string;topic:number;title:string;source:string;
} & (
  {kind:'test';test:WrittenQuestion}|
  {kind:'part';part:PartialExtract}|
  {kind:'photo';photo:LinkRow}|
  {kind:'bank';bank:ReviewQuestion}
);

export const questionGroups=studyTopics.map(u=>{
  const topic=u.topic;
  const items:QuestionItem[]=[
    ...u.versions.map(test=>({
      kind:'test' as const,topic,id:'test:'+test.group[0],title:test.original||test.text,
      source:test.group.map(examSource).join('  /  '),test,
    })),
    ...u.parts.map(part=>({
      kind:'part' as const,topic,id:'part:'+part.uid,title:part.question,
      source:part.paper+' · '+part.num+(part.image?' · Irudia':'')+' · Laburtuta',part,
    })),
    ...u.pictures.map(photo=>({
      kind:'photo' as const,topic,id:'photo:'+photo.id,
      title:photo.pin?'Zein egitura seinalatzen du geziak?':'Zein egitura galdetu zuten?',
      source:examSource(photo.id)+' · '+(!photo.photo.image?'Izena soilik':photo.photo.approximate?'Antzeko ikuspegia':'Irudia gordeta'),photo,
    })),
    ...allDrills.filter(q=>q.topic===topic).sort((a,b)=>a.id-b.id||a.uid.localeCompare(b.uid,'eu',{numeric:true})).map(bank=>({
      kind:'bank' as const,topic,id:'bank:'+bank.uid,title:bank.cue,
      source:'Bankua · '+bank.label+(bank.source.includes('Wuolah')?' · Wuolah':'')+(bank.adapted?' · Moldatua':''),bank,
    })),
  ];
  return items;
});
export const questionList=questionGroups.flat();
export const kindLabels={test:'Testa',part:'Partzialak',photo:'Irudiak',bank:'Bankua'};
export type Filter='all'|QuestionItem['kind']|'wuolah';
const normalize=(value:string)=>value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const terms=new Map(questionList.map(item=>[item.id,normalize([item.title,item.source,
  item.kind==='bank'?item.bank.source:item.kind==='test'?item.test.group.map(id=>finalById.get(id)?.original).join(' '):
  item.kind==='photo'?item.photo.photo.target:item.part.source].join(' '))]));
export function matchingQuestions(items:QuestionItem[],query:string,filter:Filter){
  const words=normalize(query.trim()).split(/\s+/);
  return items.filter(q=>(filter==='all'||filter===q.kind||
    (filter==='wuolah'&&q.kind==='bank'&&q.bank.source.includes('Wuolah')))&&words.every(w=>terms.get(q.id)?.includes(w)));
}
