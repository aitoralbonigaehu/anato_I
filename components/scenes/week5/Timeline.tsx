'use client';

import { Label, Mark, Note, Part, lerp, seg, type SceneProps } from '@/components/kit';

/**
 * Stage `iraupena`: the two ways of counting a pregnancy on ONE true time axis. Counted from
 * the last menstrual period it lasts 40 weeks (280 days); from fertilization, 38 weeks
 * (266 days). The ~14-day offset is the gap between the period and ovulation/fertilization.
 * Stage `azken-hilabeteak`, view `gertaerak`: the fetal functional milestones, by week.
 */

// ---------------------------------------------------------------------------
// PregnancyTimeline
// ---------------------------------------------------------------------------

const X = (day: number) => 80 + day * 2.85;
const RA = 166; // Last period, day 0
const RB = 344; // Fertilization, around day 14
const FERT = X(14);
const DUE = X(280);
const EMB = X(14 + 2 * 7); // Start of the third week of development
const FET = X(14 + 8 * 7); // Start of the ninth

const EMB_C = '#f09a8a';
const FET_C = '#8fb4f7';
const LMP_C = '#e6dccb';
const FERT_C = '#ffb86b';
const BIRTH_C = '#ff9686';

function Ticks({ y, from, weeks }: { y: number; from: number; weeks: number }) {
  return (
    <g pointerEvents="none">
      {Array.from({ length: weeks + 1 }, (_, w) => {
        const x = X(from + w * 7);
        const major = w % 4 === 0 || w === weeks;
        return (
          <g key={w}>
            <line x1={x} x2={x} y1={y + 14} y2={y + (major ? 24 : 19)} stroke="#e6dccb" opacity={major ? 0.65 : 0.35} />
            {major && (
              <text x={x} y={y + 43} textAnchor="middle" fill={w === 0 || w === weeks ? '#fff5e7' : '#c1bdba'} fontSize={16} fontWeight={600}>
                {w}
              </text>
            )}
          </g>
        );
      })}
      <text x={DUE + 22} y={y + 43} fill="#c1bdba" fontSize={15}>aste</text>
    </g>
  );
}

/** Each count starts at its own zero and ends on the same vertical line. */
function Count({ from, progress, show, phases }: { from: 0 | 14; progress: number; show: number; phases: number }) {
  const first = from === 0;
  const color = first ? LMP_C : FERT_C;
  const id = first ? 'azken-hilekoa' : 'ernalkuntza';
  const y = first ? RA : RB;
  const x = X(from);
  const days = Math.round((280 - from) * progress);
  const end = X(from + days);
  return (
    <g>
      <rect x={x} y={y - 10} width={DUE - x} height={20} rx={4} fill="#f3ebda" opacity={0.1} />
      <Part id={id} show={show}>
        <rect x={x} y={y - 10} width={end - x} height={20} rx={4} fill={color} opacity={1 - phases * (first ? 0.36 : 0.75)} />
        <circle cx={x} cy={y} r={8} fill="#171c26" stroke={color} strokeWidth={3} />
      </Part>
      <Label id={id} text={first ? 'Azken hilekoaren hasieratik' : 'Ernalkuntzatik'} x={x} y={y - 39} align="start" show={show} />
      <g opacity={show} pointerEvents="none">
        <Ticks y={y} from={from} weeks={(280 - from) / 7} />
        <text x={DUE - 28} y={y - 30} textAnchor="end" fill={color} fontSize={31} fontWeight={700} opacity={seg(progress, 0, 0.02)}>
          {progress === 1 && <>
            {days / 7}<tspan fontSize={19} fontWeight={550}> aste</tspan>
            <tspan fill="#bcb8b4" fontSize={18} fontWeight={500}> edo </tspan>
          </>}
          {days}<tspan fontSize={19} fontWeight={550}> egun</tspan>
        </text>
        {progress > 0 && progress < 1 && (
          <g>
            <circle cx={end} cy={y} r={17} fill={color} opacity={0.23} />
            <circle cx={end} cy={y} r={7} fill="#fff8ee" />
          </g>
        )}
      </g>
    </g>
  );
}

const smooth = (k: number) => k * k * (3 - 2 * k);

export function PregnancyTimeline({ t }: SceneProps) {
  const intro = 1 - seg(t, 0.18, 0.21);
  const pin = seg(t, 0, 0.10);
  const growA = seg(t, 0.215, 0.37, smooth);
  const gap = seg(t, 0.42, 0.46);
  const growB = seg(t, 0.46, 0.585, smooth);
  const phases = seg(t, 0.62, 0.65);
  const early = seg(t, 0.8, 0.85);
  const guideX = X(14 + Math.round(266 * growB));
  const periods = [
    { start: FERT, end: EMB, color: FERT_C, middle: 168, title: 'Lehenengo bi asteak', span: '1.–2. asteak' },
    { start: EMB, end: FET, color: EMB_C, middle: 440, title: 'Enbrioi aroa', span: '3. astetik 8. astera', id: 'enbrioi-aroa' },
    { start: FET, end: DUE, color: FET_C, middle: 756, title: 'Umeki edo fetu aroa', span: '9. astetik jaiotzara arte', id: 'fetu-aroa' },
  ];

  return (
    <g style={{ fontVariantNumeric: 'tabular-nums' }}>
      <Part id="erditze-data">
        <path d={`M${DUE} 72 V${lerp(88, RB + 12, pin)}`} stroke={BIRTH_C} strokeWidth={2} />
        <circle cx={DUE} cy={72} r={8} fill={BIRTH_C} />
        <circle cx={DUE} cy={72} r={16} fill={BIRTH_C} opacity={0.19} />
      </Part>
      <Label id="erditze-data" x={DUE - 26} y={72} align="end" />
      <Note x={80} y={73} align="start" size={19} tone="accent">
        Bi abiapuntu, erditze-data bera
      </Note>

      <Count from={0} progress={growA} show={0.6 + 0.4 * seg(t, 0.2, 0.23)} phases={phases} />
      <Count from={14} progress={growB} show={gap} phases={phases} />

      <g pointerEvents="none" opacity={intro}>
        <text x={500} y={454} textAnchor="middle" fill="#f1eee8" fontSize={24} fontWeight={600}>
          Haurdunaldia eta fetuaren garapena kontrolatzeko
        </text>
        <text x={500} y={489} textAnchor="middle" fill="#c4bcb2" fontSize={19}>
          Batez ere arrisku handiko haurdunaldietan
        </text>
      </g>
      <Note x={500} y={465} tone="accent" size={20} show={seg(t, 0.22, 0.28) * (1 - gap)}>
        Azken hilekoaren hasieratik kontatzea askoz zehatzagoa da
      </Note>

      {/* Carry the two-week offset down to the zero on the development scale. */}
      <g opacity={gap} pointerEvents="none">
        <rect x={X(0)} width={FERT - X(0)} y={RA + 12} height={RB - RA - 24} fill={FERT_C} opacity={0.075} />
        <path d={`M${X(0)} ${RA + 53} v21 H${FERT} M${FERT} ${RA - 13} V${RB - 12}`} fill="none" stroke={FERT_C} strokeWidth={2} />
        <circle cx={FERT} cy={RA} r={5} fill="#171c26" stroke={FERT_C} strokeWidth={3} />
        <text x={FERT + 24} y={RA + 81} fill={FERT_C} fontSize={22} fontWeight={700}>
          ≈ 14 egun
          <tspan fill="#e1dcd5" fontSize={18} fontWeight={500} dx={16}>hilekoaren hasieratik ernalkuntzara</tspan>
        </text>
      </g>
      <g opacity={seg(t, 0.46, 0.48) * (1 - seg(t, 0.56, 0.585))} pointerEvents="none">
        <path d={`M${guideX} ${RA} v24 M${guideX} ${RB} v-20`} stroke="#fff5e6" strokeWidth={1.6} />
        <circle cx={guideX} cy={RA} r={6} fill="#33271d" stroke="#fff8ee" strokeWidth={2} />
      </g>
      <Note x={500} y={462} size={19} tone="accent" show={gap * (1 - phases)}>
        Zaila da kalkulatzea noiz eman zen ernalkuntza, obulazioa aldakorra delako.
      </Note>
      <text x={DUE - 28} y={RA + 81} textAnchor="end" fill="#ffcf96" fontSize={19} fontWeight={650} opacity={seg(t, 0.585, 0.61)}>
        280 − 266 = 14 egun
      </text>

      {/* Branch from the actual intervals. The short first two weeks retain their true width. */}
      {periods.map(({ start, end, color, middle, title, span, id }, i) => {
        const reveal = seg(t, 0.62 + 0.04 * i, 0.68 + 0.04 * i, smooth);
        const bar = <rect x={start} y={RB - 11} width={(end - start) * reveal} height={22} fill={color} stroke="#161923" strokeWidth={2} />;
        const anchor = (start + end) / 2;
        return (
          <g key={title}>
            {id ? <Part id={id} show={reveal}>{bar}</Part> : bar}
            <g opacity={reveal} pointerEvents="none">
              <path d={`M${anchor} ${RB + 13} V396 C${anchor} 416 ${middle} 404 ${middle} 427`} stroke={color} strokeWidth={1.8} fill="none" />
              <circle cx={middle} cy={427} r={3.5} fill={color} />
              <text x={middle} y={488} textAnchor="middle" fill={color} fontSize={19} fontWeight={650}>{span}</text>
            </g>
            {id ? (
              <Label id={id} text={title} x={middle} y={451} align="middle" show={reveal} />
            ) : (
              <text x={middle} y={457} textAnchor="middle" fill="#f6eee4" fontSize={18} fontWeight={600} opacity={reveal}>{title}</text>
            )}
          </g>
        );
      })}

      <Note x={500} y={554} size={19} tone="accent" show={phases * (1 - seg(t, 0.79, 0.81))}>
        Garapenaren lehenengo astea ernalkuntzarekin hasten da.
      </Note>

      {/* A separate, qualitative before/after comparison. No numerical cutoffs. */}
      <g opacity={early}>
        <path d="M92 516 H908" stroke="#f4e3d2" strokeOpacity={0.22} />
        <text x={500} y={565} textAnchor="middle" fill={BIRTH_C} fontSize={18} fontWeight={650}>Erditze-data</text>
      </g>
      <Mark id="goiztiarra" show={early}>
        <path d={`M426 559 H${426 - 88 * early} m10 -8 -10 8 10 8`} fill="none" stroke={BIRTH_C} strokeWidth={3} />
      </Mark>
      <Mark id="berantiarra" show={early}>
        <path d={`M574 559 H${574 + 88 * early} m-10 -8 10 8 -10 8`} fill="none" stroke={BIRTH_C} strokeWidth={3} />
      </Mark>
      <Label id="goiztiarra" text="Goiztiarra" sub="espero baino lehenago" x={208} y={549} align="middle" show={early} />
      <Label id="berantiarra" text="Berantiarra" sub="espero baino beranduago" x={792} y={549} align="middle" show={early} />
    </g>
  );
}

// ---------------------------------------------------------------------------
// FetalMilestones
// ---------------------------------------------------------------------------

const MW0 = 4;
const MW1 = 40;
const MX0 = 360;
const MX1 = 900;
const XW = (w: number) => MX0 + ((w - MW0) / (MW1 - MW0)) * (MX1 - MX0);

const MILESTONES: { id: string; weeks: [number, number] }[] = [
  { id: 'mingainaren-papilak', weeks: [7, 7] },
  { id: 'degluzioa', weeks: [10, 10] },
  { id: 'arnasketa-mugimenduak', weeks: [14, 16] },
  { id: 'hurrupaketa-mugimenduak', weeks: [24, 24] },
  { id: 'entzumena', weeks: [24, 26] },
  { id: 'argi-sentikortasuna', weeks: [28, 28] },
];
const MROW0 = 128;
const MSTEP = 64;

export function FetalMilestones({ t }: SceneProps) {
  // The sweep reaches the first milestones within seconds and the whole table by 60 %, then holds.
  const w = lerp(MW0, 38, seg(t, 0, 0.6, (k) => k));
  const cx = XW(w);
  const bottom = MROW0 + (MILESTONES.length - 1) * MSTEP + 44;
  return (
    <g>
      {/* Week grid */}
      {[4, 8, 12, 16, 20, 24, 28, 32, 36, 40].map((k) => (
        <g key={k}>
          <line x1={XW(k)} x2={XW(k)} y1={MROW0 - 40} y2={bottom} stroke="rgba(255,255,255,0.05)" />
          <text x={XW(k)} y={bottom + 20} textAnchor="middle" fill={Math.abs(k - w) < 1 ? '#f1eee8' : '#7c7870'} fontSize={10.5} style={{ fontVariantNumeric: 'tabular-nums' }}>
            {k}
          </text>
        </g>
      ))}
      <line x1={MX0} x2={MX1} y1={bottom} y2={bottom} stroke="rgba(255,255,255,0.22)" />
      <text x={MX1} y={bottom + 42} textAnchor="end" fill="#7c7870" fontSize={11} letterSpacing="0.12em" style={{ textTransform: 'uppercase' }}>
        Adina · asteak
      </text>

      {/* Start of the fetal period */}
      <Part id="fetu-aroa">
        <rect x={XW(9)} y={MROW0 - 40} width={XW(MW1) - XW(9)} height={bottom - MROW0 + 40} fill="rgba(143,180,247,0.035)" />
        <line x1={XW(9)} x2={XW(9)} y1={MROW0 - 40} y2={bottom} stroke={FET_C} strokeOpacity={0.55} strokeWidth={1.4} />
      </Part>
      <text x={XW(9) + 8} y={MROW0 - 48} fill={FET_C} fontSize={11} letterSpacing="0.1em" style={{ textTransform: 'uppercase' }}>
        9. astea · fetu aroa
      </text>

      {MILESTONES.map((m, i) => {
        const y = MROW0 + i * MSTEP;
        const on = seg(w, m.weeks[0] - 0.4, m.weeks[0] + 0.6);
        const range = m.weeks[1] > m.weeks[0];
        const x0 = XW(m.weeks[0]);
        const x1 = XW(m.weeks[1]);
        const txt = range ? `${m.weeks[0]}.–${m.weeks[1]}. asteak` : `${m.weeks[0]}. astea`;
        return (
          <g key={m.id}>
            <line x1={MX0} x2={MX1} y1={y} y2={y} stroke="rgba(255,255,255,0.07)" />
            <Part id={m.id} show={Math.max(on, 0.02)}>
              <circle cx={x0} cy={y} r={16 * on} fill="#ffb86b" opacity={0.12} />
              {range ? (
                <rect x={x0 - 7} y={y - 7} width={(x1 - x0) * seg(w, m.weeks[0], m.weeks[1]) + 14} height={14} rx={7} fill="#ffb86b" opacity={on} />
              ) : (
                <circle cx={x0} cy={y} r={7} fill="#ffb86b" opacity={on} />
              )}
            </Part>
            <text x={x1 + 16} y={y} dy="0.35em" fill="#f1eee8" fontSize={12.5} fontWeight={600} opacity={on} style={{ fontVariantNumeric: 'tabular-nums' }}>
              {txt}
            </text>
            <Label id={m.id} x={MX0 - 24} y={y} align="end" show={0.35 + 0.65 * on} />
          </g>
        );
      })}

      {/* Sweeping cursor */}
      <line x1={cx} x2={cx} y1={MROW0 - 30} y2={bottom} stroke="rgba(255,255,255,0.3)" strokeWidth={1.2} pointerEvents="none" />
      <circle cx={cx} cy={bottom} r={6} fill="#f1eee8" stroke="#1b1916" strokeWidth={2} pointerEvents="none" />
      <g pointerEvents="none">
        <text x={40} y={572} fill="#7c7870" fontSize={11} letterSpacing="0.12em" style={{ textTransform: 'uppercase' }}>
          Fetuaren adina
        </text>
        <text x={40} y={606} fill="#f1eee8" fontSize={30} fontWeight={600} style={{ fontVariantNumeric: 'tabular-nums' }}>
          {Math.floor(w)}
          <tspan fill="#b4afa6" fontSize={16} fontWeight={500} dx={2}>
            . astea
          </tspan>
        </text>
      </g>
    </g>
  );
}
