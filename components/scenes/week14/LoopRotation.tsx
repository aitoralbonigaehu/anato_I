import { lin } from '@/lib/sim/anim';
import { MC } from './midgut-model';

/** The aside in the stomach chapter recalls the SAME two movements as
 * the midgut model. Hold the first right angle briefly to separate them. */
export function loopRecapAngle(t: number) {
  return 90 * lin(t, 0.626, 0.648) + 180 * lin(t, 0.653, 0.694);
}

/** Frontal orientation, fixed when the main model turns. The pale cranial
 * arm starts at the top and passes the viewer's left at the first 90°. */
export function LoopRotation({ deg, opacity }: { deg: number; opacity: number }) {
  const away = Math.min(deg, 90);
  const back = Math.max(0, deg - 90);
  return (
    <g transform="translate(132 458)" opacity={opacity} textAnchor="middle" pointerEvents="none">
      <rect x={-113} y={-115} width={226} height={239} rx={16} fill="#11161b" fillOpacity={0.96} stroke="#ffffff30" />
      <text y={-90} fontSize={16} fontWeight={650} fill="#f3ece0">Heste lakioa</text>
      <text y={-73} fontSize={13} fill="#dedad0">Aurretik ikusita</text>
      <circle r={58} fill="none" stroke="#525259" strokeWidth={4} strokeDasharray="2 5.59" />
      <path d="M0 -58 A58 58 0 0 0 -58 0" pathLength={90} strokeDasharray={`${away} 91`} stroke="#ffce80" strokeWidth={5} fill="none" />
      <path d="M-58 0 A58 58 0 0 0 58 0" pathLength={180} strokeDasharray={`${back} 181`} stroke="#83e2d0" strokeWidth={5} fill="none" />
      <g transform={`rotate(${-deg})`}>
        <path d="M0 -45 V45" stroke="#b6a7a4" strokeWidth={2} />
        <path d="M6 -45 H-7 C-20 -45 -36 -30 -36 0" stroke={MC.cephalic} strokeWidth={8} strokeLinecap="round" fill="none" />
        <path d="M6 45 H-7 C-20 45 -36 30 -36 0" stroke={MC.caudal} strokeWidth={8} strokeLinecap="round" fill="none" />
        <circle cy={-45} r={8} fill={MC.cephalic} stroke="#fff9e2" strokeWidth={1.5} />
        <circle cy={45} r={7} fill={MC.caudal} stroke="#261115" />
        <path d="M-9 -58 L2 -64 V-52 Z" fill={deg > 90 ? '#83e2d0' : '#ffce80'} stroke="#11161b" />
      </g>
      <circle r={27} fill="#171f26" stroke="#ffffff25" />
      <text y={7} fontSize={19} fontWeight={700} fill="#fff">{Math.round(deg)}°</text>
      <text y={88} fontSize={15} fontWeight={650} fill="#ffce80" opacity={back > 0 ? 0.76 : 1}>Irteera · 90°</text>
      <text y={109} fontSize={15} fontWeight={650} fill="#83e2d0" opacity={deg < 90 ? 0.66 : 1}>Itzulera · +180°</text>
    </g>
  );
}
