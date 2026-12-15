'use client';

import { useMemo, useState } from 'react';
import { ORIGINS, SEGS, lifeAt, type OriginId, type Seg } from '@/content/eratorriak/arteries';
import { ArchLadder, H, W, pathOf } from '../ArchLadder';
import styles from './ulertu.module.css';

const ADULT = 5;
const BLANK = '#57525f';

/** Every piece still there in the adult pattern is a square to colour. */
const PIECES: Seg[] = SEGS.filter((s) => lifeAt(s, ADULT) === 1 || lifeAt(s, ADULT) === 2);
const USED = (Object.keys(ORIGINS) as OriginId[]).filter((o) => PIECES.some((s) => s.origin === o));

/** Shared state of a colouring puzzle: what each piece was given, the checked result, and a score. */
export function usePuzzle<O extends string>(answers: Map<string, O>) {
  const [given, setGiven] = useState<Record<string, O>>({});
  const [checked, setChecked] = useState(false);
  const [shown, setShown] = useState(false);
  const total = answers.size;
  const done = Object.keys(given).filter((k) => answers.has(k)).length;
  const right = [...answers].filter(([k, o]) => given[k] === o).length;
  const wrong = new Set([...answers].filter(([k, o]) => given[k] !== undefined && given[k] !== o).map(([k]) => k));
  return {
    given,
    checked,
    shown,
    total,
    done,
    right,
    wrong,
    paint: (key: string, o: O) => {
      if (!answers.has(key) || shown) return;
      setGiven((g) => ({ ...g, [key]: o }));
      setChecked(false);
    },
    check: () => setChecked(true),
    show: () => {
      setShown(true);
      setChecked(false);
    },
    reset: () => {
      setGiven({});
      setChecked(false);
      setShown(false);
    },
  };
}

export type Puzzle<O extends string> = ReturnType<typeof usePuzzle<O>>;

/** The palette and the buttons beside a puzzle. */
export function PuzzlePanel<O extends string>({
  origins,
  pz,
  pen,
  onPen,
}: {
  origins: { id: O; name: string; color: string }[];
  pz: Puzzle<O>;
  pen: O;
  onPen: (o: O) => void;
}) {
  const count = (o: O) => Object.values(pz.given).filter((g) => g === o).length;
  return (
    <div className={styles.pzPanel}>
      <div className={styles.pzTop}>
        <p className={styles.hint}>
          {pz.shown ? (
            <>Erantzuna erakusten. Sakatu <b>Berriz</b> zeuk margotzeko.</>
          ) : (
            <>
              Jatorria aukeratu, gero sakatu eskemako piezak. <b>{pz.done} / {pz.total}</b> margotuta.
            </>
          )}
        </p>
        <div className={styles.puzzleBtns}>
          <button type="button" className={`${styles.btn} ${styles.lead}`} onClick={pz.check} disabled={!pz.done || pz.shown}>
            Egiaztatu
          </button>
          <button type="button" className={styles.btn} onClick={pz.show} disabled={pz.shown}>
            Erakutsi erantzuna
          </button>
          <button type="button" className={styles.btn} onClick={pz.reset}>
            Berriz
          </button>
        </div>
      </div>
      <div className={styles.palette} role="radiogroup" aria-label="Jatorria">
        {origins.map((o) => (
          <button key={o.id} type="button" role="radio" aria-checked={pen === o.id} className={`${styles.swatch}${pen === o.id ? ` ${styles.on}` : ''}`} onClick={() => onPen(o.id)}>
            <i style={{ background: o.color }} />
            {o.name}
            {count(o.id) > 0 && <small>{count(o.id)}</small>}
          </button>
        ))}
      </div>
      {pz.checked && (
        <p className={styles.score} aria-live="polite">
          {pz.right} / {pz.total} zuzen.{' '}
          {pz.right === pz.total ? 'Primeran!' : pz.wrong.size ? `${pz.wrong.size} oker (gorriz distiratzen dute).` : 'Margotu gainerakoak.'}
        </p>
      )}
    </div>
  );
}

export function ArchPuzzle() {
  const answers = useMemo(() => new Map(PIECES.map((s) => [s.key, s.origin])), []);
  const pz = usePuzzle<OriginId>(answers);
  const [pen, setPen] = useState<OriginId>('a4');
  const colourFor = (s: Seg) => {
    if (pz.shown) return ORIGINS[s.origin].color;
    const g = pz.given[s.key];
    return g ? ORIGINS[g].color : BLANK;
  };
  const under = pz.checked ? (
    <g aria-hidden>
      <defs>
        <filter id="pz-wrong" x={0} y={0} width={W} height={H} filterUnits="userSpaceOnUse">
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>
      {PIECES.filter((s) => pz.wrong.has(s.key)).map((s) => (
        <path key={s.key} d={pathOf(s, ADULT)} stroke="#ff3b3b" strokeWidth={22} strokeLinecap="round" fill="none" opacity={0.6} filter="url(#pz-wrong)" />
      ))}
    </g>
  ) : undefined;

  return (
    <div className={styles.puzzle}>
      <PuzzlePanel origins={USED.map((o) => ({ id: o, name: ORIGINS[o].name, color: ORIGINS[o].color }))} pz={pz} pen={pen} onPen={setPen} />
      <div className={`${styles.stage} theme-stage`}>
        <ArchLadder stage={ADULT} mode="origin" glow={false} colourFor={colourFor} under={under} onPick={(k) => pz.paint(k, pen)} />
      </div>
    </div>
  );
}
