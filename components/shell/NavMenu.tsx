'use client';

import Link from 'next/link';
import { useEffect, useLayoutEffect, useRef, useState, type ComponentProps } from 'react';
import { openKimu } from '@/components/kimu/store';
import { weeks } from '@/content/registry-lite';
import { resumeHref, useLastPlace } from './progress';

export type StudySection = 'ikasgela' | 'apunteak' | 'azkar' | 'fitxak' | 'belortzioak' | 'irudiak' | 'eskema' | 'lehentasunak' | 'nireirudiak' | 'eratorriak' | 'egiturak' | 'analisia' | 'hamabost' | 'irudigakoak' | 'pistak' | 'transkripzioak' | 'azterketa-pistak';

/** The study pages, all under one «Ikasgela» entry of the site bar (the structures' atlas sits under the images). */
/** `pick`: the recommended way in (marked); `small`: one quiet line, its note on hover. */
const ITEMS: { id: StudySection; href: string; label: string; note: string; sub?: boolean; pick?: boolean; small?: boolean }[] = [
  { id: 'ikasgela', href: '/ikasgela', label: 'Ikasgelak', note: 'gai bakoitzaren mapa, taulak eta fitxak' },
  { id: 'apunteak', href: '/apunteak', label: 'Apunte bisualak', note: '22 gai, urratsez urrats ikasteko eta irudiekin praktikatzeko' },
  { id: 'eratorriak', href: '/eratorriak', label: 'Eratorriak', note: 'nondik datoz, zer bihurtzen dira' },
  { id: 'analisia', href: '/azterketa', label: 'Azterketa', note: 'zer ikasi lehenik · testak, irudiak eta zuhaitzak' },
  { id: 'azterketa-pistak', href: '/azterketa?atala=azterketa-pistak', label: 'Azterketako pistak + irudiak', note: 'irakaslearen hitzak eta dagokien irudia batera', sub: true },
  { id: 'transkripzioak', href: '/azterketa?atala=transkripzioak', label: 'Transkripzioak', note: '26 klase · azalpenak eta irudiak minutuz minutu', sub: true },
  { id: 'pistak', href: '/azterketa?atala=pistak', label: 'Lehentasunezko geziak', note: 'gai bakoitzeko egitura nagusiak praktikatu', sub: true },
  { id: 'hamabost', href: '/azterketa?atala=15min', label: 'Apunteak · 15 min', note: 'gaia zortzi urratsetan errepasatu', sub: true },
  { id: 'irudigakoak', href: '/azterketa?atala=irudiak', label: 'Irudi nagusiak', note: 'azterketarako irudi eta gezi hautatuak', sub: true },
  { id: 'azkar', href: '/irudiak/azkar', label: 'Saio azkarra', note: 'irudiak eta Belortzioak nahasian, izenez izen' },
  { id: 'belortzioak', href: '/belortzioak', label: 'Belortzioak', note: 'gezia → izena' },
  { id: 'irudiak', href: '/irudiak', label: 'Irudiak', note: 'PDFetako irudiak, izenak estalita: markatu eta errepasatu', pick: true },
  { id: 'nireirudiak', href: '/irudiak/aurrerapena', label: 'Nire irudiak', note: 'zer dakizun, gaika; ahulenak eta gerorakoak', sub: true },
  { id: 'lehentasunak', href: '/irudiak/lehentasunak', label: 'Irudiak lehentasunez', note: 'irudi guztiak, lehentasun handienetik (15. gaitik)', sub: true, small: true },
  { id: 'eskema', href: '/irudiak/gaia/15', label: 'Irudi-eskema', note: 'apunteak + irudiak batera (15. gaitik)', sub: true, small: true },
  { id: 'egiturak', href: '/egiturak', label: 'Egiturak', note: 'egitura guztien atlasa', sub: true, small: true },
  { id: 'fitxak', href: '/fitxak', label: 'Fitxak', note: 'irudiak zenbakiekin' },
];

/** A way into the simulator from any page: back to where the student left off, or the first topic on a first visit. */
export function SimLink({ fallback, children, ...rest }: Omit<ComponentProps<typeof Link>, 'href'> & { fallback: string }) {
  const last = useLastPlace();
  const w = last ? weeks.find((x) => x.week === last.week) : undefined;
  return (
    <Link href={w && last ? resumeHref(w.week, w.stages, last) : fallback} {...rest}>
      {children}
    </Link>
  );
}

/** One «Ikasgela ▾» key in the site bar instead of six links; it says when the page you are on is one of them. */
export function StudyMenu({ current, examTopic }: { current?: string; examTopic?:number }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const panel = menu.current;
    if (!open || !panel || !box.current) return;
    const trigger = box.current;
    const view = window.visualViewport;
    const fit = () => {
      const bounds = trigger.getBoundingClientRect();
      const mobile = window.matchMedia('(max-width: 820px)').matches;
      const top = mobile ? 60 : bounds.bottom + 12;
      const bottom = view ? view.height + view.offsetTop : window.innerHeight;
      panel.style.maxHeight = Math.max(0, bottom - top - 16) + 'px';
      const right = Math.max(-12, bounds.right - document.documentElement.clientWidth + 10);
      panel.style.right = mobile ? '' : Math.min(right, bounds.right - panel.offsetWidth - 10) + 'px';
    };
    fit();
    window.addEventListener('resize', fit);
    window.addEventListener('scroll', fit, {passive:true});
    view?.addEventListener('resize', fit);
    return () => {
      window.removeEventListener('resize', fit);
      window.removeEventListener('scroll', fit);
      view?.removeEventListener('resize', fit);
    };
  }, [open]);
  const at = ITEMS.find((i) => i.id === current);
  const here = !!at;
  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => {
      if (box.current && !box.current.contains(e.target as Node)) setOpen(false);
    };
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('pointerdown', away);
    document.addEventListener('keydown', esc);
    return () => {
      document.removeEventListener('pointerdown', away);
      document.removeEventListener('keydown', esc);
    };
  }, [open]);
  return (
    <div className="nav-menu" ref={box}>
      <button type="button" className="nav-menu-key" data-tour="ikasgela" aria-expanded={open} aria-haspopup="menu" aria-current={here ? 'page' : undefined} onClick={() => setOpen((v) => !v)}>
        Ikasgela
        {/* Which of the study pages this is, said in the bar itself (wide screens: flow.css). */}
        {at && at.id !== 'ikasgela' && <em className="nav-menu-here">{at.label}</em>} <span aria-hidden>{open ? '▴' : '▾'}</span>
      </button>
      {open && (
        <div className="nav-menu-panel" role="menu" ref={menu}>
          {/* On a phone the bar keeps only this menu: the site links and the simulator come first here. */}
          <SimLink role="menuitem" fallback="/astea/1" className="nav-menu-phone is-go" onClick={() => setOpen(false)}>
            <b>Ireki simulagailua</b>
            <small>etapak, urratsak eta egiturak</small>
          </SimLink>
          <Link role="menuitem" href="/kronologia" className="nav-menu-phone" aria-current={current === 'kronologia' ? 'page' : undefined} onClick={() => setOpen(false)}>
            <b>Kronologia</b>
            <small>zer dago egun bakoitzean?</small>
          </Link>
          <Link role="menuitem" href="/#gaiak" className="nav-menu-phone" onClick={() => setOpen(false)}>
            <b>Gaiak</b>
            <small>gai guztiak, garapenaren ordenan</small>
          </Link>
          <Link role="menuitem" href="/berriak" className="nav-menu-phone" onClick={() => setOpen(false)}>
            <b>Berriak</b>
            <small>zer dago berri</small>
          </Link>
          <hr className="nav-menu-phone" />
          <a role="menuitem" href="/med1-anatomia/index.html" className="nav-menu-course" onClick={() => setOpen(false)}>
            <b>Giza Anatomia I</b>
            <small>22 gai, fitxak, irudiak eta aurreko azterketak</small>
          </a>
          {ITEMS.map((i) => (
            <Link
              key={i.id}
              role="menuitem"
              href={examTopic&&i.id!=='azterketa-pistak'&&i.href.startsWith('/azterketa')?i.href+(i.href.includes('?')?'&':'?')+'multzoa=gaia-'+examTopic:i.href}
              className={[i.id === 'analisia' && 'nav-menu-course', i.sub && 'is-sub', i.small && 'is-small', i.pick && 'is-pick'].filter(Boolean).join(' ') || undefined}
              title={i.small ? i.note : undefined}
              aria-current={i.id === current ? 'page' : undefined}
              onClick={() => setOpen(false)}
            >
              <b>
                {i.label}
                {i.pick && <span className="nav-menu-pick">gomendatua</span>}
              </b>
              {!i.small && <small>{i.note}</small>}
            </Link>
          ))}
          <hr />
          <Link role="menuitem" href="/aurrerapena" aria-current={current === 'aurrerapena' ? 'page' : undefined} onClick={() => setOpen(false)}>
            <b>Aurrerapena</b>
            <small>zure maila, bolada eta lorpenak</small>
          </Link>
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setOpen(false);
              openKimu();
            }}
          >
            <b>Galdetu Kimuri</b>
            <small>galdetu edozer; azalpenera eramango zaitu · K</small>
          </button>
        </div>
      )}
    </div>
  );
}
