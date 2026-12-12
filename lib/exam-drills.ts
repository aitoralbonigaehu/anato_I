import early from '@/content/azterketa/hasiera.json';
import support from '@/content/azterketa/euskarria.json';
import organs from '@/content/azterketa/organoak.json';
import head from '@/content/azterketa/burua.json';
import more from '@/content/azterketa/practice.json';
import split from '@/content/azterketa/variants.json';
import priority from '@/content/azterketa/first.json';
import { bankById, photographicLinks } from './exam-photos';

export const lessons = [...early,...support,...organs,...head];
export const families = split;
export const topicNames = [...priority].sort((a,b)=>a.topic-b.topic);
export type ReviewQuestion = {
  id:number; uid:string; label:string; topic:number; cue:string; options:string[];
  correct:number; why:string; anchors:string[]; source:string; versions:number[]; adapted:boolean; note:string;
};
export const formatId = (id:number)=>String(id).padStart(3,'0');
const keyed:ReviewQuestion[] = lessons.flatMap(unit=>unit.keys.flatMap(key=>key.bank.map(ref=>{
  const [,num,variant,letter]=ref.match(/^(\d+)\.(\d+)([abcde])$/)!;
  const b=bankById.get(+num)!;
  const q=b.variants[+variant-1];
  return {id:b.id,uid:num+'.'+variant,label:formatId(b.id)+(b.variants.length>1?'.'+variant:''),topic:unit.topic,
    cue:b.name, options:q.options.map(o=>o.replace(/^[a-e]\)\s*/i,'')), correct:'abcde'.indexOf(letter),
    why:key.answer+' '+key.why,anchors:key.anchors,source:q.source,versions:[+variant],adapted:false,note:''};
})));
export const adapted:ReviewQuestion[] = split.flatMap(family=>{
  const b=bankById.get(family.id)!;
  const source=[...new Set(family.versions.map(i=>b.variants[i-1].source))].join(' / ');
  return family.variants.map(v=>({
    ...v, id:b.id, uid:b.id+'.'+v.letter, label:formatId(b.id)+'.'+v.letter, topic:b.topic, source, versions:family.versions, adapted:true,note:family.note,
  }));
});
// A line wrap, a missing final answer or two options pasted into the same
// line do not produce a new exercise. The raw transcripts remain in the bank.
const companion:Record<string,number[]> = {
  '9.1':[2], '28.1':[2], '29.2':[3], '31.1':[2], '43.2':[3], '56.1':[3,4], '60.2':[3],
  '64.1':[2,3], '70.2':[3], '78.2':[3], '92.1':[2], '117.2':[3,4],
};
const sourcesFor=(id:number,versions:number[])=>{
  const b=bankById.get(id)!;
  return [...new Set(versions.map(i=>b.variants[i-1].source))].join(' / ');
};
// A reviewed explanation or a more precise practice cue replaces the prior
// scored copy. Keep the existing uid when a saved answer still has that key.
const replacements=new Set(more.map(v=>v.id+'.'+v.versions[0]));
const retained=keyed.filter(q=>!replacements.has(q.uid));
const keyedIds=new Set(keyed.map(q=>q.uid));
const extension:ReviewQuestion[]=more.map(v=>{
  const b=bankById.get(v.id)!;
  const n=v.versions[0];
  const q=b.variants[n-1];
  const isNew=!!v.cue;
  const suffix=(isNew?'.M':'.')+n;
  return {
    id:b.id,uid:keyedIds.has(b.id+'.'+n)?b.id+'.'+n:b.id+suffix,label:formatId(b.id)+(isNew||b.variants.length>1?suffix:''),topic:b.topic,
    cue:v.cue??b.name,options:v.options??q.options.map(o=>o.replace(/^[a-e]\)\s*/i,'')),correct:v.correct,
    why:v.why,anchors:v.anchors,source:sourcesFor(b.id,v.versions),versions:v.versions,adapted:isNew,note:v.note??'',
  };
});
export const originals=[...retained,...extension.filter(q=>!q.adapted)].map(q=>{
  const copies=companion[q.uid];
  if(!copies)return q;
  const versions=[...q.versions,...copies];
  return {...q,versions,source:sourcesFor(q.id,versions),
    note:'Bost aukerak '+versions[0]+'. kopiatik hartu dira. Antzeko transkripzioak eta zatiak ere fitxa berean daude.'};
});
export const completed=extension.filter(q=>q.adapted);
export const allDrills=[...adapted,...originals,...completed];
export const drillById=new Map(allDrills.map(q=>[q.uid,q]));
export const byFamily=new Map([...bankById.keys()].map(id=>[id,allDrills.filter(q=>q.id===id)]));
export const familyCount=(items:ReviewQuestion[])=>new Set(items.map(item=>item.id)).size;
export const photoLinksFor=(id:number)=>photographicLinks.filter(c=>c.links.some(l=>l.bank.includes(id)));
export const imageDrills=allDrills.filter(q=>photoLinksFor(q.id).some(c=>c.refs.length>0));

// Interleave versions and prefer unseen material. Each short round asks at most
// one variant per numbered question. A full topic can include multiple versions.
export function makeDeck(pool:ReviewQuestion[], seen:string[]=[], limit?:number) {
  const prior=new Set(seen);
  const items=pool.map(q=>({q,random:Math.random()})).sort((a,b)=>
    Number(prior.has(a.q.uid))-Number(prior.has(b.q.uid)) || a.random-b.random).map(({q})=>q);
  const result:ReviewQuestion[]=[];
  while(items.length){
    const used=new Set<number>();
    for(const {topic} of priority){
      const next=items.findIndex(q=>q.topic===topic&&!used.has(q.id));
      if(next<0)continue;
      used.add(items[next].id);
      result.push(items.splice(next,1)[0]);
    }
    for(let i=0;i<items.length;){
      const q=items[i];
      if(used.has(q.id)){i++;continue;}
      used.add(q.id);
      result.push(items.splice(i,1)[0]);
    }
    if(limit!==undefined)return result.slice(0,limit);
  }
  return result;
}
export function familyResults(items:ReviewQuestion[],picks:Record<string,number>){
  const groups=[...new Set(items.map(q=>q.id))].map(id=>items.filter(q=>q.id===id));
  const finished=groups.filter(qs=>qs.every(q=>q.uid in picks));
  const correct=finished.filter(qs=>qs.every(q=>q.correct===picks[q.uid]));
  return {total:groups.length,finished:finished.length,correct:correct.length};
}
