import { describe, expect, it } from 'vitest';
import { blueShare, deckOf, DECK_WEEKS, expandRef, isNotTaught, slideRefs, type DeckSlide } from '@/content/apunteak';
import { w13 } from '@/content/notes-text/w13';
import { liveSchemeOf } from '@/content/sim-scheme';
import { getWeek } from '@/content/registry';
import { existsSync } from 'node:fs';
import { join } from 'node:path';

const NOTES = { 13: w13 } as const;
const sentenceText = (p: { text: string }[]) => p.map((x) => x.text).join('');

describe.each(DECK_WEEKS)('Apunte bisualak, topic %i', (week) => {
  const deck = deckOf(week)!;
  const notes = NOTES[week as 13];
  const slides = deck.items.filter((i): i is DeckSlide => i.kind === 'slide');
  const allIds = new Set(notes.flatMap((b) => b.sentences.map((s) => s.id)));

  it('cites every sentence of the notes (no fact skipped)', () => {
    const cited = new Set(slides.flatMap(slideRefs));
    const missing = notes
      .filter((b) => !['title', 'toc', 'h1', 'h2'].includes(b.kind))
      .flatMap((b) => b.sentences)
      .filter((s) => !/^[-\s]*$/.test(sentenceText(s.parts)))
      .filter((s) => !cited.has(s.id))
      .map((s) => `${s.id}: ${sentenceText(s.parts).slice(0, 60)}`);
    expect(missing).toEqual([]);
  });

  it('cites only sentences that exist', () => {
    const refs = slides.flatMap((s) => [...(s.notes ?? []), ...s.steps.flatMap((st) => st.notes), ...(s.warn ?? []).flatMap((w) => w.notes)]);
    expect(refs.flatMap(expandRef).filter((id) => !allIds.has(id))).toEqual([]);
  });

  it('draws real stages and beats, uses real recaps, groups and figures', () => {
    const w = getWeek(week)!;
    const scheme = liveSchemeOf(week)!;
    const groups = new Set(scheme.groups.map((g) => g.id));
    const bad: string[] = [];
    const ids = new Set<string>();
    for (const item of deck.items) {
      if (ids.has(item.id)) bad.push(`duplicate id ${item.id}`);
      ids.add(item.id);
      if (item.kind === 'recap') {
        if (!scheme.recaps?.some((r) => r.id === item.recap)) bad.push(`recap ${item.recap}`);
        continue;
      }
      if (!deck.sections.some((s) => item.section.startsWith(s.number))) bad.push(`${item.id}: section ${item.section}`);
      for (const st of [{ stage: item.stage, beat: 0 }, ...item.steps.map((s) => ({ stage: s.stage ?? item.stage, beat: s.beat }))]) {
        const stage = w.stages.find((x) => x.id === st.stage);
        if (!stage) bad.push(`${item.id}: stage ${st.stage}`);
        else if (st.beat < 0 || st.beat >= stage.beats.length) bad.push(`${item.id}: beat ${st.beat} of ${st.stage}`);
      }
      const texts = [item.lead, ...item.steps.map((s) => s.text), ...item.exam, ...item.ask.flat()];
      for (const t of texts)
        for (const m of t.matchAll(/\[\[([a-z]+):/g)) if (!['k', 'x', 'n', 'u'].includes(m[1]) && !groups.has(m[1])) bad.push(`${item.id}: mark ${m[1]}`);
      for (const t of texts) if ((t.match(/\[\[/g) ?? []).length !== (t.match(/\]\]/g) ?? []).length) bad.push(`${item.id}: unbalanced mark`);
      for (const f of item.figures ?? []) if (!existsSync(join('public', 'apunteak', String(week), f.file))) bad.push(`${item.id}: figure ${f.file}`);
      if (item.exam.length < 1 || item.ask.length < 1) bad.push(`${item.id}: needs exam lines and questions`);
    }
    expect(bad).toEqual([]);
  });

  it('shows what is blue in the notes (not mentioned this year) as such', () => {
    // A wholly blue sentence cited by a step that is not blue itself must be marked [[u:…]] in that step.
    const bad = slides.flatMap((sl) =>
      sl.steps
        .filter((st) => !isNotTaught(week, st.notes))
        .filter((st) => st.notes.flatMap(expandRef).some((id) => blueShare(week, id) >= 0.9) && !st.text.includes('[[u:'))
        .map((st) => `${sl.id}: ${st.head}`),
    );
    expect(bad).toEqual([]);
  });
});
