'use client';

import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import type { LiveSchemeDef, RecapBlock, RecapItem, SchemeNode, SchemeRecap, SchemeState } from '@/content/sim-scheme';
import { IconClose, IconExpand, IconTree } from '../icons';
import { SchemeMap } from './SchemeMap';
import styles from './scheme.module.css';

export const MAP_TAB = 'mapa';

/**
 * The board is a panel beside the picture, never over it: the 3D view shrinks into what is right of it
 * (Viewport makeRoom), so names hovered here still light on the model. Widths in px; the viewport caps
 * them at 62 % of its width. `wide` = the learner asked for the whole frame (the map, mostly).
 */
export const boardWidth = (tab: string) => (tab === MAP_TAB ? 640 : 470);

interface SchemeBoardProps {
  def: LiveSchemeDef;
  state: SchemeState;
  /** Recap id, or MAP_TAB for the whole-topic map. */
  tab: string;
  /** Recaps the learner has reached (later ones stay locked). */
  unlocked: SchemeRecap[];
  onTab: (id: string) => void;
  /** Opened by itself at the end of a big block: the main button goes on with the simulation. */
  autoPaused: boolean;
  onContinue: () => void;
  onClose: () => void;
  onJumpStage?: (stageId: string) => void;
  onJumpNode?: (n: SchemeNode) => void;
  onPickStructure?: (structureId: string) => void;
  onHoverStructure?: (structureId: string | null) => void;
  /** Node to ring when the map opens (the one the card was following). */
  mapFocus?: string | null;
  /** Over the whole picture instead of beside it. */
  wide: boolean;
  onWide: (wide: boolean) => void;
}

type Grade = 'ok' | 'miss';

/** The covered stations of a recap: every key adult end point and every bridge's result. */
const recallIds = (r: SchemeRecap) => {
  const ids: string[] = [];
  r.blocks.forEach((b, bi) => {
    b.chains?.forEach((c, ci) => c.steps.forEach((s, si) => s.key && ids.push(`${r.id}:${bi}:${ci}:${si}`)));
    b.bridges?.forEach((_, xi) => ids.push(`${r.id}:${bi}:x:${xi}`));
  });
  return ids;
};

export function SchemeBoard({ def, state, tab, unlocked, onTab, autoPaused, onContinue, onClose, onJumpStage, onJumpNode, onPickStructure, onHoverStructure, mapFocus, wide, onWide }: SchemeBoardProps) {
  const recap = tab === MAP_TAB ? null : unlocked.find((r) => r.id === tab) ?? def.recaps.find((r) => r.id === tab) ?? null;
  const [recall, setRecall] = useState(false);
  const [open, setOpen] = useState<Set<string>>(new Set());
  const [grades, setGrades] = useState<Record<string, Grade>>({});
  const [mapGhosts, setMapGhosts] = useState(false);
  const [mapRecall, setMapRecall] = useState(false);
  const [mapOpen, setMapOpen] = useState<Set<string>>(new Set());
  const [mapFocusId, setMapFocusId] = useState<string | null>(mapFocus ?? null);
  const rootRef = useRef<HTMLElement>(null);

  const ids = useMemo(() => (recap ? recallIds(recap) : []), [recap]);
  const covered = (id: string) => recall && !open.has(id);
  const reveal = (id: string) => setOpen((s) => new Set(s).add(id));
  const grade = (id: string, g: Grade) => setGrades((m) => ({ ...m, [id]: g }));
  // Marks are keyed by recap, so each tab keeps its own as left.
  const misses = ids.filter((id) => grades[id] === 'miss');
  const score = ids.filter((id) => grades[id] === 'ok').length;

  // Adult end points of the map (recall on the map covers them).
  const mapCovered = useMemo(() => {
    if (!mapRecall) return new Set<string>();
    const parents = new Set(def.nodes.map((n) => n.parentId).filter(Boolean));
    return new Set(def.nodes.filter((n) => state.visible.has(n.id) && n.kind === 'fate' && !parents.has(n.id) && !mapOpen.has(n.id)).map((n) => n.id));
  }, [def, state.visible, mapRecall, mapOpen]);

  const tabs = [...unlocked.map((r) => ({ id: r.id, label: r.short })), { id: MAP_TAB, label: 'Mapa osoa' }];
  const tabIdx = tabs.findIndex((t) => t.id === tab);

  const toggleRecall = () => {
    if (tab === MAP_TAB) {
      setMapRecall((v) => !v);
      setMapOpen(new Set());
      return;
    }
    setRecall((v) => !v);
    setOpen(new Set());
    setGrades({});
  };
  const retryMisses = () => {
    setOpen((s) => {
      const n = new Set(s);
      misses.forEach((id) => n.delete(id));
      return n;
    });
    setGrades((g) => Object.fromEntries(Object.entries(g).filter(([, v]) => v === 'ok')));
  };

  // Keys of their own, caught before the simulator's (Space and the arrows must not play or step it).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      const k = e.key;
      const handled = () => {
        e.preventDefault();
        e.stopImmediatePropagation();
      };
      if (k === 'Escape') {
        handled();
        onClose();
      } else if (k === 'Enter' && tag !== 'BUTTON' && tag !== 'A' && (e.target as HTMLElement | null)?.getAttribute('role') !== 'button') {
        handled();
        onContinue();
      } else if (k === ' ' && tag !== 'BUTTON' && (e.target as HTMLElement | null)?.getAttribute('role') !== 'button') {
        handled();
        if (recall && recap) {
          const next = ids.find((id) => !open.has(id));
          if (next) reveal(next);
          else onContinue();
        } else onContinue();
      } else if (k.toLowerCase() === 'r' && !e.ctrlKey && !e.metaKey) {
        handled();
        toggleRecall();
      } else if (k.toLowerCase() === 'f' && !e.ctrlKey && !e.metaKey) {
        handled();
        onWide(!wide);
      } else if (k === 'ArrowRight' || k === 'ArrowLeft') {
        handled();
        const t = tabs[Math.max(0, Math.min(tabs.length - 1, tabIdx + (k === 'ArrowRight' ? 1 : -1)))];
        if (t) onTab(t.id);
      } else {
        // Everything else stays inside the board.
        e.stopImmediatePropagation();
      }
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  });

  useEffect(() => {
    rootRef.current?.focus({ preventScroll: true });
  }, []);

  const station = (item: RecapItem, id: string, color: string, last: boolean) => {
    const isCovered = !!item.key && covered(id);
    const g = grades[id];
    const cls = [
      styles.stn,
      item.key ? styles.stnKey : '',
      item.gone ? styles.stnGone : '',
      item.ligament ? styles.stnLig : '',
      last ? styles.stnLast : '',
      isCovered ? styles.stnCovered : '',
      g === 'ok' ? styles.stnOk : g === 'miss' ? styles.stnMiss : '',
    ]
      .filter(Boolean)
      .join(' ');
    const act = () => {
      if (isCovered) return reveal(id);
      if (item.structureId && onPickStructure) return onPickStructure(item.structureId);
      if (item.stageId && onJumpStage) return onJumpStage(item.stageId);
    };
    const clickable = isCovered || !!(item.structureId && onPickStructure) || !!(item.stageId && onJumpStage);
    const inner = isCovered ? (
      <>
        <span className={styles.stnLabel}>?</span>
        <span className={styles.stnDetail}>sakatu · Zuriune</span>
      </>
    ) : (
      <>
        <span className={styles.stnLabel}>
          {item.gone ? '× ' : ''}
          {item.label}
        </span>
        {item.detail && <span className={styles.stnDetail}>{item.detail}</span>}
      </>
    );
    return (
      <span key={id} className={styles.stnWrap} style={{ '--c': color } as CSSProperties}>
        {clickable ? (
          <button
            type="button"
            className={cls}
            onClick={act}
            onMouseEnter={() => !isCovered && onHoverStructure?.(item.structureId ?? null)}
            onMouseLeave={() => onHoverStructure?.(null)}
            title={isCovered ? 'Pentsatu lehenik, gero sakatu' : item.structureId ? 'Ireki egituraren fitxa' : 'Ikusi simulazioan nola sortzen den'}
          >
            {inner}
          </button>
        ) : (
          <span className={cls}>{inner}</span>
        )}
        {recall && item.key && open.has(id) && !g && (
          <span className={styles.gradeBtns}>
            <button type="button" onClick={() => grade(id, 'ok')} aria-label="Banekien" title="Banekien">
              ✓
            </button>
            <button type="button" onClick={() => grade(id, 'miss')} aria-label="Ez nekien" title="Ez nekien">
              ✗
            </button>
          </span>
        )}
      </span>
    );
  };

  const blockEl = (b: RecapBlock, bi: number) => (
    <article key={b.title} className={`${styles.block}${b.bridges ? ` ${styles.blockWide}` : ''}`} style={{ '--c': b.color } as CSSProperties}>
      <header className={styles.blockHead}>
        <div>
          <h3>{b.title}</h3>
          {b.subtitle && <p>{b.subtitle}</p>}
        </div>
        {b.stageId && onJumpStage && (
          <button type="button" className={styles.replay} onClick={() => onJumpStage(b.stageId!)} title="Berriro ikusi simulazioan">
            ↺ Ikusi
          </button>
        )}
      </header>

      {b.bridges && (
        <div className={styles.bridges}>
          <div className={styles.bridgeSides} aria-hidden>
            <span>Enbrioiaren ESKUINA</span>
            <span>erdiko lerroa</span>
            <span>Enbrioiaren EZKERRA</span>
          </div>
          {b.bridges.map((x, xi) => {
            const id = `${recap!.id}:${bi}:x:${xi}`;
            const isCovered = covered(id);
            const g = grades[id];
            return (
              <div key={x.level} className={`${styles.bridge}${g === 'ok' ? ` ${styles.stnOk}` : g === 'miss' ? ` ${styles.stnMiss}` : ''}`}>
                <span className={styles.bLevel}>{x.level}</span>
                <span className={styles.bInto}>{x.into}</span>
                <button
                  type="button"
                  className={`${styles.bArrow}${isCovered ? ` ${styles.bCovered}` : ''}`}
                  onClick={() => (isCovered ? reveal(id) : x.structureId && onPickStructure ? onPickStructure(x.structureId) : x.stageId && onJumpStage?.(x.stageId))}
                  onMouseEnter={() => !isCovered && onHoverStructure?.(x.structureId ?? null)}
                  onMouseLeave={() => onHoverStructure?.(null)}
                >
                  <svg viewBox="0 0 200 14" preserveAspectRatio="none" aria-hidden>
                    <path d="M196 7 H6 M14 1.5 L5 7 L14 12.5" />
                  </svg>
                  <span>{isCovered ? '? zer bihurtzen da' : x.becomes}</span>
                </button>
                <span className={styles.bPair}>{x.pair}</span>
                {recall && open.has(id) && !g && (
                  <span className={styles.gradeBtns}>
                    <button type="button" onClick={() => grade(id, 'ok')} aria-label="Banekien">
                      ✓
                    </button>
                    <button type="button" onClick={() => grade(id, 'miss')} aria-label="Ez nekien">
                      ✗
                    </button>
                  </span>
                )}
              </div>
            );
          })}
        </div>
      )}

      {b.assembly && (() => {
        const a = def.assemblies?.find((x) => x.id === b.assembly);
        if (!a) return null;
        return (
          <div className={styles.stack} aria-label={`${a.label}: ${a.sub ?? ''}`}>
            <span className={styles.stackName}>{a.label}</span>
            <span className={styles.stackBar}>
              {a.parts.map((p) => {
                const src = def.nodes.find((n) => n.id === p.node)!;
                const g = def.groups.find((x) => x.id === src.group)!;
                return (
                  <span key={p.node} className={styles.stackSeg} style={{ '--c': g.color } as CSSProperties} onMouseEnter={() => onHoverStructure?.(p.structureId ?? null)} onMouseLeave={() => onHoverStructure?.(null)}>
                    <b>{p.label}</b>
                    <em>{recall ? '' : g.short}</em>
                  </span>
                );
              })}
            </span>
          </div>
        );
      })()}

      {b.chains && (
        <div className={styles.lines}>
          {b.chains.map((c, ci) => (
            <div key={ci} className={styles.line} style={{ '--c': b.color } as CSSProperties}>
              {c.steps.map((s, si) => station(s, `${recap!.id}:${bi}:${ci}:${si}`, b.color, si === c.steps.length - 1))}
            </div>
          ))}
        </div>
      )}
    </article>
  );

  return (
      <section
        className={`${styles.board}${wide ? ` ${styles.boardWide}` : ''}`}
        style={{ '--board-w': `${boardWidth(tab)}px` } as CSSProperties}
        ref={rootRef}
        tabIndex={-1}
        role="dialog"
        aria-label={recap?.title ?? 'Mapa osoa'}
      >
        <header className={styles.boardHead}>
          <div className={styles.boardHeadText}>
            <span className={styles.kicker}>
              <IconTree size={13} />
              {recap ? recap.kicker : 'Mapa osoa'}
              {autoPaused && <span className={styles.pauseTag}>simulazioa geldituta</span>}
            </span>
            <h2>{recap ? recap.title : `${def.title}: jatorritik heldura`}</h2>
            <p>{recap ? recap.subtitle : 'Ezkerrean jatorria, eskuinean helduko zaina. Lerro lodiak: nondik sortzen den. Gezi meheak: nora isurtzen den. × desagertzen da.'}</p>
          </div>
          <span className={styles.boardHeadBtns}>
            <button type="button" className={`icon-btn${wide ? ' is-on' : ''}`} onClick={() => onWide(!wide)} aria-pressed={wide} aria-label={wide ? 'Simulazioaren ondoan' : 'Irudi osoan'} title={wide ? 'Simulazioaren ondoan (F)' : 'Handitu irudi osoan (F)'}>
              <IconExpand size={15} />
            </button>
            <button type="button" className="icon-btn" onClick={onClose} aria-label="Itxi arbela" title="Itxi (Esc)">
              <IconClose size={16} />
            </button>
          </span>
        </header>

        <nav className={styles.tabs} aria-label="Arbelak">
          {tabs.map((t, i) => (
            <button key={t.id} type="button" className={`${styles.tab}${t.id === tab ? ` ${styles.tabOn}` : ''}`} onClick={() => onTab(t.id)} aria-current={t.id === tab}>
              {t.id === MAP_TAB ? '◫' : i + 1}
              <span>{t.label}</span>
            </button>
          ))}
          {def.recaps.length > unlocked.length && <span className={styles.tabLocked}>+{def.recaps.length - unlocked.length} aurrerago</span>}
          <span className={styles.tabsSpacer} />
          <button type="button" className={`${styles.recallBtn}${(tab === MAP_TAB ? mapRecall : recall) ? ` ${styles.recallOn}` : ''}`} onClick={toggleRecall} aria-pressed={tab === MAP_TAB ? mapRecall : recall} title="Helmugak estali eta zuk gogoratu (R)">
            {(tab === MAP_TAB ? mapRecall : recall) ? 'Erakutsi dena' : 'Estali eta probatu'}
            <kbd>R</kbd>
          </button>
        </nav>

        {recap ? (
          <>
            {recall && (
              <div className={styles.recallBar} role="status">
                <span>
                  Pentsatu lehenik, gero sakatu <b>?</b> (edo Zuriune). Esan zintzoki: ✓ banekien / ✗ ez.
                </span>
                <span className={styles.recallScore}>
                  {score}/{ids.length}
                  {misses.length > 0 && (
                    <button type="button" onClick={retryMisses}>
                      Errepikatu hutsak ({misses.length})
                    </button>
                  )}
                </span>
              </div>
            )}
            <div className={styles.boardGrid}>{recap.blocks.map(blockEl)}</div>
            <footer className={styles.boardFoot}>
              <div className={styles.takeaways}>
                <p>Gogoratu beharrekoa</p>
                <ul>
                  {recap.takeaways.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            </footer>
          </>
        ) : (
          <div className={styles.mapWrap}>
            <div className={styles.mapTools}>
              <label>
                <input type="checkbox" checked={mapGhosts} onChange={(e) => setMapGhosts(e.target.checked)} /> Erakutsi aurrerago datozenak («?»)
              </label>
              <span className={styles.mapLegend}>
                <i className={styles.lgTree} /> sortzen da <i className={styles.lgJoin} /> isurtzen da <b>⇄</b> anastomosia <b>×</b> desagertzen da <i className={styles.lgLig} /> lotailua
              </span>
            </div>
            <div className={styles.mapScroll}>
              <SchemeMap
                def={def}
                show={state.visible}
                ghosts={mapGhosts}
                lateShown={state.lateShown}
                active={state.active}
                focus={mapFocusId}
                covered={mapCovered}
                onReveal={(id) => setMapOpen((s) => new Set(s).add(id))}
                onHoverNode={(n) => {
                  setMapFocusId(n?.id ?? mapFocus ?? null);
                  onHoverStructure?.(n?.structureId ?? null);
                }}
                onNode={(n) => onJumpNode?.(n)}
                drawAll
              />
            </div>
          </div>
        )}

        <div className={styles.boardActions}>
          <span className={styles.keysHint}>
            <kbd>←</kbd>
            <kbd>→</kbd> arbelak · <kbd>R</kbd> estali · <kbd>F</kbd> handitu · <kbd>Esc</kbd> itxi
          </span>
          <button type="button" className="btn primary" onClick={onContinue}>
            {autoPaused ? 'Jarraitu simulazioarekin →' : 'Itxi arbela'}
          </button>
        </div>
      </section>
  );
}
