'use client';

import { useEffect, useRef, useState } from 'react';
import type { BelPlate } from '@/content/belortzioak';
import { structKey } from '@/lib/belortzioak-structures';
import {
  buildRelations, otherDrawings, relationPool, retryRelations, visualClue,
  type Relation, type RelationMarks, type RelationScope, type RelationScores,
} from '@/lib/belortzioak-relations';
import { noteRecall } from '@/lib/study/activity';
import { studyKey } from '@/lib/study/storage-scope';
import { Spot } from './BelSpot';
import s from './bel-relations.module.css';

interface Props {
  plate: BelPlate;
  marks: RelationMarks;
  initialScope?: 'plate' | 'all';
  onOpen: (plate: BelPlate, key: string) => void;
  onStructure: (key: string) => void;
}

const STORE = 'enbrioatlas:belortzioak:loturak';
const LETTER = ['A', 'B'];
const scopes: [RelationScope, string][] = [['all', 'Denak'], ['plate', 'Irudi hau'], ['marked', 'Markatuak']];

// Recognising one of two options is different from recalling its name. Don't promote a Leitner card here.
function readScores(): RelationScores {
  try {
    return JSON.parse(localStorage.getItem(studyKey(STORE)) ?? '{}') ?? {};
  } catch {
    return {};
  }
}

interface Round {
  questions: Relation[];
  index: number;
  misses: Relation[];
  picked: number | null;
}

const fresh = (questions: Relation[]): Round => ({ questions, index: 0, misses: [], picked: null });

export function BelRelations({ plate, marks, initialScope = 'all', onOpen, onStructure }: Props) {
  const [scope, setScope] = useState<RelationScope>(initialScope);
  const [round, setRound] = useState<Round | null>(null);
  const [close, setClose] = useState(true);
  const scores = useRef<RelationScores>({});
  const nextButton = useRef<HTMLButtonElement>(null);
  const prompt = useRef<HTMLDivElement>(null);
  const marked = relationPool('marked', plate, marks).length;
  const question = round?.questions[round.index];
  const answered = round?.picked != null;
  const correct = question && question.choices[0].key === question.target.item.key ? 0 : 1;

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      scores.current = readScores();
      setRound(fresh(buildRelations(relationPool(scope, plate, marks), marks, scores.current)));
    });
    return () => cancelAnimationFrame(frame);
  }, [scope, marks, plate]);

  function answer(index: number) {
    if (!question || !round || answered) return;
    const right = index === correct;
    const key = question.target.item.key;
    scores.current = { ...scores.current, ...readScores(), [key]: { last: Date.now(), right } };
    try {
      localStorage.setItem(studyKey(STORE), JSON.stringify(scores.current));
    } catch {
      // Current-session review still works without storage.
    }
    noteRecall(right);
    setRound({ ...round, picked: index, misses: right ? round.misses : [...round.misses, question] });
  }

  function next() {
    if (round && answered) setRound({ ...round, index: round.index + 1, picked: null });
  }

  // On a small screen the feedback can be one viewport below the next prompt.
  useEffect(() => {
    const top = prompt.current;
    if (top && top.getBoundingClientRect().top < 60) top.scrollIntoView({ block: 'start' });
  }, [round?.index, scope]);

  useEffect(() => {
    const keydown = (event: KeyboardEvent) => {
      if (!question || event.repeat || event.defaultPrevented || event.altKey || event.metaKey || event.ctrlKey) return;
      if (event.target instanceof HTMLElement && event.target.closest('input, textarea, select, [contenteditable], [role="dialog"]')) return;
      const key = event.key.toLowerCase();
      if (!answered && ['a', 'b', '1', '2'].includes(key)) {
        event.preventDefault();
        answer(key === 'a' || key === '1' ? 0 : 1);
        requestAnimationFrame(() => nextButton.current?.focus({ preventScroll: true }));
      } else if (answered && key === 'enter' && !(event.target instanceof HTMLElement && event.target.closest('button:not(:disabled), a'))) {
        event.preventDefault();
        next();
      }
    };
    window.addEventListener('keydown', keydown);
    return () => window.removeEventListener('keydown', keydown);
  });

  const controls = (
    <div className={s.toolbar} ref={prompt}>
      <div className={s.scopes} role="group" aria-label="Landu beharreko egiturak">
        {scopes.map(([id, label]) => (
          <button key={id} aria-pressed={scope === id} onClick={() => setScope(id)}>
            {label}{id === 'marked' && <span>{marked}</span>}
          </button>
        ))}
      </div>
      {scope === 'plate' && <span>{plate.title}</span>}
      {question && <button className={s.zoom} aria-pressed={close} onClick={() => setClose(!close)}>{close ? 'Irudi osoa' : 'Hurbildu'}</button>}
    </div>
  );

  if (!round || !question) {
    const total = round?.questions.length ?? 0;
    return (
      <section className={`lab ${s.wrap}`} aria-label="Loturak">
        {controls}
        {!round ? <p role="status">Irudiak prestatzen…</p> : total === 0 ? (
          <div className={s.summary}>
            <h2>Ez dago egiturarik hautapen honetan</h2>
            <p>Irudika atalean, sakatu izenaren ondoko laster-marka gorriz edo laranjaz markatzeko.</p>
            <button className="btn primary" onClick={() => setScope('all')}>Landu egitura guztiak</button>
          </div>
        ) : (
          <div className={s.summary}>
            <p className="kicker">Saioa amaituta</p>
            <h2>{total - round.misses.length}/{total} zuzen</h2>
            {round.misses.length > 0 ? (
              <>
                <p>Hauek nahastu dituzu. Sakatu izena egitura irudian ikusteko.</p>
                <ul>
                  {round.misses.map(({ target, choices }) => (
                    <li key={target.item.key}>
                      <button onClick={() => onOpen(target.plate, target.item.key)}>{target.item.name}</button>
                      <span> ↔ </span>
                      {choices.find((c) => c.key !== target.item.key)?.name}
                    </li>
                  ))}
                </ul>
                <button className="btn primary" onClick={() => setRound(fresh(retryRelations(round.misses)))}>Hutsak berriz · {round.misses.length}</button>
              </>
            ) : <p>Egitura guztiak bereizi dituzu.</p>}
            <button className="btn" onClick={() => setRound(fresh(buildRelations(relationPool(scope, plate, marks), marks, scores.current)))}>Beste saio bat</button>
          </div>
        )}
      </section>
    );
  }

  const { reference, target, choices } = question;
  const others = otherDrawings(target);
  const count = round.questions.length;
  const done = round.index + Number(answered);
  return (
    <section className={`lab ${s.wrap}`} aria-label="Loturak">
      {controls}
      <div className={s.progress} aria-label={`${done} / ${count}`}>
        {round.questions.map((q, i) => <span key={q.target.item.key} data-state={i < done ? round.misses.includes(q) ? 'miss' : 'ok' : i === round.index ? 'now' : ''} />)}
      </div>
      <header className={s.head}>
        <div>
          <p className="kicker">{reference ? 'Lotu bi irudiak' : 'Bereizi egiturak'} · {round.index + 1} / {count}</p>
          <h2 aria-live="polite">{reference ? 'Non dago ereduko egitura bera?' : <>Zein da <em>{target.item.name}</em>?</>}</h2>
        </div>
        <span>{done - round.misses.length} zuzen</span>
      </header>
      <div className={`${s.figures} ${reference ? s.transfer : ''}`}>
        {reference && (
          <div className={s.model}>
            <span className={s.caption}>Eredua</span>
            <div aria-hidden="true"><Spot plate={reference.plate} item={reference.item} show close={close} /></div>
            {answered && <button className={s.link} onClick={() => onOpen(reference.plate, reference.item.key)}>{reference.plate.title} ↗</button>}
          </div>
        )}
        {choices.map((item, i) => (
          <div key={i} className={s.choice} data-state={answered ? i === correct ? 'ok' : 'miss' : ''}>
            <button className={s.image} aria-label={`${LETTER[i]} aukera`} onClick={() => answer(i)} disabled={answered}>
              <span className={s.caption}>{LETTER[i]}{answered && (i === correct ? ' · Zuzena' : ' · Okerra')}</span>
              <span aria-hidden="true"><Spot plate={target.plate} item={item} frameWith={choices[1 - i]} show close={close} /></span>
            </button>
            {answered && (
              <div className={s.name}>
                <button className={s.link} onClick={() => onOpen(target.plate, item.key)}>{item.name} ↗</button>
                {item.group && <small>{item.group}</small>}
              </div>
            )}
          </div>
        ))}
      </div>
      {answered ? (
        <div className={s.feedback}>
          <div role="status">
            <strong>{round.picked === correct ? 'Ongi!' : `Erantzun zuzena ${LETTER[correct]} da.`} {target.item.name}</strong>
            <p>{visualClue(question)}</p>
            <button className={s.link} onClick={() => onStructure(structKey(target.item.name))}>
              {others.length ? 'Beste irudiak eta loturak' : 'Ikusi inguruko egiturak'} →
            </button>
          </div>
          <button ref={nextButton} className="btn primary" onClick={next}>{done === count ? 'Ikusi emaitzak' : 'Hurrengoa →'}</button>
        </div>
      ) : (
        <div className={s.hint}>
          <span>{reference ? 'Bilatu ereduaren parekoa beste irudian.' : 'Alderatu bi eremu argituak irudi berean.'} Sakatu A edo B.</span>
          <span className={s.keys}>A / B aukeratu · Enter aurrera</span>
        </div>
      )}
    </section>
  );
}
