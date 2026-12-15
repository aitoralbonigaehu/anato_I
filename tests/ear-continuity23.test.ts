import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { poseAt, type StageSpec } from '@/components/scenes/week14/common';
import { Hear23 } from '@/components/scenes/week23/Ear23b';
import { Canals23, Parts23 } from '@/components/scenes/week23/Inner23';
import { hearModel, type HearPose, type HearOpts } from '@/components/scenes/week23/cochlea-model';
import { canalGuides, CANAL_LINES, labyrinthModel, type LabPose, type LabOpts } from '@/components/scenes/week23/labyrinth-model';
import { cross3, norm3 } from '@/components/scenes/week23/kit';
import { project, viewOf, type V3 } from '@/lib/three-d/math';

const hearing = Hear23.spec as StageSpec<HearPose, HearOpts>;
const canals = Canals23.spec as StageSpec<LabPose, LabOpts>;
const camera = viewOf(hearing.steps[6].cam);
const at = (point: V3) => project(camera, point);

function hearingFrame(t: number) {
  const { pose, opts } = poseAt(hearing, t);
  const { pts } = hearModel(pose, opts);
  const markup = renderToStaticMarkup(hearing.over!(t, at, pose, pts));
  return { pts, pose, markup };
}

describe('Hearing and semicircular canals', () => {
  it('keeps the vesicle label and both poles throughout the pause on day 28', () => {
    const parts = Parts23.spec as StageSpec<LabPose, LabOpts>;
    for (const t of [0.335, 0.367, 0.37, 0.399, 0.4]) {
      const { pose, opts } = poseAt(parts, t);
      const { pts } = labyrinthModel(pose, opts);
      for (const key of ['entzumen-xixkua', 'endolinfa-luzakina', 'utrikulu-atala', 'sakulu-atala']) {
        expect(pts[key], `${t} · ${key}`).toBeDefined();
      }
      expect(pts['hodi-utrikulusakularra']).toBeUndefined();
    }
    const { pose, opts } = poseAt(parts, 0.77);
    expect(labyrinthModel(pose, opts).pts['hodi-utrikulusakularra']).toBeDefined();
  });

  it('keeps the vibrating cell visible until the impulse reaches the ganglion', () => {
    const early = hearingFrame(0.74);
    const start = hearingFrame(0.85);
    expect(early.markup).not.toContain('Sinapsia');
    expect(start.markup).toContain('Sinapsia');
    for (const { pts } of [early, start]) {
      expect(pts['hair-base'][1] - pts['basilar-now'][1]).toBeCloseTo(0.032);
    }
    const base = at(start.pts['hair-base']);
    expect(start.markup).toContain(`cx="${base.x}" cy="${base.y}"`);
    const arrival = hearingFrame(0.92);
    expect(arrival.pose.nerve).toBeGreaterThan(0.36);
    const ganglion = at(arrival.pts['gongoil-kiribila']);
    expect(arrival.markup).toContain(`${ganglion.x.toFixed(1)},${ganglion.y.toFixed(1)}`);
    expect(arrival.markup).toContain('Sinapsia');
    expect(hearingFrame(0.99).markup).not.toContain('Sinapsia');
    expect(hearingFrame(0.85).markup).toBe(start.markup);
  });

  it('uses perpendicular planes and only two shared origins, with the lateral path reversed', () => {
    const normals = canalGuides.map(({ plane: [o, a, , b] }) => {
      const axis = (p: V3): V3 => [p[0] - o[0], p[1] - o[1], p[2] - o[2]];
      return norm3(cross3(axis(a), axis(b)));
    });
    normals.forEach((n, i) => {
      const other = normals[(i + 1) % 3];
      expect(n.reduce((sum, v, j) => sum + v * other[j], 0)).toBeCloseTo(0);
    });
    const [front, back, lateral] = canalGuides;
    expect(front.path[0]).toEqual(back.path[0]);
    expect(lateral.path[0]).not.toEqual(front.path[0]);
    expect(lateral.path[0]).toEqual(CANAL_LINES[2].at(-1));
  });

  it('replaces the cut with planes and then three dilated ends, also on rewind', () => {
    const { pose, opts } = poseAt(canals, 0.79);
    const { pts } = labyrinthModel(pose, opts);
    const view = viewOf(canals.steps[4].cam);
    const frame = (t: number) => renderToStaticMarkup(canals.over!(t, p => project(view, p), poseAt(canals, t).pose, pts));
    expect(frame(0.48)).toContain('Zeharkako ebakia');
    const planes = frame(0.6);
    expect(planes).not.toContain('Zeharkako ebakia');
    expect(planes.match(/<polygon/g)).toHaveLength(3);
    const ends = frame(0.79);
    expect(ends).not.toContain('<polygon');
    expect(ends.match(/stroke="#ffe299"/g)).toHaveLength(3);
    expect(frame(0.84)).toBe('');
    expect(frame(0.6)).toBe(planes);
  });
});
