import { describe, expect, it } from 'vitest';
import { weeks } from '@/content/registry';
import { doneAt, viewOfBeat } from '@/lib/sim/beat-completion';
import { sceneTime, teachingTimes } from '@/lib/sim/scene-time';

function stageAt(week: number, id: string) {
  return weeks.find(w => w.week === week)!.stages.find(s => s.id === id)!;
}

function read(week: number, id: string, n: number, t?: number, facing?: string) {
  const stage = stageAt(week, id);
  const k = n - 1;
  const view = stage.views.find(v => v.id === (facing ?? viewOfBeat(stage, k)))!;
  return sceneTime(week, stage, view, k, t ?? doneAt(stage, k));
}

describe('age is a property of the drawing or the notes, not the slider position', () => {
  it('keeps every manually timed landmark aligned with the actual step number', () => {
    for (const [key, steps] of Object.entries(teachingTimes)) {
      const [w, id] = key.split('/');
      const stage = stageAt(+w, id);
      expect(stage, key).toBeDefined();
      expect(steps, key).toHaveLength(stage.beats.length);
    }
  });

  it('uses day precision only with evidence, including manual views', () => {
    let count = 0;
    for (const { week, stages } of weeks) {
      for (const stage of stages) {
        stage.beats.forEach((b, k) => {
          count++;
          for (const v of stage.views) {
            for (const t of [b.at, doneAt(stage, k)]) {
              const { label, day } = sceneTime(week, stage, v, k, t);
              if (day !== null) {
                expect(label).toBe(day + '. eguna');
                expect(Number.isInteger(day) && day >= 0 && day <= 56).toBe(true);
              }
              if (!v.scene.modelDay && label === '38. astea') {
                expect(teachingTimes[week + '/' + stage.id]?.[k] ?? v.age ?? b.age).toBe(label);
              }
            }
          }
        });
      }
    }
    expect(count).toBeGreaterThan(1800);
  });

  it('holds a whole day for fertilisation and implantation, including at the final stop', () => {
    expect(read(1, 'ernalkuntza', 8, 1)).toEqual({ day: 0, label: '0. eguna' });
    expect(read(1, 'habiratzea', 5, 1)).toEqual({ day: 6, label: '6. eguna' });
    expect(read(2, 'eguna-11-12', 6).day).toBeNull();
    expect(read(2, 'eguna-13', 6).day).toBe(13);
    expect(read(3, 'alantoidea-eta-hazkundea', 6).day).toBe(16);
  });

  it('follows hour and day counters, including when rewinding a growth hold', () => {
    expect(read(1, 'ibilbidea', 2, 0.21)).toEqual({ label: 'Obulazioa', day: null });
    expect([0.58, 0.68, 0.79, 0.92, 0.68].map(t => read(1, 'ibilbidea', 6, t, '3d').label))
      .toEqual(['3. eguna', '4. eguna', '4,5–5. egunak', '5,5–6. egunak', '4. eguna']);
    expect(read(1, 'segmentazioa', 1, 0.04).label).toBe('12–24 ordu');
    expect(read(1, 'segmentazioa', 2, 0.23).label).toBe('30 ordu');
    expect(read(1, 'segmentazioa', 4, 0.83).day).toBe(3);
    expect(read(1, 'segmentazioa', 5, 0.91).day).toBe(4);
    expect(read(1, 'blastozistoa', 5, 0.82).day).toBe(5);
    expect([0.92, 0.95, 0.995, 0.95].map(t => read(4, 'neurulazioa', 8, t).day)).toEqual([24, 25, 28, 25]);
    expect(read(5, 'gorputz-adarrak', 2, 0.3).day).toBe(42);
    expect(read(5, 'azken-hilabeteak', 5, 0.71)).toEqual({ day: null, label: '35. astea' });
  });

  it('keeps durations apart from ages and never backdates postnatal life to birth', () => {
    expect(read(5, 'iraupena', 2).label).toBe('40 aste');
    expect(read(5, 'iraupena', 3).label).toBe('38 aste');
    expect(read(5, 'buruaren-proportzioa', 4).label).toBe('Jaioberria');
    expect(read(8, 'buru-ganga', 8)).toEqual({ day: null, label: 'Jaio ondoren' });
    expect(read(17, 'josturak-fontanelak', 5).label).toBe('Jaio ondoko 18. hila');
    expect(read(18, 'tiroidea-heldua', 5).label).toBe('Pubertarotik aurrera');
    expect(read(22, 'telentzefaloa', 4).day).toBeNull();
    expect(read(24, 'kristalinoa', 2).label).toBe('5. astea');
    expect(read(24, 'kristalinoa', 4).label).toBe('7. astea');
    expect(read(24, 'kristalinoa', 5).label).toBe('Bizitza osoan');
  });

  it('uses the age of a pinned comparison or an ageless chart opened by hand', () => {
    expect(read(7, 'peritoneo-barrunbea', 5, 0.65, 'motak')).toEqual({ label: '', day: null });
    expect(read(7, 'diafragma-eraketa', 4, 0.44, 'patua')).toEqual({ label: 'Heldua', day: null });
    expect(read(8, 'bizkarrezurra', 12, 0.95, 'zeharkakoa').day).toBe(28);
  });
});
