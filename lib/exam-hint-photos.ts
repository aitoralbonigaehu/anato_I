import { classClues, classCodes, type ClassClue } from './exam-class-study';

// Exact spans in the approved passages. Keep the whole paragraph available
// alongside the picture, particularly where a recording is hard to hear.
const highlights = new Map([
  ['11/23:22','Kontuz irudi hauekin, ze hau beti jausten da azterketan.'],
  ['13/28:22','Askotan, askotan azterketetan jausten da [ez da argi entzuten] eta seinalatzen dot enbor brakiozefaliko hori.'],
  ['24/05:07','Kontuz azterketan. Hemen jartzen badozue erronbentzefalo, zero.'],
  ['26/06:49','Ildo koroidea eta arteria hialoidea. Izen oso antzekoak baina ezberdinak.'],
  ['18/44:44','Hemen jartzen badozue kloaka-tolespena txarto. Hauek dira tolespen urogenitalak ze ja kloakarik ez dago.'],
  ['17/05:41','Kontuz azterketan. Bale? Ze hodixka pronefrikoak, hodixka mesonefrikoak, erraza da hor erratzea.'],
  ['20/20:01','Ahosabai bigunaren amaieran aurkituko dugu ubula edo kanpaitxoa. Azterketan ubula.'],
  ['11/36:00','Kontuz irudi hauekin ze askotan jausten dira azterketan.'],
  ['18/04:34','Gauza bat da bi hodi batuta edo lotuta egotea eta beste gauza bat da bi hodiak fusionatuta egotea.'],
  ['26/01:44','Sudur-plakoda, belarri-plakoda, baina ez begi-plakoda. Kristalino- plakoda.'],
  ['26/44:00','Nik definizioa ez dut eskatu. Eskatu dut izena. Eta izena da erretinaren erdiko arteria.'],
  ['19/21:21','Orduan zuentzako nik azterketan jartzen badot nondik datorren ointokia eta jartzen badozue bigarren arkua ondo dago.'],
  ['18/45:12','Kontuz horrelako gauzekin, bale? Ahozko azterketan eta irudiekin, irudien izenetan.'],
  ['17/39:43','Azterketarako pistak hartzen ez dozuez? Gero ez erratu, nerbio-sistema ikusi dogunean nerbio-sistemako egitura guztiak ere horiz agertuko dira.'],
]);
const key=(q:ClassClue)=>q.session+'/'+q.time;
const order=Array.from(highlights.keys());
function excerpt(q:ClassClue) {
  const quote=highlights.get(key(q));
  if(quote && q.text.includes(quote))return quote;
  const sentences=q.text.match(/[^.!?]+[.!?]+|[^.!?]+$/g)??[q.text];
  return (sentences.find(t=>t.length>=32&&/kontuz|begira|identifik|bereiz|gogoratu/i.test(t))
    ??sentences.find(t=>t.length>=38)??q.text).trim();
}

// K12 repeats K11. The uvula is labelled on the same classroom palate
// sequence, outside the shorter final handout.
export const hintPhotos=classClues
  .filter(q=>q.session!==12 && (q.code||key(q)==='20/20:01'))
  .map(q=>({...q,code:q.code||'SAB',explicit:q.tag==='Azterketa',
    priority:classCodes(q.topic).has(q.code||'SAB'),excerpt:excerpt(q)}))
  .sort((a,b)=>Number(b.explicit)-Number(a.explicit)
    || (a.explicit?order.indexOf(key(a))-order.indexOf(key(b)):0)
    || Number(b.priority)-Number(a.priority)||a.topic-b.topic);

export const topicHintCount=(n:number)=>hintPhotos.filter(q=>!n||q.topic===n).length;
