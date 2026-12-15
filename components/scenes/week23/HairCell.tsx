/** Magnification of the hair cell at x = 0.9. Motion is exaggerated, but
 * the displacement comes from the same wave as the basilar membrane. */
export function HairCell({ displacement, signal, base }: {
  displacement: number;
  signal: number;
  base: { x: number; y: number };
}) {
  const y = -10 * displacement;
  return <g transform="translate(814 480)" pointerEvents="none">
    {base.x > 12 && base.x < 665 && base.y > 12 && base.y < 620 &&
      <path d={`M${base.x - 814} ${base.y - 480} L-68 ${y + 48}`} stroke="#a6ffed" strokeWidth="2" strokeDasharray="4 5" />}
    <rect x="-134" y="-89" width="268" height="180" rx="14" fill="#141826" fillOpacity=".97" stroke="#516373" />
    <text y="-62" textAnchor="middle" fill="#fff" fontSize="16" fontWeight="600">Corti erraia · xehetasuna</text>
    <path d="M-116 -46 Q-51 -58 -16 -45 L-18 -35 Q-58 -41 -116 -30 Z" fill="#9897c5"/>
    <path d="M-119 53 H-15" stroke="#999" strokeDasharray="4 4"/>
    <g transform={`translate(-68 ${y})`}>
      <path d="M-19 -5 Q-17 52 0 52 Q17 52 19 -5 Z" fill="#ef8379" stroke="#ffb5a2" strokeWidth="2"/>
      <ellipse cx="0" cy="27" rx="8" ry="11" fill="#932f55"/>
      {[-2,-1,0,1,2].map(j =>
        <path key={j} d={`M${j * 7} -6 l${displacement * 14} ${-25 - j * 3 - y}`} stroke="#a6ffed" strokeLinecap="round" strokeWidth="4" />)}
      <path d="M-51 53 H51" stroke="#f3bb70" strokeWidth="7" strokeLinecap="round"/>
      {signal > 0 && <g opacity={signal}>
        <path d="M0 49 Q0 70 -40 70" fill="none" stroke="#a6ffed" strokeWidth="5" strokeLinecap="round"/>
        <circle cy="47" r="13" fill="#ffe299" fillOpacity=".35"/>
        <circle cy="47" r="6" fill="#ffe299" stroke="#47311b" strokeWidth="2"/>
      </g>}
    </g>
    <g fontSize="15" fontWeight="600">
      <text x="-5" y="-14" fill="#a6ffed">Estereozilioak</text>
      <text x="-5" y="21" fill="#ffb5a2">Zelula ziliatua</text>
      {signal > 0.5 ? <text x="-5" y="61" fill="#ffe299">Sinapsia</text> : <>
        <text x="-5" y="56" fill="#f3bb70">Oinaldeko</text>
        <text x="-5" y="74" fill="#f3bb70">mintza</text>
      </>}
    </g>
  </g>;
}
