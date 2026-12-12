import { describe, expect, it } from 'vitest';
import { getWeek, weeks } from '@/content/registry';
import { allBlue, notesOf, sentence, sentenceAnchors, sentenceText } from '@/content/notes-text';
import { claimPaths, readingFrames } from '@/content/passage-focus';
import { relatedViews } from '@/content/notes-illustrations';
import { taldeaOf } from '@/content/topic-no';
import { blueSteps } from '@/lib/sim/skip-blue';
import {
  describePassage, fragmentRange, linkedReading, passageChoices, phraseKey, readingSequence, readingUrl,
} from '@/lib/sim/note-evidence';

describe('following a thought from the original notes', () => {
  it('finds the original span across changing emphasis, hard and nonbreaking spaces', () => {
    const source = 'A\u200bldez  \naurretik\u00a0 bi geruza.';
    const [a, b] = fragmentRange(source, 'dez aurretik bi')!;
    expect(source.slice(a, b)).toBe('dez  \naurretik\u00a0 bi');
    expect(fragmentRange(source, 'hiru geruza')).toBeUndefined();
    expect(fragmentRange(source, '')).toBeUndefined();
  });

  it('keeps every literal fragment visible, in its own step, on the right plane', () => {
    const problems: string[] = [];
    for (const { week } of weeks) {
      expect(Object.keys(claimPaths).filter(id => id.startsWith('w' + week + '/')).length).toBeGreaterThanOrEqual(3);
    }
    for (const [id, links] of Object.entries(claimPaths)) {
      const source = sentence(id);
      const full = passageChoices(id, false);
      const taught = passageChoices(id, true);
      const shown = source?.parts.filter(p => !p.u).map(p => p.text).join('') ?? '';
      if (!source || links.length < 2) { problems.push(id); continue; }
      const positions = new Set<string>();
      for (const [fragment, stageId, step, at] of links) {
        const label = `${id} → ${stageId}/${step} · ${fragment}`;
        const choice = full.find(c => c.stageId === stageId && c.beat === step - 1 && c.fragment === fragment && c.at === at);
        if (!choice || !fragmentRange(sentenceText(source), fragment)) { problems.push(label); continue; }
        const stage = getWeek(choice.week)!.stages.find(s => s.id === stageId)!;
        if (blueSteps(stage)[choice.beat] || !taught.some(c => c.fragment === fragment) || !fragmentRange(shown, fragment)) problems.push(label + ' hidden');
        const { time, view } = describePassage(choice, true);
        const key = [stageId, view, time].join('/');
        if (positions.has(key)) problems.push(label + ' repeated destination');
        positions.add(key);
        if (phraseKey(sentenceText(source)).split(phraseKey(fragment)).length !== 2) problems.push(label + ' ambiguous');
        if (time < stage.beats[step - 1].at || time >= (stage.beats[step]?.at ?? 1.01) || !stage.views.some(v => v.id === view)) problems.push(label + ' wrong frame');
      }
    }
    expect(problems).toEqual([]);
  });

  it('keeps the original reading order even when model time runs backwards or the view changes', () => {
    const problems: string[] = [];
    for (const [id, links] of Object.entries(claimPaths)) {
      const source = sentenceText(sentence(id)!);
      const positions = links.map(([fragment]) => fragmentRange(source, fragment)![0]);
      if (positions.some((n, i) => i > 0 && n <= positions[i - 1])) problems.push(id + ' order');
      for (const taught of [true, false]) {
        const refs = passageChoices(id, taught);
        const chain = refs.filter(c => c.fragment);
        for (const choice of refs) {
          const place = { id, choice, offset: 45 };
          const seq = readingSequence(place, taught);
          if (!choice.fragment) {
            if (seq) problems.push(id + ' unrelated stop');
            continue;
          }
          if (!seq || seq.index !== chain.indexOf(choice) || seq.parts.length !== chain.length ||
              seq.parts.some((c, i) => c !== chain[i])) problems.push(id + ' broken chain');
          if (readingSequence({ ...place, restore: true }, taught)) problems.push(id + ' still open');
        }
      }
    }
    expect(problems).toEqual([]);
  });

  it('stops before a temporary feature is lost, without changing its reviewed destination', () => {
    for (const [id, [stageId, step, at]] of Object.entries(readingFrames)) {
      for (const taught of [true, false]) {
        const choice = passageChoices(id, taught).find(c => c.stageId === stageId && c.beat === step - 1)!;
        const stage = getWeek(choice.week)!.stages.find(s => s.id === stageId)!;
        expect(describePassage(choice, taught).time, id).toBe(at);
        expect(at, id).toBeGreaterThanOrEqual(stage.beats[step - 1].at);
        expect(at, id).toBeLessThan(stage.beats[step]?.at ?? 1);
      }
    }
  });

  it('does not replace any direct source reference or leak excluded content', () => {
    const problems: string[] = [];
    for (const w of weeks) for (const block of notesOf(w.week)) for (const s of block.sentences) {
      const full = passageChoices(s.id, false);
      const visible = passageChoices(s.id, true);
      if (allBlue(s) && visible.length) problems.push(s.id + ' excluded');
      for (const ref of sentenceAnchors.get(s.id) ?? []) {
        if (!full.some(c => c.week === ref.week && c.stageId === ref.stageId && c.beat === ref.beat)) problems.push(s.id + ' lost');
      }
      for (const c of visible) {
        const stage = getWeek(c.week)?.stages.find(stage => stage.id === c.stageId);
        if (!stage || blueSteps(stage)[c.beat]) problems.push(s.id + ' hidden');
        if (c.fragment && !phraseKey(s.parts.filter(p => !p.u).map(p => p.text).join('')).includes(phraseKey(c.fragment))) problems.push(s.id + ' fragment');
      }
    }
    expect(problems).toEqual([]);
  });

  it('uses the taught reflex and tract views only while the direct cortex step is hidden', () => {
    const views = [['aktu-erreflexua', 1], ['aktu-erreflexua', 2], ['aktu-erreflexua', 3], ['gai-grisa-zuria', 3]] as const;
    views.forEach(([stageId, step], i) => {
      const id = 'w21/5.1/p2/s' + (i + 1);
      expect(passageChoices(id, true)).toEqual([{ week: 21, stageId, beat: step - 1, context: true }]);
      expect(passageChoices(id, false)).toEqual([{ week: 21, stageId: 'kortexa', beat: 3 }]);
    });
  });

  it('keeps the reviewed brainstem, axon and urogenital views in both modes', () => {
    for (const [id, week, stageId, step] of [
      ['w19/10.2.1/p3/s1', 20, 'zubia-garuntxoa', 4],
      ['w19/10.3/p5/s1', 20, 'mesentzefaloa', 3],
      ['w19/10.1/p5/s1', 19, 'borondatezko-mugimenduak', 5],
      ['w19/10.1/p6/s1', 19, 'borondatezko-mugimenduak', 3],
      ['w4/4/p18/s2', 15, 'sinu-urogenitala', 4],
    ] as const) {
      for (const taught of [true, false]) {
        expect(passageChoices(id, taught), id).toEqual([{ week, stageId, beat: step - 1, context: true }]);
      }
    }
  });

  it('checks each contextual link, also crossing topics and returning to the same sentence', () => {
    const seen = new Set<string>();
    const problems: string[] = [];
    for (const [target, stage, step, ids] of relatedViews) for (const id of ids) {
      const w = Number(id.slice(1, id.indexOf('/')));
      const choices = passageChoices(id, true);
      const [choice] = choices;
      const direct = sentenceAnchors.get(id) ?? [];
      const hasTaughtAnchor = direct.some(ref => !blueSteps(getWeek(ref.week)!.stages.find(s => s.id === ref.stageId)!)[ref.beat]);
      const replacesDirect = direct.length > 0 && passageChoices(id, false).some(c => c.context);
      if (seen.has(id) || !sentence(id) || hasTaughtAnchor || replacesDirect || choices.length !== 1 || !choice?.context ||
          choice.week !== target || choice.stageId !== stage || choice.beat !== step - 1) {
        problems.push(id);
        continue;
      }
      seen.add(id);
      if (target === w) continue;
      if (taldeaOf(w) && taldeaOf(target) && taldeaOf(w) !== taldeaOf(target)) problems.push(id + ' group');
      const start = getWeek(w)!.stages[0];
      const origin = { week: w, stageId: start.id, view: start.views[0].id, time: .63 };
      const place = { id, choice, offset: 122 };
      const there = new URL(readingUrl(place, origin), 'http://localhost');
      const received = linkedReading(there.searchParams, target, stage);
      if (!received || received.origin?.time !== .63 || received.offset !== 122 || received.id !== id) { problems.push(id + ' lost'); continue; }
      const back = new URL(readingUrl(received), there);
      const restored = linkedReading(back.searchParams, w, start.id);
      if (back.pathname !== '/astea/' + w || !restored?.restore || restored.id !== id || restored.offset !== 122) problems.push(id + ' return');
    }
    expect(problems).toEqual([]);
    expect(seen.size).toBeGreaterThan(380);
    expect(linkedReading(new URLSearchParams('esaldia=unknown'), 10, 'sarrera')).toBeNull();
  });
});
