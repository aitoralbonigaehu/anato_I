'use client';

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { KimuFace } from './KimuFace';
import { WELCOME_SEEN } from '@/components/onboarding/visit';
import { DEMO_NAME } from '@/lib/demo/demo-script';

/** Cheered this session (sessionStorage): once per visit, like the opening. */
const CHEER_KEY = 'enbrioatlas:kimu-animo';
const STAY = 2450;
const EXAM_CHEER = 'Zorte on azterketan!!!';
const MADRID_DATE = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Madrid', dateStyle: 'short' });

/** Kimu hops out of the launcher on entry and returns after cheering. */
export function KimuCheer() {
  const [phase, setPhase] = useState<'off' | 'in' | 'home'>('off');
  const [message, setMessage] = useState('Animo!');
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.name === DEMO_NAME || location.pathname.startsWith('/dev')) return;
    const date = MADRID_DATE.format(new Date());
    const exam = date === '2026-12-12' || date === '2026-12-13';
    if (!exam) {
      try {
        if (sessionStorage.getItem(CHEER_KEY)) return;
      } catch {
        return;
      }
    }
    const html = document.documentElement;
    let obs: MutationObserver | null = null;
    let timer: number | undefined;
    // Once the page has settled (its first picture drawn, its scripts run): started while the page still
    // works, the animation stuttered, and on a long page each of its frames cost a re-composite.
    let idleId = 0;
    const show = (delay: number) => {
      timer = window.setTimeout(() => {
        const go = () => {
          timer = undefined;
          idleId = 0;
          if (busy() || document.hidden) return;
          obs?.disconnect();
          document.removeEventListener('visibilitychange', schedule);
          if (exam) setMessage(EXAM_CHEER);
          else {
            try {
              sessionStorage.setItem(CHEER_KEY, '1');
            } catch {}
          }
          setPhase('in');
        };
        idleId = window.requestIdleCallback?.(go, { timeout: 2500 }) ?? window.setTimeout(go, 300);
      }, delay);
    };
    // The opening plays only on the home page; wait for it to end so Kimu never covers it.
    const opening = () => !!document.querySelector('.intro') && html.dataset.intro !== 'seen';
    // Nor the first visit's film and guide (a dialog that opens a moment after the page): Kimu cheered over
    // the film and its frames stalled while both drew. It comes once the guide is closed.
    const welcoming = () => {
      if (document.querySelector('dialog[open]')) return true;
      try {
        return localStorage.getItem(WELCOME_SEEN) !== '1';
      } catch {
        return false;
      }
    };
    const busy = () => opening() || welcoming() || !!document.querySelector('.kimu-panel');
    const schedule = () => {
      if (timer === undefined && !document.hidden && !busy()) show(350);
    };
    obs = new MutationObserver(schedule);
    obs.observe(html, { attributes: true, attributeFilter: ['data-intro'] });
    obs.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['open'] });
    document.addEventListener('visibilitychange', schedule);
    if (!document.hidden && !busy()) show(600);
    return () => {
      obs?.disconnect();
      document.removeEventListener('visibilitychange', schedule);
      window.clearTimeout(timer);
      if (idleId) (window.cancelIdleCallback ?? window.clearTimeout)(idleId);
    };
  }, []);

  useLayoutEffect(() => {
    const el = box.current;
    if (!el || phase !== 'in') return;
    const rect = Array.from(document.querySelectorAll('.kimu-tool .kimu-face, .kimu-launch .kimu-face'))
      .map((node) => node.getBoundingClientRect())
      .find((r) => r.width && r.top >= 0 && r.bottom <= innerHeight);
    const x = rect ? rect.left + rect.width / 2 : innerWidth - 32;
    const y = rect ? rect.top + rect.height / 2 : innerHeight - 36;
    const top = y < innerHeight / 2;
    const left = Math.min(innerWidth - 57, Math.max(message === EXAM_CHEER ? 220 : 175, x - 36));
    const hero = document.querySelector('.scr-glass')?.getBoundingClientRect();
    const besideHero = hero && hero.top > 125 && hero.top < innerHeight - 60 && hero.bottom > 220;
    if (besideHero && innerWidth <= 560) el.dataset.compact = 'true';
    const centre = top ? y + 94 : besideHero
      ? innerWidth <= 560 ? hero.top - 57 : Math.min(innerHeight - 96, hero.bottom - 128)
      : y - 96;
    el.style.left = left + 'px';
    el.style.top = centre + 'px';
    el.style.setProperty('--kc-x', x - left + 'px');
    el.style.setProperty('--kc-y', y - centre + 'px');
    el.style.setProperty('--kc-k', String((rect?.width || 20) / el.offsetWidth));
  }, [message, phase]);

  useEffect(() => {
    if (phase === 'off') return;
    const home = () => setPhase('home');
    const hide = () => setPhase('off');
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') home(); };
    const stay = message === EXAM_CHEER ? 4000 : STAY;
    const t = window.setTimeout(phase === 'in' ? home : hide, phase === 'in' ? stay : 510);
    document.addEventListener('keydown', esc);
    document.addEventListener('pointerdown', home, true);
    window.addEventListener('scroll', hide, { passive: true });
    window.addEventListener('resize', hide);
    return () => {
      window.clearTimeout(t);
      document.removeEventListener('keydown', esc);
      document.removeEventListener('pointerdown', home, true);
      window.removeEventListener('scroll', hide);
      window.removeEventListener('resize', hide);
    };
  }, [message, phase]);

  if (phase === 'off') return null;
  return (
    <div ref={box} className={`kimu-cheer is-${phase}`} role="status" aria-live="polite">
      <span className="kimu-cheer-bubble" data-exam={message === EXAM_CHEER || undefined} aria-label={message}>
        {Array.from(message, (c, i) => <span aria-hidden key={i} style={{ '--i': i } as CSSProperties}>{c}</span>)}
      </span>
      <span className="kimu-cheer-face">
        <KimuFace mood="happy" size={98} still />
        <span className="kimu-burst" aria-hidden>
          {Array.from({ length: 10 }, (_, i) => <i key={i} style={{ '--i': i } as CSSProperties} />)}
        </span>
      </span>
    </div>
  );
}
