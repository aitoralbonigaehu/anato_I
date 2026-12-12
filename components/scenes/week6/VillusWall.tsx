/** Section through a free villus, following the two class schematics.
 * Diagrammatic distances. The two blood compartments never touch. */
export function VillusWall({ thin, tip }: { thin: number; tip: { x: number; y: number } }) {
  const d = Math.max(0, Math.min(1, thin));
  const capillary = 8 - 30 * d;
  return <g pointerEvents="none" textAnchor="middle">
    <g fill="none" transform={`translate(${tip.x} ${tip.y})`}>
      <circle r="16" stroke="#291723" strokeWidth="6"/>
      <circle r="16" stroke="#ffe29a" strokeWidth="3"/>
    </g>
    <g transform="translate(158 467)">
    <rect x="-136" y="-109" width="272" height="218" rx="14" fill="#171822" fillOpacity=".97" stroke="#675363"/>
    <circle cx="-108" cy="-88" r="9" stroke="#ffe29a" strokeWidth="3" fill="none"/>
    <text x="10" y="-82" fill="#fff" fontSize="17" fontWeight="600">Adar txikiaren ebakia</text>
    <g transform="translate(-59 0)">
      <rect x="-66" y="-67" width="132" height="134" rx="12" fill="#833c4a"/>
      {[-1, 1].map(s => <g key={s} transform={`rotate(${90 * s})`}>
        <ellipse cx="-46" cy="50" rx="11" ry="5" fill="#fa8a8b"/>
        <ellipse cx="46" cy="-49" rx="7" ry="4" fill="#fa8a8b"/>
      </g>)}
      <circle r="55" fill="#e1ae65" stroke="#f3d09a" strokeWidth="2"/>
      <circle r="46" fill="#ffdeb4"/>
      <g opacity={1 - d}>
        {Array.from({ length: 16 }, (_, i) => <g key={i} transform={`rotate(${22.5 * i})`}>
          <ellipse cy="-41" rx="8" ry="6" fill="#a589c7" stroke="#654582"/>
          <ellipse cy="-41" rx="3" ry="2" fill="#553964"/>
        </g>)}
        <path d="M-25 -16 Q-17 -23 0 -18 M-19 24 Q-4 30 18 21 M8 -26 L21 -19" fill="none" stroke="#cc8168" strokeWidth="3" />
      </g>
      <circle cx={capillary} r="23" fill="#354e88" stroke="#86d5f6" strokeWidth="5"/>
      {[-1, 1].map(s => <ellipse key={s} cx={capillary + 5 * s} cy={s * 8} rx="9" ry="5" fill="#f19295"/>)}
      <path d={`M-62 0 H${capillary - 26}`} stroke="#fff" strokeWidth="2.5"/>
      <path d={`M-62 -5 v10 M${capillary - 26} -5 v10`} stroke="#fff" strokeWidth="2.5"/>
    </g>
    <g textAnchor="start" fontSize="14" fontWeight="600">
      <text x="15" y="-44" fill="#ff9d9f">Amaren odola</text>
      <text x="15" y="-20" fill="#f3c683">Sinzitioa</text>
      <text x="15" y="4" fill="#c7a6eb" opacity={Math.max(0, 1 - 1.5 * d)}>Zitotrofoblastoa</text>
      {d === 1 && <text x="15" y="4" fill="#ffe5ab">2 geruza</text>}
      <text x="15" y="28" fill="#94d9ff">Endotelioa</text>
      <text x="15" y="52" fill="#acbfff">Fetuaren odola</text>
    </g>
    <text y="93" fill="#fff" fontSize="15">{d === 0 ? 'Lau geruza' : d < 1 ? 'Trukerako distantzia laburtzen da' : 'Berriro, handituta · 4 → 2'}</text>
    </g>
  </g>;
}
