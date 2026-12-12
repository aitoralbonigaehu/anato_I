'use client';

import { lerp, Part, seg, useScene, type SceneProps } from '@/components/kit';
import { ModelView, orbit, type CalloutSpec } from '@/components/scenes/week10/Heart3D';
import type { At3 } from '@/components/kit/three/Stage3D';
import { MotionPath } from '@/components/kit/three/MotionPath';
import type { V3 } from '@/lib/three-d/math';
import { NB } from './notochord-roll';
import { B, NODE, NOTO, PRE, notochordModel, type NotoState } from './notochord-model';

const frame = { ao: 0.58, aoReach: 0.027, refineStill: true };
const cues = [
  'Bilatu nodoa eta plaka prekordala. Bien artean osatuko da notokorda.',
  'Jarraitu zelula moreei. Zeharkako ebakian noiz agertuko dira?',
  'Lerro etenak B ebakiaren maila adierazten du. Begiratu erdiko zelulei.',
  'Hodiak bi barrunbeak lotzen ditu nodoaren parean.',
  'Zelula moreak endodermoan tartekatu dira. Hori da notokorda-plaka.',
  'Jarraitu nukleo horiari. Zelulak ugaldu eta endodermotik askatzean notokorda eratzen da.',
  'Endodermoaren bi ertzak notokordaren azpitik elkartzen dira.',
  'Lerro laranjak notokordaren luzera markatzen du. Nodotik atzera ildoa dago.',
  'Notokordak eta plaka prekordalak gaineko ektodermoan eragiten dute.',
];
const names: [string, string?][][] = [
  [['plaka-prekordala'], ['nodo-primitiboa'], ['hobitxo-primitiboa', 'zelulen sarrera']],
  [['zelula-prenotokordalak', 'alde kranealerantz'], ['hobitxo-primitiboa'], ['endodermoa']],
  [['plaka-prekordala', 'ibilbidearen muga'], ['zelula-prenotokordalak'], ['ektodermoa']],
  [['hodi-neuroenterikoa', 'aldi baterako lotura'], ['nodo-primitiboa']],
  [['notokorda-plaka', 'endodermoan tartekatuta'], ['endodermoa'], ['ektodermoa']],
  [['notokorda', 'kordoi trinkoa'], ['endodermoa'], ['mesodermo-intraenbrionarioa']],
  [['notokorda', 'endodermotik bereizita'], ['endodermoa', 'azpian berriz jarraitua']],
  [['notokorda'], ['nodo-primitiboa'], ['ildo-primitiboa']],
  [['notokorda'], ['plaka-prekordala'], ['ektodermoa', 'plaka neuralaren hasiera']],
];
const starts = [0, ...Object.values(NB)];
const gold = NOTO.trace;
const pill = { fill: '#171b28', stroke: '#545564', strokeWidth: 1.25 };
const ink = { fill: '#f6f1e7', stroke: '#191623', strokeWidth: 4, paintOrder: 'stroke', strokeLinejoin: 'round' as const };

/** A reciprocal locator. Both diagrams consume the very positions used by
 * the three-dimensional cut, including the opening and closing of the floor. */
function Locator({ state: s, across, words }: { state: NotoState; across: boolean; words: boolean }) {
  const scale = 66;
  const x = (n: number) => 284 + n * scale;
  const y = (n: number) => 66 - n * scale;
  const cut = x(B);
  return (
    <g transform="translate(216 437)">
      <rect width="568" height="130" rx="17" {...pill} fillOpacity=".95" />
      {words && (
        <g transform="translate(19 22)" fill="#f3f0e9" fontSize="14.5" fontWeight="640">
          <text fill={gold}>{across ? 'A' : 'B'}</text>
          <text x="21">{across ? 'Sagitala' : 'Zeharkakoa'}</text>
          <text textAnchor="end" x="527" fill="#cacbda" fontWeight="500">
            {across ? (s.canal > 0.5 ? 'Hodia irekita' : 'Hodia itxita') : (s.cross > 0.5 ? 'Zelulak ebakian' : 'Zelulak oraindik iritsi gabe')}
          </text>
        </g>
      )}
      {across ? (
        <g transform="translate(0 6)">
          <path d="M66 54Q272 16 400 48Q455 55 502 52" stroke={NOTO.ectoderm} strokeWidth="15" fill="none" strokeLinecap="round" />
          <path d="M66 104Q273 78 502 101" stroke={NOTO.endoderm} strokeWidth="10" fill="none" strokeLinecap="round" />
          <ellipse cx={x(PRE)} cy={y(0.01)} rx="12" ry="11" fill={NOTO.prechordal} />
          <Part id="hodi-neuroenterikoa">
            <rect x={x(NODE) - 6 * s.canal} y="32" width={12 * s.canal} height="77" fill={NOTO.canal} rx="3" />
            <path d={`M${x(NODE) - 8} 44l8 10 8 -10`} stroke="#9fcef8" strokeWidth="4" fill="none" />
          </Part>
          {s.column.map(({ pos }, i) => <ellipse key={i} cx={x(pos[0])} cy={y(pos[1])} rx="8.1" ry={6 + 4 * s.rod}
            fill={NOTO.plate} stroke="#7542b4" />)}
          <path d={`M${cut} 27V111`} stroke={gold} strokeDasharray="5 4" strokeWidth="2.2" />
          <circle cx={cut} cy={y(s.y + 0.09)} r="3.6" fill={gold} />
          {words && <text x={cut} y="20" textAnchor="middle" fill={gold} fontSize="15" fontWeight="700">B</text>}
        </g>
      ) : (
        <g transform="translate(0 12)">
          <path d="M93 48Q280 16 475 48" stroke={NOTO.ectoderm} strokeWidth="17" fill="none" strokeLinecap="round" />
          {[-1, 1].map(sign => (
            <g key={sign} transform={`translate(284 0) scale(${sign} 1)`}>
              <path d="M32 58Q112 60 185 72" stroke="#f4817c" strokeWidth="15" strokeLinecap="round" fill="none" />
              <path d={`M${s.gap * scale} 87Q95 85 191 99`} stroke={NOTO.endoderm} strokeWidth="10" fill="none" />
              {Array.from({ length: 10 }, (_, j) => <ellipse key={j} cx={10 + j * 18} cy={32 + j * j * 0.165}
                rx="3.5" ry="4.3" fill="#304585" />)}
            </g>
          ))}
          {s.rod > 0.85 && <circle cx="284" cy={y(lerp(-0.217, 0.014, s.lift) + 0.09)} r="9" fill="#975cca" />}
          {s.row.map(({ pos, scale: k }, j) => k > 0.02 && (
            <g key={j}>
              <circle cx={x(pos[0])} cy={y(pos[1])} r={6.4 * k} fill={NOTO.plate} stroke="#7f45b8" />
              <circle cx={x(pos[0])} cy={y(pos[1])} r={2.9 * k} fill={j === 5 && s.track > 0.5 ? gold : NOTO.nucleus} />
            </g>
          ))}
        </g>
      )}
    </g>
  );
}

function Details({ at, t, model, words }: { at: At3; t: number; model: ReturnType<typeof notochordModel>; words: boolean }) {
  const { pts, s, b, cut } = model;
  const top = at([B, 0.895, 0.12]), bottom = at([B, -0.61, 0.12]);
  const extent = seg(t, NB.extent, NB.extent + 0.04) * (1 - seg(t, NB.induce, NB.induce + 0.02));
  const a = at([PRE + 0.14, -0.61, 0.08]), z = at([NODE - 0.1, -0.61, 0.08]);
  const node = at([NODE, 0.93, 0.04]), sac = at([NODE, -0.76, 0.04]);
  return (
    <>
      {cut > 0 && b < 0.95 && (
        <g opacity={cut * (1 - b)}>
          <path d={`M${top.x} ${top.y}L${bottom.x} ${bottom.y}`} stroke={gold} strokeWidth="2.3" strokeDasharray="6 5" />
          {words && <text x={top.x} y={top.y - 12} fill={gold} textAnchor="middle" fontSize="18" fontWeight="700">B</text>}
        </g>
      )}
      {extent > 0 && (
        <path opacity={extent} d={`M${a.x} ${a.y - 9}v18m0 -9L${z.x} ${z.y}m0 -9v18`}
          stroke="#ffac59" strokeWidth="3" strokeLinecap="round" />
      )}
      {s.canal > 0.001 && b < 0.9 && words && (
        <g opacity={s.canal * (1 - b)} fontSize="16" textAnchor="middle" fontWeight="650" {...ink}>
          <text x={node.x} y={node.y - 5}>Amnios barrunbea</text>
          <text x={sac.x} y={sac.y + 8}>Bitelo zakua</text>
        </g>
      )}
      {pts['follow-cell'] && t < NB.extent && (
        <MotionPath at={at} points={[pts['follow-cell']]} color={gold} track
          opacity={seg(t, 0.24, 0.29) * (1 - seg(t, 0.74, 0.79)) * Math.abs(1 - 2 * b)} />
      )}
      {t < NB.canal && pts['first-cell'] && (
        <MotionPath at={at} points={[[NODE, 0.37, 0.075], [NODE - 0.065, 0.07, 0.075], pts['first-cell']]}
          color="#f4e3ff" opacity={1 - seg(t, 0.32, 0.38)} />
      )}
      {b > 0.99 && t >= NB.close && s.close < 0.92 && [-1, 1].map(sign => (
        <MotionPath key={sign} at={at} color={gold} opacity={1 - seg(s.close, 0.75, 0.92)}
          points={[[B + 0.07, -0.31, sign * 0.7], pts[sign > 0 ? 'margin-left' : 'margin-right']]} />
      ))}
      {s.induce > 0.01 && [-2.5, -1.7, -0.9, -0.1, 0.7, 1.32].map(x => (
        <MotionPath key={x} at={at} color="#b4f1ff" opacity={s.induce}
          points={[[x, 0.128 - x * x * 0.014, 0.17], [x, 0.128 + 0.26 * s.induce - x * x * 0.014, 0.17]]} />
      ))}
    </>
  );
}

export function Notochord3D({ t, reduced }: SceneProps) {
  const { showLabels, studyMotion, quiz, numberOf } = useScene();
  const model = notochordModel(t, reduced);
  const { s, b } = model;
  const words = showLabels && !studyMotion && !quiz && !numberOf;
  const step = starts.reduce((k, start, i) => t >= start ? i : k, 0);
  const labels: CalloutSpec[] = names[step].map(([id, sub]) => ({
    id, p: id, sub: words ? sub : undefined, show: step ? seg(t, starts[step], starts[step] + 0.02) : 1,
  }));
  const target: V3 = [B * b, lerp(-0.49, -0.28, b), 0];
  const camera = orbit(lerp(-8, 84, b), lerp(14, 8, b), lerp(10.24, 6.32, b), target);
  return (
    <ModelView model={model} camera={camera} names={labels} axes={null} look={frame} continuity="notokorda-3"
      left={[114, 378]} right={[119, 398]}
      over={(at, asked) => (
        <>
          {words && (
            <g fontSize="16" fontWeight="650">
              <text x="35" y="46" fill={gold}>{b < 0.5 ? 'A  ·  Ebaki sagitala' : 'B  ·  Zeharkako ebakia'}</text>
              <text x="35" y="69" fill="#c6c5ce" fontSize="14" opacity={asked}>
                {b < 0.5 ? 'Kraneala ezkerrean' : 'Nodotik buru aldera begira'}
              </text>
              <text x="500" y="606" textAnchor="middle" {...ink}>{cues[step]}</text>
            </g>
          )}
          {!numberOf && !quiz && (
            <g pointerEvents="none">
              <Details at={at} t={t} model={model} words={words} />
              <Locator state={s} across={b > 0.5} words={words} />
            </g>
          )}
        </>
      )}
    />
  );
}
