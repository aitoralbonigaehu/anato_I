'use client';

import { useState, type CSSProperties } from 'react';
import { mapColors as palette, visibleParts, type StudyMap, type StudyPart } from '@/content/apunteak/study-map';
import styles from './VisualMap.module.css';

// Preserve vertical order in each gutter, with room for multi-line Basque names.
function labelPositions(parts: StudyPart[]) {
  const pos = new Map<StudyPart, number>();
  for (const side of ['left', 'right']) {
    const labels = parts.filter(p => p.name && p.side === side).sort((a, b) => a.y - b.y);
    const gap = Math.min(93, 248 / Math.max(1, labels.length - 1));
    let floor = 6;
    labels.forEach((p, i) => {
      const y = Math.max(floor, Math.min(p.y, 254 - gap * (labels.length - i - 1)));
      pos.set(p, y);
      floor = y + gap;
    });
  }
  return pos;
}

export function VisualMap({ map, beat, quiz, pointed, onPoint }: {
  map: StudyMap; beat: number; quiz: boolean;
  pointed: StudyPart | null; onPoint: (p: StudyPart | null) => void;
}) {
  const [picked, setPicked] = useState<StudyPart | null>(null);
  const [revealed, setRevealed] = useState(new Set<StudyPart>());
  const parts = visibleParts(map, beat);
  const labels = labelPositions(parts);
  const names = [...labels.keys()];
  const active = !quiz && pointed && parts.includes(pointed) ? pointed : picked;
  const lit = (p: StudyPart) => active ? active === p : p.at === beat || p.focus?.includes(beat);
  const choose = (p: StudyPart) => {
    if (!quiz) return setPicked(picked === p ? null : p);
    setRevealed(prev => {
      const next = new Set(prev);
      if (next.has(p)) next.delete(p);
      else next.add(p);
      return next;
    });
  };
  return (
    <div className={styles.sheet}>
      <div className={styles.drawing}>
        <svg viewBox="-180 -38 680 336" aria-hidden="true">
          {parts.map((p, i) => (
            <path key={i} d={p.d} stroke={palette[p.color]} fill={p.stroke ? 'none' : palette[p.color]}
              strokeWidth={p.stroke ?? (lit(p) ? 3.8 : 2.2)}
              strokeLinecap="round" strokeLinejoin="round" fillRule="evenodd"
              fillOpacity={lit(p) ? 0.67 : p.name ? 0.37 : 0.13}
              opacity={active && active !== p ? 0.42 : 1}
              onPointerEnter={p.name && !quiz ? () => onPoint(p) : undefined}
              onPointerLeave={p.name && !quiz ? () => onPoint(null) : undefined}
              className={p.name ? styles.selectable : undefined} onClick={p.name ? () => choose(p) : undefined} />
          ))}
          {names.map(p => (
            <g key={parts.indexOf(p)} stroke={palette[p.color]} opacity={lit(p) ? 1 : 0.72} pointerEvents="none">
              <path d={`M${p.pin.join(' ')} L${p.side === 'left' ? -4 : 324} ${labels.get(p)}`} fill="none" strokeWidth={lit(p) ? 2.6 : 1.65} />
              <circle cx={p.pin[0]} cy={p.pin[1]} r="4" fill="var(--surface)" strokeWidth="2.5" />
            </g>
          ))}
        </svg>
        {names.map((p, i) => {
          const hidden = quiz && !revealed.has(p);
          return (
            <button type="button" className={styles.label} key={parts.indexOf(p)} data-side={p.side}
              aria-pressed={quiz ? !hidden : picked === p} onClick={() => choose(p)}
              onPointerEnter={!quiz ? () => onPoint(p) : undefined}
              onPointerLeave={!quiz ? () => onPoint(null) : undefined}
              style={{ '--part': palette[p.color], top: `${((labels.get(p)! + 38) / 336) * 100}%` } as CSSProperties}>
              {hidden ? <span className={styles.unknown} aria-label={`Erakutsi ${i + 1}. izena`}>?</span> : <>
                <strong data-lit={lit(p) || undefined}>{p.name}</strong>
                {p.sub && <small>{p.sub}</small>}
              </>}
            </button>
          );
        })}
      </div>
      {quiz && names.length > 0 && (
        <div className={styles.reveal}>
          <span aria-live="polite">{revealed.size}/{names.length} izen</span>
          <button type="button" onClick={() => setRevealed(new Set(revealed.size === names.length ? [] : names))}>
            {revealed.size === names.length ? 'Berriro' : 'Erakutsi denak'}
          </button>
        </div>
      )}
    </div>
  );
}
