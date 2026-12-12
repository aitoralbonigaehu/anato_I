'use client';

import { C, Label, Note, Part, clamp, lerp, seg, smoothPath, type Pt, type SceneProps } from '@/components/kit';
import { catmull, f1 } from './trunk';

/**
 * `endodermoa` — the gut tube at the end of week 4 (notes §4).
 *  - Sagittal: mid-sagittal section of the folded C-shaped embryo (cranial left, dorsal up). The endoderm
 *    taken in by both folds is a tube from the oropharyngeal membrane to the cloacal membrane, wrapped in
 *    splanchnic mesoderm (errai orria): foregut (pharyngeal gut → pouches, thyroglossal duct; respiratory
 *    diverticulum from its ventral wall), midgut (still open to the yolk sac through the vitelline duct, which
 *    narrows as folding ends) and hindgut (cloaca, where the allantois opens). Both ends are ectodermal pits
 *    (stomodeum, proctodeum). The camera moves in on the pharyngeal region for steps 3–6.
 *  - Pharynx: count the pairs in w4/4/p10/s4–s5. The side view shows the
 *    projections of the same six levels.
 */

/** Each window starts at its beat (week4b.ts: 0, .12, .24, .34, .44, .52, .62, .76, .9) and ends before that step's done frame. */
function timing(t: number) {
  return {
    parts: seg(t, 0.12, 0.19),
    phar: seg(t, 0.24, 0.3),
    pouches: seg(t, 0.34, 0.385),
    fate: seg(t, 0.37, 0.405),
    resp: seg(t, 0.44, 0.5),
    thyro: seg(t, 0.52, 0.58),
    vit: seg(t, 0.62, 0.7),
    hind: seg(t, 0.76, 0.84),
    ends: seg(t, 0.9, 0.96),
    // Camera: in on the pharynx for steps 3–6 (t .24–.62), back out for the midgut.
    zoom: seg(t, 0.24, 0.31) * (1 - seg(t, 0.62, 0.68)),
    t,
  };
}
type Tm = ReturnType<typeof timing>;

// ---------------------------------------------------------------- colours (Langman: ectoderm blue, endoderm yellow, mesoderm red)

const ENDO = C.endoderm;
const ENDO_EDGE = '#b8891f';
const LUMEN = '#2a2110';
const SPL = '#c8505f'; // splanchnic mesoderm coat (errai orria)
const SPL_EDGE = 'rgba(120,20,40,0.55)';
const BODY = '#3c262d'; // intra-embryonic mesoderm: red family, kept low so the gut reads first
const BODY_EDGE = C.surfaceEcto;
const EXTRA = C.mesoExtra;
const AMNION_LINE = 'rgba(143,180,247,0.85)';
const AMNION_FILL = '#16223f';
const REGION = { fore: 'rgba(255,170,90,0.42)', mid: 'rgba(255,232,130,0.4)', hind: 'rgba(190,220,110,0.4)' };

// ---------------------------------------------------------------- spine helpers

interface Sm {
  p: Pt;
  /** Left-hand unit normal of the travel direction (dorsal for the body axis, which runs head → tail over the back). */
  n: Pt;
  u: number;
}

function spine(ctrl: Pt[], per = 8): Sm[] {
  const pts = catmull(ctrl, per);
  const cum = [0];
  for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const L = cum[cum.length - 1] || 1;
  return pts.map((p, i) => {
    const a = pts[Math.max(0, i - 1)];
    const b = pts[Math.min(pts.length - 1, i + 1)];
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const l = Math.hypot(dx, dy) || 1;
    return { p, n: [dy / l, -dx / l], u: cum[i] / L };
  });
}

function at(sp: Sm[], u: number): Sm {
  const v = clamp(u);
  let i = 1;
  while (i < sp.length - 1 && sp[i].u < v) i++;
  const a = sp[i - 1];
  const b = sp[i];
  const k = (v - a.u) / (b.u - a.u || 1);
  const nx = lerp(a.n[0], b.n[0], k);
  const ny = lerp(a.n[1], b.n[1], k);
  const l = Math.hypot(nx, ny) || 1;
  return { p: [lerp(a.p[0], b.p[0], k), lerp(a.p[1], b.p[1], k)], n: [nx / l, ny / l], u: v };
}

const offAt = (sp: Sm[], u: number, d: number): Pt => {
  const s = at(sp, u);
  return [s.p[0] + s.n[0] * d, s.p[1] + s.n[1] * d];
};

const range = (u0: number, u1: number, n: number) => Array.from({ length: n + 1 }, (_, i) => lerp(u0, u1, i / n));

/** Closed outline of a tube between u0 and u1 with half-width hw(u); round caps where asked. */
function tubeD(sp: Sm[], u0: number, u1: number, hw: (u: number) => number, n = 40, cap0 = false, cap1 = false, dors?: (u: number) => number): string {
  const us = range(u0, u1, n);
  const L = us.map((u) => offAt(sp, u, hw(u) + (dors ? dors(u) : 0)));
  const R = us.map((u) => offAt(sp, u, -hw(u)));
  // Round cap: from one side round the tip to the other; dir 1 = forwards (end), -1 = backwards (start).
  const cap = (u: number, dir: 1 | -1): Pt[] => {
    const s = at(sp, u);
    const w = hw(u);
    const tx = -s.n[1] * dir;
    const ty = s.n[0] * dir;
    return Array.from({ length: 7 }, (_, i) => {
      const a = ((i + 1) / 8) * Math.PI;
      const c = Math.cos(a) * dir;
      const sn = Math.sin(a);
      return [s.p[0] + w * (s.n[0] * c + tx * sn), s.p[1] + w * (s.n[1] * c + ty * sn)] as Pt;
    });
  };
  return smoothPath([...L, ...(cap1 ? cap(u1, 1) : []), ...R.slice().reverse(), ...(cap0 ? cap(u0, -1) : [])], true, 0.5);
}

/** Open polyline of an offset curve. */
const offLine = (sp: Sm[], u0: number, u1: number, d: (u: number) => number, n = 30) => smoothPath(range(u0, u1, n).map((u) => offAt(sp, u, d(u))), false, 0.5);

// ---------------------------------------------------------------- sagittal model (viewBox units, unzoomed)

/** Neural tube centre line, head (forebrain, low left) → over the back → curled tail. */
const N_CTRL: Pt[] = [
  [262, 352],
  [232, 302],
  [238, 242],
  [272, 198],
  [328, 168],
  [400, 148],
  [480, 134],
  [560, 128],
  [640, 136],
  [705, 163],
  [750, 213],
  [772, 278],
  [772, 348],
  [752, 412],
  [718, 458],
  [688, 478],
];
const NS = spine(N_CTRL, 10);
const hwN = (u: number) => (u < 0.24 ? 30 : u < 0.36 ? lerp(30, 13, (u - 0.24) / 0.12) : u < 0.9 ? lerp(13, 10, (u - 0.36) / 0.54) : lerp(10, 6, (u - 0.9) / 0.1));

/** Gut centre line: oropharyngeal membrane → pharynx (up and back under the hindbrain) → oesophagus → stomach → midgut (dips to the vitelline duct) → hindgut → cloaca. */
const G_CTRL: Pt[] = [
  [306, 372],
  [330, 330],
  [362, 290],
  [402, 254],
  [446, 230],
  [492, 216],
  [532, 212],
  [562, 222],
  [580, 242],
  [592, 258],
  [610, 252],
  [640, 234],
  [686, 228],
  [722, 252],
  [738, 300],
  [734, 350],
  [716, 396],
  [690, 432],
];
const GS = spine(G_CTRL, 10);
const uOf = (sp: Sm[], p: Pt) => {
  let best = 0;
  let bd = Infinity;
  for (const s of sp) {
    const d = Math.hypot(s.p[0] - p[0], s.p[1] - p[1]);
    if (d < bd) {
      bd = d;
      best = s.u;
    }
  }
  return best;
};
// Landmarks along the gut (u on GS).
const U = {
  pharEnd: uOf(GS, [446, 230]), // respiratory diverticulum: end of the pharyngeal gut
  thy: uOf(GS, [334, 324]), // foramen caecum: thyroglossal duct
  stom: uOf(GS, [532, 212]),
  foreEnd: uOf(GS, [572, 232]), // cranial lip of the vitelline opening (anterior intestinal portal)
  vit: uOf(GS, [592, 258]),
  midEnd: uOf(GS, [618, 248]),
  clo: uOf(GS, [716, 396]),
};

const EN = 4.5; // endoderm thickness
const SP = 8; // splanchnic coat thickness

function gutHW(u: number, tm: Tm) {
  // Pharyngeal gut: wide and flattened, widest cranially.
  const ph = u < U.pharEnd ? Math.sin(clamp((u - 0.01) / (U.pharEnd - 0.01)) * Math.PI * 0.92) : 0;
  const stomach = Math.exp(-(((u - U.stom) / 0.035) ** 2));
  const clo = clamp((u - U.clo) / 0.06);
  return 6 + ph * lerp(6, 13, tm.phar) + stomach * 4.5 + clo * lerp(4, 9, tm.hind);
}

/** Respiratory diverticulum: from the ventral wall at the end of the pharynx, growing caudally ventral to the oesophagus. */
function respPath(g: number): Pt[] {
  const o = offAt(GS, U.pharEnd, -8);
  const s = at(GS, U.pharEnd + 0.02);
  const tip = lerp(0.2, 1, g);
  const pts: Pt[] = [o, offAt(GS, U.pharEnd + 0.012, -22)];
  for (let k = 1; k <= 4; k++) pts.push(offAt(GS, U.pharEnd + 0.012 + 0.05 * tip * (k / 4), -24 - 4 * (k / 4)));
  void s;
  return pts;
}

/** Thyroglossal duct: from the pharyngeal floor (foramen caecum) down in front of the pharynx; the gland at its tip. */
function thyroPath(g: number): Pt[] {
  const o = offAt(GS, U.thy, -10);
  const tip = lerp(0.15, 1, g);
  return [o, offAt(GS, U.thy + 0.006, -10 - 16 * tip), offAt(GS, U.thy + 0.02 * tip, -14 - 26 * tip), offAt(GS, U.thy + 0.045 * tip, -16 - 32 * tip)];
}

/**
 * Pharyngeal pouches: outpocketings of the pharyngeal endoderm (they are lateral; drawn here off the roof of the
 * pharynx, as in a sagittal-ish view). `pouchOut(u, g)` is how far the wall bulges at u, so the coat, the endoderm and
 * the lumen of the pharynx all carry the pouches and stay continuous with them.
 */
const GUT_LEN = (() => {
  let l = 0;
  for (let i = 1; i < GS.length; i++) l += Math.hypot(GS[i].p[0] - GS[i - 1].p[0], GS[i].p[1] - GS[i - 1].p[1]);
  return l;
})();
const POUCHES = [0.14, 0.285, 0.43, 0.575, 0.72, 0.865].map((k,i)=>({u:lerp(0.03,U.pharEnd,k),w:(7.3-i*0.47)/GUT_LEN,d:20-1.6*i}));
function pouchOut(u: number, g: number) {
  if (g <= 0.001) return 0;
  let o = 0;
  for (const q of POUCHES) {
    const x = (u - q.u) / q.w;
    if (Math.abs(x) < 1) o += q.d * g * (1 - x * x) ** 0.55;
  }
  return o;
}

/** Vitelline duct and yolk sac (outside the body, below the umbilical ring). */
const YOLK = { c: [528, 528] as Pt, r: 44 };
const CORD: Pt[] = [
  [596, 300],
  [604, 360],
  [612, 420],
  [632, 486],
  [664, 556],
];
const CS = spine(CORD, 8);
function vitPath(): Pt[] {
  const o = at(GS, U.vit).p;
  return [o, [596, 296], [600, 352], [598, 410], [578, 456], [553, 488]];
}

/** Allantois: from the cloaca's ventral wall through the body wall into the connecting stalk. */
function allantoisPath(): Pt[] {
  const c = offAt(GS, U.clo + 0.03, -10);
  return [c, [660, 380], [638, 342], [618, 312], [612, 360], [622, 430], [646, 500], [668, 548]];
}

/** Proctodeum: ectodermal pit capping the cloacal membrane at the end of the hindgut (deepens in step 9). */
function proctoPit(tm: Tm) {
  const m = at(GS, 1);
  const dir: Pt = [-m.n[1], m.n[0]]; // gut direction at its end (caudoventral)
  const depth = lerp(9, 14, tm.ends);
  const P = (a: number, b: number): Pt => [m.p[0] + dir[0] * a + m.n[0] * b, m.p[1] + dir[1] * a + m.n[1] * b];
  return { lipD: P(depth, 11), floorD: P(3, 7), floor: P(2.5, 0), floorV: P(3, -7), lipV: P(depth, -11) };
}

/** Body outline: dorsal side follows the neural tube; ventral side hand-placed (heart bulge, umbilical ring, tail). */
function bodyOutline(tm: Tm): Pt[] {
  const dors = range(0.13, 1, 40).map((u) => offAt(NS, u, hwN(u) + 11));
  const tipS = at(NS, 1);
  const tx = -tipS.n[1];
  const ty = tipS.n[0];
  // tail tip: round the end of the neural tube
  const tip: Pt[] = [0.5, 1.2, 1.9, 2.6].map((a) => [tipS.p[0] + 17 * (tipS.n[0] * Math.cos(a) + tx * Math.sin(a) * 0.9), tipS.p[1] + 17 * (tipS.n[1] * Math.cos(a) + ty * Math.sin(a) * 0.9)]);
  const pit = proctoPit(tm);
  const ventral: Pt[] = [
    [684, 474],
    pit.lipD,
    pit.floorD,
    pit.floor,
    pit.floorV,
    pit.lipV,
    [656, 396],
    [636, 350],
    [622, 312],
    [612, 296], // caudal edge of the umbilical ring
    [578, 296], // cranial edge
    [548, 318],
    [526, 360],
    [498, 404],
    [458, 438],
    [408, 454],
    [362, 446],
    [332, 420],
    [318, 396], // lower lip of the stomodeum
    [300, 384], // floor (oropharyngeal membrane)
    [286, 394], // upper lip
    [262, 398],
    [232, 380],
    [212, 338],
    [206, 284],
    [218, 228],
  ];
  return [...dors, ...tip, ...ventral];
}

/** Heart bulge contents: pericardial cavity and the heart tube (context). */
function Heart() {
  const cav = smoothPath(
    [
      [372, 330],
      [430, 316],
      [492, 340],
      [500, 380],
      [470, 418],
      [412, 434],
      [362, 424],
      [346, 384],
    ],
    true,
    0.6,
  );
  // S-shaped looped heart tube: outflow (cranial, towards the arches) → ventricular loop → atrial end (caudal, dorsal).
  const tube = smoothPath(
    [
      [474, 336],
      [440, 330],
      [406, 344],
      [400, 370],
      [430, 384],
      [462, 396],
      [462, 418],
      [430, 426],
      [396, 420],
    ],
    false,
    0.55,
  );
  return (
    <g>
      <path d={cav} fill="#1c0f18" stroke="rgba(255,122,122,0.35)" strokeWidth={1.4} />
      <Part id="bihotz-hodia" quiet>
        <path d={tube} fill="none" stroke="#5e1020" strokeWidth={24} strokeLinecap="round" strokeLinejoin="round" />
        <path d={tube} fill="none" stroke="#93303c" strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" />
        <path d={tube} fill="none" stroke="#d8606c" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" opacity={0.5} transform="translate(-2.5 -3)" />
      </Part>
    </g>
  );
}

/** The gut and everything that buds from it, drawn in three passes (coat, endoderm, lumen) so branches merge cleanly. */
function Gut({ tm }: { tm: Tm }) {
  const hw = (u: number) => gutHW(u, tm);
  const po = (u: number) => pouchOut(u, tm.pouches);
  const NG = 240;
  const vitW = lerp(15, 5.5, tm.vit);
  const vit = spine(vitPath(), 8);
  const vhw = (u: number) => lerp(vitW + 3, vitW, clamp(u / 0.15));
  const all = spine(allantoisPath(), 8);
  const ahw = (u: number) => lerp(4.2, 2.6, u);
  const rp = spine(respPath(tm.resp), 6);
  const rhw = (u: number) => lerp(5.2, 4.2, u);
  const tp = spine(thyroPath(tm.thyro), 6);
  const thw = () => 2.6;
  const respOn = tm.resp > 0.01;
  const thyOn = tm.thyro > 0.01;
  const rTip = at(rp, 1);
  const tTip = at(tp, 1);
  const bud = lerp(3, 7, tm.resp);
  const gland = lerp(3, 7, tm.thyro);
  const respTx = -rTip.n[1];
  const respTy = rTip.n[0];

  // Region slices of the endoderm (for the three names and their focus).
  const seg3 = [
    { id: 'aurreko-hestea', u0: 0, u1: U.foreEnd, tint: REGION.fore, k: seg(tm.t, 0.12, 0.15) },
    { id: 'erdiko-hestea', u0: U.foreEnd, u1: U.midEnd, tint: REGION.mid, k: seg(tm.t, 0.14, 0.17) },
    { id: 'atzeko-hestea', u0: U.midEnd, u1: 1, tint: REGION.hind, k: seg(tm.t, 0.16, 0.19) },
  ];
  // The two borders between the parts (where the gut opens to the vitelline duct), drawn across the tube.
  const border = (u: number) => {
    const q = at(GS, u);
    const r = hw(u) + EN + SP + 3;
    return `M${f1(q.p[0] - q.n[0] * r)},${f1(q.p[1] - q.n[1] * r)}L${f1(q.p[0] + q.n[0] * r)},${f1(q.p[1] + q.n[1] * r)}`;
  };

  return (
    <g>
      {/* 1 · splanchnic mesoderm coat (errai orria) */}
      <Part id="errai-orria">
        <g fill={SPL} stroke={SPL_EDGE} strokeWidth={1}>
          <path d={tubeD(GS, 0, 1, (u) => hw(u) + EN + SP, NG, false, false, po)} />
          <path d={tubeD(vit, 0, 0.32, (u) => vhw(u) + EN + SP * 0.8, 12)} />
          {respOn && <path d={tubeD(rp, 0, 1, (u) => rhw(u) + EN + 5, 14, false, true)} opacity={clamp(tm.resp * 3)} />}
        </g>
      </Part>
      {/* 2 · endoderm */}
      {seg3.map((s) => (
        <Part key={s.id} id={s.id}>
          <path d={tubeD(GS, s.u0, s.u1, (u) => hw(u) + EN, Math.round(NG * (s.u1 - s.u0)) + 8, false, false, po)} fill={ENDO} stroke={ENDO_EDGE} strokeWidth={0.8} />
        </Part>
      ))}
      <Part id="hodi-onfalomesenterikoa">
        <path d={tubeD(vit, 0.03, 1, (u) => vhw(u) + EN, 26)} fill={ENDO} stroke={ENDO_EDGE} strokeWidth={0.8} />
      </Part>
      {tm.pouches > 0.01 && (
        <Part id="faringe-poltsak" show={clamp(tm.pouches * 2.5)}>
          {/* each pouch body: the bulging endodermal wall (its lumen is the pharynx's, drawn in pass 3) */}
          {POUCHES.map((q, i) => (
            <path key={i} d={tubeD(GS, q.u - q.w * 1.15, q.u + q.w * 1.15, (u) => hw(u) - 2, 20, false, false, (u) => po(u) + EN + 2)} fill={ENDO} stroke={ENDO_EDGE} strokeWidth={0.8} />
          ))}
        </Part>
      )}
      {respOn && (
        <Part id="arnas-hastapena" show={clamp(tm.resp * 3)}>
          <path d={tubeD(rp, 0, 1, (u) => rhw(u) + EN, 14, false, true)} fill={ENDO} stroke={ENDO_EDGE} strokeWidth={0.8} />
          {/* lung buds at the tip */}
          {[1, -1].map((sd) => (
            <circle key={sd} cx={f1(rTip.p[0] + respTx * 3 + rTip.n[0] * sd * bud * 0.8)} cy={f1(rTip.p[1] + respTy * 3 + rTip.n[1] * sd * bud * 0.8)} r={f1(bud)} fill={ENDO} stroke={ENDO_EDGE} strokeWidth={0.8} opacity={clamp((tm.resp - 0.5) * 2.5)} />
          ))}
          <path d={tubeD(rp, 0.05, 0.98, (u) => rhw(u) - 1.6, 12, false, true)} fill={LUMEN} />
        </Part>
      )}
      {thyOn && (
        <Part id="hodi-tiroglosoa" show={clamp(tm.thyro * 3)}>
          <path d={tubeD(tp, 0, 1, thw, 10)} fill={ENDO} stroke={ENDO_EDGE} strokeWidth={0.8} />
          {/* bilobed thyroid primordium at the tip */}
          {[1, -1].map((sd) => (
            <ellipse key={sd} cx={f1(tTip.p[0] + tTip.n[0] * sd * gland * 0.7)} cy={f1(tTip.p[1] + tTip.n[1] * sd * gland * 0.7)} rx={f1(gland)} ry={f1(gland * 0.8)} fill="#f5c95a" stroke={ENDO_EDGE} strokeWidth={0.8} />
          ))}
        </Part>
      )}
      <Part id="alantoidea">
        <path d={tubeD(all, 0, 1, (u) => ahw(u) + 2.2, 30)} fill={ENDO} stroke={ENDO_EDGE} strokeWidth={0.7} />
        <path d={tubeD(all, 0.02, 1, (u) => ahw(u) - 0.6, 30)} fill={LUMEN} />
      </Part>
      {/* 3 · lumen, tinted by region once the three parts are named */}
      <path d={tubeD(GS, 0.004, 0.996, hw, NG, false, false, po)} fill={LUMEN} />
      <path d={tubeD(vit, 0, 0.995, vhw, 26)} fill={LUMEN} />
      {tm.parts > 0.01 &&
        seg3.map((s) => <path key={s.id} d={tubeD(GS, Math.max(0.004, s.u0), Math.min(0.996, s.u1), hw, Math.round(NG * (s.u1 - s.u0)) + 8, false, false, po)} fill={s.tint} opacity={f1(s.k)} />)}
      {tm.parts > 0.01 &&
        [U.foreEnd, U.midEnd].map((u, i) => <path key={i} d={border(u)} stroke="#fff1c2" strokeWidth={2} strokeLinecap="round" opacity={f1(0.85 * seg(tm.t, 0.15 + 0.02 * i, 0.18 + 0.02 * i))} pointerEvents="none" />)}
      {tm.phar > 0.01 && (
        <Part id="faringe-hestea" show={tm.phar}>
          <path d={tubeD(GS, 0.004, U.pharEnd, hw, 90, false, false, po)} fill="rgba(255,214,120,0.22)" stroke="#fde68a" strokeWidth={1.4} />
        </Part>
      )}
    </g>
  );
}

/** Yolk sac: endoderm lining inside extra-embryonic mesoderm. */
function YolkSac({ tm }: { tm: Tm }) {
  const r = lerp(52, YOLK.r, tm.vit);
  const [cx, cy] = YOLK.c;
  return (
    <Part id="bitelo-zaku-sekundarioa">
      <circle cx={cx} cy={cy + (YOLK.r - r) * 0.4} r={f1(r + 9)} fill={EXTRA} opacity={0.9} />
      <circle cx={cx} cy={cy + (YOLK.r - r) * 0.4} r={f1(r + 9)} fill="url(#p-meso-extra)" opacity={0.5} />
      <circle cx={cx} cy={cy + (YOLK.r - r) * 0.4} r={f1(r)} fill={ENDO} />
      <circle cx={cx} cy={cy + (YOLK.r - r) * 0.4} r={f1(r - 4.5)} fill="#3a2c10" />
    </Part>
  );
}

/** While the camera is in, names whose anchor leaves the drawing area between the name columns are hidden. */
const WIN = { x0: 198, y0: 8, x1: 802, y1: 632 };

function camera(tm: Tm) {
  const s = lerp(1, 1.62, tm.zoom);
  const fx = lerp(500, 402, tm.zoom);
  const fy = lerp(320, 296, tm.zoom);
  const tx = 500;
  const ty = 320;
  return {
    s,
    transform: `translate(${tx} ${ty}) scale(${f1(s * 1000) / 1000}) translate(${f1(-fx)} ${f1(-fy)})`,
    at: (p: Pt): Pt => [tx + (p[0] - fx) * s, ty + (p[1] - fy) * s],
  };
}

/**
 * Screen points along the splanchnic coat of the gut (middle of the coat) from u0 to u1, on the dorsal (1) or
 * ventral (-1) wall, with the direction of the gut at each: topic 9 grows smooth muscle along it.
 */
export function gutCoat(t: number, u0: number, u1: number, n: number, side: 1 | -1): { p: Pt; dir: number }[] {
  const tm = timing(t);
  const cam = camera(tm);
  return range(u0, u1, n).map((u) => {
    const s = at(GS, u);
    return { p: cam.at(offAt(GS, u, side * (gutHW(u, tm) + EN + SP * 0.5))), dir: (Math.atan2(s.n[0], -s.n[1]) * 180) / Math.PI };
  });
}

export function GutSagittal({ t }: SceneProps) {
  const tm = timing(t);
  const cam = camera(tm);
  const body = smoothPath(bodyOutline(tm), true, 0.5);
  const cordD = smoothPath(
    [...range(0, 1, 10).map((u) => offAt(CS, u, lerp(17, 13, u))), ...range(1, 0, 10).map((u) => offAt(CS, u, -lerp(17, 13, u)))],
    true,
    0.5,
  );
  const N = NS;
  const ntD = tubeD(N, 0, 1, hwN, 80, true, true);
  const ntLumen = tubeD(N, 0.01, 0.985, (u) => hwN(u) * (u < 0.3 ? 0.52 : 0.28), 80, true, true);
  const noto = offLine(N, 0.2, 0.975, (u) => -(hwN(u) + 6.5), 50);
  // Oropharyngeal and cloacal membranes: where the gut's endoderm meets the ectoderm of the pits.
  const g0 = at(GS, 0);
  const memb = (s: Sm, w: number) => `M${f1(s.p[0] + s.n[0] * w)},${f1(s.p[1] + s.n[1] * w)}L${f1(s.p[0] - s.n[0] * w)},${f1(s.p[1] - s.n[1] * w)}`;
  const g1 = at(GS, 1);
  const zoomed = tm.zoom;
  const pit = proctoPit(tm);
  void zoomed;
  const A = (p: Pt) => cam.at(p);
  // While the camera is in, a name shows only if its anchor is inside the drawing area.
  const inWin = (q: Pt) => (tm.zoom < 0.01 ? 1 : clamp(Math.min(q[0] - WIN.x0, WIN.x1 - q[0], q[1] - WIN.y0, WIN.y1 - q[1]) / 14));
  const L = (id: string, x: number, y: number, p: Pt, show = 1, small = false) => {
    const q = A(p);
    return <Label key={id} id={id} x={x} y={y} ax={q[0]} ay={q[1]} show={show * inWin(q)} small={small} />;
  };
  const p2 = POUCHES[1];
  const rp = respPath(tm.resp);
  const tp = thyroPath(tm.thyro);

  return (
    <g>
      <g transform={cam.transform}>
        {/* Amniotic cavity round the body and cord (amnion = the thin outer line). */}
        <Part id="amnios-barrunbea" quiet>
          <g fill="none" strokeLinejoin="round">
            <path d={body} stroke={AMNION_LINE} strokeWidth={44} />
            <path d={cordD} stroke={AMNION_LINE} strokeWidth={30} />
            <path d={body} stroke={AMNION_FILL} strokeWidth={41} />
            <path d={cordD} stroke={AMNION_FILL} strokeWidth={27} />
          </g>
        </Part>
        {/* Connecting stalk (primitive umbilical cord) with the yolk sac beside it. */}
        <Part id="finkapen-pedikulua" quiet>
          <path d={cordD} fill={EXTRA} opacity={0.85} />
          <path d={cordD} fill="url(#p-meso-extra)" opacity={0.45} />
        </Part>
        <YolkSac tm={tm} />
        {/* Body */}
        <path d={body} fill={BODY} />
        <path d={body} fill="url(#p-meso-intra)" opacity={0.07} />
        <path d={body} fill="none" stroke={BODY_EDGE} strokeWidth={3.2} />
        <Heart />
        <Part id="hodi-neurala">
          <path d={ntD} fill={C.neural} stroke="rgba(20,30,90,0.6)" strokeWidth={1} />
          <path d={ntLumen} fill="#121a3a" />
        </Part>
        <Part id="notokorda">
          <path d={noto} fill="none" stroke={C.notochord} strokeWidth={7} strokeLinecap="round" />
        </Part>
        <Gut tm={tm} />
        {/* Ectodermal pits at both ends */}
        <Part id="estomodeoa">
          <path d="M318,396 Q306,384 300,384 Q292,386 286,394" fill="none" stroke={C.ectoderm} strokeWidth={5} strokeLinecap="round" />
        </Part>
        <Part id="mintz-bukofaringeoa">
          <path d={memb(g0, gutHW(0, tm) + EN + 1)} stroke={C.ectoderm} strokeWidth={3.4} strokeLinecap="round" />
          <path d={memb(g0, gutHW(0, tm) + EN + 1)} stroke={ENDO} strokeWidth={1.6} strokeLinecap="round" transform={`translate(${f1(-g0.n[1] * -1.6)} ${f1(g0.n[0] * -1.6)})`} />
        </Part>
        <Part id="proktodeoa" show={lerp(0.55, 1, tm.ends)}>
          <path d={smoothPath([pit.lipD, pit.floorD, pit.floor, pit.floorV, pit.lipV], false, 0.5)} fill="none" stroke={C.ectoderm} strokeWidth={5} strokeLinecap="round" />
        </Part>
        <Part id="kloaka" show={lerp(0.6, 1, tm.hind)}>
          <path d={tubeD(GS, U.clo, 0.995, (u) => gutHW(u, tm) + EN, 14)} fill="none" stroke="#fde68a" strokeWidth={1.6} />
        </Part>
        <Part id="kloaka-mintza">
          <path d={memb(g1, gutHW(1, tm) + EN)} stroke={C.ectoderm} strokeWidth={3.4} strokeLinecap="round" />
        </Part>
      </g>

      <Note x={500} y={612} tone="warn" size={12}>
        KONTUZ: mukosa bakarrik da endodermikoa; gainerako geruzak errai orritik datoz.
      </Note>

      {L('hodi-neurala', 190, 96, offAt(N, 0.3, hwN(0.3) * 0.6))}
      {L('notokorda', 190, 136, offAt(N, 0.33, -(hwN(0.33) + 6.5)), 1, true)}
      {L('faringe-poltsak', 190, 176, offAt(GS, p2.u, gutHW(p2.u, tm) + pouchOut(p2.u, tm.pouches) + EN * 0.5), tm.pouches)}
      {L('faringe-hestea', 190, 216, at(GS, U.pharEnd * 0.5).p, tm.phar)}
      {L('hodi-tiroglosoa', 190, 256, tp[tp.length - 1], tm.thyro)}
      {L('mintz-bukofaringeoa', 190, 290, at(GS, 0).p)}
      {L('estomodeoa', 190, 356, [296, 389])}
      {L('bihotz-hodia', 190, 410, [440, 420], 1, true)}
      {L('hodi-onfalomesenterikoa', 190, 500, [598, 384], tm.vit)}
      {L('bitelo-zaku-sekundarioa', 190, 556, [YOLK.c[0] - 30, YOLK.c[1] + 10])}

      {L('amnios-barrunbea', 810, 96, [520, 82], 1, true)}
      {L('aurreko-hestea', 810, 140, at(GS, U.stom).p, tm.parts)}
      {L('erdiko-hestea', 810, 180, at(GS, (U.foreEnd + U.midEnd) / 2).p, tm.parts)}
      {L('atzeko-hestea', 810, 220, at(GS, 0.7).p, tm.parts)}
      {L('arnas-hastapena', 810, 262, rp[rp.length - 1], tm.resp)}
      {L('errai-orria', 810, 292, offAt(GS, 0.79, -(gutHW(0.79, tm) + EN + SP * 0.5)), 1, true)}
      {L('kloaka', 810, 360, at(GS, 0.975).p, tm.hind)}
      {L('kloaka-mintza', 810, 400, offAt(GS, 1, 0))}
      {L('proktodeoa', 810, 440, pit.floor, tm.ends)}
      {L('alantoidea', 810, 480, [652, 372], lerp(0.6, 1, tm.hind))}
      {L('finkapen-pedikulua', 810, 530, at(CS, 0.8).p, 1, true)}
    </g>
  );
}
// Section 4, p10 s4–5 is a bilateral counting exercise. It names six pairs
// and gives a collective list of examples. It does not assign an individual
// derivative to each pair. The separate chapter 18 teaches its own scheme.
const PX = 455;
const Y_TOP = 85;
const Y_OES = 467;
const PAIR_Y = [137,192,246,299,351,403];
const REACH = [70,69,66,61,57,51];
const SIDES = [-1,1] as const;
const lumenHalf = (y:number) => 114 - 74*clamp((y-Y_TOP)/342) - 18*seg(y,425,Y_OES);
const surfaceHalf = (y:number) => 211 - 92*clamp((y-Y_TOP)/342) - 84*seg(y,403,Y_OES);
const bump = (y:number,h:number,w:number)=>Math.exp(-(((y-h)/w)**2));

// Each section uses the same growth fraction for both halves. The sweep
// across an already formed pair is a reading guide, not a second event.
export function pairFrame(t:number){
  const progress = timing(t).pouches;
  const guide = 5*seg(t,0.362,0.419);
  return PAIR_Y.map((y,i)=>{
    const r = lumenHalf(y) + REACH[i]*progress;
    return {y, left:PX-r, right:PX+r, bright:Math.max(0,1-Math.abs(guide-i))*progress};
  });
}
function wallHalf(y:number,g:number){
  return lumenHalf(y) + PAIR_Y.reduce((sum,h,i)=>sum + REACH[i]*g*bump(y,h,14-i*0.49),0);
}
function wallShape(sign:1|-1,fn:(y:number)=>number,a=Y_TOP,b=Y_OES,n=246):Pt[]{
  return range(a,b,n).map((y):Pt=>[PX+sign*fn(y),y]);
}

export function PharynxClose({t}: SceneProps){
  const tm=timing(t);
  const g=tm.pouches;
  const pairs=pairFrame(t);
  const widthAt = (y:number)=>wallHalf(y,g);
  const surfaceAt = (y:number)=>surfaceHalf(y) - PAIR_Y.reduce((sum,h)=>sum+8*bump(y,h,10)*g,0);
  const walls = SIDES.map(s=>wallShape(s,widthAt));
  const surfaces = SIDES.map(s=>wallShape(s,surfaceAt));
  const outline=(a:Pt[],b:Pt[])=>smoothPath([...a,...b.slice().reverse()],true,0.42);
  const lumen=outline(walls[0],walls[1]);
  const resp=tm.resp,thy=tm.thyro;
  const Lb = (id: string, x: number, y: number, a: Pt, show = 1, small = false) => <Label key={id} id={id} x={x} y={y} ax={a[0]} ay={a[1]} show={show} small={small} />;

  const thyTip = lerp(198, 300, thy);
  const respTip = lerp(Y_OES + 6, 528, resp);
  const oes = (hw: number) =>
    `M${PX - hw - 2},${Y_OES - 4} C${PX - hw},${Y_OES + 40} ${PX - hw + 6},${Y_OES + 90} ${PX - hw + 6},574 L${PX + hw - 6},574 C${PX + hw - 6},${Y_OES + 90} ${PX + hw},${Y_OES + 40} ${PX + hw + 2},${Y_OES - 4} Z`;
  const vline = (y0: number, y1: number) => `M${PX},${f1(y0)} L${PX},${f1(y1)}`;

  return (
    <g>
      <rect x={0} y={0} width={1000} height={640} fill="#0e0d12" />
      {/* Oesophagus continuing caudally (foregut beyond the pharynx). */}
      <Part id="aurreko-hestea">
        <path d={oes(22)} fill={ENDO} stroke={ENDO_EDGE} strokeWidth={1} />
        <path d={oes(15)} fill={LUMEN} />
      </Part>
      <defs>
        <linearGradient id="ph4-arch" x1="0" x2="0.15" y1="0" y2="1">
          <stop stopColor="#f69c87" /><stop offset=".18" stopColor="#bc5261"/>
          <stop offset=".72" stopColor="#953e57"/><stop offset="1" stopColor="#652443"/>
        </linearGradient>
        <radialGradient id="ph4-lumen" cy=".35" r=".7">
          <stop stopColor="#2b1923" /><stop offset=".74" stopColor="#3f211d" /><stop offset="1" stopColor="#754325" />
        </radialGradient>
      </defs>
      <Part id="faringe-arkuak">
        {surfaces.map((outer,k)=><g key={k}>
          <path d={outline(walls[k],outer)} fill="url(#ph4-arch)" stroke="#542033" strokeWidth="2"/>
          <path d={outline(walls[k],outer)} fill="url(#p-meso-intra)" opacity=".34"/>
          <path d={smoothPath(outer,false,.42)} fill="none" stroke="#1b325b" strokeWidth="10"/>
          <path d={smoothPath(outer,false,.42)} fill="none" stroke={C.ectoderm} strokeWidth="7" strokeDasharray="4.25 .68"/>
          <path d={smoothPath(outer,false,.42)} fill="none" stroke="#bce2ff" strokeWidth="1.55"/>
        </g>)}
      </Part>
      <Part id="faringe-hestea">
        <path d={lumen} fill="url(#ph4-lumen)"/>
        {walls.map((points,i)=><g key={i} fill="none">
          <path d={smoothPath(points,false,.42)} stroke="#7f412a" strokeWidth="11"/>
          <path d={smoothPath(points,false,.42)} stroke={ENDO} strokeWidth="8.5" strokeDasharray="4.8 .6"/>
          <path d={smoothPath(points,false,.42)} stroke="#fff1b1" strokeWidth="2.1"/>
        </g>)}
      </Part>
      <Part id="faringe-poltsak" show={g}>
        {pairs.map(({y,bright},i)=>(
          <g key={i} data-pair={i+1}>
            {SIDES.map(s=>{
              const edge=wallShape(s,widthAt,y-22,y+22,48);
              const foot=wallShape(s,(h)=>lumenHalf(h)-4,y-22,y+22,12);
              const d=smoothPath(edge,false,.42);
              return <g key={s}>
                <path d={outline(edge,foot)} fill="#ffc76d" opacity={0.05+0.29*bright}/>
                <path d={d} fill="none" stroke="#ffb535" strokeWidth="10.5" strokeOpacity={.38+.35*bright}/>
                <path d={d} fill="none" stroke="#fff2b0" strokeWidth="7.5" strokeDasharray="5 .7"/>
                <path d={d} fill="none" stroke="#a56f31" strokeWidth="3" strokeDasharray="2.8 2.9" strokeDashoffset="-1.1"/>
              </g>;
            })}
          </g>
        ))}
      </Part>
      <g pointerEvents="none" opacity={g*(1-0.8*thy)}>
        {pairs.map(({y,left,right,bright},i)=><g key={i}>
          <path d={`M${left+8} ${y}H${right-8}`} stroke="#ffe59e" opacity={.45+bright*.55} strokeDasharray="4 5" strokeWidth={1.42+bright}/>
          {[left+10,right-10].map((x,k)=><g key={k}>
            <circle cx={x} cy={y} r={4.5+bright*1.6} stroke="#ffeda9" strokeWidth="1.45" fill="#613522"/>
            <circle cx={x} cy={y} r={2+bright*1.2} fill="#ffdc72"/>
          </g>)}
          <circle cx={PX} cy={y} r={14+2*bright} fill={bright>.4?'#ffda88':'#432421'} stroke="#ffdf92" strokeWidth={1+bright}/>
          <text x={PX} y={y+5.3} fill={bright>.4?'#28141a':'#ffe6ad'} fontSize="16" fontWeight={650} textAnchor="middle">{i+1}</text>
        </g>)}
      </g>

      {/* Thyroglossal duct: from the foramen caecum in the floor (between arches I and II) down the midline, in front of the gut. */}
      {thy > 0.01 && (
        <Part id="hodi-tiroglosoa" show={clamp(thy * 3)}>
          <path d={vline(192, thyTip)} stroke={ENDO_EDGE} strokeWidth={6.5} strokeLinecap="round" />
          <path d={vline(192, thyTip)} stroke="#f5c95a" strokeWidth={4} strokeLinecap="round" />
          {([1, -1] as const).map((sd) => (
            <ellipse key={sd} cx={f1(PX + sd * lerp(4, 14, thy))} cy={f1(thyTip + 6)} rx={f1(lerp(4, 13, thy))} ry={f1(lerp(4, 10, thy))} fill="#f5c95a" stroke={ENDO_EDGE} strokeWidth={1} />
          ))}
        </Part>
      )}
      <circle cx={PX} cy={192} r={3.5} fill="#1a1408" stroke="#fde68a" strokeWidth={1} />
      {/* Respiratory diverticulum: from the laryngotracheal groove in the caudal floor, ventral to the oesophagus. */}
      {resp > 0.01 && (
        <Part id="arnas-hastapena" show={clamp(resp * 3)}>
          <path d={vline(Y_OES - 6, respTip)} stroke={ENDO_EDGE} strokeWidth={13} strokeLinecap="round" opacity={0.95} />
          <path d={vline(Y_OES - 6, respTip)} stroke="#f7d27a" strokeWidth={10} strokeLinecap="round" />
          {([1, -1] as const).map((sd) => (
            <ellipse key={sd} cx={f1(PX + sd * lerp(4, 22, resp))} cy={f1(respTip + lerp(2, 12, resp))} rx={f1(lerp(4, 14, resp))} ry={f1(lerp(4, 11, resp))} fill="#f7d27a" stroke={ENDO_EDGE} strokeWidth={1} opacity={clamp((resp - 0.3) * 2)} />
          ))}
        </Part>
      )}
      {/* Oropharyngeal membrane closing the cranial end */}
      <Part id="mintz-bukofaringeoa">
        <path d={`M${f1(PX - lumenHalf(Y_TOP) + 2)},${Y_TOP} Q${PX},${Y_TOP - 8} ${f1(PX + lumenHalf(Y_TOP) - 2)},${Y_TOP}`} fill="none" stroke={C.ectoderm} strokeWidth={4} />
        <path d={`M${f1(PX - lumenHalf(Y_TOP) + 2)},${Y_TOP + 3} Q${PX},${Y_TOP - 5} ${f1(PX + lumenHalf(Y_TOP) - 2)},${Y_TOP + 3}`} fill="none" stroke={ENDO} strokeWidth={2} />
      </Part>
      <Note x={PX} y={45} size={15} tone="accent">4. gaia · Ebaki koronala</Note>
      <g transform="translate(706 166)" pointerEvents="none" opacity={seg(t,.24,.315)}>
        <path d="M0 0 H244 M0 141H244" stroke="#ffe7bb" strokeOpacity=".32"/>
        <g transform="translate(121 43)" fill="none" strokeLinecap="round">
          <path d="M-23 -22 Q-28 1 -47 1 Q-69 1 -69 12 Q-69 23 -41 22 Q-27 21 -23 32 M23 -22 Q28 1 47 1 Q69 1 69 12 Q69 23 41 22 Q27 21 23 32" stroke="#ffe29a" strokeWidth="6" strokeDasharray="4 .65"/>
          <path d="M-54 11 H54" stroke="#ffe29a" strokeDasharray="2 5" strokeWidth="1.8"/>
          <circle cx="-56" cy="11" r="3" fill="#ffe29a"/><circle cx="56" cy="11" r="3" fill="#ffe29a"/>
        </g>
      </g>
      <Note x={826} y={264} size={17} tone="accent" show={seg(t,.24,.315)}>Bi aldeak · bikote bat</Note>
      <Note x={826} y={291} size={14.5} show={g}>6 bikote guztira</Note>
      <Note x={705} y={351} size={14} tone="accent" align="start" show={tm.fate}>4. gaiko zerrenda</Note>
      {['Aho-sabaiko amigdala','Paratiroide guruina','Timoa','Kanpoko entzunbidea'].map((term,i)=>
        <Note key={term} x={705} y={385+i*29} size={14} align="start" show={tm.fate}>{term}</Note>)}
      {Lb('mintz-bukofaringeoa', 197, 89, [PX - 50, Y_TOP - 4], 1, true)}
      {Lb('faringe-arkuak', 197, 153, [PX - (lumenHalf(162)+surfaceHalf(162))/2,162])}
      {Lb('faringe-poltsak', 197, 235, [pairs[1].left+3,pairs[1].y], g)}
      {Lb('faringe-hestea', 197, 304, [PX-35,280])}
      {Lb('hodi-tiroglosoa', 197, 364, [PX-3,thyTip-10],thy)}
      {Lb('arnas-hastapena', 197, 474, [PX-12,respTip-8],resp)}
      {Lb('aurreko-hestea', 197, 540, [PX-12,560])}
      <Note x={500} y={609} tone="accent" size={14} show={g}>Maila bakoitzean, jarraitu lerroari poltsa batetik bestera.</Note>
    </g>
  );
}
