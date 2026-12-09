'use client';

import { useMemo, type CSSProperties } from 'react';
import type { LiveSchemeDef, SchemeNode } from '@/content/sim-scheme';
import { MAP, layoutMap, type MapNode } from './layout';
import styles from './scheme.module.css';

export interface SchemeMapProps {
  def: LiveSchemeDef;
  /** Nodes formed so far (the map grows with the topic); all when omitted. */
  show?: ReadonlySet<string>;
  /** Nodes still to come, drawn as empty "?" boxes (what the topic will add). */
  ghosts?: boolean;
  lateShown?: ReadonlySet<string>;
  active?: ReadonlySet<string>;
  path?: ReadonlySet<string>;
  /** The node followed now (rings it, lights its trail and joins). */
  focus?: string | null;
  /** Covered adult end points (recall); clicking one reveals it. */
  covered?: ReadonlySet<string>;
  onReveal?: (id: string) => void;
  onNode?: (n: SchemeNode) => void;
  onHoverNode?: (n: SchemeNode | null) => void;
  /** Stagger-draw everything on mount (opening the map); else only new nodes draw in. */
  drawAll?: boolean;
}

const KIND_MARK: Record<SchemeNode['kind'], string> = {
  origin: '●',
  step: '',
  anastomosis: '⇄',
  fate: '',
  gone: '×',
  shunt: '⇢',
};
const SIDE: Record<string, string> = { esk: 'ESK', ezk: 'EZK', bi: 'BIAK', erdi: 'ERDIA' };

export function SchemeMap({ def, show, ghosts, lateShown, active, path, focus, covered, onReveal, onNode, onHoverNode, drawAll }: SchemeMapProps) {
  const all = useMemo(() => layoutMap(def, ghosts ? undefined : show, lateShown ?? new Set(def.nodes.map((n) => n.id))), [def, ghosts, show, lateShown]);

  // The focus node's whole story: its ancestors, its descendants, what drains into it and where it drains.
  const lit = useMemo(() => {
    const s = new Set<string>();
    if (!focus) return s;
    const byId = new Map(def.nodes.map((n) => [n.id, n]));
    let cur = byId.get(focus);
    while (cur) {
      s.add(cur.id);
      cur = cur.parentId ? byId.get(cur.parentId) : undefined;
    }
    const down = (id: string) => def.nodes.filter((n) => n.parentId === id).forEach((n) => (s.add(n.id), down(n.id)));
    down(focus);
    def.nodes.forEach((n) => n.joins?.forEach((j) => (j.to === focus || n.id === focus) && (s.add(n.id), s.add(j.to))));
    return s;
  }, [def, focus]);

  const order = useMemo(() => new Map(def.nodes.map((n, i) => [n.id, i])), [def]);
  const isShown = (id: string) => !show || show.has(id);
  const dimOthers = !!focus;

  const nodeEl = (m: MapNode) => {
    const n = m.node;
    const g = def.groups.find((x) => x.id === n.group)!;
    const shown = isShown(n.id);
    const isCovered = shown && !!covered?.has(n.id);
    const isActive = !!active?.has(n.id);
    const isFocus = focus === n.id;
    const inPath = !!path?.has(n.id);
    const cls = [
      styles.mNode,
      styles[`k_${n.kind}`],
      !shown ? styles.mGhost : '',
      isActive ? styles.mActive : '',
      isFocus ? styles.mFocus : '',
      inPath ? styles.mPath : '',
      dimOthers && !lit.has(n.id) && !isActive ? styles.mDim : '',
      isCovered ? styles.mCovered : '',
      onNode || isCovered ? styles.mClick : '',
    ]
      .filter(Boolean)
      .join(' ');
    const delay = drawAll ? (order.get(n.id) ?? 0) * 38 : 0;
    const textX = m.x + 12;
    const ty = m.y + 8 + 10.5;
    const subY = ty + (m.label.length - 1) * MAP.labelLine + MAP.subLine + 1;
    const mark = KIND_MARK[n.kind];
    return (
      <g
        key={n.id}
        className={cls}
        style={{ '--c': g.color, '--d': `${delay}ms` } as CSSProperties}
        data-node={n.id}
        onPointerEnter={() => shown && onHoverNode?.(n)}
        onPointerLeave={() => onHoverNode?.(null)}
        onClick={() => {
          if (!shown) return;
          if (isCovered) onReveal?.(n.id);
          else onNode?.(n);
        }}
        role={shown && (onNode || isCovered) ? 'button' : undefined}
        tabIndex={shown && (onNode || isCovered) ? 0 : undefined}
        aria-label={isCovered ? 'Estalita: sakatu erakusteko' : shown ? `${n.label}${n.sub ? `: ${n.sub}` : ''}` : undefined}
        onKeyDown={(e) => {
          if (e.key !== 'Enter' && e.key !== ' ') return;
          e.preventDefault();
          e.stopPropagation();
          if (isCovered) onReveal?.(n.id);
          else if (shown) onNode?.(n);
        }}
      >
        <rect className={styles.mBox} x={m.x} y={m.y} width={m.w} height={m.h} rx={8} />
        <rect className={styles.mStripe} x={m.x} y={m.y + 5} width={3} height={m.h - 10} rx={1.5} />
        {!shown ? (
          <text className={styles.mQ} x={m.x + m.w / 2} y={m.y + m.h / 2 + 4} textAnchor="middle">
            ?
          </text>
        ) : isCovered ? (
          <>
            <text className={styles.mQ} x={m.x + m.w / 2} y={m.y + m.h / 2 - 1} textAnchor="middle">
              ?
            </text>
            <text className={styles.mQHint} x={m.x + m.w / 2} y={m.y + m.h / 2 + 12} textAnchor="middle">
              zer da? sakatu
            </text>
          </>
        ) : (
          <>
            <text className={styles.mLabel} x={textX} y={ty}>
              {m.label.map((l, i) => (
                <tspan key={i} x={textX} dy={i === 0 ? 0 : MAP.labelLine}>
                  {i === 0 && mark ? `${mark} ` : ''}
                  {l}
                </tspan>
              ))}
            </text>
            {m.sub.length > 0 && (
              <text className={styles.mSub} x={textX} y={subY}>
                {m.sub.map((l, i) => (
                  <tspan key={i} x={textX} dy={i === 0 ? 0 : MAP.subLine}>
                    {l}
                  </tspan>
                ))}
              </text>
            )}
            {m.late.length > 0 && (
              <text className={`${styles.mLate}${n.late?.gone ? ` ${styles.mLateLig}` : ''}`} x={textX} y={subY + m.sub.length * MAP.subLine + 3}>
                {m.late.map((l, i) => (
                  <tspan key={i} x={textX} dy={i === 0 ? 0 : MAP.subLine}>
                    {l}
                  </tspan>
                ))}
              </text>
            )}
            {n.side && n.side !== 'bi' && n.side !== 'erdi' && (
              <text className={styles.mSide} x={m.x + m.w - 7} y={m.y + 12} textAnchor="end">
                {SIDE[n.side]}
              </text>
            )}
          </>
        )}
      </g>
    );
  };

  return (
    <svg className={styles.map} viewBox={`0 0 ${all.w} ${all.h}`} width={all.w} height={all.h} role="img" aria-label={`${def.title}: jatorritik heldura`}>
      <defs>
        <marker id="sm-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0.6 L7.4,4 L0,7.4 Z" fill="context-stroke" />
        </marker>
      </defs>
      {all.lanes.map((l) => (
        <g key={l.id} className={styles.mLane} style={{ '--c': l.color } as CSSProperties}>
          <rect x={6} y={l.y} width={all.w - 12} height={l.h + 4} rx={12} className={styles.mLaneBg} />
          <circle cx={MAP.pad + 5} cy={l.y + 11} r={4} fill={l.color} />
          <text x={MAP.pad + 15} y={l.y + 15} className={styles.mLaneTitle}>
            {l.title}
            {l.note && (
              <tspan className={styles.mLaneNote} dx={8}>
                {`· ${l.note}`}
              </tspan>
            )}
          </text>
        </g>
      ))}
      <g className={styles.mCols} aria-hidden>
        {['Jatorria', '', '', 'Helduan'].map((t, i) =>
          t ? (
            <text key={t} x={i === 0 ? MAP.pad + 4 : MAP.pad + i * (MAP.colW + MAP.gap) + MAP.colW - 4} y={MAP.pad + 8} textAnchor={i === 0 ? 'start' : 'end'}>
              {t}
            </text>
          ) : null,
        )}
      </g>
      {all.edges.map((e) => {
        const shown = isShown(e.from) && isShown(e.to);
        const hot = lit.has(e.from) && lit.has(e.to);
        const delay = drawAll ? Math.max(order.get(e.from) ?? 0, order.get(e.to) ?? 0) * 38 + 120 : 0;
        return (
          <g key={e.id} className={`${styles.mEdge} ${e.kind === 'join' ? styles.mJoin : ''}${!shown ? ` ${styles.mGhost}` : ''}${hot ? ` ${styles.mHot}` : ''}${dimOthers && !hot ? ` ${styles.mDim}` : ''}`} style={{ '--c': e.color, '--d': `${delay}ms` } as CSSProperties}>
            <path d={e.d} pathLength={1} markerEnd={e.kind === 'join' ? 'url(#sm-arrow)' : undefined} />
            {e.kind === 'join' && e.label && hot && shown && (
              <text x={e.lx} y={e.ly} className={styles.mJoinLabel} textAnchor="middle">
                {e.label}
              </text>
            )}
          </g>
        );
      })}
      {[...all.nodes.values()].map(nodeEl)}
      {all.spines.map((s) => (
        <g key={s.id} className={styles.mSpine}>
          <text x={s.x} y={s.segs[0].y0 - 18} className={styles.mSpineTitle}>
            {s.label}
          </text>
          {s.sub && (
            <text x={s.x} y={s.segs[0].y0 - 7} className={styles.mSpineSub}>
              {s.sub}
            </text>
          )}
          <path className={styles.mSpineVessel} d={`M${s.x + s.w / 2},${s.segs[0].y0} V${s.segs[s.segs.length - 1].y1}`} />
          {s.segs.map((seg) => {
            const formed = isShown(seg.node);
            const src = all.nodes.get(seg.node);
            const segLit = focus === seg.node || lit.has(seg.node);
            return (
              <g key={seg.node} className={`${styles.mSeg}${formed ? '' : ` ${styles.mSegEmpty}`}${segLit ? ` ${styles.mSegLit}` : ''}`} style={{ '--c': seg.color } as CSSProperties}>
                {formed && src && <path className={styles.mSegLink} d={`M${src.x + src.w + 2},${seg.ny} H${s.x - 3}`} />}
                <rect x={s.x} y={seg.y0 + 1.5} width={s.w} height={seg.y1 - seg.y0 - 3} rx={4} />
                <text x={s.x + s.w + 6} y={(seg.y0 + seg.y1) / 2 - 1} className={styles.mSegLabel}>
                  {(formed && !covered?.has(seg.node) ? seg.label : '?').split(' ').map((w, i) => (
                    <tspan key={i} x={s.x + s.w + 6} dy={i === 0 ? 0 : 11}>
                      {w}
                    </tspan>
                  ))}
                </text>
              </g>
            );
          })}
        </g>
      ))}
    </svg>
  );
}
