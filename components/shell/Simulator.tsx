'use client';

import { studyKey } from '@/lib/study/storage-scope';
import { cycleSceneMark, sceneMarkKey, useSceneMarks } from '@/lib/study/scene-marks';
import { requestProgressSync } from '@/components/account/account';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/navigation';
import { useEffect, useEffectEvent, useRef, useState, useSyncExternalStore } from 'react';
import { GhostContext, SceneContext, type QuizFlash, type SceneContextValue } from '@/components/kit/context';
import { getWeek, isSpace, partsOf, nameOf, structures, weeks } from '@/content/registry';
import { firstSeenOf, periodOf, weekOfDay } from '@/content/chronology';
import { spanOf } from '@/lib/sim/age';
import { sceneTime } from '@/lib/sim/scene-time';
import { doneAt, viewOfBeat } from '@/lib/sim/beat-completion';
import { useDiagramPractice } from './DiagramPractice';
import { studyRange, supportsMotionStudy } from '@/lib/sim/process-study';
import { questionReview } from '@/lib/sim/question-review';
import { mentionedIn } from '@/lib/sim/mentions';
import { categoryColor, categoryLabel } from '@/lib/sim/palette';
import type { PlaneKind, StageDef, StructureCategory, StructureDef, WeekDef } from '@/lib/sim/types';
import { Glossary } from './Glossary';
import { IconBook, IconCalendar, IconChevron, IconNotes, IconClock, IconExpand, IconHelp, IconImage, IconLayers, IconMore, IconQuiz, IconShrink, IconSpark, IconTag, IconTarget, IconTree } from './icons';
import { Popover } from './Popover';
import { Wordmark, isWip } from './LandNav';
import { AskCard, Player, TourCard, ideaOf } from './Player';
import { knownBefore, namedAt } from './named';
import { plateFor } from '@/lib/sim/study-plates';
import { Help, useHelp } from './Help';
import { TourHost } from './tour/TourHost';
import { useTourBusy } from './tour/store';
import { Inspector } from './Inspector';
import { NotesPanel, useSkipBlue } from './NotesPanel';
import { blueSteps, isBlueStep, nextShown, stageAllBlue, taughtBeat, taughtStage } from '@/lib/sim/skip-blue';
import { TaughtOnly } from '@/lib/sim/taught-context';
import { describePassage, linkedReading, readingSequence, readingUrl, type PassageChoice, type ReadingPlace } from '@/lib/sim/note-evidence';
import { NowCard } from './NowCard';
import { Locator, type CutStop, type Crumb } from './Locator';
import { shapeFor } from './Specimen';
// Register the worker requester; meshes are built only when a 3D view actually asks for them.
import { warmGeo } from '@/lib/three-d/geo-client';
import { nextRenderDeadline, renderTiming } from '@/lib/three-d/render-policy';
import { perfCount } from '@/lib/perf';
import type { ViewSnap } from './ViewBridge';
import { ViewTravel, revealPlan, travelPlan, type TravelPlan } from './ViewTravel';
import { ViewZoom, hubPlan, zoomPlan, type ZoomPlan } from './ViewZoom';
import { CavityRoad } from './CavityRoad';
import { liveSchemeOf, plateChanges, plateOf, recapEndingAt, recapFor, stageIndexOf } from '@/content/sim-scheme';
import { EskemaPanel } from './scheme/EskemaPanel';
import { EskemaRecap } from './scheme/EskemaRecap';
import eskemaStyles from './scheme/eskema.module.css';
import motionStyles from './frame-comparison.module.css';
import { IconRail, Outline, StageInfo, StageNav } from './SidePanel';
import { Viewport } from './Viewport';
import { ViewSwitch } from './ViewSwitch';
import { WeekNav } from './WeekNav';
import { KimuFace } from '@/components/kimu/KimuFace';
import { registerKimuHost, setKimuHere, toggleKimu, useKimuOpen, warmKimu } from '@/components/kimu/store';
import { NarrationTransport, type AudioSnapshot } from './narrate';
import { getNarrationSegments, narratedFrame, needsStageRestart, type NarrationKind } from '@/lib/sim/narration';
import { getPref, setPlayMode, setPref, usePref, type PlayMode } from './prefs';
import { markVisited, useStudyPosition, useVisited } from './progress';
import { useStageStudy } from '@/components/study/useActivity';
import { recordAnswer } from './answers';
import { imageId } from '@/content/pool-keys';
import { sectionLabel, sectionOf } from '@/content/notes';
import { examDatesAt } from '@/content/examDates';
import { formationFrame, formationOf, type Formation } from '@/content/formation';
import type { KimuTarget } from '@/lib/kimu/types';
import { SceneView } from '@/components/kit';
import { hasClass, lessonOf } from '@/content/klasea';
import { stepsOf } from '@/lib/klasea/engine';
import type { Lesson } from '@/lib/klasea/types';
import { Board } from '@/components/klasea/Board';
import { KimuWalker } from '@/components/klasea/KimuWalker';
import { useKlasea, type ClassDriver, type ClassLink } from '@/components/klasea/useKlasea';
import { hasRoom } from './eratorriak/roomWeeks';
import { RUN_COMMAND, SearchKey } from './CommandBar';
import { ThemeKey } from './ThemeKey';
import { hueStyle } from './topicHue';
import { inLine, rememberTaldea, topicNo } from '@/content/topic-no';

// Loaded when opened: both bring the whole question pool (a second of work) that the simulator itself does not need to show a scene.
const Questions = dynamic(() => import('./Questions').then((m) => m.Questions), { ssr: false });
const ClassDock = dynamic(() => import('@/components/klasea/ClassDock').then((m) => m.ClassDock), { ssr: false });

interface Pos {
  i: number;
  t: number;
}

interface FindQuiz {
  target: string | null;
  ok: number;
  tries: number;
  message: string | null;
}

/** Quick preview of a whole stage before the detailed playback (seconds). */
const PREVIEW_S = 8;
/** Guided mode plays the animation slower and holds each step until it has had time to be read. */
const NORMAL_RATE = 0.8;
const GUIDED_RATE = 0.4;
/** Quick replay: a whole stage in well under a minute, main ideas only. */
const QUICK_RATE = 1.7;

const beatIndexAt = (stage: StageDef, t: number) => {
  let k = 0;
  stage.beats.forEach((b, i) => {
    if (b.at <= t + 1e-6) k = i;
  });
  return k;
};

/** Was the structure first shown forming in an earlier stage (of this or an earlier week)? */
const formedBefore = (id: string, week: number, stage: StageDef) => {
  const f = firstSeenOf(id);
  return !!f && (f.week !== week || f.stage !== stage.id);
};

/** Structures a step brings into focus for the first time in the whole course. */
const freshAt = (stage: StageDef, k: number, week: number): StructureDef[] => {
  const seen = new Set<string>();
  stage.beats.slice(0, k).forEach((b) => b.focus?.forEach((id) => seen.add(id)));
  // What the step asks to remember ("Gogoratu") is old by definition, not new.
  stage.beats[k]?.recall?.forEach((id) => seen.add(id));
  return (stage.beats[k]?.focus ?? []).filter((id) => !seen.has(id) && structures.has(id) && !formedBefore(id, week, stage)).map((id) => structures.get(id)!);
};


/**
 * The stage as the caption shows it: a step that focuses on something formed in an earlier WEEK
 * says so ("Gogoratu"), with a button to watch it form, so the student never meets it as if new.
 */
const recallCache = new Map<string, StageDef>();
const withRecall = (week: number, stage: StageDef): StageDef => {
  const key = `${week}/${stage.id}`;
  const hit = recallCache.get(key);
  if (hit) return hit;
  const beats = stage.beats.map((b) => {
    const earlier = (b.focus ?? []).filter((id) => {
      const f = firstSeenOf(id);
      return !!f && f.beat >= 0 && f.week < week && !b.recall?.includes(id);
    });
    return earlier.length ? { ...b, recall: [...(b.recall ?? []), ...earlier] } : b;
  });
  const out = { ...stage, beats };
  recallCache.set(key, out);
  return out;
};

/** Every step's dates and new structures, so the caption can reserve the stage's tallest step. */
const extrasCache = new Map<string, { dates: ReturnType<typeof examDatesAt>; fresh: StructureDef[] }[]>();
const stepExtrasOf = (week: number, stage: StageDef, guided: boolean) => {
  const key = `${week}/${stage.id}/${guided ? 'g' : ''}`;
  let hit = extrasCache.get(key);
  if (!hit) {
    hit = stage.beats.map((b, k) => ({ dates: examDatesAt(week, stage.id, b.at), fresh: guided ? freshAt(stage, k, week) : [] }));
    extrasCache.set(key, hit);
  }
  return hit;
};



/** Minimum caption dwell in normal playback, with extra time for longer explanations. */
const captionDwellMs = (stage: StageDef, k: number) => Math.max(5500, (stage.beats[k]?.text.length ?? 0) * 80);
/** Eskema mode: the step's text AND its drawing beside the picture: each step stays a little longer. */
const SCHEME_DWELL = 1.15;

/** Quick replay dwell: just long enough to read the step's main idea. */
const quickDwellMs = (stage: StageDef, k: number) => Math.max(1600, ideaOf(stage.beats[k]).length * 38);

function chooseTarget(ids: string[]) {
  return ids.length ? ids[Math.floor(Math.random() * ids.length)] : null;
}

/** How long a paused step takes to play itself out when stepped to (ms): its own pace, kept brief. */
/**
 * A step played with the Next key runs at the speed it was drawn for (normal playback; guided a little
 * slower), not squeezed into a fixed time: a step's growth, fold or turn must be followable the first
 * time. Only very long steps are shortened, and only so far.
 */
const glideMs = (stage: StageDef, from: number, to: number, guided = false) =>
  Math.min(guided ? 11000 : 8500, Math.max(900, ((Math.abs(to - from) * stage.duration * 1000) / NORMAL_RATE) * (guided ? 1.25 : 1)));

/** The preview card stays up until it has had time to be read (ms at 1×). */
const previewMs = (stage: StageDef) => 2500 + ((stage.intro ?? '').length + stage.keyPoints.slice(0, 3).join('').length) * 40;

/** Structure spotlight time (ms at 1×); guided mode gives longer definitions more reading time. */
const tourMs = (id: string, guided: boolean) => {
  const length = structures.get(id)?.definition.length ?? 0;
  return guided ? Math.min(8000, 2800 + length * 55) : Math.min(5200, 1600 + length * 28);
};

/**
 * Stage time the animation holds at while a step's tour runs: by default three quarters into the
 * step, when its new structures have formed but before step-bound elements fade out.
 */
const tourAtOf = (stage: StageDef, k: number) => {
  const b = stage.beats[k];
  const end = k + 1 < stage.beats.length ? stage.beats[k + 1].at : 1;
  return b.tourAt ?? b.at + (end - b.at) * 0.75;
};

/** Is the structure visibly drawn (as a part or a label) in the scene right now? */
const drawnIn = (svg: SVGSVGElement | null, id: string) =>
  !!svg && [...svg.querySelectorAll(`[data-part="${CSS.escape(id)}"], [data-label="${CSS.escape(id)}"]`)].some((el) => Number(el.getAttribute('opacity') ?? 1) > 0.3);

/** A structure tour, opened from the caption (never by playback): `auto` walks on by itself. */
interface Tour {
  items: string[];
  idx: number;
  auto?: boolean;
}

const easeInOut = (x: number) => (x < 0.5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2);
/** Steady speed with a soft start and stop: a played step moves like playback, not fast in the middle. */
const RAMP = 0.12;
const steady = (x: number) => {
  const v = 1 / (1 - RAMP);
  if (x < RAMP) return (v * x * x) / (2 * RAMP);
  if (x > 1 - RAMP) return 1 - (v * (1 - x) * (1 - x)) / (2 * RAMP);
  return v * (x - RAMP / 2);
};

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';

const subscribeReducedMotion = (cb: () => void) => {
  const m = window.matchMedia(REDUCED_MOTION);
  m.addEventListener('change', cb);
  return () => m.removeEventListener('change', cb);
};

function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => false,
  );
}

/** Mid-size screens, where the notes column only fits beside the specimen if the outline folds. */
const MID_SCREEN = '(min-width: 1321px) and (max-width: 1559px)';

const subscribeMidScreen = (cb: () => void) => {
  const m = window.matchMedia(MID_SCREEN);
  m.addEventListener('change', cb);
  return () => m.removeEventListener('change', cb);
};

function useMidScreen() {
  return useSyncExternalStore(
    subscribeMidScreen,
    () => window.matchMedia(MID_SCREEN).matches,
    () => false,
  );
}

/** Screens where the explanation column is a drawer (it shows only while `panelOpen`). */
const NARROW_SCREEN = '(max-width: 1320px)';

const subscribeNarrowScreen = (cb: () => void) => {
  const m = window.matchMedia(NARROW_SCREEN);
  m.addEventListener('change', cb);
  return () => m.removeEventListener('change', cb);
};

function useNarrowScreen() {
  return useSyncExternalStore(
    subscribeNarrowScreen,
    () => window.matchMedia(NARROW_SCREEN).matches,
    () => false,
  );
}

const subscribeNothing = () => () => {};

/** False on the server and during hydration, true once rendering on the client. */
function useHydrated() {
  return useSyncExternalStore(
    subscribeNothing,
    () => true,
    () => false,
  );
}

/** Deep link: ?etapa=<stageId>&ikuspegia=<viewId>&egitura=<structureId>&une=<0..1>&jolastu=1&aurkitu=<structureId>&galderak=<structureId> */
function readDeepLink(week: WeekDef) {
  const params = new URLSearchParams(window.location.search);
  const sid = params.get('etapa');
  const vid = params.get('ikuspegia');
  const eg = params.get('egitura');
  const une = Number(params.get('une'));
  const idx = sid ? week.stages.findIndex((s) => s.id === sid) : -1;
  const namesReview = idx >= 0 && params.get('izenak') === '1';
  const taught = params.get('ikasgaia');
  const reviewed = formationOf(params.get('eraketa'));
  const formation = reviewed?.week === week.week && reviewed.stage === sid ? reviewed : undefined;
  return {
    stageIndex: idx >= 0 ? idx : null,
    passage: sid && idx >= 0 ? linkedReading(params, week.week, sid) : null,
    viewId: formation?.view ?? (idx >= 0 ? vid : null),
    namesReview,
    taughtOnly: namesReview && (taught === '1' || taught === '0') ? taught === '1' : undefined,
    structure: !formation && eg && structures.has(eg) ? eg : null,
    t: formation?.start ?? (idx >= 0 && une > 0 && une <= 1 ? une : 0),
    play: !!formation || (idx >= 0 && params.get('jolastu') === '1'),
    formation,
    find: idx >= 0 && structures.has(params.get('aurkitu') ?? '') ? params.get('aurkitu') : null,
    /** Open the question bank on one structure (from the structure atlas). */
    questions: structures.has(params.get('galderak') ?? '') ? params.get('galderak') : null,
    /** Open the question bank on what is due for review, every topic (from Home). */
    review: params.get('galderak') === 'errepasoa',
    /** The class was running at this chunk (`klasea=<chunk id>`). */
    klasea: params.get('klasea'),
  };
}

/** A topic without a class gets an empty one: the class hook keeps its shape and never runs. */
const noLesson = new Map<number, Lesson>();
function lessonFor(week: WeekDef): Lesson {
  const own = lessonOf(week.week);
  if (own) return own;
  if (!noLesson.has(week.week)) noLesson.set(week.week, { week: week.week, title: '', goals: [], chunks: [{ id: '-', title: '', stage: week.stages[0].id, lines: [] }] });
  return noLesson.get(week.week)!;
}

/** Where "Bueltatu" returns to after the time machine jumped to where a structure forms. */
interface Back {
  week: number;
  stage: string;
  t: number;
  /** The view the viewer was looking at (a return must land on the same picture). */
  view?: string;
  selected: string | null;
  title: string;
  /** Another page to return to (the image lab), instead of a stage. */
  href?: string;
  /** When it was written: a return older than half an hour is stale. */
  at?: number;
}
const BACK_KEY = 'enbrioatlas:back';

const readBack = (week: number, stage: string): Back | null => {
  try {
    const raw = window.sessionStorage.getItem(studyKey(BACK_KEY));
    const b = raw ? (JSON.parse(raw) as Back & { to: string }) : null;
    return b && b.to === `${week}/${stage}` && (!b.at || Date.now() - b.at < 1_800_000) ? b : null;
  } catch {
    return null;
  }
};

/** The tissue categories drawn in a stage, with their colours (the legend). */
function legendOf(ids: readonly string[]) {
  const seen = new Map<StructureCategory, string>();
  for (const id of ids) {
    const s = structures.get(id);
    if (s && !seen.has(s.category)) seen.set(s.category, categoryColor[s.category]);
  }
  return [...seen.entries()];
}

/** Full screen was accepted earlier in this tab: later playbacks enter it without asking. */
const FS_ACCEPTED = 'enbrioatlas:fs-accepted';
/** The viewer has turned a 3D view once: the shell no longer explains how. */
const TURNED_KEY = 'enbrioatlas:turned-3d';
const readTurned = () => {
  try {
    return window.localStorage.getItem(TURNED_KEY) === '1';
  } catch {
    return false;
  }
};
const fsAccepted = () => {
  try {
    return window.sessionStorage.getItem(FS_ACCEPTED) === '1';
  } catch {
    return false;
  }
};

const NONE: readonly string[] = [];
const saidCache = new Map<string, readonly string[]>();
/** The structures a step's text names (cached: the player re-renders every frame while it plays). */
function saidIn(text: string, ids: readonly string[]) {
  const key = `${ids.join(' ')}|${text}`;
  let out = saidCache.get(key);
  if (!out) saidCache.set(key, (out = mentionedIn(text, ids, (id) => structures.get(id))));
  return out;
}

export function Simulator({ weekNumber }: { weekNumber: number }) {
  const week = getWeek(weekNumber) ?? weeks[0];
  const sceneMarks = useSceneMarks();
  const router = useRouter();
  const reduced = usePrefersReducedMotion();
  const svgRef = useRef<SVGSVGElement>(null);
  const appRef = useRef<HTMLDivElement>(null);
  const plateSpace = useRef<HTMLDivElement>(null);

  const [pos, setPos] = useState<Pos>({ i: 0, t: 0 });
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [autoContinue, setAutoContinue] = useState(false);
  const [viewByStage, setViewByStage] = useState<Record<string, string>>({});
  const [selected, setSelected] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  // Hovering the picture waits a beat (90 ms in, 140 ms out): a pointer crossing parts, or parts moving
  // under a resting pointer while a step plays or the model turns, no longer makes every name blink
  // between the step's highlight and the hover look.
  const hoverTimer = useRef<number | undefined>(undefined);
  const hoverScene = (id: string | null) => {
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => setHovered(id), id ? 90 : 140);
  };
  useEffect(() => () => window.clearTimeout(hoverTimer.current), []);
  // Only highlight (and dim the rest) when the picked structure is actually drawn in this view.
  const [selectedLit, setSelectedLit] = useState(false);
  // Names in the picture: step by step as the study names them (default), all of them, or none.
  const [labelMode, setLabelMode] = useState<'urratsez' | 'guztiak' | 'ez'>('urratsez');
  const showLabels = labelMode !== 'ez';
  const cycleLabels = () => setLabelMode((m) => (m === 'urratsez' ? 'guztiak' : m === 'guztiak' ? 'ez' : 'urratsez'));
  const [legendOpen, setLegendOpen] = useState(false);
  const [glossaryOpen, setGlossaryOpen] = useState(false);
  const [questionsOpen, setQuestionsOpen] = useState(false);
  const [find, setFind] = useState<FindQuiz | null>(null);
  const [flash, setFlash] = useState<QuizFlash>(null);
  const [panelOpen, setPanelOpen] = useState(false);
  const [focusMode, setFocusMode] = useState(false);
  // Offer of full screen when an explanation starts; `autoFs` = we entered it for this playback, so we leave it at the end.
  const [fsOffer, setFsOffer] = useState(false);
  const autoFs = useRef(false);
  // Plain image: the find quiz in black and white, like a printed textbook figure.
  const [print, setPrint] = useState(false);
  const [back, setBack] = useState<Back | null>(null);
  const [formation, setFormation] = useState<Formation | null>(null);
  const [helpOpen, setHelpOpen] = useHelp();
  const tourBusy = useTourBusy();
  const [nowOpen, setNowOpen] = useState(false);
  const liveScheme = liveSchemeOf(week.week);
  const guidedPref = usePref('guided');
  const quick = usePref('quick');
  const schemePref = usePref('scheme');
  const schemeOn = !!liveScheme && schemePref && !quick;
  const guided = guidedPref && !quick && !schemeOn;
  const mode: PlayMode = quick ? 'azkarra' : schemeOn ? 'eskema' : guided ? 'gidatua' : 'arrunta';
  // Eskema mode: the panel beside the picture can be folded to a slim rail (E).
  const [schemeFolded, setSchemeFolded] = useState(false);
  // The side word on the picture's left edge (live while a 3D model turns): the drawing flips to match.
  const [leftEdge, setLeftEdge] = useState<string | null>(null);
  // Eskema mode: the section recap open over the picture, and the recaps already shown on their own.
  const [recapOpen, setRecapOpen] = useState<string | null>(null);
  const [recapSeen, setRecapSeen] = useState<ReadonlySet<string>>(() => new Set());
  const voice = usePref('voice');
  const [audioState, setAudioState] = useState<AudioSnapshot>({ status: 'idle', text: '', focus: [], segment: 0, count: 1, fraction: 0, error: '' });
  const [transport] = useState(() => new NarrationTransport(setAudioState));
  const [voiceConfigured, setVoiceConfigured] = useState<boolean | null>(null);
  const [voiceStarted, setVoiceStarted] = useState(false);
  useEffect(() => {
    const abort = new AbortController();
    void fetch('/api/narration', { signal: abort.signal }).then((r) => r.json()).then((status) => setVoiceConfigured(status.configured === true)).catch(() => { if (!abort.signal.aborted) setVoiceConfigured(false); });
    return () => { abort.abort(); transport.dispose(); };
  }, [transport]);
  useEffect(() => { transport.setSpeed(speed); }, [transport, speed]);
  useEffect(() => { if (!voice) transport.cancel(); }, [voice, transport]);
  useEffect(() => { transport.cancel(); }, [week.week, pos.i, transport]);

  // Micro-questions already answered or skipped on this visit (stage:step).
  const [asked, setAsked] = useState<string[]>([]);
  // Keep the answer even if pausing or following an explanation unmounts
  // its card. Only the first attempt belongs in the spaced review record.
  const [attempts, setAttempts] = useState<Record<string, { pick: number | null; retry: boolean }>>({});
  const [inspectedStep, setInspectedStep] = useState<string | null>(null);
  const [practice, setPractice] = useState<{ key: string; resume: number | null } | null>(null);
  const outlineOpen = usePref('outline');
  const infoOpen = usePref('panel');
  const notesOpen = usePref('notes');
  const [readingPlace, setReadingPlace] = useState<ReadingPlace | null>(null);
  const asksOn = usePref('asks');
  // Stage preview progress (0..1 + rest) while the quick overview animation runs; null otherwise.
  const [intro, setIntro] = useState<number | null>(null);
  // Guided mode: the step's animation is done but its text is still being read.
  const [waiting, setWaiting] = useState(false);
  const [waitSeconds, setWaitSeconds] = useState<number | null>(null);
  const waitSecondsRef = useRef<number | null>(null);
  // The playback loop owns these between frames; `live` mirrors the committed position.
  const live = useRef<Pos>({ i: 0, t: 0 });
  const introRef = useRef<number | null>(null);
  const clock = useRef({ key: '', start: 0 });
  const speaking = useRef(false);
  const skipHold = useRef(false);
  const introClock = useRef(0);
  const bridgeHold = useRef(false);
  const [tour, setTour] = useState<Tour | null>(null);
  // Scenes use floating-point geometry; render them only on the client to avoid hydration mismatches.
  const mounted = useHydrated();
  const visited = useVisited(week.week);

  const [manualView, setManualView] = useState<Record<string, boolean>>({});
  // "Irudian aurkitu": a structure to ask for in the find quiz once the scene is drawn.
  const [pendingFind, setPendingFind] = useState<string | null>(null);
  const [questionsConcept, setQuestionsConcept] = useState<string | undefined>(undefined);
  const [questionsReview, setQuestionsReview] = useState(false);

  // Deep links are applied once per week, on the first client render (the server can't see the query).
  // The URL-sync effect below waits for this, so it can't rewrite the query before it has been read.
  const [linkedWeek, setLinkedWeek] = useState<number | null>(null);
  const [reviewFrame, setReviewFrame] = useState<(Pos & { week: number; view: string | null; taughtOnly?: boolean }) | null>(null);
  // A "play" deep link hands its position to the loop before the loop's first frame.
  const [linkPos, setLinkPos] = useState<Pos | null>(null);
  // Where a link opened the topic: the class offers to start at the chunk that teaches it.
  const [classLink, setClassLink] = useState<ClassLink | null>(null);
  // After a client-side navigation the first render can come before the router has written the new
  // URL: wait for it (a few frames at most), or the link would be read from the previous page.
  const [urlWaits, setUrlWaits] = useState(0);
  const urlHere = mounted && window.location.pathname.replace(/\/$/, '') === `/astea/${week.week}`;
  useEffect(() => {
    if (!mounted || linkedWeek === week.week || urlHere || urlWaits >= 3) return;
    const raf = requestAnimationFrame(() => setUrlWaits((n) => n + 1));
    return () => cancelAnimationFrame(raf);
  });
  if (mounted && linkedWeek !== week.week && (urlHere || urlWaits >= 3)) {
    setLinkedWeek(week.week);
    const link = readDeepLink(week);
    setFormation(link.formation ?? null);
    if (link.formation) setSelected(null);
    if (link.stageIndex !== null || link.klasea) setClassLink({ stage: week.stages[link.stageIndex ?? 0].id, t: link.t, chunk: link.klasea });
    if (link.stageIndex !== null) {
      setPos({ i: link.stageIndex, t: link.t });
      const sid = week.stages[link.stageIndex].id;
      const vid = link.viewId;
      if (link.namesReview) {
        setLabelMode('guztiak');
        setReviewFrame({ week: week.week, i: link.stageIndex, t: link.t, view: vid, taughtOnly: link.taughtOnly });
      }
      if (vid) {
        setViewByStage((m) => ({ ...m, [sid]: vid }));
        setManualView((m) => ({ ...m, [sid]: true }));
      }
      if (link.play) {
        setLinkPos({ i: link.stageIndex, t: link.t });
        setPlaying(true);
      }
      setBack(link.passage ? null : readBack(week.week, sid));
      setReadingPlace(link.passage?.restore ? {
        ...link.passage, atStep: `${sid}:${beatIndexAt(week.stages[link.stageIndex], link.t)}`,
      } : link.passage);
    }
    if (link.structure) {
      setSelected(link.structure);
      // Where the column is a drawer, the structure's card is inside it: open it, or the link shows nothing.
      if (window.matchMedia(NARROW_SCREEN).matches) setPanelOpen(true);
    }
    if (link.find) setPendingFind(link.find);
    if (link.questions) {
      setQuestionsConcept(link.questions);
      setQuestionsOpen(true);
    } else if (link.review) {
      setQuestionsReview(true);
      setQuestionsOpen(true);
    }
  }

  const stage = week.stages[pos.i];
  const view = stage.views.find((v) => v.id === viewByStage[stage.id]) ?? stage.views[0];
  const Scene = view.scene;
  // The neighbouring stages' heavy geometry is built off the main thread while this stage plays, so crossing into
  // them is the camera flight and never a "3D eredua prestatzen" screen (the next stage first).
  useEffect(() => {
    const geoOfStage = (s: StageDef | undefined) => (s ? s.views.flatMap((v) => (v.scene as { geo?: string[] }).geo ?? []) : []);
    const keys = [...geoOfStage(week.stages[pos.i + 1]), ...geoOfStage(week.stages[pos.i - 1])];
    if (!keys.length) return;
    const id = window.setTimeout(() => warmGeo([...new Set(keys)]), 1200);
    return () => window.clearTimeout(id);
  }, [week, pos.i]);
  // Heart views use `3d`; the other 3D views declare their off-thread geometry.
  const { frameMs, preserveCadence } = renderTiming();
  const modelFrameMs = view.id === '3d' || (view.scene as { geo?: string[] }).geo?.length ? frameMs : 0;
  const activeBeat = beatIndexAt(stage, pos.t);
  // "Skip blue" (notes panel, topics 15+, the default): playback and the step/stage keys pass over steps whose notes
  // are all blue or grey, and a step shows its taught-only wording (its question too).
  const skipBlue = useSkipBlue(week.week);
  const reviewingFrame = reviewFrame?.week === week.week && reviewFrame.i === pos.i && reviewFrame.t === pos.t && (!reviewFrame.view || reviewFrame.view === view.id);
  if (reviewFrame && !reviewingFrame) setReviewFrame(null);
  const sceneTaughtOnly = (reviewingFrame ? reviewFrame.taughtOnly : undefined) ?? skipBlue;
  const beat = skipBlue && stage.beats[activeBeat] ? taughtBeat(stage.beats[activeBeat]) : stage.beats[activeBeat];
  const skipBlueRef = useRef(skipBlue);
  useEffect(() => {
    skipBlueRef.current = skipBlue;
  });
  /** Where the stage sits in the notes, and the exam dates the current step shows. */
  const notesAt = sectionOf(week.week, stage.id);
  const dates = examDatesAt(week.week, stage.id, beat?.at);
  const fresh = freshAt(stage, activeBeat, week.week);
  const askKey = `${stage.id}:${activeBeat}`;
  if (readingPlace && linkedWeek === week.week &&
      ((readingPlace.restore && readingPlace.atStep !== askKey) || (playing && !readingPlace.origin))) {
    setReadingPlace(null);
  }

  // Each step opens in the view where it is best seen, unless the viewer chose a view for this stage.
  // A step without its own view keeps the one before it, also when it is jumped to (a link, the step list, going back).
  const [autoViewKey, setAutoViewKey] = useState('');
  if (mounted && autoViewKey !== askKey) {
    setAutoViewKey(askKey);
    const want = viewOfBeat(stage, activeBeat);
    if (want && !manualView[stage.id] && stage.views.some((v) => v.id === want) && view.id !== want) setViewByStage((m) => ({ ...m, [stage.id]: want }));
  }
  const chooseView = (id: string) => {
    transport.cancel();
    if (formation) { setFormation(null); setPlaying(false); }
    setManualView((m) => ({ ...m, [stage.id]: true }));
    setViewByStage((m) => ({ ...m, [stage.id]: id }));
  };
  // Guided mode asks the step's micro-question once its animation is done, before moving on.
  const pendingAsk = !formation && guided && waiting && intro === null && asksOn && !!beat?.ask &&
    !asked.includes(askKey) && pos.t >= doneAt(stage, activeBeat) - 1e-6;
  const askNow = playing && pendingAsk;
  const attempt = attempts[askKey];

  // Cross-fade: when the scene changes (stage or view), the previous one fades out over the new one.
  const sceneKey = `${week.week}/${stage.id}/${view.id}`;
  const [shown, setShown] = useState<{
    key: string;
    w: number;
    i: number;
    view: string;
  } | null>(null);
  const [ghost, setGhost] = useState<{
    key: string;
    i: number;
    view: string;
    t: number;
  } | null>(null);
  if (mounted && shown?.key !== sceneKey) {
    if (shown && shown.w === week.week)
      setGhost({
        key: shown.key,
        i: shown.i,
        view: shown.view,
        t: shown.i === pos.i ? pos.t : shown.i < pos.i ? 1 : 0,
      });
    setShown({ key: sceneKey, w: week.week, i: pos.i, view: view.id });
  }
  /** The camera move between two views (see ViewTravel), while it plays; playback waits for it. */
  // `via`: the move goes through another view of the stage first (see `hubPlan`), then on with `next`.
  const [travel, setTravel] = useState<{ key: string; plan?: TravelPlan; zoom?: ZoomPlan; via?: { view: string; next: ZoomPlan } } | null>(null);
  const travelRef = useRef(false);
  useEffect(() => {
    travelRef.current = !!travel;
  }, [travel]);
  /** The view a camera move arrived at: it is already on screen, so it does not fade in again. */
  const [arrived, setArrived] = useState('');
  useEffect(() => {
    if (!ghost || travel) return;
    const id = window.setTimeout(() => setGhost(null), 1000);
    return () => window.clearTimeout(id);
  }, [ghost, travel]);
  const ghostStage = ghost ? week.stages[ghost.i] : undefined;
  const GhostScene = ghost && ghostStage ? (ghostStage.views.find((v) => v.id === ghost.view) ?? ghostStage.views[0]).scene : null;

  useEffect(() => {
    if (!formation) return;
    setPref('notes', true);
    setPref('panel', true);
    const raf = requestAnimationFrame(() => setPanelOpen(!window.matchMedia('(max-width: 1320px)').matches));
    return () => cancelAnimationFrame(raf);
  }, [formation]);
  const notesLinked = useRef<number | null>(null);
  useEffect(() => {
    if (linkedWeek !== week.week || notesLinked.current === week.week) return;
    notesLinked.current = week.week;
    const query = new URLSearchParams(window.location.search);
    const linked = query.get('apunteak') === '1';
    if (linked) { setPref('notes', true); setPref('panel', true); }
    if (linked && query.has('jatorria') && query.has('esaldia')) {
      const raf = requestAnimationFrame(() => {
        setPanelOpen(false);
        document.getElementById('reading-return')?.focus({ preventScroll: true });
      });
      return () => cancelAnimationFrame(raf);
    }
    if (!formation && (linked || getPref('notes'))) {
      const raf = requestAnimationFrame(() => setPanelOpen(true));
      return () => cancelAnimationFrame(raf);
    }
  }, [linkedWeek, week.week, formation]);
  useEffect(() => {
    if (linkedWeek !== week.week) return;
    const url = new URL(window.location.href);
    url.searchParams.set('etapa', stage.id);
    url.searchParams.set('ikuspegia', view.id);
    if (getPref('notes')) url.searchParams.set('apunteak', '1');
    else url.searchParams.delete('apunteak');
    for (const k of ['egitura', 'jolastu', 'eraketa', 'galderak', 'esaldia', 'jatorria', 'tartea', 'planoa', 'unea']) url.searchParams.delete(k);
    if (!reviewingFrame) for (const k of ['une', 'izenak', 'ikasgaia']) url.searchParams.delete(k);
    window.history.replaceState(null, '', url);
    markVisited(week.week, stage.id);
    rememberTaldea(week.week);
  }, [linkedWeek, week.week, stage.id, view.id, reviewingFrame]);

  // While paused, the loop's position follows the committed one (deep links, scrubbing). While
  // playing, the loop owns it and every other move goes through `place`, so a late commit can't
  // drag it back to an older frame.
  useEffect(() => {
    if (!playing) live.current = pos;
  }, [pos, playing]);

  useEffect(() => {
    if (linkPos) live.current = linkPos;
  }, [linkPos]);

  // Narrated pauses retain the current audio sample and observation interval.
  useEffect(() => {
    if (voice && voiceStarted) { if (playing) transport.resume(); else transport.pause(); return; }
    if (playing) return;
    transport.cancel();
    speaking.current = false;
    clock.current.key = '';
    introClock.current = 0;
  }, [playing, voice, voiceStarted, transport]);

  /** Playback reached the end of a stage: if it closes a notes section, pause on that section's recap
   *  (Eskema mode with its column open, once a session per section). */
  const recapAtEnd = useEffectEvent((stageId: string) => {
    if (!schemeOn || schemeFolded || !liveScheme || find || travel || !plateOf(liveScheme, stageId)) return false;
    const r = recapEndingAt(liveScheme, stageId);
    if (!r || recapSeen.has(r.id)) return false;
    setRecapSeen((s) => new Set(s).add(r.id));
    setRecapOpen(r.id);
    setPlaying(false);
    return true;
  });

  // Playback loop.
  useEffect(() => {
    if (!playing || (askNow && !voice)) return;
    let raf = 0;
    let last = performance.now();
    let nextFrame = -Infinity;
    // Entering a blue step (never one the viewer is already on): on to the next step that is not blue,
    // into the next stage only when auto-continuing; with none left, stop at the last step's end.
    const overBlue = (prev: Pos, next: Pos): Pos => {
      const st = week.stages[next.i];
      const k = beatIndexAt(st, next.t);
      if ((prev.i === next.i && beatIndexAt(week.stages[prev.i], prev.t) === k) || !isBlueStep(st, k)) return next;
      const to = nextShown(week.stages, next.i, k, 1);
      if (to && (to.i === next.i || autoContinue)) return { i: to.i, t: to.k === 0 ? 0 : week.stages[to.i].beats[to.k].at + 0.000001 };
      // Stop where we are (still on the last step that is not blue): no hop back to its completed frame.
      setPlaying(false);
      return prev;
    };
    const publish = (raw: Pos) => {
      const next = skipBlueRef.current ? overBlue(live.current, raw) : raw;
      if (next.i === live.current.i && next.t === live.current.t) return;
      live.current = next;
      perfCount('simFrame');
      setPos(next);
    };
    const step = (now: number) => {
      raf = 0;
      if (document.hidden) return;
      raf = requestAnimationFrame(step);
      if (now + 0.25 < nextFrame) return;
      nextFrame = nextRenderDeadline(now, nextFrame, modelFrameMs, preserveCadence);
      // A frame's timestamp is when the frame began, which can be earlier than `last` when the loop
      // restarts after a long render (a view change): never step backwards, or the time slips back
      // under the step's start, the previous view returns, and the two views take turns for ever.
      const dt = Math.max(0, Math.min(0.1, (now - last) / 1000));
      last = Math.max(last, now);

      // Speech samples drive scene movement; observation time only advances while playing.
      if (voice && !formation && !find) {
        if (!voiceStarted || voiceConfigured !== true || travelRef.current) return;
        const p = live.current;
        const st = week.stages[p.i];
        const k = beatIndexAt(st, p.t);
        const kind: NarrationKind = introRef.current !== null ? 'intro' : 'beat';
        const options = kind === 'beat' ? { beat: k } : {};
        const key = `${week.week}/${st.id}/${kind}/${k}/${view.id}`;
        if (transport.key !== key) {
          transport.start(key, { week: week.week, stage: st.id, kind, ...options }, getNarrationSegments(week, st, kind, options), speed);
          skipHold.current = false; setWaiting(false);
        }
        transport.tick(dt);
        const audio = transport.snapshot();
        if (audio.status === 'error' || audio.status === 'loading' || audio.status === 'paused') return;
        const fraction = audio.status === 'observing' || audio.status === 'done' ? 1 : audio.fraction;
        if (kind === 'intro') {
          const it = narratedFrame(0, 1, audio.segment, audio.count, fraction);
          introRef.current = it; setIntro(it);
          if (audio.status === 'done') { introRef.current = null; setIntro(null); transport.cancel(); }
          return;
        }
        const t = narratedFrame(st.beats[k].at, doneAt(st, k), audio.segment, audio.count, fraction);
        publish({ i: p.i, t });
        if (audio.status !== 'done') return;
        setWaiting(true);
        if (!skipHold.current && guided) return;
        transport.cancel(); setWaiting(false);
        if (k + 1 < st.beats.length) {
          publish({ i: p.i, t: st.beats[k + 1].at + .000001 });
        } else if (recapAtEnd(st.id)) {
          publish({ i: p.i, t: 1 });
        } else if (autoContinue && p.i + 1 < week.stages.length) {
          publish({ i: p.i + 1, t: 0 });
          introRef.current = 0; setIntro(0);
        } else setPlaying(false);
        return;
      }

      // Kimu's reviewed clip owns its range; it cannot enter a tour, a reading hold or another stage.
      if (formation) {
        const p = live.current;
        const st = week.stages[p.i];
        if (formation.week !== week.week || formation.stage !== st.id) { setPlaying(false); return; }
        const t = formationFrame(formation, p.t, dt, speed);
        publish({ i: p.i, t });
        if (t >= formation.end) setPlaying(false);
        return;
      }

      // While the camera moves to another view nothing runs: neither the stage's overview nor its steps.
      if (bridgeHold.current) return;

      // 1) Quick overview of the whole stage; the card then stays until it has been read
      //    (in guided mode, until the viewer presses "Hasi").
      if (introRef.current !== null && quick) {
        introRef.current = null;
        clock.current.key = '';
        setIntro(null);
      }
      if (introRef.current !== null) {
        const st = week.stages[live.current.i];
        if (!introClock.current) {
          introClock.current = now;

        }
        const it = Math.min(1, introRef.current + dt / PREVIEW_S);
        introRef.current = it;
        setIntro(it);
        const read = now - introClock.current >= previewMs(st) / speed && !speaking.current;
        if (it >= 1 && !guided && read) {
          introRef.current = null;
          clock.current.key = '';
          setIntro(null);
        }
        return;
      }

      // 2) Detailed playback, step by step.
      const p = live.current;
      const st = week.stages[p.i];
      let t = p.t + (dt * speed * NORMAL_RATE * (guided ? GUIDED_RATE : quick ? QUICK_RATE : 1)) / st.duration;
      const k = beatIndexAt(st, p.t);

      const key = `${st.id}:${k}`;
      if (clock.current.key !== key) {
        clock.current = { key, start: now };
        skipHold.current = false;

      }
      // Playback, narrated observation and manual steps must all show the same completed frame.
      const boundary = doneAt(st, k);
      const elapsed = now - clock.current.start;
      const dwell = quick ? quickDwellMs(st, k) : captionDwellMs(st, k) * (schemeOn ? SCHEME_DWELL : 1);
      const hold = t >= boundary && (guided ? !skipHold.current : elapsed < dwell && !skipHold.current);
      const remainingSeconds = hold && !guided ? Math.max(1, Math.ceil((dwell - elapsed) / 1000)) : null;
      if (waitSecondsRef.current !== remainingSeconds) {
        waitSecondsRef.current = remainingSeconds;
        setWaitSeconds(remainingSeconds);
      }
      if (hold) t = Math.max(p.t, boundary);
      setWaiting(hold);
      // A section's last stage ends: its recap opens (once a session) before anything goes on.
      if (t >= 1 && recapAtEnd(st.id)) {
        publish({ i: p.i, t: 1 });
        return;
      }
      let next: Pos = { i: p.i, t: Math.min(t, 1) };
      const lastQuestion = guided && hold && asksOn && st.beats[k]?.ask && !asked.includes(key);
      if (t >= 1 && !lastQuestion && autoContinue && p.i < week.stages.length - 1) {
        next = { i: p.i + 1, t: 0 };
        if (!quick) {
          introRef.current = 0;
          introClock.current = 0;
          setIntro(0);
        }
      }
      publish(next);
    };
    const onVisibility = () => {
      if (document.hidden) { cancelAnimationFrame(raf); raf = 0; }
      else if (!raf) { last = performance.now(); nextFrame = -Infinity; raf = requestAnimationFrame(step); }
    };
    document.addEventListener('visibilitychange', onVisibility);
    onVisibility();
    return () => { cancelAnimationFrame(raf); document.removeEventListener('visibilitychange', onVisibility); };
  }, [playing, speed, autoContinue, week, guided, quick, schemeOn, voice, formation, find, voiceStarted, voiceConfigured, transport, view.id, modelFrameMs, preserveCadence, asksOn, asked, askNow]);

  // Auto-stop at the end of the stage (or of the week, when auto-continuing).
  if (playing && !voice && !askNow && intro === null && pos.t >= 1 && (!autoContinue || pos.i === week.stages.length - 1)) setPlaying(false);

  // Glide: while paused, a step the viewer moves to plays itself out (from its start to its complete
  // frame) instead of cutting, so what the caption describes is seen happening.
  const glideRef = useRef<{ w: number; i: number; from: number; to: number; ms: number; start: number; finish?: number } | null>(null);
  const [glideRun, setGlideRun] = useState(0);
  // The step being glided to: the caption shows it at once, before the frame reaches it.
  const [glideAim, setGlideAim] = useState<{ w: number; i: number; k: number; slow?: boolean; studying?: boolean } | null>(null);
  const glideBeat = glideAim && glideAim.w === week.week && glideAim.i === pos.i ? glideAim.k : null;
  const notesBeatIndex = glideBeat ?? activeBeat;
  const notesBeat = stage.beats[notesBeatIndex];
  const notesProgress = (pos.t - notesBeat.at) / Math.max(.0001, (stage.beats[notesBeatIndex + 1]?.at ?? 1) - notesBeat.at);
  useEffect(() => {
    if (!glideRun) return;
    let raf = 0;
    let nextFrame = -Infinity;
    const tick = (now: number) => {
      const g = glideRef.current;
      if (!g || g.w !== week.week) return;
      // Class narration and manual step glides share the same pose budget as normal playback.
      // Absolute elapsed time still determines the pose and the exact completed frame.
      if (now + 0.25 < nextFrame) { raf = requestAnimationFrame(tick); return; }
      nextFrame = nextRenderDeadline(now, nextFrame, modelFrameMs, preserveCadence);
      // A step that changes the view starts once the camera has arrived.
      if (travelRef.current) {
        raf = requestAnimationFrame(tick);
        return;
      }
      if (!g.start) g.start = now;
      const x = Math.min(1, (now - g.start) / g.ms);
      // An isolated motion already has its own tissue easing. Traverse scene
      // time linearly and settle at the authored reading stop, in the same step.
      const t = x === 1 ? g.finish ?? g.to : g.from + (g.to - g.from) * (g.finish === undefined ? steady(x) : x);
      const next = { i: g.i, t };
      live.current = next;
      perfCount('glideFrame');
      setPos(next);
      if (x < 1) {
        raf = requestAnimationFrame(tick);
        return;
      }
      glideRef.current = null;
      setGlideAim(null);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [glideRun, week.week, modelFrameMs, preserveCadence]);
  const stopGlide = () => {
    if (!glideRef.current) return;
    glideRef.current = null;
    setGlideAim(null);
  };

  // Plain functions: nothing downstream depends on their identity (no memo'd children), and the
  // React Compiler lint can't preserve manual useCallback here, so memoization is left to it.
  const place = (next: Pos) => {
    transport.cancel();
    if (formation) { setFormation(null); setPlaying(false); }
    stopGlide();
    live.current = next;
    setPos(next);
  };
  const glideTo = (k: number, from: number, to: number, slow = false) => {
    if (reduced || to - from < 0.002) {
      place({ i: pos.i, t: to });
      return;
    }
    place({ i: pos.i, t: from });
    glideRef.current = { w: week.week, i: pos.i, from, to, ms: glideMs(stage, from, to, guided) * (slow ? 2 : 1), start: 0 };
    setGlideAim({ w: week.week, i: pos.i, k, slow });
    setGlideRun((n) => n + 1);
  };
  const clearTour = () => setTour(null);
  const startIntro = () => {
    if (quick || formation) return;
    introRef.current = 0;
    introClock.current = 0;
    clearTour();
    setIntro(0);
  };
  const endIntro = () => {
    if (introRef.current !== null && speaking.current) {
      transport.cancel();
      speaking.current = false;
    }
    introRef.current = null;
    clock.current.key = '';
    setIntro(null);
  };
  const seek = (i: number, t: number) => {
    endIntro();
    clearTour();
    place({ i, t });
  };
  /**
   * The step's structures one at a time, lit in the scene, each with its card in the caption's place.
   * Only the learner opens it (from the caption): playback and the Next key never run through it. The
   * animation pauses on the step's tour frame, where its structures have formed.
   */
  const startTour = (items: string[], idx = 0, auto = false) => {
    endIntro();
    stopGlide();
    setPlaying(false);
    setBira(false);
    const k = glideBeat ?? activeBeat;
    const at = tourAtOf(stage, k);
    if (stage.beats[k]?.tourAt !== undefined || pos.t < at || beatIndexAt(stage, pos.t) !== k) place({ i: pos.i, t: at });
    // The frame first, then what it draws: a structure not drawn there is left out of the walk.
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        const shown = items.filter((id) => structures.has(id) && drawnIn(svgRef.current, id));
        if (!shown.length) return;
        setTour({ items: shown, idx: Math.max(0, shown.indexOf(items[idx])), auto });
      }),
    );
  };
  const skipTour = () => {
    setTour(null);
    setBira(false);
  };
  /** Focus mode + browser full screen (inside the click/key gesture, as browsers require). */
  const enterFull = () => {
    try {
      window.sessionStorage.setItem(FS_ACCEPTED, '1');
    } catch {
      // Storage unavailable: it will simply be offered again next time.
    }
    autoFs.current = true;
    setFsOffer(false);
    setFocusMode(true);
    const el = appRef.current;
    if (el?.requestFullscreen && !document.fullscreenElement) void el.requestFullscreen().catch(() => {});
  };
  /**
   * An explanation is starting: go full screen if accepted before, else offer it (unless turned off).
   * The stage preview carries the offer in its own header, so only a start without a preview (quick
   * replay) shows the separate card: never two cards over the specimen at once.
   */
  const offerFull = () => {
    if (focusMode) return;
    if (fsAccepted()) enterFull();
    else if (getPref('fsAsk') && quick) setFsOffer(true);
  };
  const togglePlay = () => {
    // Resuming an unanswered checkpoint at t=1 is still part of this step.
    if (!playing && pendingAsk && !voice) { setPlaying(true); return; }
    const continuingNarration = voice && !!transport.key;
    setVoiceStarted(true);
    if (voice && !playing) transport.resume();
    if (formation) {
      if (pos.t >= formation.end) place({ ...pos, t: formation.start });
      setFormation(formation);
      setPlaying(!playing);
      return;
    }
    stopGlide();
    if (playing) setFsOffer(false);
    else if (!continuingNarration && intro === null && (pos.t <= 0.001 || pos.t >= 1)) offerFull();
    // The preview has finished and is waiting to be read: start the step-by-step playback.
    if (!voice && playing && intro !== null && intro >= 1) {
      endIntro();
      return;
    }
    if (needsStageRestart(playing, pos.t, continuingNarration)) {
      clearTour();
      place({ ...pos, t: 0 });
    }
    if (!playing && !continuingNarration && intro === null && !find && (pos.t <= 0.001 || pos.t >= 1)) startIntro();
    setPlaying(!playing);
  };
  /** Advance from a reading hold; in guided mode this also lets the learner stop narration. */
  const continueHold = () => {
    skipHold.current = true;
    if (voice) return;
    transport.cancel();
    speaking.current = false;
  };
  const openStage = (i: number) => {
    if (playing) startIntro();
    else endIntro();
    clearTour();
    place({ i, t: 0 });
    setSelected(null);
  };
  const gotoStage = (delta: number) => {
    // "Skip blue": stages whose steps are all blue are passed over, and a stage opens at its first step that is not.
    let i = pos.i + delta;
    if (skipBlue) while (i >= 0 && i < week.stages.length && stageAllBlue(week.stages[i])) i += Math.sign(delta);
    if (i < 0 || i >= week.stages.length) i = pos.i + delta;
    // While playing, a new stage opens with its quick preview.
    if (playing && i >= 0 && i < week.stages.length) startIntro();
    else endIntro();
    clearTour();
    i = Math.min(week.stages.length - 1, Math.max(0, i));
    const first = skipBlue ? nextShown([week.stages[i]], 0, 0, 1) : null;
    place({
      i,
      t: first && first.k > 0 ? week.stages[i].beats[first.k].at + 0.001 : 0,
    });
    setSelected(null);
  };
  /** "Hurrengo etapa" at the end of a stage: move on and keep playing, preview first. */
  const continueNext = () => {
    if (pos.i >= week.stages.length - 1) return;
    gotoStage(1);
    startIntro();
    setPlaying(true);
    offerFull();
  };
  const gotoBeat = (k: number) => {
    endIntro();
    clearTour();
    const kk = Math.max(0, Math.min(stage.beats.length - 1, k));
    const b = stage.beats[kk];
    if (playing || voice) {
      place({ i: pos.i, t: b.at + 0.001 });
      return;
    }
    // Paused: the step plays out up to its complete frame, continuing from here when "here" is on the
    // way (the previous step, or earlier in this one), else replaying it from its start.
    const to = doneAt(stage, kk);
    const onTheWay = pos.t < to && pos.t >= (stage.beats[kk - 1]?.at ?? 0);
    glideTo(kk, onTheWay ? pos.t : b.at + 0.001, to);
  };

  // Plain values: the React Compiler memoizes them (manual useMemo here could not be preserved).
  const stageIds = week.stages.map((s) => s.id);
  const stageIdx = stageIndexOf(stageIds);
  /** From the Eskema tree: watch a structure form (the step that makes it plays out). */
  const watchForm = (at: { stage: string; beat: number }) => {
    const idx = week.stages.findIndex((s) => s.id === at.stage);
    if (idx < 0) return;
    const st = week.stages[idx];
    const k = Math.max(0, Math.min(st.beats.length - 1, at.beat));
    if (idx === pos.i) {
      setPlaying(false);
      gotoBeat(k);
      return;
    }
    endIntro();
    clearTour();
    setSelected(null);
    place({ i: idx, t: k === 0 ? 0.001 : st.beats[k].at + 0.001 });
    setPlaying(true);
  };
  // Eskema mode: the panel beside the picture, for stages that have a drawing.
  const eskemaOn = schemeOn && !!liveScheme && !!plateOf(liveScheme, stage.id) && !find && !travel;
  const recapHere = eskemaOn && liveScheme ? recapFor(liveScheme, stageIdx, stage.id) : null;
  const recapShown = eskemaOn && recapOpen ? (liveScheme?.recaps?.find((r) => r.id === recapOpen) ?? null) : null;
  const continueAfterRecap = () => {
    setRecapOpen(null);
    startIntro();
    clearTour();
    place({ i: pos.i + 1, t: 0 });
    setPlaying(true);
  };
  /**
   * Paused with the current step's change not yet seen (the stage not started, a scrub into the middle of
   * a step): the Next key then plays it out first, and says so ("Hasi", "Ikusi urratsa") instead of
   * "Hurrengoa", so a press is never a surprise.
   */
  const unseen = !playing && intro === null && glideBeat === null && !find && !formation && !tour && pos.t < doneAt(stage, activeBeat) - 0.004;
  /** The micro-question is done (answered or skipped): on to the next step. */
  const doneAsk = () => {
    setAsked((a) => [...a, askKey]);
    if (!voice) {
      setWaiting(false);
      if (pos.t >= 1 && pos.i + 1 < week.stages.length) return continueNext();
      // A retry can jump straight to the hold without a playback tick.
      // Resume within this step, or a fresh clock would clear skipHold.
      clock.current.key = askKey;
    }
    continueHold();
  };
  const answerQuestion = (pick: number) => {
    if (!beat?.ask || attempt?.pick != null) return;
    const retry = !!attempt?.retry;
    if (!retry) recordAnswer(`mikro:${week.week}/${askKey}`, pick === beat.ask.answer, beat.ask.options[pick]);
    setAttempts(prev => ({ ...prev, [askKey]: { pick, retry } }));
  };
  const stepBeat = (delta: number) => {
    // → during the preview starts step 1 (the Next key's "Hasi"); it no longer skips over it.
    if (delta > 0 && intro !== null) {
      endIntro();
      return;
    }
    // → on the micro-question leaves it the same way as the Next key ("Saltatu" / "Jarraitu").
    if (delta > 0 && askNow) {
      doneAsk();
      return;
    }
    const shownBeat = glideBeat ?? activeBeat;
    if (delta > 0 && unseen) {
      gotoBeat(activeBeat);
      return;
    }
    endIntro();
    const k = shownBeat + delta;
    if (skipBlue) {
      const to = nextShown(week.stages, pos.i, k, delta > 0 ? 1 : -1);
      if (!to) return;
      if (to.i === pos.i) return gotoBeat(to.k);
      const st = week.stages[to.i];
      place({ i: to.i, t: delta > 0 ? (to.k === 0 ? 0 : st.beats[to.k].at + 0.001) : doneAt(st, to.k) });
      return;
    }
    if (k < 0) {
      if (pos.i > 0) place({ i: pos.i - 1, t: 0.999 });
      return;
    }
    if (k >= stage.beats.length) {
      if (pos.t < 0.999) place({ i: pos.i, t: 1 });
      else if (pos.i < week.stages.length - 1) place({ i: pos.i + 1, t: 0 });
      return;
    }
    gotoBeat(k);
  };

  const gotoWeekStage = (w: number, stageId: string, structureId?: string) => {
    // With a structure: the step that shows it (late in the step, where its tour would hold), lit.
    const target = getWeek(w)?.stages.find((s) => s.id === stageId);
    const k = structureId && target ? target.beats.findIndex((b) => b.focus?.includes(structureId)) : -1;
    const t = target && k >= 0 ? (target.beats[k].tourAt ?? target.beats[k].at + ((target.beats[k + 1]?.at ?? 1) - target.beats[k].at) * 0.75) : 1;
    if (w === week.week) {
      const idx = week.stages.findIndex((s) => s.id === stageId);
      if (idx >= 0) {
        endIntro();
        clearTour();
        setPlaying(false);
        place({ i: idx, t });
        if (structureId && structures.has(structureId)) pick(structureId);
      }
      setQuestionsOpen(false);
      return;
    }
    const q = new URLSearchParams({ etapa: stageId });
    if (structureId) q.set('egitura', structureId);
    if (k >= 0) q.set('une', t.toFixed(3));
    router.push(`/astea/${w}?${q.toString()}`);
  };

  /** Time machine: jump to the step where a structure forms and play it, remembering where we were. */
  const replay = (w: number, stageId: string, at: number, id?: string) => {
    const here: Back = {
      week: week.week,
      stage: stage.id,
      t: pos.t,
      view: view.id,
      selected,
      title: stage.title,
    };
    if (w === week.week) {
      const idx = week.stages.findIndex((s) => s.id === stageId);
      if (idx < 0) return;
      endIntro();
      clearTour();
      setBack(here);
      place({ i: idx, t: at + 0.001 });
      setSelected(id ?? null);
      setPlaying(true);
      return;
    }
    try {
      window.sessionStorage.setItem(studyKey(BACK_KEY), JSON.stringify({ ...here, to: `${w}/${stageId}` }));
    } catch {
      // Without storage the jump still works; only the way back is lost.
    }
    const q = new URLSearchParams({ etapa: stageId, une: String(at + 0.001), jolastu: '1' });
    if (id) q.set('egitura', id);
    router.push(`/astea/${w}?${q.toString()}`);
  };

  // The model supplies only a search hit; formation timing is looked up again in reviewed content.
  const kimuGo = useEffectEvent((t: KimuTarget) => {
    const destination = getWeek(t.week)?.stages.find(s => s.id === t.stage);
    if (!destination) return;
    const reviewed = formationOf(t.formation);
    const f = reviewed?.week === t.week && reviewed.stage === t.stage ? reviewed : undefined;
    setQuestionsOpen(false);
    setGlossaryOpen(false);
    setFind(null);
    window.clearTimeout(hoverTimer.current);
    setHovered(null);
    transport.cancel();
    speaking.current = false;
    endIntro();
    clearTour();
    setPlaying(false);
    const origin: Back = { week: week.week, stage: stage.id, t: pos.t, view: view.id, selected, title: stage.title };
    if (t.week !== week.week) {
      try { window.sessionStorage.setItem(studyKey(BACK_KEY), JSON.stringify({ ...origin, to: `${t.week}/${t.stage}` })); } catch {}
      const q = new URLSearchParams({ etapa: t.stage, une: String(f?.start ?? t.at) });
      if (f) { q.set('eraketa', f.structure); q.set('apunteak', '1'); }
      else if (t.structure) q.set('egitura', t.structure);
      if (f?.view ?? t.view) q.set('ikuspegia', (f?.view ?? t.view)!);
      if (t.notes) q.set('apunteak', '1');
      router.push(`/astea/${t.week}?${q}`);
      return;
    }
    if (t.notes) setPref('notes', true);
    setBack(origin);
    place({ i: week.stages.indexOf(destination), t: f?.start ?? t.at });
    const vid = f?.view ?? t.view;
    if (vid && destination.views.some(v => v.id === vid)) {
      setViewByStage(m => ({ ...m, [t.stage]: vid }));
      setManualView(m => ({ ...m, [t.stage]: true }));
    }
    setSelected(f ? null : t.structure ?? null);
    setFormation(f ?? null);
    setPlaying(!!f);
  });
  useEffect(() => registerKimuHost({ go: (t) => kimuGo(t) }), []);

  // ——— The class: guided mode, on a topic that has one (content/klasea), Kimu teaching ———
  const lesson = lessonFor(week);
  const kimuOpen = useKimuOpen();
  // The reader and the class board occupy the same column. Opening the
  // original notes must make them available even in a narrated topic.
  const classActive = mounted && guided && hasClass(week.week) && !notesOpen && !formation && !find;
  // Anything the student opens holds the class; it goes on (from the line's start) once closed.
  const classHold = selected ? 'Pausatuta: egitura bat irekita' : kimuOpen ? 'Pausatuta: Kimurekin' : questionsOpen ? 'Pausatuta: galderak irekita' : helpOpen || glossaryOpen ? 'Pausatuta' : null;
  /** Once the camera has arrived (a view change travels first) and the scene is still. */
  const whenStill = (then: () => void) => {
    let calm = 0;
    const poll = () => {
      calm = travelRef.current || glideRef.current ? 0 : calm + 1;
      if (calm >= 3) then();
      else window.setTimeout(poll, 60);
    };
    window.setTimeout(poll, 60);
  };
  /** The class moves the scene with the simulator's own glide, place and camera moves. */
  const classDriver: ClassDriver = {
    go: (sid, t, then, vid, rate = 1) => {
      const i = week.stages.findIndex((s) => s.id === sid);
      if (i < 0) return then();
      const st = week.stages[i];
      setPlaying(false);
      endIntro();
      clearTour();
      // The class picks the view (the line's own, else the step's): a view chosen by hand is let go.
      if (vid && st.views.some((v) => v.id === vid)) {
        setViewByStage((m) => ({ ...m, [sid]: vid }));
        setManualView((m) => ({ ...m, [sid]: true }));
      } else if (manualView[sid]) {
        setManualView((m) => ({ ...m, [sid]: false }));
        setAutoViewKey('');
      }
      const cur = live.current;
      if (cur.i !== i || t < cur.t - 0.002 || (reduced && t - cur.t >= 0.002)) place({ i, t });
      else if (t - cur.t >= 0.002) {
        stopGlide();
        glideRef.current = { w: week.week, i, from: cur.t, to: t, ms: Math.min(4500, glideMs(st, cur.t, t, true)) / rate, start: 0 };
        setGlideAim({ w: week.week, i, k: beatIndexAt(st, t) });
        setGlideRun((n) => n + 1);
      }
      whenStill(then);
    },
    play: (ms, until) => {
      const cur = live.current;
      const st = week.stages[cur.i];
      const to = Math.min(doneAt(st, beatIndexAt(st, cur.t)), until ?? 1);
      if (to - cur.t < 0.002) return;
      if (reduced) return place({ i: cur.i, t: to });
      stopGlide();
      glideRef.current = { w: week.week, i: cur.i, from: cur.t, to, ms, start: 0 };
      setGlideAim({ w: week.week, i: cur.i, k: beatIndexAt(st, cur.t) });
      setGlideRun((n) => n + 1);
    },
    halt: () => stopGlide(),
  };
  const klasea = useKlasea({ lesson, enabled: classActive, driver: classDriver, hold: !!classHold, link: classLink });
  const classOn = classActive && klasea.status === 'running';
  // The class owns the scene while it runs: playback, the preview, tours and the selection stop.
  const quietForClass = useEffectEvent(() => {
    setPlaying(false);
    endIntro();
    clearTour();
    transport.cancel();
    setSelected(null);
  });
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- once as the class starts; it stops the simulator's own playback
    if (classOn) quietForClass();
  }, [classOn]);
  // The link keeps the class's place (`klasea=<chunk>`), so a reload or a shared link returns to it.
  const classChunk = classOn ? klasea.cmd.chunk.id : classActive && klasea.status === 'card' ? classLink?.chunk ?? null : null;
  useStudyPosition(linkedWeek === week.week ? {
    week: week.week, stage: stage.id, view: view.id, t: pos.t,
    ...(classChunk ? { chunk: classChunk } : {}),
  } : null, playing || (classOn && !klasea.paused));
  // The progress page: times each stage was opened and time studied on it (only while in use).
  useStageStudy(week.week, stage.id, linkedWeek === week.week, playing || (classOn && !klasea.paused));
  useEffect(() => {
    if (linkedWeek !== week.week) return;
    const url = new URL(window.location.href);
    if (classChunk) url.searchParams.set('klasea', classChunk);
    else url.searchParams.delete('klasea');
    window.history.replaceState(null, '', url);
  }, [linkedWeek, week.week, classChunk]);
  const classHere = classOn ? klasea.here : null;
  const classHereKey = classHere ? `${classHere.chunk}/${classHere.line}` : '';
  useEffect(() => {
    setKimuHere({ week: week.week, stage: stage.id, beat: activeBeat, structure: selected ?? formation?.structure, view: view.id, lesson: classHere });
    return () => setKimuHere(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- classHere follows its key
  }, [week.week, stage.id, activeBeat, selected, formation, view.id, classHereKey]);

  const goBack = () => {
    if (!back) return;
    setFormation(null);
    setPlaying(false);
    setBack(null);
    try {
      window.sessionStorage.removeItem(studyKey(BACK_KEY));
    } catch {}
    if (back.href) {
      router.push(back.href);
      return;
    }
    if (back.week === week.week) {
      const idx = week.stages.findIndex((s) => s.id === back.stage);
      endIntro();
      clearTour();
      setPlaying(false);
      if (idx >= 0) place({ i: idx, t: back.t });
      if (back.view) {
        const bv = back.view;
        setViewByStage((m) => ({ ...m, [back.stage]: bv }));
        setManualView((m) => ({ ...m, [back.stage]: true }));
      }
      setSelected(back.selected);
      return;
    }
    const q = new URLSearchParams({
      etapa: back.stage,
      une: String(Math.max(0.001, back.t)),
    });
    if (back.view) q.set('ikuspegia', back.view);
    if (back.selected) q.set('egitura', back.selected);
    router.push(`/astea/${back.week}?${q.toString()}`);
  };

  /** The explanation panel: a column on wide screens (remembered), a drawer on narrow ones. */
  const narrow = () => focusMode || window.matchMedia(NARROW_SCREEN).matches;
  // What the right column shows right now (the switch in the top bar says exactly this): on a drawer
  // screen only while the drawer is open, whatever the wide-screen preference says.
  const drawer = useNarrowScreen() || focusMode;
  const columnShown = drawer ? panelOpen : infoOpen || notesOpen || panelOpen;
  const summaryShown = columnShown && !notesOpen;
  const notesShown = columnShown && notesOpen;
  // Eskema mode with its column open: a structure's card opens inside that column (never a third one).
  const eskemaCard = eskemaOn && !schemeFolded && !notesOpen;
  const inspector = (id: string) => (
    <Inspector id={id} week={week} currentStageId={stage.id} onClose={() => setSelected(null)} onSelect={pick} onGoto={(w, sid) => gotoWeekStage(w, sid, id)} onReplay={replay}
      onPractice={(c) => {
        setQuestionsConcept(c);
        setQuestionsOpen(true);
      }}
      onFind={findConcept}
    />
  );
  const openPanel = () => {
    if (eskemaCard) return;
    if (narrow()) setPanelOpen(true);
    else if (!infoOpen) setPref('panel', true);
  };
  const setNotesUrl = (on: boolean) => {
    const url = new URL(window.location.href);
    if (on) url.searchParams.set('apunteak', '1');
    else url.searchParams.delete('apunteak');
    window.history.replaceState(null, '', url);
  };
  // On mid-size screens the notes need the room: the outline folds while they are open (nothing saved:
  // closing the notes or widening the window gives it back), unless the viewer opens it themselves.
  const midScreen = useMidScreen();
  const [outlineKept, setOutlineKept] = useState(false);
  const notesFold = notesOpen && midScreen && !focusMode && !outlineKept;
  const outlineShown = outlineOpen && !notesFold;
  const toggleOutline = () => {
    if (notesFold) {
      setOutlineKept(true);
      setPref('outline', true);
    } else setPref('outline', !outlineOpen);
  };
  const togglePanel = () => {
    // The summary and the notes share the right column: from the notes, "Laburpena" swaps to the summary.
    if (notesOpen) {
      setReadingPlace(null);
      setPref('notes', false);
      setNotesUrl(false);
      setPref('panel', true);
      if (narrow()) setPanelOpen(true);
      return;
    }
    if (narrow()) setPanelOpen((v) => !v);
    else setPref('panel', !infoOpen);
  };
  const toggleNotes = () => {
    // Notes chosen but the drawer is shut: bring them back instead of switching them off.
    if (notesOpen && narrow() && !panelOpen) {
      setSelected(null);
      setPanelOpen(true);
      return;
    }
    const next = !notesOpen;
    setPref('notes', next);
    setSelected(null);
    if (next) {
      if (classActive) { setPlaying(false); transport.cancel(); }
      setPref('panel', true);
      setPanelOpen(true);
      setOutlineKept(false);
    } else {
      setReadingPlace(null);
      setPanelOpen(false);
    }
    setNotesUrl(next);
  };
  const choosePlayMode = (next: PlayMode) => {
    if (next === 'gidatua' && notesOpen && hasClass(week.week)) {
      setReadingPlace(null);
      setPref('notes', false);
      setNotesUrl(false);
      setPanelOpen(false);
    }
    setPlayMode(next);
  };
  const gotoNote = (ref: PassageChoice, source?: ReadingPlace, followClause = false) => {
    const target = getWeek(ref.week)?.stages.find(s => s.id === ref.stageId);
    const targetBeat = target?.beats[ref.beat];
    if (!target || !targetBeat) return;
    setSelected(null);
    setPlaying(false);
    setWaiting(false);
    if (ref.week === week.week) {
      setReadingPlace(source ?? null);
      const i = week.stages.findIndex(s => s.id === ref.stageId);
      // The reference is meaningful only in the intended plane. A view
      // chosen earlier in this stage may show an entirely different section.
      const intended = viewOfBeat(target, ref.beat) ?? target.views[0].id;
      setManualView(m => ({ ...m, [ref.stageId]: false }));
      setViewByStage(m => ({ ...m, [ref.stageId]: intended }));
      setInspectedStep(null);
      setPractice(null);
      const time = source ? describePassage(ref, skipBlue).time : targetBeat.at + .00001;
      // Only animate contiguous forward events in a single view. Quoting
      // an earlier event must never run a biological process in reverse.
      if (followClause && i === pos.i && view.id === intended &&
          (ref.beat === activeBeat || ref.beat === activeBeat + 1) && time > pos.t) {
        glideTo(ref.beat, pos.t, time);
      } else {
        seek(i, time);
      }
      if (source && narrow()) setPanelOpen(false);
      if (source) requestAnimationFrame(() => {
        const clause = followClause && document.getElementById('reading-clause');
        (clause || document.getElementById('reading-return'))?.focus({ preventScroll: true });
      });
    } else if (source && ref.context) {
      const home = { week: week.week, stageId: stage.id, view: view.id, time: pos.t };
      // Browser Back and the in-app return both preserve the exact line and frame.
      window.history.replaceState(window.history.state, '', readingUrl({ ...source, origin: home }));
      router.push(readingUrl(source, home));
    } else {
      const q = new URLSearchParams({ etapa: ref.stageId, une: String(targetBeat.at + .00001), apunteak: '1' });
      router.push(`/astea/${ref.week}?${q}`);
    }
  };

  const returnToReading = () => {
    if (!readingPlace) return;
    stopGlide();
    setPlaying(false);
    setSelected(null);
    setPractice(null);
    setInspectedStep(null);
    if (readingPlace.origin) {
      router.replace(readingUrl(readingPlace));
      return;
    }
    setPanelOpen(true);
    setReadingPlace({ ...readingPlace, restore: true, atStep: askKey });
  };

  // ——— "Aurkitu" (find the structure) quiz ———
  const presentIds = () => {
    const svg = svgRef.current;
    if (!svg) return [] as string[];
    const ids = new Set<string>();
    svg.querySelectorAll<SVGGElement>('[data-part]').forEach((g) => {
      const id = g.dataset.part!;
      const op = Number(g.getAttribute('opacity') ?? 1);
      if (op > 0.5 && structures.has(id)) ids.add(id);
    });
    return [...ids];
  };

  const nextTarget = (prev: string | null) => {
    return chooseTarget(presentIds().filter((id) => id !== prev));
  };

  const startFind = (want?: string) => {
    stopGlide();
    setFormation(null);
    setPlaying(false);
    setSelected(null);
    setFind({ target: want && presentIds().includes(want) ? want : nextTarget(null), ok: 0, tries: 0, message: null });
  };

  // A requested find target waits for its scene to be drawn (after a stage jump or a deep link).
  const runPendingFind = useEffectEvent(() => {
    if (!pendingFind) return;
    startFind(pendingFind);
    setPendingFind(null);
  });
  useEffect(() => {
    if (!pendingFind || !mounted) return;
    const raf = requestAnimationFrame(() => runPendingFind());
    return () => cancelAnimationFrame(raf);
  }, [pendingFind, mounted, pos.i]);

  /** Re-test a concept as an image: go where it is drawn and ask for it in the find quiz. */
  const findConcept = (id: string) => {
    const f = firstSeenOf(id);
    setQuestionsOpen(false);
    if (!f) return;
    if (f.week === week.week) {
      const idx = week.stages.findIndex((s) => s.id === f.stage);
      endIntro();
      clearTour();
      setPlaying(false);
      place({ i: idx, t: 1 });
      setPendingFind(id);
      return;
    }
    router.push(`/astea/${f.week}?${new URLSearchParams({ etapa: f.stage, une: '1', aurkitu: id }).toString()}`);
  };

  const answerFind = (id: string) => {
    if (!find?.target) return;
    const ok = id === find.target;
    recordAnswer(imageId(find.target), ok, nameOf(id));
    setFlash({ id, ok });
    setFind(
      (f) =>
        f && {
          ...f,
          ok: f.ok + (ok ? 1 : 0),
          tries: f.tries + 1,
          message: ok ? `Bai! Hori da ${nameOf(id)}.` : `Ez: hori ${nameOf(id)} da.`,
        },
    );
    window.setTimeout(
      () => {
        setFlash(null);
        if (ok) {
          const target = nextTarget(id);
          setFind((f) => f?.target === id ? { ...f, target, message: null } : f);
        }
      },
      ok ? 900 : 1100,
    );
  };

  const revealFind = () => {
    if (!find?.target) return;
    const id = find.target;
    setFlash({ id, ok: true });
    setFind(
      (f) =>
        f && {
          ...f,
          tries: f.tries + 1,
          message: `Hemen dago: ${nameOf(id)}.`,
        },
    );
    window.setTimeout(() => {
      setFlash(null);
      const target = nextTarget(id);
      setFind((f) => f?.target === id ? { ...f, target, message: null } : f);
    }, 1500);
  };

  // Re-check after the scene renders (deep links, view switches): is the selection drawn here?
  useEffect(() => {
    if (!selected) return;
    const raf = requestAnimationFrame(() => setSelectedLit(!!svgRef.current?.querySelector(`[data-part="${CSS.escape(selected)}"]`)));
    return () => cancelAnimationFrame(raf);
  }, [selected, stage.id, view.id, mounted]);

  // Cognitive focus: shade the context only when the step's own structures are drawn in this view.
  const [focusLit, setFocusLit] = useState(false);
  const focusKey = `${stage.id}/${view.id}/${activeBeat}`;
  useEffect(() => {
    const raf = requestAnimationFrame(() => setFocusLit(!!beat?.focus?.some((id) => drawnIn(svgRef.current, id))));
    return () => cancelAnimationFrame(raf);
  }, [focusKey, beat, mounted]);

  // 3D views turn by dragging: said once, as a chip in the view corner, until the viewer has done it.
  const [turned3d, setTurned3d] = useState<boolean | null>(null);
  if (mounted && turned3d === null) setTurned3d(readTurned());
  const [turnable, setTurnable] = useState('');
  useEffect(() => {
    // A 3D view's geometry is built off the main thread: keep looking while the view is on screen. Only the live view counts — the drawing
    // the camera is leaving (a fading ghost, a camera move between views) may be a 3D one.
    const look = () => {
      const found = [...(svgRef.current?.querySelectorAll('.stage3d[data-orbit]') ?? [])].some((el) => !el.closest('.scene-ghost, .view-zoom, .travel'));
      setTurnable(found ? sceneKey : '');
    };
    const raf = requestAnimationFrame(look);
    const id = window.setInterval(look, 400);
    return () => {
      cancelAnimationFrame(raf);
      window.clearInterval(id);
    };
  }, [sceneKey, mounted]);
  // 3D bira: every structure of the 3D model in turn, each named with its card while the camera turns to
  // the side it is best seen from (Stage3D aims at the lit structure). Runs paused too, at the tour's pace.
  const [bira, setBira] = useState(false);
  const startBira = () => {
    const svg = svgRef.current;
    if (!svg) return;
    // The step's own structures first (what it is about), then the rest of the model as the stage lists it.
    const focus = stage.beats[activeBeat]?.focus ?? [];
    const order = (id: string) => {
      const f = focus.indexOf(id);
      if (f >= 0) return f;
      const i = stage.structures.indexOf(id);
      return 100 + (i < 0 ? 999 : i);
    };
    const ids = [...new Set([...svg.querySelectorAll('.stage3d [data-part]')].map((el) => el.getAttribute('data-part') ?? ''))]
      .filter((id) => structures.has(id) && drawnIn(svg, id))
      .sort((a, b) => order(a) - order(b));
    if (!ids.length) return;
    transport.cancel();
    speaking.current = false;
    setPlaying(false);
    setBira(true);
    setTour({ items: ids, idx: 0, auto: false });
  };
  if (bira && !tour) setBira(false);
  // Playback and a tour never run together: pressing play closes it.
  if (playing && tour) setTour(null);
  useEffect(() => {
    if (!tour?.auto || playing) return;
    // A 3D bira adds the camera's turn (about a second) to the reading time.
    const id = window.setTimeout(
      () => setTour((tr) => (!tr ? tr : tr.idx + 1 < tr.items.length ? { ...tr, idx: tr.idx + 1 } : null)),
      tourMs(tour.items[tour.idx], guided) / speed + (bira ? 1200 : 0),
    );
    return () => window.clearTimeout(id);
  }, [bira, tour, playing, guided, speed]);
  const tourStep = (d: number) => setTour((tr) => (!tr ? tr : { ...tr, idx: Math.max(0, Math.min(tr.items.length - 1, tr.idx + d)), auto: false }));
  const onTurn = () => {
    setTurned3d(true);
    try {
      window.localStorage.setItem(TURNED_KEY, '1');
    } catch {}
  };

  const inScene = (id: string) => !!svgRef.current?.querySelector(`[data-part="${CSS.escape(id)}"]`);
  const pick = (id: string) => {
    setSelected(id);
    setSelectedLit(inScene(id));
  };

  const onSelect = (id: string) => {
    if (find) {
      answerFind(id);
      return;
    }
    if (formation) setPlaying(false);
    pick(id);
    openPanel();
  };

  // Focus mode and full screen go together: leaving one (the F key, the button) leaves the other.
  useEffect(() => {
    if (focusMode) return;
    autoFs.current = false;
    if (document.fullscreenElement && document.fullscreenElement === appRef.current) void document.exitFullscreen?.().catch(() => {});
  }, [focusMode]);

  // The full-screen offer steps aside on its own after a while.
  useEffect(() => {
    if (!fsOffer) return;
    const id = window.setTimeout(() => setFsOffer(false), 10000);
    return () => window.clearTimeout(id);
  }, [fsOffer]);

  // The explanation has ended (playback stopped at the end): leave the full screen we entered for it.
  useEffect(() => {
    if (playing || !focusMode || pos.t < 1 || !autoFs.current) return;
    const id = window.setTimeout(() => setFocusMode(false), 1800);
    return () => window.clearTimeout(id);
  }, [playing, focusMode, pos.t]);

  // The class lights what Kimu names (or what a check has placed); names appear as they are said, and
  // "Zer da hau?" hides the name it asks for.
  const classFocus = classOn ? (klasea.checkFocus.length ? klasea.checkFocus : klasea.cmd.focus) : [];
  /** What Kimu points at and the scene puts forward: the structure just named (or the chip just placed). */
  const classPoint = classOn ? (klasea.checkFocus.length ? klasea.checkFocus[klasea.checkFocus.length - 1] : klasea.cmd.point) : null;
  const spotting = classOn && klasea.cmd.check?.kind === 'zer-da-hau' && klasea.state.phase === 'ask' ? klasea.cmd.check.structure : null;
  const classNamed = (() => {
    if (!classOn) return null;
    const said = new Set<string>(klasea.checkFocus);
    stepsOf(lesson).forEach((s, i) => {
      if (s.kind !== 'line' || i >= klasea.state.step) return;
      for (const id of lesson.chunks[s.chunk].lines[s.line].focus ?? []) said.add(id);
    });
    // The line being said: a name shows as the voice says it.
    for (const id of klasea.cmd.heardIds) said.add(id);
    const all = klasea.cmd.allNames;
    if (all && !spotting) return null;
    return (id: string) => id !== spotting && !partsOf(spotting ?? '').includes(id) && (all || said.has(id) || knownBefore(id, week.week, stage));
  })();
  const [classLit, setClassLit] = useState(false);
  const classFocusKey = `${sceneKey}|${classFocus.join(' ')}`;
  useEffect(() => {
    const ids = classFocusKey.split('|')[1].split(' ').filter(Boolean);
    const raf = requestAnimationFrame(() => setClassLit(ids.some((id) => drawnIn(svgRef.current, id))));
    return () => cancelAnimationFrame(raf);
  }, [classFocusKey, mounted]);

  // On a comparison plate the scene supplies its own names, including the primordium's name at that age.
  const comparing = !playing && view.ownFocus && beat?.compareLabel && beat.completeAt !== undefined
    && Math.abs(pos.t - (beat.compareAt ?? beat.completeAt)) < 0.0001;
  const [reviewOrigin, setReviewOrigin] = useState<{
    key: string; question: number; view: string; manual: boolean;
  } | null>(null);
  const motionAvailable = supportsMotionStudy(week.week) && !voice && !find && !formation && !classActive && !travel && intro === null && !tour;
  const canStudy = motionAvailable && !askNow;
  const clauses = canStudy && !playing && readingPlace && readingPlace.choice.stageId === stage.id &&
    readingPlace.choice.beat === (glideBeat ?? activeBeat) && view.id === viewOfBeat(stage, glideBeat ?? activeBeat)
    ? readingSequence(readingPlace, skipBlue) : undefined;
  const demonstration = motionAvailable && view.id === viewOfBeat(stage, activeBeat) ? studyRange(stage, activeBeat, week.week) : null;
  const range = askNow ? null : demonstration;
  const rehearsing = attempt?.retry && !asked.includes(askKey);
  const studyingGlide = !!glideAim?.studying && glideBeat === activeBeat;
  const currentKey = range && !playing && (glideBeat === null || studyingGlide) ? sceneKey + '/' + activeBeat : null;
  if (inspectedStep !== null && inspectedStep !== currentKey) setInspectedStep(null);
  const studyMotion = inspectedStep !== null && inspectedStep === currentKey;
  // The text filter can change while inspecting a mistake. Resolve the
  // current wording again instead of retaining a prompt no longer taught.
  const reviewLink = studyMotion && reviewOrigin?.key === currentKey
    ? questionReview(week.week, stage, reviewOrigin.question, skipBlue) : undefined;
  const reviewingMotion = reviewLink ? reviewOrigin : null;
  if (reviewOrigin && !reviewingMotion) setReviewOrigin(null);
  const playMotion = () => {
    if (studyingGlide) return stopGlide();
    if (!range || !studyMotion || reduced) return;
    const from = pos.t >= range.to - 1e-5 ? range.from : Math.max(pos.t, range.from);
    const fullMs = Math.max(3600, glideMs(stage, range.from, range.to, true));
    const ms = Math.max(160, fullMs * (range.to - from) / (range.to - range.from));
    place({ i: pos.i, t: from });
    glideRef.current = { w: week.week, i: pos.i, from, to: range.to, ms, start: 0, finish: range.end };
    setGlideAim({ w: week.week, i: pos.i, k: activeBeat, studying: true });
    setGlideRun(n => n + 1);
  };
  // Taking a break must never skip a transition when the tablet wakes.
  useEffect(() => {
    if (!studyingGlide) return;
    const pause = () => {
      if (!glideRef.current?.finish) return;
      glideRef.current = null;
      setGlideAim(null);
    };
    const hidden = () => { if (document.hidden) pause(); };
    const block = !studyMotion || reduced || helpOpen || questionsOpen || glossaryOpen || selected ||
      kimuOpen || (drawer && panelOpen);
    if (block) {
      const raf = requestAnimationFrame(pause);
      return () => cancelAnimationFrame(raf);
    }
    document.addEventListener('visibilitychange', hidden);
    return () => document.removeEventListener('visibilitychange', hidden);
  }, [studyingGlide, studyMotion, reduced, helpOpen, questionsOpen, glossaryOpen, selected, kimuOpen, drawer, panelOpen]);
  // Only link directly adjacent movements. Never jump over an explanation,
  // a change of view, or a step omitted in the current course mode.
  const adjacentMotion = (delta: -1 | 1) => {
    const k = activeBeat + delta;
    if (!studyMotion || reviewingMotion || !stage.beats[k] || (skipBlue && blueSteps(stage)[k])) return;
    const next = studyRange(stage, k, week.week);
    if (!next || viewOfBeat(stage, k) !== view.id) return;
    return { k, time: delta > 0 ? next.from : next.end };
  };
  const previousMotion = adjacentMotion(-1);
  const nextMotion = adjacentMotion(1);
  const inspectMotion = ({ k, time }: { k: number; time: number }) => {
    setInspectedStep(sceneKey + '/' + k);
    seek(pos.i, time);
  };
  const revisitQuestion = () => {
    if (!reviewingMotion) return;
    const { question, view: original, manual } = reviewingMotion;
    setReviewOrigin(null);
    setInspectedStep(null);
    setSelected(null);
    setViewByStage(m => ({ ...m, [stage.id]: original }));
    setManualView(m => ({ ...m, [stage.id]: manual }));
    seek(pos.i, doneAt(stage, question));
    skipHold.current = false;
    setWaiting(true);
    setPlaying(true);
  };
  const retryQuestion = reviewingMotion && guided && asksOn ? revisitQuestion : undefined;
  const omitBlue = () => {
    if (!reviewingMotion || questionReview(week.week, stage, reviewingMotion.question, true)) return;
    stopGlide();
    const source = reviewingMotion.question;
    // The question may still belong to the syllabus even when its visual
    // explanation has just been filtered out. Return without grading it.
    if (retryQuestion && !isBlueStep(stage, source) && taughtBeat(stage.beats[source]).ask) return retryQuestion();
    setReviewOrigin(null);
    setInspectedStep(null);
    if (isBlueStep(stage, activeBeat)) {
      const shown = nextShown(week.stages, pos.i, activeBeat, 1) ?? nextShown(week.stages, pos.i, activeBeat, -1);
      if (shown) seek(shown.i, week.stages[shown.i].beats[shown.k].at + 0.00001);
    }
  };
  const closeMotion = () => {
    stopGlide();
    if (retryQuestion) return retryQuestion();
    setInspectedStep(null);
  };
  const review = askNow && motionAvailable ? questionReview(week.week, stage, activeBeat, skipBlue) : undefined;
  const showReason = review ? () => {
    const key = `${week.week}/${stage.id}/${review.view}/${review.k}`;
    setAttempts(prev => ({ ...prev, [askKey]: { pick: null, retry: true } }));
    setSelected(null);
    setPlaying(false);
    setWaiting(false);
    setReviewOrigin({ key, question: activeBeat, view: view.id, manual: !!manualView[stage.id] });
    setViewByStage(m => ({ ...m, [stage.id]: review.view }));
    setManualView(m => ({ ...m, [stage.id]: false }));
    setInspectedStep(key);
    seek(pos.i, review.time);
  } : undefined;
  // Identify structures on the same live model, without a second WebGL scene.
  const practiceKey = sceneKey + '/' + activeBeat;
  const canIdentify = canStudy && view.id === viewOfBeat(stage, activeBeat) && !playing && (glideBeat === null || studyingGlide);
  if (practice && (!canIdentify || practice.key !== practiceKey)) setPractice(null);
  const testing = !!practice && canIdentify && practice.key === practiceKey;
  const drill = useDiagramPractice(svgRef, testing ? practiceKey : null, beat?.focus ?? NONE);
  const startPractice = () => {
    setPractice({ key: practiceKey, resume: studyMotion ? pos.t : null });
    setInspectedStep(null);
    setWaiting(false);
    setSelected(null);
    seek(pos.i, range?.end ?? doneAt(stage, activeBeat));
  };
  const exitPractice = () => {
    setPractice(null);
    if (practice?.resume != null && range) inspectMotion({ k: activeBeat, time: practice.resume });
  };

  // Keyboard shortcuts. The listener is subscribed once; the effect event always sees fresh state.
  const onKey = useEffectEvent((e: KeyboardEvent) => {
    const tag = (e.target as HTMLElement)?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (e.key === ' ' && ((askNow && tag === 'BUTTON') ||
      (e.target as HTMLElement)?.closest('.notes-panel, #reading-return, [data-clauses], [data-study-control], .ask button'))) return;
    // The question window has its own keys (1–4, Enter): only Escape reaches the simulator.
    if (questionsOpen && e.key !== 'Escape') return;
    if ((testing || studyMotion) && !questionsOpen && !helpOpen && !glossaryOpen) {
      if (e.key === 'Escape') {
        e.preventDefault();
        stopGlide();
        if (testing) setPractice(null);
        else closeMotion();
        return;
      }
      if (testing && !e.ctrlKey && !e.metaKey && !e.altKey && /^[1-9]$/.test(e.key)) {
        e.preventDefault();
        const point = drill.numbers[Number(e.key) - 1];
        if (point) drill.answer(point.id);
        return;
      }
      if (testing && e.key === 'Enter' && tag !== 'BUTTON' && tag !== 'A' && !e.repeat &&
          drill.picked && drill.picked === drill.target?.id && !drill.done) {
        e.preventDefault();
        drill.move(1);
        return;
      }
      if (e.key === ' ' && tag === 'BUTTON') return;
      if (e.key === ' ') {
        e.preventDefault();
        if (studyMotion && !e.repeat) playMotion();
        return;
      }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault();
        if (studyMotion && range) {
          const unit = (range.to - range.from) / (e.shiftKey ? 100 : 20);
          const next = Math.min(range.to, pos.t) + (e.key === 'ArrowLeft' ? -unit : unit);
          seek(pos.i, next >= range.to ? range.end : Math.max(range.from, next));
        }
        return;
      }
    }
    // In the class: Space pauses Kimu, the arrows go to the next or the last sentence.
    // + and − change the class's speed.
    if (classOn && (e.key === '+' || e.key === '=' || e.key === '-') && !e.ctrlKey && !e.metaKey) {
      e.preventDefault();
      klasea.shiftRate(e.key === '-' ? -1 : 1);
      return;
    }
    if (classOn && (e.key === ' ' || e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
      e.preventDefault();
      const asking = klasea.state.phase === 'ask' || klasea.state.phase === 'feedback';
      if (e.key === ' ') {
        if (!asking) klasea.togglePause();
      } else if (e.key === 'ArrowRight') {
        if (klasea.state.phase === 'feedback') klasea.cont();
        else if (!asking) klasea.next();
      } else klasea.back();
      return;
    }
    if (e.key === ' ') {
      e.preventDefault();
      togglePlay();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      if (e.shiftKey) gotoStage(1);
      else stepBeat(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      if (e.shiftKey) gotoStage(-1);
      else stepBeat(-1);
    } else if (e.key.toLowerCase() === 'l') cycleLabels();
    else if (e.key.toLowerCase() === 'g' && !e.ctrlKey && !e.metaKey)
      choosePlayMode(mode === 'gidatua' ? 'arrunta' : mode === 'arrunta' ? 'azkarra' : mode === 'azkarra' && liveScheme ? 'eskema' : 'gidatua');
    else if (e.key.toLowerCase() === 'f' && !e.ctrlKey && !e.metaKey) setFocusMode((v) => !v);
    else if (schemeOn && e.key.toLowerCase() === 'e' && !e.ctrlKey && !e.metaKey && !e.altKey) setSchemeFolded((v) => !v);
    else if (e.key === '[') toggleOutline();
    else if (e.key === ']') togglePanel();
    else if (e.key.toLowerCase() === 'n' && !e.ctrlKey && !e.metaKey && !e.altKey) { e.preventDefault(); toggleNotes(); }
    else if (e.key === '?') setHelpOpen(true);
    else if (e.key === 'Escape') {
      if (helpOpen) {
        setHelpOpen(false);
        return;
      }
      if (focusMode && !selected && !find) {
        setFocusMode(false);
        return;
      }
      setSelected(null);
      setFind(null);
      setGlossaryOpen(false);
      setQuestionsOpen(false);
      setPanelOpen(false);
      setNowOpen(false);
    } else if (/^[1-9]$/.test(e.key)) {
      const v = stage.views[Number(e.key) - 1];
      if (v) chooseView(v.id);
    }
  });
  useEffect(() => {
    const listener = (e: KeyboardEvent) => onKey(e);
    window.addEventListener('keydown', listener);
    return () => window.removeEventListener('keydown', listener);
  }, []);

  const ctx: SceneContextValue = {
    studyMotion: studyMotion || testing,
    studyInterval: studyMotion && range ? [range.from, range.to] : undefined,
    selected: find || !selectedLit ? null : selected,
    hovered: find ? hovered : hovered,
    focus: classOn ? classFocus : find || intro !== null ? [] : formation ? (formation.highlight ?? [formation.structure]) : voice && audioState.focus.length ? audioState.focus : (beat?.focus ?? []),
    mentioned: comparing || classOn || find || intro !== null || formation || !beat ? NONE : saidIn(beat.text, stage.structures),
    dimContext: classOn ? classLit && !view.ownFocus : !formation && focusLit && !view.ownFocus && !find && intro === null,
    spotlight: classOn ? (classLit ? classPoint : null) : !find && intro === null && tour ? tour.items[tour.idx] : null,
    spotKeep: classOn,
    showLabels: testing || (showLabels && intro === null),
    numberOf: testing ? drill.numberOf : null,
    asked: testing ? drill.picked : null,
    named: classOn ? (labelMode === 'urratsez' || spotting ? classNamed : null) : labelMode === 'urratsez' && !formation && !find ? namedAt(week.week, stage, glideBeat ?? activeBeat) : null,
    quiz: !!find,
    quizFlash: testing && drill.picked ? { id: drill.picked, ok: drill.picked === drill.target?.id } : flash,
    nameOf,
    isSpace,
    partsOf,
    onSelect: testing ? drill.answer : onSelect,
    onHover: hoverScene,
    reviewMark: (id) => sceneMarks[sceneMarkKey({ week: week.week, id })]?.state,
    onMarkLabel: travel ? undefined : (id, name) => {
      cycleSceneMark({ week: week.week, stage: stage.id, view: view.id, t: pos.t, id, name, taughtOnly: sceneTaughtOnly });
      requestProgressSync();
    },
  };

  // Rings for step structures drawn too small to notice: the tour's current one, else the selection, else the step's.
  const spot = !find && intro === null && tour ? tour.items[tour.idx] : null;
  // These models supply moving callouts. Measuring every tiny cell for a second
  // set of zoom pills obscures the movement and forces SVG layout during playback.
  const guidedModel = supportsMotionStudy(week.week) && (view.id === '3d' || view.id === 'biraketa' ||
    view.id === 'domeinuak-3d' || 'spec' in view.scene);
  const stepMarks = guidedModel || (view.ownFocus && beat?.compareLabel) ? NONE : (beat?.focus ?? []);
  const marks = classOn ? classFocus : find || intro !== null ? [] : formation ? [formation.structure] : spot ? [spot] : selected && selectedLit ? [selected] : voice && audioState.focus.length ? audioState.focus : stepMarks;

  // Legend: categories present in this stage.
  const legend = legendOf(stage.structures);

  const clockBeat = glideBeat ?? activeBeat;
  const { day, label: timeLabel } = sceneTime(week.week, stage, view, clockBeat, pos.t);
  // The locator may interpolate a silhouette. This is not a date for the learner.
  const bodyDay = typeof view.age === 'number' ? view.age : (view.body ?? day ?? lerpDay(stage.dayRange, pos.t));
  const landmarks = nowOpen && day === null ? stage.beats.flatMap((b, k) => {
    if (sceneTaughtOnly && isBlueStep(stage, k)) return [];
    const facing = stage.views.find(v => v.id === viewOfBeat(stage, k)) ?? stage.views[0];
    return [{ k, idea: ideaOf(sceneTaughtOnly ? taughtBeat(b) : b), when: sceneTime(week.week, stage, facing, k, doneAt(stage, k)).label }];
  }) : [];

  // A view change: the camera moves (travel or zoom) when it can; the live map in the stage bar shows
  // the old and the new plane on the body either way, so no card covers the picture.
  const snap: ViewSnap = { key: sceneKey, week: week.week, stageTitle: stage.title, label: view.label, plane: view.plane, day: bodyDay, level: view.locator?.level, orientation: view.orientation };
  const [seenView, setSeenView] = useState<ViewSnap | null>(null);
  // Only once the deep link has been applied: the view a link replaces was never on screen.
  if (mounted && linkedWeek === week.week && seenView?.key !== sceneKey) {
    setSeenView(snap);
    // When the view of the same body changes (by the simulation or by the viewer), the camera travels from the old plane to the new one.
    const [fw, fs, fv] = seenView?.key.split('/') ?? [];
    const fromView = Number(fw) === week.week ? week.stages.find((x) => x.id === fs)?.views.find((x) => x.id === fv) : undefined;
    // Jump to a review's exact evidence and back with a crossfade. A camera
    // flight suspends study mode and would drop the return to the question.
    const may = !reviewingMotion && !askNow && !formation && !reduced && !travel && intro === null && fromView && seenView;
    const plan = may ? travelPlan(week.week, bodyDay, fromView, view, seenView.day) : null;
    // A close-up of another view (of this stage, or one it names across a stage change): the camera dives
    // into where it is (or pulls back out). Across a stage change it runs while the stage's preview starts.
    const crossing = fs !== stage.id && intro !== null;
    const zoom = (may || (crossing && !formation && !reduced && !travel && fromView && seenView)) && !plan ? zoomPlan(fromView!, view, fs, stage.id) : null;
    // Two views with no move between them, both bridged to a third: out to it and in to the other.
    const hub = may && !plan && !zoom && fs === stage.id ? hubPlan(fromView, view, stage.views) : null;
    if (plan) setTravel({ key: sceneKey, plan });
    else if (zoom) setTravel({ key: sceneKey, zoom });
    else if (hub) setTravel({ key: sceneKey, zoom: hub.first, via: { view: hub.via, next: hub.next } });
    else if (travel) setTravel(null);
  }
  // Playback waits while the camera moves.
  useEffect(() => {
    bridgeHold.current = !!travel;
  }, [travel]);
  /** "Non nago?": out to the whole body (the plane on it) and back in, on the same view. */
  const reveal = revealPlan(week.week, bodyDay, view);
  const startReveal = () => {
    if (!reveal || travel || reduced) return;
    setPlaying(false);
    endIntro();
    clearTour();
    setGhost({ key: sceneKey, i: pos.i, view: view.id, t: pos.t });
    setTravel({ key: sceneKey, plan: reveal });
  };
  /** The topic's transverse cuts of the modelled body: the live map's plane snaps to them (one per level). */
  const cutStops: CutStop[] = (() => {
    const all = week.stages.flatMap((s) =>
      s.views.filter((v) => v.plane === 'zeharkakoa' && v.locator?.level !== undefined && v.travel !== false).map((v): CutStop => ({ level: v.locator!.level ?? 0.5, stage: s.id, view: v.id, note: v.locator!.note ?? '', title: s.title })),
    );
    const out: CutStop[] = [];
    for (const c of all) {
      const twin = out.findIndex((o) => Math.abs(o.level - c.level) < 0.04);
      if (twin < 0) out.push(c);
      else if (c.stage === stage.id && c.view === view.id) out[twin] = c;
    }
    return out.sort((a, b) => a.level - b.level);
  })();
  /** The plane let go on another cut: that view, at the step that shows it (with the way back when it is another stage). */
  const gotoCut = (c: CutStop) => {
    if (c.stage === stage.id) {
      chooseView(c.view);
      return;
    }
    const idx = week.stages.findIndex((s) => s.id === c.stage);
    if (idx < 0) return;
    const target = week.stages[idx];
    let k = -1;
    let shownView = target.views[0].id;
    target.beats.forEach((b, j) => {
      if (b.view && target.views.some((v) => v.id === b.view)) shownView = b.view;
      if (k < 0 && shownView === c.view) k = j;
    });
    setBack({ week: week.week, stage: stage.id, t: pos.t, view: view.id, selected, title: stage.title });
    endIntro();
    clearTour();
    setPlaying(false);
    if (k < 0) {
      setManualView((m) => ({ ...m, [c.stage]: true }));
      setViewByStage((m) => ({ ...m, [c.stage]: c.view }));
    }
    place({ i: idx, t: k >= 0 ? doneAt(target, k) : 0 });
    setSelected(null);
  };
  // The path from the whole body to this view: the body (out and back), the region or the drawing a close-up came from, this view.
  const parentView = view.zoom ? stage.views.find((v) => v.id === view.zoom!.from) : undefined;
  const crumbs: Crumb[] = [
    { label: shapeFor(week.week, bodyDay, view.plane) === 'fetua' ? 'Fetua' : 'Enbrioia', tip: reveal ? 'Kamera atzera: gorputz osoa eta planoa, eta berriro hona' : undefined, onClick: reveal && !reduced ? startReveal : undefined },
    ...(parentView ? [{ label: parentView.label, tip: `Itzuli ${parentView.label.toLowerCase()} ikuspegira`, onClick: () => chooseView(parentView.id) }] : view.locator?.note ? [{ label: view.locator.note }] : []),
    { label: view.label, tip: view.description },
  ];

  const nextStage = week.stages[pos.i + 1];
  // The topic's last stage ends on the next topic (or, after the last one, on the questions): no dead end.
  // Topics 19–20 come in one version per class: the student stays in their class's line (content/topic-no.ts).
  const line = inLine(weeks, week.week);
  const nextTopic = nextStage ? undefined : line.find((w) => w.week > week.week && !isWip(w));
  const finish = nextStage
    ? undefined
    : nextTopic
      ? { label: 'Hurrengo gaia', tip: `Hurrengo gaia: ${topicNo(nextTopic.week)}. ${nextTopic.title}`, onClick: () => router.push(`/astea/${nextTopic.week}`) }
      : { label: 'Galderak', tip: 'Gaiak amaituta: frogatu zure burua galderekin', onClick: () => { setQuestionsConcept(undefined); setQuestionsOpen(true); } };
  const prevWeek = line[line.indexOf(week) - 1];
  const prevStage = week.stages[pos.i - 1] ?? prevWeek?.stages[prevWeek.stages.length - 1];
  // The command bar (⌘K) runs the simulator's own actions through one event.
  const commandRef = useRef<(a: string) => void>(() => {});
  useEffect(() => {
    commandRef.current = (a: string) => {
    if (a === 'galderak') {
      setQuestionsConcept(undefined);
      setQuestionsOpen(true);
    } else if (a === 'aurkitu') startFind();
    else if (a === 'apunteak') toggleNotes();
    else if (a === 'laburpena') togglePanel();
    else if (a === 'fokua') setFocusMode(true);
    else if (a === 'glosarioa') setGlossaryOpen(true);
    else if (a === 'laguntza') setHelpOpen(true);
    };
  });
  useEffect(() => {
    const run = (e: Event) => commandRef.current((e as CustomEvent<string>).detail);
    window.addEventListener(RUN_COMMAND, run);
    return () => window.removeEventListener(RUN_COMMAND, run);
  }, []);

  const sceneT = intro !== null ? easeInOut(Math.min(1, intro)) : pos.t;
  // The most recent jump takes priority. The older structure shortcut
  // becomes available again once the sentence is back in view.
  const returnChip = readingPlace && !readingPlace.restore ? (
    <button type="button" className={`back-chip ${motionStyles.returnLink}${focusMode ? ' is-float' : ''}`}
      onClick={returnToReading} id="reading-return">
      <IconNotes size={15}/> Esaldira itzuli
    </button>
  ) : back && (
    <button type="button" className={`back-chip${focusMode ? ' is-float' : ''}`} onClick={goBack} title={`Itzuli: ${back.title}`}>
      <span aria-hidden>←</span> Bueltatu <b>{back.title}</b>
    </button>
  );

  return (
    // The default "taught this year" mode reaches the scenes (drawn here, beside the player) and the player.
    <TaughtOnly.Provider value={sceneTaughtOnly}>
    <div ref={appRef} className={`app ${motionStyles.simulator}${focusMode ? ' is-focus' : ''}${voice ? ' is-narrated' : ''}`} style={hueStyle(week.week)}>
      <header className="topbar">
        <Link href="/" className="tb-brand" title="Hasiera">
          <Wordmark size={20} />
        </Link>
        <WeekNav current={week} stageId={stage.id} />
        <div className="tb-tools">
          {/* Ask (Kimu) first; testing yourself (Aurkitu, Galderak) is one menu; the right column's two panels
              are two quiet icons; everything else (glossary, chronology, help…) lives in the «⋯» menu. */}
          <SearchKey compact />
          <button data-tour="kimu" className={`tool tool-main kimu-tool mobile-tool-hidden${kimuOpen ? ' is-on' : ''}`} onClick={toggleKimu} onPointerEnter={() => void warmKimu()} onFocus={() => void warmKimu()} aria-label="Galdetu Kimuri" aria-expanded={kimuOpen} data-tip="Galdetu Kimuri: lekura eramango zaitu · K" data-tip-pos="bottom">
            <KimuFace size={24} mood="happy" still /> <span className="tb-l">Kimu</span>
            <span className="tb-s" aria-hidden>Kimu</span>
          </button>
          <Popover
            trigger={({ open, toggle }) => (
              <button data-tour="galderak" className={`tool tool-main mobile-questions${open || find ? ' is-on' : ''}`} aria-label="Frogatu" onClick={toggle} aria-expanded={open} aria-haspopup="menu" data-tip="Frogatu zure burua: galderak edo irudian aurkitu" data-tip-pos="bottom">
                <IconQuiz size={16} /> <span>Frogatu</span>
              </button>
            )}
          >
            {(close) => (
              <div className="menu" role="menu">
                <button role="menuitem" onClick={() => { close(); setQuestionsConcept(undefined); setQuestionsOpen(true); }}>
                  <IconQuiz size={16} /> Galderak <small>aukera anitzekoak, azalpenarekin</small>
                </button>
                <button role="menuitem" onClick={() => { close(); if (find) setFind(null); else startFind(); }}>
                  <IconTarget size={16} /> {find ? 'Aurkitu amaitu' : 'Aurkitu'} <small>egitura irudian klikatu</small>
                </button>
                <Link role="menuitem" href="/aurrerapena#izenak-errepasatu" onClick={close}>
                  <IconTag size={16} /> Izenak errepasatu <small>eszenan markatutakoak</small>
                </Link>
              </div>
            )}
          </Popover>
          <span className="tb-sep mobile-tool-hidden" aria-hidden />
          {/* The right column shows the stage summary or the original notes (or nothing): one switch. */}
          <div className="tb-panels" role="group" aria-label="Eskuineko zutabea">
            <button className={`tool tool-icon mobile-tool-hidden${summaryShown ? ' is-on' : ''}`} aria-label="Laburpena" onClick={togglePanel} data-tip={summaryShown ? 'Laburpena ezkutatu · ]' : 'Etaparen laburpena: gakoak, datak eta egiturak · ]'} data-tip-pos="bottom" aria-pressed={summaryShown}>
              <IconRail open={summaryShown} side="right" />
            </button>
            <button data-tour="apunteak" className={`tool tool-icon mobile-notes${notesShown ? ' is-on' : ''}`} aria-label="Apunteak" onClick={toggleNotes} aria-pressed={notesShown} data-tip={notesShown ? 'Apunteak ezkutatu · N' : 'Jatorrizko apunteak, simulazioarekin batera · N'} data-tip-pos="bottom-end">
              <IconNotes size={16} />
            </button>
          </div>
          <ThemeKey className="tool tool-icon mobile-tool-hidden" />
          <Popover
            trigger={({ open, toggle }) => (
              <button data-tour="tresnak" className={`tool tool-icon${open ? ' is-on' : ''}`} aria-label="Tresnak" onClick={toggle} aria-expanded={open} aria-haspopup="menu" data-tip="Glosarioa, kronologia, eratorriak, irudiak…" data-tip-pos="bottom">
                <IconMore size={16} />
              </button>
            )}
          >
            {(close) => (
              <div className="menu" role="menu">
                <button className="mobile-menu-item" role="menuitem" onClick={() => { close(); toggleKimu(); }}>
                  <KimuFace size={22} mood="happy" still /> Galdetu Kimuri
                </button>
                <button className="mobile-menu-item" role="menuitem" onClick={() => { close(); if (find) setFind(null); else startFind(); }}>
                  <IconTarget size={16} /> {find ? 'Aurkitu amaitu' : 'Aurkitu'}
                </button>
                <button className="mobile-menu-item" role="menuitem" onClick={() => { close(); setQuestionsConcept(undefined); setQuestionsOpen(true); }}>
                  <IconQuiz size={16} /> Galderak
                </button>
                <Link className="mobile-menu-item" role="menuitem" href="/aurrerapena#izenak-errepasatu" onClick={close}>
                  <IconTag size={16} /> Izenak errepasatu
                </Link>
                <button className="mobile-menu-item" role="menuitem" onClick={() => { close(); toggleNotes(); }}>
                  <IconNotes size={16} /> Apunteak
                </button>
                <button className="mobile-menu-item" role="menuitem" onClick={() => { close(); togglePanel(); }}>
                  <IconRail open={summaryShown} side="right" /> Laburpena
                </button>
                <button className="mobile-menu-item" role="menuitem" onClick={() => { close(); toggleOutline(); }}>
                  <IconRail open={outlineShown} side="left" /> Aurkibidea
                </button>
                <hr className="mobile-menu-item" />
                <button
                  role="menuitem"
                  onClick={() => {
                    close();
                    setGlossaryOpen(true);
                  }}
                >
                  <IconBook size={16} /> Glosarioa
                </button>
                <Link role="menuitem" href={day === null ? '/kronologia' : `/kronologia?eguna=${day}`} onClick={close}>
                  <IconClock size={16} /> Kronologia <small>{day === null ? 'garapenaren mugarriak' : 'zer dago egun honetan?'}</small>
                </Link>
                <Link role="menuitem" href="/aurrerapena" onClick={close}>
                  <IconSpark size={16} /> Aurrerapena <small>zer ikusi duzun, bolada, lorpenak</small>
                </Link>
                {/* The study pages, grouped as in the site bar's «Ikasgela» menu (the structures' atlas under the images). */}
                <span className="menu-head" aria-hidden>Ikasgela</span>
                <Link role="menuitem" href={hasRoom(weekNumber) ? `/ikasgela/${weekNumber}` : '/ikasgela'} onClick={close}>
                  <IconBook size={16} /> Ikasgela <small>{hasRoom(weekNumber) ? 'gai honen mapa, taula eta fitxak' : 'gaien mapak, taulak eta fitxak'}</small>
                </Link>
                <Link role="menuitem" href="/eratorriak" onClick={close}>
                  <IconTree size={16} /> Eratorriak <small>nondik datoz, zer bihurtzen dira</small>
                </Link>
                <Link role="menuitem" href="/belortzioak" onClick={close}>
                  <IconImage size={16} /> Belortzioak <small>gezia → izena</small>
                </Link>
                <Link role="menuitem" href="/irudiak" onClick={close}>
                  <IconImage size={16} /> Irudiak <small>etiketarik gabe</small>
                </Link>
                <Link role="menuitem" className="menu-sub" href="/egiturak" onClick={close}>
                  <span aria-hidden>↳</span> Egiturak <small>egitura guztien atlasa</small>
                </Link>
                <Link role="menuitem" href="/fitxak" onClick={close}>
                  <IconImage size={16} /> Fitxak <small>irudiak zenbakiekin</small>
                </Link>
                <hr />
                <button
                  role="menuitem"
                  onClick={() => {
                    close();
                    setFocusMode(true);
                  }}
                >
                  <IconExpand size={16} /> Foku modua <kbd>F</kbd>
                </button>
                <button
                  role="menuitem"
                  onClick={() => {
                    close();
                    setHelpOpen(true);
                  }}
                >
                  <IconHelp size={16} /> Laguntza <kbd>?</kbd>
                </button>
              </div>
            )}
          </Popover>
        </div>
        {/* How far through the topic: a hairline in the topic's colour along the bar's foot. */}
        <span className="tb-progress" aria-hidden>
          <i style={{ transform: `scaleX(${(pos.i + Math.min(1, Math.max(0, pos.t))) / Math.max(1, week.stages.length)})` }} />
        </span>
      </header>

      <div className={`workspace${classActive ? ' klasea' : notesOpen ? ' notes-mode' : ''}${panelOpen ? ' panel-open' : ''}${outlineShown && !classActive ? '' : ' no-outline'}${classActive || infoOpen || notesOpen ? '' : ' no-info'}${selected ? ' has-sel' : ''}`}>
        <Outline
          collapsed={!outlineShown || classActive}
          onToggle={toggleOutline}
          week={week}
          current={pos.i}
          visited={visited}
          onStage={openStage}
        />

        <main
          className={`stage${guidedModel ? ' ' + motionStyles.motionStage : ''}${formation ? ' has-formation' : ''}${find && print ? ' is-print' : ''}${classOn ? ' klasea-on' : ''}${eskemaOn ? ` ${eskemaStyles.withEskema}${schemeFolded ? ` ${eskemaStyles.withEskemaFolded}` : ''}` : ''}`}
        >
          <div className="stage-bar">
            <div className="stage-heading">
              {/* Where this stage sits in the notes: topic › heading, numbered as the notes number it. */}
              <div className="crumbs-row">
                {/* Where this stage sits in the notes and among the topic's stages: one key that opens the
                    notes' index (the outline's job when its column is folded). */}
                <StageNav
                  week={week}
                  current={pos.i}
                  visited={visited}
                  onStage={openStage}
                  label={notesAt ? sectionLabel(notesAt.section) : `${topicNo(week.week)}. gaia`}
                  outlineShown={outlineShown}
                  onToggleOutline={toggleOutline}
                />
                {/* After a jump to where something formed: the way back, beside "where am I", never over the picture. */}
                {!focusMode && returnChip}
              </div>
              <div className="stage-title">
                <h2 title={stage.title}>{stage.title}</h2>
                <button className="day-chip" data-tour="eguna" disabled={testing} onClick={() => setNowOpen((v) => !v)} aria-expanded={nowOpen} aria-haspopup="dialog"
                  title={day === null ? 'Etaparen urratsak eta datak' : `${weekOfDay(day)}. astea · ${periodOf(day).name} — zer dago orain, zer den berria, zer desagertu den`}>
                  <IconCalendar size={13} />
                  <span>{stage.day}</span>
                  <IconChevron size={12} className="day-chip-caret" />
                </button>
              </div>
              {nowOpen && !testing && (
                <NowCard
                  day={day}
                  stageDays={stage.day}
                  landmarks={landmarks}
                  current={clockBeat}
                  onSeek={canStudy && !playing ? (k) => {
                    setNowOpen(false);
                    setInspectedStep(null);
                    setManualView(m => ({ ...m, [stage.id]: false }));
                    setViewByStage(m => ({ ...m, [stage.id]: viewOfBeat(stage, k) ?? stage.views[0].id }));
                    seek(pos.i, doneAt(stage, k));
                  } : undefined}
                  onClose={() => setNowOpen(false)}
                  onPick={(id) => {
                    setNowOpen(false);
                    pick(id);
                    openPanel();
                  }}
                />
              )}
            </div>
            <div className="stage-side">
              {/* Its first-time explanation waits while anything else holds the eye (playback and its preview,
                  the find quiz, the day card, Kimu, a window), so two cards never cover the specimen at once. */}
              <Locator
                plane={view.plane}
                week={week.week}
                day={bodyDay}
                level={view.locator?.level}
                orientation={view.orientation}
                note={view.locator?.note}
                view={view.description}
                label={view.label}
                crumbs={crumbs}
                stops={cutStops}
                onStop={gotoCut}
                viewKey={sceneKey}
                hold={testing || !!range || (classActive && klasea.status === 'card') || (drawer && panelOpen) || helpOpen || tourBusy || questionsOpen || glossaryOpen || !!travel || playing || classOn || intro !== null || !!find || nowOpen || kimuOpen || !!formation}
                onOpen={() => setNowOpen(false)}
              />
              {stage.views.length > 1 && <ViewSwitch views={stage.views} current={view.id} onChoose={chooseView} />}
            </div>
          </div>

          <SceneContext.Provider value={ctx}>
            <Viewport
              interactive3d={turnable === sceneKey && !travel && intro === null && !find}
              ref={svgRef}
              orientation={travel ? undefined : view.orientation}
              resetKey={`${stage.id}/${view.id}`}
              onBackgroundClick={() => !find && setSelected(null)}
              marks={travel || testing ? [] : marks}
              reveal={travel || find || intro !== null || formation ? undefined : classOn ? classFocus : beat?.focus}
              revealKey={focusKey}
              nameOf={nameOf}
              fullscreenRef={appRef}
              onFullscreenChange={setFocusMode}
              makeRoom={intro !== null}
              onLeftEdge={setLeftEdge}
              hoverNames={showLabels && !testing && !find && intro === null && !travel}
              onTurn={turned3d ? undefined : onTurn}
              overlay={
                <>
                  <div className="view-tools">
                    <button
                      className={`icon-btn label-mode is-${labelMode}${labelMode === 'guztiak' ? ' is-on' : ''}`}
                      onClick={cycleLabels}
                      data-tip={labelMode === 'urratsez' ? 'Izenak urratsez urrats (aipatu ahala) · sakatu: izen guztiak · L' : labelMode === 'guztiak' ? 'Izen guztiak · sakatu: izenik gabe · L' : 'Izenik gabe · sakatu: urratsez urrats · L'}
                      data-tip-pos="left"
                      aria-label={labelMode === 'urratsez' ? 'Izenak: urratsez urrats' : labelMode === 'guztiak' ? 'Izenak: guztiak' : 'Izenak: ezkutatuta'}
                    >
                      <IconTag size={16} />
                      {labelMode !== 'urratsez' && <i className="label-mode-pip" aria-hidden>{labelMode === 'guztiak' ? '∀' : '–'}</i>}
                    </button>
                    <button className={`icon-btn${legendOpen ? ' is-on' : ''}`} onClick={() => setLegendOpen((v) => !v)} data-tip="Koloreen esanahia" data-tip-pos="left" aria-label="Kolore-kodea" aria-pressed={legendOpen}>
                      <IconLayers size={16} />
                    </button>
                  </div>
                  {legendOpen && (
                    <div className="legend">
                      {legend.map(([cat, color]) => (
                        <span key={cat}>
                          <i style={{ background: color }} />
                          {categoryLabel[cat]}
                        </span>
                      ))}
                      <span className="legend-space" title="Barrunbea espazio bat da (hutsunea, likidoa); ehuna, berriz, zelulez osatuta dago.">
                        <i aria-hidden />
                        <em>Etzana</em> = barrunbea (espazioa, ez ehuna)
                      </span>
                    </div>
                  )}
                  {focusMode && returnChip}
                  {focusMode && !tour && !fsOffer && (
                    // Says where we are, then steps out of the way: the bottom-left corner holds names.
                    <p className="focus-title" key={`ft-${stage.id}`}>
                      <span>
                        {topicNo(week.week)}. gaia{notesAt ? ` › ${sectionLabel(notesAt.section)}` : ''}
                      </span>
                      <b>{stage.title}</b>
                    </p>
                  )}
                  {focusMode && (
                    // Under the scene tools, in the strip the scenes keep clear of names (a bottom corner covered labels).
                    <div className="focus-exit" role="group" aria-label="Foku modua">
                      <button className={`icon-btn${panelOpen ? ' is-on' : ''}`} onClick={togglePanel} aria-label="Laburpena" aria-pressed={panelOpen} data-tip={panelOpen ? 'Laburpena ezkutatu · ]' : 'Laburpena eta datak erakutsi · ]'} data-tip-pos="left">
                        <IconRail open={panelOpen} side="right" />
                      </button>
                      <button className="icon-btn" onClick={() => setFocusMode(false)} aria-label="Irten foku modutik" data-tip="Irten: aurkibidea eta tresnak berriro · F" data-tip-pos="left">
                        <IconShrink />
                      </button>
                    </div>
                  )}
                  {turnable === sceneKey && !tour && intro === null && !find && !travel && (
                    <button className="bira-btn" key={`bira-${sceneKey}`} onClick={startBira} data-tip="Egitura bakoitza bere aldetik: kamera bakoitzera biratzen da · irudia arrastatuz ere biratzen da (klik bikoitza: hasierara)" data-tip-pos="bottom-end">
                      <span className="turn-hint-i" aria-hidden>↻</span>
                      <b>3D bira</b>
                    </button>
                  )}
                  {turnable === sceneKey && turned3d === false && intro === null && !find && !travel && (
                    <p className="turn-hint" key={`turn-${sceneKey}`} role="status">
                      <span className="turn-hint-i" aria-hidden>↻</span>
                      <b>Arrastatu biratzeko</b>
                      <small>klik bikoitza: hasierara</small>
                    </p>
                  )}
                  {intro !== null && !travel && (
                    <div className="pv-card" key={`intro-${stage.id}`}>
                      <div className="pv-top">
                        <span className="pv-kicker">Aurrebista · {stage.day}</span>
                        <span className="pv-actions">
                          {!focusMode && (
                            <button className="icon-btn pv-fs" onClick={enterFull} aria-label="Pantaila osoa" data-tip="Pantaila osoan ikusi (azalpena amaitzean berez irtengo da)" data-tip-pos="bottom-end">
                              <IconExpand size={15} />
                            </button>
                          )}
                          {intro < 1 && (
                            <button className="btn small ghost" onClick={endIntro}>
                              Saltatu <span aria-hidden>→</span>
                            </button>
                          )}
                        </span>
                      </div>
                      {notesAt && (
                        <p className="pv-prev pv-notes">
                          <span>Apunteetan</span> {topicNo(week.week)}. gaia › {sectionLabel(notesAt.section)}
                        </p>
                      )}
                      {prevStage && pos.i === 0 && (
                        <p className="pv-prev">
                          <span>Aurreko gaia</span> {prevStage.title}
                        </p>
                      )}
                      <h3>{stage.title}</h3>
                      {stage.subtitle && <p className="pv-sub">{stage.subtitle}</p>}
                      {stage.intro && <p className="pv-desc">{stage.intro}</p>}
                      {stage.keyPoints.length > 0 && (
                        <ul className="pv-keys">
                          {stage.keyPoints.slice(0, 3).map((k) => (
                            <li key={k}>{k}</li>
                          ))}
                        </ul>
                      )}
                      <div className="pv-foot">
                        <span className="pv-bar">
                          <i
                            style={{
                              transform: `scaleX(${Math.min(1, intro)})`,
                            }}
                          />
                        </span>
                        <small>{intro < 1 ? 'Aurrebista: prozesu osoa' : guided ? 'Irakurri lasai; prest zaudenean, hasi' : 'Orain, urratsez urrats'}</small>
                        {intro >= 1 && (
                          <button className="btn small btn-light pv-go" onClick={endIntro} title="Hasi urratsez urrats (Zuriunea)">
                            Hasi <span aria-hidden>→</span>
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                  {fsOffer && playing && !focusMode && !tour && (
                    <div className="fs-offer is-left" role="group" aria-label="Pantaila osoa">
                      <span className="fs-offer-icon" aria-hidden>
                        <IconExpand size={15} />
                      </span>
                      <span className="fs-offer-text">
                        <b>Pantaila osoan hobeto ikusten da</b>
                        <small>Azalpena amaitzean, berez irtengo da</small>
                      </span>
                      <span className="fs-offer-actions">
                        <button className="btn small btn-light" onClick={enterFull}>
                          Pantaila osoa
                        </button>
                        <button className="btn small ghost" onClick={() => setFsOffer(false)}>
                          Orain ez
                        </button>
                        <button
                          className="fs-offer-never"
                          onClick={() => {
                            setPref('fsAsk', false);
                            setFsOffer(false);
                          }}
                        >
                          Ez galdetu berriro
                        </button>
                      </span>
                    </div>
                  )}
                  {find && (
                    <div className="find-bar">
                      <IconTarget size={16} />
                      <div className="find-text">
                        {find.target ? (
                          <>
                            <small>Klikatu irudian</small>
                            <strong>{nameOf(find.target)}</strong>
                          </>
                        ) : (
                          <strong>Ez dago egiturarik ikuspegi honetan.</strong>
                        )}
                        {find.message && <span className={`find-msg${flash?.ok ? ' ok' : ' bad'}`}>{find.message}</span>}
                      </div>
                      <span className="find-score">
                        {find.ok}/{find.tries}
                      </span>
                      <button className={`btn small ghost${print ? ' is-on' : ''}`} onClick={() => setPrint((v) => !v)} aria-pressed={print} title="Zuri-beltzean, etiketarik gabe">
                        Zuri-beltza
                      </button>
                      <button className="btn small" onClick={revealFind} disabled={!find.target}>
                        Erakutsi
                      </button>
                      <button className="btn small ghost" onClick={() => setFind(null)}>
                        Irten
                      </button>
                    </div>
                  )}
                </>
              }
            >
              {travel?.key === sceneKey && travel.zoom && ghost && GhostScene ? (
                <ViewZoom
                  key={`zoom-${travel.key}${travel.via ? '-via' : ''}`}
                  plan={travel.zoom}
                  old={<SceneView Scene={GhostScene} t={ghost.t} reduced={reduced} />}
                  onDone={() => {
                    const via = travel.via;
                    if (via) {
                      // On from the view in between: it becomes the picture the next move leaves.
                      setGhost({ key: `${week.week}/${stage.id}/${via.view}`, i: pos.i, view: via.view, t: sceneT });
                      setTravel({ key: sceneKey, zoom: via.next });
                      return;
                    }
                    setTravel(null);
                    setGhost(null);
                    setArrived(sceneKey);
                  }}
                >
                  {mounted && <SceneView Scene={(travel.via && stage.views.find((v) => v.id === travel.via!.view)?.scene) || Scene} t={sceneT} reduced={reduced} />}
                </ViewZoom>
              ) : travel?.key === sceneKey && travel.plan && ghost && GhostScene ? (
                <ViewTravel
                  key={`travel-${travel.key}`}
                  plan={travel.plan}
                  old={<SceneView Scene={GhostScene} t={ghost.t} reduced={reduced} />}
                  onDone={() => {
                    setTravel(null);
                    setGhost(null);
                    setArrived(sceneKey);
                  }}
                >
                  {mounted && <SceneView Scene={Scene} t={sceneT} reduced={reduced} />}
                </ViewTravel>
              ) : (
                <>
                  <g key={`${stage.id}/${view.id}`} className={arrived === sceneKey ? 'scene-arrived' : 'scene-enter'}>
                    {mounted && <SceneView Scene={Scene} t={sceneT} reduced={reduced} />}
                  </g>
                  {ghost && GhostScene && (
                    <g key={`ghost-${ghost.key}`} className="scene-ghost" pointerEvents="none" aria-hidden>
                      {/* A 3D view that hands over to the next by one camera flight leaves nothing to fade here. */}
                      <GhostContext.Provider value>
                        <SceneView Scene={GhostScene} t={ghost.t} reduced={reduced} />
                      </GhostContext.Provider>
                    </g>
                  )}
                </>
              )}
            </Viewport>
          </SceneContext.Provider>
          <div className={motionStyles.referenceHost} ref={plateSpace} />

          {eskemaOn && liveScheme && (
            <EskemaPanel
              def={liveScheme}
              week={week.week}
              beatCount={stage.beats.length}
              stageDone={pos.t >= 0.999}
              stageId={stage.id}
              stageIndex={stageIdx}
              beat={glideBeat ?? activeBeat}
              hovered={hovered}
              selected={selected}
              onHoverStructure={(id) => setHovered(id && inScene(id) ? id : null)}
              said={voice && audioState.focus.length ? audioState.focus : (beat?.focus ?? [])}
              onPickStructure={pick}
              onWatch={watchForm}
              folded={schemeFolded}
              onFold={setSchemeFolded}
              fromBehind={/ezker/i.test(leftEdge ?? '')}
              card={eskemaCard && selected ? inspector(selected) : undefined}
              onCloseCard={() => setSelected(null)}
              recap={
                recapHere
                  ? {
                      number: recapHere.number,
                      open: () => {
                        setPlaying(false);
                        setRecapOpen(recapHere.id);
                      },
                    }
                  : undefined
              }
            />
          )}
          {recapShown && liveScheme && (
            <EskemaRecap
              key={recapShown.id}
              def={liveScheme}
              recap={recapShown}
              stageIndex={stageIdx}
              week={week.week}
              stageTitles={new Map(week.stages.map((s) => [s.id, s.title]))}
              hovered={hovered}
              onHoverStructure={(id) => setHovered(id && inScene(id) ? id : null)}
              onClose={() => setRecapOpen(null)}
              onContinue={pos.i + 1 < week.stages.length ? continueAfterRecap : undefined}
            />
          )}

          {formation && (
            <section className="formation-card" aria-label="Kimuren eraketa" data-formation={formation.structure} data-complete={pos.t >= formation.end}>
              <span className="formation-face" aria-hidden>
                <KimuFace size={30} mood="happy" still />
              </span>
              <div className="formation-text">
                <p className="kicker">Kimu · {pos.t >= formation.end ? 'Amaituta — zure erritmoan jarraitu' : playing ? 'Eraketa ikusten' : 'Pausatuta'}</p>
                <strong>{nameOf(formation.structure)}</strong>
                <p>{stage.beats[formation.beat].idea ?? stage.beats[formation.beat].text}</p>
              </div>
              <div className="formation-actions">
                <button className="btn small" onClick={() => {
                  place({ i: pos.i, t: formation.start });
                  setFormation(formation); setSelected(null); setPlaying(true);
                }}>Errepikatu</button>
                <button className={`btn small${pos.t >= formation.end ? ' primary' : ''}`} onClick={() => {
                  setFormation(null); setSelected(null); setPlaying(false);
                  endIntro(); clearTour();
                  if (activeBeat + 1 < stage.beats.length) gotoBeat(activeBeat + 1);
                  else if (pos.i + 1 < week.stages.length) gotoStage(1);
                }}>Jarraitu</button>
                <button className="btn small ghost" onClick={() => { setPlaying(false); pick(formation.structure); openPanel(); }}>Xehetasunak</button>
                <button className="btn small ghost" onClick={() => { setPlaying(false); setSelected(null); setPref('notes', true); openPanel(); }}>Apunteak</button>
              </div>
            </section>
          )}
          {classActive ? (
            <>
              <ClassDock
                k={klasea}
                mode={mode}
                onMode={choosePlayMode}
                hasScheme={!!liveScheme}
                holdReason={classHold}
                onAskKimu={() => {
                  klasea.pause();
                  if (!kimuOpen) toggleKimu();
                }}
              />
              {/* Kimu teaches from inside the scene: it walks to what it names and points at it. */}
              <KimuWalker
                svgRef={svgRef}
                status={klasea.status}
                phase={klasea.state.phase}
                stepKey={`${klasea.state.step}/${klasea.state.phase}/${klasea.state.plain ? 'p' : ''}`}
                pose={klasea.cmd.pose}
                gaze={klasea.cmd.gaze}
                point={classPoint}
                plan={klasea.cmd.line?.focus ?? classFocus}
                speaking={klasea.speaking}
                word={klasea.word}
                paused={klasea.paused}
                reduced={reduced}
              />
            </>
          ) : (
          <Player
            plate={plateFor(week.week, stage.id, activeBeat + 1)}
            plateSpace={studyMotion && !testing && !eskemaOn ? plateSpace : undefined}
            clauses={clauses && readingPlace ? {
              index: clauses.index, count: clauses.parts.length,
              quote: clauses.parts[clauses.index].fragment!,
              move: delta => {
                const choice = clauses.parts[clauses.index + delta];
                if (choice) gotoNote(choice, { ...readingPlace, choice }, true);
              },
            } : undefined}
            modelGuide={view.guide && !find ? { key: sceneKey, content: view.guide, onOpen: () => { transport.cancel(); speaking.current = false; setPlaying(false); } } : undefined}
            stage={skipBlue ? taughtStage(withRecall(week.week, stage)) : withRecall(week.week, stage)}
            skipped={skipBlue ? blueSteps(stage) : undefined}
            stageIndex={pos.i}
            stageCount={week.stages.length}
            nextTitle={nextStage?.title}
            t={pos.t}
            activeBeat={glideBeat ?? activeBeat}
            playing={playing}
            speed={speed}
            autoContinue={autoContinue}
            day={timeLabel}
            onSeek={(t) => seek(pos.i, t)}
            identify={canIdentify ? {
              start: startPractice, round: testing ? drill : null,
              close: () => setPractice(null), resume: practice?.resume != null ? exitPractice : undefined,
            } : undefined}
            slowReplaying={glideBeat !== null && glideAim?.slow}
            study={range && (glideBeat === null || glideBeat === activeBeat) ? {
              ...range, open: studyMotion, prompt: reviewLink?.prompt ?? range.prompt,
              running: studyingGlide, play: reduced ? undefined : playMotion, pause: stopGlide,
              retry: retryQuestion,
              previous: previousMotion && (() => inspectMotion(previousMotion)),
              next: nextMotion && (() => inspectMotion(nextMotion)),
              position: `${activeBeat + 1}/${stage.beats.length}`,
              toggle: () => {
                if (studyMotion) return closeMotion();
                setPlaying(false);
                setWaiting(false);
                setSelected(null);
                setInspectedStep(sceneKey + '/' + activeBeat);
                seek(pos.i, range.from);
              },
            } : undefined}
            onSlowReplay={canStudy && !reduced ? () => {
              if (glideBeat !== null && glideAim?.slow) return stopGlide();
              const k = glideBeat ?? activeBeat;
              setPlaying(false);
              setWaiting(false);
              glideTo(k, stage.beats[k].at, doneAt(stage, k), true);
            } : undefined}
            onCompare={find || formation || classActive ? undefined : (t) => {
              setPlaying(false);
              speaking.current = false;
              seek(pos.i, t);
            }}
            onTogglePlay={togglePlay}
            onStage={gotoStage}
            onBeat={stepBeat}
            onSpeed={setSpeed}
            onAutoContinue={setAutoContinue}
            asks={asksOn}
            onAsks={(v) => setPref('asks', v)}
            guided={guided}
            mode={mode}
            onMode={choosePlayMode}
            hasScheme={!!liveScheme}
            marks={eskemaOn && !schemeFolded && liveScheme ? plateChanges(plateOf(liveScheme, stage.id)!) : undefined}
            quietExam={eskemaOn && !schemeFolded}
            voice={voice}
            audioState={audioState}
            voiceConfigured={voiceConfigured}
            onRepeat={() => { endIntro(); clearTour(); place({ i: pos.i, t: beat.at + .000001 }); setVoiceStarted(true); setPlaying(true); }}
            waiting={!formation && waiting && playing && intro === null}
            waitSeconds={!formation && waiting && playing && intro === null ? waitSeconds : null}
            fresh={!formation && guided && intro === null ? fresh : []}
            travelling={!!travel}
            unseen={unseen ? (activeBeat === 0 && pos.t <= stage.beats[0].at + 0.002 ? 'start' : 'step') : undefined}
            onTour={formation || find ? undefined : startTour}
            tourCard={
              tour && intro === null && structures.get(tour.items[tour.idx]) ? (
                <TourCard item={structures.get(tour.items[tour.idx])!} idx={tour.idx} n={tour.items.length} auto={!!tour.auto} onStep={tourStep} onClose={skipTour} onPick={onSelect} kicker={bira ? '3D bira' : undefined} manual={bira} />
              ) : undefined
            }
            stepExtras={stepExtrasOf(week.week, stage, guided)}
            intro={formation || intro === null ? null : intro >= 1 ? 'ready' : 'running'}
            onStart={endIntro}
            askState={askNow ? (attempt?.pick != null ? 'answered' : 'open') : undefined}
            onAskDone={doneAsk}
            onVoice={(v) => { transport.cancel(); setVoiceStarted(true); setPref('voice', v); if (v) { setPlayMode('gidatua'); setPref('panel', false); setPanelOpen(false); setSelected(null); endIntro(); place({ i: pos.i, t: beat.at + .000001 }); setPlaying(true); } }}
            onContinue={continueHold}
            onNextStage={continueNext}
            cue={!playing && pos.t === 0 && !find && intro === null && !formation}
            finish={finish}
            onPick={onSelect}
            onTermHover={(id) => setHovered(id && inScene(id) ? id : null)}
            noTerms={!!find}
            dates={intro === null && !find ? dates : []}
            onRecall={(id) => {
              const f = firstSeenOf(id);
              if (f && f.beat >= 0) replay(f.week, f.stage, f.at, id);
              else {
                pick(id);
                openPanel();
              }
            }}
            ask={
              askNow && beat.ask ? (
                <AskCard key={askKey} ask={beat.ask} picked={attempt?.pick ?? null}
                  retry={rehearsing} onReview={showReason} onAnswer={answerQuestion}
                  onSkipAll={() => { setPref('asks', false); doneAsk(); }} />
              ) : undefined
            }
          />
          )}
        </main>

        <aside className="info" aria-label="Azalpena" data-tour="eskuineko-zutabea">
          {notesOpen && selected && !classActive && <button className="notes-back" onClick={() => setSelected(null)}>← Apunteak</button>}
          {selected && !eskemaCard ? (
            inspector(selected)
          ) : classActive ? (
            <Board lesson={lesson} cmd={klasea.cmd} running={classOn} weak={klasea.state.weak} onChunk={klasea.chunk} />
          ) : notesOpen ? (
            <NotesPanel key={`${week.week}/${formation?.structure ?? 'notes'}`} week={week.week} stage={stage} activeBeat={notesBeatIndex}
              progress={notesProgress}
              sourceBeat={formation?.beat}
              reduced={reduced}
              readingPlace={readingPlace?.origin ? null : readingPlace}
              onRead={() => { stopGlide(); if (!askNow) setPlaying(false); }}
              onOmitBlue={omitBlue}
              onGoto={gotoNote} onDismiss={toggleNotes} />
          ) : (
            <StageInfo
              key={stage.id}
              week={week.week}
              stage={stage}
              activeBeat={glideBeat ?? activeBeat}
              onSeek={(t) => seek(pos.i, t)}
              onSelect={onSelect}
              onDismiss={() => (narrow() ? setPanelOpen(false) : setPref('panel', false))}
              onHover={(id) => setHovered(id && inScene(id) ? id : null)}
              guide={
                week.week === 7 ? (
                  <CavityRoad week={week} stage={stage.id} focus={stage.beats[glideBeat ?? activeBeat]?.focus ?? []} onStage={openStage} onHover={(id) => setHovered(id && inScene(id) ? id : null)} />
                ) : undefined
              }
            />
          )}
        </aside>
        {panelOpen && <button className="info-scrim" aria-label="Itxi panela" onClick={() => setPanelOpen(false)} />}
      </div>

      {glossaryOpen && (
        <Glossary
          onClose={() => setGlossaryOpen(false)}
          onPick={(id) => {
            setGlossaryOpen(false);
            pick(id);
            setPanelOpen(true);
          }}
        />
      )}
      {helpOpen && <Help onClose={() => setHelpOpen(false)} />}
      <TourHost tour="sim" ready={!classActive} />
      {questionsOpen && <Questions week={week.week} concept={questionsConcept} review={questionsReview} onClose={() => { setQuestionsOpen(false); setQuestionsReview(false); }} onGoto={(w, sid, c) => gotoWeekStage(w, sid, c)} onFind={findConcept} />}
    </div>
    </TaughtOnly.Provider>
  );
}

const lerpDay = (r: [number, number], t: number) => r[0] + (r[1] - r[0]) * t;
