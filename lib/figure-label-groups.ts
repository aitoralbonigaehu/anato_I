/**
 * OCR lines of a course PDF page → label boxes. A label printed on two or three lines is one label: a line that
 * overlaps the one above sideways, nearly touches it and carries on from it joins its box (uncovered together).
 * Shared by the PDF figures tab (CourseFigures), the figure deck / Irudi-eskema / Lehentasunak (CourseFigureDeck)
 * and mirrored in scripts/course-figures-index.py (`carries_on`, `group`), so every page shows the same boxes.
 */
export interface LabelLine {
  text: string;
  /** Begins a separate arrow label even when the previous caption is directly above. */
  startsLabel?: boolean;
  x: number;
  y: number;
  w: number;
  h: number;
}

/** It carries on when it starts in lower case or with "(", when the line above ends in a hyphen, or when the two
 * are centred on each other ("Hodi / mesonefrikoa"); a capital line aligned with the one above on its left or
 * right edge is the next label of a column, a box of its own. */
export const carriesOn = (above: LabelLine, line: LabelLine) => {
  const up = above.text.trim();
  if (/^[a-zñç(]/.test(line.text.trim()) || /-$/.test(up)) return true;
  // "Hasierako / Hozi-zelulak": a word that needs its noun; "EPIPLOI / TXIKIA": one capital word, then more
  if (/(ko|ren|en)$/i.test(up) && !/\s/.test(up)) return true;
  if (!/\s/.test(up) && up === up.toUpperCase() && /[A-Z]/.test(up) && line.text.trim() === line.text.trim().toUpperCase()) return true;
  // centred on each other: the middles meet, the edges do not
  const tol = 0.4 * line.h;
  const centred = Math.abs(above.x + above.w / 2 - (line.x + line.w / 2)) < 0.6 * line.h;
  return centred && Math.abs(above.x - line.x) > tol && Math.abs(above.x + above.w - (line.x + line.w)) > tol;
};

export type LabelBox = LabelLine & { /** The input lines it is made of (their indexes). */ parts: number[] };

/** The saved grouping in version 2 differs on these pages. */
export const revisedLabelPages = new Set(['gernu-sistema-2', 'sistema-genitala-1']);

function separateLabels(above: LabelLine, line: LabelLine) {
  // Two arrows in Mesonefrosa, and a time caption below the deferent duct.
  return (above.text === 'Atzeko z. kardinala' && line.text === 'Hodi mesonefrikoa') ||
    (above.text === '(hodi deferentea)' && line.text === 'hilabeterako: Sertoli-ren euspen-zelulak');
}

/** Boxes in reading order (top to bottom, left to right by their first line). */
export function groupLabels(lines: LabelLine[], version: 2 | 3 = 3): LabelBox[] {
  const out: LabelBox[] = [];
  /** Each box's last line (the one the next line carries on from). */
  const last = new Map<LabelBox, LabelLine>();
  const order = lines.map((ln, i) => ({ ln, i })).sort((a, b) => a.ln.y - b.ln.y || a.ln.x - b.ln.x);
  for (const { ln, i } of order) {
    const g = !ln.startsLabel && out.find((o) => {
      const previous = last.get(o) ?? o;
      const over = Math.min(o.x + o.w, ln.x + ln.w) - Math.max(o.x, ln.x);
      return over > 0.4 * Math.min(o.w, ln.w) && ln.y - (o.y + o.h) < 0.8 * ln.h && ln.y >= o.y &&
        (version === 2 || !separateLabels(previous, ln)) && carriesOn(previous, ln);
    });
    if (!g) {
      const box: LabelBox = { text: ln.text, x: ln.x, y: ln.y, w: ln.w, h: ln.h, parts: [i] };
      out.push(box);
      last.set(box, ln);
      continue;
    }
    last.set(g, ln);
    const x1 = Math.max(g.x + g.w, ln.x + ln.w);
    const y1 = Math.max(g.y + g.h, ln.y + ln.h);
    g.x = Math.min(g.x, ln.x);
    g.y = Math.min(g.y, ln.y);
    g.w = x1 - g.x;
    g.h = y1 - g.y;
    g.text = `${g.text} ${ln.text}`;
    g.parts.push(i);
  }
  return out;
}
