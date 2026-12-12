'use client';

import { MotionPath, travelled } from '@/components/kit/three/MotionPath';
import { orbit, poseStage } from '@/components/scenes/week14/common';
import { seg } from '@/lib/sim/anim';
import { link } from '@/lib/three-d/place';
import { LOOK_V2 } from '@/lib/three-d/scene';
import type { V3 } from '@/lib/three-d/math';
import { globeSection } from './globe';

export const BEGIA_INTRO = [0, 0.2, 0.4, 0.6, 0.8] as const;
const camera = orbit(-86, 8, 4.8, [0, 0, -0.07], [0, 0]);
const lightPaths = [-0.125, 0, 0.125].map(y => [
  [-0.009, y, 1.43], [-0.009, y, 1.08], [-0.009, y * 0.87, 0.67],
  [-0.009, y * 0.55, 0.42], [-0.009, 0, -0.834],
] as V3[]);
const sources = [
  { color: '#b676df', text: 'Dientzefaloko neuroektodermoa' },
  { color: '#63cec5', text: 'Azaleko ektodermoa' },
] as const;

export const GlobeLesson = poseStage({
  S: BEGIA_INTRO,
  pose: { light: 0, layers: 0, origin: 0 },
  opts: {} as { dim?: { ids: readonly string[]; k: number } | null },
  look: { ...LOOK_V2, refineStill: true },
  fit: {},
  site: { key: 'globe', place: link('trunk', 1, [0, 0, 0], [0, 0, 0]) },
  axes: null,
  caption: 'Eskuineko begi heldua · ardatzean zehar moztuta',
  steps: [
    { cam: camera, to: { layers: 1 }, run: [0.06, 0.68], names: [
      'erretina', { id: 'koroidea', from: 0.26 }, { id: 'esklerotika', from: 0.48 },
    ],
      note: 'Barrutik kanpora: erretina → koroidea → esklerotika' },
    { cam: camera, to: { light: 1 }, dim: ['kornea', 'kristalinoa', 'erretina'],
      names: ['kornea', 'kristalinoa', 'erretina'],
      note: 'Jarraitu argiari, korneatik erretinaraino.' },
    { cam: camera, to: { light: 0 }, dim: ['esklerotika', 'kornea'], names: ['esklerotika', 'kornea'],
      note: 'Aurrealde gardena: kornea. Alboko geruza opakoa: esklerotika.' },
    { cam: camera, to: { origin: 1 }, key: sources, dim: ['kristalinoa', 'erretina', 'nerbio-optikoa'],
      names: ['kristalinoa', 'erretina', 'nerbio-optikoa'],
      note: 'Kristalinoak eta erretinak jatorri desberdinak dituzte.' },
    { cam: camera, to: { origin: 0 }, dim: ['kornea', 'esklerotika', 'koroidea', 'ubea'],
      names: ['kornea', 'esklerotika', 'koroidea'],
      note: 'Gandor neuraleko zelulek hainbat ehunen eraketan parte hartzen dute.' },
  ],
  over: (t, at, pose) => {
    const opacity = 1 - seg(t, 0.38, 0.4);
    return opacity > 0 && pose.light > 0.01 ? <g pointerEvents="none">
      {lightPaths.map((path, i) => <MotionPath key={i} at={at} points={travelled(path, pose.light)} color="#ffe7a4" opacity={opacity} />)}
    </g> : null;
  },
}, (pose) => {
  const globe = globeSection();
  if (pose.origin < 0.5 && pose.layers === 1) return globe;
  return {
    ...globe,
    items: globe.items.map(item => {
      if (pose.layers < 1 && item.id === 'koroidea') return { ...item, show: seg(pose.layers, 0.16, 0.48) };
      if (pose.layers < 1 && item.id === 'esklerotika') return { ...item, show: seg(pose.layers, 0.44, 0.84) };
      if (pose.origin < 0.5) return item;
      if (item.id === 'kristalinoa') return { ...item, color: sources[1].color };
      if (item.id === 'erretina' || item.id === 'nerbio-optikoa') return { ...item, color: sources[0].color };
      return item;
    }),
  };
}, false, 'begia-22');
