import { neuralRim, type NeuralOpts, type NeuralPose } from './neural-model';
import type { StageSpec } from './common';
import { seg } from '@/lib/sim/anim';

// Tiny cross-sections use the same strips as the 3D mesh, normalised for
// comparison. They show the opening of the lumen, not relative body size.
const stations = ['Buru aldea', 'Erdialdea', 'Isats aldea'] as const;
function NeuralRims({ pose, opacity }: { pose: NeuralPose; opacity: number }) {
  return (
    <g transform="translate(24 324)" opacity={opacity} pointerEvents="none">
      <rect width={241} height={254} rx={15} fill="#11161b" fillOpacity={0.96} stroke="#ffffff30" />
      <text x={120} y={28} textAnchor="middle" fill="#ece7df" fontSize={16} fontWeight={650}>Zeharkako ebakiak</text>
      <path d="M14 41H227M14 111H227M14 181H227" stroke="#ffffff20" />
      {stations.map((title, i) => {
        const { line, closed } = neuralRim(pose, i === 0 ? 1 : i === 1 ? 0.5 : 0);
        const color = closed ? '#8ce3cc' : '#ffda80';
        const scale = 23;
        const points = line.map(([x, y]) => `${scale * x},${-scale * y}`);
        return (
          <g key={title} transform={`translate(57 ${76 + i * 70})`}>
            {[-1, 1].map(side => (
              <g key={side} transform={`scale(${side} 1)`} fill="none" strokeLinecap="butt" strokeLinejoin="round">
                <polyline stroke="#997ecc" strokeWidth={8} points={points.join(' ')} />
                <polyline stroke="#e1c4ff" strokeWidth={1.5} points={points.join(' ')} />
                {/* A flat cap ends at the lip. Round markers bridged the gap before fusion. */}
                <polyline stroke={color} strokeWidth={8} points={points.slice(-4).join(' ')} />
              </g>
            ))}
            <text x={49} y={-3} fontSize={16} fontWeight={600} fill="#fff6e8">{title}</text>
            <text x={49} y={18} fontSize={15} fontWeight={600} fill={color}>{closed ? 'Itxita' : 'Irekita'}</text>
          </g>
        );
      })}
    </g>
  );
}

export const plateCuts: StageSpec<NeuralPose, NeuralOpts>['section'] = (t, pose) => {
  if (t <= 0.5) return null;
  const show = seg(t, 0.5, 0.513);
  return { show, node: <NeuralRims pose={pose} opacity={show} />, left: [122, 311] };
};
