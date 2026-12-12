import { Children, isValidElement, type ReactNode } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { MotionPath } from '@/components/kit/three/MotionPath';
import { LoopScene, type HeartView, type ModelView } from '@/components/scenes/week10/Heart3D';
import { caudal, centreline } from '@/components/scenes/week10/model3d';
import { Secundum3D } from '@/components/scenes/week11/Septa3D';
import { Nerves3D, SixthArch3D } from '@/components/scenes/week12/Arches3D';
import { ArtView } from '@/components/scenes/week12/common';
import { project, viewOf } from '@/lib/three-d/math';

let studyInterval: [number, number] | undefined;
vi.mock('@/components/kit', async (load) => ({
  ...await load<typeof import('@/components/kit')>(),
  useScene: () => ({ studyInterval, studyMotion: !!studyInterval }),
}));

type Trace = Parameters<typeof MotionPath>[0];
type View = Parameters<typeof ModelView>[0];

function traces({ camera, over }: Pick<View, 'camera' | 'over'>) {
  const view = viewOf(camera);
  const paths: Trace[] = [];
  function collect(children: ReactNode) {
    Children.forEach(children, (child) => {
      if (!isValidElement<Trace & { children?: ReactNode }>(child)) return;
      if (child.type === MotionPath) {
        const path = child.props;
        if (MotionPath(path)) paths.push(path);
      } else collect(child.props.children);
    });
  }
  collect(over!((p) => project(view, p), 1, 1));
  return paths;
}

describe.each([false, true])('cardiac motion (study %s)', (study) => {
  it('tracks both live poles throughout the replay', () => {
    studyInterval = study ? [0.42, 0.56] : undefined;
    for (const t of [0.47, 0.49, 0.52, 0.56]) {
      const frame = LoopScene({ t, reduced: false }).props as Parameters<typeof HeartView>[0];
      const paths = traces(frame);
      expect(paths).toHaveLength(2);
      expect(paths.map(p => p.points.at(-1))).toEqual([
        centreline(frame.pose, 60)[Math.round(0.44 * 60)], caudal(frame.pose).atrium[1],
      ]);
    }
  });

  it.each([
    { scene: SixthArch3D, start: 0.51, stop: 0.66 },
    { scene: Nerves3D, start: 0.75, stop: 0.83 },
  ])('shows only the ductal stream and follows it to the aorta in $scene.name', ({ scene, start, stop }) => {
    studyInterval = study ? [start, stop] : undefined;
    const frame = (t: number) => ArtView(scene({ t, reduced: false }).props).props as View;
    let phase = -1;
    for (const t of [start, (start + stop) / 2, stop]) {
      const current = frame(t);
      const streams = current.model.items.filter(i => i.stream);
      expect(streams.map(i => i.key)).toEqual(['flow-ductus']);
      expect(current.model.items.find(i => i.key === 'a6dL')!.opacity).toBeLessThan(0.5);
      const stream = streams[0].stream!;
      expect(stream.phase).toBeGreaterThan(phase);
      phase = stream.phase;
      const [guide] = traces(current);
      const tip = guide.points.at(-1)!;
      if (t === start) expect(tip.map(Math.fround)).toEqual([...stream.route.slice(0, 3)]);
      if (t === stop) expect(tip[1]).toBeLessThan(current.model.pts['beheranzko-aorta'][1]);
    }
    expect(frame(stop + 0.05).model.items.some(i => i.stream)).toBe(false);
  });
});

it('holds the left wall clear and the septum uncut as its top disappears in study', () => {
  studyInterval = [0.82, 0.97];
  const frames = [0.82, 0.895, 0.97].map(t => Secundum3D({ t, reduced: false }).props as View);
  const heights = frames.map(({ camera, model }) => {
    expect(camera).toEqual(frames[0].camera);
    expect(model.items.find(i => i.key === 'la')!.opacity).toBeCloseTo(0.15);
    const pos = model.items.find(i => i.key === 'primum')!.mesh.pos;
    expect(Math.max(...pos.filter((_, i) => i % 3 === 2))).toBeGreaterThan(0);
    return Math.max(...pos.filter((_, i) => i % 3 === 1));
  });
  expect(heights[0]).toBeGreaterThan(heights[1]);
  expect(heights[1]).toBeGreaterThan(heights[2]);
});
