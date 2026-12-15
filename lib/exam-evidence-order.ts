import { moment, photoHistory } from './exam-audio';
import type { ClassClue } from './exam-class-study';
import type { AudioTopic } from './exam-class-context';

type Signal=AudioTopic['signals'][number];
type Evidence={tier:number;label:string;reason:string};
const recurring=['11/23:22','13/28:22','11/36:00'];
const general=new Set(['17/00:21','26/43:12','26/47:24','26/47:45','26/48:08','26/48:48']);
const codeFor=(q:ClassClue)=>moment(q)==='20/20:01'?'SAB':q.code;

// Reviewed targets, not every term spoken during a warning. In K13 the two
// branches help locate the trunk. Only the trunk is the named target.
const targets:Record<string,string[]>={
  '11/23:22':['Arteria-konoa','Arteria-enborra'],
  '13/28:22':['Enbor brakiozefalikoa'],
  '17/05:41':['Mesonefrosa','Pronefrosa'],
  '18/44:44':['Tolespenak'],
  '18/45:12':['Tolespenak'],
  '19/21:21':['Faringe-arkuak'],
  '20/20:01':['Aho-sabaia'],
  '26/01:44':['Kristalinoa'],
  '26/06:49':['Arteria hialoidea','Ildo koroidea'],
  '26/43:41':['Arteria hialoidea','Ildo koroidea'],
  '26/44:00':['Erretinaren erdiko arteria'],
};

export function createEvidence(clues:ClassClue[],signals:AudioTopic[]){
  const distinct=clues.filter(q=>q.session!==12);
  const warnings=distinct.filter(q=>q.tag==='Azterketa'&&!general.has(moment(q)));
  const warned=new Set(warnings.map(moment));
  const warnedPanels=new Set(warnings.map(codeFor).filter(Boolean));
  const byTime=new Map<string,string[]>();
  for(const row of signals)for(const entry of row.signals){
    if(!entry.tests.length&&!entry.parts.length)continue;
    for(const k of entry.moments)byTime.set(k,[...(byTime.get(k)??[]),entry.label]);
  }
  const panels=[...new Set(distinct.map(codeFor).filter(Boolean))];
  const history=new Map(panels.map(code=>[code,photoHistory(code)[0]?.level]));
  function note(q:ClassClue):Evidence {
    const k=moment(q);
    if(q.session===12)return {tier:7,label:'Bikoiztua',reason:'K11rekin gainjartzen da. Behin bakarrik zenbatu da.'};
    if(warned.has(k)){
      if(recurring.includes(k))return {tier:1,label:'Maiz galdetua',reason:k==='11/23:22'
        ?'Irakasleak dio irudi hauek beti agertzen direla azterketan.'
        :k==='13/28:22'?'Irakasleak dio enbor hau maiz seinalatzen duela azterketan.'
        :'Irakasleak dio irudi hauek maiz agertzen direla azterketan.'};
      return {tier:2,label:'Zuzeneko abisua',reason:'Irakasleak azterketarako zer bereizi edo nola erantzun zehaztu du.'};
    }
    const code=codeFor(q);
    const level=history.get(code);
    if(level===0)return {tier:3,label:'Panel bera',reason:'Lotutako panela aurreko azterketa batean ageri da. Gezia bestelakoa izan daiteke.'};
    if(warnedPanels.has(code))return {tier:4,label:'Beste abisu bat',reason:'Irudi honi lotutako beste pasarte batean azterketaz ohartarazi du irakasleak.'};
    if(level===1)return {tier:4,label:'Orri bera',reason:'Aurreko azterketan orri bereko beste ikuspegi bat erabili zuten.'};
    if(level===2)return {tier:4,label:'Antzeko eskema',reason:'Aurreko irudi batekin badu lotura, baina panel bera denik ezin da baieztatu.'};
    if(level===3)return {tier:4,label:'Izena jasota',reason:'Aurreko azterketako egituraren izena gorde da. Irudia ezin da egiaztatu.'};
    const terms=byTime.get(k);
    if(terms?.length)return {tier:4,label:'Termino bera',reason:'Pasarteko termino bat aurreko galdera batean ageri da ('+terms.join(', ')+').'};
    if(general.has(k)||q.tag==='Kontrola'||q.tag==='Ahozkoa'){
      return {tier:6,label:general.has(k)?'Ohar orokorra':q.tag,reason:'Ohar honek ez du azken azterketako galdera zehatzik iragartzen.'};
    }
    return {tier:5,label:'Klaseko pista',reason:'Klaseko azalpena da. Ez da aurkitu azterketarekiko lotura zuzenik.'};
  }
  function compare(a:ClassClue,b:ClassClue){
    return note(a).tier-note(b).tier||recurring.indexOf(moment(a))-recurring.indexOf(moment(b))
      ||(history.get(codeFor(a))??4)-(history.get(codeFor(b))??4)
      ||Number(warnedPanels.has(codeFor(b)))-Number(warnedPanels.has(codeFor(a)))
      ||a.session-b.session||a.time.localeCompare(b.time);
  }
  function signal(entry:Signal):Evidence {
    const direct=entry.moments.filter(k=>warned.has(k)&&targets[k]?.includes(entry.label));
    if(direct.some(k=>recurring.includes(k)))return {tier:1,label:'Maiz galdetua',reason:'Kontzeptua maiz galdetzen den irudi edo egitura bati buruzko abisuan ageri da.'};
    if(direct.length)return {tier:2,label:'Zuzeneko abisua',reason:'Irakasleak kontzeptu honi buruzko abisu zehatza eman du.'};
    if(entry.tests.length)return {tier:3,label:'Testean agertua',reason:'Terminoa aurreko test bateko galderan edo haren laburpenean ageri da.'};
    if(entry.parts.length)return {tier:4,label:'Partzialean agertua',reason:'Terminoa partzialeko galdera batean ageri da.'};
    return {tier:5,label:'Klaseko aipamena',reason:'Aipamen kopuruak klaseko maiztasuna adierazten du.'};
  }
  function compareSignals(a:Signal,b:Signal){
    return signal(a).tier-signal(b).tier||b.tests.length-a.tests.length||b.parts.length-a.parts.length||b.hits-a.hits;
  }
  return {note,signal,compare,compareSignals};
}
