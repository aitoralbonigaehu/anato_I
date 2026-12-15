import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { poseAt, type StageSpec } from '@/components/scenes/week14/common';
import { Cranial19, Stem20, Tel20 } from '@/components/scenes/week19/Brain19';
import { brainModel, CAPSULE_DOWN, CAPSULE_UP, type BrainOpts, type BrainPose } from '@/components/scenes/week19/brain-model';
import { hemisphereProfile } from '@/components/scenes/week19/HemisphereGrowth';
import { Plate19, Plate31 } from '@/components/scenes/week19/Neural19';
import { neuralModel, neuralRim, type NeuralOpts, type NeuralPose } from '@/components/scenes/week19/neural-model';
import { FRAME_H, project, viewOf, type V3 } from '@/lib/three-d/math';

describe.each([{ topic: 19, plate: Plate19, first: 0 }, { topic: 21, plate: Plate31, first: 2 }])('Neural plate $topic', ({ plate, first }) => {
  const spec = plate.spec as StageSpec<NeuralPose, NeuralOpts>;
  const stations = [1, 0.5, 0] as const;

  it('closes the middle and then the ends in the order of the selected class in mesh and sections', () => {
    const sample = (t: number) => {
      const { pose, opts } = poseAt(spec, t);
      const { items } = neuralModel(pose, opts);
      // The midpoint between the two shared sheets removes wall thickness.
      const outer = items.find(it => it.key.endsWith(':o'))!.mesh.pos;
      const inner = items.find(it => it.key.endsWith(':i'))!.mesh.pos;
      const coord = (i: number) => (outer[i] + inner[i]) / 2;
      const section = spec.section!(t, pose, null)!;
      expect(section.show).toBeGreaterThan(0.9);
      const labels = renderToStaticMarkup(section.node).match(/Itxita|Irekita/g);
      const gaps = stations.map((s, k) => {
        const { closed, line } = neuralRim(pose, s);
        const width = 2 * line.length - 1;
        const row = s * (outer.length / 3 - width);
        const floor = row + line.length - 1;
        const radius = coord(3 * floor + 2);
        const gap = 2 * line.at(-1)![0];
        expect(radius).toBeGreaterThan(0);
        expect((coord(3 * (row + width - 1)) - coord(3 * row)) / radius).toBeCloseTo(gap, 5);
        expect(closed).toBe(gap < 1e-5);
        expect(labels![k]).toBe(closed ? 'Itxita' : 'Irekita');
        return gap;
      });
      return gaps;
    };
    expect(stations.every(s => neuralRim(poseAt(spec, 0.26).pose, s).line.at(-1)![0] > 0.5)).toBe(true);
    const open = sample(0.513);
    expect(open.every(gap => gap > 1)).toBe(true);
    const approaching = sample(0.56);
    expect(approaching[1]).toBeGreaterThan(0.3);
    expect(approaching[1]).toBeLessThan(Math.min(approaching[0], approaching[2], open[1]));
    const middle = sample(0.75);
    expect(middle[0]).toBeGreaterThan(0.3);
    expect(middle[1]).toBeLessThan(1e-5);
    expect(middle[2]).toBeGreaterThan(0.3);
    const intermediate = sample(0.885);
    expect(intermediate[first]).toBeLessThan(1e-5);
    expect(intermediate[1]).toBeLessThan(1e-5);
    expect(intermediate[2 - first]).toBeGreaterThan(0.3);
    expect(sample(1).every(gap => gap < 1e-5)).toBe(true);
    expect(sample(0.885)).toEqual(intermediate);
    expect(sample(0.75)).toEqual(middle);
    expect(sample(0.56)).toEqual(approaching);
    expect(sample(0.513)).toEqual(open);
  });

  it('keeps both neuropores in frame, cranial above caudal, throughout closure', () => {
    for (const i of [2, 3]) {
      const { cam } = spec.steps[i];
      const { pts } = neuralModel(poseAt(spec, spec.S[i + 1] ?? 1).pose);
      const view = viewOf(cam);
      const head = project(view, pts['neuroporo-kraneala']);
      const tail = project(view, pts['neuroporo-kaudala']);
      expect(head.y).toBeGreaterThan(0);
      expect(tail.y).toBeLessThan(FRAME_H);
      expect(tail.y - head.y).toBeGreaterThan(FRAME_H / 2);
    }
  });
});

type BrainStage = StageSpec<BrainPose, BrainOpts>;
const tel = Tel20.spec as BrainStage;

describe('Telencephalon', () => {
  it('expands, thickens around an open ventricle and progressively folds the outer wall', () => {
    type Contour = ReturnType<typeof hemisphereProfile>['surface'];
    const perimeter = (points: Contour) => points.reduce((sum, [x, y], i) => {
      const [a, b] = points.at(i - 1)!;
      return sum + Math.hypot(x - a, y - b);
    }, 0);
    const bud = hemisphereProfile(0, 0, 0);
    const expanded = hemisphereProfile(1, 0, 0);
    const smooth = hemisphereProfile(1, 1, 0);
    expect(perimeter(expanded.surface)).toBeGreaterThan(perimeter(bud.surface));
    expect(perimeter(smooth.ventricle)).toBeLessThan(perimeter(expanded.ventricle));
    const xs = smooth.ventricle.map(([x]) => x);
    const ys = smooth.ventricle.map(([, y]) => y);
    expect(Math.max(...xs) - Math.min(...xs)).toBeGreaterThan(20);
    expect(Math.max(...ys) - Math.min(...ys)).toBeGreaterThan(10);
    let length = perimeter(smooth.surface);
    for (const t of [0.4, 0.48]) {
      const { pose } = poseAt(tel, t);
      const { surface, ventricle } = hemisphereProfile(1, 1, pose.matter!);
      expect(ventricle).toEqual(smooth.ventricle);
      expect(surface.every(([x]) => x > 0)).toBe(true);
      expect(perimeter(surface)).toBeGreaterThan(length);
      length = perimeter(surface);
    }
  });

  it('projects separate ascending and descending capsule tracks and retraces them on rewind', () => {
    const camera = viewOf(tel.steps[4].cam);
    const at = (p: V3) => project(camera, p);
    const frame = (t: number) => renderToStaticMarkup(tel.over!(t, at, poseAt(tel, t).pose, {}));
    const early = frame(0.74);
    const complete = frame(0.825);
    const [low, high] = [CAPSULE_UP[0], CAPSULE_UP.at(-1)!].map(at);
    const [start, end] = [CAPSULE_DOWN[0], CAPSULE_DOWN.at(-1)!].map(at);
    expect(low.y - high.y).toBeGreaterThan(50);
    expect(end.y - start.y).toBeGreaterThan(50);
    expect(Math.abs(high.x - start.x)).toBeGreaterThan(10);
    expect(Math.hypot(low.x - end.x, low.y - end.y)).toBeGreaterThan(10);
    // Curve interpolation need not round-trip the final binary digit.
    // Compare projected coordinates, including each arrow's direction.
    const tips = (markup: string) => Array.from(markup.matchAll(/translate\(([\d.-]+) ([\d.-]+)\) rotate\(([\d.-]+)\)/g),
      ([, x, y, angle]) => ({ x: Number(x), y: Number(y), angle: Number(angle) }));
    const completeTips = tips(complete);
    expect(completeTips).toHaveLength(2);
    for (const [i, { x, y }] of [high, end].entries()) {
      expect(completeTips[i].x).toBeCloseTo(x, 6);
      expect(completeTips[i].y).toBeCloseTo(y, 6);
      expect(Math.sign(completeTips[i].angle)).toBe(i === 0 ? -1 : 1);
      expect(tips(early).some(p => Math.hypot(p.x - x, p.y - y) < 0.1)).toBe(false);
    }
    expect(early).toContain('<path');
    expect(frame(0.86)).toBe('');
    expect(frame(0.74)).toBe(early);
  });
});

it('reveals all twelve cranial nerves in the final stem step and mirrors each in the whole brain', () => {
  const nerves = (spec: BrainStage, t: number) => {
    const { pose, opts } = poseAt(spec, t);
    return brainModel(pose, opts).items.filter(it =>
      it.groups?.includes('bikote-kranealak') && it.mesh.idx.length && (it.opacity ?? 1) > 0.5);
  };
  const stem = Stem20.spec as BrainStage;
  const cut = nerves(stem, 1);
  expect(new Set(cut.map(it => it.id)).size).toBe(12);
  expect(nerves(stem, stem.S[2])).toHaveLength(0);
  const whole = nerves(Cranial19.spec as BrainStage, 1);
  for (const nerve of cut) expect(whole.filter(it => it.id === nerve.id)).toHaveLength(2);
});
