import { describe, expect, it, vi } from 'vitest';
import { RightAtrium3D } from '@/components/scenes/week10/RightAtrium';
import { birthStage, P3, VARIANT_START } from '@/components/scenes/week11/Birth';
import { Birth3D } from '@/components/scenes/week11/Septa3D';
import { project, viewOf, type V3 } from '@/lib/three-d/math';
import { visibleAnchor } from '@/lib/three-d/occlusion';
import { pickAt } from '@/lib/three-d/pick';
import type { ModelView } from '@/components/scenes/week10/Heart3D';

vi.mock('@/components/kit', async (load) => ({
  ...await load<typeof import('@/components/kit')>(),
  useScene: () => ({}),
}));

function frame(scene: typeof RightAtrium3D, t: number) {
  const { camera, model, names } = scene({ t, reduced: false }).props as Parameters<typeof ModelView>[0];
  const view = viewOf(camera);
  const inFrame = (p: V3) => {
    const { x, y } = project(view, p);
    return x > 30 && x < 970 && y > 30 && y < 610;
  };
  function checkAnchor(id: string) {
    const name = names.find((n) => n.id === id)!;
    expect(name.show).toBeCloseTo(1);
    const point = visibleAnchor(model.items, view.eye, model.pts[id], id, inFrame, 48, false, true);
    expect(inFrame(point)).toBe(true);
    const { x, y } = project(view, point);
    expect(pickAt(model.items, view, x, y), id).toBe(id);
  }
  return { camera, model, inFrame, checkAnchor };
}

describe('10 · eskuineko-aurikula', () => {
  it('holds the complete crista, sinus node and SVC opening until the summary', () => {
    const a = frame(RightAtrium3D, 0.861);
    const b = frame(RightAtrium3D, 0.899);
    expect(b.camera).toEqual(a.camera);
    for (const id of ['gandor-terminala', 'nodulu-sinusala', 'goiko-kaba-zaina']) {
      a.checkAnchor(id);
      b.checkAnchor(id);
    }
    for (const key of ['crista', 'node', 'svc-hole']) {
      const positions = a.model.items.find((m) => m.key === key)!.mesh.pos;
      expect(positions).toEqual(b.model.items.find((m) => m.key === key)!.mesh.pos);
      for (let i = 0; i < positions.length; i += 3) {
        expect(a.inFrame([positions[i], positions[i + 1], positions[i + 2]]), key).toBe(true);
      }
    }
  });
});

describe('11 · jaiotza', () => {
  it('keeps ordinary closure for comparison, then follows partial fusion from contact', () => {
    expect(birthStage(P3[5])).toMatchObject({ press: 1, fuse: 1, patent: false });
    expect(birthStage(VARIANT_START)).toMatchObject({ fuse: 0, patent: true });
    const stages = [VARIANT_START, 0.77, 0.81, 0.96].map(birthStage);
    expect(stages[1].fuse).toBeGreaterThan(0);
    expect(stages[1].fuse).toBeLessThan(stages[2].fuse);
    expect(stages[2].fuse).toBe(0.55);
    expect(stages[3].fuse).toBe(stages[2].fuse);
    expect(new Set(stages.map((s) => s.press)).size).toBe(1);
    expect(frame(Birth3D, P3[5]).model.items.some((m) => m.key === 'slit')).toBe(false);
    const transition = frame(Birth3D, 0.725).model.items;
    expect(transition.find((m) => m.key === 'fused')?.show).toBeCloseTo(0.5);
    expect(transition.find((m) => m.key === 'contact-primum')?.show).toBeCloseTo(0.5);
    frame(Birth3D, 0.81).checkAnchor('zulo-obala');
  });
});
