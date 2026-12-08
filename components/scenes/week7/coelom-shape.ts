import type { Pt } from '@/components/kit';
import { BODY } from './thorax-shape';
import { MID, WALL2, cl, lerp, ray, ss, to } from './trunk-model';
import type { P2 } from './trunk-solids';

/**
 * The flat disc that becomes topic 7's trunk (notes 1, figures A–D and A–C), as numbers: a transverse section whose
 * every layer is one continuous line from the dorsal midline to the edge of the disc.
 *
 * The dorsal line is the trunk's own outline unbent: each point keeps its place along the line, and folding gives it
 * back the trunk's curvature (its heading, times the fold). Fully folded it IS the trunk's section, so this block and
 * the trunk of the next stages are the same drawing. The endoderm is bent the same way, from a flat sheet to the gut
 * tube; between the two, the lateral mesoderm's two layers and the coelom.
 *
 * Units: 300 = 1 in the model, origin on the back's surface at the midline, x to the embryo's left, y ventral.
 */

const PI = Math.PI;
/** Half-width of the flat disc, and where its lateral mesoderm begins (lateral to the intermediate mesoderm). */
const W0 = 372;
const RIB0 = 146;
/** Thicknesses: surface ectoderm, amnion, each layer of the lateral mesoderm, its thin coat outside the embryo, endoderm. */
const TE = 7;
const TA = 5;
const TP = 12;
/** … and once it is the trunk's lining. */
const TL = 7.2;
const TC = 5;
const TEN = 11;
/** Depth of the endoderm's free face: under the midline and under the lateral mesoderm of the flat disc. */
const DA = 150;
const DL = 96;
const RG = 27;
const S0W = 8;
const HWD = 13;
const RT = 9;
/** The gut once it hangs: the depth of its lumen's roof (the trunk's midgut, centred at z = 0.2). */
const ROOF1 = 303;
/** Where the dorsal mesentery leaves the back wall, and its half-width. */
export const BACK1 = 188;
export const MESO_HW = 10;

const sm = (v: number) => ss(0, 1, v);
const add = (a: P2, b: P2, k = 1): P2 => [a[0] + b[0] * k, a[1] + b[1] * k];
const mix = (a: P2, b: P2, k: number): P2 => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
/** Section units → the model's x and z. */
export const T = (p: P2): P2 => [p[0] / 300, p[1] / 300 - 0.9];
const un = (q: P2): P2 => [q[0] * 300, (q[1] + 0.9) * 300];

/** n + 1 points evenly along an open line. */
export function evenly(l: readonly P2[], n: number): P2[] {
  const d = [0];
  for (let i = 1; i < l.length; i++) d.push(d[i - 1] + Math.hypot(l[i][0] - l[i - 1][0], l[i][1] - l[i - 1][1]));
  const out: P2[] = [];
  let j = 1;
  for (let i = 0; i <= n; i++) {
    const t = (d[d.length - 1] * i) / n;
    while (j < l.length - 1 && d[j] < t) j++;
    out.push(mix(l[j - 1], l[j], cl((t - d[j - 1]) / (d[j] - d[j - 1] || 1))));
  }
  return out;
}

/** Catmull-Rom through key points. */
function curve(k: P2[], per = 6): P2[] {
  const out: P2[] = [];
  for (let i = 0; i < k.length - 1; i++) {
    const p = [k[Math.max(0, i - 1)], k[i], k[i + 1], k[Math.min(k.length - 1, i + 2)]];
    for (let j = 0; j < per; j++) {
      const u = j / per, u2 = u * u, u3 = u2 * u;
      out.push([0, 1].map((c) => 0.5 * (2 * p[1][c] + (p[2][c] - p[0][c]) * u + (2 * p[0][c] - 5 * p[1][c] + 4 * p[2][c] - p[3][c]) * u2 + (3 * p[1][c] - p[0][c] - 3 * p[2][c] + p[3][c]) * u3)) as P2);
    }
  }
  out.push(k[k.length - 1]);
  return out;
}

// ———————————————————————————— the trunk's section, as the fold's end ————————————————————————————

/** The trunk's outline from the back's midline round the embryo's left to the front's, evenly. */
const NB = 480;
const BODY_R = evenly((BODY.slice(0, BODY.length / 2 + 1) as Pt[]).map((q): P2 => [q[0] - 500, q[1] - 50]), NB);
const L1 = BODY_R.reduce((s, p, i) => (i ? s + Math.hypot(p[0] - BODY_R[i - 1][0], p[1] - BODY_R[i - 1][1]) : 0), 0);
const HEAD = BODY_R.map((_, i) => {
  const a = BODY_R[Math.max(0, i - 2)], b = BODY_R[Math.min(NB, i + 2)];
  const h = Math.atan2(b[1] - a[1], b[0] - a[0]);
  return h < -0.5 ? h + 2 * PI : h;
});
const onBody = (q: number): P2 => {
  const x = cl(q) * NB, i = Math.min(NB - 1, Math.floor(x));
  return mix(BODY_R[i], BODY_R[i + 1], x - i);
};
const headAt = (q: number) => {
  const x = cl(q) * NB, i = Math.min(NB - 1, Math.floor(x));
  return lerp(HEAD[i], HEAD[i + 1], x - i);
};
/** The cavity's dorsolateral corner on its wall, and the place on the skin straight outside it. */
const CORNER: P2 = to([690, 208]);
const RIB1 = (() => {
  const a = Math.atan2(CORNER[1] - MID[1], CORNER[0] - MID[0]);
  let best = 0, d = 9;
  BODY_R.forEach((p, i) => {
    const q = T(p), e = Math.abs(Math.atan2(q[1] - MID[1], q[0] - MID[0]) - a);
    if (e < d) [best, d] = [i, e];
  });
  return best / NB;
})();

/** Points along each line: the back (to the lateral mesoderm's edge), the wall, the endoderm. */
export const NM = 36;
export const NL = 96;
export const NT = NM + NL;
export const NG = 88;
const CL_N = 26;
const qAt = (i: number) => (i <= NM ? (RIB1 * i) / NM : RIB1 + ((1 - RIB1) * (i - NM)) / NL);
/** The trunk's inner wall as seen from each point of its skin (along it, into it). */
const INNER = Array.from({ length: NT + 1 }, (_, i): P2 => {
  const o = T(onBody(qAt(i))), w = ray(WALL2, i === NT ? PI / 2 : Math.atan2(o[1] - MID[1], o[0] - MID[0]));
  const h = headAt(qAt(i)), dx = (w[0] - o[0]) * 300, dy = (w[1] - o[1]) * 300;
  return [dx * Math.cos(h) + dy * Math.sin(h), -dx * Math.sin(h) + dy * Math.cos(h)];
});
/** The cavity's back wall, from that corner to the midline. */
const BACKWALL = (() => {
  const c = un(CORNER);
  const order = WALL2.map(un).filter((q) => q[0] >= -0.01);
  const from = order.reduce((m, q, i) => (Math.hypot(q[0] - c[0], q[1] - c[1]) < Math.hypot(order[m][0] - c[0], order[m][1] - c[1]) ? i : m), 0);
  const mid = order.reduce((m, q, i) => (q[0] < 1 && q[1] < 300 ? i : m), 0);
  return evenly(from < mid ? order.slice(from, mid + 1) : order.slice(mid, from + 1).reverse(), 80);
})();
/** … as far as a half-width from the midline (where the gut's link leaves it). */
const backWallTo = (x: number) => {
  let k = BACKWALL.findIndex((q) => q[0] <= x);
  if (k < 1) k = BACKWALL.length - 1;
  const a = BACKWALL[k - 1], b = BACKWALL[k];
  return evenly([...BACKWALL.slice(0, k), mix(a, b, cl((a[0] - x) / (a[0] - b[0] || 1)))], CL_N);
};

// ———————————————————————————— the section at any moment ————————————————————————————

export interface FoldAt {
  /** 0 the flat disc … 0.9 the walls at the vitelline duct. */
  fold: number;
  /** 0..1: a little further down the body: the walls meet, the gut is a closed tube, the amnion goes all round. */
  shut: number;
  /** 0..1: spaces appear in the lateral mesoderm (to 0.5), then join into one cavity. */
  split: number;
  /** 0..1: the gut's link to the back kept broad (a wide mass of mesenchyme). */
  broad: number;
}

export interface FoldGeo {
  ff: number;
  /** The back and the body wall (embryo's left half): skin, its inner face, the parietal layer's outer and inner faces. */
  skin: P2[];
  skinIn: P2[];
  parOut: P2[];
  parIn: P2[];
  /** The amnion from the wall's edge back over the embryo to the midline: its inner face, the next, its coat's outer face. */
  amn: [P2[], P2[], P2[]];
  /** The endoderm from the gut's roof to its edge, its outer face, the visceral layer's outer face; where that layer starts. */
  endo: P2[];
  endoOut: P2[];
  visOut: P2[];
  root: number;
  /** The vitelline duct and the yolk sac, from the gut's edge to the far midline: the same three faces. */
  sac: [P2[], P2[], P2[]];
  /** Where in the duct-and-sac line the sac begins. */
  neck: number;
  /** The coelom's medial wall, from the corner under the skin to the gut's link. */
  close: P2[];
  /** The side of the link between the back wall and the gut. */
  link: P2[];
  /** Depth under the back's surface → a point of the section. */
  at: (u: number, d: number) => P2;
  rib: number;
  edge: P2;
}

/** Thickness of each half of the flat lateral mesoderm, and half its width in the same units. */
const PLATE = (DL - TEN - TE) / 2;
/** Half the space between the two layers at v (0 medial … 1 the edge): separate round spaces first, then one. */
export function gapAt(v: number, split: number) {
  const a = ss(0, 0.5, split), b = ss(0.45, 1, split), W = W0 - RIB0;
  let h = 0;
  for (let k = 0; k < 4; k++) {
    // The medial ones appear first; they swell until they run into each other.
    const c = 0.13 + 0.235 * k, r = 0.1 * ss(0.12 * k, 0.6 + 0.13 * k, a) * (1 + 0.45 * b);
    if (r > 0.004) h = Math.max(h, Math.sqrt(Math.max(0, 1 - ((v - c) / r) ** 2)) * Math.min(r * W * 0.95, PLATE - TP));
  }
  return lerp(h, PLATE - TP, b);
}

export function foldAt({ fold, shut, split, broad }: FoldAt): FoldGeo {
  const ff = cl(fold + 0.1 * shut);
  const gr = ff ** 1.25;
  const rib = lerp(RIB0, RIB1 * L1, gr), LT = lerp(W0, L1, gr);

  // ———— the back and the body wall: the trunk's outline, bent back as far as the fold has come ————
  const u = (i: number) => (i <= NM ? (rib * i) / NM : rib + ((LT - rib) * (i - NM)) / NL);
  const hs = Array.from({ length: NT + 1 }, (_, i) => ff * headAt(qAt(i)));
  let p: P2 = [0, 0];
  const skin: P2[] = [p];
  for (let i = 1; i <= NT; i++) {
    const m = (hs[i] + hs[i - 1]) / 2, ds = u(i) - u(i - 1);
    p = [p[0] + Math.cos(m) * ds, p[1] + Math.sin(m) * ds];
    skin.push(p);
  }
  // The last of the way onto the trunk's own line, so the two walls meet exactly at the front.
  const home = ss(0.9, 1, ff);
  if (home > 0) skin.forEach((q, i) => (skin[i] = mix(q, onBody(qAt(i)), home)));
  const nrm = hs.map((h): P2 => [-Math.sin(h), Math.cos(h)]);
  const tan = hs.map((h): P2 => [Math.cos(h), Math.sin(h)]);
  const where = (x: number) => {
    let i = 0;
    while (i < NT - 1 && u(i + 1) < x) i++;
    return { i, k: cl((x - u(i)) / (u(i + 1) - u(i))) };
  };
  const at = (x: number, d: number): P2 => {
    const { i, k } = where(x);
    return add(mix(skin[i], skin[i + 1], k), mix(nrm[i], nrm[i + 1], k), d);
  };
  const tip = (i: number) => ss(NT - 9, NT, i) * (1 - sm(shut / 0.6));
  const skinIn = skin.map((q, i) => add(q, nrm[i], lerp(TE, TA, tip(i))));

  // ———— the parietal layer: under the skin in the disc, then the wall's tissue comes between them ————
  const thick = ss(0.42, 1, ff);
  const part = (v: number) => PLATE - gapAt(v, split);
  const parOut: P2[] = [], parIn: P2[] = [];
  for (let i = NM; i <= NT; i++) {
    const a = INNER[i], o: P2 = [lerp(0, a[0], thick), lerp(lerp(TE, TA, tip(i)), a[1], thick)];
    const q = add(add(skin[i], tan[i], o[0]), nrm[i], o[1]);
    const l = Math.hypot(a[0], a[1]) || 1, dir = mix(nrm[i], add([tan[i][0] * (a[0] / l), tan[i][1] * (a[0] / l)], nrm[i], a[1] / l), thick);
    const v = (i - NM) / NL, th = lerp(lerp(part(v), TP, ss(0.1, 0.5, ff)), TL, shut) * lerp(1, TC / TP, tip(i));
    parOut.push(q);
    parIn.push(add(q, dir, th));
  }

  // ———— the amnion: round the wall's edge and back over the embryo ————
  const closeK = sm(shut / 0.6), sep = sm((shut - 0.6) / 0.4);
  const edge = skin[NT], rt = Math.max(0.01, RT * (1 - closeK));
  const amnLine: P2[] = [];
  if (sep <= 0)
    for (let i = 1; i <= 8; i++) {
      const ph = (i / 8) * PI, c = add(edge, nrm[NT], -rt);
      amnLine.push(add(c, add([nrm[NT][0] * Math.cos(ph), nrm[NT][1] * Math.cos(ph)], tan[NT], Math.sin(ph)), rt));
    }
  const gapF = lerp(24, 36, ff), g0 = sep > 0 ? gapF * sep : 2 * rt, dome = lerp(188, 10, sm(ff / 0.9));
  const back: P2[] = [];
  for (let j = 0; j <= 70; j++) {
    const x = LT * (1 - j / 70), e = LT - x;
    back.push(at(x, -(g0 + (gapF - g0) * sm(e / 70) + dome * Math.sqrt(cl(1 - (x / LT) ** 2)) * sm(e / 110))));
  }
  back[0] = sep > 0 ? [0, back[0][1]] : back[0];
  back[70] = [0, back[70][1]];
  const smooth = back.map((q, i) => {
    if (i === 0 || i === 70) return q;
    const w = [-3, -2, -1, 0, 1, 2, 3].map((d) => back[Math.max(0, Math.min(70, i + d))]);
    return [w.reduce((s, r) => s + r[0], 0) / 7, w.reduce((s, r) => s + r[1], 0) / 7] as P2;
  });
  const amnIn = evenly(sep > 0 ? smooth : [edge, ...amnLine, ...smooth], 84);
  // A line's free side: away from the cavity it bounds.
  const off = (l: P2[], d: (i: number) => number, s: 1 | -1) => l.map((q, i) => {
    const a = l[Math.max(0, i - 1)], b = l[Math.min(l.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], n = Math.hypot(dx, dy) || 1;
    const end = i === l.length - 1 || (i === 0 && Math.abs(q[0]) < 0.01);
    return end ? ([0, q[1] + Math.sign((s * dx) / n || 1) * d(i)] as P2) : ([q[0] - (s * dy * d(i)) / n, q[1] + (s * dx * d(i)) / n] as P2);
  });
  const amn: FoldGeo['amn'] = [amnIn, off(amnIn, () => TA, 1), off(amnIn, () => TA + TC, 1)];

  // ———— the endoderm: a sheet bent into a tube, hanging further from the back ————
  const hang = ss(0.32, 0.98, ff), roof = lerp(DA, ROOF1, hang);
  const wG = ff ** 1.3, LB = lerp(W0 - 8, 2 * S0W + PI * RG, wG);
  const h0 = (x: number) => {
    const k = cl((x - 52) / 84);
    return Math.atan((-(DA - DL) * 1.32 * 6 * k * (1 - k)) / 84);
  };
  const h1 = (x: number) => PI * cl((x - S0W) / (PI * RG));
  let g: P2 = [0, roof];
  let line: P2[] = [g];
  const NS = 150, xMin = lerp(HWD, 0, sm((ff - 0.9) / 0.1));
  let prev = 0;
  for (let i = 1; i <= NS; i++) {
    const x = (LB * i) / NS, h = (1 - wG) * h0(x) + wG * h1(x), m = (h + prev) / 2;
    const q: P2 = [g[0] + (Math.cos(m) * LB) / NS, g[1] + (Math.sin(m) * LB) / NS];
    if (h > PI / 2 && q[0] <= xMin) {
      line.push(mix(g, q, cl((g[0] - xMin) / (g[0] - q[0] || 1))));
      break;
    }
    g = q;
    prev = h;
    line.push(q);
  }
  const reach = (LB * (line.length - 1)) / NS;
  line = evenly(line, NG);
  const endo = line;
  const uRoot = lerp(RIB0 - 2, lerp(S0W + 6, 30, broad), ss(0.3, 0.95, ff));
  const root = Math.max(2, Math.min(NG - 8, Math.round((uRoot / reach) * NG)));
  const under = (l: P2[], d: (i: number) => number) => l.map((q, i) => {
    const a = l[Math.max(0, i - 1)], b = l[Math.min(l.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], n = Math.hypot(dx, dy) || 1;
    return i === 0 ? ([0, q[1] - d(0)] as P2) : i === l.length - 1 && Math.abs(q[0]) < 0.6 ? ([0, q[1] + d(i)] as P2) : ([q[0] + (dy * d(i)) / n, q[1] - (dx * d(i)) / n] as P2);
  });
  const endoOut = under(endo, () => TEN);
  // The visceral layer mirrors the parietal one across the space between them.
  const x0 = skin[NM][0], x1 = skin[NT][0];
  const visOut = under(endo, (i) => TEN + lerp(part(cl((endo[i][0] - x0) / (x1 - x0))), TP, ss(0.1, 0.5, ff)));

  // ———— the vitelline duct and the yolk sac ————
  const P1 = endo[NG], hEnd = prev;
  const grow = sm(ff / 0.85), Ld = 232 * ss(0.3, 0.88, ff);
  const rx = lerp(W0 + 8, 92, grow), ry = lerp(150, 84, grow);
  const mouth = P1[1] + 4 * shut, dw = lerp(Math.max(0, P1[0]), HWD, Math.max(sm((ff - 0.25) / 0.55), shut));
  const cy = mouth + Ld + ry * 0.9, aj = Math.asin(cl(dw / rx) * 0.999);
  const E = (a: number): P2 => [rx * Math.sin(a), cy - ry * Math.cos(a)];
  const corner = 1 - sm(ff / 0.45), start: P2 = [lerp(P1[0], HWD, shut), mouth];
  const duct = curve([start, add(start, [Math.cos(hEnd), Math.sin(hEnd)], 7 * corner * (1 - shut) + 0.05), [lerp(start[0] + 8, dw, 1 - corner), mouth + 13 + Ld * 0.3], add(E(aj), [0, -1], Math.min(14, 5 + Ld * 0.15)), E(aj)], 5);
  const round: P2[] = [];
  for (let a = aj + 0.05; a < PI - 0.02; a += 0.06) round.push(E(a));
  round.push([0, cy + ry]);
  const sacIn = evenly([...duct, ...round], 96);
  const total = sacIn.reduce((s, q, i) => (i ? s + Math.hypot(q[0] - sacIn[i - 1][0], q[1] - sacIn[i - 1][1]) : 0), 0);
  const dl = duct.reduce((s, q, i) => (i ? s + Math.hypot(q[0] - duct[i - 1][0], q[1] - duct[i - 1][1]) : 0), 0);
  const neck = Math.max(2, Math.round((dl / total) * 96));
  const tw = (i: number, a: number, b: number) => lerp(a, b, sm(i / 5));
  const outw = (l: P2[], d: (i: number) => number) => l.map((q, i) => {
    const a = l[Math.max(0, i - 1)], b = l[Math.min(l.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], n = Math.hypot(dx, dy) || 1;
    return i === l.length - 1 ? ([0, q[1] + d(i)] as P2) : ([q[0] + (dy * d(i)) / n, q[1] - (dx * d(i)) / n] as P2);
  });
  const sac: FoldGeo['sac'] = [sacIn, outw(sacIn, (i) => tw(i, TEN, 7)), outw(sacIn, (i) => tw(i, TEN + TP, 7 + TC))];

  // ———— the coelom's medial wall and the link that holds the gut ————
  const k = ss(0.34, 0.97, ff);
  const top = parIn[0], end = visOut[root];
  const flat = evenly(curve([top, [lerp(top[0], end[0], 0.2) - 5, lerp(top[1], end[1], 0.35)], [lerp(top[0], end[0], 0.75) - 4, lerp(top[1], end[1], 0.7)], end], 8), CL_N);
  const hw = lerp(lerp(end[0], MESO_HW, ss(0.5, 1, k)), 62, broad * ss(0.5, 0.9, ff));
  const final = backWallTo(Math.max(MESO_HW, hw));
  const close = flat.map((q, i) => mix(q, final[i], k));
  close[0] = top;
  const a0 = close[CL_N], mid: P2 = [lerp((a0[0] + end[0]) / 2, Math.min(a0[0], end[0]) * 0.96, 0.6), (a0[1] + end[1]) / 2];
  const link = Array.from({ length: 13 }, (_, i): P2 => {
    const t = i / 12, s = 1 - t;
    return [s * s * a0[0] + 2 * s * t * mid[0] + t * t * end[0], s * s * a0[1] + 2 * s * t * mid[1] + t * t * end[1]];
  });
  return { ff, skin, skinIn, parOut, parIn, amn, endo, endoOut, visOut, root, sac, neck, close, link, at, rib, edge };
}
