import { describe, expect, it } from 'vitest';
import { WP0, wombModel, type WombPose } from '@/components/scenes/week6/womb-model';
import { OP0, openedSacModel } from '@/components/scenes/week5/opened-sac-model';
import { HEAD_SHARE, SP0, STAND_WEEKS, standModel } from '@/components/scenes/week5/standing-model';
import type { Item3 } from '@/lib/three-d/scene';

/** The body of the fetus is checked in topic5-models; here only what these models add. */
const own = (items: Item3[]) => items.filter((i) => !/^(w6|o5)ft-/.test(i.key));
const sound = (items: Item3[], pts: Record<string, readonly number[]>, what: string) => {
  expect(new Set(items.map((i) => i.key)).size, `${what}: one key per part`).toBe(items.length);
  for (const { key, mesh } of items) {
    const n = mesh.pos.length / 3;
    expect(mesh.pos.every(Number.isFinite) && mesh.nrm.every(Number.isFinite), `${what}: ${key} has a point that is no number`).toBe(true);
    expect(mesh.idx.every((i) => i < n), `${what}: ${key} asks for a point it does not have`).toBe(true);
  }
  for (const [id, p] of Object.entries(pts)) expect(p.every(Number.isFinite), `${what}: ${id}`).toBe(true);
};
const tris = (items: Item3[]) => own(items).reduce((a, i) => a + i.mesh.idx.length / 3, 0);

const POSES: [string, Partial<WombPose>][] = [
  ['whole', { open: 0, b1: 0.3, b2: 0, e: 0, ves: 0 }],
  ['opening', { open: 0.4, b1: 0.5, b2: 0 }],
  ['branched', {}],
  ['thin', { thin: 1 }],
  ['two poles', { frond: 1, leu: 0 }],
  ['growing', { frond: 1, leu: 0, g: 0.5, cap: 0.5 }],
  ['grown', { frond: 1, leu: 0, g: 1, cap: 0 }],
  ['filled', { frond: 1, leu: 0, g: 1, cap: 0, am: 1 }],
];

describe('topic 6: the chorionic sac in the womb', () => {
  it('every moment from the whole sac to figure B is made of whole parts, within its budget', () => {
    for (const [name, p] of POSES) {
      const { items, pts } = wombModel({ ...WP0, ...p });
      sound(items, pts, name);
      expect(tris(items), `${name}: triangles`).toBeLessThan(150000);
    }
  }, 90000);

  it('the villi go from the anembryonic pole, the capsular decidua and the two cavities close, as the notes tell', () => {
    const has = (p: Partial<WombPose>, key: RegExp) => wombModel({ ...WP0, ...p }).items.some((i) => key.test(i.key) && (i.show ?? 1) > 0.5);
    expect([has({}, /^w-villi-c/), has({ frond: 1, leu: 0 }, /^w-villi-c/)]).toEqual([true, false]);
    expect(has({ frond: 1, leu: 0 }, /^w-villi-b/)).toBe(true);
    expect([has({ frond: 1, leu: 0 }, /^w-caps/), has({ frond: 1, leu: 0, g: 1, cap: 0 }, /^w-caps/)]).toEqual([true, false]);
    // Figure B: no room is left between amnion and chorion, so nothing is named there.
    expect(wombModel({ ...WP0, frond: 1, leu: 0, g: 1, cap: 0, am: 1 }).pts['korion-barrunbea']).toBeUndefined();
  }, 90000);

  it('half way, a layer lies between its two ends: nothing jumps', () => {
    const y = (g: number) => wombModel({ ...WP0, frond: 1, leu: 0, g, cap: 1 - g }).pts['korion-leuna'];
    for (let i = 1; i <= 10; i++) expect(Math.hypot(...y(i / 10).map((v, k) => v - y((i - 1) / 10)[k])), `step ${i}`).toBeLessThan(0.45);
  }, 90000);
});

describe('topic 5: the two figures of the notes added in 3D', () => {
  it('the sac opens and the embryo comes out of it in whole parts', () => {
    for (const out of [0, 0.15, 0.4, 0.7, 1]) {
      const { items, pts } = openedSacModel({ ...OP0, out });
      sound(items, pts, `out ${out}`);
      expect(tris(items), `out ${out}: triangles`).toBeLessThan(130000);
    }
    // In at first, beside it at the end: the sac stands right of x = -0.9.
    const x = (out: number) => openedSacModel({ out }).pts.enbrioia[0];
    expect(x(0)).toBeGreaterThan(0.4);
    expect(x(1)).toBeLessThan(-1.8);
  }, 90000);

  it('the four bodies stand at one height and the head takes about ½, ⅓ and ¼ of it', () => {
    const { items, pts } = standModel(SP0);
    sound(items, pts, 'standing');
    expect(tris(items)).toBeLessThan(190000);
    expect(STAND_WEEKS).toEqual([9, 12, 16, 38]);
    expect(Math.abs(HEAD_SHARE[0] - 1 / 2)).toBeLessThan(0.05);
    expect(Math.abs((HEAD_SHARE[1] + HEAD_SHARE[2]) / 2 - 1 / 3)).toBeLessThan(0.03);
    expect(Math.abs(HEAD_SHARE[3] - 1 / 4)).toBeLessThan(0.03);
    for (let i = 0; i < 4; i++) {
      const y = items.filter((k) => new RegExp(`^st${i}-(head|body|feet)$`).test(k.key)).flatMap((k) => [...k.mesh.pos].filter((_, j) => j % 3 === 1));
      expect(Math.abs(y.reduce((a, b) => Math.max(a, b)) - 3), `figure ${i}: vertex`).toBeLessThan(0.08);
      expect(Math.abs(y.reduce((a, b) => Math.min(a, b)) + 3), `figure ${i}: heel`).toBeLessThan(0.16);
    }
  }, 90000);
});
