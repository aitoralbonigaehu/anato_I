'use client';

import type { SceneProps } from '@/components/kit';
import { Loading3D } from '@/components/kit/three/Stage3D';
import { orbit, poseStage } from '@/components/scenes/week14/common';
import type { V3 } from '@/lib/three-d/math';
import { useGeoReady } from '@/lib/three-d/offthread';
import { link } from '@/lib/three-d/place';
import { LOOK_V2 } from '@/lib/three-d/scene';
import { FETUS3 } from './fetus-model';
import { OC, OP0, openedSacModel, type OpenOpts, type OpenPose } from './opened-sac-model';

/**
 * Topic 5, the notes' photograph of week 9: the embryo beside its opened chorionic sac. The sac is first seen whole; it
 * opens and the embryo comes out of it, so that what lies on the sac's inner face is read as what held the embryo.
 */
const cam = (yaw: number, elev: number, dist: number, target: V3 = [0, 0, 0]) => orbit(yaw, elev, dist, target, [0, 0]);
const ALL = cam(-4, 6, 12.9, [-0.15, 0.17, 0]);

const View = poseStage<OpenPose, OpenOpts>(
  {
    right: [236, 540],
    look: LOOK_V2,
    fit: false,
    strictAnchors: true,
    axes: null,
    site: { key: 'sac5', place: link('trunk', 1, [0, 0, 0], [0, 0, 0]) },
    // The gut's loops are looked at from close by when the text comes to them.
    S: [0, 0.16, 0.6, 0.74],
    pose: { ...OP0, out: 0 },
    opts: {},
    caption: '9. astea: enbrioia eta bere korion-zakua, irekita (apunteetako irudia)',
    keyTitle: 'Zakuan',
    key: [{ color: OC.villus, text: 'biloxkak' }, { color: OC.vein, text: 'odol-hodiak' }, { color: OC.yolk, text: 'bitelo zakua' }],
    steps: [
      {
        to: { out: 1 },
        run: [0.1, 0.95],
        cam: ALL,
        names: [{ id: 'biloxka-tertziarioa', text: 'Korionaren biloxkak' }, { id: 'korion-plaka', text: 'Koriona', from: 0.5 }],
        note: 'Zakua ireki eta enbrioia kanpora: zilborresteak lotzen ditu',
      },
      {
        to: { out: 1 },
        run: [0, 0.1],
        cam: ALL,
        names: [
          { id: 'biloxka-tertziarioa', text: 'Korionaren biloxkak', from: 0 },
          { id: 'korion-plaka', text: 'Koriona', from: 0 },
          { id: 'zilborrestea', from: 0.02 },
          { id: 'korioneko-odol-hodiak', text: 'Korionaren odol-hodiak', from: 0.06 },
          { id: 'bitelo-zaku-sekundarioa', text: 'Bitelo zakua', from: 0.12 },
          { id: 'heste-lakioak', text: 'Hestea', from: 0.18 },
        ],
        note: 'Zilborresteko odol-hodiak korionaren barruko aurpegian adarkatzen dira',
      },
      {
        to: { out: 1 },
        run: [0, 0.1],
        cam: cam(6, 4, 5.9, [-1.2, 0.02, 0.4]),
        names: [{ id: 'heste-lakioak', text: 'Hestea', sub: 'zilborrestearen hasieran' }, { id: 'zilborrestea' }],
        note: '9. astean hestea zilborrestearen hasieran ikusten da',
      },
      {
        to: { out: 1 },
        run: [0, 0.1],
        cam: ALL,
        names: [
          { id: 'biloxka-tertziarioa', text: 'Korionaren biloxkak' },
          { id: 'korion-plaka', text: 'Koriona' },
          { id: 'korioneko-odol-hodiak', text: 'Korionaren odol-hodiak' },
          { id: 'bitelo-zaku-sekundarioa', text: 'Bitelo zakua' },
          { id: 'zilborrestea' },
          { id: 'heste-lakioak', text: 'Hestea' },
        ],
        note: '9. astea: enbrioia, zilborrestea eta korion-zakua',
      },
    ],
  },
  (p, o) => openedSacModel(p, o),
  false,
  'korion-zakua-5',
);

/** Waits for the fetus's body (built off the main thread). */
export function OpenedSacIn3D(props: SceneProps) {
  return useGeoReady([FETUS3]) ? <View {...props} /> : <Loading3D />;
}
OpenedSacIn3D.geo = ['fetus3'];
OpenedSacIn3D.spec = (View as { spec?: unknown }).spec;
