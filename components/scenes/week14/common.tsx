'use client';

import { useContext, useEffect, useState } from 'react';
import { Note, type SceneProps } from '@/components/kit';
import { GhostContext, SceneContext } from '@/components/kit/context';
import { TaughtOnly } from '@/lib/sim/taught-context';
import { Loading3D, heldFlight, RUN_ON_MS, useContinuing, type At3 } from '@/components/kit/three/Stage3D';
import { ModelView, cameraAt, type CalloutSpec } from '@/components/scenes/week10/Heart3D';
import { ColourKey } from '@/components/scenes/week12/common';
import { mixHex } from '@/components/scenes/week10/model3d';
import { seg } from '@/lib/sim/anim';
import { readingStop } from '@/lib/sim/beat-completion';
import { EMBRYO5, sectionMatrix } from '@/lib/three-d/embryo5';
import { flyIn, reveal, type Plane } from '@/lib/three-d/flyin';
import { useGeoReady } from '@/lib/three-d/offthread';
import { fitCamera, pointsOf, type FitSpec } from '@/lib/three-d/framing';
import type { Camera3, V3 } from '@/lib/three-d/math';
import type { Site } from '@/lib/three-d/place';
import type { Item3, Look3 } from '@/lib/three-d/scene';
import { GC, gutModel, type GutOpts, type GutPose } from './gut3d';

export { cameraAt, orbit, type CalloutSpec } from '@/components/scenes/week10/Heart3D';
export { vis } from '@/components/scenes/week10/common';
export { ColourKey };

/** Every 3D view of topic 14 shares one continuity: a stage change glides the camera, never cuts. */
export const CONT = 'digestioa-14';

/** Colour keys of the topic. */
export const KEY14 = {
  endo: [{ color: GC.endo, text: 'endodermoa' }],
  three: [
    { color: GC.fore, text: 'aurreko hestea' },
    { color: GC.mid, text: 'bitarteko hestea' },
    { color: GC.hind, text: 'atzeko hestea' },
  ],
  four: [
    { color: GC.pharynx, text: 'faringe hestea' },
    { color: GC.fore, text: 'aurreko hestea' },
    { color: GC.mid, text: 'bitarteko hestea' },
    { color: GC.hind, text: 'atzeko hestea' },
  ],
  arteries: [
    { color: GC.fore, text: 'enbor zeliakoa → aurreko hestea' },
    { color: GC.mid, text: 'goiko a. mesenterikoa → bitarteko hestea' },
    { color: GC.hind, text: 'beheko a. mesenterikoa → atzeko hestea' },
  ],
  peritoneum: [
    { color: GC.cavity, text: 'peritoneo barrunbea' },
    { color: GC.visceral, text: 'errai peritoneoa' },
    { color: GC.parietal, text: 'paretako peritoneoa' },
    { color: GC.septum, text: 'septum transversuma' },
  ],
} as const;

type Num<T> = { [K in keyof T as T[K] extends number | undefined ? K : never]?: number };
export type PoseTo<P = GutPose> = Partial<P>;
export type OptsTo<O = GutOpts> = Num<O>;

export interface NameSpec {
  id: string;
  /** The model point (defaults to the id). */
  p?: string | V3;
  text?: string;
  sub?: string;
  small?: boolean;
  key?: string;
  /** When in the step the name comes in (0..1 of the step; default 0): said → shown. */
  from?: number;
  /** When in the step the name leaves (0..1; default 1): the thing it names is gone by then. */
  until?: number;
}

export interface Step<P = GutPose, O = GutOpts> {
  /** Pose and context the step animates to (from wherever the previous steps left them). */
  to?: PoseTo<P>;
  opts?: OptsTo<O>;
  /** When in the step the change runs (0..1 of the step; default 0.08–0.7). */
  run?: readonly [number, number];
  /** Move this section plane during the camera glide, before the anatomy changes. */
  cutFirst?: keyof P;
  /** Absolute scene times for an overlay that moves independently of the pose. */
  study?: readonly [number, number];
  /** Smooth endpoint velocities with less acceleration through the middle of a long move. */
  steady?: boolean;
  cam: Camera3;
  /**
   * What the camera frames when the stage fits its views (`StageSpec.fit`): these ids or groups (default: the
   * step's lit set `dim`, else every named structure), or false to keep `cam` exactly as written.
   */
  fit?: string[] | false;
  /**
   * A paired model (two gonads, two ducts): frame only the embryo's left (1) or right (−1) copy of what the step
   * is about, with the midline. The detail is the same on both sides; framed together it is too small to see.
   */
  half?: 1 | -1;
  glide?: number;
  names?: (string | NameSpec)[];
  note?: string;
  /**
   * Topics 15+: the foot note in the default "taught this year" mode, when `note` also states what the notes set in
   * blue or grey (null: no note then). Kept in step with the beat's `plain` wording.
   */
  plainNote?: string | null;
  /** Topics 15+: the step's names and lit set in the default "taught this year" mode, when the full ones show what the notes set in blue or grey. */
  plainNames?: (string | NameSpec)[];
  plainDim?: string[];
  warn?: boolean;
  /** Only these ids or groups at full strength; the rest see-through. */
  dim?: string[];
  /** Small words at model points (the notes' figure letters, borders). */
  marks?: { p: V3 | string; text: string; dx?: number; dy?: number }[];
  caption?: string;
  key?: readonly { color: string; text: string }[];
  keyTitle?: string;
}

export interface StageSpec<P = GutPose, O = GutOpts> {
  /** Step starts (stage time, 0..1); one per step. */
  S: readonly number[];
  pose: P;
  opts: O;
  steps: Step<P, O>[];
  caption: string;
  /** Optional motion relative to a moving anatomical landmark. Keep one point of truth for both
   * scrubbing and playback, before any manual orbit or hand-off to a different stage. */
  follow?: (pose: P, t: number, guided: Camera3, reduced: boolean) => Camera3;
  key?: readonly { color: string; text: string }[];
  keyTitle?: string;
  /** Extra overlay. */
  over?: (t: number, at: At3, pose: P, points: PoseModel['pts']) => React.ReactNode;
  /**
   * A 2D inset synced with the pose (the live transverse section): how much it shows and what it draws, given
   * the step's lit ids. While it shows, the left name column keeps above it (`left`).
   */
  section?: (t: number, pose: P, lit: readonly string[] | null) => { show: number; node: React.ReactNode; left: [number, number] } | null;
  /** Other axes than the body's (a section block whose up is dorsal): the frame's edge pills and the axis key. */
  axes?: React.ComponentProps<typeof ModelView>['axes'];
  /** The right name column's span (top, bottom), to keep it above the camera keys. */
  right?: [number, number];
  /** The left name column's span, where something of the stage's own takes its lower part. */
  left?: [number, number];
  /**
   * Name dots held to the hover rule (topics 15 on): the pointer on a dot lights its own structure, with its own
   * surface a few pixels round it (lib/three-d/occlusion.ts `visibleAnchor`, audited by tests/anchors3d).
   */
  strictAnchors?: boolean;
  /** Topic 14: how much closer than its specs the cameras sit (default 0.82; 1 keeps them as written). */
  near?: number;
  /**
   * "Where in the body is this?": the stage opens on the whole embryo seen from outside, the region glows, the
   * embryo turns to glass and fades while the camera flies in to the first step's view (as topics 7 and 9 do).
   */
  where?: Where;
  /** The rendering (topics 15 on: ambient occlusion); omitted = topic 14's look. */
  look?: Look3;
  /**
   * Topics 15 on: each step's camera keeps its direction but is brought to frame what the step is about (see
   * `Step.fit`) in the free middle of the frame, at the step's end pose. Omitted or false: cameras as written.
   */
  fit?: FitSpec | false;
  /**
   * Topic 16 on: where this stage's model sits in the topic's shared body (lib/three-d/place.ts). Reached from
   * another 3D stage of the topic, the view takes over by one camera flight (Stage3D `Handover`): the model
   * just left fades where it belongs while this one appears, no cross-fade of two pictures; and on the same
   * model the pose runs on from where the stage before left it.
   */
  site?: Site;
  /** Said at the foot while the camera flies in from another model ("we cut the ridge across here"). */
  arrive?: string;
}

/** Where a model sits in the 5-week embryo (lib/three-d/embryo5) for the fly-in that opens a stage. */
export interface Where {
  /** The angle along the embryo's curled body axis that sits at `at` (neck ≈ 1.2, mid-trunk 0, tail ≈ −2). */
  th: number;
  /** The model point where the body's axis at θ falls. */
  at: V3;
  /**
   * The model's axes: 'trunk' (x left, y cranial, z ventral; the default), 'block' (x left, y dorsal, z cranial)
   * or 'perineum' (x left, y ventral, z caudal: the external genitalia seen from below).
   */
  frame?: 'trunk' | 'block' | 'perineum';
  /** Model units per embryo unit (default 1). */
  scale?: number;
  /** The region's glowing faces, in model space. */
  planes?: Plane[];
  /** The bottom note while the embryo shows: what this view is and where it lies. */
  note: string;
  /** Stage time the fly-in takes (default 0.07: three or four seconds). */
  span?: number;
}

const FRAMES = {
  trunk: { lateral: [1, 0, 0] as V3, dorsal: [0, 0, -1] as V3, cranial: [0, 1, 0] as V3 },
  block: { lateral: [1, 0, 0] as V3, dorsal: [0, 1, 0] as V3, cranial: [0, 0, 1] as V3 },
  perineum: { lateral: [1, 0, 0] as V3, dorsal: [0, -1, 0] as V3, cranial: [0, 0, -1] as V3 },
};

/** The matrix that puts the 5-week embryo into a model's space (see `Where`). */
const placeOf = (W: Where) => {
  const f = FRAMES[W.frame ?? 'trunk'];
  return sectionMatrix(W.th, W.at, f.lateral, f.dorsal, W.scale ?? 1);
};

/** The fly-in at stage time t, onto the view's own camera (null when the stage has none). */
function whereAt(W: Where | undefined, t: number, reduced: boolean, end: Camera3) {
  if (!W) return null;
  const f = FRAMES[W.frame ?? 'trunk'];
  const s = W.scale ?? 1;
  const M = placeOf(W);
  const u = reduced ? 1 : seg(t, 0, W.span ?? 0.07, (q) => q);
  return flyIn(u, M, end, W.planes ?? [], { dist: 17 * s, cranial: f.cranial, dorsal: f.dorsal });
}

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

/** What each topic's posed view last showed (by continuity): the next stage on the same model runs on from it. */
const lastPosed = new Map<string, { site: string; pose: object; opts: object; lit?: readonly string[] | null }>();
const easeInOut = (x: number) => x * x * x * (x * (x * 6 - 15) + 10);
/** `to`, with its numbers on the way from `from`'s. */
function runOn<T extends object>(from: object, to: T, k: number): T {
  if (k >= 1) return to;
  const out = { ...to } as Record<string, unknown>;
  for (const [key, v] of Object.entries(to)) {
    const a = (from as Record<string, unknown>)[key];
    if (typeof v === 'number' && typeof a === 'number') out[key] = lerp(a, v, k);
    // A switch (which side the wall is on, …) turns over at mid-run, when the camera coming round is edge-on to it.
    else if (k < 0.5 && (typeof v === 'boolean' || typeof v === 'string') && typeof a === typeof v) out[key] = a;
  }
  // … and one the new stage does not set at all (it was on, now it is off) stays on as long.
  if (k < 0.5) for (const [key, a] of Object.entries(from)) if (a === true && !(key in out)) out[key] = a;
  return out as T;
}

/** The step that holds stage time t. */
export const stepAt = (S: readonly number[], t: number) => {
  let i = 0;
  for (let k = 0; k < S.length; k++) if (t >= S[k]) i = k;
  return i;
};

/** The pose and options of the moment: every step's change applied in order, each eased over its own window. */
export function poseAt<P = GutPose, O = GutOpts>(spec: Pick<StageSpec<P, O>, 'S' | 'pose' | 'opts' | 'steps'>, t: number): { pose: P; opts: O } {
  const pose: P = { ...spec.pose };
  const opts: O = { ...spec.opts };
  spec.steps.forEach((st, k) => {
    const a = spec.S[k];
    const b = spec.S[k + 1] ?? 1;
    const run = st.run ?? [0.08, 0.7];
    if (st.cutFirst && st.to && run[0] > 0 && t > a) {
      const key = st.cutFirst;
      const target = st.to[key];
      const start = pose[key];
      if (typeof start === 'number' && typeof target === 'number') {
        const cut = seg(t, a, a + run[0] * (b - a), smoothTravel);
        pose[key] = (cut === 1 ? target : lerp(start, target, cut)) as P[keyof P];
      }
    }
    const u = seg(t, a + run[0] * (b - a), a + run[1] * (b - a), st.steady ? smoothTravel : undefined);
    if (u <= 0) return;
    // At a reading stop use exact target values, including zero and cut-plane sentinels.
    if (st.steady && u === 1) {
      if (st.to) Object.assign(pose as object, st.to);
      if (st.opts) Object.assign(opts as object, st.opts);
      return;
    }
    if (st.to) for (const [key, v] of Object.entries(st.to)) (pose as unknown as Record<string, number>)[key] = lerp((pose as unknown as Record<string, number>)[key], v as number, u);
    if (st.opts) for (const [key, v] of Object.entries(st.opts)) (opts as unknown as Record<string, number>)[key] = lerp(((opts as unknown as Record<string, number>)[key] ?? 0) as number, v as number, u);
  });
  return { pose, opts };
}

/** The stage's end pose (the next stage starts from it). */
export const endPose = <P = GutPose, O = GutOpts>(spec: Pick<StageSpec<P, O>, 'S' | 'pose' | 'opts' | 'steps'>) => poseAt(spec, 1);

/** What a stage's model function returns. */
export interface PoseModel {
  items: Item3[];
  pts: Record<string, V3>;
}

/**
 * While a step lights some structures, everything else turns to a neutral grey glass instead of a darker copy of
 * its own colour: the lit things keep the only strong colours on screen (as topics 12–13 read), and a stack of
 * see-through red and brown layers no longer muddies the picture. Opacity is the model's own (unchanged).
 */
const SLATE = '#9aa4b6';
const SLATE_DEEP = '#2f3644';
function recede(items: Item3[], dim: { ids: readonly string[]; k: number } | null): Item3[] {
  if (!dim || dim.k <= 0.001) return items;
  const k = 0.6 * dim.k;
  const lit = (it: Item3) => !!it.id && (dim.ids.includes(it.id) || (it.groups ?? []).some((g) => dim.ids.includes(g)));
  return items.map((it) => (it.stream || it.ground || it.calm || lit(it) ? it : { ...it, color: mixHex(it.color, SLATE, k), deep: mixHex(it.deep ?? it.color, SLATE_DEEP, k) }));
}

/** Topic 14's cameras sit a little closer than their specs say: the gut fills more of the frame. */
const closer = (cam: Camera3, k: number): Camera3 =>
  k === 1 ? cam : { ...cam, eye: [cam.target[0] + (cam.eye[0] - cam.target[0]) * k, cam.target[1] + (cam.eye[1] - cam.target[1]) * k, cam.target[2] + (cam.eye[2] - cam.target[2]) * k] };

/** A step's camera fitted to what it shows at the end of its change (see `StageSpec.fit`). */
function fitStep<P, O extends { dim?: { ids: readonly string[]; k: number } | null }>(spec: StageSpec<P, O>, build: (pose: P, opts: O) => PoseModel, k: number, cam: Camera3): Camera3 {
  const st = spec.steps[k];
  if (!spec.fit || st.fit === false) return cam;
  const a = spec.S[k];
  const b = spec.S[k + 1] ?? 1;
  const { pose, opts } = poseAt(spec, a + (st.run?.[1] ?? 0.7) * (b - a) + 0.002);
  const model = build(pose, { ...opts, dim: null });
  const items = model.items;
  const ids = st.fit ?? st.dim ?? null;
  const seen = (it: Item3) => !!it.id && !it.quiet && (it.opacity ?? 1) * (it.show ?? 1) > 0.2;
  let pts = pointsOf(items, (it) => (spec.fit && spec.fit.ground && it.ground) || (seen(it) && (!ids || ids.includes(it.id!) || (it.groups ?? []).some((g) => ids.includes(g)))));
  if (pts.length < 9) pts = pointsOf(items, seen);
  if (st.half) {
    const side: number[] = [];
    for (let i = 0; i < pts.length; i += 3) if (pts[i] * st.half > -0.12) side.push(pts[i], pts[i + 1], pts[i + 2]);
    if (side.length >= 27) pts = new Float32Array(side);
  }
  // Whatever the step names, and every drawn structure's naming point the written camera shows, stays in the
  // frame: a closer view must not cut off what the step's text or names point at.
  const drawn = new Set(items.filter(seen).flatMap((it) => [it.id!, ...(it.groups ?? [])]));
  const named = (st.names ?? []).map((n) => (typeof n === 'string' ? { id: n } : n)).map((n) => (Array.isArray(n.p) ? (n.p as V3) : model.pts[(n.p as string | undefined) ?? n.id]));
  const keep = [...named, ...Object.entries(model.pts).filter(([id]) => drawn.has(id)).map(([, p]) => p)].filter((p): p is V3 => !!p);
  return fitCamera(cam, pts, spec.fit, keep);
}

/** Keep the middle of a move slow enough to follow. */
const smoothTravel = (u: number) => u * u * (3 - 2 * u);

/** Leave the finished model and its labels on screen during manual and narrated reading holds. */
function forReading<P, O>(spec: StageSpec<P, O>): StageSpec<P, O> {
  const steps = spec.steps.map((st, k): Step<P, O> => {
    const a = spec.S[k], b = spec.S[k + 1] ?? 1, span = b - a;
    const stop = b === 1 ? 1 : (readingStop(a, b) - a) / span;
    const [start, end] = st.run ?? [0.08, 0.7];
    const finish = Math.min(end, stop - 0.015);
    const run: [number, number] = [Math.min(start, finish * 0.8), finish];
    return { ...st, run, steady: true, glide: Math.min(st.glide ?? 0.035, span * 0.45) };
  });
  return { ...spec, steps };
}

/** A mounted view only keeps its last pose. Camera motion, labels and pointer changes need no new geometry. */
function lastModel<P, O>(build: (pose: P, opts: O) => PoseModel) {
  let prev: { key: string; model: PoseModel } | undefined;
  return (pose: P, opts: O) => {
    const key = JSON.stringify([pose, opts]);
    if (prev?.key !== key) prev = { key, model: build(pose, opts) };
    return prev.model;
  };
}

/** A whole stage on the gut model: a camera key per step, names said then shown, one note per step. */
export function gutStage(spec: StageSpec) {
  return poseStage(spec, (pose, opts) => gutModel(pose, opts), true);
}

/**
 * A whole stage on any posed model (the embryo's gut, the trunk's foregut): a camera key per step, names said
 * then shown, one note per step, the step's lit set. `embryo`: the model uses the shared week-5 embryo body.
 * `continuity`: the topic's camera continuity (topics 15–16 use the same machinery with their own).
 */
export function poseStage<P, O extends { dim?: { ids: readonly string[]; k: number } | null }>(source: StageSpec<P, O>, build: (pose: P, opts: O) => PoseModel, embryo = false, continuity = CONT) {
  const spec = forReading(source);
  const { S } = spec;
  // The steps as the default "taught this year" mode shows them (topics 15+): plain notes, names and lit sets.
  const taughtSteps = spec.steps.map((s) => ({
    ...s,
    note: s.plainNote !== undefined ? (s.plainNote ?? undefined) : s.note,
    names: s.plainNames ?? s.names,
    dim: s.plainDim ?? s.dim,
  }));
  const steps = spec.steps;
  // The steps' cameras, fitted once (on first draw) to what each step shows at its end.
  const fitted: Camera3[] = [];
  const site = spec.site;
  const place = site?.place ?? (spec.where ? placeOf(spec.where) : undefined);
  const handover = site ? { cut: site.cut, note: spec.arrive } : undefined;
  const near = continuity === CONT ? (spec.near ?? 0.82) : 1;
  const fittedCamera = (k: number) => (fitted[k] ??= fitStep(spec, build, k, closer(steps[k].cam, near)));
  function View({ t, reduced }: SceneProps) {
    const continuing = useContinuing(continuity);
    const ghost = useContext(GhostContext);
    const { studyMotion, numberOf } = useContext(SceneContext);
    const studying = studyMotion && !ghost;
    const taught = useContext(TaughtOnly);
    const steps = taught ? taughtSteps : spec.steps;
    const i = stepAt(S, t);
    const st = steps[i];
    const now = poseAt(spec, t);
    // Played on from another stage on the same model: the pose runs on from where that one left it.
    const [from] = useState(() => {
      const l = site && continuing && !reduced ? lastPosed.get(continuity) : undefined;
      return l && l.site === site!.key ? l : null;
    });
    const [ran, setRan] = useState(from ? 0 : 1);
    useEffect(() => {
      if (!from) return;
      let raf = 0;
      let last = 0;
      let done = 0;
      // As the camera's glide (Stage3D): a slow first frame does not eat the start of the move.
      const tick = (at: number) => {
        done += last ? Math.min(at - last, 40) : 0;
        last = at;
        const held = heldFlight();
        const p = held ?? Math.min(1, done / RUN_ON_MS);
        setRan(p);
        if (p < 1 || held !== null) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
      return () => cancelAnimationFrame(raf);
    }, [from]);
    const pose = from && ran < 1 ? runOn(from.pose, now.pose as object, easeInOut(ran)) as P : now.pose;
    const opts = from && ran < 1 ? runOn(from.opts, now.opts as object, easeInOut(ran)) as O : now.opts;
    useEffect(() => {
      if (site && !ghost) lastPosed.set(continuity, { site: site.key, pose: pose as object, opts: opts as object, lit: dim && dim.k > 0.5 ? dim.ids : null });
    });
    const span = (k: number) => (S[k + 1] ?? 1) - S[k];
    // The lit set fades in at the step's start (no flicker when the step before was lit too). A stage that runs on
    // from a lit stage keeps the rest grey through the change: it never flashes back to full colour in between.
    const before = i > 0 ? steps[i - 1].dim : i === 0 && from && ran < 1 ? from.lit : undefined;
    const prevDim = !!before;
    const dimK = st.dim ? (prevDim ? 1 : seg(t, S[i], S[i] + 0.025)) : prevDim ? 1 - seg(t, S[i], S[i] + 0.025) : 0;
    const dimIds = st.dim ?? (prevDim ? before! : []);
    const dim = dimK > 0.001 ? { ids: dimIds, k: dimK } : null;
    // The dim set is already part of the pose key. Preserve the final item
    // array on holds, so turning a label on doesn't discard its ray searches.
    const [modelAt] = useState(() => lastModel((pose: P, opts: O) => {
      const base = build(pose, opts);
      return { ...base, items: recede(base.items, opts.dim ?? null) };
    }));
    const built = modelAt(pose, { ...opts, dim });
    // Consecutive guided glides never overlap. Fit only the camera(s) actually in use.
    const guided = !studying && i && t < S[i] + st.glide!
      ? cameraAt(t, [[S[i - 1], fittedCamera(i - 1)], [S[i], fittedCamera(i), st.glide!]])
      : fittedCamera(i);
    const viewCam = spec.follow?.(pose, t, guided, reduced) ?? guided;
    // The opening fly-in: the embryo from outside, then into the model (which shows as the embryo clears).
    // Only when the stage is entered on its own (the topic's start, a jump from the menu): played on from
    // the stage before, the story flows on from the camera the viewer was looking through, carried into
    // this model when it is another one (Stage3D `place`), instead of going out of the embryo and back.
    const F = continuing || studying ? null : whereAt(spec.where, t, reduced, viewCam);
    let m = built;
    if (F && (F.block < 0.999 || F.labels < 0.999 || F.items.length)) {
      const mine = built.items.map((it) => ({ ...it }));
      reveal(mine, F);
      m = { ...built, items: [...F.items, ...mine] };
    }
    const camera = F?.camera ?? viewCam;
    const L = F?.labels ?? 1;
    const vis2 = (t: number, a: number, b: number) => {
      const fade = Math.min(0.018, span(i) * 0.12);
      return Math.min(a <= 0 ? 1 : seg(t, a, a + fade), b >= 1.5 ? 1 : 1 - seg(t, b - fade, b));
    };
    // A name kept by the next step stays up (one callout, no fade between steps).
    const runs: { n: NameSpec; a: number; b: number; k: number }[] = [];
    steps.forEach((s, k) => {
      for (const n of s.names ?? []) {
        const n1: NameSpec = typeof n === 'string' ? { id: n } : n;
        const same = runs.find((r) => r.b === S[k] && r.n.id === n1.id && String(r.n.p ?? '') === String(n1.p ?? '') && r.n.text === n1.text && r.n.sub === n1.sub && !n1.from);
        if (same) same.b = S[k + 1] ?? 2;
        else {
          const delay = k + 1 < S.length ? Math.min(0.62, n1.from ?? 0) : n1.from ?? 0;
          runs.push({ n: n1, a: S[k] + delay * span(k), b: n1.until === undefined ? (S[k + 1] ?? 2) : S[k] + n1.until * span(k), k });
        }
      }
    });
    // During active recall keep spatial landmarks, but leave the explanation
    // to the student's reveal button. Do not give the answer in two places.
    const names: CalloutSpec[] = runs.map(({ n, a, b, k }) => ({ id: n.id, p: n.p ?? n.id, show: vis2(t, a, b), text: n.text, sub: studying ? undefined : n.sub, small: n.small, key: `${n.key ?? n.id}:${k}` }));
    const key = st.key ?? spec.key;
    // Insets have their own legend. A named second view could give away
    // every answer on the numbered plate, even when the main legend is off.
    const sec = numberOf ? undefined : spec.section?.(t, pose, st.dim ?? null);
    const secOn = !!sec && sec.show > 0.05;
    return (
      <ModelView
        model={m}
        continuity={continuity}
        camera={camera}
        names={names}
        caption={st.caption ?? spec.caption}
        left={secOn ? sec.left : spec.left}
        axes={spec.axes}
        right={spec.right}
        labels={L}
        look={spec.look}
        place={place}
        handover={handover}
        strictAnchors={spec.strictAnchors}
        over={(at, _asked, flight) => (
          <>
            {F && F.where > 0.01 && (
              <>
                <Note x={at(F.head).x} y={at(F.head).y - 14} size={13} show={F.where}>
                  Burua
                </Note>
                <Note x={at(F.tail).x} y={at(F.tail).y + 22} size={13} show={F.where}>
                  Buztana
                </Note>
                <Note x={500} y={612} tone="accent" show={F.where}>
                  {spec.where!.note}
                </Note>
              </>
            )}
            {!!key?.length && <ColourKey items={[...key]} show={L * flight} title={st.keyTitle ?? spec.keyTitle ?? 'Kolorea'} y={46} />}
            {steps.map((s, k) => {
              const note = studying ? undefined : s.note;
              return note ? (
                <Note key={`n${k}`} x={500} y={612} tone={s.warn ? 'warn' : 'accent'} show={vis2(t, S[k], S[k + 1] ?? 2) * L * flight}>
                  {note}
                </Note>
              ) : null;
            })}
            {!numberOf && steps.map((s, k) =>
              (s.marks ?? []).map((mk, j) => {
                const p = typeof mk.p === 'string' ? m.pts[mk.p] : mk.p;
                if (!p) return null;
                const q = at(p);
                const show = vis2(t, S[k] + 0.2 * span(k), S[k + 1] ?? 2) * L * flight;
                if (show <= 0.02) return null;
                return (
                  <text key={`m${k}-${j}`} x={q.x + (mk.dx ?? 0)} y={q.y + (mk.dy ?? -10)} textAnchor="middle" className="note note-accent" opacity={show} style={{ fontSize: 12.5, fontWeight: 600 }} pointerEvents="none">
                    {mk.text}
                  </text>
                );
              }),
            )}
            {!numberOf && L * flight > 0.01 && <g opacity={L * flight}>{spec.over?.(t, at, pose, built.pts)}</g>}
            {secOn && L * flight > 0.01 && <g opacity={L * flight}>{sec.node}</g>}
          </>
        )}
      />
    );
  }
  // The spec, for guards that read a scene's steps (notes, names, lit sets) against its stage's beats.
  View.spec = spec as StageSpec<unknown, never>;
  if (!embryo && !spec.where) return View;
  function Scene(props: SceneProps) {
    return useGeoReady([EMBRYO5]) ? <View {...props} /> : <Loading3D />;
  }
  Scene.geo = ['embryo5'];
  Scene.spec = View.spec;
  return Scene;
}
