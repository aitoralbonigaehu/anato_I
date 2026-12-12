import type { ComponentProps } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { SceneContext, useScene } from '@/components/kit/context';
import type { ModelView } from '@/components/scenes/week10/Heart3D';
import { embryoModel, EP0 } from '@/components/scenes/week12/embryo-model';
import { week12 } from '@/content/weeks/week12';
import { week13 } from '@/content/weeks/week13';
import { viewOfBeat } from '@/lib/sim/beat-completion';
import { actions } from '@/lib/sim/course-movements';
import { project, viewOf } from '@/lib/three-d/math';

let frame: ComponentProps<typeof ModelView> | undefined;
vi.mock('@/components/scenes/week10/Heart3D', async original => ({
  ...await original<typeof import('@/components/scenes/week10/Heart3D')>(),
  ModelView: (props: ComponentProps<typeof ModelView>) => {
    frame = props;
    return null;
  },
}));

function render(key: string, t: number, study = true, numbered = false): ComponentProps<typeof ModelView> {
  const [week, id, step] = key.split('/');
  const stage = (week === '12' ? week12 : week13).stages.find(s => s.id === id)!;
  const Scene = stage.views.find(v => v.id === viewOfBeat(stage, Number(step) - 1))!.scene;
  const [from, to] = actions[key];
  function Study() {
    const context = useScene();
    return <SceneContext.Provider value={{
      ...context, studyMotion: study, studyInterval: study ? [from, to] : undefined,
      numberOf: numbered ? () => 1 : undefined,
    }}>
      <Scene t={t} reduced />
    </SceneContext.Provider>;
  }
  frame = undefined;
  renderToStaticMarkup(<svg><Study /></svg>);
  return frame!;
}

describe('vascular study cameras', () => {
  for (const [key, [from, to]] of Object.entries(actions)) {
    if (!/^1[23]\//.test(key)) continue;
    it(`keeps the subject framed throughout ${key}`, () => {
      const { camera } = render(key, from);
      expect(render(key, (from + to) / 2).camera).toEqual(camera);
      expect(render(key, to).camera).toEqual(camera);
    });
  }

  it('reaches the pelvis before the femoral artery grows, keeping the normal flight in playback', () => {
    const key = '12/gorputz-adarrak/6';
    const arrival = render(key, 0.83, false).camera;
    expect(render(key, 0.73, false).camera).not.toEqual(arrival);
    expect(render(key, 0.73).camera).toEqual(arrival);
    expect(render(key, 0.83).model.pts['arteria-femorala']).toBeDefined();
  });

  it('holds the mixing close-up after the narration would pull back', () => {
    const key = '12/sarrera/4';
    const close = render(key, 0.61, false).camera;
    expect(render(key, 0.66, false).camera).not.toEqual(close);
    expect(render(key, 0.66).camera).toEqual(close);
  });

  it.each([
    ['12/adar-bentralak/1', 'umbAL'],
    ['13/sarrera/2', 'vitVL'],
    ['13/sarrera/3', 'umbVL'],
  ])('tracks %s from the vessel origin to its endpoint and back', (key, vessel) => {
    const [from, to] = actions[key];
    const line = embryoModel({ ...EP0, body: 0 }).lines[vessel];
    function overlay(t: number, study = true, numbered = false) {
      const { camera, over } = render(key, t, study, numbered);
      const view = viewOf(camera);
      return renderToStaticMarkup(<svg>{over!(p => project(view, p), 1, 1)}</svg>);
    }
    const view = viewOf(render(key, from).camera);
    for (const [t, point] of [[from, line[0]], [to, line.at(-1)!], [from, line[0]]] as const) {
      const { x, y } = project(view, point);
      expect(overlay(t)).toContain(`translate(${x} ${y}) rotate(`);
    }
    const mid = (from + to) / 2;
    expect(overlay(mid)).toContain('#ffdf89');
    expect(overlay(mid, false)).not.toContain('#ffdf89');
    expect(overlay(mid, true, true)).not.toContain('#ffdf89');
  });
});
