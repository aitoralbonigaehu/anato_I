/**
 * Builds content/quick-figures.json: every course PDF figure that is studied (content/course-figures-index.json,
 * a drawing printed twice once) with its label boxes, for "Saio azkarra" (lib/quick-session.ts). The boxes are
 * the PDF tab's own (groupLabels over the whole page, numbered in that order), so a rating made in either place is
 * the same rating. Node only: run by tests/quick-session.test.ts, which rewrites the file when it is stale.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import index from '@/content/course-figures-index.json';
import { coursePageTitle, pageTopics } from '@/lib/course-doc-topics';
import { groupLabels, type LabelLine } from '@/lib/figure-label-groups';
import { QUICK_BLOCKS, type QuickFigure } from '@/lib/quick-session';

interface Fig { id: string; page: string; doc: number; p: number; crop: number[]; copies: string[] }
const DATA = index as { docs: { title: string; file: string | null }[]; figures: Fig[] };

const round = (v: number) => Math.round(v * 1e5) / 1e5;

export function blockOfFigure(f: { page: string; doc: number }): string | undefined {
  const topics = pageTopics(f.page);
  const file = DATA.docs[f.doc]?.file;
  return QUICK_BLOCKS.find((b) => (topics.length ? b.topics?.some((t) => topics.includes(t)) : !!file && b.docs?.includes(file)))?.id;
}

export function buildQuickFigures(root: string): QuickFigure[] {
  const out: QuickFigure[] = [];
  const seen = new Set<string>();
  for (const f of DATA.figures) {
    // the same drawing printed again: the first printing stands for it
    if (f.copies.some((c) => seen.has(c))) continue;
    seen.add(f.id);
    const block = blockOfFigure(f);
    if (!block) continue;
    const page = JSON.parse(readFileSync(join(root, 'public', 'irudiak-pdf', `${f.page}.jpg.json`), 'utf8').replace(/^﻿/, '')) as { lines: LabelLine[]; width: number; height: number };
    const [l, t, r, b] = f.crop;
    const boxes = groupLabels(page.lines)
      .map((box, i) => ({ i, x: round(box.x), y: round(box.y), w: round(box.w), h: round(box.h), text: box.text, cx: box.x + box.w / 2, cy: box.y + box.h / 2 }))
      .filter((box) => box.cx >= l && box.cx < r && box.cy >= t && box.cy < b)
      .map(({ cx: _cx, cy: _cy, ...box }) => box);
    if (!boxes.length) continue;
    out.push({
      id: f.id,
      page: f.page,
      crop: [l, t, r, b],
      w: page.width,
      h: page.height,
      block,
      source: `${coursePageTitle(f.page, DATA.docs[f.doc].title).replace(/^Enbriologia · /, '')}, ${f.p}. or.`,
      boxes,
    });
  }
  return out;
}
