import early from '@/content/azterketa/hasiera.json';
import support from '@/content/azterketa/euskarria.json';
import organs from '@/content/azterketa/organoak.json';
import head from '@/content/azterketa/burua.json';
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
export const originals:ReviewQuestion[] = lessons.flatMap(unit=>unit.keys.flatMap(key=>key.bank.map(ref=>{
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
export const allDrills=[...adapted,...originals];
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
