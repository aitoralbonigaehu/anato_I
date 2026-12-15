import type { V3 } from '@/lib/three-d/math';
import type { At3 } from './Stage3D';

/** Advance by distance, independent of how densely the curve is sampled. */
export function travelled(points: readonly V3[], progress: number): V3[] {
  if (points.length < 2 || progress <= 0) return points.slice(0, 1);
  if (progress >= 1) return points.slice();
  const lengths = points.slice(1).map(([x, y, z], i) =>
    Math.hypot(x - points[i][0], y - points[i][1], z - points[i][2]));
  let remaining = progress * lengths.reduce((n, d) => n + d, 0);
  for (let i = 0; i < lengths.length; i++) {
    if (remaining < lengths[i]) {
      const u = remaining / lengths[i];
      const axis = (k: number) => points[i][k] + (points[i + 1][k] - points[i][k]) * u;
      const tip: V3 = [axis(0), axis(1), axis(2)];
      return [...points.slice(0, i + 1), tip];
    }
    remaining -= lengths[i];
  }
  return points.slice();
}

/** Project the path with the same camera as the anatomy. The tip is the current
 * position, so scrubbing backwards retraces the movement without a second clock. */
export function MotionPath({ at, points, color, opacity = 1, track = false }: {
  at: At3;
  points: readonly V3[];
  color: string;
  opacity?: number;
  track?: boolean;
}) {
  if (opacity < 0.02 || !points.length || points.some((p) => !p)) return null;
  const path = points.map((p) => at(p));
  const tip = path[path.length - 1];
  if (path.some(({ x, y }) => !(x > 12 && x < 988 && y > 12 && y < 628))) return null;
  let i = path.length - 2;
  while (i >= 0 && Math.hypot(path[i].x - tip.x, path[i].y - tip.y) < 10) i--;
  const d = 'M' + path.map(({ x, y }) => [x.toFixed(1), y.toFixed(1)].join(',')).join(' L');
  const angle = i < 0 ? 0 : Math.atan2(tip.y - path[i].y, tip.x - path[i].x) * 180 / Math.PI;
  return (
    <g pointerEvents="none" fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={opacity}>
      {i >= 0 && <>
        <path d={d} stroke="#181522" strokeOpacity={0.72} strokeWidth={5} />
        <path d={d} stroke={color} strokeWidth={2.5} />
      </>}
      <g transform={`translate(${tip.x} ${tip.y}) rotate(${angle})`}>
        {track ? <>
          <circle r={12} stroke="#181522" strokeWidth={4.5} />
          <circle r={12} stroke={color} strokeWidth={2.5} />
        </> : i >= 0 && <path d="M5 0 L-9 -6 L-6 0 L-9 6 Z" fill={color} stroke="#181522" strokeWidth={1.5} />}
      </g>
    </g>
  );
}
