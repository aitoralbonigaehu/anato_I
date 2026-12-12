import { describe, expect, it } from 'vitest';
import { travelled } from '@/components/kit/three/MotionPath';
import { axialSpiral, cochlearGrowth, COCH_APEX } from '@/components/scenes/week23/labyrinth-model';
import { hearModel, HEAR0 } from '@/components/scenes/week23/cochlea-model';
import { auricleModel, AURICLE0 } from '@/components/scenes/week23/auricle-model';
import { aqueousPath, globeModel, GLOBE0, pupilRadius } from '@/components/scenes/week24/globe-model';
import { retinalSignal, incidentLight } from '@/components/scenes/week24/retina-model';
import { foreModel, FORE0 } from '@/components/scenes/week24/fore-model';

describe('sensory processes', () => {
  it('keeps all six hillocks smoothly shaded as they fold into the auricle', () => {
    for (const fold of [0, 0.5, 1]) {
      const { items } = auricleModel({ ...AURICLE0, hill: 1, fold, arch: 1 }, {});
      const discs = items.filter(it => it.id === 'belarriaren-goraguneak');
      expect(discs).toHaveLength(6);
      for (const { mesh } of discs) {
        let error = 0;
        for (let i = 0; i < mesh.nrm.length; i += 3)
          error = Math.max(error, Math.abs(1 - Math.hypot(mesh.nrm[i], mesh.nrm[i + 1], mesh.nrm[i + 2])));
        expect(error).toBeLessThan(1e-5);
      }
    }
  });

  it('only counts the coiled part and reaches the tip after two and a half turns', () => {
    const end = cochlearGrowth(1);
    expect(cochlearGrowth(0).turns).toBe(0);
    expect(end.centre).toEqual(COCH_APEX);
    expect(end.turns).toBe(2.5);
    expect(end.index).toBe(axialSpiral.length - 1);
    axialSpiral.slice(1).forEach(([x, y], i) => {
      expect(Math.hypot(x, y)).toBeLessThan(Math.hypot(...axialSpiral[i]));
    });
  });
  it('the basilar membrane and its hair cell move together, in both directions', () => {
    const displacements = [0, 0.25, 0.5, 0.75].map(phase => {
      const { pts, items } = hearModel({ ...HEAR0, memb: 1, peri: 1, chain: 1, flow: phase / 2.2 }, {});
      expect(pts['corti-erraia'][1] - pts['basilar-now'][1]).toBeCloseTo(0.08);
      expect(items.find(it => it.key === 'hair')!.mesh.pos.every(Number.isFinite)).toBe(true);
      return pts['basilar-now'][1] - pts['basilar-rest'][1];
    });
    expect(Math.max(...displacements)).toBeGreaterThan(0);
    expect(Math.min(...displacements)).toBeLessThan(0);
  });
  it('traces paths by length and reverses at the same photoreceptor', () => {
    expect(travelled([[0, 0, 0], [1, 0, 0], [4, 0, 0]], 0.5).at(-1)).toEqual([2, 0, 0]);
    expect(incidentLight.at(-1)).toEqual(retinalSignal[0]);
    expect(incidentLight[0][2]).toBeGreaterThan(retinalSignal[0][2]);
    expect(retinalSignal.at(-1)![2]).toBeGreaterThan(retinalSignal[0][2]);
    expect(retinalSignal.at(-1)![1]).toBeLessThan(-1);
  });
  it('the aqueous path clears the iris and stops at Schlemm’s canal, reusing drop geometry', () => {
    const p = { ...GLOBE0, aqueous: 1 };
    const a = globeModel(p, {});
    expect(aqueousPath.filter(([, , z]) => Math.abs(z - 0.835) < 0.022)
      .some(([, y]) => y < pupilRadius(p.pupil))).toBe(true);
    for (const axis of [1, 2]) expect(aqueousPath.at(-1)![axis]).toBeCloseTo(a.pts['schlemm-hodia'][axis], 10);
    const b = globeModel({ ...p, flow: 4 }, {});
    expect(a.items.find(it => it.key === 'aq-drops')!.mesh).toBe(b.items.find(it => it.key === 'aq-drops')!.mesh);
  });
  it('lens fibres grow from the posterior wall until the cavity disappears', () => {
    const lens = (fibre: number) => foreModel({ ...FORE0, ves: 1, inv: 1, lens: 3, fibre }, {}).pts;
    const half = lens(0.5), end = lens(1);
    expect(half['fibre-edge'][0]).toBeLessThan(half['fibre-base'][0]);
    expect(end['fibre-edge'][0]).toBeLessThan(half['fibre-edge'][0]);
    expect(half['kristalinoaren-barrunbea']).toBeDefined();
    expect(end['kristalinoaren-barrunbea']).toBeUndefined();
  });
});
