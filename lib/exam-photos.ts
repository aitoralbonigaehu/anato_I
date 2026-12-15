import cards from '@/content/azterketa/photo-links.json';
import atlas from '@/content/exam-image-order.json';
import topics from '@/content/exam-analysis.json';
import bank from '@/content/exam-bank.json';
import stems from '@/content/exam-stems.json';
import { short } from './exam-report';

export type PhotoCard = (typeof cards)[number];
export type PageFigure = typeof atlas.figures[number];
export const photographicLinks = cards;
export const groupNames: Record<string,string> = {
  same:'Marrazki bera, beste gezia', serie:'Lamina bereko beste panela',
  target:'Egitura bera', near:'Lotutako egiturak', single:'Helburu bakarra',
  study:'Apunteetako ariketa', partial:'Partzialeko helburua',
};
export const linkTypes = ['Egitura bera','Jatorria edo lotura zuzena','Gai-atal bera'];
const codeMap = new Map(atlas.figures.map(f=>[f.code,f]));
const writing:Record<string,string> = stems;
export const testsById = new Map(topics.flatMap(t=>t.questions.map(q=>[q.id,{...q,topic:t.topic,original:writing[q.id]}] as const)));
export const bankById = new Map(bank.map(q=>[q.id,q]));
export const asCall = (id:string) => short['ABCDEF'.indexOf(id[0])]+' · '+id.slice(1);
export const byNumber = atlas.titles.map((title,i)=>({title,topic:i+1,cards:cards.filter(q=>q.topics.includes(i+1))}));

// The original index sometimes points to a neighbouring teaching drawing.
// Prefer the panel actually reproduced in the transcription when it survives.
const usePanel:Record<string,string> = {D11:'18.03',E6:'02.04',E7:'11.06',F7:'14.25',F8:'12.08',F14:'11.05'};
const seeAlso = new Set(['E3','E10','F2','F3','F13','F15']);
const records=atlas.figures.flatMap(f=>f.exams.map(entry=>{
  const [call,no,target] = entry.split(' · ');
  const id=(call.includes('23–24')?'D':call.startsWith('Ez')?'F':'E')+Number(no);
  const image = !id.startsWith('D')&&id!=='E12';
  const face = codeMap.get(usePanel[id]) ?? f;
  const figure = id==='E9' ? {
    ...face, id:'18-19#sabaia',page:'18-19',size:[848,1044],crop:[.473,.295,.994,.544],
    source:'Ahosabaia · 18–19',title:'Aho-sabaiko gandorrak',
    parts:[[.245,.07,.155,.13,1],[.12,.205,.28,.19,1],[.012,.602,.332,.19,1]],
  } : id==='E5' ? {
    ...face, id:face.id+'-kopa',title:'Kopa eta ildoa',crop:[.473,.245,.798,.396],
    parts:[[.18,.065,.37,.11,1],[0,.39,.45,.115,1],[.435,.812,.24,.18,1]],
  } : id==='F4' ? {
    ...face, id:face.id+'-xixkua',title:'Xixkua ebakian',crop:[.20,.279,.56,.434],
    parts:[[.59,.435,.409,.138,1],[.222,.79,.25,.195,1]],
  } : face;
  return {id,call,no,target,figure,code:face.code,image,approximate:seeAlso.has(id),topic:f.topic};
}));
export const photosById=new Map(records.map(q=>[q.id,q]));
export const photoCount=records.filter(q=>q.image).length;
export const photoCalls=['D','E','F'].map(letter=>({
  letter,name:short['ABCDEF'.indexOf(letter)],
  total:records.filter(q=>q.id.startsWith(letter)).length,
  saved:records.filter(q=>q.image && q.id.startsWith(letter)).length,
}));
export const evidenceFor = (card:PhotoCard)=>card.refs.map(id=>photosById.get(id)!);
// A region may contain additional views, e.g. E1 (thalamus) beside the E8/F1 pair.
const verified:Record<string,string[]> = {
  burezurra:['E15','F10'],koriona:['E4','F6'],xixkuak:['E8','F1'],
  bihotza:['E7','F14'],begia:['E5','F4'],hodiak:['E14','F12'],lotailuak:['E13','F7'],
};
export const confirmedPair=(card:PhotoCard)=>(verified[card.id]??[]).map(id=>photosById.get(id)!);
export const caseFigures = (card:PhotoCard) => {
  const relevant=evidenceFor(card);
  const options = relevant.map(e=>e.figure);
  for (const code of card.figs) {
    const figure = codeMap.get(code);
    if(figure)options.push(figure);
  }
  return [...new Map(options.map(f=>[f.id,f])).values()];
};
export const patterns = [
  { title:'Maiz aldatzen den gezia', groups:['same','serie'] },
  { title:'Egitura eta ingurua', groups:['target','near','single'] },
  { title:'Partzialak eta oinarria', groups:['partial','study'] },
];
export const ordered = patterns.flatMap(section=>cards.filter(q=>section.groups.includes(q.group)));
export const usedTests = new Set(cards.flatMap(g=>g.links.flatMap(link=>link.exams)));
export const usedSources = new Set(cards.flatMap(c=>c.links.flatMap(link=>link.bank)));
