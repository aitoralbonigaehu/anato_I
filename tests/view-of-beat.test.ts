import { describe, expect, it } from 'vitest';
import { weeks } from '@/content/registry';
import { viewOfBeat } from '@/lib/sim/beat-completion';

// Jumping to a step (a link, the step list, going back) must show the picture playing up to it shows.
describe('the view a step is seen in', () => {
  it('is the one playback has on screen at that step', () => {
    for (const w of weeks) for (const s of w.stages) {
      let shown = s.views[0].id;
      s.beats.forEach((b, k) => {
        if (b.view && s.views.some((v) => v.id === b.view)) shown = b.view;
        expect(viewOfBeat(s, k), `${w.week}/${s.id}/${k}`).toBe(shown);
      });
    }
  });

  it('is inherited by a step without its own view', () => {
    const s = weeks.find((w) => w.week === 9)!.stages.find((x) => x.id === 'nerbio-espinala')!;
    const k = s.beats.findIndex((b) => b.view === 'ornomuina') + 1;
    expect(s.beats[k].view).toBeUndefined();
    expect(viewOfBeat(s, k)).toBe('ornomuina');
  });
});
