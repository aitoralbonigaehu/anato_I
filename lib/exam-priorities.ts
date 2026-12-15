import early from '@/content/azterketa/selection-a.json';
import late from '@/content/azterketa/selection-b.json';
import digestio from '@/content/azterketa/selection-14.json';
import recognition from '@/content/azterketa/recognition.json';
import { pinById } from './exam-locations';

const spotById=new Map(recognition.flatMap(t=>t.spots.map(p=>[p.uid,p] as const)));
const chapters=[...early,digestio,...late].sort((a,b)=>a.topic-b.topic);
export const selections=chapters.map(t=>({...t,items:t.items.map((q,index)=>({
  ...q, index, level:index<5?0:index<10?1:2, spot:spotById.get(q.uid),pin:pinById.get(q.uid),
}))}));
export type Selection=typeof selections[number];
export const priorities=new Map(selections.map(t=>[t.topic,t]));
export const levels=['Lehenengo 5ak','Ondoren','Sakondu'];

// Each chapter starts with its five core targets. The short photo route only
// adds selected contrasts on the same diagram, alternate stages and structures
// that let the student connect a specific test question to a different arrow.
const related: Record<number,string[]> = {
  1:['01.09-2'], 2:['02.04-2'], 3:['03.01-5','03.19-0','03.19-1','03.19-2'],
  4:['04.01-1'], 6:['06.01-2'], 8:['08.01-4'],
  10:['10.02-1','10.02-2','10.02-3'], 11:['11.03-1','11.03-2','11.06-1'],
  12:['12.08-4','12.08-2','12.01-2','12.08-3'],
  14:['14.03-1','14.14-0','14.14-1','14.27-0','14.28-0','14.01-4',
    '14.08-0','14.21-0','14.27-1','14.27-2','14.28-1','14.24-0'],
  15:['15.01-5','15.02-4','15.05-4','15.05-5'],
  16:['16.02-2','16.01-2','16.09-0','16.09-1'],
  17:['17.03-1','17.02-1'], 18:['18.03-2','18.01-1'],
  19:['19.01-2','19.02-2','19.02-1'], 20:['20.01-3','20.03-2','20.02-1'],
  21:['21.07-3','21.07-1','21.07-2'],
};
export const photoSelections=selections.map(t=>{
  const kept=t.items.filter(item=>item.index<5||related[t.topic]?.includes(item.uid));
  const points=kept.map((item,index)=>({...item,index,pin:item.pin!,level:index<5?0:1}));
  const codes=Array.from(new Set(points.map(item=>item.pin.board.code)));
  const plates=codes.map(code=>{
    const targets=points.filter(p=>p.pin.board.code===code);
    return {code,targets,board:targets[0].pin.board};
  });
  return {topic:t.topic,rule:t.rule,points,plates};
});
export type PhotoPoint=typeof photoSelections[number]['points'][number];
