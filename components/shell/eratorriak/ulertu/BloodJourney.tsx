'use client';

import { useEffect, useRef, useState } from 'react';
import { CIRC_SHAPES as S, JOURNEY, ROUTES, type Route, type Sat } from '@/content/eratorriak/understand';
import { refText } from './Understand';
import styles from './ulertu.module.css';

/**
 * Topic 13 §4: one red cell's journey through the fetal circulation, the four closures at birth and the
 * circulation after it. Routes are coloured by how much oxygen their blood carries; the step's routes
 * glow and carry moving dots (SVG animateMotion: no frame loop); closed shunts turn grey and take their
 * ligament's name.
 */

const W = 820;
const H = 776;
const SAT: Record<Sat, string> = { high: '#ef4444', mix: '#c05dd8', poor: '#7a6cf2', low: '#3b82f6' };
const SAT_NAME: Record<Sat, string> = { high: 'Oxigeno asko', mix: 'Nahasia', poor: 'Nahasia, oxigeno gutxiago', low: 'Oxigeno gutxi' };
const CLOSED = '#8a8494';
const PART_NAME = { aurretik: 'Jaio aurretik', jaiotza: 'Jaiotzean', ondoren: 'Jaio ondoren' } as const;

export function BloodJourney() {
  const [i, setI] = useState(0);
  const [play, setPlay] = useState(false);
  const timer = useRef<number | null>(null);
  const step = JOURNEY[i];
  const after = step.part !== 'aurretik';
  const post = step.part === 'ondoren';

  // Routes the blood has already been through (prenatal), those running now, those closed so far.
  const ran = new Set(JOURNEY.slice(0, i).filter((s) => s.part === step.part || (step.part === 'jaiotza' && s.part === 'aurretik')).flatMap((s) => s.run));
  const running = new Set(step.run);
  const closed = new Set(JOURNEY.slice(0, i + 1).flatMap((s) => s.close ?? []));
  const closingNow = new Set(step.close ?? []);

  useEffect(() => {
    if (!play) return;
    timer.current = window.setTimeout(() => {
      if (i >= JOURNEY.length - 1) setPlay(false);
      else setI(i + 1);
    }, 5200);
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, [play, i]);

  const colourOf = (r: Route) => (closed.has(r.key) ? CLOSED : SAT[post ? (r.postSat ?? r.sat) : r.sat]);
  const visible = (r: Route) => !r.post || post;
  const stateOf = (r: Route) => (running.has(r.key) ? 'run' : closingNow.has(r.key) ? 'closing' : closed.has(r.key) ? 'closed' : ran.has(r.key) ? 'ran' : 'idle');

  const box = (b: { x: number; y: number; w: number; h: number; name: readonly string[] }, k: string) => (
    <g key={k}>
      <rect x={b.x} y={b.y} width={b.w} height={b.h} rx={14} className={styles.chamber} />
      <text x={b.x + b.w / 2} y={b.y + b.h / 2 - 3} textAnchor="middle" className={styles.chamberText}>
        {b.name[0]}
      </text>
      <text x={b.x + b.w / 2} y={b.y + b.h / 2 + 11} textAnchor="middle" className={styles.chamberText}>
        {b.name[1]}
      </text>
    </g>
  );
  const organ = (o: { cx: number; cy: number; rx: number; ry: number; name: string }, k: string, at?: [number, number]) => (
    <g key={k}>
      <ellipse cx={o.cx} cy={o.cy} rx={o.rx} ry={o.ry} className={styles.organ} />
      <text x={at?.[0] ?? o.cx} y={at?.[1] ?? o.cy + 4} textAnchor="middle" className={styles.organText}>
        {o.name}
      </text>
    </g>
  );

  return (
    <div className={styles.journey}>
      <div className={`${styles.stage} theme-stage`}>
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Zirkulazioa: ${PART_NAME[step.part]}, ${step.title}`}>
          <defs>
            <filter id="bj-glow" x={0} y={0} width={W} height={H} filterUnits="userSpaceOnUse">
              <feGaussianBlur stdDeviation="4" result="g" />
              <feMerge>
                <feMergeNode in="g" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <ellipse cx={S.heart.cx} cy={S.heart.cy} rx={S.heart.rx} ry={S.heart.ry} className={styles.organ} opacity={0.6} />
          {organ(S.placenta, 'placenta')}
          {organ(S.liver, 'liver', [262, 522])}
          {organ(S.lung, 'lung', [232, 250])}
          {organ(S.head, 'head', [500, 52])}
          {organ(S.lower, 'lower', [492, 706])}
          {box(S.ra, 'ra')}
          {box(S.la, 'la')}
          {box(S.rv, 'rv')}
          {box(S.lv, 'lv')}

          {ROUTES.filter(visible).map((r) => {
            const st = stateOf(r);
            const w = r.w ?? 6;
            const op = st === 'run' || st === 'closing' ? 1 : st === 'ran' ? 0.7 : st === 'closed' ? 0.55 : after && !post ? 0.6 : 0.22;
            return (
              <path
                key={r.key}
                d={r.d}
                className={styles.route}
                stroke={colourOf(r)}
                strokeWidth={st === 'closed' || st === 'closing' ? Math.max(3, w * 0.45) : st === 'run' ? w + 1 : w}
                opacity={op}
                filter={st === 'run' || st === 'closing' ? 'url(#bj-glow)' : undefined}
              />
            );
          })}

          {/* The moving blood on this step's routes. */}
          {ROUTES.filter((r) => running.has(r.key) && visible(r)).map((r) => (
            <g key={`dots-${i}-${r.key}`} aria-hidden>
              {[0, 0.55, 1.1].map((t) => (
                <circle key={t} r={4.2} fill="#fff4f0" opacity={0.95}>
                  <animateMotion dur="1.65s" begin={`${t}s`} repeatCount="indefinite" path={r.d} />
                </circle>
              ))}
            </g>
          ))}

          {ROUTES.filter((r) => r.name && r.label && visible(r)).map((r) => {
            const isClosed = closed.has(r.key);
            const st = stateOf(r);
            const lines = (isClosed && r.closes ? r.closes : r.name!).split('|');
            return (
              <text
                key={`l-${r.key}`}
                x={r.label![0]}
                y={r.label![1] - (lines.length - 1) * 8}
                textAnchor={r.label![2]}
                className={`${styles.rLabel}${isClosed ? ` ${styles.closed}` : ''}`}
                opacity={st === 'idle' ? 0.55 : 1}
              >
                {lines.map((t, k) => (
                  <tspan key={k} x={r.label![0]} dy={k ? '1.1em' : 0}>
                    {t}
                  </tspan>
                ))}
              </text>
            );
          })}
        </svg>
        <div className={styles.legend}>
          {(['high', 'mix', 'poor', 'low'] as Sat[]).map((k) => (
            <span key={k}>
              <i style={{ background: SAT[k] }} />
              {SAT_NAME[k]}
            </span>
          ))}
          <span>
            <i style={{ background: CLOSED }} />
            Itxita / lotailua
          </span>
        </div>
      </div>

      <div className={styles.card} aria-live="polite">
        <div className={styles.parts}>
          {(['aurretik', 'jaiotza', 'ondoren'] as const).map((p) => {
            const first = JOURNEY.findIndex((s) => s.part === p);
            return (
              <button key={p} type="button" className={`${styles.btn}${step.part === p ? ` ${styles.lead}` : ''}`} onClick={() => setI(first)}>
                {PART_NAME[p]}
              </button>
            );
          })}
        </div>
        <div className={styles.dots} role="tablist" aria-label="Urratsak">
          {JOURNEY.map((s, k) => (
            <button key={s.title + k} type="button" role="tab" aria-selected={k === i} title={s.title} className={k === i ? styles.here : k < i ? styles.ok : ''} onClick={() => setI(k)}>
              {k + 1}
            </button>
          ))}
        </div>
        <p className={styles.stepK}>
          {PART_NAME[step.part]} · {i + 1} / {JOURNEY.length}
        </p>
        <h4>{step.title}</h4>
        <p className={styles.why}>{step.text}</p>
        {step.sat && (
          <span className={styles.sat}>
            <i style={{ width: 10, height: 10, borderRadius: 5, background: step.sat.startsWith('%80') ? SAT.high : SAT.poor }} />
            Saturazioa: {step.sat}
          </span>
        )}
        <span className={styles.refs}>{refText(step.refs, 13)}</span>
        <div className={styles.nav}>
          <button type="button" className={styles.btn} disabled={i === 0} onClick={() => setI(i - 1)}>
            <span aria-hidden>←</span> Aurrekoa
          </button>
          <button type="button" className={styles.btn} onClick={() => setPlay((p) => !p)} aria-pressed={play}>
            {play ? 'Gelditu' : 'Ikusi berez'}
          </button>
          <button type="button" className={`${styles.btn} ${styles.lead}`} disabled={i === JOURNEY.length - 1} onClick={() => setI(i + 1)}>
            Hurrengoa <span aria-hidden>→</span>
          </button>
        </div>
      </div>
    </div>
  );
}
