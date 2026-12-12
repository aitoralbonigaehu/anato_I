import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it } from 'vitest';
import { Gastrulation3D } from '@/components/scenes/week3/Disc3D';
import { discModel, type DiscOpts, type DiscPose } from '@/components/scenes/week3/disc-model';
import { poseAt, type StageSpec } from '@/components/scenes/week14/common';
import { Pancreas3D } from '@/components/scenes/week14/Foregut3D';
import { foreModel, type ForeOpts, type ForePose } from '@/components/scenes/week14/foregut-model';
import type { V3 } from '@/lib/three-d/math';
import { readingStop } from '@/lib/sim/beat-completion';

const front = ([x, y, z]: V3) => ({ x: 500 + x * 250, y: 320 - y * 250, z });

it('marks both sides of the stationary ectoderm without moving any column', () => {
  const spec = Gastrulation3D.spec as StageSpec<DiscPose, DiscOpts>;
  const sample = (t: number) => {
    const { pose, opts } = poseAt(spec, t);
    const { items, pts } = discModel(pose, opts);
    const columns = items.filter(item => /^epi-\d+$/.test(item.key));
    const overlay = renderToStaticMarkup(spec.over!(t, front, pose, pts));
    expect(overlay.match(/<circle/g)).toHaveLength(4);
    expect(columns.every(item => item.id === 'ektodermoa')).toBe(true);
    expect(pts['ecto-cursor--1'][0]).toBeCloseTo(-pts['ecto-cursor-1'][0]);
    return { x: pts['ecto-cursor-1'][0], positions: columns.map(item => item.matrix) };
  };
  const frames = [0.79, 0.81, 0.83, readingStop(spec.S[8], spec.S[9])].map(sample);
  for (let i = 1; i < frames.length; i++) {
    expect(frames[i].x).toBeGreaterThan(frames[i - 1].x);
    expect(frames[i].positions).toEqual(frames[0].positions);
  }
});

it('traces the fused pancreas from head to tail while all three regions remain selectable', () => {
  const spec = Pancreas3D.spec as StageSpec<ForePose, ForeOpts>;
  const sample = (t: number) => {
    const { pose, opts } = poseAt(spec, t);
    const { pts } = foreModel(pose, opts);
    const overlay = renderToStaticMarkup(spec.over!(t, front, pose, pts));
    const anchors = ['area-burua', 'area-gorputza', 'area-buztana'].map(id => front(pts[id]).x);
    const cursor = Number(/translate\(([\d.]+)/.exec(overlay)?.[1]);
    return { anchors, cursor };
  };
  const frames = [0.64, 0.67, 0.69, 0.72, readingStop(spec.S[3], spec.S[4])].map(sample);
  for (let i = 1; i < frames.length; i++) {
    expect(frames[i].cursor).toBeGreaterThan(frames[i - 1].cursor);
    expect(frames[i].anchors).toEqual(frames[0].anchors);
  }
  expect(frames[0].cursor).toBeLessThan(frames[0].anchors[0]);
  expect(frames[4].cursor).toBeGreaterThan(frames[4].anchors[2]);
});
