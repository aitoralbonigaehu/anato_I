import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { SceneContext, useScene } from '@/components/kit/context';
import { week10 } from '@/content/weeks/week10';
import { week11 } from '@/content/weeks/week11';
import { viewOfBeat } from '@/lib/sim/beat-completion';
import { heartActions } from '@/lib/sim/motion/heart';
import { actions } from '@/lib/sim/course-movements';
import type { Camera3 } from '@/lib/three-d/math';
import type { SceneComponent } from '@/lib/sim/types';
import { computeFold } from '@/components/scenes/week4/FoldSagittal';

let camera: Camera3 | undefined;
vi.mock('@/components/kit/three/Stage3D', async original => ({
  ...await original<typeof import('@/components/kit/three/Stage3D')>(),
  Stage3D: ({ scene }: { scene: { camera: Camera3 } }) => {
    camera = scene.camera;
    return null;
  },
}));

function frame(Scene: SceneComponent, t: number, studyInterval?: readonly [number, number]) {
  function Study() {
    const context = useScene();
    return <SceneContext.Provider value={{ ...context, studyInterval, studyMotion: !!studyInterval }}>
      <Scene t={t} reduced />
    </SceneContext.Provider>;
  }
  camera = undefined;
  const html = renderToStaticMarkup(<svg><Study /></svg>);
  return camera ?? html.match(/<g transform="([^"]+)"/)?.[1];
}

describe('heart study cameras', () => {
  it('still follows the recommended camera changes during normal playback', () => {
    const stage = week11.stages.find(s => s.id === 'trenkadatze-mekanismoak')!;
    const scene = stage.views.find(v => v.id === '3d')!.scene;
    expect(frame(scene, 0.36)).not.toEqual(frame(scene, 0.46));
  });

  it('keeps the heart and buccopharyngeal membrane in the sagittal frame throughout the fold', () => {
    const stage = week10.stages.find(s => s.id === 'bihotz-hodia')!;
    const scene = stage.views.find(v => v.id === 'sagitala')!.scene;
    const transform = String(frame(scene, 0.105, [0.105, 0.28]));
    const [tx, ty, scale, dx, dy] = transform.match(/-?[\d.]+/g)!.map(Number);
    for (let i = 0; i <= 26; i++) {
      const { heartC, bmMid } = computeFold(i / 50, 5, 1);
      for (const [x, y] of [heartC, bmMid]) {
        expect(Math.abs(tx + scale * (x + dx) - 500)).toBeLessThan(300);
        expect(Math.abs(ty + scale * (y + dy) - 300)).toBeLessThan(260);
      }
    }
  });
  for (const [key, [from, to]] of Object.entries({ ...actions, ...heartActions })) {
    const [week, id, step] = key.split('/');
    if (week !== '10' && week !== '11') continue;
    const stage = (week === '10' ? week10 : week11).stages.find(s => s.id === id)!;
    const view = stage.views.find(v => v.id === viewOfBeat(stage, Number(step) - 1))!;
    if (view.id !== '3d' && view.id !== 'sagitala') continue;
    it(`keeps the same view throughout ${key}`, () => {
      const first = frame(view.scene, from, [from, to]);
      expect(first).toBeDefined();
      expect(frame(view.scene, (from + to) / 2, [from, to])).toEqual(first);
      expect(frame(view.scene, to, [from, to])).toEqual(first);
      if (view.id === '3d') expect(frame(view.scene, to)).toEqual(first);
    });
  }
});
