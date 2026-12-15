'use client';

import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { PREDICT12, type NerveState } from '@/content/eratorriak/understand';
import { ArchLadder, W } from '../ArchLadder';
import { refText } from './Understand';
import styles from './ulertu.module.css';

/**
 * Topic 12, predict-then-see: the arch ladder with the pieces in question glowing and their names hidden;
 * the student picks what they become, then the diagram moves on and says why. The recurrent laryngeal
 * nerves are drawn over the ladder in the nerve steps and glide from the 6th arch up to the 4th.
 */

/** One side's vagus and recurrent branch; the right side is drawn, the left mirrors (x → W − x). */
function nervePaths(state: Exclude<NerveState, null>, side: 'R' | 'L') {
  const m = (x: number) => (side === 'R' ? x : W - x);
  // Under the 6th arch (y 392) in the embryo and on the left; under the 4th (y 258) on the right in the adult.
  const hy = state === 'adult' && side === 'R' ? 280 : 414;
  const vagus = `M${m(285)},34 L${m(285)},612`;
  const rec = `M${m(285)},${hy - 20} Q${m(285)},${hy} ${m(299)},${hy} Q${m(313)},${hy} ${m(313)},${hy - 20} L${m(313)},150`;
  return { vagus, rec, hy };
}

function Nerves({ state }: { state: Exclude<NerveState, null> }) {
  return (
    <g aria-hidden>
      {(['R', 'L'] as const).map((side) => {
        const p = nervePaths(state, side);
        const m = (x: number) => (side === 'R' ? x : W - x);
        return (
          <g key={side}>
            <path d={p.vagus} className={styles.nerve} strokeWidth={3} opacity={0.5} />
            <path d={p.rec} className={styles.nerve} strokeWidth={4} style={{ d: `path("${p.rec}")` } as CSSProperties} />
            <text x={m(313)} y={140} textAnchor="middle" className={styles.nerveText}>
              laringera
            </text>
          </g>
        );
      })}
      <text x={292} y={604} textAnchor="end" className={styles.nerveText}>
        bagoa
      </text>
      <text x={W - 292} y={604} textAnchor="start" className={styles.nerveText}>
        bagoa
      </text>
    </g>
  );
}

export function ArchPredict({ step, onStep }: { step: number; onStep: (i: number) => void }) {
  /** The option picked at each step (first try counts). */
  const [picks, setPicks] = useState<Record<number, number>>({});
  const root = useRef<HTMLDivElement>(null);
  const s = PREDICT12[step];
  const picked = picks[step];
  const revealed = !s.q || picked !== undefined;
  const stage = revealed ? s.show : s.ask;
  const lit = useMemo(() => new Set(s.lit), [s]);
  const mask = revealed ? undefined : lit;
  const nerve = s.nerve ? (revealed ? s.nerve.show : s.nerve.ask) : null;
  const asked = PREDICT12.map((x, i) => (x.q ? i : -1)).filter((i) => i >= 0);
  const right = asked.filter((i) => picks[i] === PREDICT12[i].answer).length;
  const last = step === PREDICT12.length - 1;

  const pick = (o: number) => {
    if (!s.q || picked !== undefined) return;
    setPicks((p) => ({ ...p, [step]: o }));
  };
  const go = (i: number) => onStep(Math.max(0, Math.min(PREDICT12.length - 1, i)));

  // Keys while the predict block is on screen: 1–3 answer, ← → move.
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable)) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const r = root.current?.getBoundingClientRect();
      if (!r || r.bottom < 120 || r.top > window.innerHeight - 120) return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        go(step + 1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        go(step - 1);
      } else if (/^[1-9]$/.test(e.key) && s.options && Number(e.key) <= s.options.length) {
        pick(Number(e.key) - 1);
      }
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  });

  return (
    <div className={styles.predict} ref={root}>
      <div className={styles.predictCard} aria-live="polite">
        <div className={styles.pLeft}>
          <div className={styles.dots} role="tablist" aria-label="Urratsak">
            {PREDICT12.map((x, i) => {
              const st = x.q && picks[i] !== undefined ? (picks[i] === x.answer ? styles.ok : styles.bad) : '';
              return (
                <button
                  key={x.title}
                  type="button"
                  role="tab"
                  aria-selected={i === step}
                  aria-label={`${i + 1}. ${x.title}`}
                  title={x.title}
                  className={`${st}${i === step ? ` ${styles.here}` : ''}`}
                  onClick={() => go(i)}
                >
                  {i + 1}
                </button>
              );
            })}
          </div>
          <p className={styles.stepK}>
            {step + 1} / {PREDICT12.length}
          </p>
          <h4>{s.title}</h4>
          {s.q && <p className={styles.q}>{s.q}</p>}
          {revealed && (
            <>
              {s.q && picked !== undefined && (
                <p className={`${styles.verdict} ${picked === s.answer ? styles.ok : styles.no}`}>
                  {picked === s.answer ? 'Zuzen!' : picked === -1 ? 'Hau da:' : 'Ez da hori. Begiratu eskemari:'}
                </p>
              )}
              <p className={styles.why}>{s.why}</p>
              <span className={styles.refs}>{refText(s.refs, 12)}</span>
            </>
          )}
        </div>

        <div className={styles.pRight}>
          {s.options && (
            <div className={styles.options}>
              {s.options.map((o, i) => {
                const cls = revealed ? (i === s.answer ? styles.right : i === picked ? styles.wrong : '') : '';
                return (
                  <button key={o} type="button" className={`${styles.option} ${cls}`} disabled={revealed} onClick={() => pick(i)}>
                    <kbd>{i + 1}</kbd>
                    <span>{o}</span>
                  </button>
                );
              })}
            </div>
          )}
          {s.q && !revealed && (
            <button type="button" className={styles.skip} onClick={() => pick(-1)}>
              Ez dakit: erakutsi
            </button>
          )}
          {last && asked.some((i) => picks[i] !== undefined) && (
            <p className={styles.score}>
              Lehen saiakeran asmatuta: <b>{right}</b> / {asked.length}.{' '}
              {right === asked.length ? 'Bikain: gaiaren logika barneratuta duzu.' : 'Itzuli gorriz dauden urratsetara eta errepikatu.'}
            </p>
          )}
          <div className={styles.nav}>
            <button type="button" className={styles.btn} disabled={step === 0} onClick={() => go(step - 1)}>
              <span aria-hidden>←</span> Aurrekoa
            </button>
            {last ? (
              <button
                type="button"
                className={styles.btn}
                onClick={() => {
                  setPicks({});
                  go(0);
                }}
              >
                Hasi berriz
              </button>
            ) : (
              <button type="button" className={`${styles.btn} ${revealed ? styles.lead : ''}`} onClick={() => go(step + 1)}>
                Hurrengoa <span aria-hidden>→</span>
              </button>
            )}
          </div>
        </div>
      </div>

      <div className={`${styles.stage} ${styles.predictFig} theme-stage`}>
        <ArchLadder stage={stage} mode="origin" lit={lit.size ? lit : undefined} mask={mask} glow={false} overlay={nerve ? <Nerves state={nerve} /> : undefined} />
      </div>
    </div>
  );
}
