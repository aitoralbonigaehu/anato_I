import { describe, expect, it } from 'vitest';
import { poseAt, type StageSpec } from '@/components/scenes/week14/common';
import { Blastocyst3D, Fertilization3D } from '@/components/scenes/week1/Conceptus3D';
import { BlastocystFormation } from '@/components/scenes/week1/Cleavage';
import type { ConceptusOpts, ConceptusPose } from '@/components/scenes/week1/conceptus-model';
import { coronaCut, corticalSection, entryAngle, membrane, zonaCut } from '@/components/scenes/week1/fertilization-cut';
import { blastocoelCut, trophoblastCut } from '@/components/scenes/week1/blastocyst-cut';
import { implantModel, IP0 } from '@/components/scenes/week2/implant-model';
import type { Mesh } from '@/lib/three-d/mesh';

function range(mesh: Mesh, axis: number) {
  let min = Infinity, max = -Infinity;
  for (let i = axis; i < mesh.pos.length; i += 3) {
    min = Math.min(min, mesh.pos[i]);
    max = Math.max(max, mesh.pos[i]);
  }
  return { min, max, length: max - min };
}

describe('first week sections', () => {
  const spec = Fertilization3D.spec as StageSpec<ConceptusPose, ConceptusOpts>;

  it('only moves the cells on the entering side, and closes the zona track after fusion', () => {
    const fixed = coronaCut(0, false), moving = coronaCut(0, true);
    expect(fixed.cells).toBe(coronaCut(0.7, false).cells);
    expect(fixed.nuclei).toBe(coronaCut(0.7, false).nuclei);
    expect(moving.cells).not.toBe(coronaCut(0.7, true).cells);
    expect(moving.cells.pos.length).toBeLessThan(fixed.cells.pos.length / 4);
    expect(zonaCut(0, 0)).not.toBe(zonaCut(1.7, 0));
    expect(zonaCut(3, 0)).toBe(zonaCut(0, 0));
    expect(Math.hypot(...membrane(2.2).at)).toBeGreaterThan(Math.hypot(...membrane(3).at));
  });

  it('keeps the cortical granules docked until fusion and starts the wave at the entering head', () => {
    for (let i = 0; i <= 100; i++) {
      const { pose } = poseAt(spec, i / 100);
      if (pose.enter < 3) expect(pose.cortical).toBe(0);
    }
    const before = corticalSection(0), part = corticalSection(0.15), after = corticalSection(1);
    expect(before.trace).toBeNull();
    expect(before.contents.pos.length).toBe(0);
    expect(part.contents.pos.length).toBeGreaterThan(0);
    expect(part.granules.pos.length).toBeLessThan(before.granules.pos.length);
    for (let i = 0; i < part.contents.pos.length; i += 3) {
      const [x, y] = part.contents.pos.subarray(i, i + 2);
      expect(x * Math.cos(entryAngle) + y * Math.sin(entryAngle)).toBeGreaterThan(0.6);
    }
    expect(after.granules.pos.length).toBe(0);
    expect(after.trace).not.toBeNull();
    expect(corticalSection(0.15).contents).toBe(part.contents);
  });

  it('keeps the same day in both views and distinguishes nuclei, surface and recessed fluid', () => {
    for (let i = 0; i <= 100; i++) expect(Blastocyst3D.modelAge(i / 100)).toBe(BlastocystFormation.modelAge(i / 100));
    const { cells, nuclei } = trophoblastCut(1, 0.9);
    expect(range(nuclei, 2).min).toBeGreaterThan(range(cells, 2).max);
    expect(range(blastocoelCut(), 2).max).toBeLessThan(range(cells, 2).min);
  });
});

describe('second week sections', () => {
  const day8 = (layers: number, amnion: number) => {
    const model = implantModel({ ...IP0, day: 8, split: 1, fuse: 1, layers, amnion });
    return Object.fromEntries(model.items.map(it => [it.key, it]));
  };

  it('separates the two rows by shape and position, not only colour', () => {
    const initial = day8(0, 0), disc = day8(1, 0);
    expect(range(initial['epiblast-cut'].mesh, 1).length).toBeCloseTo(range(initial['hypoblast-cut'].mesh, 1).length);
    expect(range(disc['epiblast-cut'].mesh, 1).length).toBeGreaterThan(2 * range(disc['hypoblast-cut'].mesh, 1).length);
    expect(range(disc['hypoblast-nuclei'].mesh, 1).max).toBeLessThan(range(disc['epiblast-nuclei'].mesh, 1).min);
    for (const id of ['epiblast', 'hypoblast']) {
      expect(disc[id + '-nuclei'].id).toBe(disc[id].id);
      expect(disc[id + '-nuclei'].mesh.nrm.every(Number.isFinite)).toBe(true);
    }
  });

  it('joins the pockets before the reading stop and carries the same roof above the lumen', () => {
    const before = day8(1, 0), early = day8(1, 0.33), stop = day8(1, 0.62), late = day8(1, 1);
    expect(before['amnion-spaces']).toBeUndefined();
    expect(early['amnion-spaces']).toBeDefined();
    expect(stop['amnion-spaces']).toBeUndefined();
    expect(range(stop['amnion-cavity'].mesh, 1).length).toBeGreaterThan(0.08);
    expect(range(late['amnion-nuclei'].mesh, 1).max).toBeGreaterThan(range(stop['amnion-nuclei'].mesh, 1).max);
    expect(late['amnion-nuclei'].mesh.pos.length).toBe(before['amnion-nuclei'].mesh.pos.length);
    expect(early['epiblast-cut'].mesh).toBe(late['epiblast-cut'].mesh);
  });

  it('extends the syncytium before opening a maternal vessel and filling connected spaces', () => {
    const at = (erode: number, blood: number) => implantModel({
      ...IP0, day: 9.6, split: 1, fuse: 1, layers: 1, amnion: 1, oedema: 1, heuser: 1,
      vac: 1, lac: 1, net: 1, sinus: 1, erode, blood,
    });
    const first = at(0.47, 0), open = at(1, 0), pouring = at(1, 0.15), filled = at(1, 1);
    const get = (model: typeof first, key: string) => model.items.find(it => it.key === key);
    for (const k of [1, 3, 5]) {
      expect(get(first, 'breach-' + k)?.id).toBe('sinzitiotrofoblastoa');
      expect(get(first, 'open-' + k)).toBeUndefined();
      expect(get(open, 'open-' + k)).toBeDefined();
      expect(get(open, 'flow-' + k)).toBeUndefined();
      expect(get(pouring, 'flow-' + k)).toBeDefined();
      expect(pouring.pts['flow-tip-' + k]).not.toEqual(pouring.pts['flow-start-' + k]);
      expect(get(filled, 'near-wall-' + k)?.mesh).toBe(get(open, 'near-wall-' + k)?.mesh);
    }
    expect(get(pouring, 'lacunae-blood')).toBeUndefined();
    expect(get(filled, 'lacunae-blood')).toBeDefined();
    expect(get(at(0.47, 0), 'open-3')).toBeUndefined();
  });
});
