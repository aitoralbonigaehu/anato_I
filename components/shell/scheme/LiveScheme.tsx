'use client';

import { useMemo, useState, type CSSProperties } from 'react';
import {
  assembliesOfNode,
  assemblyForStructure,
  bestNodeFor,
  inflowOf,
  lineageOf,
  nodeMap,
  type LiveSchemeDef,
  type SchemeNode,
  type SchemeState,
} from '@/content/sim-scheme';
import { IconTree } from '../icons';
import styles from './scheme.module.css';

export interface LiveSchemeProps {
  def: LiveSchemeDef;
  state: SchemeState;
  /** Structure under the pointer in the scene or the text (follows it here too). */
  hovered: string | null;
  /** Structure whose card is open. */
  selected: string | null;
  collapsed: boolean;
  onCollapse: (v: boolean) => void;
  unlockedBoards: number;
  onHover?: (structureId: string | null) => void;
  onPick?: (structureId: string) => void;
  onJump?: (stage: string, beat: number) => void;
  onOpenMap?: (focus: string | null) => void;
  onOpenBoard?: () => void;
}

const MARK: Record<SchemeNode['kind'], string> = { origin: '', step: '', anastomosis: '⇄', fate: '', gone: '×', shunt: '⇢' };

/**
 * "Haria": the corner card of Eskema mode. It follows one structure at a time (the one the step names,
 * or the one under the pointer) and always shows where it came from (origin at the top, the line drawn
 * in its origin's colour), what it turns into, what drains into it and what else the same origin made.
 */
export function LiveScheme({ def, state, hovered, selected, collapsed, onCollapse, unlockedBoards, onHover, onPick, onJump, onOpenMap, onOpenBoard }: LiveSchemeProps) {
  const byId = useMemo(() => nodeMap(def), [def]);
  // A node the learner chose in the card; dropped when the step changes.
  const [pin, setPin] = useState<{ id: string; at: number } | null>(null);
  const pinned = pin && pin.at === state.now ? pin.id : null;

  const fromPointer = useMemo(() => {
    const id = hovered ?? selected;
    if (!id) return null;
    return bestNodeFor(def, id, state);
  }, [def, hovered, selected, state]);
  const pointerAssembly = useMemo(() => {
    const id = hovered ?? selected;
    return id ? assemblyForStructure(def, id) : null;
  }, [def, hovered, selected]);

  const stepNode = useMemo(() => {
    const depth = (id: string) => lineageOf(byId, id).length;
    const pickDeepest = (ids: Iterable<string>) => [...ids].sort((a, b) => depth(b) - depth(a))[0];
    return pickDeepest(state.lateFresh) ?? pickDeepest(state.fresh) ?? pickDeepest(state.active) ?? state.latest;
  }, [byId, state]);

  const focusId = pinned ?? fromPointer?.id ?? stepNode;
  const focus = focusId ? byId.get(focusId) ?? null : null;
  const mode: 'pin' | 'pointer' | 'step' = pinned ? 'pin' : fromPointer ? 'pointer' : 'step';
  const group = focus ? def.groups.find((g) => g.id === focus.group) : undefined;
  const trail = useMemo(() => (focus ? lineageOf(byId, focus.id) : []), [byId, focus]);
  const assembly = (focus && assembliesOfNode(def, focus.id)[0]) ?? (mode === 'pointer' ? pointerAssembly : null);

  const others = useMemo(() => {
    if (!focus) return [];
    const inTrail = new Set(trail.map((n) => n.id));
    return def.nodes.filter((n) => n.group === focus.group && state.visible.has(n.id) && !inTrail.has(n.id));
  }, [def, focus, trail, state.visible]);
  const coming = focus ? def.nodes.filter((n) => n.group === focus.group && !state.visible.has(n.id)).length : 0;
  const alsoNow = [...state.active].filter((id) => id !== focusId && byId.get(id)?.group !== focus?.group).map((id) => byId.get(id)!);
  const drainsTo = (focus?.joins ?? []).filter((j) => state.visible.has(j.to)).map((j) => ({ j, n: byId.get(j.to)! }));
  const drainsIn = focus ? inflowOf(def, focus.id, state.visible) : [];
  const lateOn = !!focus?.late && state.lateShown.has(focus.id);

  const choose = (n: SchemeNode) => setPin({ id: n.id, at: state.now });
  const hoverNode = (n: SchemeNode | null) => onHover?.(n?.structureId ?? null);

  if (collapsed) {
    return (
      <button type="button" className={styles.pill} onClick={() => onCollapse(false)} aria-label="Ireki eskema (haria)" title="Ireki eskema · E">
        <IconTree size={14} />
        <span>Eskema</span>
        {focus && (
          <span className={styles.pillNow} style={{ '--c': group?.color } as CSSProperties}>
            <i aria-hidden />
            {focus.late && lateOn ? focus.late.label : focus.label}
          </span>
        )}
      </button>
    );
  }

  const chip = (n: SchemeNode, extra = '') => {
    const g = def.groups.find((x) => x.id === n.group);
    return (
      <button
        key={n.id}
        type="button"
        className={`${styles.chip}${n.kind === 'gone' ? ` ${styles.chipGone}` : ''}${extra ? ` ${extra}` : ''}`}
        style={{ '--c': g?.color } as CSSProperties}
        onClick={() => choose(n)}
        onMouseEnter={() => hoverNode(n)}
        onMouseLeave={() => hoverNode(null)}
        title={n.sub ? `${n.label} — ${n.sub}` : n.label}
      >
        <i aria-hidden />
        {MARK[n.kind] && <b aria-hidden>{MARK[n.kind]}</b>}
        {n.late && state.lateShown.has(n.id) ? `${n.label} → ${n.late.label}` : n.label}
      </button>
    );
  };

  return (
    <aside className={styles.dock} aria-label="Eskema zuzenean: egituraren jatorria" onMouseLeave={() => onHover?.(null)}>
      <header className={styles.dockHead}>
        <span className={styles.dockTitle}>
          <IconTree size={14} />
          Haria
        </span>
        <span className={styles.groupDots} role="group" aria-label="Jatorriak">
          {def.groups.map((g) => {
            const on = state.groups.has(g.id);
            const latest = on ? [...def.nodes].reverse().find((n) => n.group === g.id && state.visible.has(n.id)) : undefined;
            return (
              <button
                key={g.id}
                type="button"
                disabled={!latest}
                className={`${styles.gDot}${on ? ` ${styles.gDotOn}` : ''}${focus?.group === g.id ? ` ${styles.gDotCur}` : ''}`}
                style={{ '--c': g.color } as CSSProperties}
                onClick={() => latest && choose(latest)}
                title={on ? `${g.title}${g.originNote ? ` · ${g.originNote}` : ''}` : `${g.title}: aurrerago`}
                aria-label={g.title}
              />
            );
          })}
        </span>
        <span className={styles.dockActions}>
          {onOpenMap && (
            <button type="button" className={styles.dockBtn} onClick={() => onOpenMap(focusId)} title="Mapa osoa: jatorri guztiak eta helduak (M)">
              Mapa
            </button>
          )}
          {onOpenBoard && unlockedBoards > 0 && (
            <button type="button" className={`${styles.dockBtn} ${styles.dockBtnWarm}`} onClick={onOpenBoard} title="Arbela: laburpen bisualak (B)">
              Arbela <span className={styles.dockCount}>{unlockedBoards}</span>
            </button>
          )}
          <button type="button" className={styles.dockBtn} onClick={() => onCollapse(true)} aria-label="Tolestu eskema" title="Tolestu · E">
            −
          </button>
        </span>
      </header>

      {state.ruleShown && def.rule && (
        <p className={styles.rule}>
          <span className={styles.ruleArrow} aria-hidden>
            <em>ezk</em>
            <svg viewBox="0 0 34 10" width="34" height="10">
              <path d="M32 5 H3 M8 1 L3 5 L8 9" />
            </svg>
            <em>esk</em>
          </span>
          {def.rule.text.replace(/^Arau nagusia:\s*/, '')}
        </p>
      )}

      {!focus ? (
        <p className={styles.empty}>Aurrera egin ahala, zain bakoitzaren jatorria eta bihurtzen dena hemen marraztuko dira.</p>
      ) : (
        <div className={styles.dockBody} style={{ '--c': group?.color } as CSSProperties}>
          <div className={styles.originLine}>
            <span className={styles.originName}>{group?.title}</span>
            {group?.originNote && <span className={styles.originNote}>{group.originNote}</span>}
            {mode !== 'step' && (
              <button type="button" className={styles.backToStep} onClick={() => setPin(null)} title="Itzuli urratsak aipatzen duenera">
                {mode === 'pointer' ? 'seinalatua' : 'aukeratua'} · ↩ urratsa
              </button>
            )}
          </div>

          <ol className={styles.trail}>
            {trail.map((n, i) => {
              const isFocus = n.id === focusId;
              const fresh = isFocus && (state.fresh.has(n.id) || state.lateFresh.has(n.id));
              return (
                <li
                  key={n.id}
                  className={[styles.station, styles[`s_${n.kind}`], isFocus ? styles.stationFocus : '', i === 0 ? styles.stationFirst : ''].filter(Boolean).join(' ')}
                  onMouseEnter={() => hoverNode(n)}
                  onMouseLeave={() => hoverNode(null)}
                >
                  <span className={styles.stDot} aria-hidden>
                    {MARK[n.kind]}
                  </span>
                  <span className={styles.stText}>
                    <button
                      type="button"
                      className={styles.stLabel}
                      onClick={() => (n.structureId && onPick ? onPick(n.structureId) : choose(n))}
                      title={n.structureId ? 'Ireki egituraren fitxa' : undefined}
                    >
                      {n.label}
                    </button>
                    {fresh && <span className={styles.newTag}>{state.lateFresh.has(n.id) ? 'aldaketa' : 'berria'}</span>}
                    {(isFocus || i === 0) && n.sub && <span className={styles.stSub}>{n.sub}</span>}
                  </span>
                  {onJump && (
                    <button type="button" className={styles.stJump} onClick={() => onJump(n.at.stage, n.at.beat)} title="Ikusi nola sortzen den" aria-label={`Ikusi nola sortzen den: ${n.label}`}>
                      ↺
                    </button>
                  )}
                </li>
              );
            })}
            {lateOn && focus.late && (
              <li key={`${focus.id}-late`} className={`${styles.station} ${styles.stationLate}${focus.late.gone ? ` ${styles.stationLig}` : ''}`}>
                <span className={styles.stDot} aria-hidden />
                <span className={styles.stText}>
                  <span className={styles.stLabelStatic}>{focus.late.label}</span>
                  {state.lateFresh.has(focus.id) && <span className={styles.newTag}>{focus.late.gone ? 'itxi da' : 'bihurtu da'}</span>}
                  {focus.late.sub && <span className={styles.stSub}>{focus.late.sub}</span>}
                </span>
                {onJump && (
                  <button type="button" className={styles.stJump} onClick={() => onJump(focus.late!.at.stage, focus.late!.at.beat)} title="Ikusi aldaketa" aria-label="Ikusi aldaketa">
                    ↺
                  </button>
                )}
              </li>
            )}
          </ol>

          {(drainsIn.length > 0 || drainsTo.length > 0) && (
            <div className={styles.flows}>
              {drainsIn.length > 0 && (
                <p className={styles.flowRow}>
                  <span className={styles.flowK}>Hona isurtzen dira</span>
                  {drainsIn.map((n) => chip(n))}
                </p>
              )}
              {drainsTo.length > 0 && (
                <p className={styles.flowRow}>
                  <span className={styles.flowK}>Isurtzen da</span>
                  {drainsTo.map(({ n }) => chip(n))}
                </p>
              )}
            </div>
          )}

          {assembly && (
            <div className={styles.miniSpine} onMouseEnter={() => onHover?.(assembly.structureId ?? null)}>
              <span className={styles.miniSpineName}>
                {assembly.label}
                {assembly.sub && <em>{assembly.sub}</em>}
              </span>
              <span className={styles.miniSegs}>
                {assembly.parts.map((p) => {
                  const src = byId.get(p.node)!;
                  const formed = state.visible.has(p.node);
                  const g = def.groups.find((x) => x.id === src.group);
                  return (
                    <button
                      key={p.node}
                      type="button"
                      disabled={!formed}
                      className={`${styles.miniSeg}${formed ? '' : ` ${styles.miniSegEmpty}`}${p.node === focusId ? ` ${styles.miniSegCur}` : ''}`}
                      style={{ '--c': g?.color } as CSSProperties}
                      onClick={() => formed && choose(src)}
                      title={formed ? `${p.label} ← ${g?.title}` : 'Aurrerago ikusiko duzu'}
                    >
                      <i aria-hidden />
                      <span>{formed ? p.label : '?'}</span>
                      {formed && <em>{g?.short}</em>}
                    </button>
                  );
                })}
              </span>
            </div>
          )}

          {(others.length > 0 || coming > 0) && (
            <div className={styles.siblings}>
              <span className={styles.flowK}>Jatorri beretik</span>
              {others.map((n) => chip(n))}
              {coming > 0 && <span className={styles.coming}>+{coming} aurrerago</span>}
            </div>
          )}

          {alsoNow.length > 0 && mode === 'step' && (
            <div className={styles.siblings}>
              <span className={styles.flowK}>Urrats honetan ere</span>
              {alsoNow.map((n) => chip(n, styles.chipAlso))}
            </div>
          )}
        </div>
      )}
    </aside>
  );
}
