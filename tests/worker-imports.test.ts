import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { posix } from 'node:path';
import { describe, expect, it } from 'vitest';

/**
 * A worker cannot load a stylesheet: one `import './x.css'` anywhere behind it and the built worker fails to start.
 * The app then does its work on the page itself, which froze Home and every topic with a class for over a second
 * (2026-12-07: the question bank, through topic 17's section viewer). So: no stylesheet behind any worker.
 */
const ROOTS = ['content', 'lib', 'components'];
const workers = (dir: string): string[] =>
  readdirSync(dir).flatMap((f) => {
    const p = posix.join(dir, f);
    return statSync(p).isDirectory() ? workers(p) : /\.worker\.tsx?$/.test(f) ? [p] : [];
  });

function resolve(from: string, spec: string): string | null {
  const base = spec.startsWith('@/') ? spec.slice(2) : spec.startsWith('.') ? posix.normalize(posix.join(posix.dirname(from), spec)) : null;
  if (!base) return null;
  return [base, `${base}.ts`, `${base}.tsx`, `${base}/index.ts`, `${base}/index.tsx`].find((f) => existsSync(f) && statSync(f).isFile()) ?? null;
}

/** Every stylesheet behind a file, each with the chain of imports that brings it. */
function styles(entry: string): { found: string[]; files: number } {
  const via = new Map<string, string | null>([[entry, null]]);
  const queue = [entry];
  const found: string[] = [];
  for (let f = queue.shift(); f; f = queue.shift()) {
    if (f.endsWith('.css')) {
      const chain: string[] = [];
      for (let c: string | null | undefined = f; c; c = via.get(c)) chain.push(c);
      found.push(chain.join(' ← '));
      continue;
    }
    if (!/\.tsx?$/.test(f)) continue;
    for (const m of readFileSync(f, 'utf8').matchAll(/^\s*(?:import|export)\s+(?!type\b)(?:[^;'"]*?from\s*)?['"]([^'"]+)['"]/gm)) {
      const r = resolve(f, m[1]);
      if (r && !via.has(r)) {
        via.set(r, f);
        queue.push(r);
      }
    }
  }
  return { found, files: via.size };
}

describe('workers: no stylesheet behind them', () => {
  const all = ROOTS.flatMap(workers);
  it('finds the workers', () => expect(all).toContain('content/bank.worker.ts'));
  for (const w of all)
    it(w, () => {
      const { found, files } = styles(w);
      expect(files).toBeGreaterThan(1);
      expect(found).toEqual([]);
    });
});
