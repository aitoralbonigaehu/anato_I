'use client';

import { useEffect, useEffectEvent, useState, type RefObject } from 'react';
import { createPortal } from 'react-dom';
import { HL_COLORS, setBlockHighlights, type Hl, type HlColor, type HlMap } from './highlights';
import styles from './apunteak.module.css';

/**
 * «Azpimarratu»: select words in a slide's text (lead, steps, «Gakoa», warnings: elements with
 * `data-hl`) and pick a colour; click a highlighted word to recolour or remove it. Painted with the
 * CSS Custom Highlight API, so the text and its marks are never rewritten.
 */

/** Characters from the start of `el` to a point inside it. */
function offsetIn(el: HTMLElement, node: Node, off: number): number {
  const r = document.createRange();
  r.setStart(el, 0);
  r.setEnd(node, off);
  return r.toString().length;
}

/** The range covering characters [s, e) of `el`'s text. */
function rangeAt(el: HTMLElement, s: number, e: number): Range | null {
  const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const r = document.createRange();
  let pos = 0;
  let started = false;
  for (let n = walk.nextNode(); n; n = walk.nextNode()) {
    const len = n.textContent?.length ?? 0;
    if (!started && s <= pos + len) {
      r.setStart(n, Math.max(0, s - pos));
      started = true;
    }
    if (started && e <= pos + len) {
      r.setEnd(n, Math.max(0, e - pos));
      return r;
    }
    pos += len;
  }
  return null;
}

const supported = () => typeof CSS !== 'undefined' && 'highlights' in CSS && typeof Highlight !== 'undefined';
const blockOf = (n: Node | null) => (n instanceof Element ? n : n?.parentElement)?.closest<HTMLElement>('[data-hl]') ?? null;

type Place = { x: number; y: number; below: boolean };
type Bar = ({ mode: 'new'; key: string; s: number; e: number; t: string } | { mode: 'edit'; key: string; hl: Hl }) & Place;

/** Above the words, centred, kept inside the window (below them when there is no room above). */
function placeAt(r: DOMRect): Place {
  const half = 150;
  const x = Math.min(Math.max(r.left + r.width / 2, half + 8), window.innerWidth - half - 8);
  const below = r.top < 70;
  return { x, y: below ? r.bottom : r.top, below };
}

export function Highlighter({ week, slideId, map, root }: { week: number; slideId: string; map: HlMap; root: RefObject<HTMLElement | null> }) {
  const [bar, setBar] = useState<Bar | null>(null);
  const keyOf = (el: HTMLElement) => `${slideId}|${el.dataset.hl}`;

  // Paint after every render: steps fold and unfold, so the blocks come and go.
  useEffect(() => {
    const el = root.current;
    if (!el || !supported()) return;
    const by: Record<HlColor, Range[]> = { hori: [], berde: [], arrosa: [], urdin: [] };
    el.querySelectorAll<HTMLElement>('[data-hl]').forEach((b) => {
      for (const h of map[keyOf(b)] ?? []) {
        const r = rangeAt(b, h.s, h.e);
        if (r) by[h.c].push(r);
      }
    });
    for (const { c } of HL_COLORS) CSS.highlights.set(`apunteak-${c}`, new Highlight(...by[c]));
  });
  useEffect(
    () => () => {
      if (supported()) for (const { c } of HL_COLORS) CSS.highlights.delete(`apunteak-${c}`);
    },
    [],
  );

  const look = useEffectEvent(() => {
    const el = root.current;
    const sel = window.getSelection();
    if (!el || !sel || sel.rangeCount === 0 || !supported()) return setBar(null);
    const r = sel.getRangeAt(0);
    const a = blockOf(r.startContainer);
    const b = blockOf(r.endContainer);
    if (!a || a !== b || !el.contains(a)) return setBar(null);
    const rect = r.getBoundingClientRect();
    if (!sel.isCollapsed) {
      const s = offsetIn(a, r.startContainer, r.startOffset);
      const e = offsetIn(a, r.endContainer, r.endOffset);
      const t = r.toString().trim();
      if (e - s < 2 || !t) return setBar(null);
      return setBar({ mode: 'new', key: keyOf(a), s, e, t, ...placeAt(rect) });
    }
    // A click on a highlighted word: recolour or remove it.
    const at = offsetIn(a, r.startContainer, r.startOffset);
    const hl = (map[keyOf(a)] ?? []).find((h) => at >= h.s && at <= h.e);
    if (!hl) return setBar(null);
    const hr = rangeAt(a, hl.s, hl.e)?.getBoundingClientRect() ?? rect;
    setBar({ mode: 'edit', key: keyOf(a), hl, ...placeAt(hr) });
  });

  const apply = (c: HlColor) => {
    if (!bar) return;
    const list = map[bar.key] ?? [];
    if (bar.mode === 'new') {
      // A new highlight replaces the ones it overlaps.
      setBlockHighlights(week, bar.key, [...list.filter((h) => h.e <= bar.s || h.s >= bar.e), { s: bar.s, e: bar.e, c, t: bar.t }]);
    } else setBlockHighlights(week, bar.key, list.map((h) => (h === bar.hl ? { ...h, c } : h)));
    window.getSelection()?.removeAllRanges();
    setBar(null);
  };
  const remove = () => {
    if (!bar) return;
    const list = map[bar.key] ?? [];
    if (bar.mode === 'edit') setBlockHighlights(week, bar.key, list.filter((h) => h !== bar.hl));
    else setBlockHighlights(week, bar.key, list.filter((h) => h.e <= bar.s || h.s >= bar.e));
    window.getSelection()?.removeAllRanges();
    setBar(null);
  };

  const onKey = useEffectEvent((e: KeyboardEvent) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (bar && e.key === 'Escape') setBar(null);
    if (bar?.mode === 'new' && (e.key === 'h' || e.key === 'H')) {
      e.preventDefault();
      apply('hori');
    }
  });

  useEffect(() => {
    let down = false;
    let wait = 0;
    const press = () => {
      down = true;
    };
    const up = () => {
      down = false;
      setTimeout(() => look(), 0);
    };
    // Touch: a long press selects and the handles move the selection with no pointerup on the page.
    const changed = () => {
      clearTimeout(wait);
      if (!down) wait = window.setTimeout(() => look(), 350);
    };
    const key = (e: KeyboardEvent) => onKey(e);
    const keyUp = (e: KeyboardEvent) => e.shiftKey && look();
    const close = () => setBar(null);
    document.addEventListener('pointerdown', press);
    document.addEventListener('selectionchange', changed);
    document.addEventListener('pointerup', up);
    document.addEventListener('keydown', key);
    document.addEventListener('keyup', keyUp);
    window.addEventListener('scroll', close, true);
    window.addEventListener('resize', close);
    return () => {
      clearTimeout(wait);
      document.removeEventListener('pointerdown', press);
      document.removeEventListener('selectionchange', changed);
      document.removeEventListener('pointerup', up);
      document.removeEventListener('keydown', key);
      document.removeEventListener('keyup', keyUp);
      window.removeEventListener('scroll', close, true);
      window.removeEventListener('resize', close);
    };
  }, []);

  if (!bar) return null;
  const overlaps = bar.mode === 'new' && (map[bar.key] ?? []).some((h) => h.s < bar.e && h.e > bar.s);
  // On <body>: the slide slides in with a transform, which would pin a fixed bar to the slide.
  return createPortal(
    <div
      className={`${styles.hlBar} ${bar.below ? styles.hlBarBelow : ''}`}
      style={{ left: bar.x, top: bar.y }}
      role="toolbar"
      aria-label="Azpimarratu"
      // Keep the selection while a key is pressed.
      onPointerDown={(e) => e.preventDefault()}
      onPointerUp={(e) => e.stopPropagation()}
    >
      <span className={styles.hlLabel}>{bar.mode === 'new' ? 'Azpimarratu' : 'Azpimarra'}</span>
      {HL_COLORS.map(({ c, label }) => (
        <button
          key={c}
          type="button"
          className={`${styles.hlSwatch} ${styles[`hl_${c}`]} ${bar.mode === 'edit' && bar.hl.c === c ? styles.hlSwatchOn : ''}`}
          onClick={() => apply(c)}
          title={c === 'hori' ? `${label} (H)` : label}
          aria-label={label}
        />
      ))}
      {(bar.mode === 'edit' || overlaps) && (
        <button type="button" className={styles.hlRemove} onClick={remove} title="Kendu azpimarra">
          Kendu
        </button>
      )}
    </div>,
    document.body,
  );
}
