import { describe, expect, it } from 'vitest';
import { getWeek } from '@/content/registry';
import { notesOf, sentenceText } from '@/content/notes-text';
import { blueShare, deckOf, slideRefs, stepNotTaught, type DeckItem, type DeckSlide } from '@/content/apunteak';
import { expandNotes } from '@/content/notes-text';
import { courseDeckOf, studyWording } from '@/content/apunteak/course-deck';
import { frameHeads } from '@/content/apunteak/course-heads';
import { mapMentions, visibleParts } from '@/content/apunteak/study-map';
import { planStudy } from '@/content/apunteak/study-guide';
import { blueSteps, taughtBeat } from '@/lib/sim/skip-blue';

const ids = [1, 2, 3, 4, 5, 6, 8, 9, 17, 18, 19, 20, 21, 22];

describe.each(ids)('Simulator-backed notes, topic %i', week => {
  const w = getWeek(week)!;
  const deck = courseDeckOf(week)!;
  const slides = deck.items.filter((item): item is DeckSlide => item.kind === 'slide');

  it('has a labelled study diagram for every step without loading a simulation', () => {
    for (const slide of slides) {
      const map = slide.map!;
      expect(map?.view.trim(), slide.id).toBeTruthy();
      expect(map.key.trim(), slide.id).toBeTruthy();
      for (const p of map.parts) {
        expect(p.d, slide.id).toMatch(/^M/);
        expect(p.d, slide.id).not.toMatch(/NaN|undefined|Infinity/);
        expect(p.color, slide.id).toBeGreaterThanOrEqual(0);
        expect(p.color, slide.id).toBeLessThan(7);
        expect(p.at, slide.id).toBeLessThan(slide.steps.length);
        expect(p.at, slide.id).toBeLessThan(p.until ?? Infinity);
      }
      for (const { beat } of slide.steps) {
        const parts = visibleParts(map, beat).filter(p => p.name);
        expect(parts.length, slide.id + '/' + beat).toBeGreaterThan(0);
        expect(parts.some(p => p.at === beat || p.focus?.includes(beat)), slide.id + '/' + beat).toBe(true);
        for (const side of ['left', 'right']) {
          expect(parts.filter(p => p.side === side).length, slide.id).toBeLessThanOrEqual(4);
        }
      }
    }
  });

  it('keeps the original frame order, taught wording and distinct captions', () => {
    expect(slides.map(s => s.id)).toEqual(w.stages.map(s => s.id));
    expect(new Set(slides.map(s => s.id)).size).toBe(slides.length);
    slides.forEach((s, i) => {
      const stage = w.stages[i];
      expect(s.stage).toBe(s.id);
      expect(deck.sections.some(section => section.number === s.section)).toBe(true);
      expect(s.steps.map(step => step.beat)).toEqual(stage.beats.map((_, beat) => beat));
      const expected = blueSteps(stage).map((blue, k) => {
        const refs = expandNotes(stage.beats[k].notes);
        return blue || ([8, 9].includes(week) && refs.length > 0 && refs.every(id => blueShare(week, id) >= 0.9));
      });
      expect(s.steps.map(step => stepNotTaught(week, step))).toEqual(expected);
      expect(new Set(s.steps.map(step => step.head)).size, s.id).toBe(s.steps.length);
      const captions = frameHeads[week + '/' + s.id];
      if (captions) expect(captions.length, s.id).toBe(stage.beats.length);
      s.steps.forEach((step, beat) => {
        expect(step.head.trim()).toBeTruthy();
        expect(step.text.trim()).toBeTruthy();
        if (week === 21 && s.id === 'plaka-neurala' && beat === 3) {
          // Group 31's original notes reverse the textbook order of neuropore closure.
          for (const text of [step.plainText, step.text]) {
            expect(text).toContain('StatPearls');
            expect(text).toContain('31. talde');
            expect(text).toContain('alderantziz');
          }
        } else if (stage.beats[beat].plain) {
          expect(step.plainText ?? step.text).toBe(studyWording(taughtBeat(stage.beats[beat]).text));
        }
      });
    });
  });

  it('offers a lead, revision points and at least one retrieval question per stage', () => {
    for (const s of slides) {
      expect(s.lead.trim(), s.id).toBeTruthy();
      expect(s.exam.length, s.id).toBeGreaterThan(0);
      expect(s.ask.length, s.id).toBeGreaterThan(0);
      for (const [q, a] of s.ask) {
        expect(q, s.id).toMatch(/\?$/);
        expect(a.trim(), s.id).toBeTruthy();
      }
    }
  });

  it('keeps every source sentence on a slide or in an unillustrated section', () => {
    const notes = notesOf(week);
    const all = new Set(notes.flatMap(b => b.sentences.map(s => s.id)));
    const refs = new Set(slides.flatMap(slideRefs));
    expect([...refs].filter(id => !all.has(id))).toEqual([]);
    const extra = deck.extraNotes?.flatMap(section => section.sentences.map(s => s.text)) ?? [];
    const missing = notes.filter(b => !['title', 'toc', 'h1', 'h2'].includes(b.kind))
      .flatMap(b => b.sentences)
      .filter(s => !/^[-\s]*$/.test(sentenceText(s)) && !refs.has(s.id))
      .map(sentenceText);
    expect(missing.sort()).toEqual(extra.sort());
  });
});

function recapGroups(items: DeckItem[]) {
  const groups: string[][] = [[]];
  for (const item of items) {
    if (item.kind === 'recap') groups.push([item.id], []);
    else groups[groups.length - 1].push(item.id);
  }
  return groups.map(group => group.sort());
}

it.each(Array.from({ length: 24 }, (_, i) => i + 1))('preserves the source and groups study questions in topic %i', week => {
  const source = deckOf(week) ?? courseDeckOf(week)!;
  const original = [...source.items];
  const ids = original.map(item => item.id);
  const { deck, guide } = planStudy(source);
  expect(source.items.map(item => item.id)).toEqual(ids);
  expect(deck.items).toHaveLength(original.length);
  expect(new Set(deck.items).size).toBe(original.length);
  for (const item of original) expect(deck.items).toContain(item);
  expect(recapGroups(deck.items)).toEqual(recapGroups(original));

  const slides = deck.items.filter(item => item.kind === 'slide').map(item => item.id);
  for (const [from, before] of guide.moves ?? []) {
    expect(slides).toContain(from);
    expect(slides).toContain(before);
    expect(from).not.toBe(before);
  }
  expect(guide.question.trim()).toMatch(/.+\?$/);
  expect(guide.blocks[0].start).toBe(slides[0]);
  let previous = -1;
  for (const block of guide.blocks) {
    expect(block.title.trim()).toBeTruthy();
    expect(block.prompt.trim()).toMatch(/.+\?$/);
    const index = slides.indexOf(block.start);
    expect(index, block.start).toBeGreaterThan(previous);
    previous = index;
  }
  if (week === 13) expect(deck.items.map(item => item.id)).toEqual(ids);
  if (week === 21) {
    expect(slides).toContain('plaka-neurala');
    expect(slides.indexOf('plaka-neurala')).toBeLessThan(slides.indexOf('gandor-neurala'));
  }
  if (week === 17) {
    expect(slides).toContain('arkuen-mapa');
    expect(slides.indexOf('arkuen-mapa')).toBeLessThan(slides.indexOf('lehen-arkua-luzapenak'));
  }
});

it('keeps untaught details out of mixed-stage questions, answers and study prompts', () => {
  const brain = courseDeckOf(20)!;
  const pons = brain.items.find(s => s.id === 'zubia-garuntxoa') as DeckSlide;
  const thalamus = courseDeckOf(21)!.items.find(s => s.id === 'talamoa') as DeckSlide;
  const cerebellum = /garuntxo|zerebelo/i;
  expect(pons.ask.flat().join(' ')).not.toMatch(cerebellum);
  expect(thalamus.ask.flat().join(' ')).not.toMatch(/usaimen/i);
  expect(planStudy(brain).guide.blocks[1].prompt).not.toMatch(cerebellum);
});

it('leaves authored slides in place and unknown IDs unavailable', () => {
  expect(courseDeckOf(13)).toBeNull();
  expect(courseDeckOf(25)).toBeNull();
});

it('keeps the correct sequence for each class and replaces the embryonic plates', () => {
  const lit = (week: number, id: string, beat: number) => {
    const slide = courseDeckOf(week)!.items.find(x => x.id === id) as DeckSlide;
    return visibleParts(slide.map!, beat).filter(p => p.at === beat || p.focus?.includes(beat)).map(p => p.name);
  };
  expect(lit(19, 'bentrikuluak', 5)).toContain('IV. bentrikulua');
  expect(lit(21, 'bentrikuluak', 5)).toContain('Akueduktoa');
  for (const w of [19, 21]) {
    const slide = courseDeckOf(w)!.items.find(x => x.id === 'ornomuin-plakak') as DeckSlide;
    expect(visibleParts(slide.map!, 4).some(p => p.name.toLowerCase().includes('plaka'))).toBe(false);
  }
});

it('links inflected words to the current diagram without changing the displayed text', () => {
  const slide = courseDeckOf(3)!.items.find(x => x.id === 'gastrulazioa') as DeckSlide;
  const text = 'Epiblastotik sortzen dira. Hipoblastoa.';
  const names = mapMentions(text, visibleParts(slide.map!, 0));
  expect(names.map(m => text.slice(m.start, m.end))).toEqual(['Epiblastotik', 'Hipoblastoa']);
});
