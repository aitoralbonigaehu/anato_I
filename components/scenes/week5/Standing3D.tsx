'use client';

import type { SceneProps } from '@/components/kit';
import { Loading3D } from '@/components/kit/three/Stage3D';
import { orbit, poseStage } from '@/components/scenes/week14/common';
import { useGeoReady } from '@/lib/three-d/offthread';
import { link } from '@/lib/three-d/place';
import { LOOK_V2 } from '@/lib/three-d/scene';
import { SP0, STAND5, STAND_WEEKS, spoken, standModel, type StandOpts, type StandPose } from './standing-model';

/**
 * Topic 5, the notes' figure of the body's proportions (9, 12, 16 and 38 weeks at one height, on a grid of quarters).
 * The steps of the stage light the bodies they speak of; the other ones stay in their places, dulled.
 */
// A frontal camera keeps all four rulers at the same scale while the light moves.
const front = orbit(0, 0, 18.2, [-0.3, 0, 0], [0, 0]);
/** Short enough to stand beside the row, never on it. */
const HEAD = { id: 'buruaren-tamaina', text: 'Burua', sub: 'tamaina erlatiboa' } as const;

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
      { cam: front, names: [{ ...HEAD, from: 0 }], note: 'Altuera berean jarrita, proportzioak baino ez dira aldatzen' },
      { to: { who: 0, one: 1 }, run: [0, 0.2], cam: front, names: [HEAD, { id: 'vertex-orpo-luzera', from: 0 }], note: '9. astea · Burua vertex–orpo luzeraren ia erdia da' },
      { to: { who: 1.5, one: 1 }, run: [0, 0.2], cam: front, names: [HEAD], note: 'Buruaren zatia txikitzen doa. 5. hilabetean, luzeraren herena da' },
      { to: { who: 3, one: 1 }, run: [0, 0.25], cam: front, names: [HEAD], note: 'Jaioberrian, burua vertex–orpo luzeraren laurdena da' },
      { to: { who: 3, one: 0 }, run: [0, 0.6], cam: front, names: [HEAD, { id: 'vertex-orpo-luzera' }], note: '3. hilabetean ia ½ → 5. hilabetean ⅓ → jaiotzean ¼' },
    ],
    over: (_t, at, pose, pts) => {
      return (
        <g pointerEvents="none" textAnchor="middle">
          {STAND_WEEKS.map((w, i) => {
            const heel = at(pts[`heel${w}`]);
            const vertex = at(pts[`w${w}`]);
            // The one-third reference is for month five, not for the two middle weeks.
            const fraction = i === 0 ? '½' : i === 3 ? '¼' : null;
            return (
              <g key={w} opacity={0.68 + 0.32 * spoken(pose, i)}>
                <text x={heel.x} y={heel.y + 27} fontSize={17} fontWeight={600} fill="#f1eee8">{`${w}. astea`}</text>
                {fraction && (
                  <text x={vertex.x} y={vertex.y - 13} fontSize={16} fontWeight={650} fill="#ffb86b">
                    burua ≈<tspan fontSize={26} fontWeight={700} dx={5}>{fraction}</tspan>
                  </text>
                )}
              </g>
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
