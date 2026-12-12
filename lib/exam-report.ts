import topics from '@/content/exam-analysis.json';
import stems from '@/content/exam-stems.json';
import atlas from '@/content/exam-image-order.json';

export const calls = ['Ohikoa 2021', 'Ez-ohikoa 2021', 'Ohikoa 2023', 'Ohikoa 2023–24', 'Ohikoa 2025–26', 'Ez-ohikoa 2025–26'];
export const short = ['O 21','E 21','O 23','O 23–24','O 25–26','E 25–26'];
const letters = 'ABCDEF';
const wording: Record<string, string> = stems;

// Only group stems after reviewing the target. An identical generic "choose the
// correct statement" shared by unrelated structures is not a match.
export const verbatim = [
  ['A1 C1','Bost aukerak ordena berean daude. Azken aukeraren transkripzioa apur bat aldatzen da.'],
  ['A2 D10','Bi kopietan bost aukera berak ageri dira, notokorda barne. Wuolah-ko 1. galderak lerro primitiboa dakar.'],
  ['A5 D11','Kopiek eskualdeko somita kopuruak ordena berean ematen dituzte.'],
  ['C11 D6','Bi kopietan kausa berak proposatzen dira ordena berean. A4 galderan tolespenaren planoa aldatzen da.'],
  ['B4 C13 E3','Korion motak errepikatzen dira. E3n ordena aldatu dute eta «parietala» ordez «paretakoa» erabili dute.'],
  ['D16 F6','Enuntziatu laburra bera da. Kopiak osatugabeak dira. Bietan zilbor-arteriaren lotura agertzen da.'],
  ['B10 C5','Lau aukera berdin. Bosgarrenean, B10ek ondestea dakar eta C5ek duodenoaren hirugarren zatia.'],
  ['E13 F11','Lehen bi aukerak eta laugarrena berdinak dira. Nefronaren inguruko esaldia eta maskuriaren aukera aldatu dituzte.'],
  ['B16 C4 D2','Bost aukerak ordena berean agertzen dira. F18n Müller ere sartu dute.'],
  ['C18 D8','Enuntziatua generikoa da, baina hiru aukera ere bat datoz. D8ko kopiak ez ditu bost aukerak jasotzen.'],
  ['B1 C8','Bost aukera berak daude ordena berean. E1ek ezezkoan galdetzen du eta aukerak aldatu dira.'],
].map(([ids, note]) => ({ ids: ids.split(' '), note }));

export const categories = (photos: boolean) => photos
  ? ['Izen bera','Egitura bera','Inguru bera','Loturarik gabe']
  : ['Enuntziatu bera','Helburu bera','Gai-atal bera','Loturarik gabe'];

const records = topics.map(r => {
  const tests = r.questions.map(q => ({ ...q, index: letters.indexOf(q.id[0]), original: wording[q.id], code: '' }));
  const pictures = atlas.figures.filter(f => f.topic === r.topic).flatMap(f => f.exams.map(exam => {
    const [date, n, text] = exam.split(' · ');
    const index = calls.indexOf(date);
    return { id: '#' + letters[index] + Number(n), index, text, original: text, code: f.code };
  })).sort((a,b) => a.index - b.index || Number(a.id.slice(2))-Number(b.id.slice(2)));
  return { ...r, tests, pictures };
});

export function examReport(photos: boolean, filter: number) {
  const cols = short.map((_, i) => i).filter(i => (!photos || i >= 3) && (filter === 1 || (filter === 0 ? i !== 1 && i !== 5 : i === 1 || i === 5)));
  const items = records.map(r => {
    const list = (photos ? r.pictures : r.tests).filter(q => cols.includes(q.index));
    const history = cols.map(i => list.filter(q => q.index === i).length);
    const hits = history.filter(Boolean).length;
    const mean = list.length / cols.length;
    const deviation = history.reduce((s,n) => s + Math.abs(n-mean),0) / cols.length;
    const questions = list.map(q => {
      const pairs = list.filter(b => b.index !== q.index).map(b => {
        const match = verbatim.find(g => g.ids.includes(q.id) && g.ids.includes(b.id));
        const linked = r.patterns.filter(p => p.refs.includes(q.id) && p.refs.includes(b.id));
        const same = linked.find(p => p.same);
        const structure = photos && [q.id,b.id].every(id => ['#D15','#E11'].includes(id));
        const category = match || (photos && q.text === b.text) ? 0 : (same || structure) ? 1 : linked.length ? 2 : 3;
        return { ...b, category, label: same?.name ?? linked[0]?.name ?? q.text, note: match?.note };
      }).filter(p => p.category < 3).sort((a,b) => a.category-b.category || a.index-b.index);
      return { ...q, category: pairs[0]?.category ?? 3, pairs };
    });
    const counts = [0,1,2,3].map(i => questions.filter(q => q.category === i).length);
    const prior = questions.filter(q => q.pairs.some(b => b.index < q.index)).length;
    return { topic: r.topic, questions, counts, hits, mean, deviation, history, prior };
  });
  const counts = [0,1,2,3].map(i => items.reduce((sum,r) => sum + r.counts[i],0));
  const timeline = cols.map(index => {
    const questions = items.flatMap(r => r.questions.filter(q => q.index === index));
    const best = questions.map(q => q.pairs.find(p => p.index < index)?.category ?? 3);
    return { index, total: questions.length, counts: [0,1,2,3].map(k => best.filter(x => x === k).length) };
  });
  return { cols, items, counts, timeline, total: counts.reduce((x,y) => x+y,0), prior: items.reduce((s,r) => s+r.prior,0) };
}
