import { useId } from 'react';
import { emptyFigureLines } from '@/lib/empty-figure-lines';

/** Cover the handout's unlabelled leader lines with a blend of the narrow
 * strips on either side. Everything stays in the source page's coordinates
 * so a crop, zoom or change of display size moves the cover with the page. */
export function EmptyLineCover({ page, width, height, clipPath, crop, src }: {
  page: string;
  width: number;
  height: number;
  clipPath?: string;
  crop?: number[];
  src?: string;
}) {
  const id = 'leader-' + useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const lines = emptyFigureLines[page];
  if (!lines) return null;

  const cover = (
    <g aria-hidden="true" pointerEvents="none" clipPath={clipPath}>
      <defs>
        <image id={id} href={src ?? `/irudiak-pdf/${page}.jpg`} width={width} height={height} />
      </defs>
      {lines.map(([x, y, x2, y2, radius, shear = 0], i) => {
        const dx = x2 - x, dy = y2 - y;
        const length = Math.hypot(dx, dy);
        const angle = Math.atan2(dy, dx) * 180 / Math.PI;
        const local = `translate(${x + 0.5} ${y + 0.5}) rotate(${angle})`;
        const pageSpace = `rotate(${-angle}) translate(${-x - 0.5} ${-y - 0.5})`;
        // Stretch a narrow band across the stroke along the neighbouring contour.
        const stretch = 5;
        const offset = (radius + 1.25) * stretch;
        const sample = (shift: number) =>
          `matrix(1 0 ${shear * (stretch - 1)} ${stretch} ${shear * shift} ${shift}) ${pageSpace}`;
        const clip = `${id}-line-${i}`;
        const feather = radius > 4;
        return (
          <g key={clip} transform={local}>
            <clipPath id={clip}>
              <rect x={-radius} y={-radius} width={length + 2 * radius} height={2 * radius} rx={radius} />
            </clipPath>
            {feather && (
              <defs>
                <linearGradient id={`${clip}-fade`} x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0" stopColor="white" stopOpacity="0" />
                  <stop offset="0.22" stopColor="white" />
                  <stop offset="0.78" stopColor="white" />
                  <stop offset="1" stopColor="white" stopOpacity="0" />
                </linearGradient>
                <mask id={`${clip}-mask`} maskUnits="userSpaceOnUse" x={-radius} y={-radius} width={length + 2 * radius} height={2 * radius}>
                  <rect x={-radius} y={-radius} width={length + 2 * radius} height={2 * radius} fill={`url(#${clip}-fade)`} />
                </mask>
              </defs>
            )}
            <g clipPath={`url(#${clip})`} mask={feather ? `url(#${clip}-mask)` : undefined}>
              <use href={`#${id}`} transform={sample(offset)} />
              <use href={`#${id}`} transform={sample(-offset)} opacity={0.5} />
            </g>
          </g>
        );
      })}
    </g>
  );
  // The PDF browser uses an HTML image. The other viewers already have an SVG viewport.
  if (!crop) return cover;
  const [l, t, r, b] = crop;
  return (
    <svg aria-hidden="true" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
      viewBox={`${l * width} ${t * height} ${(r - l) * width} ${(b - t) * height}`}>
      {cover}
    </svg>
  );
}
