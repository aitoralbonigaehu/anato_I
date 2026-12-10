'use client';

import Link from 'next/link';
import type { CSSProperties, MouseEvent, ReactNode } from 'react';
import { requestProgressSync } from '@/components/account/account';
import { cycleGridMark, treeMarkKey, useGridMarks } from '@/lib/study/grid-marks';

const HINT = 'Sakatu: gorriz → laranjaz → kendu';

/**
 * A box in an Eratorriak tree. A click marks it red (I don't know it), again orange (unsure), a third time clears
 * it. A box that opens the simulator still does with Ctrl/⌘-click or the middle button.
 */
export function MarkChip({ week, tree, item, href, className, style, title, node, children }: {
  /** Which tree box this is (also from server components, so plain values only). */
  week: number;
  tree: string;
  item: { id?: string; label?: string };
  href?: string | null;
  className: string;
  style?: CSSProperties;
  title?: string;
  node?: string;
  children: ReactNode;
}) {
  const markKey = treeMarkKey(week, tree, item);
  const mark = useGridMarks()[markKey]?.state ?? null;
  const onClick = (e: MouseEvent) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    cycleGridMark(markKey);
    requestProgressSync();
  };
  const tip = [title, href ? `${HINT} · Ctrl+klik: simulagailuan ireki` : HINT].filter(Boolean).join('\n\n');
  const state = mark === 'red' ? 'Gorriz markatuta. Sakatu laranjaz markatzeko' : mark === 'orange' ? 'Laranjaz markatuta. Sakatu marka kentzeko' : 'Sakatu gorriz markatzeko';
  return href ? (
    <Link className={className} style={style} href={href} title={tip} data-node={node} data-mark={mark ?? undefined} aria-description={state} onClick={onClick}>
      {children}
    </Link>
  ) : (
    <button type="button" className={className} style={style} title={tip} data-node={node} data-mark={mark ?? undefined} aria-pressed={mark === 'red' ? true : mark === 'orange' ? 'mixed' : false} onClick={onClick}>
      {children}
    </button>
  );
}
