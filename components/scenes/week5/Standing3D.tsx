'use client';

import type { SceneProps } from '@/components/kit';
import { Loading3D } from '@/components/kit/three/Stage3D';
import { orbit, poseStage } from '@/components/scenes/week14/common';
import type { V3 } from '@/lib/three-d/math';
import { useGeoReady } from '@/lib/three-d/offthread';
import { link } from '@/lib/three-d/place';
import { LOOK_V2 } from '@/lib/three-d/scene';
import { SP0, STAND5, STAND_WEEKS, spoken, standModel, type StandOpts, type StandPose } from './standing-model';

/**
 * Topic 5, the notes' figure of the body's proportions (9, 12, 16 and 38 weeks at one height, on a grid of quarters).
 * The steps of the stage light the bodies they speak of; the other ones stay in their places, dulled.
 */
const cam = (yaw: number, elev: number, dist: number, target: V3 = [0, 0, 0]) => orbit(yaw, elev, dist, target, [0, 0]);
const C0: V3 = [-0.3, 0, 0];
/** Short enough to stand beside the row, never on it. */
const HEAD = { id: 'buruaren-tamaina', text: 'Burua', sub: 'tamaina erlatiboa' } as const;
/** The share of the height that the head takes, over the bodies it belongs to (the notes' ½ → ⅓ → ¼). */
const SHARE: [number[], string][] = [[[0], '½'], [[1, 2], '⅓'], [[3], '¼']];

const View = poseStage<StandPose, StandOpts>(
  {
    right: [236, 540],
    look: LOOK_V2,
    fit: false,
    strictAnchors: true,
    axes: null,
    site: { key: 'stand5', place: link('trunk', 1, [0, 0, 0], [0, 0, 0]) },
    S: [0, 0.24, 0.52, 0.8, 0.93],
    pose: { ...SP0 },
    opts: {},
    caption: 'Gorputzaren proportzioak altuera berean (apunteetako irudia), laurdenetan zatituta',
    steps: [
      { cam: cam(-9, 3, 18.2, C0), names: [{ ...HEAD, from: 0 }], note: 'Altuera berean jarrita, proportzioak baino ez dira aldatzen' },
      { to: { who: 0, one: 1 }, run: [0, 0.2], cam: cam(-14, 3, 17.4, C0), names: [HEAD, { id: 'vertex-orpo-luzera', from: 0 }], note: '9. astea: burua luzeraren ia erdia' },
      { to: { who: 1.5, one: 1 }, run: [0, 0.2], cam: cam(4, 3, 17.4, C0), names: [HEAD], note: '12. eta 16. asteetan buruaren zatia herenera jaisten doa' },
      { to: { who: 3, one: 1 }, run: [0, 0.25], cam: cam(13, 3, 17.4, C0), names: [HEAD], note: '38. astea: burua laurdena; hankak, ia beste bi laurden' },
      { to: { who: 3, one: 0 }, run: [0, 0.6], cam: cam(-5, 3, 18.2, C0), names: [HEAD, { id: 'vertex-orpo-luzera' }], note: 'Buruaren zatia: ½ → ⅓ → ¼' },
    ],
    over: (_t, at, pose) => {
      const { pts } = standModel(pose);
      return (
        <g pointerEvents="none" textAnchor="middle">
          {STAND_WEEKS.map((w, i) => {
            const q = at(pts[`heel${w}`]);
            return (
              <text key={w} x={q.x} y={q.y + 27} fontSize={15} fontWeight={600} fill="#f1eee8" opacity={0.45 + 0.55 * spoken(pose, i)}>{`${w}. astea`}</text>
            );
        })}
        {SHARE.map(([of, text]) => {
          const q = of.map((i) => at(pts[`w${STAND_WEEKS[i]}`]));
          return (
            <text key={text} x={q.reduce((a, b) => a + b.x, 0) / q.length} y={q.reduce((a, b) => a + b.y, 0) / q.length - 13} fontSize={15} fontWeight={650} fill="#ffb86b" opacity={0.4 + 0.6 * spoken(pose, of[0])}>
              burua ≈<tspan fontSize={25} fontWeight={700} dx={5}>{text}</tspan>
            </text>
          );
        })}
      </g>
      );
    },
  },
  (p, o) => standModel(p, o),
  false,
  'proportzioak-5',
);

/** Waits for the four bodies (built off the main thread). */
export function StandingIn3D(props: SceneProps) {
  return useGeoReady([STAND5]) ? <View {...props} /> : <Loading3D />;
}
StandingIn3D.geo = ['stand5'];
StandingIn3D.spec = (View as { spec?: unknown }).spec;
