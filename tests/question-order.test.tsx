import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { AskCard } from '@/components/shell/Player';
import { weeks } from '@/content/registry';
import { microQuestionOrder } from '@/lib/sim/question-order';

describe('microquestion display order', () => {
  it('distributes correct choices across letters and moves each choice on retry', () => {
    const positions = [0, 0, 0, 0];
    for (const week of weeks) for (const stage of week.stages) for (const { ask } of stage.beats) {
      if (!ask) continue;
      const n = ask.options.length;
      const initial = microQuestionOrder(n, ask.q);
      const retry = microQuestionOrder(n, ask.q, true);
      expect(initial).toEqual(microQuestionOrder(n, ask.q));
      expect(retry).toEqual(microQuestionOrder(n, ask.q, true));
      expect([...initial].sort()).toEqual(ask.options.map((_, i) => i));
      expect([...retry].sort()).toEqual([...initial].sort());
      expect(retry.every((k, pos) => k !== initial[pos])).toBe(true);
      if (n === 4) positions[initial.indexOf(ask.answer)]++;
    }
    const total = positions.reduce((a, b) => a + b, 0);
    for (const count of positions) expect(count / total).toBeGreaterThan(0.15);
  });

  it('keeps feedback and reasons attached to original indices after a wrong pick', () => {
    const ask = {
      q: 'Zein da zuzena?',
      options: ['Bat', 'Bi', 'Hiru', 'Lau'],
      answer: 1,
      why: ['Bat da.', 'Bi da.', 'Hiru da.', 'Lau da.'],
    };
    const html = renderToStaticMarkup(<AskCard ask={ask} picked={3} onAnswer={() => {}} />);
    expect(html).toContain('class="is-wrong"><span class="opt-letter">B</span>Lau');
    expect(html).toContain('class="is-right"><span class="opt-letter">D</span>Bi');
    expect(html).toContain('Lau da. Bi da.');
  });
});
