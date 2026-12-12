/** A schematic plate. The 320 × 260 drawing area leaves both margins free for labels. */
export interface StudyPart {
  name: string;
  sub?: string;
  d: string;
  color: number;
  at: number;
  side: 'left' | 'right';
  pin: [number, number];
  y: number;
  stroke?: number;
  focus?: number[];
  until?: number;
}

export interface StudyMap {
  view: string;
  views?: Record<number, string>;
  parts: StudyPart[];
  key: string;
}

export function visibleParts(map: StudyMap, beat: number) {
  return map.parts.filter(p => p.at <= beat && (p.until === undefined || beat < p.until));
}

export const mapColors = ['#169e93', '#df6450', '#4284cc', '#cc8820', '#9165cf', '#689548', '#898991'];

/** Match complete names in the prose, allowing Basque endings on the last word.
 * The displayed wording and highlight offsets stay exactly as in the source. */
export function mapMentions(text: string, parts: StudyPart[]) {
  const found: { start: number; end: number; part: StudyPart }[] = [];
  for (const part of parts) {
    if (part.name.length < 5) continue;
    const root = part.name.replace(/ak?$/i, '');
    if (root.length < 4) continue;
    const escaped = root.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const term = new RegExp(`(?<![\\p{L}\\d])${escaped}(?:a|ak|an|ean|aren|ek|en|etik|tik|ra|ari|ei|ko|etan|etako|arekin|az)?(?![\\p{L}\\d])`, 'giu');
    const match = term.exec(text);
    if (match) found.push({ start: match.index, end: match.index + match[0].length, part });
  }
  const ordered = found.sort((a, b) => a.start - b.start || b.end - a.end);
  return ordered.filter((m, i) => !ordered.slice(0, i).some(x => x.end > m.start));
}
