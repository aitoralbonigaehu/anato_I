'use client';

import { useEffect, useEffectEvent, useRef, useState, type CSSProperties } from 'react';
import { recapTree, type LiveSchemeDef, type RecapCell, type RecapGroup, type SchemeRecap } from '@/content/sim-scheme';
import { markWeak, useWeakNames } from './weakNames';
import styles from './eskema.module.css';

/** Row pitch and card height of the trees (px). */
const PITCH = 66;
const CARD_H = 56;
/** Room between a card and the next column (where the branch runs). */
const GAP = 30;
/** Narrowest column: below it a block takes the whole width. */
export const COL_MIN = 200;

interface Props {
  def: LiveSchemeDef;
  recap: SchemeRecap;
  stageIndex: ReadonlyMap<string, number>;
  week: number;
  /** Stage titles, by id (the sheet names the stages it gathers). */
  stageTitles: ReadonlyMap<string, string>;
  hovered: string | null;
  onHoverStructure: (id: string | null) => void;
  onClose: () => void;
  /** Close and play on into the next stage (none after the topic's last). */
  onContinue?: () => void;
}

export type RecapQuiz = { revealed: Set<string>; grades: Record<string, boolean> };
type Quiz = RecapQuiz;

/**
 * The section recap: the Eskema column opens wide over the paused 3D and draws the section's lineage
 * trees whole (origin → on the way → what stays → the adult name; what disappears dashed and struck),
 * with the two or three lines that must stick. «Probatu» hides every name but the origins: each card
 * keeps its clue (the small line) until it is turned, then «Banekien / Ez nekien».
 */
export function EskemaRecap({ def, recap, stageIndex, week, stageTitles, hovered, onHoverStructure, onClose, onContinue }: Props) {
  const tree = recapTree(def, stageIndex, recap);
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const weak = useWeakNames(week);
  const close = useEffectEvent(onClose);
  useEffect(() => {
    const key = (e: KeyboardEvent) => e.key === 'Escape' && close();
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, []);

  const asked = tree.groups.flatMap((g) => g.cells.filter((c) => c.depth > 0));
  const shown = quiz ? asked.filter((c) => quiz.revealed.has(c.key)).length : 0;
  const grades = quiz ? Object.values(quiz.grades) : [];
  const knew = grades.filter(Boolean).length;
  const reveal = (key: string) => setQuiz((q) => (q ? { ...q, revealed: new Set(q.revealed).add(key) } : q));
  const grade = (c: RecapCell, ok: boolean) => {
    setQuiz((q) => (q ? { ...q, grades: { ...q.grades, [c.key]: ok } } : q));
    markWeak(week, c.node.id, !ok);
  };
  const forgot = asked.filter((c) => weak.has(c.node.id)).length;

  return (
    <div className={styles.recapLayer}>
      <button type="button" className={styles.recapScrim} aria-label="Itxi errepasoa" onClick={onClose} />
      <section className={styles.recap} role="dialog" aria-modal="false" aria-label={`Errepasoa: ${recap.title}`}>
        <header className={styles.recapHead}>
          <div>
            <p className={styles.kicker}>Errepasoa · {recap.number}</p>
            <h2 className={styles.recapTitle}>{recap.title}</h2>
            <p className={styles.recapStages}>{recap.stages.map((s) => stageTitles.get(s) ?? s).join(' · ')}</p>
          </div>
          <button type="button" className={styles.recapClose} onClick={onClose} aria-label="Itxi errepasoa" title="Itxi (Esc)">
            ✕
          </button>
        </header>

        <div className={styles.recapBody}>
          <div className={styles.recapBlocks} style={{ '--block-min': `${tree.cols * COL_MIN}px` } as CSSProperties}>
            {tree.groups.map((g, gi) => (
              <RecapBlock
                key={g.group.id}
                g={g}
                cols={tree.cols}
                order={gi}
                quiz={quiz}
                weak={weak}
                hovered={hovered}
                onHover={onHoverStructure}
                onReveal={reveal}
                onGrade={grade}
              />
            ))}
          </div>

          <section className={styles.recapKeys} aria-label="Argi izan">
            <b>Argi izan</b>
            <ol>
              {recap.keys.map((k, i) => (
                <li key={i} style={{ '--i': i } as CSSProperties}>
                  {k}
                </li>
              ))}
            </ol>
          </section>
        </div>

        <footer className={styles.recapFoot}>
          {quiz ? (
            <p className={styles.recapQuizState}>
              <span>
                <b>{shown}</b>/{asked.length} izen
              </span>
              {grades.length > 0 && (
                <span className={styles.quizScore}>
                  <span className={styles.knew}>✓ {knew}</span> <span className={styles.miss}>✗ {grades.length - knew}</span>
                </span>
              )}
            </p>
          ) : (
            <p className={styles.recapHint}>{forgot > 0 ? `${forgot} izen berrikusteko (gorriz)` : 'Pasatu sagua izen baten gainetik: 3Dan pizten da'}</p>
          )}
          <div className={styles.recapActions}>
            {quiz ? (
              shown < asked.length ? (
                <button type="button" className={styles.recapGhost} onClick={() => setQuiz((q) => (q ? { ...q, revealed: new Set(asked.map((c) => c.key)) } : q))}>
                  Erakutsi denak
                </button>
              ) : (
                <button type="button" className={styles.recapGhost} onClick={() => setQuiz(null)}>
                  Utzi proba
                </button>
              )
            ) : (
              <button type="button" className={styles.recapGhost} onClick={() => setQuiz({ revealed: new Set(), grades: {} })}>
                Probatu: izenak ezkutatu
              </button>
            )}
            <button type="button" className={styles.recapGo} onClick={onContinue ?? onClose}>
              {onContinue ? 'Jarraitu ▶' : 'Itxi'}
            </button>
          </div>
        </footer>
      </section>
    </div>
  );
}

interface BlockProps {
  g: RecapGroup;
  cols: number;
  order: number;
  quiz: Quiz | null;
  weak: ReadonlySet<string>;
  hovered: string | null;
  onHover: (id: string | null) => void;
  onReveal: (key: string) => void;
  onGrade: (c: RecapCell, ok: boolean) => void;
}

/** One origin's tree: cards in columns, branches drawn between them, growing column by column. */
export function RecapBlock({ g, cols, order, quiz, weak, hovered, onHover, onReveal, onGrade }: BlockProps) {
  const box = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(0);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setW(e.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  // A tree narrower than the grid's columns keeps their width, so columns line up between blocks.
  const colW = w / cols;
  const cardW = Math.max(60, colW - GAP);
  const at = new Map(g.cells.map((c) => [c.key, c]));
  const h = Math.max(1, g.rows) * PITCH - (PITCH - CARD_H);
  const color = g.group.color;
  const delay = (c: RecapCell) => `${order * 90 + c.depth * 130}ms`;

  return (
    <section className={styles.recapBlock} style={{ '--c': color } as CSSProperties} aria-label={g.group.title}>
      <p className={styles.recapGroup}>
        <i aria-hidden />
        <b>{g.group.title}</b>
        {g.group.originNote && <span>{g.group.originNote}</span>}
      </p>
      <div className={styles.recapCanvas} ref={box} style={{ height: h }}>
        {w > 0 && (
          <>
            <svg className={styles.recapEdges} width={w} height={h} aria-hidden>
              {g.cells.map((c) => {
                const p = c.parent ? at.get(c.parent) : undefined;
                if (!p) return null;
                const x1 = p.depth * colW + cardW;
                const y1 = p.row * PITCH + CARD_H / 2;
                const x2 = c.depth * colW;
                const y2 = c.row * PITCH + CARD_H / 2;
                const mid = (x1 + x2) / 2;
                const cls = c.kind === 'gone' ? styles.edgeGone : c.kind === 'ligament' ? styles.edgeLig : styles.edge;
                return (
                  <g key={c.key} className={cls} style={{ animationDelay: delay(c) }}>
                    <path d={`M${x1} ${y1} C${mid} ${y1} ${mid} ${y2} ${x2 - 4} ${y2}`} pathLength={1} />
                    <circle cx={x2 - 3} cy={y2} r={2.6} />
                  </g>
                );
              })}
            </svg>
            {g.cells.map((c) => {
              const hidden = !!quiz && c.depth > 0 && !quiz.revealed.has(c.key);
              const graded = quiz?.grades[c.key];
              const lit = !hidden && !!hovered && hovered === c.node.structureId;
              const join = c.kind !== 'adult' && c.kind !== 'ligament' ? c.node.joins?.[0]?.label : undefined;
              const cls = [
                styles.cell,
                styles[`cell_${c.kind}`],
                hidden ? styles.cellHidden : '',
                lit ? styles.cellLit : '',
                !quiz && c.depth > 0 && weak.has(c.node.id) ? styles.cellWeak : '',
              ]
                .filter(Boolean)
                .join(' ');
              return (
                <div
                  key={c.key}
                  className={cls}
                  style={{ left: c.depth * colW, top: c.row * PITCH, width: cardW, height: CARD_H, animationDelay: delay(c) }}
                  onMouseEnter={() => !hidden && onHover(c.node.structureId ?? null)}
                  onMouseLeave={() => onHover(null)}
                >
                  {hidden ? (
                    <button type="button" className={styles.cellAsk} onClick={() => onReveal(c.key)} title="Gogoratu izena, gero sakatu">
                      <b>?</b>
                      <span>{c.sub ?? 'izena?'}</span>
                    </button>
                  ) : (
                    <>
                      <span className={styles.cellText}>
                        <b>{c.label}</b>
                        {(c.sub || join || c.kind === 'adult' || c.kind === 'ligament') && (
                          <span className={styles.cellSub} title={c.sub}>
                            {(c.kind === 'adult' || c.kind === 'ligament') && <em className={styles.cellTag}>{c.kind === 'ligament' ? 'lotailua' : 'helduan'}</em>}
                            {join && <em className={styles.cellJoin}>→ {join}</em>}
                            {c.sub}
                          </span>
                        )}
                      </span>
                      {quiz && c.depth > 0 && graded === undefined && (
                        <span className={styles.cellGrade}>
                          <button type="button" className={styles.gradeYes} onClick={() => onGrade(c, true)} title="Banekien" aria-label={`Banekien: ${c.label}`}>
                            ✓
                          </button>
                          <button type="button" className={styles.gradeNo} onClick={() => onGrade(c, false)} title="Ez nekien" aria-label={`Ez nekien: ${c.label}`}>
                            ✗
                          </button>
                        </span>
                      )}
                      {quiz && graded !== undefined && <span className={graded ? styles.cellKnew : styles.cellMiss} aria-label={graded ? 'Banekien' : 'Ez nekien'}>{graded ? '✓' : '✗'}</span>}
                    </>
                  )}
                </div>
              );
            })}
          </>
        )}
      </div>
    </section>
  );
}
