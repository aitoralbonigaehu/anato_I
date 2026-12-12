import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it } from 'vitest';
import { UmbilicalHernia } from '@/components/scenes/week5/Hernia';
import { VillusThinning } from '@/components/scenes/week6/Villus';
import { VillusWall } from '@/components/scenes/week6/VillusWall';
import { WP0, smallBranchThin, wombModel } from '@/components/scenes/week6/womb-model';
import { week5 } from '@/content/weeks/week5';
import { week6 } from '@/content/weeks/week6';
import { doneAt } from '@/lib/sim/beat-completion';

it('keeps the return arrow moving until the last week and only then reports resolution', () => {
  const frame = (t: number) => renderToStaticMarkup(<UmbilicalHernia t={t} reduced />);
  const tip = (t: number) => Number(frame(t).match(/d="M([\d.]+),[^"]+Z" fill="#8fb4f7"/)?.[1]);
  expect(tip(0.81)).toBeLessThan(tip(0.82));
  expect(tip(0.82)).toBeLessThan(tip(0.83));
  expect(frame(0.829)).toContain('itzultzen ari dira');
  expect(frame(0.829)).not.toContain('goragunea desagertu da');
  const stage = week5.stages.find(s => s.id === 'hirugarren-hilabetea')!;
  const stop = doneAt(stage, stage.beats.findIndex(beat => beat.at === 0.74));
  expect(stop).toBe(0.83);
  expect(frame(stop)).toContain('goragunea desagertu da');
});

it('anchors the inset to a real small branch and follows the first wave of thinning', () => {
  const { items, pts } = wombModel({ ...WP0, thin: 0.6 });
  const pos = items.find(item => item.key === 'w-villi-b2')!.mesh.pos;
  const point = pts['biloxka-askea'];
  expect(pos.some((x, i) => i % 3 === 0 && x === point[0] && pos[i + 1] === point[1] && pos[i + 2] === point[2])).toBe(true);
  expect(smallBranchThin(0.6)).toBe(1);
  const wall = renderToStaticMarkup(<VillusWall thin={smallBranchThin(0.6)} tip={{ x: 410, y: 180 }} />);
  expect(wall).toContain('translate(410 180)');
  expect(wall).toContain('Berriro, handituta');
});

it('identifies the replay and distinguishes the two end states from active thinning', () => {
  const stage = week6.stages.find(s => s.id === 'biloxka-askeak')!;
  expect(stage.beats.find(beat => beat.view === 'karena-muga')?.age).toBe('3. hilabetetik 4.era');
  const frame = (t: number) => renderToStaticMarkup(<VillusThinning t={t} reduced />);
  expect(frame(0.5)).toContain('3. hilabetea · Lau geruza');
  expect(frame(0.577)).toContain('berriro handituta');
  expect(frame(0.59)).toContain('Muga mehetzen ari da');
  expect(frame(0.62)).toContain('Bi geruza · Endotelioa eta sinzitiotrofoblastoa');
});
