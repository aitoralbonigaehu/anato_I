/** Server-side adapter. Keep the scene registry and full notes out of the client deck picker. */
import { getWeek } from '@/content/registry';
import { NOTES, sectionOf } from '@/content/notes';
import { allBlue, blockText, expandNotes, notesOf, sentenceText } from '@/content/notes-text';
import { blueSteps, taughtBeat } from '@/lib/sim/skip-blue';
import type { StageDef, WeekDef } from '@/lib/sim/types';
import { blueShare, deckOf } from './index';
import type { Deck, DeckSlide } from './types';
import { frameHeads } from './course-heads';
import { recall } from './course-recall';
import { earlyMaps } from './maps-early';
import { headMaps } from './maps-head';
import { neuroMaps } from './maps-neuro';
import { motionMaps } from './maps-motion';

const standalone = (q: string) => q.endsWith('?') &&
  !/haueta|ondoren(go|etako)|beheko .*zein|haue(tako|n artean)|zein .*da zuzena|zer ordena da zuzena|zein EZ da gandor|zein informazio EZ da talamotik/i.test(q);

/** Some spoken cues point at overlays, camera positions or a colour key
 * specific to the simulator. The original source remains in the notes panel. */
export function studyWording(text: string) {
  return text
    .replace(' Zuriz inguratutako zelulen arrastoak jatorria eta helmuga lotzen ditu.', '')
    .replace(' (ikus arrastoa)', '')
    .replace('A irudian: marra laranja da notokordaren luzera. ', '')
    .replace('B mozketan ikusten da: erdiko zelula moreak', 'Erdiko zelulak')
    .replace('Jarraitu bide laranjako zelulei: hodi neuralaren', 'Zelulak hodi neuralaren')
    .replace(' Irudian helmuga horietara doazen zelulak eta ondorengo bereizketa jarrai ditzakezu.', '')
    .replace('Zazpi somitomero, zazpi kolore:', 'Zazpi somitomero:')
    .replace(' Lau muskulu, kolore gorri berean.', '')
    .replace('4. gaiko gandor neurala, kolore berean', '4. gaiko gandor neurala')
    .replace('Taula: domeinu primaxiala', 'Domeinu primaxiala')
    .replace('Hemen faringe-hestea atzetik ikusten duzu, apunteetako irudian bezala: V bat.', 'Atzetik ikusita, faringe-hesteak V forma du.')
    .replace('Zuriz nabarmendutakoak dira ikasi beharrekoak, bi arkuren artean banatzen direlako:', 'Gogoratu bi arkuren artean banatzen diren egiturak:')
    .replace(' Kontuz koloreekin: apunteen irudian berdez dago; hemen IV. arkua beti gorria da.', '')
    .replace(' (irudian moztuta)', '')
    .replace(' (mielinizatuak, zuriz irudikatuak)', ' (mielinizatuak)')
    .replace(' (laranja)', '')
    .replace(' (gorriz)', '')
    .replace(' (irudian marra berdea)', '')
    .replace(' (urdina)', '')
    .replace(' (horia)', '')
    .replace(' (gorria)', '')
    .replace(' (laranjak)', '')
    .replace(', gorriz;', ';')
    .replace(', berdez.', '.')
    .replace('Goikoak, horiz,', 'Goikoak,');
}

function slideOf(w: WeekDef, stage: StageDef): DeckSlide {
  const key = w.week + '/' + stage.id;
  const maps = w.week <= 6 ? earlyMaps : w.week <= 9 ? motionMaps : w.week <= 18 ? headMaps : neuroMaps;
  const map = maps[w.week + '-' + stage.id] ?? maps[stage.id];
  // The earlier transcriptions do not carry inline blue spans. Only skip
  // entirely blue passages, so mixed steps keep every taught sentence.
  const flags = blueSteps(stage).map((blue, i) => {
    if (w.week !== 8 && w.week !== 9) return blue;
    const refs = expandNotes(stage.beats[i].notes);
    return blue || (refs.length > 0 && refs.every(id => blueShare(w.week, id) >= 0.9));
  });
  // Group 31's transcript reverses the order. The source caveat is removed
  // by its plain variant, so keep the distinction explicit in both study modes.
  // StatPearls, Anatomy, Central Nervous System, Embryology:
  // https://www.ncbi.nlm.nih.gov/books/NBK542179/
  const beats = key !== '21/plaka-neurala' ? stage.beats : stage.beats.map(b => {
    if (!b.notes?.includes('w21/9/p3/s3')) return b;
    const note = '31. taldeko apunteetan ordena alderantziz ageri da.';
    return {
      ...b,
      compareLabel: 'Neuroporoen itxiera',
      text: `StatPearls-en arabera, aurreko neuroporoa 25. egunaren inguruan ixten da eta atzekoa 28.aren inguruan. ${note}`,
      plain: {
        ...b.plain,
        idea: 'Aurreko neuroporoa ixten da lehenik eta atzekoa gero.',
        text: `StatPearls-en arabera, aurreko neuroporoa ixten da lehenik eta atzekoa gero. ${note}`,
      },
    };
  });
  const mixed = !flags.every(Boolean) && (flags.some(Boolean) || beats.some(b => b.plain));
  const taught = beats.map(taughtBeat);
  const visible = taught.filter((_, i) => !flags[i]);
  // The narration and notes disagree on the cartilage origin. Use the notes'
  // wording (w8/5.4/p5/s2), also used by the stage summary and topic quiz.
  const ribs = key === '8/saihetsak';
  const steps = beats.map((b, beat) => {
    const cartilage = ribs && b.notes?.includes('w8/5.4/p5/s2');
    const head = frameHeads[key]?.[beat] ?? taught[beat].compareLabel ?? taught[beat].idea ?? stage.title;
    return {
      beat, notes: b.notes ?? [], untaught: flags[beat],
      head: cartilage ? 'Saihets kartilagoa' : studyWording(head),
      text: cartilage ? 'Apunteen arabera, aurreko atala (saihets kartilagoa) alboko mesodermoaren paretako orritik zuzenean sortzen da.' : studyWording(b.text),
      ...(b.plain?.text && { plainText: studyWording(b.plain.text) }),
    };
  });

  // Prefer a question the learner can answer without seeing the alternatives.
  const ask: DeckSlide['ask'] = [];
  if (recall[key]) ask.push(recall[key]);
  for (const b of visible) {
    const q = b.ask;
    if (q && standalone(q.q) && !ribs) ask.push([q.q, q.options[q.answer]]);
  }
  // The topic quiz has no taught-only variant. On mixed slides use only
  // the curated recall prompt and questions from the visible, adapted beats.
  if (!mixed && !recall[key]) {
    for (const q of w.quiz) {
      if (q.stageId === stage.id && standalone(q.question)) ask.push([q.question, q.explanation]);
    }
  }

  // A mixed stage's general introduction and recap may contain skipped material.
  // Restrict those to the same taught wording as the simulator's default mode.
  const summary = mixed ? visible.map(b => b.exam ?? b.key ?? b.idea ?? b.text) : stage.keyPoints;
  const warnings = mixed ? visible.flatMap(b => b.caution ? [b.caution] : []) : stage.cautions ?? [];
  const lead = ribs ? stage.keyPoints[0] : mixed ? visible[0].idea ?? visible[0].text : stage.subtitle!;
  return {
    kind: 'slide', id: stage.id, title: stage.title, stage: stage.id,
    section: sectionOf(w.week, stage.id)!.section.n,
    map, lead: studyWording(lead), steps, exam: [...new Set(summary.map(studyWording))], ask: ask.slice(0, 3),
    ...(warnings.length > 0 && { warn: warnings.map(text => ({text, notes: []})) }),
  };
}

/** Keep extra sentences beside the nearest cited passage in the same section.
 * Whole sections without a scene stay separate, never attributed to a different stage. */
function indexNotes(week: number, slides: DeckSlide[]) {
  const cited = new Map<string, DeckSlide[]>();
  for (const slide of slides) {
    slide.notes = [];
    for (const id of expandNotes(slide.steps.flatMap(step => step.notes))) {
      const owners = cited.get(id) ?? [];
      owners.push(slide);
      cited.set(id, owners);
    }
  }
  const blocks = notesOf(week);
  const extraNotes: NonNullable<Deck['extraNotes']> = [];
  for (const section of new Set(blocks.map(b => b.section))) {
    const own = blocks.filter(b => b.section === section);
    const sentences = own.filter(b => !['title', 'toc', 'h1', 'h2'].includes(b.kind))
      .flatMap(b => b.sentences).filter(s => !/^[-\s]*$/.test(sentenceText(s)));
    if (!sentences.length) continue;
    const anchors = sentences.flatMap((s, i) => cited.has(s.id) ? [i] : []);
    if (!anchors.length) {
      const heading = own.find(b => b.kind === 'h1' || b.kind === 'h2');
      extraNotes.push({
        title: heading ? blockText(heading) : section === 'intro' ? 'Sarrera' : section,
        sentences: sentences.map(s => ({text: sentenceText(s), blue: allBlue(s) || blueShare(week, s.id) >= 0.5})),
      });
      continue;
    }
    let nearest = 0;
    sentences.forEach((s, i) => {
      if (nearest + 1 < anchors.length && anchors[nearest + 1] - i < i - anchors[nearest]) nearest++;
      const owners = cited.get(s.id) ?? cited.get(sentences[anchors[nearest]].id)!.slice(0, 1);
      for (const slide of owners) slide.notes!.push(s.id);
    });
  }
  return extraNotes;
}

export function courseDeckOf(week: number): Deck | null {
  const w = getWeek(week);
  if (!w || deckOf(week)) return null;
  const items = w.stages.map(stage => slideOf(w, stage));
  const sections = NOTES[week]
    .filter(s => items.some(item => item.section === s.n || item.section.startsWith(s.n + '.')))
    .map(s => ({number: s.n, title: s.title}));
  return {week, title: w.title, sections, items, extraNotes: indexNotes(week, items)};
}
