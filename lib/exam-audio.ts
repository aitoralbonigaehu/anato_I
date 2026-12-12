import { classFigure, type ClassClue } from './exam-class-study';
import { linksByPhoto } from './exam-locations';
import type { buildHints } from './exam-hint-photos';

export type Hint=ReturnType<typeof buildHints>[number];
export const moment=(q:ClassClue)=>q.session+'/'+q.time;
export function passages(clues:ClassClue[],topic:number){
  const distinct=new Map<string,ClassClue[]>();
  for(const q of clues){
    if(q.session===12 || (topic && topic!==q.topic))continue;
    const k=moment(q);
    distinct.set(k,[...(distinct.get(k)??[]),q]);
  }
  return [...distinct.values()].sort((a,b)=>Number(b[0].tag==='Azterketa')-Number(a[0].tag==='Azterketa'));
}

// Match the corrected historical crop before consulting the older course index.
// An index match or neighbouring diagram never proves a repeated image.
export function photoHistory(code:string){
  const figure=classFigure(code);
  if(!figure)return [];
  return linksByPhoto.flatMap(row=>{
    const ph=row.photo;
    if(ph.topic!==figure.topic)return [];
    const panel=ph.figure.id===figure.id;
    const sheet=ph.figure.page===figure.page;
    const index=figure.exams.some(e=>e===ph.call+' · '+ph.no+' · '+ph.target);
    if(!panel&&!sheet&&!index)return [];
    const level=!ph.image?3:ph.approximate?2:panel?0:sheet?1:2;
    return [{row,level}];
  }).sort((a,b)=>a.level-b.level);
}
export const matchNames=['Panel bera','Orri bera, beste ikuspegi bat','Lotutako eskema','Izena soilik'];
export const normalizeAudio=(t:string)=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
export function searchNotes(notes:ClassClue[],query:string){
  const text=normalizeAudio(notes.flatMap(q=>[q.tag,q.text,q.study,q.why,q.code,q.time,classFigure(q.code)?.title]).join(' '));
  return normalizeAudio(query).trim().split(/\s+/).every(w=>text.includes(w));
}
