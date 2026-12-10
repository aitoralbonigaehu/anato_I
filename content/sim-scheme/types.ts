/**
 * The simulator's "Eskema" mode: a panel beside the simulation that grows with the narration.
 *
 * - groups / nodes = the topic's lineage graph (what each embryonic origin becomes); each node
 *   appears on the beat the narration names it, so the stage's tree grows step by step;
 * - plates = one simplified drawing per stage, in the course's front-view convention (the embryo's
 *   right on the viewer's left): each part is a vessel / organ / flow that appears, thins out,
 *   disappears or is renamed on a given beat of that stage.
 *
 * To add a topic: write `weekN.ts` (groups, nodes) and `platesN.ts`, and register it in `index.ts`.
 * `tests/sim-scheme.test.ts` checks every id, stage and beat against the topic.
 */

export interface SchemePoint {
  stage: string;
  beat: number;
}

export interface SchemeGroup {
  id: string;
  title: string;
  short: string;
  color: string;
  /** Short origin subtitle shown under the group header (e.g. "Bitelo-zakutik · O₂ gutxi"). */
  originNote?: string;
  /** First moment this group enters the scheme. */
  at: SchemePoint;
}

export type SchemeNodeKind = 'origin' | 'step' | 'anastomosis' | 'fate' | 'gone' | 'shunt';

/** Side of the embryo (not of the screen): the course's front views put the embryo's right on the viewer's left. */
export type SchemeSide = 'esk' | 'ezk' | 'bi' | 'erdi';

export interface SchemeJoin {
  /** Node the blood drains into (any group). */
  to: string;
  /** Few words on the arrow (e.g. "isurtzen da", "lotura zuzena"). */
  label?: string;
}

export interface SchemeNode {
  id: string;
  group: string;
  /** Parent node id (derives from), within the same group. */
  parentId?: string;
  label: string;
  /** Compact detail shown under the label (e.g. "eskuinekoa", "gibelaren azalean"). */
  sub?: string;
  kind: SchemeNodeKind;
  side?: SchemeSide;
  /** Structure id from the course registry (hover in 3D, click opens its card). */
  structureId?: string;
  /** More registry ids that mean this node (hovering any of them in the scene or the text finds it). */
  match?: string[];
  /** Exact stage + beat when this node first appears on the live scheme. */
  at: SchemePoint;
  /** More beats where this node is lit again (e.g. recap or summary stages). */
  alsoAt?: SchemePoint[];
  /** Where its blood goes once formed (drawn as a thin arrow to another node). */
  joins?: SchemeJoin[];
  /** Later change (e.g. a fetal vessel closing into an adult ligament at birth). */
  late?: {
    at: SchemePoint;
    label: string;
    sub?: string;
    /** Closes into a ligament / fibrous remnant (drawn dashed, not struck out). */
    gone?: boolean;
  };
}

/** One piece of a stage drawing. Coordinates in the plate's 300 × 190 frame; midline x = 150. */
export interface PlatePart {
  id: string;
  /** SVG path (absolute commands). */
  d: string;
  /** vessel = thick round stroke; organ = soft filled shape; flow = moving blood arrows; thin = small
   *  branch; label = a name only (its leader starts at `pin`, the path is not drawn). */
  kind?: 'vessel' | 'organ' | 'flow' | 'thin' | 'label';
  /** Group colour (scheme group id) or a literal colour. */
  group?: string;
  color?: string;
  width?: number;
  /** An organ that is the subject of the drawing (a heart-tube segment, a chamber): filled strongly,
   *  not as a pale landmark. Only the study slides set it. */
  solid?: boolean;
  /** First beat of the stage it shows on (default 0). */
  at?: number;
  /** Also shown on these earlier beats (e.g. the adult result previewed on beat 0). */
  alsoAt?: number[];
  /** From this beat it thins out and disappears (a faint dashed trace stays, as in the 3D). */
  goneAt?: number;
  /** From this beat it is drawn thinner (shrinks, loses importance). */
  thinAt?: number;
  /** From this beat its name changes (what it becomes). `ligament` = closes into a fibrous cord. */
  renamed?: { at: number; label: string; sub?: string; ligament?: boolean };
  label?: string;
  /** Second, smaller line under the name (usually its origin, "← esk. kardinal azpikoa"). */
  sub?: string;
  /** Where the name sits: x < 150 in the left gutter (right-aligned), x > 150 in the right one. */
  labelAt?: [number, number];
  /** Point on the drawing where the name's short leader starts. */
  pin?: [number, number];
  /** The name shows from / until these beats (default: whenever the part shows). */
  labelFrom?: number;
  labelUntil?: number;
  /** Scheme node this part draws: lit together with its tree row, hover lights it in 3D. */
  node?: string;
  structureId?: string;
}

export interface StagePlate {
  stage: string;
  /** What the stage builds, in a few words ("Beheko kaba: 3 zati"). */
  title: string;
  parts: PlatePart[];
  /** Small grey landmark words (organs...). */
  notes?: { text: string; x: number; y: number; at?: number }[];
  /** One-line rule ("Gogoratu"); the latest one reached stays. */
  rules?: { at: number; text: string }[];
  /** Tree: the nodes whose subtrees this stage grows (rows appear as the narration names them). */
  tree: string[];
  /** How the drawing is seen (the study slides print it on the plate): «Zeharkako ebaketa», and
   *  what lies at the top and on each side. Without it: a front view, the embryo's right on the left. */
  view?: PlateView;
  /** The view changes on these beats (the latest reached wins over `view`). */
  views?: { at: number; view: PlateView }[];
}

export interface PlateView {
  name: string;
  /** Orientation words: e.g. top «bizkarra goian», left «◀ eskuina», right «ezkerra ▶». */
  top?: string;
  left?: string;
  right?: string;
}

/**
 * A recap at the end of a notes section: the section's lineage trees drawn whole (origin → what it
 * becomes, what disappears, the adult name) and the few lines that must stick. It opens by itself
 * when the section's last stage ends in Eskema mode, and from the panel's «Errepasoa» key.
 */
export interface SchemeRecap {
  id: string;
  /** The notes' section number ("2.1"). */
  number: string;
  title: string;
  /** The section's stages, in order: the recap opens when the last one ends. */
  stages: string[];
  /** Groups drawn, in this order; each with every node known by the end of the section. */
  groups: string[];
  /** Only these nodes of a group (and the nodes they come from). */
  pick?: Record<string, string[]>;
  /** What must stick: one to three short lines (hand-written from the stages' rules and the notes). */
  keys: string[];
}

export interface LiveSchemeDef {
  week: number;
  title: string;
  groups: SchemeGroup[];
  nodes: SchemeNode[];
  plates: StagePlate[];
  recaps?: SchemeRecap[];
}
