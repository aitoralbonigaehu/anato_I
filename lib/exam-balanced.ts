import type { ClassMaterial } from './exam-class-context';
import { classFigure, classSelections } from './exam-class-study';
import { photoSelections } from './exam-priorities';
import { moment, photoHistory } from './exam-audio';
import { createEvidence } from './exam-evidence-order';
import { bridgeSummary, compareWithin, linksByPhoto } from './exam-locations';
import { buildHints } from './exam-hint-photos';

const unique=<T,>(values:T[])=>Array.from(new Set(values));
const warnedTarget:Record<string,string>={
  '11.01':'Muskulu-trenkada, konoa eta arteria-enborra',
  '11.10':'Bi septumak eta haien zuloak',
  '12.07':'Enbor brakiozefalikoa',
  '15.02':'Hodixka eta hodi mesonefrikoa',
  '15.04':'Endodermoa ebaki honetan',
  '16.07':'Hodi elkartuak eta fusionatuak',
  '16.09':'Tolespen urogenitalak eta ezpain-eskrotalak',
  '17.04':'Entzumen-hezurtxoen jatorria',
  SAB:'Ubula eta ahosabai biguna',
  '20.01':'Metentzefaloa eta mielentzefaloa',
  '22.03':'Kristalinoaren plakoda',
  '22.01':'Ildo koroidea eta arteria hialoidea',
  '22.02':'Erretinaren erdiko arteria',
};
export const overlap={
  all:bridgeSummary(compareWithin(0)),
  same:bridgeSummary(compareWithin(1)).count[0],
  earlier:bridgeSummary(compareWithin(2)).count[0],
};
export const supplementNotes:Record<number,string>={
  15:'K17 · 25:36 — Irakasleak irudi osagarriak azterketatik kanpo utzi ditu. Ez dugu identifikatu zein orri ziren. Ez baztertu gernu-sistemako gainerako irudiak.',
  17:'K19 · 45:25 — Timo garatua erakusten duen ebaki osagarria ez da sartuko. Ez dago orri zehatza baieztatuta. Faringe-poltsak eta haien eratorriak landu.',
  21:'K25 · 23:43 — Kupula eta zilioak erakusteko irudi osagarriak ez dira ikasi behar. Ez dugu baieztatu atlasaren zein panel ziren.',
};

// Keep the curricular target separate from the reconstructed diagram. In particular,
// a lecturer may describe a sequence without identifying its exact slide.
export function studyPlan(material:ClassMaterial){
  const hints=buildHints(material.clues,material.highlights);
  const evidence=createEvidence(material.clues,material.signals);
  return classSelections.map(({topic,plates},index)=>{
    const guided=material.emphasis.find(r=>r.topic===topic)?.items??[];
    const written=material.transfer.find(r=>r.topic===topic)?.items??[];
    const lectures=hints.filter(h=>h.topic===topic).sort(evidence.compare);
    const old=[...plates,...photoSelections[index].plates];
    const blocks=material.signals.find(r=>r.topic===topic);
    const omitted=guided.filter(q=>q.kind==='exclude');
    const local=linksByPhoto.filter(p=>p.photo.topic===topic);
    const codes=unique([...guided,...written,...lectures,...old,...local.map(row=>row.photo)].map(p=>p.code));
    const candidates=codes.flatMap(code=>{
      const figure=classFigure(code);
      if(!figure||figure.topic!==topic||omitted.some(q=>q.code===code))return [];
      const focus=guided.filter(q=>q.code===code);
      const tasks=written.filter(q=>q.code===code);
      const notes=lectures.filter(q=>q.code===code);
      const warnings=notes.filter(x=>x.explicit);
      const pins=old.find(p=>p.code===code)?.targets??[];
      const matches=photoHistory(code);
      const exact=matches.filter(m=>m.level===0);
      const terms=blocks?.signals.filter(x=>notes.some(q=>x.moments.includes(moment(q))))??[];
      const tested=terms.filter(x=>x.tests.length||x.parts.length);
      const lesson=!!(focus.length||notes.length);
      const fromTest=!!tasks.length;
      const repeats=unique(notes.map(moment)).length;
      // Use past photographic matches only to break ties. Never add occurrences
      // from the same transcription, question bank and exam as independent votes.
      const cues=[
        Number(warnings.some(q=>evidence.note(q).tier===1)),
        Number(warnings.length>0),Number(lesson&&fromTest),
        Number(focus.length>0||fromTest),Number(focus.some(q=>q.kind==='contrast')),
        Number(tested.length>0),Number(repeats>=2),Number(lesson),
        Number(exact.length>0),Number(pins.length>0),
      ];
      const historical=exact.length?exact:matches;
      const prior=historical.find(x=>x.row.core.length)??historical[0];
      return [{topic,code,figure,focus,tasks,notes,warnings,pins,matches,exact,terms,cues,
        caption:(warnings.length&&warnedTarget[code])||focus[0]?.label||tasks[0]?.label||figure.title,
        prompt:warnings[0]?.study||focus[0]?.why||tasks[0]?.why||notes[0]?.study||pins[0]?.reason||prior?.row.tip||figure.title}];
    }).sort((a,b)=>{
      for(let j=0;j<a.cues.length;j++)if(a.cues[j]!==b.cues[j])return b.cues[j]-a.cues[j];
      return a.code.localeCompare(b.code);
    });
    const first=candidates.filter(p=>p.warnings.length);
    type Pick=typeof candidates[number];
    function include(test:(p:Pick)=>boolean,limit:number) {
      if(first.length>=limit)return;
      const next=candidates.find(p=>!first.includes(p)&&test(p));
      if(next)first.push(next);
    }
    // Reserve room for a different view, even when the familiar ones have
    // many exam records. An absent photo is not evidence that it won't be asked.
    const extra=(p:Pick)=>!p.exact.length&&!!(p.focus.length||p.tasks.length||p.notes.length);
    include(()=>true,1);
    if(!first.some(extra))include(extra,4);
    if(!first.some(p=>p.tasks.length))include(p=>p.tasks.length>0,3);
    if(!first.some(p=>p.focus.length))include(p=>!!p.focus.length,3);
    include(()=>true,2);
    // Keep an observed anchor when the original panel survives. Do not
    // displace warnings, or infer a repeat from an adjacent diagram.
    const anchors=candidates.filter(p=>p.exact.length).sort((a,b)=>
      Number(b.exact.some(x=>x.row.core.length))-Number(a.exact.some(x=>x.row.core.length))
      ||b.exact.length-a.exact.length);
    if(first.length<3 && candidates.length>3 && anchors.length && !first.some(p=>p.exact.length)) first.push(anchors[0]);
    const rest=candidates.filter(p=>!first.includes(p));
    const review=rest.filter(p=>p.focus.length||p.tasks.length);
    const complement=(test:(p:Pick)=>boolean)=>{
      const next=rest.find(p=>!review.includes(p)&&test(p));
      if(next&&review.length<3)review.push(next);
    };
    if(anchors.length&&![...first,...review].some(p=>p.exact.length))review.push(anchors[0]);
    if(![...first,...review].some(p=>p.matches.length))complement(p=>p.matches.length>0&&p.pins.length>0);
    complement(p=>p.pins.length>0);
    if(!review.length)complement(()=>true);
    return {topic,first,review,omitted,total:local.length,direct:local.filter(x=>x.core.length).length,
      entries:[...first,...review],blocks:blocks?.blocks??0};
  });
}
export type Plan=ReturnType<typeof studyPlan>[number];
export type PlanImage=Plan['entries'][number];
