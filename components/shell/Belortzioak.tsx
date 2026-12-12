'use client';

import Link from 'next/link';
import { studyKey } from '@/lib/study/storage-scope';
import { Fragment, useEffect, useId, useMemo, useRef, useState } from 'react';
import { BEL_ITEMS, BEL_KINDS, BEL_MERGED, BEL_MERGED_PLATES, BEL_PLATES, BEL_SYSTEMS, matchesName, nearbyItems, normalizeName, sameKey, type BelItem, type BelKind, type BelMerged, type BelPlate, type BelSystem } from '@/content/belortzioak';
import { LandFoot, LandNav } from './LandNav';
import { arrange, H, type Placed } from '@/lib/belortzioakLayout';
import s from './belortzioak.module.css';
import { StudyCard } from './BelStudyCard';
import { GuideButton, TourHost } from './tour/TourHost';
import { answerStudy, buildStudyQueue, flipStudy, grade, isFirstTry, KNOWN, readCards, startStudy, STORE, writeCards, type Cards, type StudySession } from '@/lib/belortzioakCards';
import { noteRecall } from '@/lib/study/activity';
import { BEL_STRUCTURE_KEYS, BelStructures } from './BelStructures';
import { BelRelations } from './BelRelations';
import { structKey } from '@/lib/belortzioak-structures';

/**
 * Belortzioak: the course's figures where an arrow points at a structure and the name is asked.
 *
 * - Esploratu: zoomable drawing, label columns or the original numbers. Hovering a name
 *   or a structure isolates its traced extent. The legend also lets students pin and flag names.
 * - Zer da? one arrow, as on paper: pick, recall-and-flip, or type the name.
 * - Non dago? a name: tap where it is.
 * - Errepasoa: a spaced review across every figure (what is due first, then new ones), mixing both
 *   kinds of question. Progress lives in this browser.
 * - Fusionatuak: a drawing used by several figures, with every name of every copy on it; one kind of
 *   structure at a time, or all registered layers together.
 */

export type Mode = 'esploratu' | 'zer' | 'non';
type Style = 'aukerak' | 'buruz' | 'idatzi';
type Scope = BelSystem | 'denak' | 'fusio';
type View = 'irudiak' | 'egiturak' | 'loturak';
type Pt = [number, number];


interface Q {
  plate: string;
  key: string;
  kind: 'zer' | 'non';
}
interface Quiz {
  review: boolean;
  queue: Q[];
  /** Asked again once after a miss. */
  retried: string[];
  options: string[];
  /** Answer state of the current question. */
  done: boolean;
  right: boolean;
  revealed: boolean;
  typed: string;
  picked: string | null;
  tap: Pt | null;
  ok: number;
  n: number;
  missed: Q[];
  total: number;
}

const STYLE_KEY = 'enbrioatlas:belortzioak:style';
/** Names the student flagged: 1 red (don't know), 2 orange (shaky). Click cycles red → orange → none. */
const MARKS_KEY = 'enbrioatlas:belortzioak:marks';
export type Marks = Record<string, 1 | 2>;
const markClass = (m: 1 | 2 | undefined, red: string, orange: string) => (m === 1 ? ` ${red}` : m === 2 ? ` ${orange}` : '');
/** Read only from event handlers (grading), never while rendering. */
const clock = () => Date.now();
// Figures made by scripts/belortzioak/extract.py, served from public/.
const imgOf = (id: string) => `/belortzioak-irudiak/${id}.webp`;

const shuffle = <T,>(xs: readonly T[]): T[] => {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

const plateOf = (id: string) => BEL_PLATES.find((p) => p.id === id) ?? BEL_MERGED_PLATES.find((p) => p.id === id) ?? BEL_PLATES[0];
const KIND = new Map(BEL_KINDS.map((k) => [k.id, k]));
const kindColor = (it: BelItem) => (it.kind ? { ['--kc' as string]: KIND.get(it.kind)!.color } : undefined);
/** Above this density, use dots instead of crossing leaders in the names view. */
const CROWDED = 24;
const mergedOf = (p: BelPlate) => (p.merge ? BEL_MERGED.find((g) => g.id === p.merge!.group) : undefined);
const fusionFor = (p: BelPlate) => mergedOf(p)
  ?? BEL_MERGED.find((g) => g.all.imgTransforms?.[p.id])
  ?? BEL_MERGED.find((g) => g.companionPlates.includes(p))
  ?? BEL_MERGED[0];
const itemOf = (plate: BelPlate, key: string) => plate.items.find((i) => i.key === key);
const findItem = (key: string) => BEL_ITEMS.find((x) => x.item.key === key);
const SAME = new Map<string, { plate: BelPlate; item: BelItem }[]>();
for (const x of BEL_ITEMS) {
  const k = structKey(x.item.name);
  SAME.set(k, [...(SAME.get(k) ?? []), x]);
}

// ---- stage geometry: a 1000-unit tall figure between two label columns ----------------------------

const COL = 330;
const GAP = 28;

interface Stage {
  fw: number;
  tw: number;
  /** Figure origin in stage units. */
  fx: number;
  /** Figure fraction → stage units. */
  at: (p: Pt) => Pt;
}
const stageOf = (plate: BelPlate, clean = false): Stage => {
  const fw = (H * plate.size[0]) / plate.size[1];
  const fx = clean ? 0 : COL + GAP;
  return { fw, tw: fw + 2 * fx, fx, at: ([x, y]) => [fx + x * fw, y * H] };
};

// ---- a structure's extent: hit tests and outlines ----------------------------------------------------

/** Even-odd: whether a figure point lies inside a shape (its inner rings are holes). */
const inShape = (shape: Pt[][], [x, y]: Pt) => {
  let inside = false;
  for (const ring of shape)
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const [xi, yi] = ring[i];
      const [xj, yj] = ring[j];
      if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
    }
  return inside;
};
const inArea = (it: BelItem, p: Pt) => !!it.area?.some((sh) => inShape(sh, p));
/** Only the local occurrence counts when resolving nested outlines. A second drawing of
 * the same organ elsewhere on the sheet must not change which structure wins here. */
export function belStructureAt(items: BelItem[], p: Pt): string | null {
  let key = null;
  let smallest = Infinity;
  for (const item of items) {
    for (const shape of item.area ?? []) {
      if (!inShape(shape, p)) continue;
      for (const ring of shape) {
        if (shape.length > 1 && !inShape([ring], p)) continue;
        const size = Math.abs(ring.reduce((sum, [x, y], i) => {
          const [nx, ny] = ring[(i + 1) % ring.length];
          return sum + x * ny - nx * y;
        }, 0));
        if (size < smallest) {
          smallest = size;
          key = item.key;
        }
      }
    }
  }
  return key;
}
/** Distance (stage units) from a point to a shape's outline. */
const edgeDist = (st: Stage, shape: Pt[][], p: Pt) => {
  const [px, py] = st.at(p);
  let best = Infinity;
  for (const ring of shape)
    for (let i = 0; i < ring.length; i++) {
      const [ax, ay] = st.at(ring[i]);
      const [bx, by] = st.at(ring[(i + 1) % ring.length]);
      const dx = bx - ax;
      const dy = by - ay;
      const t = dx || dy ? Math.min(1, Math.max(0, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy))) : 0;
      best = Math.min(best, Math.hypot(px - ax - t * dx, py - ay - t * dy));
    }
  return best;
};
const pathOf = (st: Stage, shape: Pt[][]) =>
  shape.map((ring) => `M${ring.map((p) => st.at(p).join(' ')).join('L')}Z`).join('');

const POINT_RADIUS = 5;
const distanceTo = (st: Stage, a: Pt, b: Pt) => Math.hypot((a[0] - b[0]) * st.fw, (a[1] - b[1]) * H);

/** A separate documented occurrence may lack a contour even when another occurrence has one. */
const pointOnly = (st: Stage, it: BelItem, t: Pt) =>
  !it.area?.length || (it.targets.length > 1 && it.area.every((shape) =>
    !shape.some((ring) => inShape([ring], t)) && edgeDist(st, shape, t) > POINT_RADIUS));

const quizStructureAt = (items: BelItem[], st: Stage, p: Pt): string | null => {
  const direct = items.map((it) => ({
    key: it.key,
    distance: Math.min(...it.targets.map((t) => distanceTo(st, p, t))),
  })).filter((it) => it.distance <= 1).sort((a, b) => a.distance - b.distance);
  if (direct.length) return direct[1] && direct[1].distance - direct[0].distance < 0.001 ? null : direct[0].key;
  const insideKey = belStructureAt(items, p);
  const inside = items.find((it) => it.key === insideKey);
  let closest = POINT_RADIUS;
  let key: string | null = null;
  for (const it of items) {
    for (const t of it.targets) {
      const distance = distanceTo(st, p, t);
      if (distance > closest || !pointOnly(st, it, t)) continue;
      // A documented point may lie on a larger structure. A tap across its outline
      // belongs to the tissue under the pointer, even if the point is nearby.
      if (inside && !inArea(inside, t)) continue;
      if (distance === closest && key !== it.key) {
        key = null;
      } else {
        closest = distance;
        key = it.key;
      }
    }
  }
  return key ?? inside?.key ?? null;
};

/** A target-only annotation can identify a smaller structure drawn inside the named organ. */
const pointPartOf = (whole: BelItem, part: BelItem) =>
  (whole.key === 'p09:5' && part.key === 'p09:8') ||
  (['p17:8', 'p17:9', 'p17:10'].includes(whole.key) && ['p17:6', 'p17:7'].includes(part.key));

/** A smaller traced structure can be an answer for its containing organ in this view.
 * Check the ring at this occurrence; a second view of the same structure is elsewhere. */
const containedAt = (st: Stage, whole: BelItem, part: BelItem, p: Pt) => {
  if (pointPartOf(whole, part)) return true;
  const onWhole = (vertex: Pt) => inArea(whole, vertex) || whole.area!.some((shape) => edgeDist(st, shape, vertex) <= 1);
  return !!part.area?.some((shape) => inShape(shape, p) && shape.some((ring) =>
    inShape([ring], p) && ring.every(onWhole)));
};

// Keep full qualifiers. Sharing a shortened study key alone does not mean that
// two masks answer the same question (e.g. left and right or two subdivisions).
function sameAnswer(a: BelItem, b: BelItem) {
  const name = normalizeName(a.name);
  const other = normalizeName(b.name);
  return name === other || !!a.accept?.some((x) => normalizeName(x) === other)
    || !!b.accept?.some((x) => normalizeName(x) === name);
}

export function optionsFor(plate: BelPlate, item: BelItem): string[] {
  const chosen = [item];
  const add = (pool: BelItem[]) => {
    for (const candidate of pool) {
      if (chosen.length === 4) break;
      if (!chosen.some((it) => sameKey(it.name) === sameKey(candidate.name) || sameAnswer(it, candidate))) {
        chosen.push(candidate);
      }
    }
  };
  // Prefer siblings, then the rest of the fusion, then the original system.
  add(shuffle(plate.items).sort((a, b) => Number(b.group === item.group && !!item.group) - Number(a.group === item.group && !!item.group)));
  if (chosen.length < 4 && plate.merge) add(shuffle(mergedOf(plate)!.all.items));
  if (chosen.length < 4) {
    const system = item.from ? plateOf(item.from).system : plate.system;
    add(shuffle(BEL_ITEMS.filter((x) => x.plate.system === system).map((x) => x.item)));
  }
  return shuffle(chosen.map((it) => it.name));
}

export function evaluateBelLocation(plate: BelPlate, asked: BelItem, p: Pt) {
  const st = stageOf(plate);
  const key = quizStructureAt(plate.items, st, p);
  const hit = key ? itemOf(plate, key) : undefined;
  // Each of two genuinely coincident PDF endpoints is correct for its own question.
  const distance = Math.min(...asked.targets.map((t) => distanceTo(st, t, p)));
  const atTip = distance <= 1 && (!hit || hit.key === asked.key ||
    hit.targets.every((t) => distance <= distanceTo(st, t, p) + 0.001));
  // A location question does not specify which PDF copy to use. Accept every
  // occurrence of that exact structure in the selected layers, including overlaps.
  const otherCopy = !!plate.merge && plate.items.some((it) =>
    it.from !== asked.from && sameAnswer(asked, it) && (key === it.key || inArea(it, p)));
  const right = atTip || key === asked.key || otherCopy ||
    (inArea(asked, p) && (!hit || hit.from !== asked.from || containedAt(st, asked, hit, p)));
  return { right, other: right ? null : key };
}

// ---- the figure ------------------------------------------------------------------------------------

interface FigureProps {
  plate: BelPlate;
  mode: Mode;
  numbers: boolean;
  clean?: boolean;
  zoom?: number;
  covered: (key: string) => boolean;
  active: string | null;
  onHover: (key: string | null) => void;
  onPick: (key: string) => void;
  marks: Marks;
  /** The asked item (quiz). */
  asked: BelItem | null;
  answered: boolean;
  tap: Pt | null;
  onTap: (p: Pt) => void;
  missing: boolean;
  /** The drawing's URL when it is not one of the Belortzioak figures (the image lab's PDF pages). */
  src?: string;
  /** The guide's name for the figure (data-tour). */
  tour?: string;
}

export function Figure({ plate, mode, numbers, clean = false, zoom = 1, covered, active, onHover, onPick, marks, asked, answered, tap, onTap, missing, src, tour }: FigureProps) {
  const st = stageOf(plate, clean);
  const svg = useRef<SVGSVGElement>(null);
  const drag = useRef<{ x: number; y: number; origin: Pt; moved: boolean } | null>(null);
  const [center, setCenter] = useState<Pt>([0.5, 0.5]);
  const span = 1 / zoom;
  const clamp = (v: number) => Math.min(1 - span / 2, Math.max(span / 2, v));
  const [cx, cy] = center;
  const origin: Pt = [clamp(cx), clamp(cy)];
  const figureId = useId();
  const explore = mode === 'esploratu';
  const lit = explore ? (active ? itemOf(plate, active) : undefined) : answered ? (asked ?? undefined) : undefined;
  const imageId = (explore ? lit : asked)?.from ?? plate.img;
  const arrowhead = `url(#${figureId}-head)`;
  // A crowded merged figure with every kind: coloured dots, and only the name pointed at in its column.
  const names = explore && !numbers && !clean;
  const dots = names && !!plate.merge && !plate.merge.kind && plate.items.length > CROWDED;
  const placed = useMemo(() => !names ? [] : dots ? (lit ? arrange([lit]) : []) : arrange(plate.items), [plate, names, dots, lit]);
  const pct = (u: number, of: number) => `${(u / of) * 100}%`;

  // Invert the actual SVG transform, including letterboxing and zoom.
  const toFig = (e: { clientX: number; clientY: number }): Pt | null => {
    const matrix = svg.current?.getScreenCTM();
    if (!matrix) return null;
    const point = new DOMPoint(e.clientX, e.clientY).matrixTransform(matrix.inverse());
    const x = (point.x - st.fx) / st.fw;
    const y = point.y / H;
    return x >= 0 && x <= 1 && y >= 0 && y <= 1 ? [x, y] : null;
  };
  const arrow = ([x1, y1]: Pt, [x2, y2]: Pt, i: number) => (
    <g key={i}>
      <line className={s.halo} x1={x1} y1={y1} x2={x2} y2={y2} />
      <line className={s.core} x1={x1} y1={y1} x2={x2} y2={y2} markerEnd={arrowhead} />
    </g>
  );

  const isMark = (it: BelItem, t: Pt) => it.marks.some((m) => m.at[0] === t[0] && m.at[1] === t[1]);
  const lineEnd = (pl: Placed): Pt => [pl.side === 'l' ? COL : st.fx + st.fw + GAP, pl.y];
  // A long answer chip near the plate's edge grows inwards instead of off the plate.
  const edge = (x: number) => (x < st.tw * 0.3 ? { transform: 'translate(-12%, -50%)' } : x > st.tw * 0.7 ? { transform: 'translate(-88%, -50%)' } : {});
  // Where a question's chip sits: where the number was printed, or — when it was printed on the
  // structure itself — a short way outwards, with an arrow, so the chip does not hide what is asked.
  const chipAt = (it: BelItem): Pt => {
    const [tx, ty] = st.at(it.targets[0]);
    if (it.arrow && distanceTo(st, it.label, it.targets[0]) >= 8) return st.at(it.label);
    const cx = st.fx + st.fw / 2;
    let dx = tx - cx;
    let dy = ty - H / 2;
    const len = Math.hypot(dx, dy);
    if (len < 40) [dx, dy] = [-1, 0];
    else [dx, dy] = [dx / len, dy / len];
    const d = 95;
    return [Math.min(st.tw - 30, Math.max(30, tx + dx * d)), Math.min(H - 24, Math.max(24, ty + dy * d))];
  };

  const figureImage = (source = imageId) => {
    const imageTransform = source ? plate.imgTransforms?.[source] ?? plate.imgM : undefined;
    return missing ? null : imageTransform && source ? (
      <image
        key={source}
        href={imgOf(source)}
        width={1}
        height={1}
        preserveAspectRatio="none"
        className={s.img}
        transform={`matrix(${st.fw * imageTransform[0][0]} ${H * imageTransform[1][0]} ${st.fw * imageTransform[0][1]} ${H * imageTransform[1][1]} ${st.fx + st.fw * imageTransform[0][2]} ${H * imageTransform[1][2]})`}
      />
    ) : (
      <image key={plate.id} href={src ?? imgOf(plate.id)} x={st.fx} width={st.fw} height={H} className={s.img} />
    );
  };

  // Only the traced tissue of another copy belongs on the base, never its
  // white background. Keep the original holes and separate disjoint regions.
  const layers = useMemo(() => {
    if (!plate.merge || !explore || Object.keys(plate.imgTransforms ?? {}).length < 2) return [];
    const frame = stageOf(plate, clean);
    const sources = Object.keys(plate.imgTransforms ?? {}).filter((source) => source !== plate.img);
    if (plate.img) sources.unshift(plate.img);
    return sources.map((source) => {
      const items = plate.items.filter((item) => item.from === source);
      const paths = items.flatMap((item) =>
        (item.area ?? []).map((shape) => ({ d: pathOf(frame, shape), color: KIND.get(item.kind!)!.color })));
      return { source, items, paths };
    }).filter((layer) => layer.paths.length);
  }, [plate, clean, explore]);
  // Resolve overlapping pages from the last painted layer back to the base drawing.
  const nearest = (p: Pt) => {
    if (!layers.length) return belStructureAt(plate.items, p);
    for (let i = layers.length - 1; i >= 0; i--) {
      const hit = belStructureAt(layers[i].items, p);
      if (hit) return hit;
    }
    return null;
  };
  const composite = () => (
    <>
      {figureImage(plate.img)}
      {layers.map(({ source, paths }) => source !== plate.img && (
        <g key={source} data-layer={source}>
          <clipPath id={`${figureId}-layer-${source}`}>
            {paths.map(({ d }, i) => <path key={i} d={d} clipRule="evenodd" />)}
          </clipPath>
          <g clipPath={`url(#${figureId}-layer-${source})`} opacity={0.88}>{figureImage(source)}</g>
        </g>
      ))}
      {!lit && layers.map(({ source, paths }) => (
        <g key={`tint-${source}`} className={s.layerTint}>
          {paths.map(({ d, color }, i) => <path key={i} d={d} fill={color} fillRule="evenodd" />)}
        </g>
      ))}
    </>
  );

  return (
    <div data-tour={tour} className={`${s.stage}${clean ? ` ${s.clean}` : ''}${zoom > 1 ? ` ${s.zoomed}` : ''}${missing ? ` ${s.isMissing}` : ''}${mode === 'non' && !answered ? ` ${s.isPointing}` : ''}`} style={{ aspectRatio: `${st.tw} / ${H}`, ['--ar' as string]: st.tw / H }}>
      <svg
        ref={svg}
        className={s.svg}
        viewBox={`${(origin[0] - span / 2) * st.tw} ${(origin[1] - span / 2) * H} ${st.tw * span} ${H * span}`}
        role="img"
        aria-label={plate.title}
        onPointerDown={(e) => {
          if (zoom === 1 || !e.isPrimary || e.button !== 0) return;
          drag.current = { x: e.clientX, y: e.clientY, origin, moved: false };
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerCancel={() => { drag.current = null; onHover(null); }}
        onPointerMove={(e) => {
          const start = drag.current;
          if (start && e.currentTarget.hasPointerCapture(e.pointerId)) {
            const dx = e.clientX - start.x;
            const dy = e.clientY - start.y;
            const scale = e.currentTarget.getScreenCTM()?.a;
            if (scale && (start.moved || Math.hypot(dx, dy) > 3)) {
              start.moved = true;
              onHover(null);
              setCenter([clamp(start.origin[0] - dx / scale / st.tw), clamp(start.origin[1] - dy / scale / H)]);
            }
            return;
          }
          if (!explore || e.pointerType === 'touch') return;
          const p = toFig(e);
          const k = p ? nearest(p) : null;
          e.currentTarget.style.cursor = k ? 'pointer' : '';
          onHover(k);
        }}
        onPointerLeave={() => explore && onHover(null)}
        onClick={(e) => {
          if (drag.current?.moved) {
            drag.current = null;
            return;
          }
          const p = toFig(e);
          if (!p) return;
          if (mode === 'non' && !answered) onTap(p);
          else if (explore) {
            const k = nearest(p);
            if (k) onPick(k);
          }
        }}
      >
        <defs>
          <mask id={`${figureId}-isolation`} maskUnits="userSpaceOnUse" x={st.fx} y="0" width={st.fw} height={H}>
            {lit?.area?.map((sh, i) => <path key={i} d={pathOf(st, sh)} fill="#fff" fillRule="evenodd" />)}
          </mask>
          <mask id={`${figureId}-rest`} maskUnits="userSpaceOnUse" x={st.fx} y="0" width={st.fw} height={H}>
            <rect x={st.fx} width={st.fw} height={H} fill="#fff" />
            {lit?.area?.map((sh, i) => <path key={i} d={pathOf(st, sh)} fill="#000" fillRule="evenodd" />)}
          </mask>
          <marker id={`${figureId}-head`} viewBox="0 0 10 10" refX="10" refY="5" markerWidth="12" markerHeight="12" orient="auto" markerUnits="userSpaceOnUse">
            <path d="M0 2 L10 5 L0 8 Z" fill="context-stroke" />
          </marker>
        </defs>

        <rect className={s.paper} width={st.tw} height={H} rx="18" />
        <clipPath id={`${figureId}-frame`}>
          <rect x={st.fx} width={st.fw} height={H} />
        </clipPath>
        {/* Keep the background still on merged sheets. Only the isolated tissue
            uses its source drawing, registered with the same affine map as its mask. */}
        {lit && !missing && (
          <g clipPath={`url(#${figureId}-frame)`} mask={lit.area?.length ? `url(#${figureId}-rest)` : undefined} className={s.dimmed}>
            {layers.length ? composite() : figureImage()}
          </g>
        )}
        {(!lit || !!lit.area?.length) && (
          <g
            clipPath={`url(#${figureId}-frame)`}
            mask={lit ? `url(#${figureId}-isolation)` : undefined}
            data-belor-isolation={lit?.key}
          >
            {!lit && layers.length ? composite() : figureImage()}
          </g>
        )}
        {lit?.area?.map((sh, i) => <path key={`${lit.key}-${i}`} className={s.extent} mask={`url(#${figureId}-isolation)`} d={pathOf(st, sh)} fillRule="evenodd" />)}
        {explore && numbers && lit?.targets.map((target, i) => {
          if (!pointOnly(st, lit, target)) return null;
          const [cx, cy] = st.at(target);
          return <circle key={i} className={s.location} cx={cx} cy={cy} r="1.5" />;
        })}

        {names && (
          <g className={s.leaders}>
            {placed.map((pl) => {
              const it = itemOf(plate, pl.key)!;
              const [x1, y1] = lineEnd(pl);
              const on = active === pl.key;
              return (
                <g key={pl.key} className={`${s.leader}${on ? ` ${s.isOn}` : ''}${active && !on ? ` ${s.isFaded}` : ''}${it.kind ? ` ${s.isKind}` : ''}`} style={kindColor(it)}>
                  {it.targets.map((t, i) => arrow([x1, y1], st.at(t), i))}
                </g>
              );
            })}
          </g>
        )}

        {dots && (
          <g className={s.leaders}>
            {plate.items.map((it) => {
              const on = active === it.key;
              return (
                <g key={it.key} className={`${s.leader} ${s.isKind} ${s.isDot}${on ? ` ${s.isOn}` : ''}${active && !on ? ` ${s.isFaded}` : ''}`} style={kindColor(it)}>
                  {it.targets.map((t, i) => (
                    <circle key={i} className={s.tip} cx={st.at(t)[0]} cy={st.at(t)[1]} r={on ? 1.5 : 3} />
                  ))}
                </g>
              );
            })}
          </g>
        )}

        {explore && numbers && (
          <g className={s.leaders}>
            {plate.items.map((it) => {
              const [lx, ly] = st.at(it.label);
              const on = active === it.key;
              return (
                <g key={it.key} className={`${s.leader} ${s.isNum}${on ? ` ${s.isOn}` : ''}${active && !on ? ` ${s.isFaded}` : ''}`}>
                  {it.targets.map((t, i) => {
                    const [x2, y2] = st.at(t);
                    if (Math.hypot(x2 - lx, y2 - ly) < 8 || isMark(it, t)) return null;
                    return arrow([lx, ly], [x2, y2], i);
                  })}
                </g>
              );
            })}
          </g>
        )}

        {asked && (mode === 'zer' || (mode === 'non' && answered)) && (
          <g className={s.qArrow}>
            {asked.targets.map((target, i) => arrow(chipAt(asked), st.at(target), i))}
          </g>
        )}
        {tap && (
          <g className={s.tap} transform={`translate(${st.at(tap)[0]} ${st.at(tap)[1]})`}>
            <path d="M-9 -9 L9 9 M9 -9 L-9 9" />
          </g>
        )}
      </svg>

      {/* names (explore) */}
      {names &&
        placed.map((pl) => {
          const it = itemOf(plate, pl.key)!;
          const hidden = covered(it.key);
          const on = active === it.key;
          const style = pl.side === 'l' ? { right: pct(st.tw - COL, st.tw), top: pct(pl.y, H), maxWidth: pct(COL - 8, st.tw) } : { left: pct(st.fx + st.fw + GAP, st.tw), top: pct(pl.y, H), maxWidth: pct(COL - 8, st.tw) };
          return (
            <button
              key={it.key}
              className={`${s.name} ${pl.side === 'l' ? s.isLeft : s.isRight}${on ? ` ${s.isOn}` : ''}${active && !on ? ` ${s.isFaded}` : ''}${hidden ? ` ${s.isCovered}` : ''}${markClass(marks[it.key], s.isMarkRed, s.isMarkOrange)}${it.kind ? ` ${s.isKind}` : ''}`}
              style={{ ...style, ...kindColor(it) }}
              onPointerEnter={(e) => e.pointerType !== 'touch' && onHover(it.key)}
              onPointerLeave={(e) => e.pointerType !== 'touch' && onHover(null)}
              onFocus={() => onHover(it.key)}
              onBlur={() => onHover(null)}
              onClick={() => onPick(it.key)}
              aria-label={hidden ? `${it.tag}: estalita, sakatu ikusteko` : it.name}
            >
              {hidden ? <span className={s.cover}>?</span> : it.name}
            </button>
          );
        })}

      {/* numbers where the figure printed them (explore, "zenbakiak") */}
      {explore && numbers &&
        plate.items.map((it) => {
          const [lx, ly] = st.at(it.label);
          const on = active === it.key;
          return (
            <button
              key={it.key}
              className={`${s.num}${on ? ` ${s.isOn}` : ''}${it.ink ? ` ${s.isRed}` : ''}${markClass(marks[it.key], s.isMarkRed, s.isMarkOrange)}`}
              style={{ left: pct(lx, st.tw), top: pct(ly, H) }}
              onPointerEnter={(e) => e.pointerType !== 'touch' && onHover(it.key)}
              onPointerLeave={(e) => e.pointerType !== 'touch' && onHover(null)}
              onFocus={() => onHover(it.key)}
              onBlur={() => onHover(null)}
              onClick={() => onPick(it.key)}
              aria-label={it.tag}
            >
              {it.tag}
            </button>
          );
        })}
      {explore &&
        numbers &&
        plate.items.flatMap((it) =>
          it.marks.map((m, i) => {
            const [mx, my] = st.at(m.at);
            return (
              <button
                key={`${it.key}-${i}`}
                className={`${s.num}${active === it.key ? ` ${s.isOn}` : ''}${it.ink ? ` ${s.isRed}` : ''}${markClass(marks[it.key], s.isMarkRed, s.isMarkOrange)}`}
                style={{ left: pct(mx, st.tw), top: pct(my, H) }}
                onPointerEnter={(e) => e.pointerType !== 'touch' && onHover(it.key)}
                onPointerLeave={(e) => e.pointerType !== 'touch' && onHover(null)}
                onFocus={() => onHover(it.key)}
                onBlur={() => onHover(null)}
                onClick={() => onPick(it.key)}
                aria-label={m.tag ?? it.tag}
              >
                {m.tag ?? it.tag}
              </button>
            );
          }),
        )}

      {mode === 'zer' && asked && (
        <span className={`${s.num} ${s.isAsked}${answered ? ` ${s.isAnswered}` : ''}`} style={{ left: pct(chipAt(asked)[0], st.tw), top: pct(chipAt(asked)[1], H), ...edge(chipAt(asked)[0]) }}>
          {answered ? asked.name : '?'}
        </span>
      )}
      {mode === 'non' && answered && asked && (
        <span className={`${s.num} ${s.isAsked} ${s.isAnswered}`} style={{ left: pct(chipAt(asked)[0], st.tw), top: pct(chipAt(asked)[1], H), ...edge(chipAt(asked)[0]) }}>
          {asked.name}
        </span>
      )}

      {missing && (
        <div className={s.missing}>
          <p>
            <b>Irudiak ez dira kargatu.</b>
          </p>
          <p>Sortzeko, PDFa izanda:</p>
          <code>python -I scripts/belortzioak/extract.py &quot;Belortzioak zuzenduta.pdf&quot;</code>
        </div>
      )}
    </div>
  );
}

// ---- the page --------------------------------------------------------------------------------------

export function Belortzioak() {
  const [scope, setScope] = useState<Scope>('denak');
  const [byDistance, setByDistance] = useState(false);
  const [sourcePage, setSourcePage] = useState('');
  const [plateId, setPlateId] = useState(BEL_PLATES[0].id);
  const [mode, setMode] = useState<Mode>('esploratu');
  const [style, setStyle] = useState<Style>('aukerak');
  const [labels, setLabels] = useState<'clean' | 'names' | 'numbers'>('clean');
  const [zoom, setZoom] = useState(1);
  const [search, setSearch] = useState('');
  const [cover, setCover] = useState(false);
  const [revealed, setRevealed] = useState<Set<string>>(new Set());
  const [hovered, setHovered] = useState<string | null>(null);
  const [legendFocus, setLegendFocus] = useState<string | null>(null);
  const [pinned, setPinned] = useState<string | null>(null);
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  /** Ikasketa modua: flashcards, one arrow at a time; null when off. */
  const [study, setStudy] = useState<StudySession | null>(null);
  const [cards, setCards] = useState<Cards>({});
  const [marks, setMarks] = useState<Marks>({});
  const [now, setNow] = useState(0);
  const [missing, setMissing] = useState(false);
  const [view, setView] = useState<View>('irudiak');
  const [relationScope, setRelationScope] = useState<'plate' | 'all'>('all');
  const [startKey, setStartKey] = useState<string | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const strip = useRef<HTMLOListElement>(null);
  const fusionNav = useRef<HTMLDivElement>(null);
  const layerNav = useRef<HTMLDivElement>(null);

  const q = quiz && !quiz.total ? null : quiz?.queue[0] ?? null;
  const sq = study?.queue[0] ?? null;
  const sourcePlate = plateOf(sq?.plate ?? q?.plate ?? plateId);
  const nearby = byDistance && !!sourcePlate.merge;
  const pages = useMemo(() => Object.keys(sourcePlate.imgTransforms ?? {})
    .filter((id) => sourcePlate.items.some((item) => item.from === id)).sort(), [sourcePlate]);
  const shown = useMemo(() => {
    const items = nearby ? nearbyItems(sourcePlate) : sourcePlate.items;
    const page = pages.length === 1 ? pages[0] : sourcePage;
    const transform = sourcePlate.imgTransforms?.[page];
    if (!transform) return nearby ? { ...sourcePlate, items } : sourcePlate;
    return {
      ...sourcePlate, img: page, imgM: transform, imgTransforms: { [page]: transform },
      items: items.filter((item) => item.from === page),
    };
  }, [sourcePlate, nearby, sourcePage, pages]);
  const asked = sq ? (itemOf(shown, sq.key) ?? null) : q ? (itemOf(shown, q.key) ?? null) : null;
  const merged = mergedOf(shown);
  const list = scope === 'fusio' ? BEL_MERGED.map((g) => g === merged ? shown : g.all) : scope === 'denak' ? BEL_PLATES : BEL_PLATES.filter((p) => p.system === scope);
  const query = search.trim().toLocaleLowerCase('eu');
  const visibleItems = !merged || !query || cover ? shown.items : shown.items.filter((it) =>
    [it.name, it.group, it.tag, KIND.get(it.kind!)?.title, ...(it.accept ?? [])].some((v) => v?.toLocaleLowerCase('eu').includes(query)));
  // A merged figure's numbers come from several copies (two "3"s), so it always shows names.
  const showNumbers = labels === 'numbers' && !merged;
  const at = list.findIndex((p) => p.id === shown.id);
  const active = hovered ?? pinned;
  const legendActive = legendFocus ?? pinned;
  const activeItem = active ? itemOf(shown, active) : undefined;
  const quizMode: Mode = sq ? 'zer' : q ? q.kind : mode;
  const studying = !!study && !!sq;
  const exploring = !quiz && !study && mode === 'esploratu';
  const clean = exploring && labels === 'clean';
  const pinnedItem = pinned ? itemOf(shown, pinned) : undefined;
  // The list remembers the last row visited while the pointer explores the drawing.
  const previewRow = (key: string) => {
    setLegendFocus(key);
    setHovered(key);
  };

  // Progress and preferences kept in this browser; whether this computer has the figures.
  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      setCards(readCards());
      setNow(clock());
      try {
        const st = window.localStorage.getItem(STYLE_KEY);
        if (st === 'aukerak' || st === 'buruz' || st === 'idatzi') setStyle(st);
        setMarks(JSON.parse(window.localStorage.getItem(studyKey(MARKS_KEY)) ?? '{}') as Marks);
      } catch {
        // Defaults are fine.
      }
      const hash = /^#egiturak(?:\/(.+))?$/.exec(window.location.hash);
      if (window.location.hash === '#loturak') setView('loturak');
      if (hash) {
        const k = hash[1] ? decodeURIComponent(hash[1]) : null;
        setStartKey(k && BEL_STRUCTURE_KEYS.has(k) ? k : null);
        setView('egiturak');
      }
      const want = new URLSearchParams(window.location.search).get('irudia');
      if (want && BEL_PLATES.some((p) => p.id === want)) setPlateId(want);
      const fused = want ? BEL_MERGED_PLATES.find((p) => p.id === want) : undefined;
      if (fused) {
        setScope('fusio');
        setPlateId(fused.id);
      }
    });
    fetch(imgOf(BEL_PLATES[0].id), { method: 'HEAD' })
      .then((r) => setMissing(!r.ok))
      .catch(() => setMissing(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  // A link to `#egiturak/<key>` followed on this page (only the hash changes, nothing reloads).
  useEffect(() => {
    const onHash = () => {
      if (window.location.hash === '#loturak') return setView('loturak');
      const hash = /^#egiturak(?:\/(.+))?$/.exec(window.location.hash);
      if (!hash) return setView('irudiak');
      const k = hash[1] ? decodeURIComponent(hash[1]) : null;
      setStartKey(k && BEL_STRUCTURE_KEYS.has(k) ? k : null);
      setView('egiturak');
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  // Another tab, or the account sync, rewrote the cards or the marks: show the stored copy.
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === null || e.key === studyKey(STORE)) setCards(readCards());
      if (e.key === null || e.key === studyKey(MARKS_KEY))
        try {
          setMarks(JSON.parse(window.localStorage.getItem(studyKey(MARKS_KEY)) ?? '{}') as Marks);
        } catch {}
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  // The next figure is fetched ahead, so stepping through does not flash.
  useEffect(() => {
    if (missing) return;
    const next = list[at + 1];
    if (next) new Image().src = imgOf(next.img ?? next.id);
  }, [at, list, missing]);

  useEffect(() => {
    for (const nav of [strip.current, fusionNav.current, layerNav.current]) {
      const on = nav?.querySelector<HTMLElement>('[aria-current="true"], [aria-pressed="true"]');
      if (!nav || !on) continue;
      const centerActive = () => {
        const row = nav.getBoundingClientRect();
        const rect = on.getBoundingClientRect();
        if (rect.left < row.left || rect.right > row.right) {
          nav.scrollLeft += rect.left - row.left + (rect.width - row.width) / 2;
        }
      };
      centerActive();
    }
  }, [shown.id, scope, view]);

  const known = (p: BelPlate) => p.items.filter((it) => (cards[it.key]?.b ?? 0) >= KNOWN).length;
  const pctKnown = (p: BelPlate) => Math.round((100 * known(p)) / Math.max(1, p.items.length));
  const studyPool = scope === 'fusio'
    ? shown.items.map((item) => ({ plate: shown, item }))
    : BEL_ITEMS.filter((x) => scope === 'denak' || scope === x.plate.system);
  const due = studyPool.filter((x) => cards[x.item.key] && cards[x.item.key].due <= now);

  /** By figure (the plates) or by structure (one structure in all its figures); `#egiturak/<key>` keeps it. */
  const showView = (v: View, key?: string | null) => {
    setView(v);
    if (v !== 'irudiak') {
      setQuiz(null);
      setStudy(null);
      setMode('esploratu');
      setHovered(null);
      setLegendFocus(null);
      if (key !== undefined) setStartKey(key && BEL_STRUCTURE_KEYS.has(key) ? key : null);
    }
    const url = new URL(window.location.href);
    url.hash = v === 'egiturak' && key ? `egiturak/${encodeURIComponent(key)}` : v === 'irudiak' ? '' : v;
    window.history.replaceState(null, '', url);
  };

  const open = (p: BelPlate, keep?: string) => {
    setSourcePage('');
    setSearch('');
    setLegendFocus(null);
    setZoom(1);
    setPlateId(p.id);
    setQuiz(null);
    setStudy(null);
    setRevealed(new Set());
    setHovered(null);
    setPinned(keep ?? null);
    const url = new URL(window.location.href);
    url.searchParams.set('irudia', p.id);
    window.history.replaceState(null, '', url);
  };

  const openOriginal = (plate: BelPlate, key?: string) => {
    showView('irudiak');
    setMode('esploratu');
    setScope('denak');
    open(plate, key);
  };
  const openFusion = (group: BelMerged) => {
    showView('irudiak');
    setMode('esploratu');
    setScope('fusio');
    setLabels('clean');
    open(group.all);
  };

  const fresh = (queue: Q[], review: boolean): Quiz | null => {
    if (!queue.length) return null;
    const first = queue[0];
    const p = plateOf(first.plate);
    return { review, queue, retried: [], options: optionsFor(p, itemOf(p, first.key)!), done: false, right: false, revealed: false, typed: '', picked: null, tap: null, ok: 0, n: 0, missed: [], total: queue.length };
  };

  const startPlate = (kind: 'zer' | 'non') => {
    setLegendFocus(null);
    setStudy(null);
    setMode(kind);
    setHovered(null);
    setPinned(null);
    const items = merged ? shown.items : shuffle(shown.items);
    setQuiz(fresh(items.map((it) => ({ plate: shown.id, key: it.key, kind })), false));
  };

  const startReview = () => {
    setLegendFocus(null);
    const t = clock();
    setNow(t);
    const scoped = studyPool;
    const dueNow = scoped.filter((x) => cards[x.item.key] && cards[x.item.key].due <= t).sort((a, b) => cards[a.item.key].due - cards[b.item.key].due);
    const weak = scoped.filter((x) => cards[x.item.key] && cards[x.item.key].due > t && cards[x.item.key].b < 3).sort((a, b) => cards[a.item.key].b - cards[b.item.key].b);
    const unseen = shuffle(scoped.filter((x) => !cards[x.item.key]));
    const pick = [...dueNow.slice(0, 20)];
    for (const x of [...weak, ...unseen]) {
      if (pick.length >= 15) break;
      if (!pick.includes(x)) pick.push(x);
    }
    const queue = shuffle(pick).map((x, i) => ({ plate: x.plate.id, key: x.item.key, kind: (i % 3 === 2 ? 'non' : 'zer') as 'zer' | 'non' }));
    setHovered(null);
    setPinned(null);
    setStudy(null);
    setQuiz(fresh(queue, true));
  };

  /** Ikasketa modua: what is due, then what is weak, then new cards, in the systems chosen above. */
  const startIkasketa = (only?: { plate: string; key: string }[]) => {
    setLegendFocus(null);
    const t = clock();
    setNow(t);
    const items = studyPool.map((x) => ({ plate: x.plate.id, key: x.item.key }));
    const retry = only?.map((ref) => merged && itemOf(shown, ref.key) ? { ...ref, plate: shown.id } : ref);
    setQuiz(null);
    setHovered(null);
    setPinned(null);
    const queue = retry ?? buildStudyQueue(items, cards, t);
    // Keep spaced selection, but visit the chosen structures in the fused legend's order.
    if (merged && !retry) {
      const selected = new Set(queue.map((ref) => ref.key));
      setStudy(startStudy(items.filter((ref) => selected.has(ref.key))));
    } else {
      setStudy(startStudy(queue));
    }
  };

  /** The student's verdict on the turned card: only the first try of a session moves its box. */
  const answerIkasketa = (knew: boolean) => {
    if (!study || !sq || !study.flipped) return;
    if (isFirstTry(study)) {
      const t = clock();
      const next = { ...cards, [sq.key]: grade(cards[sq.key], knew, t) };
      setCards(next);
      writeCards(next);
      setNow(t);
    }
    noteRecall(knew);
    setStudy(answerStudy(study, knew));
  };

  const settle = (right: boolean, patch: Partial<Quiz> = {}) => {
    if (!quiz || !q || quiz.done) return;
    const t = clock();
    const next = { ...cards, [q.key]: grade(cards[q.key], right, t) };
    setCards(next);
    writeCards(next);
    setNow(t);
    noteRecall(right);
    const firstTry = !quiz.retried.includes(q.key);
    setQuiz({
      ...quiz,
      ...patch,
      done: true,
      right,
      ok: quiz.ok + (right && firstTry ? 1 : 0),
      n: quiz.n + (firstTry ? 1 : 0),
      missed: !right && firstTry ? [...quiz.missed, q] : quiz.missed,
    });
  };

  /** A wrong mark the student knows was right (a typo, a synonym): counts as right after all. */
  const overrule = () => {
    if (!quiz || !q || !quiz.done || quiz.right) return;
    const t = clock();
    const prev = cards[q.key];
    const fixed = grade(prev ? { ...prev, b: Math.max(0, prev.b), bad: Math.max(0, prev.bad - 1) } : undefined, true, t);
    const next = { ...cards, [q.key]: fixed };
    setCards(next);
    writeCards(next);
    setQuiz({ ...quiz, right: true, ok: quiz.ok + 1, missed: quiz.missed.filter((m) => m.key !== q.key) });
  };

  const nextQuestion = () => {
    if (!quiz || !q) return;
    const rest = quiz.queue.slice(1);
    let retried = quiz.retried;
    // A miss comes back once, a few questions later.
    if (!quiz.right && !retried.includes(q.key)) {
      rest.splice(Math.min(rest.length, 3), 0, q);
      retried = [...retried, q.key];
    }
    const head = rest[0];
    const p = head ? plateOf(head.plate) : null;
    setQuiz({ ...quiz, queue: rest, retried, options: head && p ? optionsFor(p, itemOf(p, head.key)!) : [], done: false, right: false, revealed: false, typed: '', picked: null, tap: null });
  };

  const tapAt = (p: Pt) => {
    if (!quiz || !q || !asked) return;
    const { right, other } = evaluateBelLocation(shown, asked, p);
    settle(right, { tap: p, picked: other });
  };

  const chooseStyle = (v: Style) => {
    setStyle(v);
    try {
      window.localStorage.setItem(STYLE_KEY, v);
    } catch {
      // Not kept; fine.
    }
  };

  // Keys: ←/→ figures, L names ↔ numbers; in questions 1–4, space to turn, Enter next.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (view !== 'irudiak') return;
      const typing = e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement || e.target instanceof HTMLSelectElement;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (study) {
        if (typing) return;
        if (e.key === 'Escape') return setStudy(null);
        if (!sq) return;
        if (!study.flipped && (e.key === ' ' || e.key === 'Enter')) {
          e.preventDefault();
          setStudy(flipStudy(study));
        } else if (study.flipped && (e.key === '1' || e.key === '2')) answerIkasketa(e.key === '1');
        return;
      }
      if (quiz && q) {
        if (quiz.done && e.key === 'Enter') {
          e.preventDefault();
          nextQuestion();
          return;
        }
        if (typing) return;
        if (q.kind === 'zer' && !quiz.done && style === 'aukerak' && /^[1-4]$/.test(e.key)) {
          const name = quiz.options[Number(e.key) - 1];
          if (name) settle(name === asked?.name, { picked: name });
        }
        if (q.kind === 'zer' && style === 'buruz' && !quiz.done) {
          if (!quiz.revealed && (e.key === ' ' || e.key === 'Enter')) {
            e.preventDefault();
            setQuiz({ ...quiz, revealed: true });
          } else if (quiz.revealed && (e.key === '1' || e.key === '2')) settle(e.key === '1');
        }
        return;
      }
      if (typing) return;
      if (e.key === 'ArrowRight' && at < list.length - 1) open(list[at + 1]);
      if (e.key === 'ArrowLeft' && at > 0) open(list[at - 1]);
      if (e.key === 'Escape') {
        setLegendFocus(null);
        setPinned(null);
        setHovered(null);
        setZoom(1);
      }
      if ((e.key === 'l' || e.key === 'L') && exploring) {
        setLabels((v) => v === 'clean' ? 'names' : v === 'names' && !merged ? 'numbers' : 'clean');
        setZoom(1);
        setHovered(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  useEffect(() => {
    if (quiz && q?.kind === 'zer' && style === 'idatzi' && !quiz.done) input.current?.focus();
  }, [quiz, q, style]);

  const covered = (key: string) => cover && !revealed.has(key);
  const pick = (key: string) => {
    if (covered(key)) setRevealed((r) => new Set(r).add(key));
    setPinned((p) => (p === key ? null : key));
  };
  const mark = (key: string) => {
    // A covered name is uncovered first; marking starts on the next click.
    if (covered(key)) return setRevealed((r) => new Set(r).add(key));
    const next = { ...marks };
    const m = ((marks[key] ?? 0) + 1) % 3;
    if (m) next[key] = m as 1 | 2;
    else delete next[key];
    setMarks(next);
    try {
      window.localStorage.setItem(studyKey(MARKS_KEY), JSON.stringify(next));
    } catch {
      // Without storage the marks last until the page closes.
    }
  };
  const elsewhere = pinnedItem && !covered(pinnedItem.key) ? (SAME.get(structKey(pinnedItem.name)) ?? []).filter((x) => x.plate.id !== shown.id) : [];
  const finished = quiz && !q;

  return (
    <div className="landing">
      <LandNav current="belortzioak" help={<GuideButton tour="bel" />} />
      <TourHost tour="bel" />
      <section className={`ln-hero lab-hero plate-hero ${s.hero}`}>
        <h1>Belortzioak</h1>
        <p className="hero-lead">{BEL_PLATES.length} irudi · {BEL_ITEMS.length} egitura</p>
        <div className={s.viewBar}>
          <div className={s.viewSwitch} role="tablist" aria-label="Nola ikasi">
            <button role="tab" aria-selected={view === 'irudiak' && !merged} className={view === 'irudiak' && !merged ? 'is-on' : ''} onClick={() => merged ? openOriginal(plateOf(pinnedItem?.from ?? shown.img ?? merged.base), pinnedItem?.key) : showView('irudiak')}>
              <b>Irudika</b>
            </button>
            <button role="tab" aria-selected={view === 'irudiak' && !!merged} className={view === 'irudiak' && merged ? 'is-on' : ''} onClick={() => openFusion(fusionFor(shown))}>
              <b>Fusionatuak</b>
            </button>
            <button role="tab" aria-selected={view === 'egiturak'} className={view === 'egiturak' ? 'is-on' : ''} onClick={() => showView('egiturak', activeItem ? structKey(activeItem.name) : null)}>
              <b>Egituraka</b>
            </button>
            <button role="tab" aria-selected={view === 'loturak'} className={view === 'loturak' ? 'is-on' : ''} onClick={() => { setRelationScope('all'); showView('loturak'); }}>
              <b>Loturak</b>
            </button>
          </div>
          <nav className={s.viewLinks} aria-label="Irudiak lantzeko aukerak">
            <Link href="/irudiak/azkar?mota=bel" className={s.viewLink} title="Saio labur bat: egitura bat argituta, izena ezkutuan; hutsak lehenago itzultzen dira">
              <b>Saio azkarra&nbsp;→</b>
            </Link>
            <Link href="/irudiak/lehentasunak" className={s.viewLink} title="15. gaitik aurrerako irudi guztiak, PDFetakoak eta Belortzioak, lehentasun handienetik hasita">
              <b>Lehentasunez →</b>
            </Link>
            <Link href="/irudiak/gaia/15" className={s.viewLink} title="Gaika: apunteen atal bakoitza, PDFetako irudiekin eta Belortzioekin batera (15. gaitik aurrera)">
              <b>Gaika →</b>
            </Link>
          </nav>
        </div>
      </section>

      {view === 'loturak' ? (
        <BelRelations plate={shown} initialScope={relationScope} marks={marks} onOpen={openOriginal} onStructure={(k) => showView('egiturak', k)} />
      ) : view === 'egiturak' ? (
        <BelStructures key={startKey ?? ''} start={startKey} onOpen={openOriginal} />
      ) : (
      <section className={`lab plates ${s.lab}`}>
        <div className={`lab-controls ${s.controls}`}>
          {merged ? (
            <div ref={fusionNav} className={s.fusionNav} role="group" aria-label="Irudi fusionatuak" data-tour="bel-sistemak">
              {BEL_MERGED.map((g) => (
                <button key={g.id} aria-pressed={g === merged} disabled={studying || (!!quiz?.review && !finished)} onClick={() => openFusion(g)}>
                  {g.title.replace(', fusionatuta', '')} <small>{g.all.items.length}</small>
                </button>
              ))}
            </div>
          ) : <div className="qz-kinds" role="group" aria-label="Sistema" data-tour="bel-sistemak">
            {(['denak', ...BEL_SYSTEMS.map((x) => x.id)] as const).map((sc) => (
              <button
                key={sc}
                className={scope === sc ? 'is-on' : ''}
                onClick={() => {
                  setScope(sc);
                  if (sc !== 'denak' && shown.system !== sc) open(BEL_PLATES.find((p) => p.system === sc)!);
                }}
              >
                {sc === 'denak' ? 'Denak' : BEL_SYSTEMS.find((x) => x.id === sc)!.short}
              </button>
            ))}
          </div>}
          <button className={`btn small primary ${s.reviewBtn}${study ? ' is-on' : ''}`} data-tour="ikasketa" onClick={() => startIkasketa()} title="Txartelak: gezi bat argitzen da, izena pentsatu, buelta eman eta esan asmatu duzun. Huts egindakoak berriz agertzen dira.">
            Ikasketa modua
            {due.length > 0 && <span className={s.due}>{due.length}</span>}
          </button>
        </div>

        {merged ? (
          <div ref={layerNav} className={s.kinds} role="group" aria-label="Egitura mota" data-tour="bel-irudiak">
            <button className={sourcePlate === merged.all ? 'is-on' : ''} aria-pressed={sourcePlate === merged.all} onClick={() => open(merged.all)} disabled={studying || (!!quiz?.review && !finished)}>
              Denak <small>{merged.all.items.length}</small>
            </button>
            {merged.kinds.map((k) => {
              const def = KIND.get(k.kind)!;
              return (
                <button key={k.kind} className={sourcePlate === k.plate ? 'is-on' : ''} aria-pressed={sourcePlate === k.plate} style={{ ['--kc' as string]: def.color }} onClick={() => open(k.plate)} disabled={studying || (!!quiz?.review && !finished)}>
                  <i aria-hidden="true" />
                  {def.title} <small>{k.plate.items.length}</small>
                </button>
              );
            })}
          </div>
        ) : <ol className={`plate-strip ${s.strip}`} aria-label="Irudiak" ref={strip} data-tour="bel-irudiak">
          {list.map((p, i) => {
            const pc = pctKnown(p);
            return (
              <li key={p.id}>
                <button className={p.id === shown.id ? 'is-on' : ''} aria-label={p.title} aria-current={p.id === shown.id} onClick={() => open(p)} title={`${p.title} · ${p.items.length} egitura`} disabled={(!!quiz?.review && !finished) || studying}>
                  <span className="plate-strip-n">{i + 1}</span>
                  <span className="plate-strip-t">{p.title}</span>
                  {pc > 0 && <span className={`plate-best${pc === 100 ? ' is-full' : ''}`}>{pc}%</span>}
                </button>
              </li>
            );
          })}
        </ol>}

        <div className={`lab-main ${s.main}`}>
          <div className={s.viewer}>
            {exploring && (
              <div className={s.tools}>
                {hovered && activeItem && (
                  <span className={s.pointerLabel} role="status">
                    <b>{activeItem.tag}</b> {covered(activeItem.key) ? 'Sakatu izena ikusteko' : activeItem.name}
                    {activeItem.from && !covered(activeItem.key) && <small> · {Number(activeItem.from.slice(1))}. or.</small>}
                  </span>
                )}
                <div role="group" aria-label="Irudiaren etiketak">
                  <button aria-pressed={clean} onClick={() => setLabels('clean')}>Irudia</button>
                  <button aria-pressed={!clean && !showNumbers} onClick={() => { setLabels('names'); setZoom(1); }}>Izenak</button>
                  {!merged && <button aria-pressed={showNumbers} onClick={() => { setLabels('numbers'); setZoom(1); }}>Zenbakiak</button>}
                    <button onClick={() => { setRelationScope('plate'); showView('loturak'); }} className={s.practiceLink}>Loturak landu →</button>
                </div>
                {clean && (
                  <div role="group" aria-label="Zooma">
                    <button disabled={zoom === 1} aria-label="Txikitu" onClick={() => setZoom(zoom - 0.5)}>−</button>
                    <button aria-label="Berrezarri zooma" onClick={() => setZoom(1)}>{zoom * 100}%</button>
                    <button disabled={zoom === 4} aria-label="Handitu" onClick={() => setZoom(zoom + 0.5)}>+</button>
                  </div>
                )}
                {pages.length > 1 && (
                  <label className={s.pageLayer}>
                    Geruza
                    <select value={sourcePage} onChange={(e) => {
                      setSourcePage(e.target.value);
                      setHovered(null);
                      setPinned(null);
                      setLegendFocus(null);
                    }}>
                      <option value="">Denak</option>
                      {pages.map((id) => (
                        <option key={id} value={id}>{Number(id.slice(1))}. or. · {plateOf(id).title}</option>
                      ))}
                    </select>
                  </label>
                )}
              </div>
            )}
            <Figure
              key={`${shown.id}-${clean && zoom > 1 ? 'zoom' : 'fit'}`}
              plate={shown}
              mode={quizMode}
              numbers={showNumbers}
              clean={clean}
              zoom={clean ? zoom : 1}
              covered={covered}
              active={quiz ? null : active}
              onHover={setHovered}
              onPick={pick}
              marks={marks}
              asked={asked}
              answered={!!quiz?.done || !!quiz?.revealed || !!study?.flipped}
              tap={quiz?.tap ?? null}
              onTap={tapAt}
              missing={missing}
              tour="bel-irudia"
            />
            {exploring && (
              <div className={s.readout}>
                <div role="status">
                  {pinnedItem && pinnedItem.key !== hovered ? <><b>{pinnedItem.tag}</b> {covered(pinnedItem.key) ? 'Sakatu izena ikusteko' : pinnedItem.name}</> :
                    clean && zoom > 1 ? 'Arrastatu irudia mugitzeko' : 'Pasatu sagua egituraren gainetik edo ukitu irudian'}
                </div>
                {pinnedItem && <button onClick={() => setPinned(null)} aria-label="Kendu hautapena">×</button>}
              </div>
            )}
          </div>

          <aside className={`lab-side ${s.side}`}>
            <p className="kicker">
              {merged ? `${new Set(shown.items.map((it) => it.from)).size} irudi · ${shown.items.length} kokapen` : `${BEL_SYSTEMS.find((x) => x.id === shown.system)?.short} · ${shown.sub}`}
              {quiz?.review && !finished && <span className={s.reviewTag}>Errepasoa</span>}
              {study && <span className={s.reviewTag}>Ikasketa modua</span>}
            </p>
            <h2 className="lab-q">{shown.title}</h2>

            <div className={`seg ${s.modes}`} role="group" aria-label="Modua" data-tour="bel-moduak">
              <button className={!quiz && !study && mode === 'esploratu' ? 'is-on' : ''} onClick={() => (setMode('esploratu'), setQuiz(null), setStudy(null))}>
                Esploratu
              </button>
              <button className={!study && (quiz ? q?.kind === 'zer' && !quiz.review : mode === 'zer') ? 'is-on' : ''} onClick={() => startPlate('zer')}>
                Zer da?
              </button>
              <button className={!study && (quiz ? q?.kind === 'non' && !quiz.review : mode === 'non') ? 'is-on' : ''} onClick={() => startPlate('non')}>
                Non dago?
              </button>
            </div>

            {study && (
              <StudyCard
                study={study}
                item={asked}
                plate={shown}
                onFlip={() => setStudy(flipStudy(study))}
                onAnswer={answerIkasketa}
                onExit={() => setStudy(null)}
                onAgain={(only) => startIkasketa(only)}
                onMixed={startReview}
                onOpen={(key) => {
                  const x = findItem(key);
                  if (x) openOriginal(x.plate, key);
                }}
              />
            )}

            {!quiz && !study && mode === 'esploratu' && (
              <>
                {merged && (
                  <div className={`seg ${s.order}`} role="group" aria-label="Egituren ordena">
                    <button className={!nearby ? 'is-on' : ''} aria-pressed={!nearby} onClick={() => setByDistance(false)}>Motaren arabera</button>
                    <button className={nearby ? 'is-on' : ''} aria-pressed={nearby} onClick={() => setByDistance(true)}>Hurbiltasunaren arabera</button>
                  </div>
                )}
                <div className={s.listTitle}>
                  {merged && !cover ? (
                    <input type="search" value={search} placeholder="Bilatu egitura…" aria-label="Bilatu egitura" onChange={(e) => setSearch(e.target.value)} />
                  ) : <strong>Egiturak · {shown.items.length}</strong>}
                  <button aria-pressed={cover} onClick={() => { setCover(!cover); setRevealed(new Set()); }}>
                    {cover ? 'Erakutsi izenak' : 'Estali izenak'}
                  </button>
                </div>
                {merged && <p className="lab-keys">{nearby ? 'Egiturak irudian duten hurbiltasunaren arabera.' : 'Talde bakoitzean, goitik behera eta ezkerretik eskuinera.'}</p>}
                <ol key={`${shown.id}-${nearby}-${sourcePage}`} className={s.legend}>
                  {!visibleItems.length && <li className={s.noResults}>Ez dago bat datorren egiturarik.</li>}
                  {visibleItems.map((it, i) => {
                    const hidden = covered(it.key);
                    // Spatial order can interleave the original copies' headings.
                    const headOf = (x: BelItem | undefined) => (merged ? (x?.kind ? KIND.get(x.kind)!.title : undefined) : x?.group);
                    const head = !nearby && headOf(it) !== headOf(visibleItems[i - 1]) ? headOf(it) : null;
                    const category = nearby && !hidden ? headOf(it) : undefined;
                    const b = cards[it.key]?.b ?? 0;
                    return (
                      <Fragment key={it.key}>
                        {head && <li className={s.groupHead}>{head}</li>}
                        <li className={`${s.row} ${legendActive === it.key ? s.isOn : ''}${hidden ? ` ${s.isCovered}` : ''}`}
                          onPointerEnter={(e) => e.pointerType !== 'touch' && previewRow(it.key)}
                          onPointerLeave={() => setHovered(null)}>
                          <button onClick={() => { setLegendFocus(it.key); pick(it.key); }} aria-pressed={pinned === it.key} data-active={legendActive === it.key}
                            onFocus={(e) => e.currentTarget.matches(':focus-visible') && previewRow(it.key)} onBlur={() => setHovered(null)}
                            aria-label={hidden ? `${it.tag}: estalita, sakatu ikusteko` : `${it.tag}: ${it.name}${category ? `, ${category}` : ''}`}>
                            <span className={`num-chip${it.ink ? ` ${s.chipRed}` : ''}${markClass(marks[it.key], s.chipMarkRed, s.chipMarkOrange)}${it.kind ? ` ${s.chipKind}` : ''}`} style={kindColor(it)}>{it.tag}</span>
                            <span className={s.legendName}>{hidden ? 'Sakatu ikusteko' : it.name}{category && <small>{category}</small>}</span>
                            {it.from && !hidden && <small className={s.source} title={plateOf(it.from).title}>{Number(it.from.slice(1))}. or.</small>}
                            {cards[it.key] && <span className={`${s.meter} ${b >= KNOWN ? s.isKnown : s.isWeak}`} title={b >= KNOWN ? 'Badakizu' : 'Errepasatzeko'} />}
                          </button>
                          {!hidden && (
                            <button className={s.flag} onClick={() => mark(it.key)}
                              title="Markatu gorriz, laranjaz edo kendu marka"
                              aria-label={`${it.name} · ${marks[it.key] === 1 ? 'Gorria' : marks[it.key] === 2 ? 'Laranja' : 'Markatu'}`}>
                              <svg width="16" height="16" viewBox="0 0 20 20" fill={marks[it.key] === 1 ? '#c83232' : marks[it.key] === 2 ? '#ee9612' : 'none'} stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true">
                                <path d="M5 17V3h10v14l-5-3.5Z" />
                              </svg>
                            </button>
                          )}
                        </li>
                      </Fragment>
                    );
                  })}
                </ol>
                {!cover && !!shown.unlocated?.length && (
                  <div className={s.unlocated}>
                    <p>Irudian kokapen zehatzik gabe ageri dira legendan.</p>
                    <ul>
                      {shown.unlocated.map(({ tag, name }) => <li key={name}>{tag && `${tag}. `}{name}</li>)}
                    </ul>
                  </div>
                )}
                {elsewhere.length > 0 && pinnedItem && (
                  <div className={s.elsewhere}>
                    <span>«{pinnedItem.name}» beste irudietan</span>
                    {elsewhere.map((x) => (
                      <button key={x.item.key} className="btn small ghost" onClick={() => openOriginal(x.plate, x.item.key)}>
                        {x.plate.title}
                      </button>
                    ))}
                    <button className="btn small" onClick={() => showView('egiturak', structKey(pinnedItem.name))} title="Egitura hau agertzen den irudi guztiak, ondoz ondo, ondokoekin eta apunteekin">
                      Guztiak batera →
                    </button>
                  </div>
                )}
                <p className={s.markHint}>
                  <i aria-hidden="true" />
                  <i aria-hidden="true" />
                  Markak · gorria → laranja → kendu
                </p>
                <p className={`lab-keys ${s.keysHint}`}>← → irudiak · L etiketak · Esc berrezarri</p>
              </>
            )}

            {!quiz && !study && mode !== 'esploratu' && (
              <button className="btn primary" onClick={() => startPlate(mode as 'zer' | 'non')}>
                Hasi
              </button>
            )}

            {quiz && !quiz.total && <p className="muted">Ez dago errepasatzeko ezer oraindik.</p>}

            {quiz && q && asked && (
              <>
                <p className="plate-progress">
                  {quiz.ok}/{quiz.n} zuzen · {quiz.queue.length} falta
                </p>
                {q.kind === 'zer' && (
                  <div className={`seg ${s.styles}`} role="group" aria-label="Erantzuteko era">
                    {(
                      [
                        ['aukerak', 'Aukerak', 'Lau aukeren artean'],
                        ['buruz', 'Buruz', 'Pentsatu izena, ikusi eta esan asmatu duzun'],
                        ['idatzi', 'Idatzi', 'Idatzi izena'],
                      ] as [Style, string, string][]
                    ).map(([v, label, title]) => (
                      <button key={v} className={style === v ? 'is-on' : ''} title={title} onClick={() => chooseStyle(v)} disabled={quiz.done || quiz.revealed}>
                        {label}
                      </button>
                    ))}
                  </div>
                )}
                <h3 className="plate-ask">{q.kind === 'zer' ? 'Zer seinalatzen du geziak?' : <>Non dago «{asked.name}»? Sakatu irudian.</>}</h3>

                {q.kind === 'zer' && style === 'aukerak' && (
                  <div className="quiz-options">
                    {quiz.options.map((name, k) => {
                      const state = !quiz.done ? '' : name === asked.name ? ' is-right' : name === quiz.picked ? ' is-wrong' : ' is-faded';
                      return (
                        <button key={name} className={`quiz-option${state}`} disabled={quiz.done} onClick={() => settle(name === asked.name, { picked: name })}>
                          <span className="opt-letter">{k + 1}</span>
                          {name}
                        </button>
                      );
                    })}
                  </div>
                )}

                {q.kind === 'zer' && style === 'buruz' && !quiz.done && (
                  <div className="lab-actions">
                    {!quiz.revealed ? (
                      <button className="btn primary" onClick={() => setQuiz({ ...quiz, revealed: true })} autoFocus>
                        Erakutsi izena
                      </button>
                    ) : (
                      <>
                        <p className={s.flip}>{asked.name}</p>
                        <button className={`btn ${s.yes}`} onClick={() => settle(true)}>
                          Banekien
                        </button>
                        <button className={`btn ${s.no}`} onClick={() => settle(false)}>
                          Ez nekien
                        </button>
                      </>
                    )}
                  </div>
                )}

                {q.kind === 'zer' && style === 'idatzi' && (
                  <form
                    className={s.typeForm}
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!quiz.done && quiz.typed.trim()) settle(matchesName(quiz.typed, asked));
                    }}
                  >
                    <input
                      ref={input}
                      value={quiz.typed}
                      onChange={(e) => setQuiz({ ...quiz, typed: e.target.value })}
                      disabled={quiz.done}
                      placeholder="Egituraren izena…"
                      aria-label="Egituraren izena"
                      autoComplete="off"
                      spellCheck={false}
                    />
                    {!quiz.done && (
                      <div className="lab-actions">
                        <button type="submit" className="btn primary small" disabled={!quiz.typed.trim()}>
                          Egiaztatu
                        </button>
                        <button type="button" className="btn small ghost" onClick={() => settle(false)}>
                          Ez dakit
                        </button>
                      </div>
                    )}
                  </form>
                )}

                {quiz.done && (
                  <div className={`quiz-expl${quiz.right ? ' ok' : ' bad'}`}>
                    <p>
                      <b>{quiz.right ? 'Bai!' : 'Ez.'}</b> {asked.group ? `${asked.group} · ` : ''}
                      <b>{asked.name}</b>
                      {q.kind === 'non' && !quiz.right && quiz.picked && <> · sakatutakoa: {itemOf(shown, quiz.picked)?.name}</>}
                      {q.kind === 'non' && !quiz.right && !quiz.picked && <> · argituta dago irudian</>}
                    </p>
                    {!quiz.right && q.kind === 'zer' && style !== 'aukerak' && (
                      <button className="btn small ghost" onClick={overrule} title="Zuzena zen (idazkera, sinonimoa…)">
                        Ondo neukan
                      </button>
                    )}
                  </div>
                )}
                {quiz.done && (
                  <div className="lab-actions">
                    <button className="btn primary" onClick={nextQuestion} autoFocus={style !== 'idatzi'}>
                      Hurrengoa →
                    </button>
                  </div>
                )}
                <p className="lab-keys">{q.kind === 'zer' ? (style === 'aukerak' ? 'Teklak: 1–4 erantzun · Enter hurrengoa' : style === 'buruz' ? 'Teklak: zuriunea erakutsi · 1 banekien · 2 ez nekien · Enter hurrengoa' : 'Enter egiaztatu / hurrengoa') : 'Sakatu egituraren gainean · Enter hurrengoa'}</p>
              </>
            )}

            {finished && quiz && (
              <div className="plate-done">
                <p className="plate-score">
                  {quiz.total - quiz.missed.length}/{quiz.total} <small>lehen saiakeran</small>
                </p>
                {quiz.missed.length > 0 ? (
                  <>
                    <p className="muted">Berriz begiratu:</p>
                    <ul className={s.missed}>
                      {quiz.missed.map((m) => {
                        const x = findItem(m.key);
                        if (!x) return null;
                        return (
                          <li key={m.key}>
                            <button onClick={() => openOriginal(x.plate, m.key)}>
                              <span className={`num-chip${x.item.ink ? ` ${s.chipRed}` : ''}`}>{x.item.tag}</span> {x.item.name} <small>· {x.plate.title}</small>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </>
                ) : (
                  <p className="muted">Dena lehen saiakeran. Bikain.</p>
                )}
                <div className="lab-actions">
                  {quiz.missed.length > 0 && (
                    <button className="btn small" onClick={() => setQuiz(fresh(shuffle(quiz.missed), quiz.review))}>
                      Hutsak berriz
                    </button>
                  )}
                  {quiz.review ? (
                    <button className="btn small" onClick={startReview}>
                      Beste errepaso bat
                    </button>
                  ) : (
                    <button className="btn small" onClick={() => startPlate(mode === 'non' ? 'non' : 'zer')}>
                      Berriz
                    </button>
                  )}
                  {!quiz.review && at < list.length - 1 && (
                    <button className="btn primary small" onClick={() => open(list[at + 1])}>
                      Hurrengo irudia →
                    </button>
                  )}
                </div>
              </div>
            )}

            <div className="plate-foot">
              <div className="plate-nav">
                <button className="btn small ghost" disabled={at <= 0 || (!!quiz?.review && !finished) || studying} onClick={() => open(list[at - 1])} aria-label="Aurreko irudia">
                  ←
                </button>
                <span>
                  {at + 1} / {list.length}
                </span>
                <button className="btn small ghost" disabled={at >= list.length - 1 || (!!quiz?.review && !finished) || studying} onClick={() => open(list[at + 1])} aria-label="Hurrengo irudia">
                  →
                </button>
              </div>
              <span className={s.known}>
                {known(shown)}/{shown.items.length} ikasita
              </span>
            </div>
          </aside>
        </div>
        {merged && exploring && (
          <div className={s.sources}>
            <section>
              <h3>Jatorrizko irudiak</h3>
              {Object.keys(sourcePlate.imgTransforms ?? {}).map((id) => (
                <button key={id} onClick={() => openOriginal(plateOf(id), pinnedItem?.from === id ? pinnedItem.key : undefined)}>
                  <small>{Number(id.slice(1))}. or.</small> {plateOf(id).title}
                </button>
              ))}
            </section>
            {!!merged.companionPlates.length && (
              <section>
                <h3>Enbrioi bera beste ikuspegi batetik</h3>
                {merged.companionPlates.map((p) => (
                  <button key={p.id} onClick={() => openOriginal(p)}><small>{Number(p.id.slice(1))}. or.</small> {p.title}</button>
                ))}
              </section>
            )}
          </div>
        )}
      </section>
      )}
      <LandFoot>
        <p>Irudiak ikasgaikoak dira. Aurrerapena nabigatzaile honetan gordetzen da (eta zure kontuan, saioa hasita baduzu).</p>
      </LandFoot>
    </div>
  );
}
