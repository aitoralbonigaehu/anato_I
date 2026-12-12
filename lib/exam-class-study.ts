import atlas from '@/content/exam-image-order.json';
import clues from '@/content/azterketa/class-clues.json';
import topics from '@/content/azterketa/class-topics.json';
import { classPinById } from './exam-locations';
import { classRanking } from './exam-class-ranking';
import { selections, type PhotoPoint } from './exam-priorities';
import { type PageFigure } from './exam-photos';

export const classClues = clues;
export const classTopics = topics;
export type ClassClue = typeof clues[number];
export const num = (n:number) => String(n).padStart(2,'0');
export const stamp = (c:Pick<ClassClue,'session'|'time'|'page'>) =>
  'K'+num(c.session)+' · '+c.time+' · '+c.page+'. or.';
const catalog = new Map<string,PageFigure>(atlas.figures.map(f=>[f.code,f]));
// Two teaching sequences outside the final handout. Never count them as extra exams.
function extra(code:string,topic:number,page:string,title:string,source:string,crop:number[]) {
  const base=atlas.figures.find(f=>f.topic===topic)!;
  catalog.set(code,{...base,id:'class-'+code,code,topic,page,title,source,crop,parts:[],exams:[],
    size:code==='SAB'?[848,1044]:[1637,2316]});
}
extra('SAB',18,'18-19','Aho-sabaia · ebakiak eta beheko ikuspegia','Burua eta lepoa · klaseko sekuentzia',[0,0,1,.84]);
extra('MASK',15,'gernu-sistema-3','Maskuriaren trigonoa','Gernu-sistema · 3. or. · klaseko sekuentzia',[.23,.74,.87,.91]);
export const classFigure = (code:string)=>catalog.get(code);
const panelAliases:Record<string,string[]> = {E9:['SAB'],E5:['22.01'],F4:['22.01']};
// Related explanations are kept distinct from a match to a projected panel.
const related: Record<string,string[]> = {
  '9/19.01':['09.09'], '10/10.03':['10.01'], '10/10.02':['10.04'],
  '11/11.06':['11.01'], '11/11.03':['11.13'], '12/12.08':['12.07'],
  '14/14.25':['14.02'], '14/14.14':['14.03'], '16/16.01':['16.02'],
  '19/19.02':['19.06'], '20/20.03':['20.01'],
};
export const relatedPanels=(topic:number,code:string)=>related[topic+'/'+code]??[];
export function panelPassages(topic:number,code:string) {
  const keys=[...(panelAliases[code]??[code]),...relatedPanels(topic,code)];
  const matches = clues.filter(c=>keys.includes(c.code)&&c.session!==12);
  return matches.sort((a,b)=>Number(b.topic===topic)-Number(a.topic===topic)||Number(b.tag==='Azterketa')-Number(a.tag==='Azterketa'));
}
export const classSelections=selections.map(({topic,rule,items})=>{
  const points=classRanking[topic].map(({uid,why,name},index):PhotoPoint & {why:string}=>{
    const pin=classPinById.get(uid)!;
    const source=items.find(q=>q.uid===uid);
    return {uid,index,why,pin,name:name??source?.name??pin.name,reason:source?.reason??why,
      level:0,spot:uid==='13.01-1'?undefined:source?.spot,refs:source?.refs??pin.refs.map(r=>'#'+r.id)};
  });
  const plates=Array.from(new Set(points.map(q=>q.pin.board.code)),code=>{
    const targets=points.filter(p=>p.pin.board.code===code);
    return {code,board:targets[0].pin.board,targets};
  });
  return {topic,rule,points,plates};
});
export const classCodes=(n:number)=>new Set(classSelections[n-1].plates.flatMap(p=>
  [...(panelAliases[p.code]??[p.code]),...relatedPanels(n,p.code)]));
