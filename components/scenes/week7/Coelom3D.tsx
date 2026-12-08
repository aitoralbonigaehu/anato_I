'use client';

import { clamp, lerp, seg, smoothPath, type Pt } from '@/components/kit';
import { Trail } from '@/components/scenes/week10/Heart3D';
import { poseStage, type StageSpec } from '@/components/scenes/week14/common';
import type { At3 } from '@/components/kit/three/Stage3D';
import type { V3 } from '@/lib/three-d/math';
import { COMMON7, CONT7, KEY7T, cam7 as cam } from './Trunk3D';
import { HEART_C, LoopHeart } from './LoopHeart';
import { HEART_IN, SideEmbryo, type SideState } from './SideEmbryo';
import { Defs7, P, along, f1, spline, vis } from './common';
import { CC, CO0, CUT7, DEEP7, coelomModel, edgePath, wayOut, type CoelomPose } from './coelom-model';
import { TC, TR0, ss, type TrunkOpts } from './trunk-model';

/**
 * The topic's first stage (notes 1), in 3D: a slice of the flat disc seen from above, dorsal at the top as in the notes'
 * figure. The lateral mesoderm splits round the coelom, which is open to the chorionic cavity at the disc's edges; the
 * edges fold forward and meet, and the coelom is shut inside. Then that same closed slice grows up and down into the
 * trunk the rest of the topic works in, and the heart comes in at the top: the next stage starts from this picture.
 */

type Spec = StageSpec<CoelomPose, TrunkOpts>;
export const S_COELOM = [0, 0.18, 0.36, 0.52, 0.7, 0.86, 0.93] as const;

export const KEYC = {
  coelom: KEY7T.coelom,
  chorion: { color: CC.chorion, text: 'korion barrunbea' },
  amnion: { color: CC.amnSpace, text: 'amnios barrunbea' },
  parietal: { color: CC.parietal, text: 'paretako orria' },
  visceral: { color: CC.visceral, text: 'errai orria' },
  ecto: { color: TC.ecto, text: 'ektodermoa' },
  endo: { color: CC.endo, text: 'endodermoa' },
  meso: { color: CC.lateral, text: 'alboko mesodermoa' },
};

const both = (l: V3[]): V3[][] => [l, l.map(([x, y, z]): V3 => [-x, y, z])];

/** The coelom's way out at the disc's edge (the side the camera has turned to), and the way the edges go. */
function Ways({ t, at, pose }: { t: number; at: At3; pose: CoelomPose }) {
  const [, , s2, s3, s4] = S_COELOM;
  const out = vis(t, s2 + 0.03, s3);
  const go = vis(t, s3 + 0.008, s3 + 0.8 * (s4 - s3));
  return (
    <>
      {out > 0.02 && <Trail pts={wayOut(pose)} at={at} show={out} color="#e6d8ff" progress={seg(t, s2 + 0.03, s2 + 0.07)} />}
      {go > 0.02 && both(edgePath(pose.fold)).map((l, i) => <Trail key={`e${i}`} pts={l} at={at} show={go} />)}
    </>
  );
}

/** Where the heart lay before the head fold, in front of the head, and the way it came (as the side view draws it). */
const ARC: Pt[] = spline([[318, 196], [298, 262], [318, 330], [376, 372], [446, 362], [520, 336], [HEART_IN.x, HEART_IN.y]], 10);
const ONE: SideState = { upper: P.coelomSolid, lower: P.coelomSolid, side: P.coelomSolid, sep: 0, canal: 0, lung: 0, ppm: 0, pom: 0, ids: { upper: 'enbrioi-barruko-zeloma', lower: 'enbrioi-barruko-zeloma', canal: 'enbrioi-barruko-zeloma', gut: 'aurreko-hestea' } };

/** The whole embryo from the side while the heart comes in: the trunk alone has no head to show the fold with. */
function HeadFold({ k }: { k: number }) {
  const c = along(ARC, clamp(k));
  const done = ARC.filter((_, i) => i / (ARC.length - 1) <= k + 1e-6);
  return (
    <g pointerEvents="none">
      <Defs7 />
      <rect x={40} y={312} width={206} height={244} rx={14} fill="rgba(15,15,19,0.82)" stroke="rgba(255,255,255,0.14)" />
      <g transform="translate(-1 308) scale(0.4)">
        <SideEmbryo st={ONE} whole={1} wholeId="enbrioi-barruko-zeloma" septum={false} meso={0} midgut heart={false} beating={false} reduced>
          <path d={smoothPath(ARC, false, 0.3)} fill="none" stroke="#ffd29a" strokeWidth={2.4} opacity={0.45} />
          {done.length > 1 && <path d={smoothPath([...done, c], false, 0.3)} fill="none" stroke="#ffd29a" strokeWidth={5} strokeLinecap="round" />}
          <circle cx={ARC[0][0]} cy={ARC[0][1]} r={9} fill="#0f0f11" stroke="#ffd29a" strokeWidth={4} />
          <g transform={`translate(${f1(c[0])} ${f1(c[1])}) rotate(${f1(HEART_IN.rot - 160 * (1 - k))}) scale(${lerp(0.36, HEART_IN.k, k).toFixed(3)}) translate(${-HEART_C[0]} ${-HEART_C[1]})`}>
            <LoopHeart beating={false} />
          </g>
        </SideEmbryo>
      </g>
      <text x={143} y={332} textAnchor="middle" className="note note-accent" style={{ fontSize: 12, fontWeight: 600 }}>
        Enbrioia albotik
      </text>
    </g>
  );
}

/** The heart sets out once the trunk is most of the way up. */
export const comeAt = (c: number) => ss(0.3, 1, c);

export const COELOM: Spec = {
  ...COMMON7,
  S: S_COELOM,
  pose: { ...CO0, heart: 1, come: 0 },
  opts: {},
  caption: 'Disko laua 3Dn, zeharka moztuta eta goitik ikusita (dortsala goian)',
  keyTitle: 'Orriak eta barrunbeak',
  over: (t, at, pose) => <Ways t={t} at={at} pose={pose} />,
  section: (t, pose) => {
    const show = vis(t, S_COELOM[5] + 0.004, S_COELOM[6] + 0.012);
    return { show, left: [110, 290], node: <g opacity={show}><HeadFold k={comeAt(pose.come)} /></g> };
  },
  steps: [
    {
      cam: cam(0, 64, 4.7, [0, -0.5, -0.35]),
      key: [KEYC.ecto, KEYC.meso, KEYC.endo],
      names: [
        { id: 'somitak', sub: 'mesodermo paraxiala', from: 0.3 },
        { id: 'bitarteko-mesodermoa', from: 0.5 },
        { id: 'alboko-mesodermoa', from: 0.65 },
        { id: 'ektodermoa', small: true },
        { id: 'endodermoa', small: true },
        { id: 'hodi-neurala', small: true },
        { id: 'notokorda', small: true },
      ],
      note: 'Disko laua, zeharka moztuta: erditik ertzera, mesodermoaren hiru atalak',
    },
    {
      to: { split: 1, fold: 0.08 },
      run: [0.02, 0.6],
      cam: cam(0, 66, 4.4, [0, -0.5, -0.46]),
      key: [KEYC.parietal, KEYC.visceral, KEYC.coelom],
      names: [
        { id: 'paretako-orria', sub: 'somatopleura', from: 0.2 },
        { id: 'errai-orria', p: 'errai-orria-esk', sub: 'esplaknopleura', from: 0.35 },
        { id: 'enbrioi-barruko-zeloma', sub: 'bien arteko espazioa', from: 0.5 },
        { id: 'ektodermoa', small: true },
        { id: 'endodermoa', small: true },
      ],
      note: 'Espazio txikiak agertu eta elkartzen dira: alboko mesodermoa bi orritan bereizten da',
    },
    {
      to: { fold: 0.24 },
      run: [0.05, 0.7],
      cam: cam(18, 58, 5, [0.12, -0.5, -0.36]),
      key: [KEYC.coelom, KEYC.chorion],
      names: [{ id: 'enbrioi-barruko-zeloma', sub: 'ertzean zabalik' }, { id: 'korion-barrunbea', p: 'korion-atea', sub: 'enbrioi kanpoko zeloma', from: 0.3 }, { id: 'paretako-orria', small: true }, { id: 'errai-orria', small: true }],
      note: 'Hasieran zeloma ez dago itxita: diskoaren ertzetan korion barrunbearekin jarraia da',
    },
    {
      to: { fold: 0.9 },
      run: [0.06, 0.92],
      cam: cam(0, 60, 5.5, [0, -0.5, 0.14]),
      key: [KEYC.coelom, KEYC.chorion, KEYC.amnion],
      names: [
        { id: 'tolestura-laterala', sub: 'aurrerantz eta erdirantz' },
        { id: 'amnios-barrunbea', small: true, from: 0.2 },
        { id: 'bitelo-zaku-sekundarioa', small: true, from: 0.3 },
        { id: 'hodi-onfalomesenterikoa', small: true, from: 0.75 },
        { id: 'enbrioi-barruko-zeloma', small: true },
      ],
      note: 'Zeharkako tolespena: bi ertzak aurrerantz eta erdirantz, alboko eta aurreko paretak ixteko',
    },
    {
      to: { shut: 1 },
      run: [0.03, 0.5],
      cam: cam(0, 64, 4.2, [0, -0.5, 0]),
      key: [KEYC.coelom, KEYC.chorion, KEYC.amnion],
      names: [
        { id: 'enbrioi-barruko-zeloma', sub: 'gorputz barruan, itxita' },
        { id: 'mesenterio-dortsala', sub: 'hestea atzetik zintzilik', from: 0.5 },
        { id: 'erdiko-hestea', from: 0.55 },
        { id: 'korion-barrunbea', sub: 'kanpoan geratu da', small: true },
        { id: 'amnios-barrunbea', small: true },
        { id: 'aorta-dortsalak', small: true, from: 0.5 },
      ],
      note: 'Ertzak elkartu dira: zeloma gorputz barruan geratu da, korion barrunbetik isolatuta',
    },
    {
      to: { slice: 0, come: 1, tb: TR0.tb, tf: TR0.tf, bb: TR0.bb, bf: TR0.bf },
      run: [0.02, 0.9],
      cam: cam(-46, 18, 5.9, [0, 0.1, 0.1]),
      glide: 0.04,
      caption: 'Enborra 3Dn, aurretik irekita: mozketa gorantz eta beherantz hazita',
      keyTitle: 'Barrunbeak',
      key: [KEYC.coelom],
      names: [{ id: 'bihotza', sub: 'buruaren aurretik etorria', from: 0.45 }, { id: 'aurreko-hestea', sub: 'bihotzaren atzean', from: 0.6 }],
      note: 'Buruaren tolespenak bihotza aurreko hestearen aurrera eta behera ekarri du, geroko toraxera',
    },
    {
      cam: cam(-22, 14, 5.5, [0, 0.06, 0]),
      caption: 'Enborra 3Dn, aurretik irekita: barrunbe bakarra',
      keyTitle: 'Barrunbeak',
      key: [KEYC.coelom],
      names: [{ id: 'enbrioi-barruko-zeloma', sub: 'barrunbe bakarra' }, { id: 'bihotza', small: true }, { id: 'aurreko-hestea', small: true }, { id: 'erdiko-hestea', small: true }, { id: 'mesenterio-dortsala', small: true }],
      note: 'Zeloma, geroko toraxetik (goian) abdomenera (behean): oraindik barrunbe bakarra',
    },
  ],
};

/** While it is a slice it has the slice's height, also when the viewer comes back to it from the whole trunk. */
export const sliced = (p: CoelomPose): CoelomPose =>
  p.slice > 0.999 ? { ...p, tb: CUT7, tf: CUT7, bb: CUT7 - DEEP7, bf: CUT7 - DEEP7, come: 0 } : { ...p, come: comeAt(p.come) };

export const Coelom3D = poseStage<CoelomPose, TrunkOpts>(COELOM, (p, o) => coelomModel(sliced(p), o), false, CONT7);
