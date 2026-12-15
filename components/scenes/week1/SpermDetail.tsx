'use client';

import { useId } from 'react';

// The orientation follows the class plate (page 5). The length of the
// principal piece is compressed to keep the acrosomal cap visible.
const ramp = (t: number, a: number, b: number) => {
  const x = Math.max(0, Math.min(1, (t - a) / (b - a)));
  return x * x * (3 - 2 * x);
};
const mix = (a: number, b: number, k: number) => a + (b - a) * k;

export function spermSection(t: number) {
  const elongate = ramp(t, .05, .86);
  const compact = ramp(t, .21, .79);
  const release = ramp(t, .52, .94);
  const cy = mix(311, 408, elongate);
  const rx = mix(81, 40, compact), ry = mix(79, 61, compact);
  const neck = cy - ry - mix(44, 13, elongate);
  const tailEnd = mix(neck, 28, ramp(t, .1, .95));
  return {
    cy, rx, ry, neck, tailEnd, compact,
    cap: ramp(t, .035, .49),
    coil: ramp(t, .34, .84),
    release,
    radius: mix(164, 47, elongate),
    bottom: cy + ry + mix(54, 9, elongate),
    top: neck - mix(56, 6, release),
  };
}

function Leader({ left = false, x, y, ty, title, hue = '#d4e5ef', opacity = 1 }: {
  left?: boolean; x: number; y: number; ty: number; title: string; hue?: string; opacity?: number;
}) {
  if (opacity <= .01) return null;
  const edge = left ? 272 : 724;
  return <g opacity={opacity}>
    <path d={`M${edge},${ty} H${left ? 304 : 695} L${x},${y}`} stroke={hue} fill="none" strokeOpacity=".8" strokeWidth="1.7" />
    <circle cx={x} cy={y} r={4.5} fill={hue} stroke="#122330" strokeWidth="2"/>
    <text x={edge + (left ? -12 : 12)} y={ty+7} textAnchor={left ? 'end' : 'start'} fill={hue} fontSize={21} fontWeight="590">{title}</text>
  </g>;
}

export function SpermDetail({ t }: { t: number }) {
  const id = useId();
  const { cy, rx, ry, neck, top, tailEnd, radius, bottom, compact, cap, coil, release } = spermSection(t);
  const x = 485;
  const at = (name: string) => `url(#${id}-${name})`;
  const width = radius * mix(1, .64, release);
  const height = cy - top;
  const outline = `M${x},${top}
    C${x + width * 1.15},${top} ${x + radius},${cy - height * .42} ${x + radius},${cy}
    C${x + radius},${cy + (bottom - cy) * .59} ${x + radius * .55},${bottom} ${x},${bottom}
    C${x - radius * .55},${bottom} ${x - radius},${cy + (bottom - cy) * .59} ${x - radius},${cy}
    C${x - radius},${cy - height * .42} ${x - width * 1.15},${top} ${x},${top}Z`;
  const shaft = neck - tailEnd;
  const bend = 41 * ramp(t, .25, .92);
  const tail = `M${x} ${neck + 5} L${x} ${neck - shaft * .33}
    C${x + 1} ${neck - shaft * .61} ${x + bend * 1.7} ${neck - shaft * .7} ${x + bend * .62} ${tailEnd}`;
  const angle = .06 + cap * 1.43;
  const cx = (rx + 4) * Math.sin(angle), dy = (ry + 4) * Math.cos(angle);
  const dropletX = x + mix(76, 158, ramp(t, .6, .99));
  const dropletY = mix(cy - 42, 301, ramp(t, .58, .86));
  const capColor = '#7ce9e2', amber = '#ffd58e';
  const mitochondrion = (i: number) => {
    // Swing around the nucleus within the narrowing cytoplasm before
    // approaching the base of the flagellum. Never cross the nucleus.
    const row = Math.floor(i / 2);
    const direction = i % 2 ? 1 : -1;
    const a = direction * (15 + row * 18) * (1 - ramp(t, .16 + .013 * row, .50 + .015 * row)) * Math.PI / 180;
    const k = ramp(t, .33 + row * .036, .58 + row * .034);
    const startX = x + Math.sin(a) * mix(rx, radius, .54);
    const startY = cy - Math.cos(a) * mix(ry, Math.cos(a) >= 0 ? height : bottom - cy, .44);
    return {
      mx: mix(startX, x + 9 * direction, k),
      my: mix(startY, neck - 14 - row * 11, k),
      angle: mix(a * 180 / Math.PI, 15, k),
    };
  };
  const tracked = mitochondrion(7);

  return <svg viewBox="0 0 1000 540" width="100%" height="100%" aria-hidden="true">
    <defs>
      <radialGradient id={id+'-cell'} cx=".34" cy=".35" r=".72">
        <stop stopColor="#92d7ee"/><stop offset=".62" stopColor="#558ab4"/><stop offset=".91" stopColor="#37638a"/><stop offset="1" stopColor="#79bbd3"/>
      </radialGradient>
      <radialGradient id={id+'-nucleus'} cx=".38" cy=".29" r=".73">
        <stop stopColor="#a9b5fa"/><stop offset=".45" stopColor="#7385ce"/><stop offset="1" stopColor="#283965"/>
      </radialGradient>
      <radialGradient id={id+'-compact'} cx=".28" cy=".42" r=".73">
        <stop stopColor="#8393e4"/><stop offset=".5" stopColor="#434e97"/><stop offset="1" stopColor="#121e47"/>
      </radialGradient>
      <linearGradient id={id+'-cap'} x2=".95" y2=".2">
        <stop stopColor="#2b959d"/><stop offset=".35" stopColor="#92f3e7"/><stop offset="1" stopColor="#1c808b"/>
      </linearGradient>
      <clipPath id={id+'-outline'}><path d={outline}/></clipPath>
    </defs>
    <path d={outline} fill={at('cell')} stroke="#a2cde1" strokeWidth="2.8"/>
    <g clipPath={at('outline')} opacity={.52 * (1 - release)}>
      {Array.from({ length: 104 }, (_, i) => <circle key={i} cx={x + 154 * Math.sqrt(i / 104) * Math.cos(i * 2.4)}
        cy={cy - 22 + 166 * Math.sqrt(i / 104) * Math.sin(i * 2.4)}
        r={1 + i % 4 * .42} fill={i % 3 === 0 ? '#e5f7ff' : '#1e4768'}/>)}
    </g>
    {release > 0 && <g opacity={ramp(t, .47, .64) * (1 - ramp(t, .91, 1))}>
      <g transform={`translate(${dropletX} ${dropletY}) rotate(-22) scale(${1 - .34 * release})`}>
        <path d="M-39 17 C-51 -19 -25 -55 10 -43 C52 -30 54 15 36 37 C12 65 -34 54 -39 17Z" fill={at('cell')} stroke="#90c2d7" strokeWidth="2.2"/>
        {Array.from({ length: 18 }, (_, i) => <circle key={i} r={1.7 + i%3} cx={i*1.53 * Math.sin(i*3.5)} cy={i*1.8 * Math.cos(i*3.5)} fill="#153d60" opacity=".65"/>)}
      </g>
    </g>}
    <g fill="none" strokeLinecap="round">
      <path d={tail} stroke="#243754" strokeWidth="11"/>
      <path d={tail} stroke="#97bed5" strokeWidth="7.5"/>
      <path d={tail} stroke="#deeee6" strokeWidth="2" transform="translate(-1 0)"/>
      {coil > 0 && <path d={`M${x} ${neck - 6}V${neck - 104}`} stroke="#739ab5" strokeWidth="34" opacity={coil}/>}
    </g>
    <g transform={`translate(${x} ${neck})`}>
      <rect x="-16" y="-6" width="32" height="13" rx="4" fill="#fed9a0" stroke="#714831" strokeWidth="2"/>
      {[-9, -3, 3, 9].map(n => <path key={n} d={`M${n} -5 v11`} stroke="#b37c44" strokeWidth="2.5"/>)}
    </g>
    {Array.from({ length: 16 }, (_, i) => {
      const m = mitochondrion(i);
      return <g key={i} transform={`translate(${m.mx} ${m.my}) rotate(${m.angle})`}>
        <rect x="-9" y="-4.8" width="18" height="9.6" rx="4.8" fill="#d08a50" stroke="#ffd394" strokeWidth="1.4"/>
        <path d="M-5 0l2 -2 3 4 3 -4 2 2" stroke="#714225" fill="none" strokeWidth="1.4"/>
      </g>;
    })}
    <g transform={`translate(${x} ${cy})`}>
      <ellipse rx={rx} ry={ry} fill={at('nucleus')} stroke="#152348" strokeWidth="3" />
      {Array.from({ length: 58 }, (_, i) => <ellipse key={i}
        cx={.86 * rx * Math.sqrt(i / 58) * Math.cos(i*2.4)} cy={.86 * ry * Math.sqrt(i / 58) * Math.sin(i*2.4)}
        rx={i%3+2} ry={i%4+2} opacity=".42" fill={i%3 === 0 ? '#26366c' : '#cdd5ff'} />)}
      <ellipse rx={rx} ry={ry} fill={at('compact')} opacity={compact}/>
      <g opacity={1 - ramp(t, .07, .41)} fill="none" strokeLinecap="round">
        {[0, 1, 2, 3].map(i => <path key={i} transform={`translate(0 ${i*6})`}
          d={`M-92 ${ry-13} Q-67 ${ry+13} -29 ${ry+8}`} stroke={capColor} strokeWidth="4"/>)}
        {[0,1,2].map(i => <circle key={i} cx={(-33 + 11*i)*(1-cap)} cy={ry+6+i*5} r={3.5} fill="#bafbf3"/>)}
      </g>
      <path d={`M${-cx} ${dy} A${rx + 4} ${ry + 4} 0 0 0 ${cx} ${dy} Q0 ${dy - 23 * cap} ${-cx} ${dy}Z`}
        fill={at('cap')} stroke="#b5fff2" strokeWidth="1.9" opacity={ramp(t, .035, .115)} />
      {cap > .35 && <path d={`M${-.55 * cx} ${ry-8}Q0 ${ry+8} ${.54 * cx} ${ry-8}`}
        fill="none" stroke="#e8fffc" opacity={cap * .56} strokeWidth="2.4" strokeLinecap="round"/>}
    </g>
    <Leader left x={x - 3} y={neck} ty={177} title={coil > .82 ? 'Lepoa' : 'Zentrioloa'} hue={amber}/>
    <Leader left x={x - rx * .37} y={cy - ry * .28} ty={328} title="Nukleoa" hue="#c2ccff"/>
    <Leader left x={x-64} y={cy + ry + 6} ty={436} title="Golgi aparatua" hue={capColor} opacity={1-ramp(t,.08,.2)}/>
    <Leader left x={x - 2} y={cy + ry - 6} ty={456} title="Akrosoma" hue={capColor} opacity={ramp(t,.15,.25)}/>
    <Leader x={x + bend * .62} y={tailEnd+1} ty={79} title="Buztana" opacity={ramp(t,.3,.39)}/>
    <Leader x={tracked.mx} y={tracked.my} ty={205} title="Mitokondrioak" hue={amber} />
    <Leader x={x+radius*.82} y={cy - radius*.34} ty={332} title="Zitoplasma" opacity={1-ramp(t,.51,.63)}/>
    <Leader x={dropletX} y={dropletY} ty={382} title="Galdutako zitoplasma" opacity={ramp(t,.63,.74)*(1-ramp(t,.88,.97))}/>
    <Leader x={x+17} y={neck - 26} ty={321} title="Tarteko atala" opacity={ramp(t,.8,.93)}/>
    <text x="976" y="516" textAnchor="end" fill="#a5b2c7" fontSize="18">Buztanaren luzera laburtuta</text>
  </svg>;
}
