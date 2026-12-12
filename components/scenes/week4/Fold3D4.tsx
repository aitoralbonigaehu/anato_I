'use client';

import { orbit, poseStage as poseStage14, type StageSpec } from '@/components/scenes/week14/common';
import type { V3 } from '@/lib/three-d/math';
import { link, type Site } from '@/lib/three-d/place';
import { LOOK_V2 } from '@/lib/three-d/scene';
import { MotionPath } from '@/components/kit/three/MotionPath';
import { seg } from '@/lib/sim/anim';
import { CAUDAL_SHUT, CRANIAL_SHUT, neuralDay, PORE_OPEN } from './neural-clock';
import { foldLocator, LateralEdges } from './fold-locator';
import { V0, vesicleModel, type VesiclePose } from './vesicle-model';
import { brainCaliper, brainSection } from './vesicle-section';
import { FC, FP0, GONE, WHOLE, foldLandmark, foldModel, type FoldOpts, type FoldPose } from './fold-model';

/**
 * Topic 4 in 3D, on one embryo (fold-model.ts): the disc of topic 3 folding into the body, its neural plate closing
 * into the tube, and the three brain vesicles. The stages share the model and its site, so the camera never cuts and
 * the body runs on from one stage to the next.
 */

export const CONT4 = 'laugarren-astea';
const SITE4: Site = { key: 'fold4', place: link('trunk', 1, [0, 0, 0], [0, 0, 0]) };

type Spec = StageSpec<FoldPose, FoldOpts>;

const AXES = {
  up: 'dortsala',
  front: 'kaudala',
  side: 'eskuina',
  sideDir: [1, 0, 0] as V3,
  edges: { up: 'Dortsala (bizkarra)', down: 'Bentrala (sabela)', front: 'Kaudala (buztana)', back: 'Kraneala (burua)', side: 'Eskuina', otherSide: 'Ezkerra' },
};

const cam = (yaw: number, elev: number, dist: number, target: V3 = [0, 0, 0]) => orbit(yaw, elev, dist, target, [0, 0]);

const stage4 = (spec: Spec) => poseStage14<FoldPose, FoldOpts>({ right: [236, 468], look: { ...LOOK_V2, ao: 0.63, aoReach: 0.033, refineStill: true }, fit: false, strictAnchors: true, axes: AXES, site: SITE4, ...spec }, (p, o) => foldModel(p, o), false, CONT4);

const KEY_LAYERS = [
  { color: FC.ecto, text: 'ektodermoa' },
  { color: FC.axial, text: 'mesodermoa' },
  { color: FC.endo, text: 'endodermoa' },
  { color: FC.extra, text: 'enbrioi kanpoko mesodermoa' },
] as const;

// ———————————————————————————— the two folds ————————————————————————————

/** Near half gone: the sagittal section. Both cut at a station: the transverse one. */
const SAG = { near: GONE, far: WHOLE };
const trans = (k: number) => ({ near: k, far: k });

export const S_FOLD = [0, 0.08, 0.3, 0.44, 0.56, 0.66, 0.72, 0.745, 0.8, 0.88] as const;

export function foldTrail(p: FoldPose, cranial: boolean) {
  const start = { ...FP0, ...FOLD.steps[cranial ? 0 : 1].to };
  return Array.from({ length: 11 }, (_, i) => {
    const mix = (key: 'head' | 'tail' | 'lat') => start[key] + (p[key] - start[key]) * i / 10;
    return foldLandmark({ ...p, head: mix('head'), tail: mix('tail'), lat: mix('lat') }, cranial);
  });
}

const FOLD: Spec = {
  S: S_FOLD,
  section: foldLocator,
  over: (t, at, p) => {
    if (t < S_FOLD[1]) return <>
      <LateralEdges at={at} pose={p} from={FP0} intro />
      {[true, false].map((head) => <MotionPath key={String(head)} at={at} color="#ffe7a7"
        points={Array.from({ length: 11 }, (_, i) => foldLandmark({ ...p,
          head: p.head * i / 10, tail: p.tail * i / 10, lat: p.lat * i / 10,
        }, head))} />)}
    </>;
    if (t >= S_FOLD[3] && t < S_FOLD[5]) {
      return <g opacity={seg(t, 0.473, 0.499) * (1 - seg(t, 0.608, 0.65))}>
        <LateralEdges at={at} pose={p} from={{ ...FP0, ...FOLD.steps[2].to }} intro={false} />
      </g>;
    }
    if (t >= S_FOLD[3]) return null;
    const head = t < S_FOLD[2];
    const path = foldTrail(p, head);
    return <MotionPath at={at} points={path} track color={head ? '#ffb68f' : '#ffe294'} />;
  },
  pose: { ...FP0, near: 0, neu: 0.16 },
  opts: {},
  caption: 'Hiru orriko diskoa 3Dn tolesten: ebaki sagitala eta zeharkakoa bloke berean',
  key: KEY_LAYERS,
  keyTitle: 'Geruzak',
  steps: [
    {
      to: { head: 0.3, tail: 0.27, lat: 0.3, neu: 0.3, som: 0.3 },
      run: [0.05, 0.95],
      cam: cam(-44, 26, 6.6, [0, -0.25, 0.05]),
      names: [
        { id: 'tolestura-kraneokaudala', sub: 'burua eta buztana' },
        { id: 'tolestura-laterala', sub: 'alboko ertzak' },
      ],
      note: 'Bi tolespenak batera gertatzen dira. Burua, buztana eta alboko ertzak alde bentralera mugitzen dira.',
    },
    {
      to: { head: 0.66, tail: 0.46, lat: 0.46, neu: 0.6, som: 0.5, ves: 0.2, near: GONE },
      // Expose the heart before following its trajectory.
      cutFirst: 'near',
      run: [0.2, 0.7],
      cam: cam(-86, 4, 3.23, [0, -0.67, -1.27]),
      glide: 0.042,
      dim: ['mintz-bukofaringeoa', 'bihotz-hodia', 'barrunbe-perikardikoa', 'aurreko-hestea'],
      names: [
        { id: 'mintz-bukofaringeoa', from: 0.1 },
        { id: 'bihotz-hodia', sub: 'mintzaren aurretik, haren azpira', from: 0.2 },
        { id: 'barrunbe-perikardikoa', from: 0.3 },
        { id: 'aurreko-hestea', from: 0.55 },
      ],
      note: 'Jarraitu bihotz-hodiari. Buruaren azpira biratzen da, aurreko hestearen alde bentralera.',
    },
    {
      to: { head: 0.72, tail: 0.74, lat: 0.56, neu: 0.72, som: 0.7, ves: 0.3 },
      run: [0.2, 0.85],
      cam: cam(-94, 3, 4.06, [0, -1.05, 1.57]),
      glide: 0.042,
      dim: ['kloaka-mintza', 'alantoidea', 'finkapen-pedikulua', 'atzeko-hestea'],
      names: [
        { id: 'kloaka-mintza', from: 0.1 },
        { id: 'alantoidea', from: 0.25 },
        { id: 'finkapen-pedikulua', from: 0.35 },
        { id: 'atzeko-hestea', from: 0.55 },
      ],
      note: 'Jarraitu kloaka-mintzari. Buztana tolestu ahala, mintza eta finkapen-pedikulua alde bentralera doaz.',
    },
    {
      to: { ...trans(0.02), head: 0.76, tail: 0.78, lat: 0.74, neu: 0.85, som: 0.8 },
      run: [0.05, 0.9],
      cam: cam(-7, 5, 3.55, [0, -0.43, 0]),
      glide: 0.06,
      dim: ['tolestura-laterala', 'paretako-orria', 'errai-orria'],
      names: [
        { id: 'tolestura-laterala', from: 0.3 },
        { id: 'paretako-orria', sub: 'ektodermoarekin', from: 0.45 },
        { id: 'errai-orria', sub: 'endodermoarekin', from: 0.55 },
        { id: 'somitak', small: true, from: 0.65 },
      ],
      note: 'Zeharkako tolespena: alboko ertzak behera eta erdirantz; bi orrien artean, enbrioi barruko zeloma',
    },
    {
      to: { head: 0.9, tail: 0.9, lat: 0.9, neu: 0.95, som: 0.9, ves: 0.5 },
      run: [0.05, 0.85],
      cam: cam(-7, 5, 6.22, [0, -1, 0]),
      glide: 0.06,
      dim: ['hodi-onfalomesenterikoa', 'bitelo-zaku-sekundarioa', 'erdiko-hestea'],
      names: [
        { id: 'erdiko-hestea', text: 'Tarteko hestea', sub: 'erdiko hestea', from: 0.1 },
        { id: 'hodi-onfalomesenterikoa', sub: 'edo hodi bitelinoa', from: 0.35 },
        { id: 'bitelo-zaku-sekundarioa', sub: 'kanpoan geratzen dena', from: 0.5 },
      ],
      note: 'Endodermoa hodi bihurtzen da; tarteko hesteak bitelo zakuarekin lotuta jarraitzen du',
    },
    {
      to: { ...SAG },
      run: [0.02, 0.6],
      cam: cam(-92, 6, 6.6, [0, -0.95, 0.1]),
      glide: 0.06,
      dim: ['finkapen-pedikulua', 'hodi-onfalomesenterikoa'],
      names: [
        { id: 'finkapen-pedikulua', sub: 'orain alde bentralean', from: 0.1 },
        { id: 'hodi-onfalomesenterikoa', small: true, from: 0.5 },
      ],
      // An empty space: its name stands in it (figure 2C).
      marks: [{ p: [0, -1.62, -1.42], text: 'enbrioiaren kanpoko zeloma', dy: 0 }],
      note: 'Finkapen-pedikulua hodi onfalomesenterikoaren ondora iritsi da: zilbor-hestearen hasiera',
    },
    {
      // First the cut slides to a level outside the navel (the amnion steps aside)…
      to: { ...trans(0.36), amn: 0 },
      run: [0, 1],
      cam: cam(-7, 10, 2.64, [0, -0.24, 0.4]),
      glide: 0.025,
      dim: ['tolestura-laterala', 'paretako-orria', 'enbrioi-barruko-zeloma', 'erdiko-hestea'],
      names: [],
      note: 'Maila hau zilborretik kanpo dago: ertzak elkarrengandik gertu',
    },
    {
      // …then the edges meet in it.
      to: { head: 1, tail: 1, lat: 1, neu: 1, som: 1 },
      run: [0.02, 0.6],
      cam: cam(-7, 10, 2.64, [0, -0.24, 0.4]),
      glide: 0.06,
      dim: ['tolestura-laterala', 'paretako-orria', 'enbrioi-barruko-zeloma', 'erdiko-hestea'],
      names: [
        { id: 'tolestura-laterala', text: 'Ertzak elkartuta', sub: 'gorputz-horma bentrala', from: 0.4 },
        { id: 'paretako-orria', from: 0.1 },
        { id: 'enbrioi-barruko-zeloma', from: 0.2 },
        { id: 'erdiko-hestea', text: 'Tarteko hestea', sub: 'erdiko hestea', from: 0.3 },
      ],
      note: 'Zilborretik kanpo, ertzak erdiko lerroan batzen dira: gorputz-horma bentrala itxita',
    },
    {
      to: { ...SAG, ves: 0.8, amn: 1 },
      run: [0.03, 0.75],
      cam: cam(-80, 10, 6.8, [0, -0.85, 0]),
      glide: 0.06,
      dim: ['amnios-barrunbea', 'ektodermoa'],
      names: [
        { id: 'amnios-barrunbea', sub: 'enbrioi osoaren inguruan', from: 0.3 },
        { id: 'ektodermoa', sub: 'kanpoko azala', from: 0.5 },
      ],
      note: 'Amnios barrunbeak enbrioi osoa inguratzen du: likidoan flotatzen geratzen da',
    },
    {
      to: { pits: 1 },
      run: [0.05, 0.6],
      cam: cam(-92, 2, 4.7, [0, -0.55, 0]),
      glide: 0.06,
      dim: ['estomodeoa', 'proktodeoa', 'kloaka', 'mintz-bukofaringeoa', 'kloaka-mintza'],
      names: [
        { id: 'estomodeoa', sub: 'etorkizuneko ahoa', from: 0.15 },
        { id: 'mintz-bukofaringeoa', small: true, from: 0.25 },
        { id: 'proktodeoa', from: 0.4 },
        { id: 'kloaka-mintza', small: true, from: 0.5 },
        { id: 'kloaka', from: 0.55 },
      ],
      note: 'Azaleko ektodermoaren bi sakongune: estomodeoa ahoan, proktodeoa kloaka-mintzaren atzean',
    },
  ],
};

export const Folding3D = stage4(FOLD);

// ———————————————————————————— neurulation ————————————————————————————

const KEY_NEURAL = [
  { color: FC.neural, text: 'ektodermo neurala' },
  { color: FC.ecto, text: 'azaleko ektodermoa' },
  { color: FC.noto, text: 'notokorda' },
  { color: FC.crest, text: 'gandor neurala' },
] as const;

// The last caption contains three poses in one fixed dorsal view. The extra
// pause at the first closure makes it possible to see the caudal opening.
const TAIL_START = 0.962;
export const S_NEUR = [0, 0.12, 0.3, 0.44, 0.62, 0.68, 0.8, 0.9, PORE_OPEN, TAIL_START] as const;
const pores = {
  cam: cam(0, 76, 7.55, [0, -0.1, -0.03]),
  caption: 'Bizkarretik ikusita · bi muturretako zeharkako ebakiak',
  dim: ['neuroporo-kraneala', 'neuroporo-kaudala'],
  names: [
    { id: 'neuroporo-kraneala', text: 'Aurreko neuroporoa', sub: 'kraneala' },
    { id: 'neuroporo-kaudala', text: 'Atzeko neuroporoa', sub: 'kaudala' },
    { id: 'bihotz-goragunea', small: true },
    { id: 'entzumen-plakoda', text: 'Belarri plakoda', small: true },
  ],
};

/** Project the two transverse cuts onto their own local axes. Both halves
 * come from the live mesh, so an arbitrary scrub or rotation preserves the
 * measured distance between each pair of lips. */
function PoreSections({ pts, at, t }: {
  pts: Record<string, V3>;
  at: Parameters<NonNullable<Spec['over']>>[1];
  t: number;
}) {
  if (!pts['pore-cranial-0']) return null;
  return <g pointerEvents="none" opacity={seg(t, 0.911, PORE_OPEN)}>
    <rect x={22} y={376} width={258} height={184} rx={14} fill="#11161b" fillOpacity={0.96} stroke="#ffffff38" />
    <path d="M151 392V544" stroke="#ffffff25" />
    {(['cranial', 'caudal'] as const).map((end, k) => {
      const points = Array.from({ length: 21 }, (_, i) => pts[`pore-${end}-${i}`]);
      const [base] = points;
      const tip = points[20];
      const lip = at(tip), opposite = at([-tip[0], tip[1], tip[2]]);
      const scale = 358;
      const y = (p: V3) => 131 - Math.hypot(p[1] - base[1], p[2] - base[2]) * scale;
      const sealed = t >= (k ? CAUDAL_SHUT : CRANIAL_SHUT);
      const ink = k ? '#94e8dc' : '#ffda80';
      const line = points.map(p => `${p[0] * scale},${y(p)}`).join(' ');
      const gap = Math.max(0, tip[0] * scale);
      return <g key={end}>
        <path d={`M${opposite.x - 16},${opposite.y}L${lip.x + 16},${lip.y}`} stroke={ink} strokeWidth={2} strokeDasharray="4 3" />
        <g transform={`translate(${86 + k * 129} 378)`} textAnchor="middle" fill={ink} fontSize={15} fontWeight={650}>
          <text y={25}>{k ? 'Kaudala' : 'Kraneala'}</text>
          {[-1, 1].map(side => <g key={side} transform={`scale(${side} 1)`} fill="none" strokeLinecap="round">
            <path d={`M52,${y(tip) - 7}L${gap},${y(tip) - 7}`} stroke={FC.ecto} strokeWidth={5} />
            <polyline points={line} stroke={FC.neural} strokeWidth={8} strokeLinejoin="round" />
            <circle cx={gap} cy={y(tip)} r={3.5} fill={ink} />
          </g>)}
          <text y={162} fill="#fff6e7">{sealed ? (k ? '≈28. eguna' : '≈25. eguna')
            : t > (k ? TAIL_START : PORE_OPEN) ? 'Ixten' : 'Irekita'}</text>
        </g>
      </g>;
    })}
  </g>;
}

/** A transverse view through the same tissue as the dorsal view. The gap
 * between the tips is read from the mesh, including during reverse scrubbing. */
function NeckSection({ pts }: { pts: Record<string, V3> }) {
  const floor = pts['neck-section-0'];
  const profile = Array.from({ length: 21 }, (_, i) => pts[`neck-section-${i}`]);
  const y = (p: V3) => 126 - (p[1] - floor[1]) * 380;
  const tip = profile[20], gap = tip[0] * 380;
  const fused = gap < 1;
  return (
    <g transform="translate(22 374)" pointerEvents="none">
      <rect width={250} height={180} rx={14} fill="#11161b" fillOpacity={0.95} stroke="#ffffff38" />
      <g textAnchor="middle" fill="#fff6e7" fontSize={15} fontWeight={600}>
        <text x={125} y={24}>Lepoko zeharkako ebakia</text>
        <text x={125} y={165} fill="#ffdf91">{fused ? 'Hodi neurala itxita' : 'Ildo neurala irekita'}</text>
      </g>
      <g transform="translate(125 0)" strokeLinecap="round" fill="none">
        {[-1, 1].map(side => (
          <g key={side} transform={`scale(${side} 1)`}>
            <path d={`M109 73 Q${(gap + 109) / 2} 74 ${gap} ${y(tip) - 8}`} stroke={FC.ecto} strokeWidth={8} />
            <polyline points={profile.map(p => `${p[0] * 380},${y(p)}`).join(' ')}
              stroke={FC.neural} strokeWidth={12} strokeLinejoin="round" />
            <circle cx={gap} cy={y(tip)} r={5} fill="#ffdf91" />
          </g>
        ))}
      </g>
    </g>
  );
}

const NEUR: Spec = {
  S: S_NEUR,
  pose: { ...FP0, head: 0.06, tail: 0.06, lat: 0.06, neu: 0, near: 0.3, far: 0.3, amn: 0.26 },
  opts: { plate: true },
  arrive: 'Denboran atzera: diskoa oraindik ia laua da. Orain, haren bizkarrari begira',
  caption: 'Enbrioia bizkarretik eta zeharka moztuta, amniosa ertzean moztuta',
  key: KEY_NEURAL,
  keyTitle: 'Ektodermoa',
  left: [120, 350],
  over: (t, at, _pose, pts) => {
    if (t >= S_NEUR[7]) return <PoreSections pts={pts} at={at} t={t} />;
    // Trace only one half so the other side remains available for comparison.
    if (t >= S_NEUR[6] && t < S_NEUR[7]) {
      return ['dorsal', 'ventral'].map(branch => (
        <MotionPath key={branch} at={at} color="#9bfff1"
          points={Array.from({ length: 11 }, (_, i) => pts[`crest-${branch}-${i}`])}
          opacity={seg(t, 0.8, 0.822)} />
      ));
    }
    if (t < 0.2 || t >= S_NEUR[4] || !pts['neck-section-0']) return null;
    const opacity = seg(t, 0.2, 0.24) * (1 - seg(t, 0.59, 0.62));
    const neck = at(pts['neck-section-0']);
    const axis = at([0.38, pts['neck-section-0'][1], pts['neck-section-0'][2]]);
    return (
      <g opacity={opacity} pointerEvents="none">
        <NeckSection pts={pts} />
        <path d={`M${2 * neck.x - axis.x} ${2 * neck.y - axis.y} L${axis.x} ${axis.y}`}
          stroke="#ffdf91" strokeWidth={2} strokeDasharray="5 5" />
        {pts['fusion-neck'] && ['fusion-head', 'fusion-tail'].map(end =>
          <MotionPath key={end} at={at} points={[pts['fusion-neck'], pts[end]]} color="#ffdf91" />)}
        {pts['fusion-neck'] && <circle cx={neck.x} cy={neck.y} r={4.5} fill="#ffdf91" stroke="#291d2c" strokeWidth={2} />}
      </g>
    );
  },
  steps: [
    {
      to: { ind: 0.98 },
      run: [0.1, 1],
      cam: cam(-6, 17, 2.33, [0, 0.08, 0.3]),
      dim: ['notokorda', 'plaka-neurala'],
      names: [
        { id: 'notokorda', sub: 'seinaleak gorantz' },
        { id: 'plaka-neurala', sub: 'ektodermoa loditzen', from: 0.35 },
      ],
      note: 'Indukzioa: notokordak gaineko ektodermoari seinaleak bidali, eta plaka neurala sortzen da',
    },
    {
      to: { neu: 0.24, head: 0.12, tail: 0.1, lat: 0.1, som: 0.25 },
      run: [0.08, 0.85],
      cam: cam(-8, 50, 4.9, [0, 0.1, -0.1]),
      glide: 0.05,
      dim: ['ildo-neurala', 'plaka-neurala'],
      names: [
        { id: 'ildo-neurala', sub: 'erdiko lerroan', from: 0.3 },
        { id: 'plaka-neurala', small: true },
        { id: 'amnios-barrunbea', text: 'Amnios moztua', small: true, from: 0.5 },
      ],
      note: 'Plakaren erdia sakondu egiten da, buruan zabalago: ildo neurala',
    },
    {
      to: { neu: 0.42, head: 0.2, tail: 0.16, lat: 0.18, som: 0.4, near: WHOLE, far: WHOLE },
      run: [0.08, 0.85],
      cam: cam(-10, 52, 5.7, [0, 0.12, 0.05]),
      glide: 0.05,
      dim: ['tolesdura-neuralak', 'ildo-neurala'],
      names: [
        { id: 'tolesdura-neuralak', sub: 'edo tolespen neurala', from: 0.3 },
        { id: 'ildo-neurala', small: true, from: 0.4 },
      ],
      note: 'Bi ertzak altxatu eta elkarrengana hurbiltzen dira: tolesdura neuralak',
    },
    {
      to: { neu: 0.76, head: 0.3, tail: 0.24, lat: 0.28, som: 0.7 },
      run: [0.08, 0.92],
      cam: cam(-4, 74, 8.6, [0, 0.05, 0]),
      glide: 0.05,
      dim: ['hodi-neurala', 'tolesdura-neuralak', 'neuroporo-kraneala', 'neuroporo-kaudala'],
      names: [
        { id: 'hodi-neurala', from: 0.45 },
        { id: 'somitak', small: true, from: 0.3 },
      ],
      note: 'Fusioa lepoan hasi eta bi norabidetan zabaltzen da, kremailera bat bezala',
    },
    {
      to: { near: 0.0, far: 0.0, crest: 0.3 },
      run: [0.02, 0.6],
      cam: cam(-3, 8, 1.23, [0, 0.025, 0.0]),
      glide: 0.03,
      dim: ['gandor-neurala'],
      names: [
        { id: 'gandor-neurala', sub: 'ertzetatik askatuta', from: 0.1 },
        { id: 'hodi-neurala', small: true, from: 0.5 },
      ],
      note: 'Fusio-lekuan, ertzetako zelulak ektodermotik askatzen dira: gandor neurala',
    },
    {
      to: { neu: 0.82, crest: 0.42 },
      run: [0.05, 0.6],
      cam: cam(-6, 13, 1.33, [0, 0.025, 0]),
      glide: 0.05,
      dim: ['hodi-neurala', 'azaleko-ektodermoa'],
      names: [
        { id: 'hodi-neurala', sub: 'itxita', from: 0.1 },
        { id: 'azaleko-ektodermoa', sub: 'gainean, jarraitua', from: 0.3 },
        { id: 'notokorda', small: true, from: 0.45 },
      ],
      note: 'Maila honetan hodia itxita dago eta azaleko ektodermoak estaltzen du',
    },
    {
      to: { crest: 1, lat: 0.34 },
      run: [0.22, 0.87],
      cam: cam(-3, 8, 1.32, [0, 0, 0.0]),
      glide: 0.05,
      dim: ['gandor-neurala'],
      names: [
        { id: 'gandor-neurala', sub: 'alboetara eta beherantz', from: 0.2 },
        { id: 'somitak', small: true, from: 0.4 },
        { id: 'azaleko-ektodermoa', small: true, from: 0.5 },
      ],
      note: 'Bi bide: azaleko ektodermoaren azpitik edo hodiaren eta somiten artetik',
    },
    {
      ...pores,
      to: { near: WHOLE, far: WHOLE, neu: 0.86, som: 1, head: 0.36, tail: 0.3, glass: 0.45 },
      run: [0, 0.72],
      study: [PORE_OPEN, CAUDAL_SHUT],
      glide: 0.01,
      names: pores.names.map(n => ({ ...n, from: 0.5 })),
      note: 'Bi muturrak amnios barrunbera irekita: neuroporoak',
    },
    {
      ...pores,
      to: { neu: 0.95 },
      run: [0, (CRANIAL_SHUT - PORE_OPEN) / (TAIL_START - PORE_OPEN)],
      note: 'Aurreko neuroporoa ixten da lehenik. Atzekoa irekita dago oraindik.',
    },
    {
      ...pores,
      to: { neu: 1 },
      run: [0, (CAUDAL_SHUT - TAIL_START) / (1 - TAIL_START)],
      note: 'Atzekoa ere ixtean, hodiak ez du amnios barrunbearekin komunikaziorik.',
    },
  ],
};

export const Neurulation3D = Object.assign(stage4(NEUR), { modelDay: neuralDay });

// ———————————————————————————— the brain vesicles ————————————————————————————

export const S_VES = [0, 0.08, 0.24, 0.4, 0.58, 0.75] as const;

const VES: StageSpec<VesiclePose,FoldOpts> = {
  S: S_VES,
  pose: V0,
  right: [221,465],
  strictAnchors: true,
  site: { key: 'vesicles4', place: SITE4.place },
  axes: AXES,
  look: {...LOOK_V2,ao:0.61,aoReach:0.032,refineStill:true},
  fit: false,
  over: brainCaliper,
  section: brainSection,
  opts: {},
  arrive: 'Enbrioia tolestuta eta hodi neurala itxita: azala garden, hodia barruan',
  caption: 'Hodi neurala · alde zefalikotik kaudalera',
  steps: [
    {
      to: { clear: 0.36, pro: 0.15, mes: 0.15, rhomb: 0.15 },
      run: [0, 1],
      cam: cam(-75, 12, 4.52, [0, -0.5, -0.02]),
      names: [{ id: 'hodi-neurala', p: 'ornomuina' }],
      note: 'Hodi neural osoa enbrioiaren barruan; alde zefalikoa zabaltzen hasten da',
    },
    {
      to: { pro: 1, clear: 0.68 },
      run: [0, 0.75],
      cam: cam(-71, 6, 2.84, [0, -0.731, -1.044]),
      glide: 0.05,
      dim: ['prosentzefaloa'],
      names: [{ id: 'prosentzefaloa', sub: 'aurreko entzefaloa', from: 0.1 }],
      note: 'Prosentzefaloa: zabalkuntzarik zefalikoena',
    },
    {
      to: { mes: 1 },
      run: [0,0.75],
      cam: cam(-82, 9, 2.92, [0, -0.69, -1.05]),
      glide: 0.05,
      dim: ['mesentzefaloa'],
      names: [{ id: 'mesentzefaloa', sub: 'erdiko entzefaloa', from: 0.05 }, { id: 'prosentzefaloa', small: true }],
      note: 'Mesentzefaloa: prosentzefaloaren eta erronbentzefaloaren artean',
    },
    {
      to: { rhomb: 1 },
      run: [0,0.72],
      cam: cam(-101, 10, 3.31, [0, -0.593, -1.012]),
      glide: 0.05,
      dim: ['erronbentzefaloa'],
      names: [{ id: 'erronbentzefaloa', sub: 'atzeko entzefaloa', from: 0.05 }, { id: 'mesentzefaloa', small: true }, { id: 'prosentzefaloa', small: true }],
      note: 'Erronbentzefaloa: ornomuinarekin jarraia',
    },
    {
      to: { open:1, clear:1 },
      run: [0,0.335],
      cam: cam(-90, 2, 3.34, [0,-0.577,-0.978]),
      glide: 0.05,
      dim: ['prosentzefaloa', 'mesentzefaloa', 'erronbentzefaloa'],
      names: [{ id: 'prosentzefaloa' }, { id: 'mesentzefaloa' }, { id: 'erronbentzefaloa' }],
      note: 'Ebakian, jarraitu hiru zabalkuntzei. Hodi bakarra da eta ornomuinarekin jarraitzen du.',
    },
    {
      // The body to the right of the names' column, also on an upright tablet.
      cam: cam(-86, 4, 5.19, [0, -0.56, -0.325]),
      glide: 0.05,
      dim: ['ornomuina'],
      names: [{ id: 'ornomuina', sub: 'askoz estuagoa' }, { id: 'prosentzefaloa', small: true }, { id: 'mesentzefaloa', small: true }, { id: 'erronbentzefaloa', small: true }],
      note: 'Gainerako hodi neurala askoz estuagoa da: ornomuina izango da',
    },
  ],
};

export const Vesicles3D = poseStage14(VES,(p)=>vesicleModel(p),false,CONT4);
