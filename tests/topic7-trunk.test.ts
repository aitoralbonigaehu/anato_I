import { describe, expect, it } from 'vitest';
import { Septum3D, Thorax3D } from '@/components/scenes/week7/Trunk3D';
import { DiaphragmAdult3D, DiaphragmMade3D } from '@/components/scenes/week7/Diaphragm3D';
import { DI0, diaphragmModel, domeAt, type DiaPose } from '@/components/scenes/week7/diaphragm-model';
import { TR0, trunkModel, type TrunkPose } from '@/components/scenes/week7/trunk-model';
import { PLEURA } from '@/components/scenes/week7/timing';
import { week7 } from '@/content/weeks/week7';

/** Topic 7's trunk is rebuilt while it grows: every pose of its stages must be sound, and light. */
type Steps = { pose: TrunkPose; S: readonly number[]; steps: { to?: Partial<TrunkPose> }[] };
const posesOf = (scene: unknown) => {
  const spec = (scene as { spec: Steps }).spec;
  const ends = spec.steps.map((s) => ({ ...spec.pose, ...s.to }));
  // Each step's end, and three places on the way to it.
  return ends.flatMap((b, k) => {
    const a = k ? ends[k - 1] : spec.pose;
    return [0.25, 0.5, 0.75, 1].map((u) => Object.fromEntries(Object.entries(b).map(([n, v]) => [n, a[n as keyof TrunkPose] + (v - a[n as keyof TrunkPose]) * u])) as unknown as TrunkPose);
  });
};

describe('topic 7: the trunk in 3D', () => {
  for (const [name, scene] of [['septum-transversum', Septum3D], ['pleura-perikardioa', Thorax3D], ['diafragma-eraketa', DiaphragmMade3D], ['diafragma-heldua', DiaphragmAdult3D]] as const)
    it(`${name}: no broken numbers, and light enough to rebuild while it plays`, () => {
      for (const pose of posesOf(scene)) {
        const m = name.startsWith('diafragma') ? diaphragmModel({ ...DI0, ...pose } as DiaPose) : trunkModel({ ...TR0, ...pose });
        let tris = 0;
        for (const it of m.items) {
          expect(it.mesh.pos.every(Number.isFinite), `${it.key}: positions`).toBe(true);
          expect(it.mesh.nrm.every(Number.isFinite), `${it.key}: normals`).toBe(true);
          expect(it.mesh.idx.every((i) => i < it.mesh.pos.length / 3), `${it.key}: indices`).toBe(true);
          tris += it.mesh.idx.length / 3;
        }
        for (const [id, p] of Object.entries(m.pts)) expect(p.every(Number.isFinite), `${id}: point`).toBe(true);
        expect(tris).toBeLessThan(name.startsWith('diafragma') ? 75000 : 40000);
      }
    });

  it('the thorax keeps the three parts of the mediastinum for its last step, and the stage’s steps are the scene’s', () => {
    const stage = week7.stages.find((s) => s.id === 'pleura-perikardioa')!;
    expect(stage.beats.map((b) => b.at)).toEqual([...PLEURA.steps]);
    expect(stage.beats.at(-1)!.focus).toContain('mediastinoa');
  });

  it('the diaphragm is attached much higher in front than behind, its right cupola the higher one', () => {
    expect(domeAt(0, 0.84) - domeAt(0, -0.28)).toBeGreaterThan(0.25);
    expect(domeAt(-0.4, 0.15)).toBeGreaterThan(domeAt(0.4, 0.15));
  });

  it('the diaphragm’s steps are its stages’ own, all on the one model but the closing summary', () => {
    for (const [id, scene] of [['diafragma-eraketa', DiaphragmMade3D], ['diafragma-heldua', DiaphragmAdult3D]] as const) {
      const beats = week7.stages.find((s) => s.id === id)!.beats;
      expect(beats.map((b) => b.at)).toEqual([...(scene as unknown as { spec: Steps }).spec.S]);
    }
  });
});
