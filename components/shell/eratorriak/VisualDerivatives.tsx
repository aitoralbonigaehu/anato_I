"use client";

import Link from "next/link";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type RefObject,
} from "react";
import { SceneView } from "@/components/kit";
import { SceneContext, type SceneContextValue } from "@/components/kit/context";
import { Viewport } from "../Viewport";
import { IconTag } from "../icons";
import {
  getWeek,
  isSpace,
  nameOf,
  partsOf,
  structures,
} from "@/content/registry";
import {
  buildVisualFlows,
  VISUAL_3D_WEEK,
  type VisualFlow,
  type VisualNode,
} from "@/lib/learning/visual-derivatives";
import { categoryColor } from "@/lib/sim/palette";
import { TaughtOnly } from "@/lib/sim/taught-context";
import type { MNode } from "@/content/migrations";
import type { Orientation, SceneComponent } from "@/lib/sim/types";
// Prewarm off-thread 3D sculpted meshes so stepping through a tree never hits a loading spinner.
import { warmGeo } from "@/lib/three-d/geo-client";
import styles from "./VisualDerivatives.module.css";
import { topicNo } from "@/content/topic-no";

const subscribeNothing = () => () => {};

/** How the tab names its pictures: 3D models from topic 12 on, the simulator's drawings (some 3D) before. */
const WORDS = {
  d3: {
    find: "aurkitu 3Dn",
    where: "Non dago? Sakatu 3D ereduan.",
    model: "3D ereduan",
    picked: "3Dn hautatua",
    badge: true,
  },
  d2: {
    find: "aurkitu irudian",
    where: "Non dago? Sakatu irudian.",
    model: "irudian",
    picked: "Irudian hautatua",
    badge: false,
  },
};
const Words = createContext(WORDS.d3);

/** Smoothly glides `t` when staying within the same 3D scene; snaps immediately when switching scenes. */
function useSmoothT(sceneKey: string, targetT: number): number {
  const [val, setVal] = useState({ key: sceneKey, t: targetT });
  const stateRef = useRef({ key: sceneKey, t: targetT });

  useEffect(() => {
    const prev = stateRef.current;
    if (prev.key !== sceneKey) {
      stateRef.current = { key: sceneKey, t: targetT };
      const raf = requestAnimationFrame(() =>
        setVal({ key: sceneKey, t: targetT }),
      );
      return () => cancelAnimationFrame(raf);
    }
    const from = prev.t;
    if (Math.abs(from - targetT) < 0.001) return;
    const reduce = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const ms = reduce
      ? 1
      : Math.min(1200, Math.max(420, Math.abs(targetT - from) * 1400));
    const t0 = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / ms);
      const e = p * p * (3 - 2 * p);
      const next = from + (targetT - from) * e;
      stateRef.current = { key: sceneKey, t: next };
      setVal({ key: sceneKey, t: next });
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [sceneKey, targetT]);

  return val.key === sceneKey ? val.t : targetT;
}

interface StageCanvasProps {
  Scene: SceneComponent;
  sceneKey: string;
  t: number;
  orientation?: Orientation;
  spotlight: string | null;
  focus: readonly string[];
  mentioned: readonly string[];
  hovered: string | null;
  showLabels: boolean;
  /** Names under the pointer for what the picture leaves unnamed (off while the quiz hides the answer). */
  hoverNames: boolean;
  taughtOnly: boolean;
  fullscreenRef: RefObject<HTMLElement | null>;
  onSelect: (id: string) => void;
  onHover: (id: string | null) => void;
  onToggleLabels: () => void;
}

/** The simulator's own frame (zoom, named sides, hover names, full screen) around one settled 3D step. */
function VisualStageCanvas({
  Scene,
  sceneKey,
  t,
  orientation,
  spotlight,
  focus,
  mentioned,
  hovered,
  showLabels,
  hoverNames,
  taughtOnly,
  fullscreenRef,
  onSelect,
  onHover,
  onToggleLabels,
}: StageCanvasProps) {
  const mounted = useSyncExternalStore(
    subscribeNothing,
    () => true,
    () => false,
  );
  const smoothT = useSmoothT(sceneKey, t);
  // Camera keys only for a 3D model that turns (as in the simulator): a drawing gets none. Its geometry is
  // built off the main thread, so keep looking while the view is on screen.
  const box = useRef<HTMLDivElement>(null);
  const [turnable, setTurnable] = useState("");
  useEffect(() => {
    const look = () =>
      setTurnable(
        box.current?.querySelector(".stage3d[data-orbit]") ? sceneKey : "",
      );
    const raf = requestAnimationFrame(look);
    const id = window.setInterval(look, 400);
    return () => {
      cancelAnimationFrame(raf);
      window.clearInterval(id);
    };
  }, [sceneKey]);

  const ctx = useMemo<SceneContextValue>(
    () => ({
      selected: null,
      hovered,
      focus,
      mentioned,
      spotlight,
      spotKeep: true,
      dimContext: !!(spotlight || focus.length),
      showLabels,
      quiz: false,
      quizFlash: null,
      nameOf,
      isSpace,
      partsOf,
      onSelect,
      onHover,
    }),
    [hovered, focus, mentioned, spotlight, showLabels, onSelect, onHover],
  );

  return (
    <div className={`${styles.stage} theme-stage`} ref={box}>
      <SceneContext.Provider value={ctx}>
        <Viewport
          interactive3d={turnable === sceneKey}
          orientation={orientation}
          resetKey={sceneKey}
          onBackgroundClick={() => onHover(null)}
          nameOf={nameOf}
          hoverNames={hoverNames}
          fullscreenRef={fullscreenRef}
          overlay={
            <div className="view-tools">
              <button
                type="button"
                className={`icon-btn label-mode${showLabels ? " is-on" : ""}`}
                onClick={onToggleLabels}
                aria-pressed={showLabels}
                aria-label={showLabels ? "Izenak ezkutatu" : "Izenak erakutsi"}
                data-tip={showLabels ? "Izenak ezkutatu" : "Izenak erakutsi"}
                data-tip-pos="left"
              >
                <IconTag size={16} />
              </button>
            </div>
          }
        >
          {mounted && (
            <TaughtOnly.Provider value={taughtOnly}>
              <g key={sceneKey} className="scene-enter">
                <SceneView Scene={Scene} t={smoothT} reduced={false} />
              </g>
            </TaughtOnly.Provider>
          )}
        </Viewport>
      </SceneContext.Provider>
    </div>
  );
}

interface TreeBranchProps {
  node: MNode;
  pathKey: string;
  vFlow: VisualFlow;
  selectedKey: string;
  ancestorSet: ReadonlySet<string>;
  descendantIdSet: ReadonlySet<string>;
  hoveredId: string | null;
  quizOn: boolean;
  revealed: ReadonlySet<string>;
  onSelectNode: (vNode: VisualNode) => void;
  onHoverId: (id: string | null) => void;
}

function TreeBranch({
  node,
  pathKey,
  vFlow,
  selectedKey,
  ancestorSet,
  descendantIdSet,
  hoveredId,
  quizOn,
  revealed,
  onSelectNode,
  onHoverId,
}: TreeBranchProps) {
  const words = useContext(Words);
  const vNode = vFlow.byKey.get(pathKey);
  if (!vNode) return null;

  const isSelected = pathKey === selectedKey;
  const isAncestor = ancestorSet.has(pathKey);
  const isDescendant =
    !isSelected && !isAncestor && !!(vNode.id && descendantIdSet.has(vNode.id));
  const isHovered = !!(hoveredId && vNode.id && hoveredId === vNode.id);
  const isHidden =
    quizOn && !vNode.isRoot && !vNode.isGroup && !revealed.has(pathKey);
  const struct = vNode.id ? structures.get(vNode.id) : undefined;
  const dotColor = struct
    ? (struct.color ?? categoryColor[struct.category])
    : undefined;

  return (
    <li className={styles.branchItem}>
      {vNode.isGroup ? (
        <div className={styles.groupHeading}>
          <span>{vNode.label}</span>
          {node.note && <em>{node.note}</em>}
        </div>
      ) : (
        <div className={styles.nodeRow}>
          {!vNode.isRoot && (
            <span
              className={`${styles.edgeTag}${node.move ? ` ${styles.edgeMove}` : ""}`}
            >
              <span className={styles.edgeArrow} aria-hidden>
                {node.move ? "⇢" : "→"}
              </span>
              {node.via && <span className={styles.edgeVia}>{node.via}</span>}
            </span>
          )}
          <button
            type="button"
            className={[
              styles.nodeBtn,
              isSelected && styles.isSelected,
              isAncestor && styles.isAncestor,
              isDescendant && styles.isDescendant,
              isHovered && styles.isHovered,
              node.gone && styles.isGone,
              node.blue && styles.isBlue,
              isHidden && styles.isHidden,
            ]
              .filter(Boolean)
              .join(" ")}
            aria-current={isSelected ? "step" : undefined}
            onClick={() => onSelectNode(vNode)}
            onMouseEnter={() => onHoverId(vNode.effectiveId)}
            onMouseLeave={() => onHoverId(null)}
            onFocus={() => onHoverId(vNode.effectiveId)}
            onBlur={() => onHoverId(null)}
          >
            {dotColor ? (
              <i
                className={styles.dot}
                style={{ background: dotColor }}
                aria-hidden
              />
            ) : (
              <i
                className={`${styles.dot} ${node.gone ? styles.dotGone : styles.dotPlain}`}
                aria-hidden
              />
            )}
            <span className={styles.nodeText}>
              <strong>{isHidden ? `? · ${words.find}` : vNode.label}</strong>
              {!isHidden && node.note && <em>{node.note}</em>}
            </span>
            {words.badge && vNode.target?.exact && (
              <span
                className={styles.badge3d}
                title="3D ereduan zuzenean kokatuta"
              >
                3D
              </span>
            )}
          </button>
        </div>
      )}
      {!!node.kids?.length && (
        <ul className={styles.childrenList}>
          {node.kids.map((child, idx) => (
            <TreeBranch
              key={`${pathKey}.${idx}`}
              node={child}
              pathKey={`${pathKey}.${idx}`}
              vFlow={vFlow}
              selectedKey={selectedKey}
              ancestorSet={ancestorSet}
              descendantIdSet={descendantIdSet}
              hoveredId={hoveredId}
              quizOn={quizOn}
              revealed={revealed}
              onSelectNode={onSelectNode}
              onHoverId={onHoverId}
            />
          ))}
        </ul>
      )}
    </li>
  );
}

export interface VisualDerivativesProps {
  week: number;
  taughtOnly: boolean;
  /** Open at this scheme (flow id), e.g. from a mental map's "Ikusi irudietan". */
  initialFlow?: string;
}

export function VisualDerivatives({
  week,
  taughtOnly,
  initialFlow,
}: VisualDerivativesProps) {
  const flows = useMemo(
    () => buildVisualFlows(week, taughtOnly),
    [week, taughtOnly],
  );
  const words = week >= VISUAL_3D_WEEK ? WORDS.d3 : WORDS.d2;
  const [flowIdx, setFlowIdx] = useState(() =>
    Math.max(
      0,
      flows.findIndex((f) => f.flow.id === initialFlow),
    ),
  );
  const safeFlowIdx = flowIdx < flows.length ? flowIdx : 0;
  const vFlow = flows[safeFlowIdx] ?? null;

  const [selectedKey, setSelectedKey] = useState<string>(
    () => vFlow?.steps[0]?.key ?? "0",
  );
  const [viewOverride, setViewOverride] = useState<{
    stageKey: string;
    viewIndex: number;
  } | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [pickedOutside, setPickedOutside] = useState<string | null>(null);
  const [showLabels, setShowLabels] = useState(true);
  const [quizOn, setQuizOn] = useState(false);
  const [revealed, setRevealed] = useState<ReadonlySet<string>>(new Set());
  /** The find-it quiz's answer to the last pick in the 3D model. */
  const [verdict, setVerdict] = useState<{
    key: string;
    ok: boolean;
    id: string;
  } | null>(null);
  const [score, setScore] = useState({ ok: 0, tries: 0 });
  const [playing, setPlaying] = useState(false);
  const studioRef = useRef<HTMLDivElement>(null);
  const treeRef = useRef<HTMLDivElement>(null);

  const activeNode: VisualNode | null = useMemo(() => {
    if (!vFlow) return null;
    return vFlow.byKey.get(selectedKey) ?? vFlow.steps[0] ?? null;
  }, [vFlow, selectedKey]);

  const stepIdx = useMemo(() => {
    if (!vFlow || !activeNode) return 0;
    const i = vFlow.steps.findIndex((s) => s.key === activeNode.key);
    return i >= 0 ? i : 0;
  }, [vFlow, activeNode]);

  /** Flows grouped as the mind map groups them (one optgroup per learning map, in order). */
  const flowGroups = useMemo(() => {
    const groups: {
      title: string;
      items: { idx: number; flow: VisualFlow }[];
    }[] = [];
    flows.forEach((f, idx) => {
      const title = f.mapTitle ?? "Besteak";
      const last = groups[groups.length - 1];
      if (last && last.title === title) last.items.push({ idx, flow: f });
      else groups.push({ title, items: [{ idx, flow: f }] });
    });
    return groups;
  }, [flows]);

  const selectFlow = useCallback(
    (idx: number) => {
      const next = flows[idx];
      if (!next) return;
      setFlowIdx(idx);
      setSelectedKey(next.steps[0]?.key ?? "0");
      setViewOverride(null);
      setPickedOutside(null);
      setPlaying(false);
      setRevealed(new Set());
      setVerdict(null);
    },
    [flows],
  );

  const reveal = useCallback((key: string) => {
    setRevealed((prev) => {
      if (prev.has(key)) return prev;
      const next = new Set(prev);
      next.add(key);
      return next;
    });
  }, []);

  /** In the quiz a step's name stays hidden until it is found in 3D (or given up); elsewhere visiting reveals it. */
  const selectNode = useCallback(
    (vNode: VisualNode) => {
      setSelectedKey(vNode.key);
      setPickedOutside(null);
      setPlaying(false);
      setVerdict(null);
      if (!quizOn) reveal(vNode.key);
    },
    [quizOn, reveal],
  );

  const stepTo = useCallback(
    (idx: number) => {
      if (!vFlow || !vFlow.steps.length) return;
      const clamped = Math.max(0, Math.min(vFlow.steps.length - 1, idx));
      selectNode(vFlow.steps[clamped]);
    },
    [vFlow, selectNode],
  );

  // Auto-step playback through the derivative tree (not offered in the quiz: it would give the answers away).
  useEffect(() => {
    if (!playing || !vFlow) return;
    const id = window.setInterval(() => {
      setSelectedKey((cur) => {
        const i = vFlow.steps.findIndex((s) => s.key === cur);
        const nextIdx = i + 1;
        if (nextIdx >= vFlow.steps.length) {
          setPlaying(false);
          return cur;
        }
        const nextNode = vFlow.steps[nextIdx];
        reveal(nextNode.key);
        return nextNode.key;
      });
    }, 3600);
    return () => window.clearInterval(id);
  }, [playing, vFlow, reveal]);

  // Keep the lit tree node in view inside the tree column as the steps move on.
  useEffect(() => {
    const box = treeRef.current;
    const el = box?.querySelector<HTMLElement>('[aria-current="step"]');
    if (!box || !el || box.scrollHeight <= box.clientHeight + 4) return;
    const b = box.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    if (r.top < b.top + 8 || r.bottom > b.bottom - 8)
      box.scrollBy({ top: r.top - b.top - b.height / 3, behavior: "smooth" });
  }, [selectedKey]);

  const isHiddenNode = useCallback(
    (n: VisualNode | null | undefined) =>
      !!n && quizOn && !n.isRoot && !n.isGroup && !revealed.has(n.key),
    [quizOn, revealed],
  );
  const asking = isHiddenNode(activeNode);
  /** Whether the step can be pointed at in the 3D model (a drawn structure of its own); else it is a recall question. */
  const findable = !!activeNode?.id && !!activeNode.target?.exact;

  const handle3DPick = useCallback(
    (structureId: string) => {
      if (!vFlow || !activeNode) return;
      if (asking) {
        if (!findable) return;
        // The find-it quiz: the pick is the answer. A drawn part of the asked whole counts as it (the skull
        // vault answers through its bones): its parts in the registry, or the groups the scene drew it in.
        const want = activeNode.id!;
        const drawnIn = [
          ...(studioRef.current?.querySelectorAll(
            `[data-part="${CSS.escape(structureId)}"]`,
          ) ?? []),
        ].flatMap((el) => el.getAttribute("data-groups")?.split(" ") ?? []);
        const ok =
          structureId === want ||
          partsOf(want).includes(structureId) ||
          drawnIn.includes(want);
        setVerdict({ key: activeNode.key, ok, id: structureId });
        setScore((sc) => ({ ok: sc.ok + (ok ? 1 : 0), tries: sc.tries + 1 }));
        if (ok) reveal(activeNode.key);
        return;
      }
      const match = vFlow.byStructureId.get(structureId);
      if (match) selectNode(match);
      else setPickedOutside(structureId);
    },
    [vFlow, activeNode, asking, findable, reveal, selectNode],
  );

  const target = activeNode?.target ?? null;
  const stageDef = useMemo(() => {
    if (!target) return null;
    return (
      getWeek(target.week)?.stages.find((s) => s.id === target.stageId) ?? null
    );
  }, [target]);

  const stageKey = target ? `${target.week}:${target.stageId}` : "";
  const activeViewIndex =
    stageDef &&
    viewOverride?.stageKey === stageKey &&
    stageDef.views[viewOverride.viewIndex]
      ? viewOverride.viewIndex
      : (target?.viewIndex ?? 0);
  const activeView =
    stageDef?.views[activeViewIndex] ?? stageDef?.views[0] ?? null;
  const sceneKey =
    target && activeView
      ? `${target.week}:${target.stageId}:${activeView.id}`
      : "";

  const ancestorSet = useMemo(
    () => new Set(activeNode?.ancestorKeys ?? []),
    [activeNode],
  );
  const descendantIdSet = useMemo(
    () => new Set(activeNode?.descendantIds ?? []),
    [activeNode],
  );

  // What glows: the step's structure with where it comes from and what it becomes. In the quiz only the
  // origins glow, so the student still has to find the structure itself.
  const focusIds = useMemo(() => {
    if (!activeNode) return [];
    const set = new Set<string>();
    if (!asking && activeNode.effectiveId) set.add(activeNode.effectiveId);
    for (const id of activeNode.ancestorIds)
      if (id !== activeNode.effectiveId) set.add(id);
    if (!asking) for (const id of activeNode.descendantIds) set.add(id);
    return [...set];
  }, [activeNode, asking]);

  // Prewarm off-thread 3D geometries for all steps of the current flow (and next flow) so stepping never shows a spinner.
  useEffect(() => {
    const keys = new Set<string>();
    const collect = (flowItem: VisualFlow | undefined) => {
      if (!flowItem) return;
      for (const s of flowItem.steps) {
        if (!s.target) continue;
        const st = getWeek(s.target.week)?.stages.find(
          (x) => x.id === s.target!.stageId,
        );
        const view = st?.views[s.target.viewIndex] ?? st?.views[0];
        const geo = (view?.scene as { geo?: string[] } | undefined)?.geo;
        geo?.forEach((g) => keys.add(g));
      }
    };
    collect(vFlow ?? undefined);
    collect(flows[safeFlowIdx + 1]);
    if (keys.size) warmGeo([...keys]);
  }, [vFlow, flows, safeFlowIdx]);

  const effectiveShowLabels = showLabels && !asking;
  const mentionedIds = useMemo(() => {
    if (!effectiveShowLabels || !activeNode?.effectiveId) return [];
    return [activeNode.effectiveId];
  }, [effectiveShowLabels, activeNode]);

  /** Origin → … → this step: the chain the student is building, drawn over the picture. */
  const chain = useMemo(() => {
    if (!vFlow || !activeNode) return [];
    return [
      ...activeNode.ancestorKeys
        .map((k) => vFlow.byKey.get(k))
        .filter((x): x is VisualNode => !!x && !x.isGroup),
      activeNode,
    ];
  }, [vFlow, activeNode]);
  /** What this step turns into next (its own children in the tree). */
  const nextUp = useMemo(() => {
    if (!vFlow || !activeNode) return [];
    return (activeNode.node.kids ?? [])
      .map((_, i) => vFlow.byKey.get(`${activeNode.key}.${i}`))
      .filter((x): x is VisualNode => !!x && !x.isGroup);
  }, [vFlow, activeNode]);

  const onToggleLabels = useCallback(() => setShowLabels((v) => !v), []);

  if (!flows.length || !vFlow || !activeNode) {
    return (
      <section className={styles.empty}>
        <p>Gai honetan ez dago eratorri bisualik erakusteko.</p>
      </section>
    );
  }

  const activeStruct = activeNode.effectiveId
    ? structures.get(activeNode.effectiveId)
    : undefined;
  const pickedOutsideStruct = pickedOutside
    ? structures.get(pickedOutside)
    : undefined;
  const stepVerdict =
    verdict && verdict.key === activeNode.key ? verdict : null;
  const nameOfNode = (n: VisualNode) => (isHiddenNode(n) ? "•••" : n.label);
  const dotOf = (n: VisualNode) => {
    const st = n.id ? structures.get(n.id) : undefined;
    return st ? (st.color ?? categoryColor[st.category]) : undefined;
  };
  const parent = chain.length > 1 ? chain[chain.length - 2] : null;

  return (
    <Words.Provider value={words}>
      <section className={styles.root} aria-label="Eratorri bisualak (3D)">
        <div className={styles.flowBar}>
          <button
            type="button"
            className={styles.flowArrow}
            disabled={safeFlowIdx <= 0}
            onClick={() => selectFlow(safeFlowIdx - 1)}
            aria-label="Aurreko eskema"
          >
            ‹
          </button>
          <label className={styles.flowPick}>
            <span className={styles.flowPickK}>
              Eskema {safeFlowIdx + 1} / {flows.length}
              {vFlow.mapTitle && <> · {vFlow.mapTitle}</>}
            </span>
            <select
              value={safeFlowIdx}
              onChange={(e) => selectFlow(Number(e.target.value))}
              aria-label="Gaiaren eskemak"
            >
              {flowGroups.map((g) => (
                <optgroup key={`${g.title}-${g.items[0].idx}`} label={g.title}>
                  {g.items.map(({ idx, flow }) => (
                    <option key={flow.flow.id} value={idx}>
                      {String(idx + 1).padStart(2, "0")} · {flow.flow.title}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </label>
          <button
            type="button"
            className={styles.flowArrow}
            disabled={safeFlowIdx >= flows.length - 1}
            onClick={() => selectFlow(safeFlowIdx + 1)}
            aria-label="Hurrengo eskema"
          >
            ›
          </button>
          <button
            type="button"
            className={`${styles.toggleBtn}${quizOn ? ` ${styles.isOn}` : ""}`}
            aria-pressed={quizOn}
            onClick={() => {
              setQuizOn((q) => !q);
              setRevealed(new Set());
              setVerdict(null);
              setScore({ ok: 0, tries: 0 });
              setPlaying(false);
            }}
            title={`Izenak ezkutatu: egitura bakoitza ${words.model} aurkitu behar duzu`}
          >
            <i aria-hidden />
            <span>Proba: {words.find}</span>
          </button>
        </div>

        <div
          ref={studioRef}
          className={styles.studio}
          onKeyDown={(e) => {
            if (
              e.target instanceof HTMLInputElement ||
              e.target instanceof HTMLTextAreaElement ||
              e.target instanceof HTMLSelectElement
            )
              return;
            if (e.key === "ArrowRight") {
              e.preventDefault();
              setPlaying(false);
              stepTo(stepIdx + 1);
            } else if (e.key === "ArrowLeft") {
              e.preventDefault();
              setPlaying(false);
              stepTo(stepIdx - 1);
            }
          }}
        >
          <div className={styles.stagePane}>
            <div className={styles.stageSticky}>
              <nav className={styles.chain} aria-label="Jatorritik hona">
                {chain.map((b, i) => {
                  const color = dotOf(b);
                  const isNow = b.key === activeNode.key;
                  return (
                    <span key={b.key} className={styles.chainItem}>
                      {i > 0 && (
                        <span
                          className={`${styles.chainVia}${b.node.move ? ` ${styles.chainMove}` : ""}`}
                        >
                          <span aria-hidden>{b.node.move ? "⇢" : "→"}</span>
                          {b.node.via && <em>{b.node.via}</em>}
                        </span>
                      )}
                      <button
                        type="button"
                        className={`${styles.chainChip}${isNow ? ` ${styles.chainNow}` : ""}${b.node.gone ? ` ${styles.chainGone}` : ""}`}
                        aria-current={isNow ? "step" : undefined}
                        onClick={() => selectNode(b)}
                      >
                        <i
                          style={color ? { background: color } : undefined}
                          aria-hidden
                        />
                        {nameOfNode(b)}
                      </button>
                    </span>
                  );
                })}
                {!asking && nextUp.length > 0 && (
                  <span className={styles.chainNext}>
                    <span className={styles.chainNextK}>gero →</span>
                    {nextUp.map((n) => (
                      <button
                        key={n.key}
                        type="button"
                        onClick={() => selectNode(n)}
                        title={n.node.via ?? undefined}
                      >
                        {nameOfNode(n)}
                      </button>
                    ))}
                  </span>
                )}
              </nav>

              {stageDef && stageDef.views.length > 1 && (
                <div
                  className={styles.viewTabs}
                  role="tablist"
                  aria-label="3D ikuspegiak"
                >
                  {stageDef.views.map((v, i) => (
                    <button
                      key={v.id}
                      type="button"
                      role="tab"
                      aria-selected={i === activeViewIndex}
                      className={styles.viewTab}
                      onClick={() =>
                        setViewOverride({ stageKey, viewIndex: i })
                      }
                    >
                      {v.label}
                    </button>
                  ))}
                </div>
              )}

              {activeView && target ? (
                <VisualStageCanvas
                  Scene={activeView.scene}
                  sceneKey={sceneKey}
                  t={target.t}
                  orientation={activeView.orientation}
                  spotlight={
                    asking ? null : (pickedOutside ?? activeNode.effectiveId)
                  }
                  focus={focusIds}
                  mentioned={mentionedIds}
                  hovered={asking ? null : hoveredId}
                  showLabels={effectiveShowLabels}
                  hoverNames={showLabels && !asking}
                  taughtOnly={taughtOnly}
                  fullscreenRef={studioRef}
                  onSelect={handle3DPick}
                  onHover={setHoveredId}
                  onToggleLabels={onToggleLabels}
                />
              ) : (
                <div className={styles.noStage}>
                  Ez dago irudirik etapa honetarako.
                </div>
              )}

              <div className={styles.stepper}>
                <button
                  type="button"
                  className={styles.stepBtn}
                  disabled={stepIdx <= 0}
                  onClick={() => {
                    setPlaying(false);
                    stepTo(stepIdx - 1);
                  }}
                >
                  ← Aurrekoa
                </button>
                {vFlow.steps.length <= 14 ? (
                  <span className={styles.stepDots} aria-hidden>
                    {vFlow.steps.map((s, i) => (
                      <i
                        key={s.key}
                        className={
                          i === stepIdx
                            ? styles.dotNow
                            : i < stepIdx
                              ? styles.dotPast
                              : undefined
                        }
                      />
                    ))}
                  </span>
                ) : (
                  // Long schemes: one bar, not a row of dots that wraps.
                  <span className={styles.stepBar} aria-hidden>
                    <i
                      style={{
                        width: `${((stepIdx + 1) / vFlow.steps.length) * 100}%`,
                      }}
                    />
                  </span>
                )}
                <span className={styles.stepCount} aria-live="polite">
                  {stepIdx + 1} / {vFlow.steps.length}
                </span>
                <button
                  type="button"
                  className={styles.stepBtn}
                  disabled={stepIdx >= vFlow.steps.length - 1}
                  onClick={() => {
                    setPlaying(false);
                    stepTo(stepIdx + 1);
                  }}
                >
                  Hurrengoa →
                </button>
                {!quizOn && (
                  <button
                    type="button"
                    className={`${styles.playBtn}${playing ? ` ${styles.isPlaying}` : ""}`}
                    aria-pressed={playing}
                    onClick={() => {
                      if (playing) {
                        setPlaying(false);
                      } else {
                        if (stepIdx >= vFlow.steps.length - 1) stepTo(0);
                        setPlaying(true);
                      }
                    }}
                  >
                    {playing ? "⏸ Gelditu" : "▶ Ibilbidea"}
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className={styles.treePane} ref={treeRef}>
            <div className={styles.infoCard}>
              <div className={styles.stageMeta}>
                {target && (
                  <span className={styles.stageBadge}>
                    {topicNo(target.week)}. gaia · {target.stageTitle}
                    {target.stagePeriod && (
                      <span className={styles.stagePeriod}>
                        {target.stagePeriod}
                      </span>
                    )}
                  </span>
                )}
                {target && (
                  <Link className={styles.simLink} href={target.href}>
                    Simulagailuan <span aria-hidden>→</span>
                  </Link>
                )}
              </div>

              {asking ? (
                <div className={styles.quizAsk} aria-live="polite">
                  <h4>
                    {findable
                      ? words.where
                      : "Zer dator hemen? Pentsatu, gero erakutsi."}
                  </h4>
                  {parent && (
                    <p>
                      <b>{nameOfNode(parent)}</b>{" "}
                      {activeNode.node.move ? "⇢" : "→"}{" "}
                      {activeNode.node.via && <em>{activeNode.node.via} → </em>}
                      <b>?</b>
                    </p>
                  )}
                  {activeNode.node.note && (
                    <p className={styles.quizHint}>
                      Pista: {activeNode.node.note}
                    </p>
                  )}
                  {stepVerdict && !stepVerdict.ok && (
                    <p className={styles.quizNo}>
                      Ez: hori <b>{nameOf(stepVerdict.id)}</b> da. Saiatu
                      berriro.
                    </p>
                  )}
                  <div className={styles.quizRow}>
                    <button
                      type="button"
                      onClick={() => reveal(activeNode.key)}
                    >
                      Erakutsi erantzuna
                    </button>
                    {score.tries > 0 && (
                      <span>
                        {score.ok} / {score.tries} asmatuta
                      </span>
                    )}
                  </div>
                </div>
              ) : (
                <div className={styles.infoBody}>
                  {stepVerdict?.ok && (
                    <p className={styles.quizOk}>✓ Ondo! Aurkitu duzu.</p>
                  )}
                  <h4>{activeNode.label}</h4>
                  {(activeNode.node.via || activeNode.node.note) && (
                    <p className={styles.infoMeta}>
                      {activeNode.node.via && (
                        <span>{activeNode.node.via}</span>
                      )}
                      {activeNode.node.note && <em>{activeNode.node.note}</em>}
                    </p>
                  )}
                  {activeStruct?.definition && (
                    <p className={styles.infoDef}>
                      {/* A plain step ("Desagertu") borrows its origin's definition: say whose it is. */}
                      {!activeNode.id && <b>{activeStruct.name}: </b>}
                      {activeStruct.definition}
                    </p>
                  )}
                  {quizOn && score.tries > 0 && (
                    <p className={styles.quizScore}>
                      {score.ok} / {score.tries} asmatuta · jarraitu
                      «Hurrengoa»rekin
                    </p>
                  )}
                </div>
              )}

              {pickedOutsideStruct && !asking && (
                <div className={styles.outsideNote}>
                  <div>
                    <b>
                      {words.picked}: {pickedOutsideStruct.name}
                    </b>
                    {pickedOutsideStruct.definition && (
                      <p>{pickedOutsideStruct.definition}</p>
                    )}
                  </div>
                  <button type="button" onClick={() => setPickedOutside(null)}>
                    Itzuli eskemara
                  </button>
                </div>
              )}
            </div>

            <div className={styles.treeBox} aria-label="Eratorrien zuhaitza">
              <header className={styles.flowHead}>
                <h3>{vFlow.flow.title}</h3>
                {vFlow.flow.lead && (
                  <p className={styles.flowLead}>{vFlow.flow.lead}</p>
                )}
              </header>
              <ul className={styles.rootList}>
                {vFlow.flow.roots.map((root, idx) => (
                  <TreeBranch
                    key={`${vFlow.flow.id}-${idx}`}
                    node={root}
                    pathKey={String(idx)}
                    vFlow={vFlow}
                    selectedKey={activeNode.key}
                    ancestorSet={ancestorSet}
                    descendantIdSet={descendantIdSet}
                    hoveredId={hoveredId}
                    quizOn={quizOn}
                    revealed={revealed}
                    onSelectNode={selectNode}
                    onHoverId={setHoveredId}
                  />
                ))}
              </ul>
              {vFlow.flow.join && (
                <div className={styles.joinBlock}>
                  <p className={styles.joinLabel}>
                    {vFlow.flow.joinVia ?? "Fusionatzen dira"}
                  </p>
                  <ul className={styles.rootList}>
                    <TreeBranch
                      node={{
                        ...vFlow.flow.join,
                        via: vFlow.flow.joinVia ?? vFlow.flow.join.via,
                      }}
                      pathKey="j.0"
                      vFlow={vFlow}
                      selectedKey={activeNode.key}
                      ancestorSet={ancestorSet}
                      descendantIdSet={descendantIdSet}
                      hoveredId={hoveredId}
                      quizOn={quizOn}
                      revealed={revealed}
                      onSelectNode={selectNode}
                      onHoverId={setHoveredId}
                    />
                  </ul>
                </div>
              )}
              {!!vFlow.flow.pitfalls?.length && (
                <aside className={styles.kontuz} aria-label="Kontuz">
                  <b>Kontuz</b>
                  <ul>
                    {vFlow.flow.pitfalls.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </aside>
              )}
            </div>
          </div>
        </div>
      </section>
    </Words.Provider>
  );
}
