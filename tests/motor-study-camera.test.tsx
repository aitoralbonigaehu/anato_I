import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { SceneContext, useScene } from '@/components/kit/context';
import { Calvaria3D } from '@/components/scenes/week8/Calvaria3D';
import { CranialBase } from '@/components/scenes/week8/CranialBase';
import { LongBone } from '@/components/scenes/week8/LongBones';
import { VertebraTop } from '@/components/scenes/week8/Vertebra';
import { FaceSkull } from '@/components/scenes/week8/Viscero';
import { ParaxialMap } from '@/components/scenes/week9/Paraxial';
import { SpinalCord } from '@/components/scenes/week9/Spinal';
import { actions } from '@/lib/sim/course-movements';
import type { SceneComponent } from '@/lib/sim/types';
import type { Scene3 } from '@/lib/three-d/scene';

let model: Scene3 | undefined;
vi.mock('@/components/kit/three/Stage3D', async original => ({
  ...await original<typeof import('@/components/kit/three/Stage3D')>(),
  Stage3D: ({ scene }: { scene: Scene3 }) => {
    model = scene;
    return null;
  },
}));

function readFrame(html: string) {
  // Match the zoom transform, skipping the outer femur comparison group.
  const camera = model?.camera ?? html.match(/<g transform="(translate\([^)]+\) scale\([^)]+\) translate\([^)]+\))"/)?.[1];
  return { camera, html, spicule: model?.items.find(item => item.id === 'hezur-espikulak')?.clip?.grow?.cos };
}

function frame(Scene: SceneComponent, t: number, studyInterval?: readonly [number, number], practice = false) {
  function Study() {
    const context = useScene();
    return <SceneContext.Provider value={{
      ...context, studyInterval, studyMotion: !!studyInterval, numberOf: practice ? () => 1 : null,
    }}>
      <Scene t={t} reduced />
    </SceneContext.Provider>;
  }
  model = undefined;
  return readFrame(renderToStaticMarkup(<svg><Study /></svg>));
}

describe('motor study cameras', () => {
  for (const [key, Scene] of Object.entries({
    '8/buru-ganga/2': Calvaria3D,
    '8/kondrokraneoa/4': CranialBase,
    '8/errai-kraneoa/6': FaceSkull,
    '8/hezur-luzeak/5': LongBone,
    '8/ornoa/5': VertebraTop,
    '9/ildaskatuak/2': ParaxialMap,
  })) {
    it(`holds the final framing only while studying ${key}`, () => {
      const [from, to] = actions[key];
      const final = frame(Scene, to).camera;
      expect(final).toBeDefined();
      expect(frame(Scene, from).camera).not.toEqual(final);
      for (const t of [from, (from + to) / 2, to]) {
        expect(frame(Scene, t, [from, to]).camera).toEqual(final);
      }
    });
  }

  it('lets reduced-motion learners scrub the advancing edge of the skull plates', () => {
    const [from, to] = actions['8/buru-ganga/2'];
    const mid = (from + to) / 2;
    expect(frame(Calvaria3D, from, [from, to]).spicule).toBeUndefined();
    const edge = frame(Calvaria3D, mid, [from, to]).spicule!;
    expect(frame(Calvaria3D, to, [from, to]).spicule).toBeLessThan(edge);
    expect(frame(Calvaria3D, mid, [from, to]).spicule).toBe(edge);
    expect(frame(Calvaria3D, mid).spicule).toBeLessThan(edge);
  });

  it('reverses the sensory impulse trail with the slider and omits it in practice', () => {
    const [from, to] = actions['9/nerbio-espinala/11'];
    const range = [from, to] as const;
    const mid = (from + to) / 2;
    const trail = (html: string) => html.match(/<path d="([^"]+)" stroke="#f0c674"/)?.[1];
    const half = trail(frame(SpinalCord, mid, range).html);
    expect(half).toBeDefined();
    expect(trail(frame(SpinalCord, to, range).html)).not.toEqual(half);
    expect(trail(frame(SpinalCord, mid, range).html)).toEqual(half);
    expect(trail(frame(SpinalCord, mid, range, true).html)).toBeUndefined();
    expect(trail(frame(SpinalCord, mid).html)).toBeUndefined();
  });
});
