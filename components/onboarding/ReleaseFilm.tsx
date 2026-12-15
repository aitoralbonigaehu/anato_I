'use client';

import { useEffect, useRef, useState, type RefObject } from 'react';
import type { Item3 } from '@/lib/three-d/scene';
import type { openProjector, Exhibit } from '../intro-review/renderStudy';
import { BrandMark, IconClose, IconPause, IconPlay, IconRestart } from '../shell/icons';
import { lines } from '../intro-review/grains';
import s from './release-film.module.css';

/** The film's own clock (the projector's timeline, components/intro-review): the camera docks at 13.5. */
const end = 13.5;
// Playback seconds → projector seconds. Hold the sentence, then give each landmark
// its own shot before the volume resolves and the camera joins the guide.
const KNOTS: [number, number][] = [
  [0, 0], [1.8, 0.62], [4.1, 1.45], [6.4, 2.95],
  [8.6, 4.1], [11.4, 5.85], [13.5, 6.45], [15.6, 7.5],
  [18.1, 9.2], [20.7, 11.85], [22, end],
];
export const FILM_END = KNOTS[KNOTS.length - 1][0];
const SLOPES = (() => {
  const n = KNOTS.length,
    d = KNOTS.slice(1).map(([x, y], i) => (y - KNOTS[i][1]) / (x - KNOTS[i][0])),
    m = KNOTS.map((_, i) => (i === 0 ? d[0] : i === n - 1 ? d[n - 2] : (d[i - 1] + d[i]) / 2));
  // Fritsch–Carlson: no overshoot, so film time never runs backwards.
  for (let i = 0; i < n - 1; i++) {
    const a = m[i] / d[i],
      b = m[i + 1] / d[i],
      h = a * a + b * b;
    if (h > 9) {
      const k = 3 / Math.sqrt(h);
      m[i] = k * a * d[i];
      m[i + 1] = k * b * d[i];
    }
  }
  return m;
})();
/** Real seconds → the projector's seconds. */
function filmTime(real: number) {
  if (real <= 0) return 0;
  const last = KNOTS.length - 1;
  if (real >= KNOTS[last][0]) return end + (real - KNOTS[last][0]);
  let i = 0;
  while (KNOTS[i + 1][0] < real) i++;
  const [x0, y0] = KNOTS[i],
    [x1, y1] = KNOTS[i + 1],
    h = x1 - x0,
    u = (real - x0) / h;
  const h00 = 2 * u ** 3 - 3 * u * u + 1,
    h10 = u ** 3 - 2 * u * u + u,
    h01 = -2 * u ** 3 + 3 * u * u,
    h11 = u ** 3 - u * u;
  return h00 * y0 + h10 * h * SLOPES[i] + h01 * y1 + h11 * h * SLOPES[i + 1];
}
const SHOTS = [
  { at: 0, name: 'Apunteak', detail: '4. gaia · 3.1' },
  { at: 6.4, name: 'Hodi neurala', detail: 'Buztanetik burura' },
  { at: 8.6, name: 'Somitak', detail: 'Bikoteka, hodiaren bi aldeetan' },
  { at: 11.4, name: 'Bihotza', detail: 'Lehen taupadak' },
  { at: 13.5, name: 'Gorputz-adarrak', detail: 'Besoen eta hanken hasikinak' },
  { at: 15.6, name: 'Enbrioia', detail: '5. astea' },
  { at: 18.1, name: 'EnbrioAtlas', detail: '' },
];

const clock = (seconds: number) => '0:' + String(Math.floor(seconds)).padStart(2, '0');

/** The heart's pulse (optics.ts `pulse`) peaks on the score's beats: 1.42 a second, 85.2 bpm. */
const pulseAt = (real: number) => 7.5 + real - 0.19 / 1.42;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
function ease(a: number, b: number, t: number) {
  const u = Math.min(1, Math.max(0, (t - a) / (b - a)));
  return u * u * (3 - 2 * u);
}
export type PalateState = { items: Item3[]; yaw: number; pitch: number };
type Props = {
  opening: boolean;
  step: number;
  destination: number | null;
  onFinish: () => void;
  onExit: () => void;
  onLive: (live: boolean) => void;
  focus: number;
  palate: RefObject<PalateState | null>;
  art: RefObject<HTMLDivElement | null>;
  turn: RefObject<{ yaw: number; pitch: number }>;
};
export default function ReleaseFilm(props: Props) {
  const { opening } = props,
    latest = useRef(props);
  const canvas = useRef<HTMLCanvasElement>(null),
    quote = useRef<HTMLDivElement>(null),
    title = useRef<HTMLDivElement>(null),
    timeline = useRef<HTMLInputElement>(null),
    elapsed = useRef<HTMLSpanElement>(null);
  const [chapter, setChapter] = useState(0);
  // The clock is in real seconds (the score's); the projector gets film seconds (`filmTime`).
  const playback = useRef({ paused: false, t: opening ? 0 : FILM_END, redraw: true });
  const [paused, setPaused] = useState(false);
  const [fallback, setFallback] = useState(false),
    [ready, setReady] = useState(false);
  useEffect(() => {
    latest.current = props;
  }, [props]);
  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    const ac = new AbortController();
    let renderer: Awaited<ReturnType<typeof openProjector>> | undefined,
      id = 0;
    const state = playback.current,
      media = matchMedia('(prefers-reduced-motion: reduce)');
    const stop = () => {
      ac.abort();
      cancelAnimationFrame(id);
      renderer?.dispose();
      renderer = undefined;
      setFallback(true);
      latest.current.onLive(false);
      if (latest.current.opening) latest.current.onFinish();
    };
    const change = () => {
      if (media.matches) stop();
    };
    const loss = (e: Event) => {
      e.preventDefault();
      stop();
    };
    const search = new URL(location.href).searchParams;
    const frozen = search.get('intro') === 'v2' ? search.get('t') : null;
    if (latest.current.opening && frozen !== null && Number.isFinite(Number(frozen))) {
      state.t = Math.max(0, Math.min(FILM_END - 0.01, Number(frozen)));
      state.paused = true;
      setPaused(true);
    }
    media.addEventListener('change', change);
    el.addEventListener('webglcontextlost', loss);
    if (media.matches) stop();
    else
      void import('../intro-review/renderStudy')
        .then(async ({ openProjector }) => {
          if (ac.signal.aborted) return;
          renderer = await openProjector(el, ac.signal);
          if (ac.signal.aborted) {
            renderer.dispose();
            return;
          }
          setReady(true);
          latest.current.onLive(true);
          let prev = 0,
            x = 0,
            y = 0,
            scale = 0,
            yaw = 0,
            pitch = 0,
            skin = 0,
            power = 0,
            flat = 0,
            targetBefore = -1,
            travel = 0;
          let quality = 1,
            slow = 0,
            samples = 0,
            ended = false,
            lastShot = -1,
            lastSize = '';
          const tick = (now: number) => {
            if (ac.signal.aborted || !renderer) return;
            const dt = prev ? (now - prev) / 1000 : 0;
            prev = now;
            const { opening, step, destination, onFinish, art, turn, focus, palate } = latest.current;
            if (document.hidden) {
              prev = 0;
              id = requestAnimationFrame(tick);
              return;
            }
            const size = el.clientWidth + '/' + el.clientHeight;
            if (opening && state.paused && !state.redraw && size === lastSize) {
              id = requestAnimationFrame(tick);
              return;
            }
            lastSize = size;
            if (!state.paused) state.t += Math.min(0.25, dt);
            if (!opening) {
              if (state.t < FILM_END) state.redraw = true;
              state.t = Math.max(FILM_END, state.t);
              state.paused = false;
            }
            const real = state.t,
              t = filmTime(real);
            if (opening) {
              const shot = SHOTS.findLastIndex((item) => real >= item.at);
              if (lastShot !== shot) {
                lastShot = shot;
                setChapter(shot);
              }
              if (timeline.current) {
                const bar = timeline.current;
                bar.value = String(real);
                bar.style.setProperty('--played', (100 * Math.min(1, real / FILM_END)) + '%');
                bar.setAttribute('aria-valuetext', clock(real) + ' · ' + SHOTS[shot].name);
              }
              if (elapsed.current && elapsed.current.textContent !== clock(real)) elapsed.current.textContent = clock(real);
              if (quote.current) {
                quote.current.style.setProperty('--ink', String(ease(0, .68, t)));
                quote.current.style.opacity = String(1 - ease(1.33, 1.49, t));
              }
              if (title.current) {
                title.current.style.opacity = String(ease(9.25, 10.1, t) * (1 - ease(12, 12.75, t)));
                title.current.style.setProperty('--write', String(ease(9.15, 10.72, t)));
                art.current?.closest<HTMLElement>('[data-opening]')?.style.setProperty('--handoff', String(ease(12.72, end, t)));
              }
            }
            const w = el.clientWidth,
              h = el.clientHeight;
            const target = destination ?? step;
            const cameraCue = target === 3 ? 30 + focus : target;
            if (cameraCue !== targetBefore) {
              travel = 0;
              targetBefore = cameraCue;
            }
            travel += dt;
            const slot = art.current,
              detail = slot?.querySelector<HTMLElement>('[data-camera-target]');
            const rect = (detail ?? slot)?.getBoundingClientRect();
            const ax = rect ? rect.left + rect.width / 2 : w * 0.7,
              ay = rect ? rect.top + rect.height / 2 : h * 0.5;
            const unit = rect ? Math.min(rect.height / 10.1, rect.width / 10) : h * 0.09;
            let tx = ax,
              ty = ay,
              tr = unit,
              ts = 1,
              tg = 0,
              tf = 0;
            let angle = 0.12 + turn.current.yaw + 0.065 * Math.sin(t * 0.22),
              tilt = turn.current.pitch;
            let exhibit: Exhibit | null = null;
            if (opening) {
              const name = ease(9.15, 10.65, t);
              const dock = ease(11.9, end, t);
              const portrait = w <= h * 1.05;
              // Follow the particles off the page, round the paired somites, then
              // pull back as the translucent surface closes over the heartbeat.
              const orbit = ease(2.5, 7.6, t);
              const close = ease(3.2, 5.5, t) * (1 - ease(5.8, 8.2, t));
              const plunge = ease(1.68, 2.64, t) * (1 - ease(2.64, 3.64, t));
              const sweep = ease(6.32, 8.44, t);
              const cx = portrait ? .51 : .52 + .13 * ease(1.55, 3.65, t) + .065 * name;
              const cy = portrait ? .41 - .07 * name : .5;
              const framing = Math.min(h / (portrait ? 14 : 11.6), w / (portrait ? 9.7 : 13.5));
              tx = lerp(w * cx, ax, dock);
              ty = lerp(h * cy, ay, dock);
              tr = lerp(framing * (.84 + .16 * orbit + .13 * close + plunge * .72 - (portrait ? .22 : .09) * name), unit, dock);
              angle = lerp(-1.06 + 1.49 * orbit + .38 * plunge + 2 * Math.PI * sweep - .37 * ease(7.5, 11.7, t), .12 + 2 * Math.PI, dock);
              tilt = -.1 + .21 * close + .36 * Math.sin(sweep * Math.PI) - .32 * plunge;
              ts = ease(7.3, 8.95, t);
              tg = ease(1.4, 1.6, t) * (1 - .5 * plunge) * (1 - ease(7.26, 8.75, t));
              if (portrait) tg *= .53;
            } else if (target === 0 && focus) {
              // Bring the selected side toward the viewer. Keep drag rotation active.
              angle += focus === 1 ? -.78 : .44;
              tilt += focus === 1 ? .17 : -.15;
              tr *= 1.08;
            } else if (target === 1) {
              const dive = ease(0, 0.72, travel);
              tx -= unit * 1.35 * dive;
              ty += unit * 2.28 * dive;
              tr *= 1 + 1.7 * dive;
              ts = 1 - ease(0.3, 0.75, travel);
              if (step === 1 && detail && palate.current) {
                exhibit = { ...palate.current, rect: detail.getBoundingClientRect() };
              }
            } else if (target === 2) {
              tf = 1;
              tg = (1 - ease(1.03, 1.85, travel)) * 0.95;
              ts = 0;
            } else if (target === 3) {
              if (focus) {
                // Frame each landmark inside Kimu's viewing window.
                tr *= 1.75;
                angle = 0.1;
                tilt = -0.08;
                const anchor = focus === 1 ? [-2.52, 0.28] : focus === 2 ? [0.52, 0.93] : [0.72, 2.08];
                tx -= anchor[0] * tr * 0.72;
                ty += anchor[1] * tr * 0.72;
              } else {
                ts = 0;
                tg = (1 - ease(0.5, 1.25, travel)) * 0.8;
              }
            }
            if (opening) angle = Math.atan2(Math.sin(angle), Math.cos(angle));
            const k = !scale || state.redraw || opening ? 1 : 1 - Math.exp(-Math.min(dt, 0.15) * 8.4);
            state.redraw = false;
            x = lerp(x, tx, k);
            y = lerp(y, ty, k);
            scale = lerp(scale, tr, k);
            yaw = lerp(yaw, angle, k);
            pitch = lerp(pitch, tilt, k);
            power = lerp(power, tg, k);
            skin = lerp(skin, ts, k);
            flat = lerp(flat, tf, k);
            // Sample active frames only. A long first shader compilation or tab switch
            // cannot permanently lower quality. CSS coordinates stay independent of resolution.
            if (dt > 0 && dt < 0.5 && !state.paused) {
              samples++;
              if (dt > 0.022) slow++;
              if (samples === 24) {
                if (slow > 6) quality = Math.max(0.6, quality * 0.83);
                samples = 0;
                slow = 0;
              }
            }
            const settled = (target === 2 || (target === 3 && !focus)) && travel > 2.9;
            if (!settled || opening) {
              const clip = !opening && step === target && (step === 4 || (step === 3 && focus > 0)) ? rect : undefined;
              renderer.draw(
                {
                  t,
                  pulse: pulseAt(real),
                  box: [x, y, scale],
                  angles: [yaw, pitch],
                  skin,
                  grains: power,
                  flat,
                  focus: target === 0 || target === 3 ? focus : 0,
                  orbit: opening ? {
                    time: real,
                    power: ease(3.75, 4.9, real) * (1 - ease(7.8, 9.5, real))
                      + ease(13, 14.8, real) * (1 - ease(17.5, 19.2, real)),
                  } : undefined,
                  formation: opening ? ease(1.35, 7.6, t) : target === 0 ? 1 : undefined,
                  motes: opening ? 1 : target === 0 ? .8 : 0,
                  exhibit,
                  clip,
                },
                quality,
              );
            }
            if (opening && real >= FILM_END && !ended) {
              ended = true;
              onFinish();
            }
            id = requestAnimationFrame(tick);
          };
          id = requestAnimationFrame(tick);
        })
        .catch(() => {
          if (!ac.signal.aborted) stop();
        });
    return () => {
      ac.abort();
      cancelAnimationFrame(id);
      renderer?.dispose();
      media.removeEventListener('change', change);
      el.removeEventListener('webglcontextlost', loss);
    };
  }, []);
  function seek(time: number) {
    playback.current.t = Math.max(0, Math.min(time, FILM_END));
    playback.current.redraw = true;
  }
  function toggle() {
    const p = playback.current;
    p.paused = !p.paused;
    setPaused(p.paused);
  }

  const shot = SHOTS[chapter];
  return (
    <>
      <canvas ref={canvas} className={s.canvas} hidden={fallback} aria-hidden="true" />
      {opening && (
        <section className={s.film} aria-label="EnbrioAtlas · Sarrera" onKeyDown={(e) => {
          if (e.altKey || e.ctrlKey || e.metaKey) return;
          if (e.key === ' ' && !(e.target instanceof HTMLButtonElement)) {
            e.preventDefault();
            if (!e.repeat) toggle();
          } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
            e.preventDefault();
            seek(playback.current.t + (e.key === 'ArrowLeft' ? -2 : 2));
          }
        }}>
          <header className={s.head}>
            <span className={s.brand}><BrandMark size={24} /><span>Enbrio<b>Atlas</b></span></span>
            <button type="button" className={s.skip} onClick={props.onFinish}>Saltatu sarrera <span aria-hidden>→</span></button>
            <button type="button" className={s.round} onClick={props.onExit} aria-label="Itxi ongietorria" title="Itxi ongietorria"><IconClose /></button>
          </header>
          {!ready && <p role="status" className={s.waiting}>Sarrera prestatzen…</p>}
          <div className={s.quote} ref={quote}>
            {lines.map((line, i) => <span key={line} style={{'--row': i} as React.CSSProperties}>{line}</span>)}
          </div>
          {ready && shot.detail && (
            <div key={shot.name} className={s.caption} data-first={chapter === 0}>
              <span>{chapter === 0 ? shot.detail : '0' + chapter + ' / 05'}</span>
              <strong>{shot.name}</strong>
              {chapter > 0 && <p>{shot.detail}</p>}
            </div>
          )}
          <div ref={title} className={s.wordmark}>
            <p>Ongi etorri</p>
            <h1 id="release-title" tabIndex={-1} aria-label="EnbrioAtlas">
              {Array.from('EnbrioAtlas', (char, i) => (
                <span key={i} aria-hidden="true" style={{'--i': i} as React.CSSProperties}>{char}</span>
              ))}
            </h1>
            <em>Hitzetatik formara.</em>
          </div>
          <footer className={s.transport}>
            <button type="button" className={s.round} onClick={toggle} aria-label={paused ? 'Erreproduzitu' : 'Pausatu'}>
              {paused ? <IconPlay size={16} /> : <IconPause size={16} />}
            </button>
            <button type="button" className={s.round} onClick={() => seek(0)} aria-label="Itzuli hasierara" title="Itzuli hasierara">
              <IconRestart size={17} />
            </button>
            <input ref={timeline} type="range" min={0} max={FILM_END} step={0.1} defaultValue={0} aria-label="Sarreraren denbora"
              onChange={(e) => seek(e.currentTarget.valueAsNumber)} />
            <span className={s.time}><span ref={elapsed}>0:00</span> / {clock(FILM_END)}</span>
          </footer>
        </section>
      )}
    </>
  );
}
