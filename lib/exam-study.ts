import answers from '@/content/azterketa/finals.json';
import options from '@/content/azterketa/options.json';
import partials from '@/content/azterketa/partials.json';
import essentials from '@/content/azterketa/essentials.json';
import twists from '@/content/azterketa/turns.json';
import visualTwists from '@/content/azterketa/visual-turns.json';
import recognition from '@/content/azterketa/recognition.json';
import { lessons, topicNames } from './exam-drills';
import { examReport } from './exam-report';
import { asCall, byNumber, testsById } from './exam-photos';
import { linksByPhoto } from './exam-locations';

const letters = 'ABCDEF';
const unique = <T,>(xs:T[]) => Array.from(new Set(xs));
export const reference = (id:string) => id.startsWith('#') ? 'Irudia · '+asCall(id.slice(1)) : 'Testa · '+asCall(id);
export const references = (ids:string[]) => ids.map(reference).join('   /   ');
export const previous = (before:number, id:string) => before <= letters.indexOf(id.replace('#','')[0]);
export const extracts = partials.flatMap((p,index)=>p.items.map((q,num)=>({
  ...q, source:p.source, paper:p.name, before:p.before, image:q.num.startsWith('i'),
  uid:index+'-'+num,
  // Do not infer chronology for undated, contemporary or subsequent partial exams.
  prior:q.exact.filter(id=>previous(p.before,id)),
  priorNear:q.near.filter(id=>previous(p.before,id)),
})));
export type PartialExtract = typeof extracts[number];

export function priorMatches(id:string) {
  const exact=extracts.filter(p=>p.prior.includes(id));
  const near=extracts.filter(p=>p.priorNear.includes(id));
  return {exact,near};
}

// Reviewed by hand against the original ordered alternatives. Matching a
// question stem alone never merges the options of two different papers.
const repeated = ['A1 C1','A2 D10','A5 D11','C11 D6','B1 C8','B16 C4 D2','B4 C13'].map(g=>g.split(' '));
const rawById=new Map(options.map(q=>[q.id,q]));
const keys=lessons.flatMap(l=>l.keys);
const finalQuestions=answers.map(a=>{
  const prompt=testsById.get(a.id)!;
  const raw=rawById.get(a.id)!;
  const group=repeated.find(g=>g.includes(a.id)) ?? [a.id];
  const anchors=unique(keys.filter(k=>k.exams.includes(a.id)).flatMap(k=>k.anchors));
  return {...a,...prompt,...raw,group,anchors,
    incomplete:raw.options.length<5 || raw.options.includes('—')};
});
export const finalById=new Map(finalQuestions.map(q=>[q.id,q]));
export type WrittenQuestion=typeof finalQuestions[number];
const written=examReport(false,1);
const images=examReport(true,1);
export const studyTopics=essentials.map((theory,i)=>{
  const topic=theory.topic;
  const test=written.items[i], photos=images.items[i];
  const tests=finalQuestions.filter(q=>q.topic===topic);
  const versions=tests.filter(q=>q.id===q.group[0]);
  const parts=extracts.filter(p=>p.topic===topic);
  const pictures=linksByPhoto.filter(r=>r.photo.topic===topic).sort((a,b)=>a.id.localeCompare(b.id,'en',{numeric:true}));
  const cards=byNumber[i].cards;
  const photoGroup=(cards.find(card=>card.topics[0]===topic)??cards[0]).id;
  const category=(q:WrittenQuestion)=>test.questions.find(t=>t.id===q.id)!.category;
  const quality=(q:WrittenQuestion)=>Number(q.key.length!==1)*5+Number(q.incomplete)*2+category(q);
  const candidates=[...versions].sort((a,b)=>quality(a)-quality(b)||b.group.length-a.group.length||b.id[0].localeCompare(a.id[0]));
  const chosen:WrittenQuestion[]=[];
  // Prefer testing three different relationships before a second formulation.
  for(const q of candidates) {
    if(chosen.length>=3)break;
    if(!chosen.some(t=>test.questions.find(r=>r.id===q.id)!.pairs.some(pair=>pair.category<2 && t.group.includes(pair.id))))chosen.push(q);
  }
  const quick=unique([...chosen,...candidates]).slice(0,3);
  const quickParts=parts.filter(q=>!q.image).slice(0,3-quick.length);
  const observed=unique([...tests.map(q=>q.id),...pictures.map(r=>'#'+r.id)]);
  const earlier=observed.map(id=>({id,...priorMatches(id)})).filter(item=>item.exact.length||item.near.length);
  return {topic,theory,first:topicNames[i],lesson:lessons[i],turn:twists[i],visual:visualTwists[i],
    test,photos,tests,versions,parts,pictures,photoGroup,spots:recognition[i].spots,quick,quickParts,earlier};
});
export type StudyTopic=typeof studyTopics[number];
export const stepMinutes=[1,2,2,2,3,2,2,1];
export const stepNames=['Hiru gako','Marrazkia','Bereizi','Eratorriak','Azterketako galderak','Geziak','Galdera berriak','Azken egiaztapena'];
