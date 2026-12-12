import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it } from 'vitest';
import { C } from '@/lib/sim/palette';
import { SceneContext, useScene } from '@/components/kit/context';
import { NotochordSagittal, NotochordTransverse } from '@/components/scenes/week3/Notochord';
import { notochordRoll, rollPoint } from '@/components/scenes/week3/notochord-roll';

it('turns the edges of a single row up and in before the cord lifts', () => {
  const at = (u: number, t: number) => rollPoint(u, notochordRoll(t).rod, 10);
  expect(at(1, 0.6)[0]).toBeCloseTo(Math.PI * 10);
  expect(at(1, 0.6)[1]).toBe(0);
  expect(at(1, 0.64)[1]).toBeLessThan(at(0, 0.64)[1]);
  expect(at(1, 0.64)[0]).toBeCloseTo(-at(-1, 0.64)[0]);
  expect(at(1, 0.68)[0]).toBeCloseTo(at(-1, 0.68)[0]);
  expect(notochordRoll(0.67).lift).toBeCloseTo(0);
  expect(notochordRoll(0.719).lift).toBeGreaterThan(0.99);
  expect(notochordRoll(0.72).close).toBe(0);
  expect(notochordRoll(0.79).close).toBe(1);
});

const frame = (Scene: typeof NotochordTransverse, t: number) =>
  renderToStaticMarkup(<svg><Scene t={t} reduced /></svg>);

it.each([NotochordSagittal, NotochordTransverse])('keeps one selectable tissue and moves its label with it in %s', Scene => {
  const heights = [0.6, 0.64, 0.67, 0.695, 0.719].map(t => {
    const svg = frame(Scene, t);
    const id = t < 0.64 ? 'notokorda-plaka' : 'notokorda';
    expect(svg.match(/data-part="notokorda(?:-plaka)?" opacity="[^"]+"/g)).toEqual([`data-part="${id}" opacity="1"`]);
    const label = svg.split(`data-label="${id}"`)[1];
    return Number(label.match(/class="label-dot" cx="[^"]+" cy="([^"]+)"/)?.[1]);
  });
  heights.slice(1).forEach((y, i) => expect(y).toBeLessThan(heights[i]));
});

it('leaves the caudal section clear and closes the cranial gap only after detachment', () => {
  const gap = (t: number) => {
    const svg = frame(NotochordTransverse, t);
    const sheets = (color: string) => [...svg.matchAll(new RegExp(`<path d="([^"]+)" fill="${color}"`, 'g'))]
      .map(match => match[1].slice(1, -1).split('L').map(p => p.split(',').map(Number)));
    const cord = sheets(C.notochord);
    expect(cord).toHaveLength(1);
    expect(cord[0].every(([, y]) => y < 320)).toBe(true);
    const endo = sheets(C.endoderm);
    expect(endo.filter(row => row[0][1] > 320)).toHaveLength(1);
    const cranial = endo.filter(row => row[0][1] < 320);
    if (cranial.length === 1) return 0;
    return Math.min(...cranial[1].map(([x]) => x)) - Math.max(...cranial[0].map(([x]) => x));
  };
  const open = gap(0.6);
  expect(open).toBeGreaterThan(0);
  expect(gap(0.72)).toBe(open);
  expect(gap(0.755)).toBeCloseTo(open / 2, 0);
  expect(gap(0.79)).toBe(0);
});

it('magnifies the live cranial section through folding and closure, except in identification exercises', () => {
  for (const t of [0.6, 0.665, 0.755, 0.79]) {
    const svg = frame(NotochordTransverse, t);
    const source = svg.match(/<use href="#([^"]+)"/)?.[1];
    expect(svg).toContain(`<g id="${source}">`);
    expect(svg).toContain('Kraneala · handituta');
  }
  function Practice({ numbered }: { numbered: boolean }) {
    const scene = useScene();
    return <SceneContext.Provider value={{ ...scene, quiz: !numbered, numberOf: numbered ? () => 1 : null }}>
      <NotochordTransverse t={0.665} reduced />
    </SceneContext.Provider>;
  }
  for (const numbered of [false, true]) {
    const svg = renderToStaticMarkup(<svg><Practice numbered={numbered} /></svg>);
    expect(svg).not.toContain('Kraneala · handituta');
    expect(svg).not.toContain('<use ');
  }
  expect(frame(NotochordTransverse, 0.84)).not.toContain('Kraneala · handituta');
});
