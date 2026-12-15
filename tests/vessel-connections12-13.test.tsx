import { createElement, type ComponentProps } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { SceneContext, useScene } from '@/components/kit/context';
import type { ModelView } from '@/components/scenes/week10/Heart3D';
import { Descending3D, gutTour } from '@/components/scenes/week12/Trunk3D';
import { GUT_ROUTES } from '@/components/scenes/week12/trunk-model';
import { Umbilical3D, UMB_END } from '@/components/scenes/week13/Liver3D';
import { veinModel } from '@/components/scenes/week13/veins3d';
import { project, viewOf } from '@/lib/three-d/math';

let frame: ComponentProps<typeof ModelView>;
let automatic: readonly string[] | undefined;
vi.mock('@/components/scenes/week10/Heart3D', async original => ({
  ...await original<typeof import('@/components/scenes/week10/Heart3D')>(),
  ModelView: (props: typeof frame) => {
    automatic = useScene().mentioned;
    frame = props;
    return null;
  },
}));

function render(scene: typeof Descending3D, t: number) {
  renderToStaticMarkup(createElement(scene, { t, reduced: false }));
  return frame;
}

describe('routes along existing and growing vessels', () => {
  it('keeps narration from revealing later pairs and draws three arrows on the final study frame', () => {
    function Study({ t }: { t: number }) {
      const scene = useScene();
      const mentioned = ['beheranzko-aorta', ...gutTour(t).flatMap(r => [r.artery, r.gut])];
      return <SceneContext.Provider value={{ ...scene, mentioned, studyInterval: [0.85, 0.925] }}>
        <Descending3D t={t} reduced />
      </SceneContext.Provider>;
    }
    renderToStaticMarkup(<Study t={0.85} />);
    expect(automatic).toEqual(['beheranzko-aorta']);
    const camera = frame.camera;
    renderToStaticMarkup(<Study t={0.925} />);
    expect(frame.camera).toEqual(camera);
    const view = viewOf(camera);
    const svg = renderToStaticMarkup(<svg>{frame.over!(p => project(view, p), 1, 1)}</svg>);
    expect(svg.match(/rotate\(/g)).toHaveLength(3);
  });

  it('follows each established abdominal branch in order and keeps the three destinations in view', () => {
    for (const [i, t] of [0.862, 0.887, 0.912].entries()) {
      const { model, camera, names } = render(Descending3D, t);
      const view = viewOf(camera);
      gutTour(t).forEach(({ branch, path, artery, gut }, j) => {
        expect(model.items.find(item => item.key === branch)?.opacity).toBe(1);
        expect(names.find(n => n.id === artery)!.show > 0).toBe(j <= i);
        expect(names.find(n => n.id === gut)!.show > 0).toBe(j < i);
        expect(path[0]).toEqual(GUT_ROUTES[branch][0]);
        expect(path.length > 1).toBe(j <= i);
        if (j < i) expect(path.at(-1)).toEqual(GUT_ROUTES[branch].at(-1));
        else expect(path.at(-1)).not.toEqual(GUT_ROUTES[branch].at(-1));
        for (const p of [...GUT_ROUTES[branch], model.pts[artery], model.pts[gut]]) {
          const { x, y } = project(view, p);
          expect(x > 30 && x < 970 && y > 30 && y < 600).toBe(true);
        }
      });
    }
    for (const { branch, reached, path } of gutTour(1)) {
      expect(path).toEqual(GUT_ROUTES[branch]);
      expect(reached).toBe(1);
    }
  });

  it('keeps the venous anchor on the growing duct and meets the receiving centreline exactly', () => {
    const growing = veinModel({ ...UMB_END, dv0: 0.94 });
    expect(growing.lines.dv).toContainEqual(growing.pts['hodi-benosoa']);
    expect(growing.lines.dv.at(-1)).not.toEqual(growing.lines.hcUpR[0]);
    const { lines } = veinModel(UMB_END);
    lines.umbDistL.at(-1)!.forEach((v, i) => expect(v).toBeCloseTo(lines.dv[0][i], 8));
    expect(lines.hcR).toContainEqual(lines.hcUpR[0]);
    lines.dv.at(-1)!.forEach((v, i) => expect(v).toBeCloseTo(lines.hcUpR[0][i], 8));
  });

  it('only starts the complete stream after contact, even when scrubbing back', () => {
    const flowing = (t: number) => render(Umbilical3D, t).model.items.some(item => item.key.startsWith('flow-4-0-'));
    for (const t of [0.616, 0.624, 0.631, 0.632]) expect(flowing(t)).toBe(false);
    expect(flowing(0.645)).toBe(true);
    expect(flowing(0.624)).toBe(false);
  });
});
