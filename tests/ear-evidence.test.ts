import { expect, it } from 'vitest';
import { SENSOR0, sensorModel, type SensorPose } from '@/components/scenes/week23/sensor-model';

function section(pose: Partial<SensorPose>) {
  const { items, pts } = sensorModel({ ...SENSOR0, ...pose }, {});
  const item = (key: string) => items.find(i => i.key === key)!;
  // Measure the actual geometry in the tissue frame, before the head rotation.
  function band(key: string, low = -Infinity, high = Infinity) {
    const { pos } = item(key).mesh;
    const x = [], y = [];
    for (let i = 0; i < pos.length; i += 3) {
      if (pos[i + 1] < low || pos[i + 1] > high) continue;
      x.push(pos[i]);
      y.push(pos[i + 1]);
    }
    expect(x.length).toBeGreaterThan(0);
    const left = Math.min(...x), right = Math.max(...x);
    return { left, right, center: (left + right) / 2, bottom: Math.min(...y), top: Math.max(...y) };
  }
  // Straight portions of the cupula can span a band with no vertices in it.
  // Intersect triangle edges with the horizontal plane through the tips.
  function cupAt(y: number) {
    const { pos, idx } = item('cupula').mesh;
    const crossings = [];
    for (let i = 0; i < idx.length; i++) {
      const a = 3 * idx[i], b = 3 * idx[i % 3 === 2 ? i - 2 : i + 1];
      if ((pos[a + 1] > y) === (pos[b + 1] > y)) continue;
      const fraction = (y - pos[a + 1]) / (pos[b + 1] - pos[a + 1]);
      crossings.push(pos[a] + fraction * (pos[b] - pos[a]));
    }
    return (Math.min(...crossings) + Math.max(...crossings)) / 2;
  }
  return { pts, item, band, cupAt };
}

it('bows the cupula and its embedded cilia together while keeping the crest and roof attached', () => {
  const rest = section({});
  for (const rot of [-1, -0.5, 0.5, 1]) {
    const { band, pts, cupAt } = section({ rot });
    expect(band('cupula').top).toBeCloseTo(band('a-lumen').top, 2);
    expect(band('a-cilia', -1, -0.44).center).toBeCloseTo(rest.band('a-cilia', -1, -0.44).center, 2);
    const tips = band('a-cilia', 0.19).center - rest.band('a-cilia', 0.19).center;
    const gel = cupAt(0.21) - rest.cupAt(0.21);
    expect(tips / rot).toBeGreaterThan(0.25);
    expect(Math.abs(tips - gel)).toBeLessThan(0.025);
    expect((pts['anpulu-zilioak'][0] - rest.pts['anpulu-zilioak'][0]) * rot).toBeGreaterThan(0);
    expect(band('a-flow').right).toBeLessThan(band('cupula', 0.34, 0.6).left);
  }
});

it('keeps the gel visible across every quantized reversal pose', () => {
  for (let frame = -96; frame <= 96; frame++) {
    const { band } = section({ rot: frame / 96, mac: 0 });
    const gel = band('cupula');
    expect(gel.top).toBeCloseTo(0.88, 2);
    expect(gel.bottom).toBeLessThan(-0.38);
  }
});

it('moves the otoliths downhill with the membrane, bending just the free ends of the bundles', () => {
  const rest = section({});
  for (const tilt of [-1, -0.5, 0.5, 1]) {
    const { item, band, pts } = section({ tilt });
    const base = item('m-base').matrix!;
    const membrane = item('oto-memb').matrix!;
    expect(item('otoliths').matrix).toEqual(membrane);
    expect(item('m-cilia').matrix).toEqual(base);
    expect(membrane[13]).toBeLessThan(base[13]);
    const slide = (membrane[12] - base[12]) * base[0] + (membrane[13] - base[13]) * base[1];
    expect(slide * tilt).toBeLessThan(0);
    expect(band('m-cilia', -1, -0.477).center).toBeCloseTo(rest.band('m-cilia', -1, -0.477).center, 2);
    const tips = band('m-cilia', -0.15);
    expect(tips.center - rest.band('m-cilia', -0.15).center).toBeCloseTo(slide, 2);
    expect(tips.top).toBeLessThan(band('oto-memb').top);
    expect(Math.abs(band('otoliths').bottom - band('oto-memb').top)).toBeLessThan(0.02);
    expect(pts['makula-zilioak'][0]).toBeGreaterThan(0);
  }
});

it('tracks an actual loose fragment in the canal separately from the macular otoliths', () => {
  expect(section({}).item('loose')).toBeUndefined();
  for (const flow of [0, 1, 2.5, 3.75, 5]) {
    const { item, pts } = section({ vert: 1, flow });
    const [x, y] = pts['otolito-askeak'];
    const { pos } = item('loose').mesh;
    let nearest = Infinity;
    for (let i = 0; i < pos.length; i += 3) {
      const cx = pos[i], cy = pos[i + 1];
      nearest = Math.min(nearest, Math.hypot(cx - x, cy - y));
      expect(cx).toBeLessThan(-2.55);
      expect(Math.abs(cy - (0.42 - (cx + 2.55) * 0.13 / 1.35))).toBeLessThan(0.24);
    }
    expect(nearest).toBeLessThan(0.085);
    expect(pts.otolitoak[0]).toBeGreaterThan(0);
  }
});
