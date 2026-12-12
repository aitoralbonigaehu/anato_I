'use client';

import type { SceneProps } from '@/components/kit';
import { Loading3D, type At3 } from '@/components/kit/three/Stage3D';
import { orbit, poseAt, poseStage, type StageSpec } from '@/components/scenes/week14/common';
import type { V3 } from '@/lib/three-d/math';
import { useGeoReady } from '@/lib/three-d/offthread';
import { link, type Site } from '@/lib/three-d/place';
import { LOOK_V2 } from '@/lib/three-d/scene';
import { AXES5 } from './Embryo28x3D';
import { FETUS3, FP0, ROW, fetusModel, fetusRow, type FetusOpts, type FetusPose3, type RowPose } from './fetus-model';
import { LEN_TEXT, WT_TEXT, fmtWeight, interp } from './growth';

/**
 * Topic 5, the fetal period in 3D: one fetus from week 9 to birth, through three stages. Inside each stage it keeps
 * one scale (the notes' table gives its length every week), so it is seen to grow; a new stage starts with the fetus
 * as large as the last one left it and the camera draws back to the new scale.
 */

const SITE: Site = { key: 'fetus5', place: link('trunk', 1, [0, 0, 0], [0, 0, 0]) };
/** 90 = from the fetus's left, the face on the viewer's left (as the embryo before it). */
const cam = (yaw: number, elev: number, dist: number, target: V3 = [0, 0, 0]) => orbit(yaw, elev, dist, target, [0, 0]);

interface Pose extends Omit<FetusPose3, 'size' | 'kick' | 'arm' | 'act'> {
  /** The length (cm) that fills the view in this stage. */
  full: number;
  /** Movements made so far: each whole number is one kick. */
  moves: number;
}
type Spec = StageSpec<Pose, FetusOpts>;

/** The read-outs follow the whole week shown, so the numbers always agree with it. */
const cmAt = (week: number) => interp(LEN_TEXT, week);
const posed = ({ full, moves, ...p }: Pose): FetusPose3 => ({ ...p, act: moves > 0.001, size: cmAt(p.week) / full, kick: Math.sin(Math.PI * moves) ** 2, arm: 0.75 * Math.sin(2 * Math.PI * moves) ** 2 });
const P0: Pose = { week: FP0.week, glass: 0, hernia: 1, rule: 0, full: 8, moves: 0 };

function Over({ at, pose, pts }: { at: At3; pose: Pose; pts: Record<string, V3> }) {
  const wk = Math.round(pose.week), [v, u] = fmtWeight(interp(WT_TEXT, wk));
  const measures = [
    { name: 'Luzera zefalokaudala', value: Math.round(cmAt(wk)) + ' cm', rate: cmAt(pose.week) / cmAt(38), color: '#78d6ed' },
    { name: 'Pisua', value: v + u, rate: interp(WT_TEXT, pose.week) / interp(WT_TEXT, 38), color: '#ffc080' },
  ];
  const m = at(pts['luzera-zefalokaudala']), top = at([0, pts.erpina[1], pts.bizkarra[2]]);
  return (
    <>
      <g pointerEvents="none" transform="translate(10 424) scale(.94)" style={{ fontVariantNumeric: 'tabular-nums' }}>
        <rect width="266" height="158" rx="14" fill="#141620" fillOpacity=".94" stroke="#4b4650" />
        <text x="15" y="29" fill="#fff" fontSize="21" fontWeight="650">{wk}. astea</text>
        {measures.map(({ name, value, rate, color }, i) => <g key={name} transform={`translate(15 ${55 + 42 * i})`}>
          <text fill="#edf0f7" fontSize="15">{name}</text>
          <text x="236" textAnchor="end" fill={color} fontSize="17" fontWeight="650">{value}</text>
          <rect y="9" width="236" height="7" rx="3.5" fill="#41414d"/>
          <rect y="9" width={236 * rate} height="7" rx="3.5" fill={color}/>
        </g>)}
        <text x="15" y="141" fill="#c6c6d3" fontSize="13">Barra osoa = 38. asteko balioa</text>
      </g>
      {pose.rule > 0.02 && (
        <text x={m.x + 14} y={(m.y + top.y) / 2} opacity={pose.rule} className="note note-accent" pointerEvents="none" style={{ fontSize: 17, fontWeight: 600 }}>{Math.round(cmAt(wk))} cm</text>
      )}
    </>
  );
}

const shared = {
  opts: {},
  // The left names end above the weight and the age.
  section: () => ({ show: 1, node: null, left: [130, 397] as [number, number] }),
  over: (_t: number, at: At3, pose: Pose, pts: Record<string, V3>) => <Over at={at} pose={pose} pts={pts} />,
};

const THIRD: Spec = {
  ...shared,
  S: [0, 0.16, 0.32, 0.46, 0.6, 0.74, 0.86],
  pose: P0,
  caption: 'Fetua 9. astetik 12.era (3D eredua), apunteetako irudien arabera',
  steps: [
    { cam: cam(82, 4, 10.4), names: [{ id: 'zilborrestea', small: true, from: 0.4 }], note: 'Organo guztiak sortuta daude: orain heltzea eta hazkuntza' },
    {
      to: { week: 11 },
      run: [0.04, 0.6],
      cam: cam(48, 5, 10.4, [0, 0.9, 0.3]),
      dim: ['begia', 'sudurra', 'belarriaren-pabiloia'],
      names: [{ id: 'begia', sub: 'aurrekaldean', from: 0.2 }, { id: 'sudurra', sub: 'begien behealdean', from: 0.4 }, { id: 'belarriaren-pabiloia', sub: 'alboetan', from: 0.6 }],
      note: '11. astea: aurpegiak giza itxura hartzen du',
    },
    {
      cam: cam(84, 2, 13),
      dim: ['besoa', 'izterra'],
      names: [{ id: 'besoa' }, { id: 'izterra', sub: 'atzeratuago', from: 0.4 }, { id: 'begia', small: true }, { id: 'belarriaren-pabiloia', small: true }],
      note: 'Gorputz-adarrek beren tamaina erlatiboa lortzen dute',
    },
    {
      to: { week: 11.6, glass: 1 },
      run: [0.06, 0.5],
      cam: cam(80, 4, 13),
      dim: ['hezurtzapen-zentroak'],
      names: [{ id: 'hezurtzapen-zentroak', sub: 'izterrezurrean', from: 0.35 }, { id: 'hezurtzapen-zentroak', key: 'garezurra', p: 'garezurra', text: 'Garezurreko hezurrak', from: 0.5 }],
      note: 'Larruazala gardena: 12. asterako lehen hezurrak ikusten dira',
    },
    {
      to: { glass: 0 },
      run: [0, 0.35],
      cam: cam(62, 2, 7.6, [0, -1.2, 1]),
      dim: ['zilbor-ernia-fisiologikoa', 'heste-lakioak', 'zilborrestea'],
      names: [{ id: 'zilbor-ernia-fisiologikoa', sub: 'ez da patologikoa', from: 0.15 }, { id: 'heste-lakioak', from: 0.4 }, { id: 'zilborrestea', small: true }],
      note: 'Heste lakioak zilborrestera irten dira, 6. astetik',
    },
    {
      to: { week: 12, hernia: 0 },
      run: [0.15, 0.7],
      cam: cam(66, 2, 8.6, [0, -1, 0.7]),
      names: [{ id: 'zilborrestea' }],
      note: '12. astea: lakioak barrunbe abdominalera itzuli dira',
    },
    {
      to: { week: 12, moves: 3 },
      run: [0.3, 0.98],
      cam: cam(40, -6, 13.6, [0, -0.45, 0.4]),
      dim: ['kanpoko-genitalak', 'aktibitate-muskularra'],
      names: [{ id: 'kanpoko-genitalak', sub: 'sexua jakin daiteke' }, { id: 'aktibitate-muskularra', sub: 'txikia: ama ez da ohartzen', from: 0.4 }],
      note: '12. astea: kanpoko genitalak agerian, lehen mugimenduak',
    },
  ],
};

const FOURTH: Spec = {
  ...shared,
  S: [0, 0.03, 0.28, 0.52, 0.76],
  pose: { ...P0, week: 12.5, hernia: 0, full: 15 },
  caption: 'Fetua 13. astetik 20.era (3D eredua), apunteetako irudien arabera',
  steps: [
    { cam: cam(80, 3, 8.4) },
    {
      to: { week: 18, rule: 1 },
      run: [0.16, 0.85],
      cam: cam(90, 2, 14.2),
      glide: 0.05,
      names: [{ id: 'luzera-zefalokaudala', from: 0.3 }],
      note: 'Eskala berean: batez ere luzetara hazten da',
    },
    {
      to: { week: 20 },
      run: [0.04, 0.4],
      cam: cam(90, 2, 14.2),
      names: [{ id: 'luzera-zefalokaudala', sub: 'jaioberriarenaren ia erdia' }],
      note: '5. hilabetearen bukaeran: ~15 cm, baina ~500 g baino ez',
    },
    {
      to: { rule: 0 },
      run: [0, 0.2],
      cam: cam(68, 8, 9.6, [0, 1.1, 0]),
      dim: ['lanugoa', 'bekainak', 'buruko-ilea'],
      names: [{ id: 'lanugoa', sub: 'ile fina gorputzean' }, { id: 'bekainak', from: 0.3 }, { id: 'buruko-ilea', from: 0.5 }],
      note: 'Fetua ile finez estalita: lanugoa',
    },
    {
      to: { moves: 3 },
      run: [0.1, 0.98],
      cam: cam(72, 2, 13.4, [0, 0, 0.3]),
      dim: ['aktibitate-muskularra'],
      names: [{ id: 'aktibitate-muskularra', sub: 'amak antzematen du' }, { id: 'lanugoa', small: true }, { id: 'buruko-ilea', small: true }, { id: 'bekainak', small: true }],
      note: '4.–5. hilabetea: mugimendu askoz handiagoak',
    },
  ],
};

const LAST: Spec = {
  ...shared,
  S: [0, 0.03, 0.16, 0.3, 0.44, 0.58, 0.72, 0.86],
  pose: { ...P0, week: 20.5, hernia: 0, full: 36 },
  caption: 'Fetua 21. astetik jaiotzara (3D eredua), apunteetako irudien arabera',
  steps: [
    { cam: cam(80, 3, 6.4) },
    {
      to: { week: 23 },
      // The first caption also includes the 0–0.03 camera key.
      run: [0.3, 0.72],
      cam: cam(86, 3, 11.4),
      glide: 0.05,
      names: [{ id: 'gantz-metaketa', sub: 'larruazalaren azpian', from: 0.2 }, { id: 'lanugoa', small: true, from: 0.3 }],
      note: 'Eskala berean: azken lau hilabeteetan batez ere pisua irabazten du',
    },
    {
      to: { week: 25 },
      cam: cam(62, 4, 10, [0, -0.1, 0.1]),
      names: [{ id: 'gantz-metaketa', text: 'Larruazala ximurra eta gorrixka', sub: 'gantz gutxi' }],
      note: '5.–6. hilabetea: oraindik ez dago gantz metaketa handirik',
    },
    { to: { week: 27 }, cam: cam(78, 3, 11.6), names: [{ id: 'lanugoa', small: true }], warn: true, note: '6. hilabetean jaiota: bizirautea zaila' },
    { to: { week: 31 }, cam: cam(86, 2, 12.6), names: [{ id: 'lanugoa', small: true }], note: '7. hilabetean jaiota: bizirautea ~%90' },
    {
      to: { week: 35 },
      run: [0.04, 0.9],
      cam: cam(64, 3, 13.4),
      names: [{ id: 'gantz-metaketa', sub: 'gorputza borobiltzen da' }],
      note: 'Azken bi hilabeteak: gantza metatu eta gorputza borobildu',
    },
    {
      to: { week: 37 },
      cam: cam(110, 6, 13.6, [0, -0.15, -0.1]),
      dim: ['vernix-caseosa'],
      names: [{ id: 'vernix-caseosa', sub: 'zurixka eta koipetsua' }, { id: 'buruko-ilea', small: true }],
      note: 'Vernix caseosa: likido amniotikotik babesten du larruazala',
    },
    {
      to: { week: 38, rule: 1 },
      run: [0.05, 0.4],
      cam: cam(90, 2, 14.2),
      names: [{ id: 'luzera-zefalokaudala', from: 0.3 }, { id: 'gantz-metaketa', small: true }, { id: 'vernix-caseosa', small: true }],
      note: 'Jaiotzean: 3–3,4 kg · ~36 cm · vertex–orpo 40–50 cm',
    },
  ],
};

const stage = (spec: Spec) => {
  const View = poseStage<Pose, FetusOpts>({ right: [236, 468], look: LOOK_V2, fit: false, strictAnchors: true, axes: AXES5, site: SITE, ...spec }, (p, o) => fetusModel(posed(p), o), false, 'fetua-kanpotik');
  /** Waits for the sculpted body (built off the main thread). */
  const Scene = (props: SceneProps) => (useGeoReady([FETUS3]) ? <View {...props} /> : <Loading3D />);
  Scene.geo = ['fetus3'];
  Scene.spec = (View as { spec?: unknown }).spec;
  Scene.modelDay = (t: number) => Math.round(poseAt(Scene.spec as Spec, t).pose.week) * 7;
  return Scene;
};
export const Fetus3rdIn3D = stage(THIRD);
export const Fetus4to5in3D = stage(FOURTH);
export const Fetus6to9in3D = stage(LAST);

/** The notes' figure A–E: the five fetuses at one scale. Those already past stand there at the start; the others join at their step. */
const RowView = poseStage<RowPose, FetusOpts>(
  {
    look: LOOK_V2,
    fit: false,
    strictAnchors: true,
    axes: AXES5,
    right: [236, 468],
    site: { key: 'fetus5-row', place: link('trunk', 1, [0, 0, 0], [0, 0, 0]) },
    S: [0, 0.44, 0.58],
    pose: { count: 3 },
    opts: {},
    caption: 'Fetuak eskala berean (3D eredua), apunteetako A–E irudia',
    over: (_t, at, pose) => (
      <g pointerEvents="none" textAnchor="middle">
        {ROW.map(([tag, week, cm, z], i) => {
          const q = at([0, -3.4, z]), show = Math.max(0, Math.min(1, pose.count - i));
          return show > 0.02 ? (
            <g key={tag} opacity={show} transform={`translate(${q.x} ${q.y})`}>
              <text y={22} fontSize={15} fontWeight={600} fill="#f1eee8"><tspan fill="#ff8f7a">{tag}</tspan>{`  ${week}. astea`}</text>
              <text y={41} fontSize={12.5} fill="#b4afa6" style={{ fontVariantNumeric: 'tabular-nums' }}>{cm} cm</text>
            </g>
          ) : null;
        })}
      </g>
    ),
    steps: [
      { cam: cam(90, 3, 18.5, [0, -0.35, 0]), note: 'Hiru lehenak: 5. hilabetera arte batez ere luzera' },
      { to: { count: 4 }, run: [0, 0.4], cam: cam(90, 3, 18.5, [0, -0.35, 0]), note: '28. astea: 7. hilabetea, oraindik argala' },
      { to: { count: 5 }, run: [0, 0.3], cam: cam(90, 3, 18.5, [0, -0.35, 0]), note: 'Buruaren tamaina erlatiboa txikitu egiten da: hasieran ½, jaiotzean ¼' },
    ],
  },
  (p) => fetusRow(p),
  false,
  'fetuak-eskalan',
);
export function FetusRowIn3D(props: SceneProps) {
  return useGeoReady([FETUS3]) ? <RowView {...props} /> : <Loading3D />;
}
FetusRowIn3D.geo = ['fetus3'];
FetusRowIn3D.spec = (RowView as { spec?: unknown }).spec;
