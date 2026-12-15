'use client';

import { memo, useEffect, useLayoutEffect, useRef, useState, type RefObject } from 'react';
import { createPortal } from 'react-dom';
import { IconClose } from './icons';
import { EmptyLineCover } from './EmptyLineCover';
import styles from './frame-comparison.module.css';

type Figure = (typeof import('@/content/quick-figures.json'))[number];

const Paper = memo(function Paper({ figure, title, covered, zoom, fail }: {
  figure: Figure; title: string; covered: boolean; zoom: boolean; fail: (failed: boolean) => void;
}) {
  const [l, t, r, b] = figure.crop;
  const w = (r - l) * figure.w, h = (b - t) * figure.h;
  const box = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number } | null>(null);

  // The crop is centred before magnification. Zoom into the same point,
  // including when a portrait tablet has a wide diagram in a short pane.
  useLayoutEffect(() => {
    const host = box.current;
    if (!host) return;
    host.scrollLeft = (host.scrollWidth - host.clientWidth) / 2;
    host.scrollTop = (host.scrollHeight - host.clientHeight) / 2;
  }, [zoom, figure]);

  return (
    <div className={styles.paper} ref={box} data-zoomed={zoom}
      tabIndex={zoom ? 0 : undefined}
      aria-label={zoom ? 'Irudia handituta' : undefined}
      onPointerDown={e => {
        if (!zoom || e.pointerType !== 'mouse' || e.button !== 0) return;
        const el = e.currentTarget;
        el.setPointerCapture(e.pointerId);
        drag.current = { x: e.clientX + el.scrollLeft, y: e.clientY + el.scrollTop };
      }}
      onPointerMove={e => {
        if (drag.current && e.currentTarget.hasPointerCapture(e.pointerId)) {
          e.currentTarget.scrollLeft = drag.current.x - e.clientX;
          e.currentTarget.scrollTop = drag.current.y - e.clientY;
        }
      }}
      onLostPointerCapture={() => { drag.current = null; }}>
      <svg role="img" aria-label={title} viewBox={`0 0 ${w} ${h}`}
        style={{ width: zoom ? '175%' : '100%', height: zoom ? '175%' : '100%' }}
        preserveAspectRatio="xMidYMid meet">
        <svg width={w} height={h} viewBox={`${l * figure.w} ${t * figure.h} ${w} ${h}`} overflow="hidden">
          <image href={`/irudiak-pdf/${figure.page}.jpg`} width={figure.w} height={figure.h} onError={() => fail(true)} />
          <EmptyLineCover page={figure.page} width={figure.w} height={figure.h} />
          {covered && figure.boxes.map(rect => <rect key={rect.i}
            x={rect.x * figure.w} y={rect.y * figure.h} width={rect.w * figure.w} height={rect.h * figure.h} rx={2} fill="#e1e6eb"/>)}
        </svg>
      </svg>
    </div>
  );
});

/** One source figure, either large or beside the live model. No second canvas
 * or copied frame. Closing a step also removes its comparison and listeners. */
export function StudyPlate({ id, title, onOpen, beside }: {
  id: string;
  title: string;
  onOpen?: () => void;
  beside?: RefObject<HTMLDivElement | null>;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [host, setHost] = useState<HTMLDivElement | null>(null);
  const [figure, setFigure] = useState<Figure>();
  const [failed, setFailed] = useState(false);
  const [zoom, setZoom] = useState(false);
  const [covered, setCovered] = useState(false);
  useEffect(() => {
    if (!host) return;
    const compact = window.matchMedia('(max-width: 599px), (max-width: 820px) and (max-height: 839px)');
    const clear = () => {
      if (!compact.matches) return;
      if (host.contains(document.activeElement)) trigger.current?.focus({ preventScroll: true });
      setHost(null);
    };
    compact.addEventListener('change', clear);
    return () => compact.removeEventListener('change', clear);
  }, [host]);
  const open = async () => {
    onOpen?.();
    setFailed(false);
    setZoom(false);
    if (!host) setCovered(false);
    dialog.current?.showModal();
    try {
      const catalogue = (await import('@/content/quick-figures.json')).default;
      const panel = catalogue.find(f => f.id === id);
      if (!panel) setFailed(true);
      setFigure(panel);
    } catch { setFailed(true); }
  };
  const pair = () => {
    if (!beside?.current) return;
    setZoom(false);
    setHost(beside.current);
    dialog.current?.close();
  };
  const unpair = () => {
    setHost(null);
    trigger.current?.focus({ preventScroll: true });
  };
  const tools = figure && !failed && <>
    {figure.boxes.length > 0 && <button type="button" aria-pressed={covered} onClick={() => setCovered(!covered)}>{covered ? 'Izenak erakutsi' : 'Izenak estali'}</button>}
    <button type="button" aria-pressed={zoom} onClick={() => setZoom(!zoom)}>{zoom ? 'Doitu' : 'Handitu'}</button>
  </>;
  const paper = failed ? <div className={styles.paper}><p>Ezin izan da irudia kargatu.</p></div> :
    !figure ? <div className={styles.paper}><p>Irudia prestatzen…</p></div> :
      <Paper figure={figure} title={title} zoom={zoom} covered={covered} fail={setFailed}/>;
  return <>
    <button type="button" ref={trigger} onClick={open} aria-haspopup="dialog">{host ? 'Irudia zabaldu' : 'Gelako irudia'}</button>
    <dialog ref={dialog} className={styles.plate} aria-label="Gelako irudia"
      onKeyDown={e => e.stopPropagation()} onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}>
      <header>
        <div><strong>{title}</strong><small>{figure?.source}</small></div>
        {tools}
        {beside && !host && figure && !failed && <button type="button" className={styles.pair} onClick={pair}>Parean jarri</button>}
        <button type="button" aria-label="Itzuli simulaziora" onClick={() => dialog.current?.close()}><IconClose size={18}/></button>
      </header>
      {paper}
    </dialog>
    {host && beside && createPortal(
      <div role="region" aria-label="Gelako irudia parean" className={styles.paired}
        onKeyDown={e => {
          if (e.key === 'Escape') { e.stopPropagation(); unpair(); }
          if (e.key.startsWith('Arrow')) e.stopPropagation();
        }}>
        <div className={styles.pairedTools}>
          <span title={figure?.source}>Gelako irudia</span>
          {tools}
          <button type="button" aria-label="Kendu gelako irudia" onClick={unpair}><IconClose size={18}/></button>
        </div>
        {paper}
      </div>, host)}
  </>;
}
