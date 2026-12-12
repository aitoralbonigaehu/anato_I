'use client';

import { C, Label, Note, Part, bezier, lerp, polyline, seg, tube, type Pt, type SceneProps } from '@/components/kit';
import { Lining, Muscle, SPACE } from './uterus-plate';
import { memo } from 'react';
import { Conceptus, ConceptusDefs } from './conceptus';
import { conceptusAt, U_T, CAVITY_ENTRY, cavityProgress, piece, stageOf, wavy, plateStop } from './Tract';

/**
 * 4.1 Emakumearen ugal aparatua, the whole organ: the uterus in a frontal cut with its three
 * regions — fundus (above the openings of the tubes), body (with the triangular cavity) and cervix
 * (continuing into the vagina) — plus the tubes and ovaries, so the parts named in the notes can
 * be seen and pointed at. The wall keeps its three layers: perimetrium, myometrium, endometrium
 * (progestational, with its glands). The organ itself does not move; the conceptus travels it in
 * step with the "aparatua" view (same stage time): right ovary → tube → cavity → implantation.
 */

const CX = 500;
const FUNDUS = 'M348 190 C347 126 415 99 500 99 S653 126 652 190';
const BODY = 'C649 252 563 332 550 392';
const NECK = 'C545 426 576 484 531 499 Q505 508 505 493 L495 493 Q495 508 469 499 C424 484 455 426 450 392';
const BACK = 'C437 332 351 252 348 190';
const ORGAN = [FUNDUS,BODY,NECK,BACK,'Z'].join(' ');
const fmt = (pts: Pt[]) => pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' L');

/** Vaginal rugae: transverse folds of the mucosa (context). */
const RUGAE = Array.from({ length: 6 }, (_, i) => {
  const y = 470 + i * 21;
  const w = 92 - i * 2;
  return `M${CX - w},${y} q${w / 2},${5 + (i % 2) * 3} ${w},0 t${w},0`;
});

/** Tube centreline on one side, from the uterine corner (u = 0) to the abdominal opening (u = 1). */
function tubeLine(s: 1 | -1) {
  const P = (px: number, py: number): Pt => [CX + s * (px - CX), py];
  const a = bezier(P(590, 189), P(652, 178), P(690, 150), P(742, 132));
  const b = bezier(P(742, 132), P(806, 110), P(866, 160), P(852, 226));
  return polyline([...Array.from({ length: 24 }, (_, i) => a(i / 24)), ...Array.from({ length: 25 }, (_, i) => b(i / 24))].map((q): Pt => [q.x, q.y]));
}
const RIGHT = tubeLine(1);
const LEFT = tubeLine(-1);

/** Ovaries: follicles in growth; on the right one the mature follicle that ovulates and then the corpus luteum. */
const OV_R: Pt = [790, 286];
const FOLLICLE: Pt = [826, 266];

/** One side: tube from the uterine corner over the ovary, the ovary and the fimbriae. `s` = +1 right, −1 left. */
const Side = memo(function Side({ s, rupture, luteum, reach = 0 }: { s: 1 | -1; rupture: number; luteum: number; reach?: number }) {
  const x = (v: number) => CX + s * (v - CX);
  const c = s === 1 ? RIGHT : LEFT;
  // Narrow isthmus → wider ampulla → trumpet-shaped infundibulum.
  const hw = (u: number) => lerp(8, 14.8, Math.min(1, u / 0.55)) + 8.3 * Math.max(0, (u - 0.86) / 0.14) ** 2;
  const wall = tube(c, hw, 0, 1, 124);
  const lumen = tube(c, (u) => hw(u) * 0.45 + 2.5 * Math.max(0, (u - 0.86) / 0.14) ** 2, 0, 1, 124);
  const shine = tube(c, (u) => hw(u) * 0.72, 0, 0.98, 124);
  // Fimbriae: tapered fingers fanning out from the rim of the infundibulum, towards the ovary.
  const e = c(1);
  const basePoint = c(0.991);
  const [tx, ty] = [e.x - basePoint.x, e.y - basePoint.y].map(v=>v/Math.hypot(e.x - basePoint.x, e.y - basePoint.y));
  const fim = [-1, -0.6, -0.2, 0.2, 0.6, 1].map((k, i) => {
    const r = hw(1) - 5.5;
    const base: Pt = [e.x + e.nx * r * k - tx * 5, e.y + e.ny * r * k - ty * 5];
    const ang = Math.atan2(ty, tx) + (e.nx * -ty + e.ny * tx) * k * 0.86 + 0.32*reach;
    const L = 23 + ((i * 5) % 3) * 5 + reach*(19+i%3*3);
    const tip: Pt = [base[0] + Math.cos(ang) * L, base[1] + Math.sin(ang) * L];
    const bend = (i % 2 ? 1 : -1) * 5 - 3*reach;
    const mid: Pt = [(base[0] + tip[0]) / 2 - Math.sin(ang) * bend, (base[1] + tip[1]) / 2 + Math.cos(ang) * bend];
    // From the tip (rounded cap) back to the rim, widening.
    return tube(bezier(tip, mid, mid, base), (u) => lerp(1.75, 4.65, u)+0.96*Math.sin(5.5*u), 0, 1, 32, true);
  });
  const ov: Pt = [x(OV_R[0]), OV_R[1]];
  const fol: Pt = [x(FOLLICLE[0]), FOLLICLE[1]];
  return (
    <g>
      <path d={`M${x(627)} 239 Q${x(690)} 246 ${x(757)} 282`} stroke="#b96367" strokeWidth="10" fill="none" />
      <path d={`M${x(627)} 237 Q${x(690)} 244 ${x(757)} 280`} stroke="#f8b5a2" strokeWidth="3" fill="none" />
      <Part id="obulutegia">
        <ellipse cx={ov[0]} cy={ov[1]} rx={54} ry={34} transform={`rotate(${s * -14} ${ov[0]} ${ov[1]})`} fill="url(#w1u-ovary)" stroke="#ffb38f" strokeWidth={2.8} />
        <ellipse cx={ov[0]} cy={ov[1]} rx={54} ry={34} transform={`rotate(${s * -14} ${ov[0]} ${ov[1]})`} fill="none" stroke="#904333" strokeDasharray="1 3" strokeWidth="3" opacity=".52" />
        <ellipse cx={ov[0]} cy={ov[1]} rx={54} ry={34} transform={`rotate(${s * -14} ${ov[0]} ${ov[1]})`} fill="url(#w1u-ov)" />
        {[[-36, -4, 2.4], [-26, -14, 2.8], [-13, 16, 3.2], [15, 17, 3.2], [-3, 21, 2.4], [31, 7, 3.7], [-42, 8, 2.8], [2, -20, 2.4], [16, -24, 2.1], [1, -7, 2.9]].map(([dx, dy, r], i) => (
          <circle key={`p${i}`} cx={ov[0] + s * dx} cy={ov[1] + dy} r={r} fill="#fbe6d0" stroke="rgba(90,50,30,0.45)" strokeWidth={0.7} />
        ))}
        {[[-16, -5, 8], [11, 3, 10.1], [-30, 11, 6], [14, -14, 4.6]].map(([dx, dy, r], i) => (
          <g key={`a${i}`}>
            <circle cx={ov[0] + s * dx} cy={ov[1] + dy} r={r} fill="#e7986b" stroke="#8f4438" strokeWidth={1.9} />
            {r > 6 && <circle cx={ov[0] + s * dx + r * 0.15} cy={ov[1] + dy - r * 0.1} r={r * 0.62} fill="#fbf3d9" />}
            <circle cx={ov[0] + s * dx - r * 0.42} cy={ov[1] + dy + r * 0.3} r={r * 0.28} fill={C.oocyte} />
          </g>
        ))}
      </Part>
      {s === 1 && (
        <>
          <Part id="folikulu-heldua" show={1 - luteum}>
            <g opacity={1 - luteum}>
              <circle cx={fol[0]} cy={fol[1]} r={13.4} fill="#de8653" stroke="#9e433b" strokeWidth={2} />
              <circle cx={fol[0]} cy={fol[1]} r={11.8} fill="#f7c37a" stroke="#fff1c8" strokeDasharray="1.7 1.1" strokeWidth="2.6" />
              {rupture>0 && <path d="M819 269 L831 251 L842 261 L830 272Z" fill="#822b40" opacity={rupture}/>}
              <circle cx={fol[0] + 1.5} cy={fol[1] - 1.5} r={8.5} fill="#f7efcf" opacity={1 - rupture} />
              <circle cx={fol[0] - 4} cy={fol[1] + 4} r={3.4} fill={C.oocyte} opacity={1 - rupture} />
            </g>
          </Part>
          <Part id="gorputz-luteoa" show={luteum}>
            <g opacity={luteum}>
              <path d={wavy(fol, 13, 2.1, 8, 0)} fill="#efc860" stroke="rgba(120,80,20,0.65)" strokeWidth={1} />
              <path d={wavy(fol, 4.5, 1, 5, 1.3)} fill="#8f4630" />
            </g>
          </Part>
        </>
      )}
      <Part id="finbriak">
        {fim.map((f, i) => (
          <g key={i}>
            <path d={f.d} fill="url(#w1u-tube)" />
            <path d={f.d} fill="none" stroke="#632638" strokeWidth={0.9} />
            <path d={s===1 ? f.left : f.right} fill="none" stroke="#ffae91" strokeWidth={1.45}/>
          </g>
        ))}
      </Part>
      <Part id="umetoki-tronpa">
        <path d={wall.d} fill="url(#w1u-tube)" />
        <path d={lumen.d} fill="#42172b" stroke="#ffbba0" strokeWidth="1.65" />
        <path d={s === 1 ? shine.right : shine.left} fill="none" stroke="#682139" strokeDasharray="8 2 3 2" strokeWidth="1.95" opacity=".61"/>
        <path d={s === 1 ? shine.left : shine.right} fill="none" stroke="rgba(255,245,223,0.58)" strokeWidth={1.6} />
        <g fill="none" stroke="rgba(60,10,30,0.45)" strokeWidth={1}>
          <path d={wall.left} />
          <path d={wall.right} />
        </g>
      </Part>
    </g>
  );
});

// Route through the cavity: from the right tubal opening, free in the cavity, to the wall near the fundus.
const CAV: Pt[] = [[590,189],[549,222],[525,243],[508,173]];

export function UterusParts({ t }: SceneProps) {
  const rupture = seg(t, 0.13, 0.16);
  const luteum = seg(t, 0.28, 0.4);
  const reach = seg(t,0.065,0.141)*(1-seg(t,0.22,0.312));
  // The conceptus, in step with the "aparatua" view.
  const mouth = RIGHT(1);
  let pos: Pt = [FOLLICLE[0] - 4, FOLLICLE[1] + 4];
  let uDone = 1; // how much of the tube (from its abdominal end) has been travelled
  if (t >= 0.14 && t < CAVITY_ENTRY) {
    const k = seg(t, 0.14, 0.17);
    const u = piece(U_T, t);
    const q = RIGHT(Math.max(0, 1 - u));
    pos = t < 0.17 ? [lerp(pos[0], mouth.x, k), lerp(pos[1], mouth.y, k)] : [q.x, q.y];
    uDone = Math.max(0, 1 - u);
  } else if (t >= CAVITY_ENTRY) {
    uDone = 0;
    const k = cavityProgress(t);
    const i = Math.min(2, Math.floor(k));
    const f = k - i;
    pos = [lerp(CAV[i][0], CAV[i + 1][0], f), lerp(CAV[i][1], CAV[i + 1][1], f)];
  }
  const st = stageOf(t);
  const stop = plateStop(t);
  const travelled = t >= 0.17 ? tube(RIGHT, () => 0.01, uDone, 1, 48).left : '';
  const { f, corona, polar, mass, rot } = t >= 0.14 ? conceptusAt(t) : { f: null };
  const cavPath = [...CAV.slice(0, t < 0.74 ? 1 : t < 0.841 ? 2 : 3), pos];
  const implanted = seg(t, 0.92, 0.96);
  return (
    <g>
      <ConceptusDefs id="w1u-cell" />
      <defs>
        <radialGradient id="w1u-ovary" cx=".40" cy=".35" r=".69">
          <stop stopColor="#f4c884" /><stop offset=".68" stopColor="#cf7857"/><stop offset="1" stopColor="#ac4a46"/>
        </radialGradient>
        <linearGradient id="w1u-lining" x1="0" x2=".28" y1="0" y2="1">
          <stop stopColor="#fda695"/><stop offset=".48" stopColor="#e28087"/><stop offset="1" stopColor="#c4576e"/>
        </linearGradient>
        <clipPath id="w1u-space"><path d={SPACE}/></clipPath>
        <clipPath id="w1u-lens"><circle r="74"/></clipPath>
        <linearGradient id="w1u-tube" x1="0" x2="0.22" y1="0" y2="1">
          <stop stopColor="#ffc2b5" /><stop offset=".46" stopColor="#e57883" /><stop offset="1" stopColor="#ad415e" />
        </linearGradient>
        <radialGradient id="w1u-myo" cx="47%" cy="35%" r="67%" gradientUnits="objectBoundingBox">
          <stop stopColor="#8c2c3d" /><stop offset=".62" stopColor="#c85048" /><stop offset=".92" stopColor="#ec7763" /><stop offset="1" stopColor="#983b4a" />
        </radialGradient>
        <clipPath id="w1u-border"><path d={ORGAN}/></clipPath>
        <radialGradient id="w1u-light" gradientUnits="userSpaceOnUse" cx={CX - 70} cy={150} r={320}>
          <stop offset="0" stopColor="#fff" stopOpacity={0.16} />
          <stop offset="0.5" stopColor="#fff" stopOpacity={0} />
          <stop offset="1" stopColor="#1a0608" stopOpacity={0.34} />
        </radialGradient>
        <radialGradient id="w1u-ov" cx="36%" cy="30%" r="78%">
          <stop offset="0" stopColor="#fff" stopOpacity={0.24} />
          <stop offset="0.55" stopColor="#fff" stopOpacity={0} />
          <stop offset="1" stopColor="#2a140a" stopOpacity={0.3} />
        </radialGradient>
        <radialGradient id="w1u-glow">
          <stop offset="0" stopColor="#ffb86b" stopOpacity={0.7} />
          <stop offset="0.45" stopColor="#ffb86b" stopOpacity={0.2} />
          <stop offset="1" stopColor="#ffb86b" stopOpacity={0} />
        </radialGradient>
        <linearGradient id="w1u-cav" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#651f37" />
          <stop offset="1" stopColor="#280e20" />
        </linearGradient>
      </defs>

      {/* Vagina: context only (not one of the studied structures) */}
      <g pointerEvents="none">
        <path d={`M${CX - 122},452 C${CX - 122},540 ${CX - 100},590 ${CX - 100},618 L${CX + 100},618 C${CX + 100},590 ${CX + 122},540 ${CX + 122},452`} fill="rgba(200,120,140,0.16)" stroke="rgba(230,150,170,0.5)" strokeWidth={1.6} />
        <g fill="none" stroke="rgba(230,150,170,0.22)" strokeWidth={1.2}>
          {RUGAE.map((d, i) => (
            <path key={i} d={d} />
          ))}
        </g>
        <text x={CX} y={600} textAnchor="middle" fill="#c9a0aa" fontSize={11} letterSpacing="0.14em" style={{ textTransform: 'uppercase' }}>
          Bagina
        </text>
      </g>

      <path d={ORGAN} fill="#260d19" stroke="#351023" strokeWidth="6" transform="translate(0 5)" opacity=".55" />
      <Part id="miometrioa">
        <path d={ORGAN} fill="url(#w1u-myo)" />
        <g clipPath="url(#w1u-border)" fill="none">
          <Muscle />
          <path d={ORGAN} fill="url(#w1u-light)" />
        </g>
      </Part>
      <Part id="umetokiaren-fundusa"><path d={FUNDUS+'Z'} fill="transparent" /></Part>
      <Part id="umetokiaren-gorputza"><path d={'M652 190 '+BODY+' H450 '+BACK+'Z'} fill="transparent" /></Part>
      <Part id="umetokiaren-lepoa"><path d={'M550 392 '+NECK+'Z'} fill="#f3bfad" opacity=".2" /></Part>
      <Part id="perimetrioa">
        <path d={FUNDUS+' '+BODY+' M450 392 '+BACK} fill="none" stroke="#f3bdba" strokeWidth="6" />
        <path d={FUNDUS+' '+BODY+' M450 392 '+BACK} fill="none" stroke="#ffeadd" strokeWidth="1.7" transform="translate(0 -2)" />
      </Part>
      <Part id="endometrioa">
        <Lining />
      </Part>
      <Part id="umetoki-barrunbea">
        <path d={SPACE} fill="url(#w1u-cav)" />
        <g clipPath="url(#w1u-space)" fill="none">
          <path d={SPACE} stroke="#2d0b1c" strokeWidth="26" opacity=".29"/>
          <path d={SPACE} stroke="#2d0b1c" strokeWidth="12" opacity=".46"/>
          <path d={SPACE} stroke="#ffb595" strokeWidth="3" opacity=".7"/>
          <path d="M500 486V495" stroke="#280e20" strokeWidth="9" />
        </g>
      </Part>

      <Side s={1} rupture={rupture} luteum={luteum} reach={reach} />
      <Side s={-1} rupture={0} luteum={0} />
      {/* Route travelled so far (tube, then cavity) and the conceptus on its warm light */}
      <g pointerEvents="none" fill="none" stroke="#ffb86b" strokeLinecap="round" strokeLinejoin="round" opacity={0.95}>
        {travelled && <path d={travelled} strokeWidth={2.8} />}
        {t >= CAVITY_ENTRY && <path d={`M${fmt(cavPath)}`} strokeWidth={2.2} />}
      </g>
      {t >= 0.1 && (
        <g pointerEvents="none" opacity={seg(t, 0.1, 0.14)}>
          <circle cx={pos[0]} cy={pos[1]} r={26 + 6 * implanted} fill="url(#w1u-glow)" />
        </g>
      )}
      {f && (
        <Part id={st.id}>
          <circle cx={pos[0]} cy={pos[1]} r={10} fill="#3b1424" stroke="#ffde9e" strokeWidth={1.5} />
          <Conceptus f={f} x={pos[0]} y={pos[1]} s={0.062} corona={corona} polar={polar} mass={mass} rot={rot+90} id="w1u-cell" tiny />
        </Part>
      )}

      {/* Labels: tube and ovary and the wall layers on the left, the uterus itself on the right */}
      <Label id="umetoki-tronpa" x={170} y={92} ax={CX - (742 - CX)} ay={132} />
      <Label id="finbriak" x={108} y={253} ax={CX - (846 - CX)} ay={244} />
      <Label id="obulutegia" x={170} y={346} ax={CX - (790 - CX) + 30} ay={296} />
      <Label id="endometrioa" x={170} y={420} ax={CX - 74} ay={250} />
      <Label id="miometrioa" x={170} y={470} ax={CX - 112} ay={245} />
      <Label id="perimetrioa" x={170} y={520} ax={CX - 80} ay={324} />
      <Label id="umetokiaren-fundusa" x={703} y={42} ax={CX + 60} ay={138} align="start" />
      <Label id="umetoki-barrunbea" x={706} y={401} ax={CX + 18} ay={300} align="start" />
      <Label id="umetokiaren-gorputza" x={706} y={352} ax={CX + 79} ay={300} align="start" />
      <Label id="umetokiaren-lepoa" x={706} y={453} ax={CX + 38} ay={440} align="start" />

      {t<0.14 && <g pointerEvents="none" opacity={1-seg(t,0.102,0.14)} fill="#ffddc3" fontSize="16" fontWeight={550}>
        <path d="M500 390 L600 516 H684 M500 493 L600 572 H684" stroke="#ffc79e" strokeWidth="1.3" fill="none"/>
        <circle cx="500" cy="390" r="3.1"/><circle cx="500" cy="493" r="3.1"/>
        <Note x={700} y={516} size={15.5} align="start" tone="accent" show={1-seg(t,0.102,0.14)}>Barruko zuloa</Note>
        <Note x={700} y={572} size={15.5} align="start" tone="accent" show={1-seg(t,0.102,0.14)}>Kanpoko zuloa</Note>
      </g>}
      {f && <g transform="translate(704 551)" pointerEvents="none" opacity={seg(t,0.14,0.17)}>
        <circle r="76" fill="#21131f" stroke="#a16b5e" strokeWidth="1.7" />
        <circle r="71" fill="#351729" stroke="#ffcf96" strokeOpacity=".33"/>
        <g clipPath="url(#w1u-lens)">
          {t >= 0.86 && <g transform={`translate(0 ${-28*(1-implanted)})`}>
            <rect x="-78" y="-80" width="156" height="28" fill="#c3656b"/>
            <path d="M-78 -57H78" stroke="#ffbb9d" strokeWidth="12" strokeDasharray="7 1"/>
            <path d="M-76 -58H78" stroke="#91284b" strokeWidth="5.6" strokeDasharray="3 5"/>
          </g>}
          <Conceptus f={f} x={0} y={0} s={0.38} corona={corona} polar={polar} mass={mass} rot={rot+90} id="w1u-cell" />
        </g>
        <circle cx="106" cy="-19" r="12" fill="#ffca92"/>
        <text x="106" y="-14" fontSize="15" fontWeight="750" textAnchor="middle" fill="#311621">{stop.number}</text>
        <text x="126" y="-13" fontSize="16" fontWeight="600" fill="#ffdbad">{stop.name}</text>
        <text x="94" y="16" fontSize="20" fontWeight="550" fill="#fff3df">{st.hud.join('')}</text>
      </g>}
    </g>
  );
}
