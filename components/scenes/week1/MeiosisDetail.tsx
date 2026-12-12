'use client';

import { useId } from 'react';
import { lerp, seg } from '@/lib/sim/anim';

// w1, figures 3–4 and 7. Both lineages use a local horizontal spindle axis.
const egg = { rim: '#ffd7be', cortex: '#d79183', cytoplasm: '#593e4b', accent: '#ffc8a7' };
const sperm = { rim: '#b8e4fa', cortex: '#68a4c6', cytoplasm: '#203d56', accent: '#abe0ff' };
type Palette = typeof egg;
const teal = ['#44dcca', '#88f5e3'];
const amber = ['#ffb554', '#ffda87'];

function Definitions({ id }: { id: string }) {
  return (
    <defs>
      <radialGradient id={`${id}-nucleus`} cx="42%" cy="35%" r="66%">
        <stop stopColor="#0d1d30" />
        <stop offset=".76" stopColor="#142437" />
        <stop offset=".96" stopColor="#35465b" />
        <stop offset="1" stopColor="#627689" />
      </radialGradient>
      <radialGradient id={`${id}-light`}>
        <stop stopColor="#fff8eb" stopOpacity=".04" />
        <stop offset=".61" stopColor="#ffeada" stopOpacity=".1" />
        <stop offset=".86" stopColor="#fff4e8" stopOpacity=".23" />
        <stop offset="1" stopColor="#fff8ef" stopOpacity="0" />
      </radialGradient>
      <pattern id={`${id}-granules`} width="65" height="51" patternUnits="userSpaceOnUse">
        <g fill="#ffead5" opacity=".24">
          <circle cx="7" cy="12" r="1.5" /><circle cx="39" cy="7" r="1" />
          <circle cx="53" cy="19" r="2" /><circle cx="23" cy="43" r="1.3" />
          <circle cx="21" cy="21" r="1" /><circle cx="57" cy="46" r="1.6" />
        </g>
        <path d="M7 36q3 4 8 1M32 17q2 -5 7 -3M40 36q4 1 5 -4" fill="none" stroke="#0a1a29" strokeWidth="3" strokeLinecap="round" opacity=".29" />
      </pattern>
    </defs>
  );
}

type Lobe = { x: number; r: number };
function circle({ x, r }: Lobe) {
  return `M${x} ${-r}a${r} ${r} 0 1 1 0 ${2 * r}a${r} ${r} 0 1 1 0 ${-2 * r}Z`;
}

// The outer arcs remain round. The two inner quadrants close at the furrow,
// converging to two touching circles before the daughters move apart.
function membrane(a: Lobe, b: Lobe, p: number) {
  if (!p) return circle(a);
  if (p === 1) return circle(a) + circle(b);
  const x = lerp(a.x, b.x, a.r / (a.r + b.r));
  const neck = b.r * (1 - p ** 3);
  const top = (lobe: Lobe) => lerp(lobe.x, x, .5523);
  const inner = (lobe: Lobe) => lerp(x, lobe.x, .37 * (1 - p));
  const height = (lobe: Lobe) => lerp(neck, lobe.r, .5523 * p ** 3);
  return `M${a.x} ${-a.r}
    C${top(a)} ${-a.r} ${inner(a)} ${-height(a)} ${x} ${-neck}
    C${inner(b)} ${-height(b)} ${top(b)} ${-b.r} ${b.x} ${-b.r}
    a${b.r} ${b.r} 0 0 1 0 ${2 * b.r}
    C${top(b)} ${b.r} ${inner(b)} ${height(b)} ${x} ${neck}
    C${inner(a)} ${height(a)} ${top(a)} ${a.r} ${a.x} ${a.r}
    a${a.r} ${a.r} 0 0 1 0 ${-2 * a.r}Z`;
}

function Cell({ id, palette, a, b = a, p = 0 }: { id: string; palette: Palette; a: Lobe; b?: Lobe; p?: number }) {
  const uid = useId();
  const d = membrane(a, b, p);
  return (
    <g strokeLinejoin="round">
      <path d={d} fill={palette.cytoplasm} stroke={palette.cortex} strokeOpacity=".27" strokeWidth="11" />
      {[a, b].map(({ x, r }, i) => (
        <g key={i} opacity={i ? p : 1}>
          <radialGradient id={`${uid}-glow${i}`} href={`#${id}-light`} gradientUnits="userSpaceOnUse" cx={x} cy={0} r={r} />
          <path d={d} fill={`url(#${uid}-glow${i})`} />
        </g>
      ))}
      <path d={d} fill={`url(#${id}-granules)`} stroke={palette.cortex} strokeWidth="6" />
      <path d={d} fill="none" stroke={palette.rim} strokeWidth="2" />
    </g>
  );
}

function Nucleus({ id, x, r, show }: { id: string; x: number; r: number; show: number }) {
  if (!show) return null;
  return (
    <g opacity={show}>
      <circle cx={x} r={r} fill={`url(#${id}-nucleus)`} stroke="#e6edf7" strokeOpacity=".6" strokeWidth="1.7" />
      <circle cx={x} r={r - 4} fill="none" stroke="#ecf1f8" strokeOpacity=".25" strokeDasharray="1 6" strokeWidth="2" />
    </g>
  );
}

function Chromatid({ x, side, colors, size, split }: {
  x: number; side: number; colors: string[]; size: number; split: number;
}) {
  // The arms stay together on the same side of the centromere throughout meiosis I.
  const bend = lerp(14, -3, split);
  const arm = `M${bend} -26 Q${bend - 2} -14 2 0 Q${bend} 18 ${bend + 2} 30`;
  return (
    <g transform={`translate(${x} 0) scale(${size * side} ${size})`} strokeLinecap="round" fill="none">
      <path d={arm} stroke="#091b27" strokeWidth="15" />
      <path d={arm} stroke={colors[side === -1 ? 0 : 1]} strokeWidth="10" />
      <path d={arm} stroke="white" opacity=".44" strokeWidth="2.6" transform="translate(1.7 0)" />
      <circle cx={2} r={4.6} fill="#fffae5" stroke="#203348" strokeWidth="1.5" />
    </g>
  );
}

function Double({ x, colors, size }: { x: number; colors: string[]; size: number }) {
  return [-1, 1].map(side => <Chromatid key={side} x={x} side={side} size={size} colors={colors} split={0} />);
}

function Spindle({ from, to, left, right, show }: {
  from: number; to: number; left: number; right: number; show: number;
}) {
  if (!show) return null;
  return (
    <g opacity={show} fill="none" stroke="#f4efd6" strokeWidth="1.7">
      {[-1, 1].map(sign => (
        <path key={sign} opacity=".42" d={`M${from} 0 Q${(from + to) / 2} ${(to - from) * .49 * sign} ${to} 0`} />
      ))}
      {[[from, left], [to, right]].map(([x, end]) => (
        <g key={x}>
          {[-1, 0, 1].map(sign => (
            <path key={sign} opacity=".75" d={`M${x} 0 Q${(x + end) / 2} ${sign * 18} ${end} 0`} />
          ))}
          <circle cx={x} r="4" fill="#fff5da" />
        </g>
      ))}
    </g>
  );
}

function FirstDivision({ id, oocyte, t }: { id: string; oocyte: boolean; t: number }) {
  const p = seg(t, .15, .39);
  const gap = seg(t, .39, .46);
  const r = oocyte ? 135 : 116;
  const a = { x: oocyte ? -30 * p : -85 * p - 17 * gap, r: lerp(r, oocyte ? 129 : 85, p) };
  const b = { x: oocyte ? 135 * p + 23 * gap : -a.x, r: lerp(r, oocyte ? 36 : 85, p) };
  const offset = lerp(34, 24, seg(t, .03, .15)) * (1 - p);
  const left = a.x - offset;
  const right = b.x + offset;
  const reform = seg(t, .35, .45);
  return (
    <g transform={`rotate(${oocyte ? -30 * seg(t, .03, .15) : 0})`}>
      <Cell id={id} a={a} b={b} p={p} palette={oocyte ? egg : sperm} />
      <Nucleus id={id} x={0} r={73} show={1 - seg(t, .045, .135)} />
      {!oocyte && <Nucleus id={id} x={a.x} r={48} show={reform} />}
      <Nucleus id={id} x={b.x} r={oocyte ? 23 : 48} show={reform} />
      <Spindle from={left - 57} to={right + b.r * .5} left={left} right={right} show={seg(t, .06, .15) * (1 - seg(p, .39, .72))} />
      <Double x={left} colors={teal} size={1} />
      <Double x={right} colors={amber} size={oocyte ? lerp(1, .49, p) : 1} />
    </g>
  );
}

function SecondDivision({ id, oocyte, t, colors }: { id: string; oocyte: boolean; t: number; colors: string[] }) {
  const align = seg(t, .46, .56);
  const separate = oocyte ? seg(t, .77, .87) : seg(t, .56, .71);
  const p = oocyte ? seg(t, .805, .94) : seg(t, .62, .83);
  const gap = oocyte ? seg(t, .94, 1) : seg(t, .83, .91);
  const a = { x: oocyte ? -30 * p : -64 * p - 13 * gap, r: oocyte ? lerp(129, 124, p) : lerp(85, 64, p) };
  const b = { x: oocyte ? 130 * p + 23 * gap : -a.x, r: oocyte ? lerp(129, 36, p) : a.r };
  const cortex = oocyte ? 55 * align * (1 - p) : 0;
  const offset = 31 * separate * (1 - p);
  const left = a.x + cortex - offset;
  const right = b.x + cortex + offset;
  const show = oocyte ? seg(t, .89, .96) : seg(t, .78, .87);
  return (
    <g transform={`rotate(${oocyte ? lerp(-30, 30, align) : 90 * align})`}>
      <Cell id={id} a={a} b={b} p={p} palette={oocyte ? egg : sperm} />
      {!oocyte && <Nucleus id={id} x={0} r={48} show={1 - align} />}
      <Nucleus id={id} x={a.x} r={oocyte ? 57 : 40} show={show} />
      <Nucleus id={id} x={b.x} r={oocyte ? 23 : 40} show={show} />
      <Spindle from={cortex + a.x - 56} to={b.x + Math.min(cortex + 56, b.r - 10)} left={left} right={right} show={align * (1 - seg(p, .13, .65))} />
      <Chromatid x={left} side={-1} colors={colors} size={oocyte ? 1 : lerp(1, .82, p)} split={separate} />
      <Chromatid x={right} side={1} colors={colors} size={lerp(1, oocyte ? .49 : .82, p)} split={separate} />
    </g>
  );
}

function Lineage({ id, t, oocyte }: { id: string; t: number; oocyte: boolean }) {
  if (t < .46) return <FirstDivision id={id} t={t} oocyte={oocyte} />;
  if (!oocyte) {
    return (
      <>
        <g transform="translate(-102 0)"><SecondDivision id={id} t={t} oocyte={false} colors={teal} /></g>
        <g transform="translate(102 0)"><SecondDivision id={id} t={t} oocyte={false} colors={amber} /></g>
      </>
    );
  }
  return (
    <>
      <g transform="rotate(-30) translate(158 0)">
        <Cell id={id} palette={egg} a={{ x: 0, r: 36 }} />
        <Nucleus id={id} x={0} r={23} show={1} />
        <Double x={0} colors={amber} size={.49} />
      </g>
      <g transform="rotate(-30) translate(-30 0) rotate(30)">
        <SecondDivision id={id} t={t} oocyte colors={teal} />
      </g>
    </>
  );
}

function Labels({ oocyte, t }: { oocyte: boolean; t: number }) {
  const first = t < .39;
  const second = t >= (oocyte ? .77 : .56);
  const done = t >= (oocyte ? .94 : .83);
  const name = oocyte
    ? first ? 'Obozito primarioa' : done ? 'Obozito heldua' : 'Obozito sekundarioa'
    : first ? 'Espermatozito primarioa' : done ? '4 espermatida' : '2 espermatozito sekundario';
  const action = t < .15 ? 'DNA bikoiztuta' : first ? 'Homologoak bereizten ari dira'
    : done ? oocyte ? 'Amaren ekarpena' : 'Espermiogenesia falta da'
    : second ? oocyte ? 'Ernalkuntzarekin, II. meiosiak aurrera' : 'Kromatida ahizpak bereizten ari dira'
    : oocyte && t >= .56 ? 'II. metafasean etenda' : 'I. meiosia amaituta';
  const count = first ? '46 kromosoma · 92 kromatida' : done ? '23 kromosoma · 23 kromatida'
    : second ? '23 kromosoma bakun polo bakoitzera' : '23 kromosoma · 46 kromatida';
  return (
    <>
      <text y="34" fill={(oocyte ? egg : sperm).accent} fontSize="27" fontWeight="650">{oocyte ? 'Obogenesia' : 'Espermatogenesia'}</text>
      <text y="68" fontSize="24" fontWeight="550">{name}</text>
      <text y="437" fill="#d2dfeb" fontSize="22">{action}</text>
      <text y="473" fontSize="23" fontWeight="600">{count}</text>
    </>
  );
}

export function MeiosisDetail({ t }: { t: number }) {
  const id = useId();
  return (
    <svg viewBox="0 0 1000 540" width="100%" height="100%" aria-hidden="true" fill="#f3f5f8" textAnchor="middle">
      <Definitions id={id} />
      <path d="M500 20V480" stroke="#a3bfce" strokeOpacity=".2" />
      <g transform="translate(245 0)">
        <Labels t={t} oocyte />
        <g transform="translate(0 245)"><Lineage id={id} t={t} oocyte /></g>
      </g>
      <g transform="translate(750 0)">
        <Labels t={t} oocyte={false} />
        <g transform="translate(0 245)"><Lineage id={id} t={t} oocyte={false} /></g>
      </g>
      <g fontSize="19" fill="#ffdecb">
        <g opacity={seg(t, .39, .46)}>
          <text x="414" y="96">1. gorputz<tspan x="414" dy="22">polarra</tspan></text>
          <path d="M406 124l-5 8" stroke="#ffdecb" />
        </g>
        <g opacity={seg(t, .94, 1)}>
          <text x="426" y="377">2. gorputz<tspan x="426" dy="22">polarra</tspan></text>
          <path d="M394 353l11 6" stroke="#ffdecb" />
        </g>
      </g>
      <text x="500" y="521" fontSize="20" fill="#afc2d4">Kopuruak zelulako eman dira. Kromosoma homologoen pare bakarra irudikatu da.</text>
    </svg>
  );
}
