import { partStateAt, type PlatePart, type StagePlate } from '@/content/sim-scheme';

/**
 * Which parts of a stage plate a step's text names, so the slide can light them: a step that adds
 * nothing new to the drawing still shows, on the drawing, what it talks about. Also used by
 * scripts/apunteak/step-check.ts.
 *
 * A name in the text is a marked span ([[k:…]], [[<group>:…]], [[x:…]]); it names a part when all its
 * telling words are in the part's name, or all the name's telling words are in it («laugarren
 * aorta-arkuek» names «IV. arkuak»). Words compare up to their Basque endings, ordinals as Roman numerals,
 * and a name that says a side never lights the other side's part.
 */

/** Words too common to tell two structures apart. */
const COMMON = new Set(
  'arteria arteriak arteriako arteriatik arteriek zaina zainak zainen zaineko zainetik ezkerreko eskuineko ezkerra eskuina ezkerrean eskuinean ezkerretik eskuinetik hasierako atala atalak atalaren hurbileko urrutiko beheko goiko aurreko atzeko barneko kanpoko bikote bikotea sortzen garatzen eratzen desagertzen heltzen arteko egitura egiturak'.split(' '),
);
const ORDINAL: [string, string][] = [
  ['lehenengo', 'i'],
  ['bigarren', 'ii'],
  ['hirugarren', 'iii'],
  ['laugarren', 'iv'],
  ['bostgarren', 'v'],
  ['bosgarren', 'v'],
  ['seigarren', 'vi'],
  ['zazpigarren', 'vii'],
];
const ROMAN = /^(i|ii|iii|iv|v|vi|vii|viii|ix|x|xi)$/;
const plain = (w: string) => w.toLowerCase().normalize('NFD').replace(/[^a-z]/g, '');

/** The telling words of a name, in comparable form. */
export function tellingWords(text: string): string[] {
  return text
    .split(/[\s/,.;:()–—→+\-«»]+/)
    .map((raw) => {
      const w = plain(raw);
      return ORDINAL.find(([o]) => w.startsWith(o))?.[1] ?? w;
    })
    .filter((w) => ROMAN.test(w) || (w.length >= 5 && !COMMON.has(w)));
}

/** Same word up to its Basque endings: «aortatik» = «aorta», «bentrikulura» = «bentrikulua». */
export const sameWord = (a: string, b: string) => {
  if (ROMAN.test(a) || ROMAN.test(b)) return a === b;
  const n = Math.max(5, Math.min(a.length, b.length) - 3);
  return a.slice(0, n) === b.slice(0, n);
};

const sideOf = (t: string): 'L' | 'R' | null => (/\bezk/i.test(t) ? 'L' : /\besk/i.test(t) ? 'R' : null);

/** The names a step's text marks (key words, origin colours, what disappears). */
export const markedNames = (text: string) =>
  [...text.matchAll(/\[\[([a-z0-9]+):([^\]]+)\]\]/g)].filter((m) => m[1] !== 'n' && m[1] !== 'u').map((m) => m[2]);

/** Does this name (from the text) name a part called `label`? */
export function names(name: string, label: string): boolean {
  const a = tellingWords(name);
  const b = tellingWords(label);
  if (!a.length || !b.length) return false;
  const sa = sideOf(name);
  const sb = sideOf(label);
  if (sa && sb && sa !== sb) return false;
  return a.every((w) => b.some((l) => sameWord(w, l))) || b.every((l) => a.some((w) => sameWord(w, l)));
}

/** The parts shown on this beat that the step's text names. */
export function namedParts(plate: StagePlate, beat: number, text: string): PlatePart[] {
  const wanted = markedNames(text);
  if (!wanted.length) return [];
  return plate.parts.filter((p) => {
    const st = partStateAt(p, beat);
    if (!st.shown) return false;
    const label = st.label ?? (p.renamed && beat >= p.renamed.at ? p.renamed.label : p.label);
    return !!label && wanted.some((w) => names(w, label));
  });
}
