export interface StudyGuide {
  question: string;
  /** The first slide of each block, after applying the study order. */
  blocks: { start: string; title: string; prompt: string }[];
  /** Move a slide immediately before another one, in the order listed. */
  moves?: [string, string][];
}
