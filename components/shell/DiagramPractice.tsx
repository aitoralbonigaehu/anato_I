'use client';

import { useEffect, useState, type ReactNode, type RefObject } from 'react';
import { blank, choose, move, numbersFor, reconcile, restart } from '@/lib/sim/diagram-round';
import { IconCheck, IconClose, IconNext, IconPrev } from './icons';
import styles from './frame-comparison.module.css';

/** Read actual label anchors on the held frame. Some arrive after a geometry
 * worker finishes or disappear behind the body when the student rotates it. */
export function useDiagramPractice(svg: RefObject<SVGSVGElement | null>, key: string | null, focus: readonly string[]) {
  const [round, setRound] = useState(() => blank(''));
  if (round.key !== (key ?? '')) setRound(blank(key ?? ''));
  const priority = focus.join('|');
  useEffect(() => {
    const root = svg.current;
    if (!key || !root) return;
    let pending = 0;
    const preferred = priority.split('|');
    const read = () => {
      pending = 0;
      const visible = new Map<string, string>();
      for (const el of root.querySelectorAll<SVGGElement>('.label-num[data-label][data-name]')) {
        const { label, name } = el.dataset;
        if (!label || !name || visible.has(label) || el.closest('[aria-hidden="true"], [visibility="hidden"]')) continue;
        visible.set(label, name);
      }
      setRound(prev => prev.key === key ? reconcile(prev, visible, preferred) : prev);
    };
    const schedule = () => { if (!pending) pending = requestAnimationFrame(read); };
    const observer = new MutationObserver(schedule);
    observer.observe(root, {
      subtree: true, childList: true, attributes: true,
      attributeFilter: ['data-label', 'data-name', 'aria-hidden', 'visibility'],
    });
    schedule();
    return () => { observer.disconnect(); cancelAnimationFrame(pending); };
  }, [key, priority, svg]);

  const numbers = numbersFor(round);
  const numberOf = (id: string) => {
    const n = numbers.findIndex(p => p.id === id);
    return n >= 0 ? n + 1 : undefined;
  };
  const target = round.points.find(p => p.id === round.order[round.index]);
  return {
    ...round, target, numbers, numberOf,
    answer: (id: string) => setRound(r => r.points.length > 1 && r === round ? choose(r, id) : r),
    reveal: () => { if (target) setRound(r => r === round ? choose(r, target.id, true) : r); },
    move: (delta: 1 | -1) => setRound(r => r === round ? move(r, delta) : r),
    restart: (onlyMissed: boolean) => setRound(r => restart(r, onlyMissed)),
  };
}

export function DiagramPractice({ round, close, resume, idea, reference }: {
  reference: ReactNode;
  round: ReturnType<typeof useDiagramPractice>;
  close: () => void;
  resume?: () => void;
  idea: string;
}) {
  const { target, numbers, picked, index, answer, numberOf, move, done, missed, order, solved } = round;
  const [uncovered, setUncovered] = useState<string | null>(null);
  const single = target?.id ?? 'idea';
  const revealed = single === uncovered;
  const correct = !!target && picked === target.id;
  const practice = (numbers.length > 1 || correct) && target;
  const wrong = !correct ? numbers.find(n => n.id === picked) : undefined;
  const hidden = round.review && !practice;
  const total = (round.review ?? order).length;
  const firstTry = total - missed.length;
  const finished = done && total > 0;
  return (
    <section className={styles.study} aria-label="Egiturak irudian">
      <div className={styles.challenge}>
        <p aria-live="polite" aria-atomic="true">
          {finished ? <>
            <span className={styles.stepCount}>{firstTry}/{total}</span>
            {missed.length === 0 ? 'Dena lehen saiakeran asmatu duzu.' :
              <>Lehen saiakeran asmatuak. {missed.length === 1 ? 'Egitura bat berrikusteko.' : `${missed.length} egitura berrikusteko.`}</>}
          </> : hidden ? <>
            <span className={styles.stepCount}>{solved.length}/{total} eginda</span>
            Biratu eredua berrikuspenarekin jarraitzeko.
          </> : practice ? <>
            <span className={styles.stepCount}>{round.review ? `${solved.length}/${total} eginda` : `${index + 1}/${total}`}</span>
            {correct ? <span className={styles.found}>{!missed.includes(target.id) && <IconCheck size={16}/> } {numberOf(target.id)} · {target.name}</span> :
              <>{wrong && <span className={styles.correction}>{numberOf(wrong.id)} · {wrong.name}. </span>}Non dago «{target.name}»?</>}
          </> : !round.ready ? 'Irudia prestatzen…' : revealed ? target?.name ?? idea : target ? 'Zein egitura da 1 zenbakikoa?' : 'Zer erakusten du irudi honek?'}
        </p>
        {reference}
        {resume && <button type="button" onClick={resume}>Mugimendua</button>}
        <button type="button" onClick={close} aria-label="Itxi azterketa"><IconClose size={16}/></button>
      </div>
      <div className={styles.motion}>
        {finished || hidden ? <>
          {finished && missed.length > 0 &&
            <button type="button" className={styles.check} onClick={() => round.restart(true)}>Berrikusi ({missed.length})</button>}
          <button type="button" onClick={() => round.restart(false)}>Denak berriro</button>
          <button type="button" onClick={resume ?? close}>Amaitu</button>
        </> : practice ? <>
          <button type="button" aria-label="Aurreko egitura" disabled={order.length < 2}
            onClick={() => move(-1)}><IconPrev size={16}/></button>
          <div className={styles.choices}>
            {numbers.map((p, i) => <button key={p.id} type="button"
              aria-pressed={p.id === picked} aria-disabled={correct}
              data-result={p.id === picked ? (correct ? 'correct' : 'retry') : undefined}
              onClick={() => answer(p.id)}>{i + 1}</button>)}
          </div>
          {correct ? <button type="button" className={styles.check} onClick={() => move(1)}>
            {solved.length === total ? 'Emaitza' : 'Hurrengoa'} <IconNext size={16}/></button>
            : <button type="button" onClick={round.reveal}>Erakutsi</button>}
        </> : <button type="button" disabled={!round.ready} onClick={() => setUncovered(revealed ? null : single)}>{revealed ? 'Galdera' : 'Egiaztatu'}</button>}
      </div>
    </section>
  );
}
