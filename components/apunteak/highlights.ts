'use client';

import { useSyncExternalStore } from 'react';

/**
 * The student's own highlights («Azpimarrak») on the slides, per topic, kept in this browser.
 * A highlight is a span of characters in one text block of a slide (its lead, a step, a «Gakoa» line,
 * a warning), keyed `<slide id>|<block>`; `t` keeps the words for the list in «Laburpena».
 */
export type HlColor = 'hori' | 'berde' | 'arrosa' | 'urdin';
export const HL_COLORS: { c: HlColor; label: string }[] = [
  { c: 'hori', label: 'Horia' },
  { c: 'berde', label: 'Berdea' },
  { c: 'arrosa', label: 'Arrosa' },
  { c: 'urdin', label: 'Urdina' },
];
export interface Hl {
  s: number;
  e: number;
  c: HlColor;
  t: string;
}
export type HlMap = Readonly<Record<string, readonly Hl[]>>;

const listeners = new Set<() => void>();
const keyOf = (week: number) => `enbrioatlas:apunteak-azpimarrak-${week}`;
const isColor = (c: unknown): c is HlColor => HL_COLORS.some((x) => x.c === c);

function read(week: number): string {
  try {
    return localStorage.getItem(keyOf(week)) ?? '{}';
  } catch {
    return '{}';
  }
}

const parsed = new Map<string, HlMap>();
function parse(raw: string): HlMap {
  const hit = parsed.get(raw);
  if (hit) return hit;
  let out: Record<string, Hl[]> = {};
  try {
    const v: unknown = JSON.parse(raw);
    if (v && typeof v === 'object')
      out = Object.fromEntries(
        Object.entries(v as Record<string, unknown>)
          .map(([k, list]) => [
            k,
            (Array.isArray(list) ? list : []).filter(
              (h): h is Hl => !!h && typeof h.s === 'number' && typeof h.e === 'number' && h.e > h.s && isColor(h.c) && typeof h.t === 'string',
            ),
          ])
          .filter(([, list]) => list.length > 0),
      );
  } catch {
    /* a broken value reads as no highlights */
  }
  parsed.set(raw, out);
  return out;
}

export function useHighlights(week: number): HlMap {
  const raw = useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      window.addEventListener('storage', cb);
      return () => {
        listeners.delete(cb);
        window.removeEventListener('storage', cb);
      };
    },
    () => read(week),
    () => '{}',
  );
  return parse(raw);
}

/** Replace one block's highlights (an empty list removes the block). */
export function setBlockHighlights(week: number, key: string, list: readonly Hl[]) {
  const all: Record<string, readonly Hl[]> = { ...parse(read(week)) };
  if (list.length) all[key] = [...list].sort((a, b) => a.s - b.s);
  else delete all[key];
  try {
    localStorage.setItem(keyOf(week), JSON.stringify(all));
  } catch {
    /* private mode: the highlight just does not stay */
  }
  listeners.forEach((f) => f());
}

/** Remove every highlight of a slide. */
export function clearSlideHighlights(week: number, slideId: string) {
  const all = Object.fromEntries(Object.entries(parse(read(week))).filter(([k]) => !k.startsWith(`${slideId}|`)));
  try {
    localStorage.setItem(keyOf(week), JSON.stringify(all));
  } catch {
    /* ignore */
  }
  listeners.forEach((f) => f());
}

/** How many highlights each slide has. */
export function countBySlide(map: HlMap): Map<string, number> {
  const out = new Map<string, number>();
  for (const [k, list] of Object.entries(map)) {
    const id = k.split('|')[0];
    out.set(id, (out.get(id) ?? 0) + list.length);
  }
  return out;
}
