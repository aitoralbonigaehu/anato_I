'use client';

import type { CSSProperties, KeyboardEvent } from 'react';
import { partStateAt, type LiveSchemeDef, type PlatePart, type StagePlate } from '@/content/sim-scheme';
import styles from './eskema.module.css';

/** The plate's frame: vessels in the middle band, names in the side gutters (x ≤ 92 / x ≥ 208). */
export const PLATE_W = 300;
export const PLATE_H = 190;
export const GUTTER_CHARS = 17;

/** Split a name into lines that fit a gutter (at most 3). */
export function wrap(text: string, max = GUTTER_CHARS): string[] {
  const out: string[] = [];
  let line = '';
  for (const w of text.split(' ')) {
    if (line && (line + ' ' + w).length > max) {
      out.push(line);
      line = w;
    } else line = line ? `${line} ${w}` : w;
  }
  if (line) out.push(line);
  return out.slice(0, 3);
}

const colorOf = (def: LiveSchemeDef, p: PlatePart) => p.color ?? def.groups.find((g) => g.id === p.group)?.color ?? '#8b8378';
/** Flow arrows run ON their vessels: white with a soft shadow reads on every colour and theme. */
const FLOW_MARKER = 'esk-flow-arrow';

interface Props {
  def: LiveSchemeDef;
  plate: StagePlate;
  beat: number;
  /** Scheme nodes to light (hovered in 3D, in the text or in the tree). */
  lit: ReadonlySet<string>;
  onHoverNode: (nodeId: string | null) => void;
  onPickNode?: (nodeId: string) => void;
  /** The study deck can give a shape its own action, even without a lineage node. */
  partActions?: ReadonlyMap<string, { label: string; pick: () => void }>;
  /** Seen from behind (like the 3D beside it): the embryo's right on the viewer's right. */
  mirror?: boolean;
  /** Scheme nodes the narration is naming right now: they glow softly (when nothing is pointed at). */
  said?: ReadonlySet<string>;
  /** Parts (by part id) the text is naming right now: they glow like `said` ones, node or not. */
  saidParts?: ReadonlySet<string>;
  /** Self-test: names show as "?" until clicked (part ids in `revealed`). */
  quiz?: { revealed: ReadonlySet<string>; onReveal: (partId: string) => void } | null;
}

/**
 * A stage's simplified drawing: thick vessels in their origin colour, organs as soft shapes, blood
 * flow as moving arrows. Parts draw themselves in on the beat the narration names them, thin out or
 * leave a faint trace when they disappear, and change name when they become something else.
 */
export function EskemaPlate({ def, plate, beat, lit, onHoverNode, onPickNode, partActions, mirror = false, said, saidParts, quiz = null }: Props) {
  const fx = (x: number) => (mirror ? PLATE_W - x : x);
  const parts = plate.parts.map((p) => ({ p, st: partStateAt(p, beat), color: colorOf(def, p) })).filter((x) => x.st.shown);
  const anyLit = parts.some((x) => x.p.node && lit.has(x.p.node));
  const isSaid = (p: PlatePart) => !anyLit && ((!!p.node && !!said?.has(p.node)) || !!saidParts?.has(p.id));

  const interactive = (p: PlatePart) => partActions ? partActions.has(p.id) : !!p.node;
  const hit = (p: PlatePart) => (interactive(p) ? ` ${styles.hit}` : '');
  const actionProps = (p: PlatePart, label = false) => {
    const action = partActions?.get(p.id);
    const pick = action?.pick ?? (p.node && onPickNode ? () => onPickNode(p.node!) : undefined);
    // Only one tab stop per part. The printed name is easier to focus than the path.
    const focusable = action && (label || !p.labelAt || !partStateAt(p, beat).label);
    return {
      onPointerEnter: p.node ? () => onHoverNode(p.node!) : undefined,
      onPointerLeave: p.node ? () => onHoverNode(null) : undefined,
      onClick: pick,
      ...(focusable ? {
        role: 'button',
        tabIndex: 0,
        'aria-label': action.label,
        onKeyDown: (e: KeyboardEvent<SVGElement>) => {
          if (e.key !== 'Enter' && e.key !== ' ') return;
          e.preventDefault();
          e.stopPropagation();
          action.pick();
        },
      } : {}),
    };
  };

  return (
    <svg className={styles.plate} viewBox={`0 0 ${PLATE_W} ${PLATE_H}`} role={partActions ? 'group' : 'img'} aria-label={partActions && quiz ? 'Esan egituren izenak' : `${plate.title}: eskema sinplea`}>
      <defs>
        <marker id={FLOW_MARKER} viewBox="0 0 8 8" refX="5" refY="4" markerWidth="4.5" markerHeight="4.5" orient="auto-start-reverse">
          <path d="M0,0 L8,4 L0,8 Z" fill="#fff" />
        </marker>
      </defs>
      <line className={styles.midline} x1={150} y1={2} x2={150} y2={PLATE_H - 2} />
      {/* Shapes are drawn seen from the front; seen from behind, the whole drawing flips (names stay readable). */}
      <g transform={mirror ? `matrix(-1 0 0 1 ${PLATE_W} 0)` : undefined}>

      {/* Organs first, under everything (superseded organs with goneAt disappear cleanly). */}
      {parts
        .filter((x) => x.p.kind === 'organ' && !x.st.gone)
        .map(({ p, st, color }) => (
          <path
            key={p.id}
            d={p.d}
            className={`${styles.organ}${p.solid ? ` ${styles.solidOrgan}` : ''}${st.fresh ? ` ${styles.fadeIn}` : ''}${(p.node && lit.has(p.node)) || isSaid(p) ? ` ${styles.litOrgan}` : ''}${hit(p)}`}
            style={{ '--c': color } as CSSProperties}
            {...actionProps(p)}
          />
        ))}
      {/* Vessels: casing + colour; gone ones as a faint dotted trace. */}
      {parts
        .filter((x) => x.p.kind !== 'organ' && x.p.kind !== 'flow' && x.p.kind !== 'label')
        .map(({ p, st, color }) => {
          const w = (p.width ?? 6) * (st.thin ? 0.5 : 1);
          const isLit = !!p.node && lit.has(p.node);
          const cls = [
            styles.vessel,
            st.gone ? styles.gone : '',
            st.ligament ? styles.ligament : '',
            st.fresh && !st.gone ? styles.drawIn : '',
            isLit ? styles.lit : anyLit && !st.gone ? styles.dim : '',
            isSaid(p) && !st.gone ? styles.said : '',
            hit(p).trim(),
          ]
            .filter(Boolean)
            .join(' ');
          return (
            <g key={p.id} className={cls} style={{ '--c': st.ligament ? '#9b948a' : color, '--w': w } as CSSProperties} {...actionProps(p)}>
              {!st.gone && !st.ligament && <path className={styles.casing} d={p.d} pathLength={1} />}
              <path className={styles.stroke} d={p.d} pathLength={st.gone || st.ligament ? undefined : 1} />
              {/* A wider invisible stroke makes thin vessels easy to point at. */}
              {interactive(p) && <path className={styles.grab} d={p.d} />}
            </g>
          );
        })}

      {/* Blood flow: white dashes running along the vessel, with an arrowhead. */}
      {parts
        .filter((x) => x.p.kind === 'flow' && !x.st.gone)
        .map(({ p }) => (
          <path key={p.id} d={p.d} className={styles.flow} markerEnd={`url(#${FLOW_MARKER})`} />
        ))}
      </g>

      {plate.notes
        ?.filter((n) => beat >= (n.at ?? 0))
        .map((n) => (
          <text key={n.text} x={fx(n.x)} y={n.y} className={styles.note} textAnchor="middle">
            {n.text}
          </text>
        ))}

      {/* Names in the gutters, each joined to its part by a short leader; text above every line. */}
      {parts
        .filter((x) => x.st.label && x.p.labelAt)
        .map(({ p, st }) => {
          const lx = fx(p.labelAt![0]);
          const ly = p.labelAt![1];
          const side = lx < 150 ? 'end' : lx > 150 ? 'start' : 'middle';
          const hidden = !!quiz && !quiz.revealed.has(p.id);
          const lines = hidden ? ['?'] : wrap(st.label!, side === 'middle' ? 26 : GUTTER_CHARS);
          const subLines = !hidden && st.sub ? wrap(st.sub, side === 'middle' ? 30 : GUTTER_CHARS + 3) : [];
          const lh = 11;
          const top = ly - ((lines.length + subLines.length - 1) * lh) / 2;
          const isLit = !!p.node && lit.has(p.node);
          const leaderEnd = side === 'end' ? lx + 3 : side === 'start' ? lx - 3 : lx;
          const cls = [
            styles.label,
            st.gone ? styles.labelGone : '',
            !quiz && (st.fresh || st.renamedNow) ? styles.labelNew : '',
            isLit || isSaid(p) ? styles.labelLit : '',
            st.ligament ? styles.labelLig : '',
            hidden ? styles.labelQuiz : '',
            quiz && !hidden ? styles.labelRevealed : '',
            hidden ? styles.hit : hit(p).trim(),
          ]
            .filter(Boolean)
            .join(' ');
          return (
            <g
              key={`${p.id}-l`}
              className={cls}
              {...actionProps(p, true)}
              {...(hidden && !partActions ? { onClick: () => quiz!.onReveal(p.id), role: 'button', 'aria-label': 'Erakutsi izena' } : {})}
            >
              {/* Pointer target over the whole name (SVG text only catches its glyphs). */}
              {!hidden && interactive(p) && (() => {
                const w = Math.max(...[...lines, ...subLines].map((l) => l.length)) * 5.6 + 4;
                const h = (lines.length + subLines.length) * lh + 2;
                const x0 = side === 'end' ? lx - w : side === 'start' ? lx : lx - w / 2;
                return <rect className={styles.labelHit} x={x0} y={top - 7} width={w} height={h} />;
              })()}
              {hidden && <rect className={styles.quizChip} x={side === 'end' ? lx - 16 : side === 'start' ? lx : lx - 8} y={top - 8} width={16} height={16} rx={8} />}
              {p.pin && <path className={styles.leader} d={`M${fx(p.pin[0])},${p.pin[1]} L${leaderEnd},${side === 'middle' ? top - 9 : ly}`} />}
              <text x={hidden ? (side === 'end' ? lx - 8 : side === 'start' ? lx + 8 : lx) : lx} y={top} textAnchor={hidden ? 'middle' : side} dominantBaseline="middle">
                {lines.map((l, i) => (
                  <tspan key={i} x={hidden ? undefined : lx} dy={i === 0 ? 0 : lh}>
                    {l}
                  </tspan>
                ))}
                {subLines.map((l, i) => (
                  <tspan key={`s${i}`} x={lx} dy={lh} className={styles.labelSub}>
                    {l}
                  </tspan>
                ))}
              </text>
            </g>
          );
        })}
    </svg>
  );
}
