import { classCodes, type ClassClue } from './exam-class-study';

// Exact spans in the approved passages. Keep the whole paragraph available
// alongside the picture, particularly where a recording is hard to hear.
const key=(q:ClassClue)=>q.session+'/'+q.time;

function excerpt(q:ClassClue,highlights:Record<string,string>) {
  const quote=highlights[key(q)];
  if(quote && q.text.includes(quote))return quote;
  const sentences=q.text.match(/[^.!?]+[.!?]+|[^.!?]+$/g)??[q.text];
  return (sentences.find(t=>t.length>=32&&/kontuz|begira|identifik|bereiz|gogoratu/i.test(t))
    ??sentences.find(t=>t.length>=38)??q.text).trim();
}

// K12 repeats K11. The uvula is labelled on the same classroom palate
// sequence, outside the shorter final handout.
export function buildHints(classClues:ClassClue[], highlights:Record<string,string>){
  const order=Object.keys(highlights);
  return classClues
  .filter(q=>q.session!==12 && (q.code||key(q)==='20/20:01'))
  .map(q=>({...q,code:q.code||'SAB',explicit:q.tag==='Azterketa',
    priority:classCodes(q.topic).has(q.code||'SAB'),excerpt:excerpt(q,highlights)}))
  .sort((a,b)=>Number(b.explicit)-Number(a.explicit)
    || (a.explicit?order.indexOf(key(a))-order.indexOf(key(b)):0)
    || Number(b.priority)-Number(a.priority)||a.topic-b.topic);
}
