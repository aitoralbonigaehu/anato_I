import { describe, expect, it } from 'vitest';
import { poseAt, type StageSpec } from '@/components/scenes/week14/common';
import { Chambers24, Cornea24 } from '@/components/scenes/week24/Eye24a';
import { GLOBE0, globeModel, pupilRadius, type GlobeOpts, type GlobePose } from '@/components/scenes/week24/globe-model';

type Globe = ReturnType<typeof globeModel>;
const item = (eye: Globe, key: string) => eye.items.find(it => it.key === key)!;
const frame = (scene: typeof Chambers24, t: number) => {
  const { pose, opts } = poseAt(scene.spec as StageSpec<GlobePose, GlobeOpts>, t);
  return globeModel(pose, opts);
};

/** Inner and outer radii of the actual revolved mesh, around the optical axis. */
function radii(eye: Globe, key: string) {
  const { pos } = item(eye, key).mesh;
  let min = Infinity, max = 0;
  for (let i = 0; i < pos.length; i += 3) {
    const r = Math.hypot(pos[i], pos[i + 1]);
    min = Math.min(min, r);
    max = Math.max(max, r);
  }
  return { min, max };
}

describe('22. Begia · pupillary membrane and aqueous humour', () => {
  it('opens from the axis without moving the iris or sending light through the remaining rim', () => {
    const cornea = (pm: number) => globeModel({ ...GLOBE0, pm, light: 1 - pm }, {});
    const closed = frame(Cornea24, 0.75);
    const radius = pupilRadius(GLOBE0.pupil);
    expect(radii(closed, 'pm').min).toBeCloseTo(0);
    expect(closed.pts['begi-ninia']).toBeUndefined();
    for (const pm of [0.75, 0.5, 0.25]) {
      const eye = cornea(pm);
      const hole = radii(eye, 'pupil');
      const rim = radii(eye, 'pm');
      expect(item(eye, 'iris').mesh).toBe(item(closed, 'iris').mesh);
      expect(hole.min).toBeCloseTo(0);
      expect(hole.max).toBeCloseTo(radius * (1 - pm), 5);
      expect(hole.max).toBeCloseTo(rim.min, 5);
      expect(rim.max).toBeCloseTo(radius, 5);
      expect(eye.pts['begi-ninia'][1]).toBeLessThan(hole.max);
      expect(eye.pts['begi-niniaren-mintza'][1]).toBeGreaterThan(rim.min);
      expect(eye.pts['begi-niniaren-mintza'][1]).toBeLessThan(rim.max);
      expect(eye.items.some(it => it.id === 'argi-izpiak')).toBe(pm === 0.25);
    }
    const open = frame(Cornea24, 1);
    expect(open.pts['begi-niniaren-mintza']).toBeUndefined();
    expect(radii(open, 'pupil').max).toBeCloseTo(radius, 5);
    expect(item(open, 'light0').stream!.grow).toBe(1);
    expect(item(open, 'light1').stream!.grow).toBe(1);
    expect(frame(Cornea24, 0.85).pts['argi-izpiak']).toBeUndefined();
  });

  it('reduces outflow before injury, then restores it while retaining the injured patch', () => {
    const chambers = (t: number) => frame(Chambers24, t);
    const healthy = chambers(0.6), early = chambers(0.665), impaired = chambers(0.8), restored = chambers(1);
    const outflow = (eye: Globe) => item(eye, 'aq-out').stream!;
    expect(outflow(early).grow).toBeLessThan(outflow(healthy).grow);
    expect(early.pts['zelula-ganglionarrak']).toBeUndefined();
    expect(outflow(impaired).grow).toBeGreaterThan(0);
    expect(outflow(impaired).grow).toBeLessThan(outflow(early).grow);
    expect(item(impaired, 'aq').stream!.grow).toBe(1);
    expect(outflow(restored).grow).toBe(outflow(healthy).grow);
    expect(outflow(restored).phase).toBeGreaterThan(outflow(impaired).phase);
    expect(item(restored, 'patch').mesh).toBe(item(impaired, 'patch').mesh);
    expect(restored.pts['zelula-ganglionarrak']).toEqual(impaired.pts['zelula-ganglionarrak']);
    expect(item(impaired, 'schlemm').mesh).toBe(item(healthy, 'schlemm').mesh);
    expect(item(impaired, 'schlemm').color).not.toBe(item(healthy, 'schlemm').color);
    expect(item(restored, 'schlemm').color).toBe(item(healthy, 'schlemm').color);
    expect(outflow(chambers(0.8))).toEqual(outflow(impaired));
  });
});
