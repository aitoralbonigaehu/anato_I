'use client';

import { useMemo, useState } from 'react';
import { VEIN_CONTEXT, VEIN_PUZZLE, type VeinOrigin } from '@/content/eratorriak/understand';
import { ORIGINS } from '@/content/eratorriak/veins';
import { PuzzlePanel, usePuzzle } from './ArchPuzzle';
import styles from './ulertu.module.css';

const W = 1090;
const H = 860;
const BLANK = '#57525f';
const CONTEXT = '#8b8594';
/** Draw order: thin cross-pieces first, the caval trunks last (on top). */
const ORDER = ['xAcc', 'xHemi', 'renR', 'renL', 'gonL', 'hemiAcc', 'hemi', 'azy', 'azyArch', 'jugR', 'jugL', 'bcR', 'bcL', 'cs', 'ilR', 'ilL', 'ivcS', 'ivcR', 'ivcH', 'svc2', 'svc1', 'spl', 'imv', 'smv', 'portal'];
const PIECES = ORDER.map((k) => VEIN_PUZZLE.find((p) => p.key === k)!);
const USED = (Object.keys(ORIGINS) as VeinOrigin[]).filter((o) => VEIN_PUZZLE.some((p) => p.answer === o));

export function VeinPuzzle() {
  const answers = useMemo(() => new Map(VEIN_PUZZLE.filter((p) => p.answer).map((p) => [p.key, p.answer!])), []);
  const pz = usePuzzle<VeinOrigin>(answers);
  const [pen, setPen] = useState<VeinOrigin>('ant');
  const [hover, setHover] = useState<string | null>(null);
  const c = VEIN_CONTEXT;

  return (
    <div className={styles.puzzle}>
      <PuzzlePanel origins={USED.map((o) => ({ id: o, name: ORIGINS[o].name, color: ORIGINS[o].color }))} pz={pz} pen={pen} onPen={setPen} />
      <div className={`${styles.stage} theme-stage`}>
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Helduaren zain nagusiak, aurretik ikusita, margotzeko">
          <defs>
            <filter id="vz-glow" x={0} y={0} width={W} height={H} filterUnits="userSpaceOnUse">
              <feGaussianBlur stdDeviation="5" />
            </filter>
          </defs>
          <text x={380} y={18} textAnchor="middle" className={styles.bridgeSide}>
            Eskuina
          </text>
          <text x={600} y={18} textAnchor="middle" className={styles.bridgeSide}>
            Ezkerra
          </text>
          {/* Context: heart, kidneys; the portal inset with liver and spleen. */}
          <ellipse {...c.heart} className={styles.ctx} />
          <text x={c.heart.cx - 40} y={c.heart.cy + 4} textAnchor="middle" className={styles.ctxText}>
            {c.heart.name}
          </text>
          {c.kidneys.map((k) => (
            <ellipse key={k.cx} {...k} className={styles.ctx} />
          ))}
          <text x={944} y={250} textAnchor="middle" className={styles.bridgeSide}>
            Porta sistema
          </text>
          <ellipse {...c.liver} className={styles.ctx} />
          <text x={c.liver.cx + 30} y={c.liver.cy + 4} textAnchor="middle" className={styles.ctxText}>
            {c.liver.name}
          </text>
          <ellipse {...c.spleen} className={styles.ctx} />
          <text x={c.spleen.cx} y={c.spleen.cy + 52} textAnchor="middle" className={styles.ctxText}>
            {c.spleen.name}
          </text>

          {/* Wrong answers glow red under their vein. */}
          {pz.checked &&
            PIECES.filter((p) => pz.wrong.has(p.key)).map((p) => (
              <path key={`w-${p.key}`} d={p.d} stroke="#ff3b3b" strokeWidth={p.w + 14} strokeLinecap="round" fill="none" opacity={0.65} filter="url(#vz-glow)" />
            ))}

          {PIECES.map((p) => {
            const given = pz.given[p.key];
            const col = !p.answer ? CONTEXT : pz.shown ? ORIGINS[p.answer].color : given ? ORIGINS[given].color : BLANK;
            const lit = hover === p.key;
            return (
              <g key={p.key} className={p.answer ? styles.piece : undefined}>
                {lit && p.answer && <path d={p.d} stroke="#fff" strokeWidth={p.w + 6} strokeLinecap="round" fill="none" opacity={0.5} />}
                <path d={p.d} className={styles.ink} stroke={col} strokeWidth={p.w} strokeLinecap="round" fill="none" opacity={p.answer ? 1 : 0.55} />
                {p.answer && (
                  <path
                    d={p.d}
                    stroke="transparent"
                    strokeWidth={Math.max(20, p.w + 12)}
                    strokeLinecap="round"
                    fill="none"
                    style={{ pointerEvents: 'stroke' }}
                    onClick={() => pz.paint(p.key, pen)}
                    onPointerEnter={() => setHover(p.key)}
                    onPointerLeave={() => setHover(null)}
                  >
                    <title>{p.name}</title>
                  </path>
                )}
              </g>
            );
          })}
          {PIECES.map((p) => (
            <text key={`l-${p.key}`} x={p.label[0]} y={p.label[1]} textAnchor={p.label[2]} dy="0.35em" className={`${styles.pzLabel}${p.answer ? '' : ` ${styles.dim}`}`}>
              {p.name}
            </text>
          ))}
        </svg>
      </div>
    </div>
  );
}
