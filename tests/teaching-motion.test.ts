import { describe, expect, it } from 'vitest';
import { weeks } from '@/content/registry';
import figures from '@/content/quick-figures.json';
import { plateFor, studyPlates } from '@/lib/sim/study-plates';
import { existsSync } from 'node:fs';

it('matches class plates to real stages, crops and locally available images in every edition', () => {
  for (const week of weeks) {
    const mapped = studyPlates[week.week];
    expect(week.stages.some(stage => plateFor(week.week, stage.id))).toBe(true);
    for (const [stage, id] of Object.entries(mapped)) {
      expect(week.stages.some(s => s.id === stage), stage).toBe(true);
      const panel = figures.find(f => f.id === id)!;
      expect(panel, id).toBeDefined();
      expect(existsSync(`public/irudiak-pdf/${panel.page}.jpg`), id).toBe(true);
      expect(panel.crop[2]).toBeGreaterThan(panel.crop[0]);
      expect(panel.crop[3]).toBeGreaterThan(panel.crop[1]);
    }
  }
});
import { actions, guidedQuestions, sharedQuestions } from '@/lib/sim/course-movements';
import { doneAt, viewOfBeat } from '@/lib/sim/beat-completion';
import { observations, sectionClips, studyRange, supportsMotionStudy } from '@/lib/sim/process-study';
import { conceptusModel, CP0, FERT0 } from '@/components/scenes/week1/conceptus-model';
import { Day1112_3D } from '@/components/scenes/week2/Implant3D';
import { implantModel, type ImplantOpts, type ImplantPose } from '@/components/scenes/week2/implant-model';
import { discModel, DP0 } from '@/components/scenes/week3/disc-model';
import { foldModel, FP0, GONE, type FoldPose, type FoldOpts } from '@/components/scenes/week4/fold-model';
import { foldTrail, Folding3D } from '@/components/scenes/week4/Fold3D4';
import { diaphragmModel, DI0 } from '@/components/scenes/week7/diaphragm-model';
import { poseAt, type StageSpec } from '@/components/scenes/week14/common';
import { Hernia3D, Loop3D } from '@/components/scenes/week14/Midgut3D';
import { Pancreas3D } from '@/components/scenes/week14/Foregut3D';
import { foreModel, type ForePose, type ForeOpts } from '@/components/scenes/week14/foregut-model';
import type { MidPose, MidOpts } from '@/components/scenes/week14/midgut-model';

describe('3D reading holds', () => {
  it('every observation belongs to a moving step and scrubbing stays in its caption', () => {
    const seen = new Set<string>();
    const coverage = new Map<number, number>();
    for (const week of weeks.filter(w => supportsMotionStudy(w.week))) {
      for (const stage of week.stages) {
        stage.beats.forEach((b, k) => {
          const range = studyRange(stage, k, week.week);
          if (!range) return;
          const key = stage.id + '/' + (k + 1);
          expect(range.from, key).toBeGreaterThanOrEqual(b.at);
          expect(range.to, key).toBeGreaterThan(range.from);
          expect(range.to, key).toBeLessThanOrEqual(range.end);
          expect(range.end, key).toBeLessThan(stage.beats[k + 1]?.at ?? 1.01);
          expect(range.prompt?.[0], week.week + '/' + key).toMatch(/\?$/);
          expect(range.prompt?.[1]?.trim().length, week.week + '/' + key).toBeGreaterThan(12);
          if (range.prompt) {
            const route = week.week + '/' + key;
            seen.add(actions[route] || guidedQuestions[route] ? route : key);
            coverage.set(week.week, (coverage.get(week.week) ?? 0) + 1);
          }
        });
      }
    }
    expect(coverage.size).toBe(weeks.length);
    expect([...seen].sort()).toEqual([observations, sectionClips, actions, guidedQuestions, sharedQuestions].flatMap(Object.keys).sort());
  });
  // Topics 8–13 animate directly from the scene clock. They have no pose keys.
  for (const week of weeks.filter(w => w.week < 8 || w.week > 13)) {
    it(`topic ${week.week} reaches each target before the player stops`, () => {
      let checked = 0;
      for (const stage of week.stages) {
        stage.beats.forEach((beat, k) => {
          const scene = stage.views.find(v => v.id === viewOfBeat(stage, k))?.scene as { spec?: StageSpec };
          const spec = scene?.spec;
          if (!spec?.steps[0]?.steady) return;
          // A single caption can span several camera keys, e.g. sliding the
          // transverse cut and then closing the lateral folds.
          const end = stage.beats[k + 1]?.at ?? 1;
          const keys = spec.steps.filter((_, j) => spec.S[j] >= beat.at && spec.S[j] < end);
          expect(keys.length, stage.id).toBeGreaterThan(0);
          const { pose, opts } = poseAt(spec, doneAt(stage, k));
          const where = `${stage.id} step ${k + 1}`;
          expect(pose, where).toMatchObject(Object.assign({}, ...keys.map(s => s.to)));
          expect(opts, where).toMatchObject(Object.assign({}, ...keys.map(s => s.opts)));
          checked++;
        });
      }
      expect(checked).toBeGreaterThan(0);
    });
  }
});

it('each folding trail starts on the preceding pose and tracks a visible landmark', () => {
  const spec = Folding3D.spec as StageSpec<FoldPose, FoldOpts>;
  const startOfMotion = spec.S[1] + spec.steps[1].run![0] * (spec.S[2] - spec.S[1]);
  const open = poseAt(spec, startOfMotion).pose;
  expect(open.near).toBe(GONE);
  expect(open.head).toBe(spec.steps[0].to!.head);
  expect(foldModel(open).pts['bihotz-hodia']).toBeDefined();
  for (const [head, t0, t1, id] of [[true, 0.08, 0.245, 'bihotz-hodia'], [false, 0.3, 0.41, 'kloaka-mintza']] as const) {
    const path = foldTrail(poseAt(spec, t1).pose, head);
    const start = foldTrail(poseAt(spec, t0).pose, head).at(-1)!;
    const point = foldModel(poseAt(spec, t1).pose).pts[id];
    expect(path[0]).toEqual(start);
    expect(path.at(-1)).not.toEqual(start);
    for (let i = 0; i < 3; i++) expect(Math.abs(path.at(-1)![i] - point[i])).toBeLessThan(0.1);
  }
});

it('the player follows the age on the model during measurements and growth holds', () => {
  const topic = weeks.find(w => w.week === 5)!;
  for (const [id, t, day] of [
    ['enbrioia-28-32', 0.33, 28],
    ['enbrioia-42-56', 0.49, 42],
    ['gorputz-adarrak', 0.3, 42],
    ['hirugarren-hilabetea', 1, 84],
    ['laugarren-bosgarren', 0.47, 140],
    ['azken-hilabeteak', 0.71, 245],
  ] as const) {
    const scene = topic.stages.find(s => s.id === id)!.views[0].scene;
    expect(scene.modelDay?.(t), id).toBe(day);
  }
});

it('the two closing membranes advance from opposite walls, leaving the origins fixed', () => {
  const frames = [0.1, 0.55, 1].map(mem => diaphragmModel({ ...DI0, mem }).pts);
  for (const side of ['memL', 'memR']) {
    const wall = side + '-wall', tip = side + '-tip';
    const distances = frames.map(p => Math.hypot(...p[tip].map((x, i) => x - p[wall][i])));
    expect(frames[0][wall]).toEqual(frames[2][wall]);
    expect(distances[0]).toBeLessThan(distances[1]);
    expect(distances[1]).toBeLessThan(distances[2]);
    expect(Math.abs(frames[2][tip][0])).toBeLessThan(Math.abs(frames[0][wall][0]));
  }
  // The left canal is wider. The leading edges approach the midline
  // from opposite sides, without imposing mirror symmetry.
  for (const p of frames) {
    expect(p['memL-tip'][0]).toBeGreaterThan(0);
    expect(p['memR-tip'][0]).toBeLessThan(0);
  }
});

it('cleavage constricts a single surface before the two blastomeres separate', () => {
  const cells = (gen: number) => conceptusModel({ ...CP0, gen }).items.filter(x => x.key?.startsWith('furrow-'));
  expect(cells(0)).toHaveLength(0);
  const during = cells(0.35);
  expect(during).toHaveLength(1);
  expect(during[0].mesh.pos.every(Number.isFinite)).toBe(true);
  expect(cells(1)).toHaveLength(0);
  for (const gen of [1, 2, 3]) {
    const nuclei = conceptusModel({ ...CP0, gen, pronuclei: 0 }).items.filter(x => x.key?.startsWith('blast-nucleus-'));
    expect(nuclei).toHaveLength(2 ** gen);
  }
  const triangles = conceptusModel(FERT0).items.reduce((n, it) => n + it.mesh.idx.length / 3, 0);
  expect(triangles).toBeLessThan(100_000);
});

it('maternal flow travels away from the sinusoid and reuses the stationary glands', () => {
  const spec = Day1112_3D.spec as StageSpec<ImplantPose, ImplantOpts>;
  const { pose, opts } = poseAt(spec, 0.34);
  const { pts, items } = implantModel(pose, opts);
  expect(pts['flow-tip-3']).toBeDefined();
  expect(pts['flow-tip-3']).not.toEqual(pts['flow-start-3']);
  const mesh = items.find(it => it.key === 'secretion')!.mesh;
  expect(mesh.pos.every(Number.isFinite)).toBe(true);
  expect(mesh.idx.every(i => i < mesh.pos.length / 3)).toBe(true);
  expect(implantModel(pose, opts).items.find(it => it.key === 'secretion')?.mesh).toBe(mesh);
});

it('gastrulation shows the second cell wave between the first and the epiblast', () => {
  const { pts } = discModel({ ...DP0, endo: 1, meso: 0.55, streak: 1 });
  expect(pts['meso-front-1'][1]).toBeGreaterThan(pts['endo-front-1'][1]);
  expect(pts['meso-front-1'][1]).toBeLessThan(pts.epiblastoa[1]);
  expect(pts['meso-front-1'][0]).toBeCloseTo(-pts['meso-front--1'][0]);
});

it('neural fusion spreads in both directions from the neck', () => {
  const open = foldModel({ ...FP0, neu: 0.42 }, { plate: true });
  const { pts } = foldModel({ ...FP0, neu: 0.72 }, { plate: true });
  expect(open.pts['neck-section-20'][0]).toBeGreaterThan(0.01);
  expect(pts['neck-section-20'][0]).toBeCloseTo(0);
  expect(pts['fusion-head'][2]).toBeLessThan(pts['fusion-neck'][2]);
  expect(pts['fusion-tail'][2]).toBeGreaterThan(pts['fusion-neck'][2]);
});

it('the dorsal bud grows from the duodenum even before the first full segment', () => {
  const spec = Pancreas3D.spec as StageSpec<ForePose, ForeOpts>;
  const { pose, opts } = poseAt(spec, 0);
  expect(pose.duodRot).toBe(0);
  for (const pancD of [0.012, 0.02, 0.025, 0.026, 0.5, 1]) {
    const m = foreModel({ ...pose, pancD }, opts);
    const bud = m.items.find(it => it.key === 'pd-arearen-atzeko-hastapena')!;
    expect(bud.mesh.pos.every(Number.isFinite)).toBe(true);
    expect(bud.mesh.nrm.every(Number.isFinite)).toBe(true);
  }
});

it('the intestinal loop turns continuously from 0 to 90 to 270 degrees', () => {
  let angle = 0;
  for (const scene of [Loop3D, Hernia3D]) {
    const spec = scene.spec as StageSpec<MidPose, MidOpts>;
    expect(poseAt(spec, 0).pose.rot * 270).toBeCloseTo(angle);
    for (let i = 1; i <= 100; i++) {
      const current = poseAt(spec, i / 100).pose.rot * 270;
      expect(current).toBeGreaterThanOrEqual(angle);
      angle = current;
    }
    expect(angle).toBeCloseTo(scene === Loop3D ? 90 : 270);
  }
});
