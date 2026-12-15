import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it } from 'vitest';
import { Segmentation, Segmentation3D } from '@/components/scenes/week1/Conceptus3D';
import { conceptusModel, type ConceptusOpts, type ConceptusPose } from '@/components/scenes/week1/conceptus-model';
import { divisionAt, sectionFrame } from '@/components/scenes/week1/Cleavage';
import { poseAt, type StageSpec } from '@/components/scenes/week14/common';
import { readingStop } from '@/lib/sim/beat-completion';

const spec = Segmentation3D.spec as StageSpec<ConceptusPose, ConceptusOpts>;
const model = (t: number) => poseAt(spec, t).pose;

it('uses the same 3D generation for the alternate drawing even mid-division and on rewind', () => {
  const cases = [
    [0.03, '1'], [0.195, '1 → 2'], [0.28, '2'], [0.4, '2 → 4'], [0.55, '4 → 8'],
    [0.66, '8'], [0.735, '8 → 16'], [0.83, '16'], [0.94, '16 → 32'], [0.995, '32'],
    [0.458, '2 → 4'], [0.2, '1 → 2'], [0, '1'],
  ] as const;
  for (const [t, value] of cases) {
    const { gen } = model(t);
    expect(String(divisionAt(gen).count), String(t)).toBe(value);
    const drawing = renderToStaticMarkup(createElement('svg', null, createElement(Segmentation, { t, reduced: true })));
    expect(drawing, String(t)).toContain(`data-cleavage="${value}"`);
    expect(Segmentation.modelAge(t)).toBe(Segmentation3D.modelAge(t));
  }
});

it('holds the same actual number of cells before each reading pause and never opens a cavity', () => {
  const expected = [1, 2, 8, 16, 32];
  for (const [i, start] of spec.S.entries()) {
    const t = i === spec.S.length - 1 ? 1 : readingStop(start, spec.S[i + 1]);
    const pose = model(t);
    // Compare the entire ball before hiding the front to reveal the two masses.
    const ball = conceptusModel({ ...pose, cut: 0 });
    const plate = sectionFrame(t, pose.gen);
    expect(ball.items.filter(item => item.key.startsWith('cell-'))).toHaveLength(expected[i]);
    // At a division boundary each pair still shares one membrane.
    expect(plate.cells.length - plate.pairs.length).toBe(expected[i]);
    expect(plate).toBe(sectionFrame(t, pose.gen));
    expect(plate.cavR).toBe(0);
    expect(plate.cavO).toBe(0);
    expect(plate.drops.every(drop => drop.o === 0)).toBe(true);
    expect(plate.zonaO).toBe(1);
  }
});

it('retains the anchors of the outer and inner groups during the cut, not only after it', () => {
  for (const t of [0.917, 0.928, 0.94, 0.956, 1, 0.928]) {
    const { pts } = conceptusModel(model(t));
    expect(pts.trofoblastoa?.every(Number.isFinite), String(t)).toBe(true);
    expect(pts.enbrioblastoa?.every(Number.isFinite), String(t)).toBe(true);
    expect(pts.trofoblastoa).not.toEqual(pts.enbrioblastoa);
  }
});

it('offers a morula anchor after compaction and removes it when rewinding to eight loose cells', () => {
  for (const t of [0.66, 0.735, 0.82, 0.94, 1, 0.66]) {
    const m = conceptusModel(model(t));
    expect(!!m.pts.morula).toBe(t > 0.735);
    expect(m.items.some(item => item.groups?.includes('morula'))).toBe(t > 0.735);
  }
});
