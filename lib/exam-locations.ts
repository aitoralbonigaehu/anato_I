import plates from '@/content/azterketa/locations.json';
import detail from '@/content/azterketa/test-photo.json';
import atlas from '@/content/exam-image-order.json';
import { photographicLinks, photosById, type PageFigure } from './exam-photos';

const catalog=new Map(atlas.figures.map(f=>[f.code,f]));
const groups=new Map(photographicLinks.map(c=>[c.id,c]));
const custom=new Set(['E5','F4','E9']);
const definitions=new Map(detail.map(row=>[row.id,row]));
// Additional class illustrations inferred from the lecture explanations.
// Keep them separate from the historical photo deck and its completion count.
const classPlates: typeof plates = [
  {code:'04.07',group:'tolespena',replace:false,masks:[],spots:[
    {name:'Aurreko hestea',x:25.4,y:36.7,refs:[]},
    {name:'Atzeko hestea',x:77.8,y:45.4,refs:[]},
  ]},
  {code:'05.02',group:'adina',replace:false,masks:[],spots:[
    {name:'Heste-lakioa zilborrestean',x:25.8,y:58.4,refs:[]},
    {name:'Zilborrestea',x:32.6,y:54,refs:[]},
  ]},
  {code:'06.02',group:'koriona',replace:false,masks:[],spots:[
    {name:'Hasierako zilbor-eraztuna',x:26.3,y:48.6,refs:[]},
    {name:'Hodi onfalomesenterikoa',x:22.1,y:82,refs:[]},
    {name:'Heste-lakioa',x:66.5,y:76.8,refs:[]},
    {name:'Zilbor-zaina',x:78.5,y:90.2,refs:[]},
  ]},
  {code:'14.07',group:'digestioa',replace:false,masks:[[.075,.52,.155,.095],[.235,.84,.195,.123]],spots:[
    {name:'Hodi koledokoa',x:39.2,y:66.4,refs:[]},
    {name:'Arearen atzeko hasikina',x:69,y:51.2,refs:[]},
    {name:'Arearen aurreko hasikina',x:38.1,y:75.2,refs:[]},
  ]},
  {code:'22.02',group:'begia',replace:false,masks:[],spots:[
    {name:'Erretinaren erdiko arteria',x:89.2,y:51.4,refs:[]},
    {name:'Arteria hialoidea',x:49.9,y:51.8,refs:[]},
  ]},
];
const makeBoard=({code,group,spots,masks,replace}:typeof plates[number])=>{
  const original=custom.has(code)?photosById.get(code)!.figure:catalog.get(code)!;
  // Rectangles are normalized against the visible crop. Belortzioak point
  // annotations already come from the course's annotated, unlabelled images.
  const parts=[...(replace?[]:original.parts),...masks.map(m=>[...m,1])];
  const figure:PageFigure={...original,parts};
  const card=groups.get(group)!;
  return {code,figure,card,spots};
};
const pinBoards=plates.map(makeBoard);

const boardPins=(board:ReturnType<typeof makeBoard>)=>board.spots.map((point,index)=>{
  const refs=point.refs.map(id=>photosById.get(id)!);
  const links=point.refs.map(id=>definitions.get(id)!);
  const tier=links.some(r=>r.core.length)?0:refs.length?1:2;
  return {...point,refs,links,tier,index,uid:board.code+'-'+index,board,topic:board.figure.topic};
});
export const pins=pinBoards.flatMap(boardPins);
export type ExamPin=typeof pins[number];
export const pinById=new Map(pins.map(pin=>[pin.uid,pin]));
export const classPinById=new Map(pinById);
for(const pin of classPlates.map(makeBoard).flatMap(boardPins)) classPinById.set(pin.uid,pin);
export const pinForPhoto=new Map(pins.flatMap(pin=>pin.refs.map(ref=>[ref.id,pin] as const)));
export const examPins=pins.filter(p=>p.refs.length);
export const byStudyOrder=[...pins].sort((a,b)=>a.tier-b.tier);
export const rowFor=(id:string)=>definitions.get(id)!;
export const platesCount=pinBoards.length;
export const samePanel=(pin:ExamPin)=>pins.filter(q=>q.board===pin.board);
export const pinSets=atlas.titles.map((title,i)=>({topic:i+1,title,items:byStudyOrder.filter(p=>p.topic===i+1)}));
export const orderForGroup=(id:string)=>byStudyOrder.filter(q=>q.board.card.id===id);
export function createPinDeck(pool:ExamPin[],size:number,seen:string[]=[]) {
  const prior=new Set(seen);
  // One target per plate on the first pass, then introduce neighbours.
  const pending=pool.map(p=>({p,random:Math.random()})).sort((a,b)=>
    Number(prior.has(a.p.uid))-Number(prior.has(b.p.uid))||a.p.tier-b.p.tier||a.random-b.random).map(({p})=>p);
  const out:ExamPin[]=[];
  while(pending.length&&out.length<size){
    const used=new Set<string>();
    for(let i=0;i<pending.length&&out.length<size;){
      const p=pending[i];
      if(used.has(p.board.code)){i++;continue;}
      used.add(p.board.code);
      out.push(pending.splice(i,1)[0]);
    }
  }
  return out;
}

export const linksByPhoto=detail.map(r=>{
  const photo=photosById.get(r.id)!;
  const card=photographicLinks.find(c=>c.refs.includes(r.id))!;
  return {...r,photo,card,pin:pinForPhoto.get(r.id)};
});
export type LinkRow=typeof linksByPhoto[number];
export const buckets=['core','option','zone'] as const;
export type Relation=typeof buckets[number];
export const types=['Galdera edo erantzuna','Aukera edo zalantza','Inguruko kontzeptua'];
export const when=['Deialdi guztiak','Deialdi berean','Aurreko testetan','Ohikoetako testak','Ez-ohikoetako testak'];
export function compareWithin(scope:number,photoCall=''){
  return linksByPhoto.filter(r=>!photoCall||r.id[0]===photoCall).map(r=>{
    const allowed=(test:string)=>scope===1?test[0]===r.id[0]:scope===2?test[0]<r.id[0]:scope===3?'ACDE'.includes(test[0]):scope===4?'BF'.includes(test[0]):true;
    const core=r.core.filter(allowed),option=r.option.filter(allowed),zone=r.zone.filter(allowed);
    return {...r,core,option,zone,level:core.length?0:option.length?1:zone.length?2:3};
  }).sort((a,b)=>a.level-b.level||b.core.length-a.core.length||b.option.length-a.option.length||a.photo.topic-b.photo.topic);
}
export function bridgeSummary(rows:ReturnType<typeof compareWithin>){
  const count=[0,1,2,3].map(n=>rows.filter(r=>r.level===n).length);
  const testCounts=buckets.map((_,i)=>new Set(rows.flatMap(r=>buckets.slice(0,i+1).flatMap(k=>r[k]))).size);
  return {count,testCounts,total:rows.length};
}
