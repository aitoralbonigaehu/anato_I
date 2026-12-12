'use client';

import { poseStage, type StageSpec } from '@/components/scenes/week14/common';
import { MotionPath } from '@/components/kit/three/MotionPath';
import type { At3 } from '@/components/kit/three/Stage3D';
import type { V3 } from '@/lib/three-d/math';
import { link, type Site } from '@/lib/three-d/place';
import { KEYC } from './Coelom3D';
import { COMMON7, CONT7, cam7 as cam } from './Trunk3D';
import { CUT7, DEEP7 } from './coelom-model';
import { PC, PE0, ROOM7, colonFixation, peritoneumModel, type PeritoPose } from './peritoneum-model';
import { TYPES } from './timing';
import { TC, lerp, ss, type TrunkOpts } from './trunk-model';

/**
 * The peritoneal cavity (notes 2.1) in the trunk's lower room, cut across and seen from above like stage 1's slice and
 * the thorax of the next stage. It opens on the notes' figure A → C and keeps that one picture to the end: the broad
 * link thins into the mesentery, the lining gets its two names, and the organs take their three places in it.
 */

type Spec = StageSpec<PeritoPose, TrunkOpts>;
export const S_PERITO = [0, 0.1496, 0.2904, 0.4224, 0.5456, 0.6688, 0.792, TYPES.at] as const;

const above = (yaw = 0, elev = 63, dist = 3.75, target: V3 = [0, -0.5, 0.02]) => cam(yaw, elev, dist, target);
const K = {
  parietal: { color: PC.parietal, text: 'paretako peritoneoa' },
  visceral: { color: PC.visceral, text: 'errai peritoneoa' },
  mesentery: { color: TC.mesentery, text: 'mesenterioa' },
  cavity: { color: TC.perito, text: 'peritoneo barrunbea' },
  inside: { color: PC.inside, text: 'barrukoak' },
  outside: { color: PC.outside, text: 'kanpokoak' },
  behind: { color: PC.behind, text: 'atzekoak' },
};

/**
 * The trunk's own frame, as a section of it: coming from the whole trunk, that fades where it stands and the plane it is
 * cut at glows, instead of its pose running on into a flat disc (the hair's shift is what makes it another model).
 */
const SITE: Site = { key: 'abdomena7', place: link('trunk', 1, [0, 0, 0], [0, 0.0001, 0]), cut: [{ center: [0, CUT7, 0.06], a: [1.12, 0, 0], b: [0, 0, 1.04] }] };

/**
 * Steps 1 and 2 each do several things one after the other in one run: the sides fold and then meet; the link thins,
 * then what lies round the embryo goes, then the room deepens into the abdomen's. Same ends, staggered on the way.
 */
export function staged(p: PeritoPose): PeritoPose {
  const u = 1 - p.slice;
  return {
    ...p,
    fold: 0.9 * ss(0, 0.8, p.fold / 0.9),
    shut: ss(0.72, 1, p.shut),
    broad: p.slice < 1 ? 1 - ss(0, 0.4, u) : p.broad,
    slice: 1 - ss(0.42, 0.7, u),
    abd: ss(0.62, 1, p.abd),
    // The layers take their names before the line runs along them.
    named: ss(0, 0.12, p.named),
    bb: lerp(CUT7 - DEEP7, ROOM7.bb, ss(0.62, 1, p.abd)),
    bf: lerp(CUT7 - DEEP7, ROOM7.bf, ss(0.62, 1, p.abd)),
  };
}

/** Fade the initial suspension in as it vacates that space. The contact line
 * disappears with the two apposed layers, leaving the central mesentery intact. */
function Fixation({ at, pose }: { at: At3; pose: PeritoPose }) {
  const { fuse, tb } = pose;
  const path = (points: V3[]) => 'M' + points.map((p) => {
    const { x, y } = at(p);
    return `${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join('L');
  const contact = ss(0.54, 0.67, fuse) * (1 - ss(0.72, 0.84, fuse));
  return (
    <g pointerEvents="none" fill="none" opacity={ss(0.09, 0.36, fuse)}>
      {([-1, 1] as const).map((side) => {
        const trace = colonFixation(fuse, tb, side);
        const suspension = path([trace.root, trace.path[0]]);
        return (
          <g key={side}>
            <path d={suspension} stroke="#fff0bd" strokeDasharray="4 4" strokeWidth={2} opacity={0.65} />
            <path d={path(trace.outline) + 'Z'} stroke="#ffe0a2" strokeWidth={2} fill={PC.colon} fillOpacity={0.18} />
            <MotionPath at={at} points={trace.path} color="#ffca72" />
            {contact > 0 && <path d={path(trace.contact)} stroke="#fff8b6" strokeWidth={4} strokeLinecap="round" opacity={contact} />}
          </g>
        );
      })}
    </g>
  );
}

export const PERITO: Spec = {
  ...COMMON7,
  site: SITE,
  arrive: 'Enborra maila honetan zeharka moztuta: 1. etapako xerra, hasieratik',
  S: S_PERITO,
  pose: { ...PE0, broad: 1 },
  opts: {},
  caption: 'Abdomena 3Dn, zeharka moztuta eta goitik ikusita (dortsala goian)',
  keyTitle: 'Peritoneoa',
  key: [K.parietal, K.visceral, K.mesentery],
  over: (t, at, pose) => t >= S_PERITO[5] && t < S_PERITO[6] ? <Fixation at={at} pose={pose} /> : null,
  steps: [
    {
      to: { fold: 0.9, shut: 1 },
      run: [0.05, 0.72],
      cam: cam(0, 62, 4.9, [0, -0.5, -0.02]),
      caption: 'Apunteetako irudia (A → C), 1. etapako mozketa bera: goitik, dortsala goian',
      keyTitle: 'Orriak',
      key: [KEYC.visceral, KEYC.endo, KEYC.coelom],
      names: [
        { id: 'errai-orria', sub: 'hestearen inguruan', from: 0.35 },
        { id: 'erdiko-hestea', from: 0.55 },
        { id: 'mesenterio-dortsala', text: 'Lotura zabala', sub: 'mesenkimaz osatua', from: 0.6 },
        { id: 'enbrioi-barruko-zeloma', small: true, from: 0.75 },
      ],
      note: 'Tolestean, errai orriak hestea inguratzen du; atzeko paretari lotura zabal batek eusten dio',
    },
    {
      to: { broad: 0, slice: 0, abd: 1, two: 1, bb: ROOM7.bb, bf: ROOM7.bf },
      run: [0.04, 0.9],
      cam: above(0, 62, 4),
      names: [{ id: 'mesenterio-dortsala', sub: 'bi orriko lotura', from: 0.25 }, { id: 'erdiko-hestea', small: true }, { id: 'peritoneo-barrunbea', small: true, from: 0.85 }],
      note: 'Lotura mehetu egiten da: hestea bi orriko mesenteriotik zintzilik, peritoneo barrunbean',
      keyTitle: 'Barrunbea',
      key: [K.mesentery, K.cavity],
    },
    {
      to: { named: 1, trace: 1, glow: 1 },
      run: [0.02, 0.75],
      cam: above(-12, 58, 3.6),
      names: [
        { id: 'paretako-peritoneoa', sub: 'barrunbearen pareta', from: 0.08 },
        { id: 'errai-peritoneoa', sub: 'hestearen inguruan', from: 0.4 },
        { id: 'mesenterio-dortsala', sub: 'bien arteko lotura', from: 0.5 },
        { id: 'erdiko-hestea', small: true },
      ],
      note: 'Orri bakarra da: paretatik mesenteriora, hestea inguratu eta berriz paretara',
    },
    {
      to: { colon: 1, glow: 0 },
      run: [0.03, 0.6],
      cam: above(0, 60, 3.6),
      names: [
        { id: 'peritoneo-barruko-egiturak', sub: 'errai peritoneoz inguratuta' },
        { id: 'goranzko-kolona', from: 0.35 },
        { id: 'beheranzko-kolona', from: 0.45 },
        { id: 'erdiko-hestea', small: true },
        { id: 'peritoneo-barrunbea', small: true },
      ],
      note: 'Hestetik sortutakoak barrunbean daude, bakoitza bere mesenteriotik zintzilik',
    },
    {
      to: { bare: 1 },
      run: [0.04, 0.5],
      cam: above(-22, 54, 4.2, [0, -0.5, 0]),
      names: [
        { id: 'peritoneo-kanpoko-egiturak', p: 'peritoneo-kanpoko-egiturak', sub: 'barrunbearen atzean, mesenteriorik gabe' },
        { id: 'giltzurruna', sub: 'bitarteko mesodermotik', from: 0.3 },
        { id: 'aorta', from: 0.45 },
        { id: 'beheko-kaba-zaina', from: 0.55 },
        { id: 'paretako-peritoneoa', p: 'paretako-atzean', small: true, from: 0.3 },
      ],
      note: 'Paretako peritoneoaren (lerro berdearen) atzean, atzeko paretako ehunean: giltzurrunak eta hodiak',
    },
    {
      to: { bare: 0, fuse: 1 },
      run: [0.04, 0.86],
      cam: above(0, 66, 3.75, [0, -0.48, 0.04]),
      names: [
        { id: 'peritoneo-atzeko-egiturak', sub: 'barrukoak ziren', from: 0.62 },
        { id: 'goranzko-kolona' },
        { id: 'beheranzko-kolona' },
        { id: 'paretako-peritoneoa', small: true },
        { id: 'errai-peritoneoa', small: true },
      ],
      note: 'Kolonen mesenterioa paretako peritoneoarekin fusionatu eta desagertu egiten da',
    },
    {
      to: { fill: 1, glow: 1 },
      run: [0.05, 0.6],
      cam: above(0, 66, 4),
      key: [K.cavity],
      names: [
        { id: 'peritoneo-barrunbea', sub: 'ez du abdomen osoa betetzen' },
        { id: 'peritoneo-kanpoko-egiturak', from: 0.4 },
        { id: 'peritoneo-atzeko-egiturak', from: 0.55 },
      ],
      note: 'Berdez, peritoneo barrunbea: organo batzuk haren atzean geratzen dira',
    },
    {
      to: { fill: 0, kinds: 1, glow: 0 },
      run: [0.02, 0.35],
      cam: above(0, 60, 3.95),
      keyTitle: 'Hiru motak',
      key: [K.inside, K.outside, K.behind],
      names: [
        { id: 'peritoneo-barruko-egiturak', sub: 'mesenteriotik zintzilik', from: 0.05 },
        { id: 'peritoneo-kanpoko-egiturak', sub: 'mesenteriorik inoiz ez', from: 0.2 },
        { id: 'peritoneo-atzeko-egiturak', sub: 'mesenterioa paretari fusionatuta', from: 0.35 },
        { id: 'erdiko-hestea', small: true, from: 0.45 },
        { id: 'giltzurruna', small: true, from: 0.45 },
        { id: 'beheranzko-kolona', small: true, from: 0.45 },
        { id: 'mesenterio-dortsala', small: true, from: 0.45 },
      ],
      note: 'Galdera bakarra: mesenterioa izan du?',
    },
  ],
};

export const Peritoneum3D = poseStage<PeritoPose, TrunkOpts>(PERITO, (p, o) => peritoneumModel(staged(p), o), false, CONT7);
