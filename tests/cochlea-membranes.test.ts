import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { poseAt, type StageSpec } from '@/components/scenes/week14/common';
import { S_TURN, Turn23 } from '@/components/scenes/week23/Ear23b';
import { turnModel, type TurnOpts, type TurnPose } from '@/components/scenes/week23/cochlea-model';
import { readingStop } from '@/lib/sim/beat-completion';
import { project, viewOf, type V3 } from '@/lib/three-d/math';
import { coverOf, seenOwn } from '@/lib/three-d/occlusion';
import { pickAt } from '@/lib/three-d/pick';

const spec = Turn23.spec as StageSpec<TurnPose, TurnOpts>;
const step = spec.steps[4];
const view = viewOf(step.cam);
const roof = 'bestibulu-mintza', floor = 'oinalde-mintza';
const hold = readingStop(S_TURN[4], S_TURN[5]);

function frame(t: number) {
  const { pose, opts } = poseAt(spec, t);
  const { items, pts } = turnModel(pose, opts);
  const overlay = (camera = view) => renderToStaticMarkup(spec.over!(t, p => project(camera, p), pose, pts));
  const pick = (p: V3) => {
    const { x, y } = project(view, p);
    return pickAt(items, view, x, y);
  };
  return { items, pts, overlay, pick };
}

describe('cochlear duct, cross section', () => {
  it('traces the existing roof to the medial apex and returns along the floor without changing the duct', () => {
    const start = frame(S_TURN[4]);
    const duct = start.items.find(it => it.key === 'duct')!.mesh;
    expect(start.overlay()).toBe('');
    const tips = Array.from({ length: 10 }, (_, i) => {
      const f = frame(0.5096 + 0.0744 * (i + 1) / 10);
      expect(f.items.find(it => it.key === 'duct')!.mesh).toBe(duct);
      const tip = f.pts['mintza-trazua'];
      const [x, y] = tip;
      const slope = i < 5 ? -0.54 / 1.8 : 0.38 / 1.8;
      expect(y).toBeCloseTo(0.08 + slope * (x - 0.62), 6);
      const surface = f.items.find(it => it.key === (i < 5 ? 'vest-m' : 'bas-m'))!;
      const xs = surface.mesh.pos.filter((_, n) => n % 3 === 0);
      const edge = i < 5 ? Math.max(...xs) : Math.min(...xs);
      expect(edge).toBeCloseTo(x + (i < 5 ? 0.035 : -0.045), 2);
      return x;
    });
    expect(tips[4]).toBeCloseTo(0.62);
    expect(tips[9]).toBeCloseTo(-1.18);
    tips.slice(1).forEach((x, i) => expect(i < 4 ? x > tips[i] : x < tips[i]).toBe(true));
    const midway = frame(0.5468);
    expect(midway.overlay()).toContain('<circle');
    expect(midway.overlay(viewOf({ ...step.cam, eye: [0, 0, -5] }))).toBe('');
    expect(frame(hold).overlay()).toBe('');
    expect(frame(0.5468).overlay()).toBe(midway.overlay());
  });

  it('reveals each name after its midpoint is traced and keeps both surfaces pointable on hold', () => {
    const delays = step.names!.map(name => typeof name === 'string' ? 0 : name.from ?? 0);
    expect(delays[0]).toBeGreaterThan(0);
    expect(delays[1]).toBeGreaterThan(delays[0]);
    const early = frame(0.526);
    expect(early.pts[roof]).toBeUndefined();
    expect(early.pts[floor]).toBeUndefined();
    const middle = frame(0.55);
    expect(middle.pick(middle.pts[roof])).toBe(roof);
    expect(middle.pts[floor]).toBeUndefined();
    const end = frame(hold);
    for (const id of [roof, floor]) {
      const anchor = end.pts[id];
      expect(seenOwn(end.items, view.eye, anchor, id)).toBe(true);
      expect(coverOf(end.items, view.eye, anchor, id)).toBeNull();
      expect(end.pick(anchor)).toBe(id);
      expect(end.pick([anchor[0], anchor[1] + 0.15, anchor[2]])).toBe(id === roof ? 'bestibulu-arrapala' : 'endolinfa');
      expect(end.pick([anchor[0], anchor[1] - 0.15, anchor[2]])).toBe(id === roof ? 'endolinfa' : 'tinpano-arrapala');
    }
  });
});
