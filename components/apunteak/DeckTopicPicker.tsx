'use client';

import Link from 'next/link';
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import { deckOf } from '@/content/apunteak';
import { weeks } from '@/content/registry-lite';
import { LAST_TOPIC_NO, taldeaOf, topicNo } from '@/content/topic-no';
import { IconChevron } from '@/components/shell/icons';
import { Ring } from '@/components/shell/Ring';
import { hueStyle } from '@/components/shell/topicHue';
import { useGradesOf } from './grades';

const topics = weeks.map(({ week, title, stages }) => {
  const deck = deckOf(week);
  return { week, title: deck?.title ?? title, slides: deck?.items.filter(i => i.kind === 'slide') ?? stages };
}).sort((a, b) => topicNo(a.week) - topicNo(b.week));
const ids = topics.map(t => t.week);

/**
 * The slides' topic picker: the same key and sheet as the simulator's (number in the topic's colour,
 * name, ▾), listing the topics that have slides with how many of their slides are marked «Badakit».
 */
export function DeckTopicPicker({ week }: { week: number }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const grades = useGradesOf(ids);
  const deck = topics.find(t => t.week === week);

  useEffect(() => {
    if (!open) return;
    sheet.current?.querySelector<HTMLElement>('[aria-current="page"]')?.focus();
    const away = (e: PointerEvent) => !root.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener('pointerdown', away);
    return () => document.removeEventListener('pointerdown', away);
  }, [open]);

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    // The deck's arrows turn slides: while the sheet is open they move between topics instead.
    if (e.key === 'Escape') {
      setOpen(false);
      btn.current?.focus();
    }
    const items = Array.from(sheet.current?.querySelectorAll<HTMLElement>('.tsw-item') ?? []);
    const at = items.indexOf(document.activeElement as HTMLElement);
    const step = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0;
    if (step) {
      e.preventDefault();
      items[Math.min(items.length - 1, Math.max(0, (at < 0 ? 0 : at) + step))]?.focus();
    }
    if (e.key !== 'Tab') e.stopPropagation();
  };

  return (
    <div className={`tsw${open ? ' is-open' : ''}`} ref={root} style={hueStyle(week)}>
      <button
        ref={btn}
        type="button"
        className="tsw-btn"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label={`Gaia: ${topicNo(week)}. ${deck?.title ?? ''}. Beste gai bat aukeratu`}
        title="Beste gai bat"
      >
        <span className="tsw-n">{topicNo(week)}</span>
        <span className="tsw-t">{deck?.title}</span>
        <IconChevron size={14} className="tsw-caret" />
      </button>
      {open && (
        <div className="tsw-sheet" ref={sheet} role="dialog" aria-label="Apunte bisualak: gaiak" onKeyDown={onKey}>
          <div className="tsw-head">
            <div>
              <b className="tsw-title">Apunte bisualak</b>
              <span className="tsw-sub">{LAST_TOPIC_NO} gai · 19. eta 20. gaietan, aukeratu zure taldea</span>
            </div>
          </div>
          <nav aria-label="Gaiak" className="tsw-groups">
            <section className="tsw-group">
              <ol className="tsw-grid" style={{ '--rows': Math.ceil(topics.length / 2) } as CSSProperties}>
                {topics.map(({ week: w, title, slides }) => {
                  const known = slides.filter((s) => grades[w]?.[s.id] === 'bai').length;
                  const on = w === week;
                  return (
                    <li key={w}>
                      <Link
                        href={`/apunteak/${w}`}
                        prefetch={false}
                        style={hueStyle(w)}
                        className={`tsw-item${on ? ' is-on' : ''}${known === slides.length && known > 0 ? ' is-done' : ''}`}
                        aria-current={on ? 'page' : undefined}
                        onClick={() => setOpen(false)}
                      >
                        <span className="tsw-item-n">{topicNo(w)}</span>
                        <span className="tsw-item-body">
                          <b>{title}</b>
                          <span className="tsw-item-meta">
                            {taldeaOf(w) && `${taldeaOf(w)}. taldea · `}
                            {on ? <em className="is-here">Hemen zaude</em> : `${slides.length} diapositiba`}
                          </span>
                        </span>
                        <span className="tsw-item-prog" title={`${known}/${slides.length} «Badakit»`}>
                          {known > 0 && known < slides.length && (
                            <small>
                              {known}/{slides.length}
                            </small>
                          )}
                          <Ring part={slides.length ? known / slides.length : 0} />
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ol>
            </section>
          </nav>
        </div>
      )}
    </div>
  );
}
