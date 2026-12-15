'use client';

import { memo, useId } from 'react';
import { lerp, lin, rand } from '@/lib/sim/anim';
import type { Pt } from '@/lib/sim/geometry';

// Local coordinates are relative to the centre of the follicle.
const polar = (r: number, a: number): Pt => [r * Math.cos(a * Math.PI / 180), r * Math.sin(a * Math.PI / 180)];
const smooth = (t: number, from: number, to: number) => {
  const u = lin(t, from, to);
  return u * u * (3 - 2 * u);
};

// The cells tile an annulus. Changing the height of a sector turns the flattened
// epithelium into a cuboidal one without replacing the cells during scrubbing.
function Sector({ id, inner, outer, count }: { id: string; inner: number; outer: number; count: number }) {
  const [x, y] = polar(outer, 180 / count);
  const [u, v] = polar(inner, 180 / count);
  const h = outer - inner;
  return (
    <g>
      <path d={`M${u},${-v} Q${(x + u) / 2},${-y * 1.03} ${x},${-y} Q${2 * outer - x + h * 0.1},0 ${x},${y} L${u},${v} Q${2 * inner - u},0 ${u},${-v}Z`}
        fill={`url(#${id}-cell)`} stroke="#393e69" strokeWidth="1.1" />
      <g transform={`translate(${inner + h * 0.52} 0) scale(${h * 0.29} ${(y + v) * 0.28})`}>
        <circle r="1" fill={`url(#${id}-dna)`} />
        <circle cx="0.22" cy="-0.28" r="0.25" fill="#211e47" />
        <circle cx="-0.36" cy="0.23" r="0.13" fill="#d3cdfa" opacity="0.65" />
      </g>
    </g>
  );
}

const Ring = memo(function Ring({ href, count }: { href: string; count: number }) {
  return Array.from({ length: count }, (_, i) => (
    <use key={i} href={href} transform={`rotate(${i * 360 / count}) scale(${1 + (rand(i + count) - 0.5) * 0.018} 1)`}
      opacity={0.74 + 0.26 * rand(i + count * 2)} />
  ));
});

// Only the scale of these tissues changes with t. Keep all their nuclei and
// fibres in stable positions, including when traversing the sequence backwards.
const Tissues = memo(function Tissues({ id }: { id: string }) {
  return (
    <defs>
      <radialGradient id={`${id}-cell`} cx="42%" cy="35%" r="75%">
        <stop stopColor="#d2d7ff" />
        <stop offset="0.7" stopColor="#919fd6" />
        <stop offset="1" stopColor="#6872ab" />
      </radialGradient>
      <radialGradient id={`${id}-dna`} cx="35%" cy="30%" r="70%">
        <stop stopColor="#7274af" />
        <stop offset="1" stopColor="#2b2c5e" />
      </radialGradient>
      <radialGradient id={`${id}-cytoplasm`} cx="38%" cy="33%" r="70%">
        <stop stopColor="#fff1d9" />
        <stop offset="0.72" stopColor="#f8b8a1" />
        <stop offset="0.94" stopColor="#eb8f85" />
        <stop offset="1" stopColor="#bd6064" />
      </radialGradient>
      <radialGradient id={`${id}-nucleus`} cx="37%" cy="35%" r="67%">
        <stop stopColor="#ffe6e3" />
        <stop offset="0.8" stopColor="#e9a1af" />
        <stop offset="1" stopColor="#ab576e" />
      </radialGradient>
      <radialGradient id={`${id}-fluid`} gradientUnits="userSpaceOnUse" cx="-42" cy="-55" r="239">
        <stop stopColor="#d6f7f9" />
        <stop offset="0.56" stopColor="#90d5e8" />
        <stop offset="0.88" stopColor="#56a8cb" />
        <stop offset="1" stopColor="#367ba2" />
      </radialGradient>
      <radialGradient id={`${id}-pocket`} cx="35%" cy="30%" r="72%">
        <stop stopColor="#e0fbff" />
        <stop offset="0.74" stopColor="#89d5eb" />
        <stop offset="1" stopColor="#4e9dc4" />
      </radialGradient>
      <radialGradient id={`${id}-shade`} cx="32%" cy="26%" r="77%">
        <stop stopColor="#e6ecff" stopOpacity="0.13" />
        <stop offset="0.7" stopColor="#362553" stopOpacity="0.06" />
        <stop offset="1" stopColor="#241643" stopOpacity="0.45" />
      </radialGradient>
      <radialGradient id={`${id}-stroma`}>
        <stop offset="0.81" stopColor="#b88750" />
        <stop offset="0.89" stopColor="#f2c889" />
        <stop offset="0.95" stopColor="#e3b879" stopOpacity="0.65" />
        <stop offset="1" stopColor="#e3b879" stopOpacity="0" />
      </radialGradient>
      <g id={`${id}-fibres`}>
        <circle r="262" fill={`url(#${id}-stroma)`} />
        {Array.from({ length: 92 }, (_, i) => (
          <g key={i} transform={`rotate(${i * 137.5}) translate(${234 + 17 * rand(i)} 0) rotate(${rand(i + 8) * 22 - 11})`}>
            <path d="M-1 -31 Q10 -4 -1 31 Q-7 0 -1 -31Z" fill={i % 3 ? '#ffe4a3' : '#dfa868'} opacity="0.64" />
            <ellipse rx={2.2 + rand(i)} ry={5 + 5 * rand(i + 1)} fill="#65516a" opacity="0.86" />
          </g>
        ))}
      </g>
      <g id={`${id}-theca`}>
        <circle r="222" fill="none" stroke="#dc985f" strokeWidth="16" />
        {Array.from({ length: 66 }, (_, i) => (
          <g key={i} transform={`rotate(${i * 360 / 66}) translate(${222 + 2 * rand(i)} 0) rotate(${rand(i + 3) * 24 - 12})`}>
            <ellipse rx="7.5" ry="11" fill="#f3b577" stroke="#b57b55" />
            <ellipse rx="3.5" ry="5.6" fill="#805267" />
          </g>
        ))}
      </g>
      <g id={`${id}-granulosa`}>
        <circle r="214" fill="#626998" />
        {Array.from({ length: 10 }, (_, i) => {
          const outer = 214 - i * 19;
          const count = Math.round((outer - 9.5) * 2 * Math.PI / 19);
          const row = `${id}-row-${i}`;
          return (
            <g key={i} transform={`rotate(${i * 77})`}>
              <defs><g id={row}><Sector id={id} count={count} inner={outer - 19} outer={outer} /></g></defs>
              <Ring href={`#${row}`} count={count} />
            </g>
          );
        })}
        <circle r="214" fill={`url(#${id}-shade)`} />
      </g>
      <g id={`${id}-egg`}>
        <circle r="100" fill={`url(#${id}-cytoplasm)`} stroke="#813748" strokeWidth="1.6" />
        {Array.from({ length: 140 }, (_, i) => (
          <ellipse key={i} transform={`rotate(${i * 137.5}) translate(${41 + 54 * rand(i)} 0) rotate(${i * 31})`}
            rx={0.8 + rand(i + 13)} ry={0.8 + 2 * rand(i + 21)} fill={i % 3 ? '#c76963' : '#fff3ce'} opacity="0.38" />
        ))}
        <circle r="95" fill="none" stroke="#ffdbc3" strokeOpacity="0.7" strokeWidth="1.8" strokeDasharray="1 3" />
        <g transform="translate(-8 -5)">
          <circle r="36" fill={`url(#${id}-nucleus)`} stroke="#883955" strokeWidth="1.6" />
          <circle r="33" fill="none" stroke="#ffd7d9" strokeWidth="1.1" strokeDasharray="4 1.5" />
          {Array.from({ length: 52 }, (_, i) => (
            <path key={i} transform={`rotate(${137 * i}) translate(${30 * Math.sqrt(rand(i))} 0) rotate(${i * 57})`}
              d="M-1 -1 Q1 -2 1 1 T3 2" stroke="#853550" strokeWidth={0.6 + rand(i + 5)} opacity="0.62" fill="none" />
          ))}
          <circle cx="8" cy="-5" r="9" fill="#793455" stroke="#a85469" strokeWidth="2" />
          <circle cx="6" cy="-8" r="3" fill="#c17d98" />
        </g>
      </g>
    </defs>
  );
});

function Label({ at, y, text, right, opacity = 1, color = '#d7e0ff' }: {
  at: Pt; y: number; text: string; right?: boolean; opacity?: number; color?: string;
}) {
  if (opacity <= 0) return null;
  const [x, lineY] = at;
  const lines = text.split('\n');
  const d = `M${right ? 776 : 224} ${y} H${right ? 742 : 258} L${500 + x} ${270 + lineY}`;
  return (
    <g opacity={opacity}>
      <path d={d} fill="none" stroke="#0c131d" strokeWidth="4" strokeOpacity="0.74" />
      <path d={d} fill="none" stroke={color} strokeWidth="1.7" />
      <circle cx={500 + x} cy={270 + lineY} r="4.3" fill={color} stroke="#101725" strokeWidth="2" />
      <text fill={color} fontSize="22" fontWeight="600" textAnchor={right ? 'start' : 'end'}>
        {lines.map((line, i) => (
          <tspan key={i} x={right ? 788 : 212} y={y + 7 + (i - (lines.length - 1) / 2) * 25}>{line}</tspan>
        ))}
      </text>
    </g>
  );
}

export function FollicleDetail({ t }: { t: number }) {
  const id = useId();
  const cuboid = smooth(t, 0, 0.22);
  const layers = smooth(t, 0.22, 0.44);
  const pockets = smooth(t, 0.48, 0.64);
  const merge = smooth(t, 0.62, 0.89);
  const growth = smooth(t, 0.52, 1);
  const theca = smooth(t, 0.41, 0.61);
  const egg = 129 + 3 * cuboid - 30 * layers - 20 * pockets - 49 * growth;
  const zona = (4 * smooth(t, 0.13, 0.25) + 8 * layers) * (1 - 0.5 * growth);
  const height = 13 + 28 * cuboid - 15 * layers - 4 * pockets - 9 * growth;
  const corona = egg + zona + height;
  const wall = lerp(corona, 196, layers) + 18 * smooth(t, 0.42, 1);
  const scale = wall / 214;
  const shift = 130 * growth;
  const [ox, oy] = polar(shift, 66);
  const onEgg = (r: number, angle: number): Pt => {
    const [x, y] = polar(r, angle);
    return [ox + x, oy + y];
  };

  // Each pocket grows from its own centre. Their union has a single fill so
  // internal borders disappear as the small cavities become one antrum.
  const spaces = [-185, -149, -118, -84, -45, -14].map((angle, i) => {
    const radius = lerp((18 + 10 * rand(i)) * smooth(t, 0.47 + i * 0.009, 0.64), 177 * scale, merge);
    const center = polar((131 + 13 * rand(i)) * (1 - merge), angle);
    return { center, radius, angle };
  });
  const fluidPath = (border: number) => spaces.map(({ center: [x, y], radius, angle }) => {
    if (radius < 0.1) return '';
    const rx = radius * lerp(0.78, 1, merge) + border;
    const ry = radius * lerp(1.24, 1, merge) + border;
    const [dx, dy] = polar(rx, angle);
    return `M${x - dx},${y - dy}a${rx},${ry} ${angle} 0 0 ${2 * dx},${2 * dy}a${rx},${ry} ${angle} 0 0 ${-2 * dx},${-2 * dy}Z`;
  }).join(' ');
  const late = smooth(t, 0.7, 0.81);
  const antrum = smooth(t, 0.65, 0.74);
  const [px, py] = spaces[1].center;
  const epithelium = t < 0.12 ? 'Zelula folikular\nlauak' : t < 0.3 ? 'Epitelio-zelula\nkubikoak' : 'Geruza pikorduna';
  return (
    <svg viewBox="0 0 1000 540" width="100%" height="100%" aria-hidden="true">
      <Tissues id={id} />
      <g transform="translate(500 270)">
        <g transform={`scale(${scale})`}>
          <use href={`#${id}-fibres`} />
          <use href={`#${id}-theca`} opacity={theca} />
          <use href={`#${id}-granulosa`} />
          <circle r="215" fill="none" stroke="#f8daa9" strokeWidth="2" />
        </g>
        {t > 0.47 && (
          <g>
            <defs>
              {/* Leave a mound of granulosa continuous with the wall below the oocyte. */}
              <clipPath id={`${id}-lumen`}>
                <path transform={`rotate(-24) translate(0 ${shift}) scale(${corona})`}
                  d="M-9 -9 H9 V9 H-9Z M-4 5 L-1.86 0.55 C-1.2 0.44 -1.08 0.28 -0.94 -0.27 Q0 -0.8 0.94 -0.27 C1.08 0.28 1.2 0.44 1.86 0.55 L4 5Z" clipRule="evenodd" />
              </clipPath>
            </defs>
            <g clipPath={`url(#${id}-lumen)`} opacity={smooth(t, 0.47, 0.54)}>
              <path d={fluidPath(2.5)} fill="#304e77" />
              <path d={fluidPath(1)} fill="#c4f6ff" />
              <path d={fluidPath(0)} fill={`url(#${id}-fluid)`} />
              {antrum < 1 && spaces.map(({ center: [x, y], radius, angle }) => (
                <ellipse key={angle} cx={x} cy={y} rx={radius * 0.78} ry={radius * 1.24}
                  transform={`rotate(${angle} ${x} ${y})`} fill={`url(#${id}-pocket)`} opacity={1 - smooth(t, 0.6, 0.67)} />
              ))}
            </g>
          </g>
        )}
        <g transform={`translate(${ox} ${oy})`}>
          <defs>
            <g id={`${id}-corona`}><Sector id={id} inner={egg + zona} outer={corona} count={20} /></g>
          </defs>
          <circle r={corona} fill="#555587" stroke="#393454" strokeWidth="1.5" />
          <Ring href={`#${id}-corona`} count={20} />
          {zona > 0 && (
            <g opacity={smooth(t, 0.13, 0.2)}>
              <circle r={egg + zona} fill="#e54d68" stroke="#98324b" strokeWidth="1.4" />
              <circle r={egg + zona * 0.56} fill="none" stroke="#ffa6ae" strokeWidth={zona * 0.47} strokeDasharray="1.5 2" />
            </g>
          )}
          <use href={`#${id}-egg`} transform={`scale(${egg / 100})`} />
        </g>
      </g>
      <Label at={polar(wall - lerp(height * 0.48, 11, layers), -140)} y={100} text={epithelium} />
      <Label at={onEgg(egg * 0.22, -160)} y={237} text="Nukleoa" color="#ffccd4" opacity={1 - smooth(t, 0.46, 0.52)} />
      <Label at={[lerp(px, -68, antrum), lerp(py, -40, antrum)]} y={222}
        text={t < 0.68 ? 'Likidoz betetako\nbarrunbe txikiak' : 'Folikuluaren\nantroa'} color="#acf0ff" opacity={smooth(t, 0.52, 0.57)} />
      <Label at={onEgg(egg + zona / 2, 160 + 51 * late)} y={388 - 47 * late} text="Alde peluzidoa" color="#ffacb7" opacity={smooth(t, 0.16, 0.22)} />
      <Label at={onEgg(corona - height / 2, 155)} y={485} text="Koroa erradiatua" opacity={late} />
      <Label right at={polar(242 * scale, -35)} y={135} text={"Obulutegiaren\nehun konektiboa"} color="#ffe0a6" opacity={1 - theca} />
      <Label right at={polar(243 * scale, -43)} y={80} text="Kanpoko teka" color="#ffe0a6" opacity={theca} />
      <Label right at={polar(222 * scale, -23)} y={186} text="Barruko teka" color="#ffc593" opacity={theca} />
      <Label right at={onEgg(egg * 0.63, 8)} y={287 + 88 * growth} text={"Obozito\nprimarioa"} color="#ffcab3" />
      <Label right at={onEgg(corona + 10, 28)} y={482} text="Kumulu ooforoa" opacity={late} />
    </svg>
  );
}
