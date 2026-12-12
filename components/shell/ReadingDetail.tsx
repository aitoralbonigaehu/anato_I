'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { sentence, sentenceText } from '@/content/notes-text';
import { detailContext, detailLessons, detailReference } from '@/content/detail-lessons';
import type { DetailRoute } from '@/lib/sim/reading-detail';
import { MeiosisDetail } from '@/components/scenes/week1/MeiosisDetail';
import { SpermDetail } from '@/components/scenes/week1/SpermDetail';
import { FollicleDetail } from '@/components/scenes/week1/FollicleDetail';
import { ExchangeDetail } from '@/components/scenes/week6/ExchangeDetail';
import { IconClose, IconNext, IconPause, IconPlay, IconPrev } from './icons';
import { StudyPlate } from './StudyPlate';
import viewer from './frame-comparison.module.css';
import styles from './reading-detail.module.css';

const drawings = { meiosis: MeiosisDetail, sperm: SpermDetail, follicle: FollicleDetail, exchange: ExchangeDetail };

/** Some PDF sentences were split at a Roman numeral. Quote both halves. */
function quote(id: string) {
  const bundle = [
    ['w1/3.1/p3/s5', 'w1/3.1/p3/s6'],
    ['w1/3.2/p18/s2', 'w1/3.2/p18/s3'],
    ['w1/3.2/p18/s4', 'w1/3.2/p18/s5'],
    ['w1/3.2/p19/s3', 'w1/3.2/p19/s4'],
  ].find(group => group.includes(id)) ?? [id];
  return bundle.map(key => sentenceText(sentence(key)!).trim()).join(' ').replace(/^[-•]\s*/, '');
}

export default function ReadingDetail({ id, route, reduced, onClose }: {
  id: string; route: DetailRoute; reduced: boolean; onClose: () => void;
}) {
  const { kind, phase } = route;
  const { title, phases, question, answer } = detailLessons[kind];
  const Drawing = drawings[kind];
  const root = useRef<HTMLDialogElement>(null);
  const fromNote = phases[phase].at;
  const [t, setT] = useState(fromNote);
  const [motion, setMotion] = useState<{ from: number; to: number; ms: number } | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [checking, setChecking] = useState(false);
  const index = phases.findIndex(p => p.at >= t - .000001);
  const current = phases[index];
  const context = detailContext(id);
  const [plate, plateTitle] = detailReference(route, index);
  const atNote = Math.abs(t - fromNote) < .001;
  const stop = () => setMotion(null);
  const go = (to: number) => {
    stop();
    setT(to);
    setChecking(false);
    setRevealed(false);
  };

  useLayoutEffect(() => {
    const node = root.current!;
    node.showModal();
    // Do not call onClose in cleanup: dev Strict Mode mounts twice.
    return () => node.close();
  }, []);
  useEffect(() => {
    if (!motion) return;
    let frame = 0, last = 0, elapsed = 0, started = 0;
    const advance = (now: number) => {
      if (!started) { started = now; last = now; }
      if (document.hidden || reduced) { stop(); return; }
      if (now - last >= 1000 / 40) {
        elapsed += Math.min(80, now - last);
        last = now;
        const u = Math.min(1, elapsed / motion.ms);
        setT(u >= 1 ? motion.to : motion.from + (motion.to - motion.from) * u);
        if (u >= 1) { stop(); return; }
      }
      frame = requestAnimationFrame(advance);
    };
    const pauseHidden = () => { if (document.hidden) stop(); };
    document.addEventListener('visibilitychange', pauseHidden);
    frame = requestAnimationFrame(advance);
    return () => {
      document.removeEventListener('visibilitychange', pauseHidden);
      cancelAnimationFrame(frame);
    };
  }, [motion, reduced]);

  const play = () => {
    if (reduced) return;
    if (motion) return stop();
    const i = Math.max(1, index);
    const start = phases[i - 1].at;
    const to = phases[i].at;
    const from = to - t <= .00001 ? start : t;
    setChecking(false);
    setRevealed(false);
    setT(from);
    setMotion({ from, to, ms: Math.max(250, 3750 * (to - from) / (to - start)) });
  };
  const last = phases.length - 1;
  const prev = () => go(phases[Math.max(0, index - 1)].at);
  const next = () => go(phases[Math.min(last, index + (current.at - t < .00001 ? 1 : 0))].at);

  return createPortal(
    <dialog ref={root} className={styles.detail} aria-labelledby="detail-title"
      onCancel={e => {
        // Escape on the nested class plate returns to this exact frame.
        if (e.target !== e.currentTarget) return;
        e.preventDefault();
        onClose();
      }}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
      onKeyDown={e => {
        e.stopPropagation();
        if ((e.target as HTMLElement).tagName === 'INPUT' || e.altKey || e.ctrlKey || e.metaKey) return;
        if (e.key === 'ArrowLeft') { e.preventDefault(); prev(); }
        if (e.key === 'ArrowRight') { e.preventDefault(); next(); }
      }}>
      <div className={styles.sheet}>
        <header className={styles.header}>
          <div className={styles.heading}>
            <span>{kind === 'exchange' ? '6. gaia · Karenaren aldaketak' : '1. gaia · Gaitegitik kanpo'}</span>
            <h2 id="detail-title">{title}</h2>
          </div>
          <div className={viewer.study}>
            <StudyPlate key={plate} id={plate} title={plateTitle} onOpen={stop}/>
          </div>
          <button type="button" className={styles.close} aria-label="Apunteetara itzuli" onClick={onClose}><IconClose size={20}/></button>
        </header>
        <div className={styles.work}>
          <div className={styles.image} role="img" aria-label={current.name + '. ' + current.caption}>
            <Drawing t={t}/>
          </div>
          <aside className={styles.explanation} aria-label="Esaldiaren azalpena">
            <section className={styles.source}>
              <span>Apunteetako esaldia</span>
              <blockquote>{quote(id)}</blockquote>
              {!atNote && <button type="button" onClick={() => go(fromNote)}>Esaldiaren unera itzuli</button>}
            </section>
            <section className={styles.read} aria-live="polite">
              <span>{index + 1} / {phases.length} {kind === 'follicle' ? '· Eskala aldakorra' : ''}</span>
              <h3>{checking ? question : current.name}</h3>
              {!checking ? <>
                <p>{current.caption}</p>
                {context && index === phase && <p className={styles.context}>{context}</p>}
              </> : revealed ? <p>{answer}</p> : <p>Azaldu zeure hitzekin, irudiari begira.</p>}
            </section>
            <div className={styles.actions}>
              {checking && !revealed && <button type="button" onClick={() => setRevealed(true)}>Erantzuna ikusi</button>}
              <button type="button" onClick={() => { stop(); setChecking(!checking); setRevealed(false); }}>
                {checking ? 'Azalpenera itzuli' : 'Egiaztatu'}
              </button>
            </div>
          </aside>
        </div>
        <footer className={styles.track}>
          <div className={styles.controls}>
            {!reduced && <button type="button" className={styles.play} onClick={play} aria-pressed={!!motion}>
              {motion ? <IconPause size={17}/> : <IconPlay size={17}/>}
              {motion ? 'Pausatu' : 'Aldaketa ikusi'}
            </button>}
            <button type="button" aria-label="Aurreko fasea" className={styles.move} disabled={!index} onClick={prev}><IconPrev size={18}/></button>
            <input type="range" min={0} max={200} value={Math.round(200*t)} aria-label="Prozesuaren unea"
              aria-valuetext={`${Math.round(t * 100)}% · ${current.name}`} onPointerDown={stop} onChange={e => go(+e.target.value/200)} />
            <button type="button" aria-label="Hurrengo fasea" className={styles.move} disabled={t === 1} onClick={next}><IconNext size={18}/></button>
          </div>
          <div className={styles.stops} role="group" aria-label="Prozesuaren faseak">
            {phases.map(({ name, at }, i) => <button key={name} type="button" aria-pressed={index === i} onClick={() => go(at)}>
              <b>{i+1}</b><span>{name}</span>
            </button>)}
          </div>
        </footer>
      </div>
    </dialog>, document.body);
}
