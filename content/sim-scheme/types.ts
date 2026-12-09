/**
 * Live-building derivation scheme + periodic visual whiteboard recaps
 * for the simulator's "Eskema" mode.
 *
 * A topic's scheme is a lineage graph that grows with the simulation:
 * - groups   = embryonic origins (one colour each, the same colour as the 3D model);
 * - nodes    = what each origin becomes, in a tree (parentId = "derives from");
 * - joins    = where blood of one node drains into another (convergences such as
 *              mesenteric + splenic → porta), drawn as thin arrows;
 * - assemblies = adult vessels built from parts of several origins (inferior vena
 *              cava = 3 segments), drawn as a stacked bar that fills in as each part forms;
 * - recaps   = whiteboard pauses after big blocks ("Arbela").
 *
 * To add a topic: write `weekN.ts` with a `LiveSchemeDef` and register it in `index.ts`.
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

/** An adult vessel built from parts of several origins (e.g. the inferior vena cava's 3 segments). */
export interface SchemeAssembly {
  id: string;
  label: string;
  sub?: string;
  structureId?: string;
  /** Parts from top to bottom (cranial → caudal), each filled in once its node has formed. */
  parts: { node: string; label: string; structureId?: string }[];
}

export interface RecapItem {
  label: string;
  detail?: string;
  /** Disappears (struck out). */
  gone?: boolean;
  /** Closes into a ligament (dashed). */
  ligament?: boolean;
  /** Key exam destination / adult vessel (the station the recall mode covers). */
  key?: boolean;
  /** Structure id for hover / card. */
  structureId?: string;
  /** Stage id so clicking can jump back to watch how it formed. */
  stageId?: string;
}

export interface RecapBridge {
  /** Body level, top to bottom (e.g. "Lepoa", "Toraxa", "Giltzurrunak", "Pelbisa"). */
  level: string;
  /** The paired veins that the anastomosis joins. */
  pair: string;
  /** What the bridge itself becomes (always a LEFT-side structure). */
  becomes: string;
  /** Where the left blood ends up on the right. */
  into: string;
  structureId?: string;
  stageId?: string;
}

export interface RecapBlock {
  title: string;
  subtitle?: string;
  color: string;
  /** Stage id to replay this block's formation. */
  stageId?: string;
  /** Ordered lineage rows, each a line of stations (origin → … → adult). */
  chains?: {
    steps: RecapItem[];
  }[];
  /** Left → right anastomoses drawn across a midline, one per body level. */
  bridges?: RecapBridge[];
  /** Draw this assembly (stacked segments) in the block. */
  assembly?: string;
}

export interface SchemeRecap {
  id: string;
  /** Stage whose completion triggers this whiteboard pause in Eskema mode. */
  afterStage: string;
  kicker: string;
  title: string;
  /** Short tab name. */
  short: string;
  subtitle: string;
  blocks: RecapBlock[];
  /** 2–3 high-yield takeaways ("Gogoratu beharrekoa") shown at the bottom of the board. */
  takeaways: string[];
}

export interface LiveSchemeDef {
  week: number;
  title: string;
  /** One-line overarching rule pinned once reached (e.g. left → right anastomoses). */
  rule?: {
    at: SchemePoint;
    text: string;
  };
  groups: SchemeGroup[];
  nodes: SchemeNode[];
  assemblies?: SchemeAssembly[];
  recaps: SchemeRecap[];
}
