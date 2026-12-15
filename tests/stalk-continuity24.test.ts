import { describe, expect, it } from 'vitest';
import { poseAt, type StageSpec } from '@/components/scenes/week14/common';
import { Nerve24 } from '@/components/scenes/week24/Eye24b';
import { fasciclePath, stalkFibres, stalkModel, type StalkOpts, type StalkPose } from '@/components/scenes/week24/stalk-model';
import { fitCamera, pointsOf } from '@/lib/three-d/framing';
import { project, viewOf } from '@/lib/three-d/math';
import { readingStop } from '@/lib/sim/beat-completion';

const spec = Nerve24.spec as StageSpec<StalkPose, StalkOpts>;
const frame = (t: number) => {
  const { pose, opts } = poseAt(spec, t);
  return { pose, ...stalkModel(pose, opts) };
};

describe('22. Begia · ikusmen nerbioa', () => {
  it('grows from the retinal soma through the same transverse profile and keeps the tip selectable', () => {
    const stop = frame(readingStop(0.25, 0.5));
    const path = fasciclePath(stop.pose.axons);
    const [front, back] = path.slice(-3);
    expect(front[0]).toBeLessThan(0);
    expect(back).toEqual([-front[0], front[1], front[2]]);
    expect(stalkFibres(stop.pose.axons, 0, 1)).toContainEqual(
      expect.objectContaining({ u: front[2], v: front[1] }),
    );
    const view = viewOf(fitCamera(spec.steps[1].cam, pointsOf(stop.items, item => item.id === 'axoiak')));
    const start = project(view, path[0]).x;
    let last = start;
    for (const t of [0.35, 0.37, 0.39, 0.41, 0.43, 0.465]) {
      const { pose, items, pts } = frame(t);
      const fascicle = items.find(item => item.key === 'fascicle')!;
      expect(fascicle.id).toBe('axoiak');
      expect(fascicle.hit).toBe(fascicle.mesh);
      expect(fascicle.groups).toContain('nerbio-optikoa');
      expect(pts.axoiak).toEqual(fasciclePath(pose.axons).at(-1));
      const tip = project(view, pts.axoiak);
      expect(tip.x).toBeGreaterThan(last);
      last = tip.x;
    }
    expect(last - start).toBeGreaterThan(300);
    expect(frame(0.39).pts.axoiak).toEqual(fasciclePath(frame(0.39).pose.axons).at(-1));
  });

  it('completes both glides before development resumes and preserves the section on rewind', () => {
    expect(spec.steps[0].cam).toEqual(spec.steps[2].cam);
    expect(frame(0.25 + spec.steps[1].glide!).pose.axons).toBe(spec.pose.axons);
    const before = frame(0.49);
    const returning = frame(0.535);
    expect(returning.pose.longitudinal).toBeCloseTo(0.5);
    expect(returning.pose.fuse).toBe(0);
    const cut = frame(0.5 + spec.steps[2].glide!);
    expect(cut.pose.longitudinal).toBeCloseTo(0);
    expect(cut.pose.fuse).toBeCloseTo(0);
    expect(cut.items.some(item => item.key === 'fascicle')).toBe(false);
    for (const key of ['inner', 'outer', 'hyal']) {
      expect(cut.items.find(it => it.key === key)!.mesh).toBe(before.items.find(it => it.key === key)!.mesh);
    }
    expect(frame(0.68).pose.fuse).toBeGreaterThan(0.5);
    expect(frame(0.49).pts).toEqual(before.pts);
  });
});
