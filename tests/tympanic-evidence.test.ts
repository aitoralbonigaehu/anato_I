import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { travelled } from '@/components/kit/three/MotionPath';
import { poseAt, type StageSpec } from '@/components/scenes/week14/common';
import { Cavity23, S_CAV } from '@/components/scenes/week23/Ear23b';
import { oticModel, tympanicLayers, type OticOpts, type OticPose } from '@/components/scenes/week23/otic-model';
import { readingStop } from '@/lib/sim/beat-completion';
import { project, viewOf, type V3 } from '@/lib/three-d/math';
import { pickAt } from '@/lib/three-d/pick';

const spec = Cavity23.spec as StageSpec<OticPose, OticOpts>;

function frame(t: number) {
  const { pose, opts } = poseAt(spec, t);
  const { items, pts } = oticModel(pose, opts);
  const view = viewOf(spec.steps[S_CAV.findLastIndex(a => t >= a)].cam);
  const points: V3[] = [];
  const svg = renderToStaticMarkup(spec.over!(t, p => {
    points.push(p);
    return project(view, p);
  }, pose, pts));
  // Sample the projected trace with the same hit test used for a student's pointer.
  const tissues = (path: V3[]) => {
    const ids = Array.from({ length: 41 }, (_, i) => {
      const { x, y } = project(view, travelled(path, i / 40).at(-1)!);
      return pickAt(items, view, x, y);
    });
    return ids.filter((id, i) => id !== ids[i - 1]);
  };
  return { pose, pts, svg, points, tissues };
}

describe('tympanic section', () => {
  it('traces both linings and the mesenchyme between them together, without migration arrows', () => {
    const early = frame(0.46);
    const end = frame(readingStop(S_CAV[3], S_CAV[4]));
    expect(early.pose.memb).toBeGreaterThan(0);
    expect(end.pose.memb).toBe(1);
    expect(end.svg).not.toContain('rotate(');
    for (const { rim, end: tip } of tympanicLayers) {
      expect(early.points).toContainEqual(rim[0]);
      expect(early.points).not.toContainEqual(tip);
      expect(end.points).toContainEqual(tip);
    }
    expect(tympanicLayers.map(({ rim, end: tip }) => end.tissues([...rim, tip]))).toEqual([
      ['kanpoko-entzumen-hodia', 'tinpano-kanpoko-epitelioa'],
      ['mesenkima', 'tinpano-tarteko-geruza'],
      ['eustakioren-tronpa', 'hasierako-tinpano-kutxa', 'tinpano-barneko-epitelioa'],
    ]);
  });

  it('keeps the direction on hold and follows the bones to the oval window', () => {
    const start = frame(S_CAV[5]);
    const end = frame(readingStop(S_CAV[5], S_CAV[6]));
    expect(end.pose.chain).toBe(1);
    expect(end.svg).toContain('rotate(');
    expect(end.points.at(-1)).toEqual(end.pts['leiho-obala']);
    expect(end.tissues(end.points)).toEqual([
      'tinpano-tarteko-geruza', 'tinpano-barneko-epitelioa', 'mailua', 'ingudea', 'ointokia', 'leiho-obala',
    ]);
    const forward = frame(0.74);
    const back = frame(0.76);
    for (const id of ['drum-centre', 'mailua', 'ingudea', 'ointokia', 'leiho-obala']) {
      expect((forward.pts[id][0] - start.pts[id][0]) * (back.pts[id][0] - start.pts[id][0])).toBeLessThan(0);
      expect(end.pts[id]).toEqual(start.pts[id]);
    }
    expect(frame(0.74).svg).toEqual(forward.svg);
    expect(frame(S_CAV[6]).svg).toBe('');
  });
});
