'use client';

import { useState } from 'react';
import { BRIDGES, type Bridge, type BridgePart } from '@/content/eratorriak/understand';
import { ORIGINS } from '@/content/eratorriak/veins';
import { refText } from './Understand';
import styles from './ulertu.module.css';

/**
 * Topic 13's bridges: every venous pair drawn the same way, the body's right on the viewer's left (seen
 * from the front, as in the notes), the anastomosis between the sides. In the adult view the parts that
 * stay glow, the ones that go fade, and blood runs along the bridge from left to right (moving dots, no
 * arrows). Hovering a line of the list lights its piece.
 */

const RX = 74;
const LX = 196;
const TOP = 34;
const MID = 102;
const BOT = 170;
/** The bridge: from the left side, low, to the right side, higher (blood goes to the right). */
const BRIDGE = `M${LX},${MID + 26} C${LX - 40},${MID + 18} ${RX + 40},${MID - 4} ${RX},${MID - 12}`;

function partPath(p: BridgePart, whole: boolean): string {
  if (p.at === 'B') return BRIDGE;
  const x = p.at.startsWith('R') ? RX : LX;
  if (whole) return `M${x},${TOP} L${x},${BOT}`;
  return p.at.endsWith('1') ? `M${x},${TOP} L${x},${MID - 3}` : `M${x},${MID + 3} L${x},${BOT}`;
}

const ROW_ORDER = ['R1', 'R2', 'B', 'L1', 'L2'] as const;
const ROW_WORD: Record<BridgePart['at'], string> = { R1: 'Eskuina', R2: 'Eskuina', B: 'Zubia', L1: 'Ezkerra', L2: 'Ezkerra' };

function fateText(p: BridgePart): { t: string; cls?: string } {
  if (p.fate === null) return { t: 'desagertzen da', cls: styles.gone };
  if (p.fate === undefined) return { t: 'apunteek ez dute izendatzen', cls: styles.unnamed };
  return { t: p.fate };
}

function Panel({ b, adult, quiz }: { b: Bridge; adult: boolean; quiz: boolean }) {
  const [hover, setHover] = useState<string | null>(null);
  const [open, setOpen] = useState<ReadonlySet<string>>(new Set());
  const has = (at: string) => b.parts.some((p) => p.at === at);
  const wholeR = !has('R2');
  const wholeL = !has('L2');
  const bridge = b.parts.find((p) => p.at === 'B')!;
  const rows = ROW_ORDER.map((at) => b.parts.find((p) => p.at === at)).filter((p): p is BridgePart => !!p);

  return (
    <article className={`${styles.bridge}${b.wins === 'L' ? ` ${styles.exception}` : ''} theme-stage`}>
      <div className={styles.bridgeHead}>
        <h4>{b.title}</h4>
        <small>{b.level}</small>
      </div>
      <svg viewBox="0 0 270 206" role="img" aria-label={`${b.title}: ${adult ? 'helduan' : 'enbrioian'}`}>
        <defs>
          {/* User-space area: an object-bounding-box filter makes a perfectly vertical line vanish. */}
          <filter id={`bglow-${b.id}`} x={0} y={0} width={270} height={206} filterUnits="userSpaceOnUse">
            <feGaussianBlur stdDeviation="4" result="g" />
            <feMerge>
              <feMergeNode in="g" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <text x={RX} y={18} textAnchor="middle" className={styles.bridgeSide}>
          Eskuina
        </text>
        <text x={LX} y={18} textAnchor="middle" className={styles.bridgeSide}>
          Ezkerra
        </text>
        {b.parts.map((p) => {
          const whole = p.at.startsWith('R') ? wholeR : p.at.startsWith('L') ? wholeL : false;
          const isBridge = p.at === 'B';
          const color = ORIGINS[p.origin].color;
          const lit = hover === p.at;
          // Adult: kept parts full; gone ones a faint trace; unnamed ones dim.
          const op = !adult ? (isBridge ? 0.75 : 1) : p.keep ? 1 : p.fate === null ? 0.12 : 0.3;
          const w = !adult ? (isBridge ? 4 : 9) : p.keep ? (isBridge ? 9 : 11) : 3;
          return (
            <path
              key={p.at}
              d={partPath(p, whole)}
              className={styles.bpart}
              stroke={adult && p.keep && isBridge ? '#ffd166' : color}
              strokeWidth={lit ? w + 3 : w}
              opacity={hover && !lit ? op * 0.45 : op}
              filter={(adult && p.keep) || lit ? `url(#bglow-${b.id})` : undefined}
              onPointerEnter={() => setHover(p.at)}
              onPointerLeave={() => setHover(null)}
            >
              <title>{`${p.emb}${adult ? ` → ${fateText(p).t}` : ''}`}</title>
            </path>
          );
        })}
        {/* Blood crossing the bridge, left to right. */}
        {adult && bridge.keep && (
          <g aria-hidden>
            {[0, 0.6, 1.2].map((t) => (
              <circle key={t} r={3.2} fill="#fff6d6" opacity={0.95}>
                <animateMotion dur="1.8s" begin={`${t}s`} repeatCount="indefinite" path={BRIDGE} />
              </circle>
            ))}
          </g>
        )}
        {adult && (
          <text x={(RX + LX) / 2} y={BOT + 26} textAnchor="middle" className={styles.bridgeSide}>
            {b.wins === 'L' ? 'Kontuz: ezkerrak irauten du' : 'Eskuinak irabazten du'}
          </text>
        )}
      </svg>
      <ul className={styles.rows}>
        {rows.map((p) => {
          const f = fateText(p);
          const masked = adult && quiz && p.fate && !open.has(p.at);
          return (
            <li
              key={p.at}
              className={`${styles.row}${p.at === 'B' ? ` ${styles.isBridge}` : ''}${hover === p.at ? ` ${styles.lit}` : ''}`}
              onPointerEnter={() => setHover(p.at)}
              onPointerLeave={() => setHover(null)}
            >
              <span>{ROW_WORD[p.at]}</span>
              {!adult ? (
                <span>{p.emb}</span>
              ) : masked ? (
                <span>
                  <button type="button" className={styles.mask} onClick={() => setOpen((s) => new Set(s).add(p.at))} aria-label={`Erakutsi: ${p.emb}`}>
                    ?
                  </button>
                </span>
              ) : (
                <span className={f.cls}>{p.keep ? <b>{f.t}</b> : f.t}</span>
              )}
            </li>
          );
        })}
      </ul>
      {adult && b.note && <p className={styles.note}>{b.note}</p>}
      <span className={styles.refs}>{refText(b.refs, 13)}</span>
    </article>
  );
}

export function Bridges() {
  const [adult, setAdult] = useState(false);
  const [quiz, setQuiz] = useState(false);
  return (
    <div className={styles.section}>
      <div className={styles.bar}>
        <div className={styles.seg} role="tablist" aria-label="Unea">
          <button role="tab" aria-selected={!adult} className={!adult ? styles.on : ''} onClick={() => setAdult(false)}>
            Enbrioia: bikoteak
          </button>
          <button role="tab" aria-selected={adult} className={adult ? styles.on : ''} onClick={() => setAdult(true)}>
            Heldua: zer geratzen da
          </button>
        </div>
        <div className={styles.seg}>
          <button type="button" aria-pressed={quiz} className={quiz ? styles.on : ''} onClick={() => setQuiz((q) => !q)} title="Helduaren izenak ezkutatu eta asmatu">
            {quiz ? 'Asmatu: piztuta' : 'Asmatu'}
          </button>
        </div>
      </div>
      <div className={styles.bridges}>
        {BRIDGES.map((b) => (
          <Panel key={`${b.id}-${quiz ? 'q' : 'a'}`} b={b} adult={adult} quiz={quiz} />
        ))}
      </div>
    </div>
  );
}
