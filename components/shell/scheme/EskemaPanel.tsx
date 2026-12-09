'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { lineageOf, nodeMap, nodesForStructure, partStateAt, plateOf, ruleAt, stageTree, type LiveSchemeDef, type SchemeNode, type SchemePoint, type TreeRow } from '@/content/sim-scheme';
import { EskemaPlate } from './EskemaPlate';
import { markWeak, useWeakNames } from './weakNames';
import styles from './eskema.module.css';

interface Props {
  def: LiveSchemeDef;
  /** The topic (forgotten names are kept per topic). */
  week: number;
  stageId: string;
  stageIndex: ReadonlyMap<string, number>;
  beat: number;
  /** Each step's main idea (the step strip's tooltips); its length is the stage's step count. */
  beatIdeas: readonly string[];
  /** The stage has played to its end: the summary shows. */
  stageDone: boolean;
  /** Go to a step of this stage (it plays out). */
  onGotoBeat: (k: number) => void;
  /** Structure hovered anywhere (3D, narration, this panel): its drawing and row light up. */
  hovered: string | null;
  selected: string | null;
  /** Structures the narration names right now (the voice's current phrase, else the step's focus). */
  said: readonly string[];
  onHoverStructure: (id: string | null) => void;
  onPickStructure: (id: string) => void;
  /** Watch a structure form: the simulation plays the step that makes it. */
  onWatch: (at: SchemePoint) => void;
  folded: boolean;
  onFold: (folded: boolean) => void;
  /** The 3D beside it is seen from behind: the drawing flips to match it. */
  fromBehind?: boolean;
}

/**
 * The Eskema panel, beside the simulation: the stage's simplified drawing, the rule to keep, and the
 * stage's origin tree, which grows row by row as the narration names each structure. Everything is
 * linked: pointing at a drawing part, a row, a name in the text or the 3D model lights the others, and
 * the drawing glows where the narration is. "Probatu" hides every name to recall it before revealing.
 */
export function EskemaPanel(props: Props) {
  const { def, week, stageId, stageIndex, beat, beatIdeas, stageDone, onGotoBeat, hovered, selected, said, onHoverStructure, onPickStructure, onWatch, folded, onFold, fromBehind = false } = props;
  const weak = useWeakNames(week);
  // Held "Hasieran": the drawing shows the stage as it started.
  const [peek, setPeek] = useState(false);
  const plate = plateOf(def, stageId);
  const listRef = useRef<HTMLOListElement>(null);
  // A node pointed at inside the panel (also when the 3D does not draw it).
  const [pointed, setPointed] = useState<string | null>(null);
  // Self-test, per stage: which names are uncovered.
  const [quiz, setQuiz] = useState<{ stage: string; revealed: Set<string>; grades: Record<string, boolean> } | null>(null);
  const quizOn = quiz?.stage === stageId;
  const rows = plate ? stageTree(def, stageIndex, plate, { stage: stageId, beat }) : [];
  const freshKey = rows
    .filter((r) => r.fresh || r.lateFresh)
    .map((r) => r.node.id)
    .join(',');

  // A row named now scrolls into view (the tree can be longer than the panel).
  useEffect(() => {
    if (!freshKey) return;
    // Only the list scrolls (scrollIntoView would also move the page and the stage).
    const list = listRef.current;
    const el = list?.querySelector<HTMLElement>(`[data-node="${freshKey.split(',')[0]}"]`);
    if (!list || !el) return;
    const top = el.offsetTop;
    const bottom = top + el.offsetHeight;
    if (top < list.scrollTop) list.scrollTo({ top: top - 8, behavior: 'smooth' });
    else if (bottom > list.scrollTop + list.clientHeight) list.scrollTo({ top: bottom - list.clientHeight + 8, behavior: 'smooth' });
  }, [freshKey]);

  if (!plate) return null;

  const byId = nodeMap(def);
  const nodesOf = (ids: readonly (string | null)[]) => new Set(ids.flatMap((id) => (id ? nodesForStructure(def, id).map((n) => n.id) : [])));
  const lit = nodesOf([hovered, selected]);
  if (pointed) lit.add(pointed);
  const saidNodes = nodesOf(said);
  const structureOfNode = (id: string) => byId.get(id)?.structureId ?? null;
  const hoverNode = (id: string | null) => {
    setPointed(id);
    onHoverStructure(id ? structureOfNode(id) : null);
  };
  const pickNode = (id: string) => {
    const s = structureOfNode(id);
    if (s) onPickStructure(s);
  };
  const rule = ruleAt(plate, beat);

  // The origin chain of what is pointed at (or picked), shown under the drawing.
  const rowById = new Map(rows.map((r) => [r.node.id, r]));
  const chainOf = pointed ?? [...lit].find((id) => rowById.has(id)) ?? null;
  const chain = chainOf && rowById.has(chainOf) ? lineageOf(byId, chainOf) : [];
  const chainRow = chainOf ? rowById.get(chainOf) : undefined;
  const showChain = chain.length > 0;

  // Self-test: names in the drawing and the tree rows to recall.
  const quizParts = plate.parts.filter((p) => p.labelAt && partStateAt(p, beat).label).map((p) => p.id);
  const quizItems = [...quizParts.map((id) => `p:${id}`), ...rows.map((r) => `n:${r.node.id}`)];
  const revealed = quizOn ? quiz.revealed : new Set<string>();
  const reveal = (key: string) => setQuiz((q) => (q && q.stage === stageId ? { ...q, revealed: new Set([...q.revealed, key]) } : q));
  const shownCount = quizItems.filter((k) => revealed.has(k)).length;
  const grades = quizOn ? quiz.grades : {};
  const grade = (nodeId: string, knew: boolean) => {
    markWeak(week, nodeId, !knew);
    setQuiz((q) => (q && q.stage === stageId ? { ...q, grades: { ...q.grades, [nodeId]: knew } } : q));
  };
  const knewCount = Object.values(grades).filter(Boolean).length;
  const missCount = Object.values(grades).length - knewCount;
  const startQuiz = () => setQuiz({ stage: stageId, revealed: new Set(), grades: {} });

  // Steps where the drawing (or its rule) changes: larger dots on the strip.
  const changes = new Set<number>();
  for (const p of plate.parts) [p.at, p.goneAt, p.thinAt, p.renamed?.at, p.labelFrom].forEach((b) => b !== undefined && b > 0 && changes.add(b));
  plate.rules?.forEach((r) => r.at > 0 && changes.add(r.at));

  // End of the stage: what it formed, lost and renamed, and an invitation to test it.
  const here = rows.filter((r) => !r.before);
  const summary = [
    [here.filter((r) => r.node.kind !== 'gone').length, 'berri'],
    [here.filter((r) => r.node.kind === 'gone').length, 'desagertu'],
    [rows.filter((r) => r.lateOn && r.node.late?.at.stage === stageId).length, 'izenez aldatu'],
  ].filter(([n]) => (n as number) > 0) as [number, string][];
  const weakHere = rows.filter((r) => weak.has(r.node.id)).length;
  const showSummary = stageDone && beat === beatIdeas.length - 1;

  if (folded) {
    return (
      <aside className={`${styles.panel} ${styles.folded}`} aria-label="Eskema">
        <button type="button" className={styles.unfold} onClick={() => onFold(false)} title="Ireki eskema (E)">
          <span aria-hidden>⟨</span>
          <span className={styles.unfoldText}>Eskema</span>
        </button>
      </aside>
    );
  }

  return (
    <aside className={`${styles.panel}${quizOn ? ` ${styles.quizOn}` : ''}`} aria-label={`Eskema: ${plate.title}`}>
      <header className={styles.head}>
        <div>
          <p className={styles.kicker}>Eskema</p>
          <h2 className={styles.title}>{plate.title}</h2>
        </div>
        <div className={styles.headTools}>
          <button
            type="button"
            className={`${styles.quizBtn}${quizOn ? ` ${styles.quizBtnOn}` : ''}`}
            onClick={() => (quizOn ? setQuiz(null) : startQuiz())}
            aria-pressed={quizOn}
            title={quizOn ? 'Utzi proba: izen guztiak berriro' : 'Probatu: izenak ezkutatu eta gogoratu'}
          >
            {quizOn ? 'Utzi' : 'Probatu'}
          </button>
          <button type="button" className={styles.fold} onClick={() => onFold(true)} aria-label="Tolestu eskema" title="Tolestu (E)">
            ⟩
          </button>
        </div>
      </header>

      <figure className={styles.figure}>
        <div className={styles.sides} aria-hidden>
          <span>◂ {fromBehind ? 'ezkerra' : 'eskuina'}</span>
          <span>{fromBehind ? 'atzetik' : 'aurretik'}</span>
          <span>{fromBehind ? 'eskuina' : 'ezkerra'} ▸</span>
        </div>
        <EskemaPlate
          def={def}
          plate={plate}
          beat={peek ? 0 : beat}
          lit={lit}
          said={saidNodes}
          onHoverNode={hoverNode}
          onPickNode={pickNode}
          mirror={fromBehind}
          quiz={quizOn && !peek ? { revealed: new Set([...revealed].filter((k) => k.startsWith('p:')).map((k) => k.slice(2))), onReveal: (id) => reveal(`p:${id}`) } : null}
        />
        <div className={styles.steps}>
          <button
            type="button"
            className={`${styles.peek}${peek ? ` ${styles.peekOn}` : ''}`}
            onPointerDown={() => setPeek(true)}
            onPointerUp={() => setPeek(false)}
            onPointerLeave={() => setPeek(false)}
            onPointerCancel={() => setPeek(false)}
            onKeyDown={(e) => (e.key === ' ' || e.key === 'Enter') && setPeek(true)}
            onKeyUp={() => setPeek(false)}
            onBlur={() => setPeek(false)}
            title="Sakatuta eduki: etapa nola hasi zen"
          >
            ◐ Hasieran
          </button>
          <ol className={styles.dots} aria-label="Etaparen urratsak">
            {beatIdeas.map((idea, i) => (
              <li key={i}>
                <button
                  type="button"
                  className={[styles.dotStep, i < beat ? styles.dotPast : '', i === beat ? styles.dotNow : '', changes.has(i) || i === 0 ? styles.dotChange : ''].filter(Boolean).join(' ')}
                  onClick={() => onGotoBeat(i)}
                  title={`${i + 1}. ${idea}`}
                  aria-label={`${i + 1}. urratsa: ${idea}`}
                  aria-current={i === beat ? 'step' : undefined}
                />
              </li>
            ))}
          </ol>
        </div>
      </figure>

      {quizOn ? (
        <div className={styles.quizBar}>
          <span>
            <b>Probatu</b> Izena gogoratu, gero sakatu <i>?</i> egiaztatzeko
          </span>
          <span className={styles.quizCount}>
            {shownCount}/{quizItems.length}
          </span>
          {knewCount + missCount > 0 && (
            <span className={styles.quizScore}>
              <span className={styles.knew}>✓ {knewCount}</span> <span className={styles.miss}>✗ {missCount}</span>
            </span>
          )}
          {shownCount < quizItems.length && (
            <button type="button" className={styles.quizAll} onClick={() => setQuiz((q) => ({ stage: stageId, revealed: new Set(quizItems), grades: q?.stage === stageId ? q.grades : {} }))}>
              Erakutsi denak
            </button>
          )}
        </div>
      ) : showChain ? (
          <p className={styles.chain} aria-live="polite">
            <b>Nondik dator</b>
            {chain.map((n, i) => (
              <span key={n.id} className={styles.chainStep} style={{ '--c': def.groups.find((g) => g.id === n.group)?.color } as CSSProperties}>
                {i > 0 && <span className={styles.chainArrow} aria-hidden>→</span>}
                <span className={styles.chainDot} aria-hidden />
                {n.label}
              </span>
            ))}
            {chainRow?.lateOn && chainRow.node.late && (
              <span className={styles.chainStep} style={{ '--c': def.groups.find((g) => g.id === chainRow.node.group)?.color } as CSSProperties}>
                <span className={styles.chainArrow} aria-hidden>⟶</span>
                <span className={styles.chainDot} aria-hidden />
                <b>{chainRow.node.late.label}</b>
              </span>
            )}
          </p>
      ) : showSummary ? (
        <div className={styles.summary}>
          <b>Etapa amaituta</b>
          {summary.length > 0 && <p className={styles.summaryCounts}>{summary.map(([n, w]) => `${n} ${w}`).join(' · ')}</p>}
          {rule && <p className={styles.summaryRule}>{rule}</p>}
          <button type="button" className={styles.summaryGo} onClick={startQuiz}>
            Probatu orain{weakHere > 0 ? ` · ${weakHere} ahaztu zenituen` : ''}
          </button>
        </div>
      ) : (
        rule && (
          <p className={styles.rule} key={rule}>
            <b>Gogoratu</b>
            {rule}
          </p>
        )
      )}

      {rows.length > 0 && (
        <section className={styles.treeWrap} aria-label="Jatorriaren zuhaitza">
          <p className={styles.treeHead}>Nondik dator · urratsez urrats</p>
          <ol className={styles.tree} ref={listRef}>
            {rows.map((r) => (
              <Row
                key={r.node.id}
                def={def}
                row={r}
                lit={lit.has(r.node.id)}
                said={saidNodes.has(r.node.id) && lit.size === 0}
                hidden={quizOn && !revealed.has(`n:${r.node.id}`)}
                weak={!quizOn && weak.has(r.node.id)}
                grading={quizOn && revealed.has(`n:${r.node.id}`) ? (grades[r.node.id] ?? null) : undefined}
                onGrade={grade}
                onHover={hoverNode}
                onPick={(id) => (quizOn && !revealed.has(`n:${id}`) ? reveal(`n:${id}`) : pickNode(id))}
                onWatch={onWatch}
              />
            ))}
          </ol>
        </section>
      )}
    </aside>
  );
}

interface RowProps {
  def: LiveSchemeDef;
  row: TreeRow;
  lit: boolean;
  said: boolean;
  hidden: boolean;
  /** Not known in an earlier Probatu. */
  weak: boolean;
  /** Probatu, revealed: undefined = not in the test; null = not graded yet; true/false = knew it or not. */
  grading?: boolean | null;
  onGrade: (nodeId: string, knew: boolean) => void;
  onHover: (id: string | null) => void;
  onPick: (id: string) => void;
  onWatch: (at: SchemePoint) => void;
}

function Row({ def, row, lit, said, hidden, weak, grading, onGrade, onHover, onPick, onWatch }: RowProps) {
  const n: SchemeNode = row.node;
  const g = def.groups.find((x) => x.id === n.group);
  const joins = (n.joins ?? []).map((j) => def.nodes.find((x) => x.id === j.to)?.label).filter(Boolean);
  const gone = n.kind === 'gone';
  const cls = [
    styles.row,
    row.depth === 0 ? styles.rowRoot : '',
    row.fresh && !hidden ? styles.rowFresh : '',
    row.lateFresh && !hidden ? styles.rowLateFresh : '',
    row.before && !row.fresh ? styles.rowBefore : '',
    gone ? styles.rowGone : '',
    lit ? styles.rowLit : '',
    said ? styles.rowSaid : '',
    hidden ? styles.rowHidden : '',
  ]
    .filter(Boolean)
    .join(' ');
  return (
    <li className={cls} style={{ '--c': g?.color, '--depth': row.depth } as CSSProperties} data-node={n.id}>
      <button
        type="button"
        className={styles.rowBtn}
        onPointerEnter={() => onHover(n.id)}
        onPointerLeave={() => onHover(null)}
        onFocus={() => onHover(n.id)}
        onBlur={() => onHover(null)}
        onClick={() => onPick(n.id)}
        disabled={!hidden && !n.structureId}
        aria-label={hidden ? 'Erakutsi izena' : undefined}
      >
        <span className={`${styles.dot} ${styles[`dot_${n.kind}`] ?? ''}`} aria-hidden />
        <span className={styles.rowText}>
          {hidden ? (
            <span className={styles.rowMask}>?</span>
          ) : (
            <>
              <span className={styles.rowLabel}>
                {n.label}
                {row.fresh && <em className={styles.now}>orain</em>}
                {weak && (
                  <em className={styles.weak} title="Probatuan ez zenekien: begiratu berriro">
                    berrikusi
                  </em>
                )}
              </span>
              {n.sub && <span className={styles.rowSub}>{n.sub}</span>}
              {joins.length > 0 && <span className={styles.rowJoin}>→ {joins.join(', ')}</span>}
              {n.late && row.lateOn && (
                <span className={`${styles.rowLate}${n.late.gone ? ` ${styles.rowLateLig}` : ''}`}>
                  ⟶ {n.late.label}
                  {row.lateFresh && <em className={styles.now}>orain</em>}
                </span>
              )}
            </>
          )}
        </span>
      </button>
      {grading === null && (
        <span className={styles.grade}>
          <button type="button" className={styles.gradeYes} onClick={() => onGrade(n.id, true)} title="Banekien">
            ✓
          </button>
          <button type="button" className={styles.gradeNo} onClick={() => onGrade(n.id, false)} title="Ez nekien">
            ✗
          </button>
        </span>
      )}
      {typeof grading === 'boolean' && (
        <span className={grading ? styles.gradedYes : styles.gradedNo} aria-label={grading ? 'Banekien' : 'Ez nekien'}>
          {grading ? '✓' : '✗'}
        </span>
      )}
      {!hidden && grading === undefined && (
        <button type="button" className={styles.watch} onClick={() => onWatch(n.at)} title="Ikusi nola sortzen den" aria-label={`Ikusi nola sortzen den: ${n.label}`}>
          ▶
        </button>
      )}
    </li>
  );
}
