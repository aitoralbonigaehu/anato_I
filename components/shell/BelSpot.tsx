'use client';

import { useId, useMemo, useRef } from 'react';
import type { BelItem, BelPlate } from '@/content/belortzioak';
import c from './bel-structures.module.css';

/**
 * One Belortzioak figure with one structure lit: the rest of the drawing stays, fainter; the structure glows
 * along its traced outline (or a dot where only its point is known), with the figure's own arrow. Optionally a
 * second structure in blue, a close view framing it, and a tap mark (practice). Used by Belortzioak by
 * structure and by the topic figure map; it imports nothing from Belortzioak.tsx (no import cycle).
 */

type Pt = [number, number];
const imgOf = (id: string) => `/belortzioak-irudiak/${id}.webp`;

// ---- one figure with one structure lit ------------------------------------------------------------------

/** The box a structure fills (figure fractions), for the close view. */
const boxOf = (items: BelItem[]): [number, number, number, number] => {
  const pts = items.flatMap((it) => [...it.targets, ...(it.area ?? []).flat(2)]);
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
};

interface SpotProps {
  plate: BelPlate;
  item: BelItem;
  /** Lit in a second colour: a neighbour pointed at in the list. */
  other?: BelItem | null;
  /** Show the structure (false while it is being asked). */
  show: boolean;
  close: boolean;
  /** Give both choices the same crop without revealing the other outline. */
  frameWith?: BelItem;
  tap?: { at: Pt; right: boolean } | null;
  onTap?: (p: Pt) => void;
}

export function Spot({ plate, item, other, show, close, frameWith, tap, onTap }: SpotProps) {
  const id = useId().replace(/:/g, '');
  const svg = useRef<SVGSVGElement>(null);
  const [W, H] = plate.size;
  const at = ([x, y]: Pt): Pt => [x * W, y * H];
  const path = (shape: Pt[][]) => shape.map((ring) => `M${ring.map((p) => at(p).join(' ')).join('L')}Z`).join('');
  // The close view frames the structure (and the neighbour pointed at) with room around it, never under 45% of
  // the figure, so where it is in the body still reads.
  const view = useMemo(() => {
    if (!close) return [0, 0, W, H];
    const [x0, y0, x1, y1] = boxOf([item, ...(other ? [other] : []), ...(frameWith ? [frameWith] : [])]);
    const side = Math.max(0.45, (x1 - x0) * 1.9 * (W / H), (y1 - y0) * 1.9);
    const h = Math.min(1, side) * H;
    const w = Math.min(W, h * Math.max(0.8, W / H));
    const cx = ((x0 + x1) / 2) * W;
    const cy = ((y0 + y1) / 2) * H;
    return [Math.min(W - w, Math.max(0, cx - w / 2)), Math.min(H - h, Math.max(0, cy - h / 2)), w, h];
  }, [close, item, other, frameWith, W, H]);
  const unit = view[3] / 100;

  const lit = (it: BelItem, cls: string, k: string) =>
    it.area?.length ? (
      it.area.map((sh, i) => <path key={`${k}${i}`} className={cls} d={path(sh)} fillRule="evenodd" />)
    ) : (
      <g key={k} className={cls}>
        {it.targets.map((t, i) => {
          const [x, y] = at(t);
          return <circle key={i} cx={x} cy={y} r={unit * 2.2} />;
        })}
      </g>
    );
  const arrow = (it: BelItem) => {
    if (!it.arrow) return null;
    const [lx, ly] = at(it.label);
    return it.targets.map((t, i) => {
      const [x, y] = at(t);
      if (Math.hypot(x - lx, y - ly) < unit * 3) return null;
      return <line key={i} className={c.arrow} x1={lx} y1={ly} x2={x} y2={y} markerEnd={`url(#${id}-h)`} strokeWidth={unit * 0.55} />;
    });
  };

  return (
    <svg
      ref={svg}
      className={`${c.spot}${onTap ? ` ${c.isAsking}` : ''}`}
      viewBox={view.join(' ')}
      role="img"
      aria-label={`${plate.title}${show ? `: ${item.name}` : ''}`}
      onClick={(e) => {
        if (!onTap) return;
        const m = svg.current?.getScreenCTM();
        if (!m) return;
        const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
        onTap([p.x / W, p.y / H]);
      }}
    >
      <defs>
        <mask id={`${id}-m`} maskUnits="userSpaceOnUse" x="0" y="0" width={W} height={H}>
          <rect width={W} height={H} fill="#fff" />
          {show && item.area?.map((sh, i) => <path key={i} d={path(sh)} fill="#000" fillRule="evenodd" />)}
        </mask>
        <clipPath id={`${id}-c`}>{item.area?.map((sh, i) => <path key={i} d={path(sh)} clipRule="evenodd" />)}</clipPath>
        <clipPath id={`${id}-other`}>{other?.area?.map((sh, i) => <path key={i} d={path(sh)} clipRule="evenodd" />)}</clipPath>
        <marker id={`${id}-h`} viewBox="0 0 10 10" refX="10" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M0 1.5 L10 5 L0 8.5 Z" fill="context-stroke" />
        </marker>
      </defs>
      <rect className={c.paper} width={W} height={H} />
      {/* The rest of the figure stays, fainter, while the structure is lit at full strength. */}
      <image href={imgOf(plate.id)} width={W} height={H} className={show ? c.faint : c.img} mask={show && item.area?.length ? `url(#${id}-m)` : undefined} />
      {show && !!item.area?.length && <image href={imgOf(plate.id)} width={W} height={H} className={c.img} clipPath={`url(#${id}-c)`} />}
      {other && <g clipPath={other.area?.length ? `url(#${id}-other)` : undefined}>{lit(other, c.other, 'o')}</g>}
      {show && <g clipPath={item.area?.length ? `url(#${id}-c)` : undefined}>{lit(item, c.lit, 'l')}</g>}
      {show && arrow(item)}
      {tap && (
        <g className={tap.right ? c.tapOk : c.tapBad} transform={`translate(${at(tap.at).join(' ')})`}>
          <path d={`M${-unit * 2} ${-unit * 2} L${unit * 2} ${unit * 2} M${unit * 2} ${-unit * 2} L${-unit * 2} ${unit * 2}`} strokeWidth={unit * 0.8} />
        </g>
      )}
    </svg>
  );
}
