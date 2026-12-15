'use client';

import type { At3 } from '@/components/kit/three/Stage3D';
import { MotionPath, travelled } from '@/components/kit/three/MotionPath';
import { seg } from '@/lib/sim/anim';
import { orbit, poseStage, type StageSpec } from '@/components/scenes/week14/common';
import type { V3 } from '@/lib/three-d/math';
import { link, type Site } from '@/lib/three-d/place';
import { LOOK_V2 } from '@/lib/three-d/scene';
import { FA, FV } from './placentaSection';
import { PC, PL0, chorionicFlow, maternalVessels, placentaModel, thick, type PlacentaOpts, type PlacentaPose } from './placenta-model';

/**
 * Topic 6, the term placenta in 3D: it comes off the wall of the womb, shows its size, and turns from the fetal face
 * to the maternal one (the two drawings of the notes' figure are the two sides of this one disc). Then back on the
 * wall, for the arteries and veins that reach it and for the share of the womb it takes up.
 */

const SITE6: Site = { key: 'placenta6', place: link('trunk', 1, [0, 0, 0], [0, 0, 0]) };
const cam = (yaw: number, elev: number, dist: number, target: V3 = [0, 0, 0]) => orbit(yaw, elev, dist, target, [0, 0]);

type Spec = StageSpec<PlacentaPose, PlacentaOpts>;

export const S_TERM = [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.68] as const;

/** The size of the disc, measured on what is on screen: its width under it, its thickness beside it. */
function Sizes({ t, at, flat }: { t: number; at: At3; flat: number }) {
  const show = flat * Math.max(0, Math.min(1, (t - 0.115) / 0.012, (0.205 - t) / 0.012));
  if (show <= 0.02) return null;
  const rim = Array.from({ length: 48 }, (_, i) => at([1.07 * Math.cos((i * Math.PI) / 24), 0, 1.07 * Math.sin((i * Math.PI) / 24)]));
  const x0 = Math.min(...rim.map((q) => q.x)), x1 = Math.max(...rim.map((q) => q.x)), y = Math.max(...rim.map((q) => q.y)) + 34;
  const a = at([0, thick(0), 0]).y, b = at([0, -0.08, 0]).y, x = x0 - 22;
  const line = { stroke: '#fde68a', strokeWidth: 1.6, fill: 'none', strokeLinecap: 'round' as const };
  return (
    <g pointerEvents="none" opacity={show}>
      <path {...line} d={`M${x0} ${y - 6}v12M${x0} ${y}H${x1}M${x1} ${y - 6}v12`} />
      <text x={(x0 + x1) / 2} y={y + 20} textAnchor="middle" className="note note-accent" style={{ fontSize: 14, fontWeight: 600 }}>15–20 cm</text>
      {b - a > 14 && (
        <>
          <path {...line} d={`M${x - 6} ${a}h12M${x} ${a}V${b}M${x - 6} ${b}h12`} />
          <text x={x - 12} y={(a + b) / 2 + 5} textAnchor="end" className="note note-accent" style={{ fontSize: 14, fontWeight: 600 }}>3–4 cm</text>
        </>
      )}
    </g>
  );
}

const OFF = { att: 0, ute: 0, glass: 0, art: 0 };
const MATERNAL = {
  keyTitle: 'Amaren odola',
  key: [
    { color: PC.artery, text: 'arteriak → karena' },
    { color: PC.vein, text: 'zainak → ama' },
  ],
};

function BloodFlow({ t, at }: { t: number; at: At3 }) {
  if (t >= 0.22 && t < 0.3) {
    return (
      <g opacity={1 - seg(t, 0.29, 0.3)} pointerEvents="none">
        <MotionPath at={at} points={travelled(chorionicFlow.outward, seg(t, 0.22, 0.247))} color="#b9f4ff" />
        <MotionPath at={at} points={travelled(chorionicFlow.inward, seg(t, 0.247, 0.274))} color="#ffcf9c" />
      </g>
    );
  }
  if (t <= 0.45 || t >= 0.6) return null;
  const { arteryPath, veinPath } = maternalVessels();
  const back = seg(t, 0.515, 0.57);
  return (
    <g opacity={1 - seg(t, 0.595, 0.6)} pointerEvents="none">
      <MotionPath at={at} points={travelled(arteryPath, seg(t, 0.45, 0.474))} color="#ffcf9c" />
      <MotionPath at={at} points={travelled(veinPath, back)} color="#b9f4ff" />
    </g>
  );
}

const TERM: Spec = {
  S: S_TERM,
  pose: { ...PL0 },
  opts: {},
  caption: 'Bukaerako karena 3Dn: umetokiaren paretan, askatuta eta bi aurpegietatik',
  key: [
    { color: FV, text: 'zaina: oxigenatua' },
    { color: FA, text: 'arteriak: desoxigenatua' },
  ],
  keyTitle: 'Fetuaren odola',
  over: (t, at, pose) => <><Sizes t={t} at={at} flat={1 - pose.att} /><BloodFlow t={t} at={at} /></>,
  steps: [
    {
      to: { att: 0, ute: 0 },
      run: [0.4, 0.95],
      cam: cam(0, 79, 6.1, [0, 0.8, 0.24]),
      names: [{ id: 'karena-aterminoa', sub: 'umetokiaren paretatik askatzen' }],
      note: 'Erditzean karena paretatik askatzen da; ordu erdi inguru geroago kanporatzen da',
    },
    {
      to: OFF,
      run: [0, 0.1],
      cam: cam(14, 14, 5, [0, 0.42, 0]),
      names: [{ id: 'karena-aterminoa', sub: 'diskoa, 500–600 g' }],
      note: '15–20 cm zabal, 3–4 cm lodi, 500–600 g',
    },
    {
      to: OFF,
      cam: cam(10, 54, 4.5, [0.05, 0.38, 0]),
      dim: ['fetuaren-aurpegia'],
      key: [{ color: FA, text: 'arteriak → karena' }, { color: FV, text: 'zaina → fetua' }],
      names: [
        { id: 'korion-plaka', text: 'Orri korionikoa', sub: 'korion plaka' },
        { id: 'korioneko-odol-hodiak', from: 0.2 },
        { id: 'zilborrestea', from: 0.35 },
        { id: 'amniosa', sub: 'ertza altxatuta', from: 0.55 },
      ],
      note: 'Fetuaren aurpegian odol-hodiak orri korionikoan adarkatzen dira',
    },
    {
      to: OFF,
      cam: cam(10, -56, 4.75, [0, 0.2, 0]),
      glide: 0.05,
      dim: ['amaren-aurpegia'],
      key: [],
      names: [
        { id: 'kotiledoiak', sub: '16–20', from: 0.35 },
        { id: 'dezidua-basala', sub: 'kotiledoien inguruan', from: 0.5 },
      ],
      marks: [{ p: 'erauzia', text: 'dezidua basala erauzia', dy: 46 }],
      note: 'AMAREN AURPEGIA: disko beraren beste aldea, kotiledoiak dezidua basalez inguratuta',
    },
    {
      ...MATERNAL,
      to: { att: 1, ute: 1, glass: 1, art: 1 },
      run: [0.02, 0.5],
      cam: cam(12, -26, 4.8, [0, 0.45, 0]),
      glide: 0.05,
      dim: ['arteria-espiralak', 'kotiledoiak'],
      names: [{ id: 'arteria-espiralak', sub: '80–100, kiribilak eta estuak', from: 0.4 }],
      note: 'Berriz paretan (gardena): arteria espiralek zeharkatu eta presio handiz isurtzen dute odola',
    },
    {
      ...MATERNAL,
      to: { att: 1, ute: 1, glass: 1, art: 1 },
      cam: cam(12, -26, 4.8, [0, 0.45, 0]),
      dim: ['endometrio-zainak', 'kotiledoiak'],
      names: [
        { id: 'endometrio-zainak', sub: 'odola amarengana itzultzen dute' },
        { id: 'arteria-espiralak', small: true },
      ],
      note: '150–200 ml odol, minutuko 3–4 aldiz berrituta',
    },
    {
      to: { att: 1, ute: 1, glass: 0, art: 0 },
      run: [0.02, 0.5],
      cam: cam(0, 79, 6.1, [0, 0.8, 0.24]),
      glide: 0.04,
      names: [{ id: 'karena', sub: '%20–30' }],
      marks: [{ p: 'umetokia', text: 'umetokiaren pareta' }],
      note: 'Karenak umetokiaren barne-azaleraren %20–30 hartzen du',
    },
    {
      to: { att: 1, ute: 1, glass: 0, art: 0 },
      cam: cam(8, 76, 4.6, [0, 0.5, 0.05]),
      glide: 0.04,
      names: [
        { id: 'karena', sub: 'ama eta fetuaren arteko elkartrukea' },
        { id: 'zilborrestea', sub: 'fetura', from: 0.1 },
        { id: 'korioneko-odol-hodiak', from: 0.2 },
      ],
      note: 'Trukatutakoa odol-hodi korionikoetatik eta zilbor-hestetik doa fetura, eta alderantziz',
    },
  ],
};

export const Placenta3D = poseStage<PlacentaPose, PlacentaOpts>({ right: [236, 468], look: LOOK_V2, fit: false, strictAnchors: true, axes: null, site: SITE6, ...TERM }, (p, o) => placentaModel(p, o), false, 'karena-aterminoa-3d');
