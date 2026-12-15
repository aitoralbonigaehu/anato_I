import { describe, expect, it } from 'vitest';
import {
  BRIDGES,
  JOURNEY,
  PREDICT12,
  ROUTES,
  RULES12,
  RULES13,
  VEIN_PUZZLE,
  WHY12,
  WHY13,
} from '@/content/eratorriak/understand';
import { ORIGINS as VEIN_ORIGINS } from '@/content/eratorriak/veins';
import { SEG, STAGE_COUNT, lifeAt } from '@/content/eratorriak/arteries';
import { w12 } from '@/content/notes-text/w12';
import { w13 } from '@/content/notes-text/w13';

/** Notes block ids (paragraph level) of topics 12 and 13. */
const BLOCKS = new Set([...w12, ...w13].map((b) => b.id));

describe('Eratorriak · Ulertu (12–13)', () => {
  it('cites only notes blocks that exist', () => {
    const all = [...RULES12, ...RULES13, ...WHY12, ...WHY13, ...PREDICT12, ...BRIDGES, ...JOURNEY].flatMap((x) => x.refs);
    const refs = [...all, ...VEIN_PUZZLE.flatMap((p) => (p.ref ? [p.ref] : []))];
    expect(refs.length).toBeGreaterThan(80);
    for (const r of refs) expect(BLOCKS.has(r), r).toBe(true);
  });

  it('predict steps light real pieces, never go back in time and keep answers in range', () => {
    let last = 0;
    for (const s of PREDICT12) {
      expect(s.ask, s.title).toBeGreaterThanOrEqual(last);
      expect(s.show, s.title).toBeGreaterThanOrEqual(s.ask);
      expect(s.show).toBeLessThan(STAGE_COUNT);
      last = s.show;
      for (const k of s.lit) {
        expect(SEG.has(k), k).toBe(true);
        // A lit piece is drawn at the moment it is asked about.
        expect(lifeAt(SEG.get(k)!, s.ask) + lifeAt(SEG.get(k)!, s.show), `${s.title}: ${k}`).toBeGreaterThan(0);
      }
      if (s.q) {
        expect(s.options?.length, s.title).toBeGreaterThanOrEqual(2);
        expect(s.answer, s.title).toBeGreaterThanOrEqual(0);
        expect(s.answer!, s.title).toBeLessThan(s.options!.length);
      }
    }
    // Rules that point at a step point at a real one.
    for (const r of RULES12) if (r.step !== undefined) expect(PREDICT12[r.step], r.title).toBeTruthy();
  });

  it('a piece asked about is not already a ghost (the answer would show)', () => {
    PREDICT12.forEach((s, i) => {
      if (!s.q) return;
      for (const k of s.lit) {
        // A ghost while asked is fine only when an earlier step already showed that piece go.
        if (lifeAt(SEG.get(k)!, s.ask) === 3) expect(PREDICT12.slice(0, i).some((e) => e.lit.includes(k)), `${s.title}: ${k}`).toBe(true);
      }
    });
  });

  it('bridges: one bridge each, sides drawn once, known origins', () => {
    for (const b of BRIDGES) {
      const at = b.parts.map((p) => p.at);
      expect(new Set(at).size, b.id).toBe(at.length);
      expect(at.filter((a) => a === 'B').length, b.id).toBe(1);
      expect(at.includes('R1') && at.includes('L1'), b.id).toBe(true);
      for (const p of b.parts) expect(VEIN_ORIGINS[p.origin], `${b.id} ${p.at}`).toBeTruthy();
      // The side that wins keeps something.
      if (b.wins !== 'none') expect(b.parts.some((p) => p.at.startsWith(b.wins) && p.keep), b.id).toBe(true);
    }
    // Umbilical veins are the one exception.
    expect(BRIDGES.filter((b) => b.wins === 'L').map((b) => b.id)).toEqual(['zilbor']);
  });

  it('vein puzzle: unique keys, drawable paths, the IVC in three origins and the SVC in two', () => {
    const keys = VEIN_PUZZLE.map((p) => p.key);
    expect(new Set(keys).size).toBe(keys.length);
    for (const p of VEIN_PUZZLE) {
      expect(p.d, p.key).toMatch(/^M/);
      if (p.answer) expect(VEIN_ORIGINS[p.answer], p.key).toBeTruthy();
    }
    const ans = (k: string) => VEIN_PUZZLE.find((p) => p.key === k)!.answer;
    expect([ans('ivcH'), ans('ivcR'), ans('ivcS')]).toEqual(['vit', 'sub', 'sacro']);
    expect([ans('svc1'), ans('svc2')]).toEqual(['ant', 'common']);
    expect([ans('azy'), ans('azyArch')]).toEqual(['supra', 'post']);
  });

  it('journey: every route it runs or closes exists; birth closes the four shunts and the umbilical arteries', () => {
    const routes = new Set(ROUTES.map((r) => r.key));
    for (const s of JOURNEY) for (const k of [...s.run, ...(s.close ?? [])]) expect(routes.has(k), `${s.title}: ${k}`).toBe(true);
    const closed = JOURNEY.flatMap((s) => s.close ?? []).sort();
    expect(closed).toEqual(['da', 'dv', 'fo', 'ua', 'uv']);
    for (const k of closed) expect(ROUTES.find((r) => r.key === k)!.closes, k).toBeTruthy();
    // The notes' two numbers, and no others.
    expect(JOURNEY.map((s) => s.sat).filter(Boolean)).toEqual(['%80 inguru', '%58 inguru']);
  });
});
