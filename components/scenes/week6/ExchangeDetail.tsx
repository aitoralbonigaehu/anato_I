import { useId } from 'react';

// w6/4/p18. Longitudinal sections through two free villi. Distances are schematic.
const arc = Math.PI * 102;
const ease = (t: number, start: number, end: number) => {
  const u = Math.max(0, Math.min(1, (t - start) / (end - start)));
  return u * u * (3 - 2 * u);
};

// The same coordinates drive the capillary lining, its nuclei and the cells in the lumen.
// Distance zero starts the bend, after the ascending straight segment.
function loop(d: number, offset = 0) {
  const a = Math.min(Math.PI, Math.max(0, d / 102));
  const x = -(102 + offset) * Math.cos(a);
  const y = 172 - (102 + offset) * Math.sin(a) + Math.max(0, -d, d - arc);
  return { x, y, angle: a * 180 / Math.PI - 90, bend: Math.sin(a) };
}

function vessel(r: number, narrowing: number) {
  const edge = (side: number) => Array.from({ length: 41 }, (_, i) => {
    const u = (side === 1 ? i : 40 - i) / 40;
    const width = r - narrowing * 20 * Math.sin(Math.PI * u);
    const { x, y } = loop(arc * u, side * width);
    return `${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join(' L');
  return `M${-102 - r} 450 L${edge(1)} V450 H${102 - r} L${edge(-1)} V450 Z`;
}

const wall = 'M-179 450 C-194 346 -171 309 -173 188 C-175 88 -119 -5 -8 0 C93 4 175 51 174 172 C172 281 195 343 174 450 Z';
const core = 'M-156 450 C-170 345 -147 295 -150 185 C-152 80 -89 17 -8 22 C74 27 153 58 151 172 C149 281 171 343 151 450 Z';
const membraneEdge = vessel(38, 0);
const healthyLining = vessel(33, 0);
const healthyLumen = vessel(26, 0);
const nuclei = [
  [-173, 370, -88], [-169, 339, -83], [-162, 256, -90], [-162, 221, -79], [-161, 168, -92],
  [-155, 124, -76], [-146, 97, -59], [-119, 60, -45], [-101, 43, -30], [-69, 25, -25],
  [-18, 11, -4], [4, 12, 6], [46, 19, 13], [78, 29, 21], [112, 50, 37],
  [134, 73, 56], [154, 113, 70], [162, 149, 83], [163, 201, 88], [167, 269, 85],
  [172, 312, 87], [172, 343, 92], [170, 376, 94],
];

function Histology({ id }: { id: string }) {
  return (
    <defs>
      <radialGradient id={`${id}-pool`} cx=".49" cy=".55" r=".7">
        <stop stopColor="#b04254" />
        <stop offset=".58" stopColor="#702035" />
        <stop offset="1" stopColor="#241823" />
      </radialGradient>
      <linearGradient id={`${id}-stroma`}>
        <stop stopColor="#d88374" />
        <stop offset=".45" stopColor="#ffdebc" />
        <stop offset=".76" stopColor="#ffc5a4" />
        <stop offset="1" stopColor="#d9867b" />
      </linearGradient>
      <linearGradient id={`${id}-syncytium`} x2=".95" y2=".37">
        <stop stopColor="#309572" />
        <stop offset=".33" stopColor="#86e4ae" />
        <stop offset=".68" stopColor="#59c698" />
        <stop offset="1" stopColor="#267e68" />
      </linearGradient>
      <linearGradient id={`${id}-lumen`}>
        <stop stopColor="#182f61" />
        <stop offset=".16" stopColor="#324f8e" />
        <stop offset=".7" stopColor="#62447e" />
        <stop offset="1" stopColor="#452643" />
      </linearGradient>
      <radialGradient id={`${id}-disc`} cx=".47" cy=".46" r=".57">
        <stop stopColor="#ff998e" />
        <stop offset=".35" stopColor="#b82843" />
        <stop offset=".69" stopColor="#ff7275" />
        <stop offset="1" stopColor="#99203b" />
      </radialGradient>
      <g id={`${id}-cell`}>
        <ellipse rx="16" ry="10" cy="2" fill="#260d28" opacity=".3" />
        <ellipse rx="16" ry="10" fill={`url(#${id}-disc)`} stroke="#ff9891" strokeWidth=".8" />
        <path d="M-12 -4 Q-6 -10 6 -7" fill="none" stroke="#ffd4bc" strokeWidth="1.5" opacity=".8" />
      </g>
      <pattern id={`${id}-fibrin`} width="80" height="66" patternUnits="userSpaceOnUse">
        <rect width="80" height="66" fill="#dc873c" />
        <path d="M0 5 Q35 9 80 46 M0 46 Q19 53 60 22 T80 5 M0 23 Q34 19 80 56 M0 56 Q24 66 64 30 L80 23 M18 0 Q28 26 65 66 M65 0 Q21 39 18 66" fill="none" stroke="#ffdda0" strokeWidth="3" />
        <path d="M0 9 L80 35 M0 35 Q55 37 80 9 M1 0 Q26 28 45 66 M45 0 Q44 22 1 66" fill="none" stroke="#ffa958" strokeWidth="4" />
        <path d="M0 11 Q23 19 80 62 M0 62 Q38 52 80 11 M23 0 L55 66 M55 0 Q14 39 23 66" fill="none" stroke="#fff4ba" strokeWidth="2" />
      </pattern>
      <g id={`${id}-villus`}>
        <path d={wall} fill={`url(#${id}-syncytium)`} stroke="#183134" strokeWidth="4" />
        <path d={wall} fill="none" stroke="#94e9bf" strokeWidth="3" />
        <path d={wall} fill="none" stroke="#92e5b7" strokeWidth="13" strokeDasharray="2 4 1 4" opacity=".77" />
        {nuclei.map(([x, y, angle], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${angle})`}>
            <ellipse rx={8 + i % 4} ry="5" fill="#155344" />
            <ellipse cx="-3" cy="-1" rx="2.3" ry="1.7" fill="#53ac84" />
          </g>
        ))}
        <path d={core} fill={`url(#${id}-stroma)`} stroke="#92555b" strokeWidth="2" />
        <g fill="none" stroke="#ca7567" opacity=".54" strokeWidth="2">
          <path d="M-61 248 Q-28 218 -22 162 Q-10 128 35 128 M-52 150 Q-26 187 15 189 T66 229 M-58 311 Q-21 301 5 249 T55 201 M-41 379 Q33 328 50 388 M-52 345 Q1 337 27 269 T62 259" />
          <path d="M-40 115 Q-36 145 22 161 M-53 180 Q-49 199 -30 210 M-63 276 Q-45 281 -24 264 M36 310 Q5 356 -49 360 M-38 394 Q-8 367 43 405" />
        </g>
        {[[-28, 147, 53], [37, 183, 15], [-45, 237, -47], [34, 275, -68], [-27, 316, -11], [26, 355, 14]].map(([x, y, a], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}>
            <path d="M-24 0 Q-8 3 -8 14 Q-3 3 22 1 Q5 -3 4 -14 Q0 -2 -24 0" fill="#d17a74" />
            <ellipse rx="7" ry="3.6" fill="#985268" />
          </g>
        ))}
      </g>
    </defs>
  );
}

function Capillary({ id, t, narrowing }: { id: string; t: number; narrowing: number }) {
  // The basement membrane occupies more space at the apex. The endothelial layer
  // and cells follow the new inner edge, leaving both limbs of the loop patent.
  return (
    <g>
      <path d={membraneEdge} fill="#a16b9c" stroke="#744470" strokeWidth="2" />
      <path d={narrowing ? vessel(33, narrowing) : healthyLining} fill="#a0def2" stroke="#e1faff" strokeWidth="1.5" />
      <path d={narrowing ? vessel(26, narrowing) : healthyLumen} fill={`url(#${id}-lumen)`} stroke="#345079" strokeWidth="1.5" />
      {Array.from({ length: 15 }, (_, i) => {
        const d = 52 * i - 206;
        const side = i % 2 ? 1 : -1;
        const p = loop(d, side * (29 - narrowing * 20 * loop(d).bend));
        return <ellipse key={i} transform={`translate(${p.x} ${p.y}) rotate(${p.angle})`} rx="11" ry="3.3" fill="#346b9d" />;
      })}
      {Array.from({ length: 15 }, (_, i) => {
        const d = (i * 60 + t * 930) % 900 - 290;
        const pinch = narrowing * loop(d).bend;
        const p = loop(d, (1 - pinch) * Math.sin(i * 5) * 7);
        return <use key={i} href={`#${id}-cell`} transform={`translate(${p.x} ${p.y}) rotate(${p.angle + (1 - pinch) * Math.sin(i * 7) * 27}) scale(1 ${1 - .63 * pinch})`} />;
      })}
    </g>
  );
}

function Gases({ t, reduced, depth }: { t: number; reduced: number; depth: number }) {
  return (
    <g textAnchor="middle" strokeLinejoin="round">
      {[-1, 1].map(side => {
        const color = side === -1 ? '#85f7ff' : '#ffe897';
        const direction = side === -1 ? 'translate(-37 -57)' : `translate(37 ${depth}) rotate(180)`;
        const arrow = `M0 0 V${depth + 57} M-9 ${depth + 45} L0 ${depth + 57} L9 ${depth + 45}`;
        return (
          <g key={side} fill={color}>
            <text x={side * 37} y="-71" stroke="#341929" strokeWidth="6" paintOrder="stroke" fontSize="24">{side === -1 ? 'O₂' : 'CO₂'}</text>
            <g transform={direction} opacity={1 - .35 * reduced}>
              <path d={arrow} fill="none" stroke="#182338" strokeWidth="8" strokeLinecap="round" />
              <path d={arrow} fill="none" stroke={color} strokeWidth={4 - 2 * reduced} strokeLinecap="round" />
              {[0, 1, 2].map(i => {
                const u = (t * 6 + i / 3) % 1;
                return <circle key={i} cy={u * (depth + 50)} r="5.2" stroke="#152232" strokeWidth="1.5" opacity={Math.min(1, u * 10, (1 - u) * 10) * (i === 0 ? 1 : 1 - reduced)} />;
              })}
            </g>
          </g>
        );
      })}
    </g>
  );
}

function Deposits({ amount }: { amount: number }) {
  return (
    <g opacity={amount} stroke="#924c2c" strokeWidth="2">
      <path transform={`translate(0 223) scale(${amount})`}
        d="M-48 -13 Q-41 -45 -23 -36 Q-10 -25 10 -36 Q37 -53 38 -25 Q39 -9 48 1 Q52 24 30 25 Q14 53 -10 33 Q-36 21 -39 24 Q-59 21 -48 -13Z" />
      <path transform={`translate(125 45) scale(${amount}) translate(-125 -45)`}
        d="M57 9 Q58 -10 84 -12 Q102 -23 119 -6 Q138 -9 145 13 Q164 10 169 39 Q191 45 183 61 Q198 87 182 103 Q182 120 167 131 C160 68 123 26 57 9Z" />
    </g>
  );
}

export function ExchangeDetail({ t }: { t: number }) {
  const id = useId();
  const narrowing = ease(t, .08, .3);
  const amount = ease(t, .35, .55);
  const reduced = ease(t, .55, .70);
  // Fade out the entire first example before revealing an independent infarct.
  const first = 1 - ease(t, .755, .795);
  const infarct = ease(t, .805, .86);
  const outline = { stroke: '#261726', strokeWidth: 6, paintOrder: 'stroke', strokeLinejoin: 'round' } as const;
  return (
    <svg viewBox="0 0 1000 540" width="100%" height="100%" aria-hidden="true" fontSize="22" fontWeight="600" fill="#fff6ef">
      <Histology id={id} />
      <svg width="1000" height="540" overflow="hidden">
      <rect width="1000" height="540" fill={`url(#${id}-pool)`} />
      <g opacity=".86">
        {[0, 1].map(row => Array.from({ length: 11 }, (_, i) => {
          const x = (i * 98 + 62 * row + 15 * Math.sin(i * 5) + t * (360 + 120 * row)) % 1078 - 39;
          const y = 54 + row * 57 + 18 * Math.sin(i * 7 + t * 9 + row);
          return <use key={i} href={`#${id}-cell`} transform={`translate(${x} ${y}) rotate(${35 * Math.sin(i + t * 4)}) scale(1.15)`} />;
        }))}
        {[65, 134, 576, 623, 969].map((x, k) => Array.from({ length: 6 }, (_, i) => {
          const u = (i / 6 + .23 * k + t * .78) % 1;
          const y = 110 + u * 470;
          return <use key={i} href={`#${id}-cell`} opacity={ease(u, 0, .13)} transform={`translate(${x + 14 * Math.sin(i * 6 + t * 8 + k)} ${y}) rotate(${68 + 36 * Math.sin(i + t * 5)})`} />;
        }))}
      </g>
      <g opacity={first}>
        <g transform="translate(350 150)">
          <use href={`#${id}-villus`} />
          <Capillary id={id} t={t} narrowing={narrowing} />
          <g fill={`url(#${id}-fibrin)`}><Deposits amount={amount} /></g>
          <Gases t={t} reduced={reduced} depth={77} />
        </g>
        <g {...outline}>
          <text x="23" y="38" fill="#ffb5b4">Amaren odola</text>
          <text x="350" y="38" textAnchor="middle" opacity={reduced}>Truke txikiagoa</text>
          <text x="23" y={232 - 27 * narrowing}>Mintz basala</text>
          <text x="23" y="232" opacity={narrowing} fill="#f3c1ff">lodiagoa</text>
          <text x="23" y="400" fill="#bce9ff">Fetuaren</text>
          <text x="23" y="427" fill="#bce9ff">odola</text>
        </g>
        <g stroke="#281e36" strokeWidth="5" fill="none" strokeLinejoin="round">
          <path d="M24 247 H145 L253 225 M24 443 H137 L237 425" />
          <path d="M24 247 H145 L253 225 M24 443 H137 L237 425" stroke="#fff4e6" strokeWidth="2" />
          <circle cx="253" cy="225" r="5" fill="#fff4e6" strokeWidth="2" />
          <circle cx="237" cy="425" r="5" fill="#fff4e6" strokeWidth="2" />
        </g>
        <g textAnchor="middle" fill="#442338" stroke="#ffdbb9" strokeWidth="5" paintOrder="stroke" strokeLinejoin="round" fontSize="21">
          <text x="350" y="312">{narrowing * (1 - amount) > .5 ? 'Kapilar' : 'Kapilarra'}</text>
          <text x="350" y="338" opacity={narrowing * (1 - amount)}>estuagoa</text>
          <g opacity={1 - ease(t, .35, .43)}>
            <text x="350" y="454">Biloxka</text>
            <text x="350" y="480">askea</text>
          </g>
          <g opacity={ease(t, .44, .55)}>
            <text x="350" y="454">Fibrina</text>
            <text x="350" y="480">erdigunean</text>
          </g>
        </g>
        <path d="M350 287 V221" stroke="#382039" strokeWidth="2" />
        <circle cx="350" cy="221" r="4" fill="#382039" />
        <g opacity={amount}>
          <path d="M490 179 L537 132 H618" fill="none" stroke="#ffefab" strokeWidth="2" />
          <circle cx="490" cy="179" r="5" fill="#ffefab" stroke="#5d2f29" strokeWidth="2" />
          <text {...outline} x="536" y="94" fill="#ffefab">Fibrina</text>
          <text {...outline} x="536" y="120" fill="#ffefab">azalean</text>
        </g>
      </g>
      <g opacity={1 - first}>
        <path d="M0 0 H600 Q559 77 592 174 T592 363 T602 540 H0Z" fill="#272638" />
        <text x="303" y="43" textAnchor="middle" fill="#d3cfdf">Beste adibide bat</text>
        <g opacity={infarct}>
          <g transform="translate(306 188) scale(1.12 .92)">
            <use href={`#${id}-villus`} opacity=".55" />
            <path d={membraneEdge} fill="#58566a" stroke="#a9a2ad" strokeWidth="4" />
            <path d={healthyLumen} fill="#343142" />
            <path d={wall} fill="#848091" opacity=".48" />
          </g>
          <g textAnchor="middle">
            <text x="303" y="93" fontSize="29">Infartu lokala</text>
            <text x="303" y="132" fill="#e1daeb">Karenaren atal afuntzionala</text>
            <text x="306" y="370" {...outline}>Trukerik ez</text>
          </g>
        </g>
      </g>
      <g transform="translate(797 220) scale(.82)">
        <use href={`#${id}-villus`} />
        <Capillary id={id} t={t + .17} narrowing={0} />
      </g>
      <g transform="translate(797 220)"><Gases t={t + .07} reduced={0} depth={66} /></g>
      <text {...outline} x="797" y="106" textAnchor="middle">Trukeak dirau</text>
      </svg>
    </svg>
  );
}
