'use client';

import { useId } from 'react';
import { daughterPhase, IC } from './implant-model';

// Local section through the dividing cell. The open brackets correspond
// to the same nucleus in the overview; only the outer boundary disappears.
const neighbours = [-3, -2, -1, 0, 1, 2, 3];
const commonNuclei = [[18, 87, 30], [49, 62, -23], [69, 92, -7], [157, 85, 16], [197, 50, 20], [218, 91, -17]];

export function FusionDetail({ progress, opacity }: { progress: number; opacity: number }) {
  const id = useId();
  const { travel, divide, loss } = daughterPhase(progress);
  const x = 119 - 8 * travel, y = 131 - 79 * travel;
  const phase = divide < 1 ? 0 : loss === 0 ? 1 : loss < 1 ? 2 : 3;
  const phaseText = ['Zelula zatitzen ari da', 'Zelula alaba igotzen', 'Mintza galtzen ari da', 'Nukleoak hor dirau'][phase];
  const body = `url(#${id}-body)`;
  const nucleus = `url(#${id}-core)`;
  return (
    <g transform="translate(24 324)" opacity={opacity} pointerEvents="none" aria-hidden="true">
      <defs>
        <clipPath id={`${id}-crop`}><rect x="1" y="27" width="236" height="128"/></clipPath>
        <linearGradient id={`${id}-field`} x1="0" x2="0.15" y1="0" y2="1">
          <stop stopColor="#154438"/><stop offset="0.72" stopColor="#28825c"/><stop offset="1" stopColor="#123a29"/>
        </linearGradient>
        <radialGradient id={`${id}-body`} cx=".45" cy=".36" r=".65">
          <stop stopColor="#cef6b3"/><stop offset=".7" stopColor={IC.cyto}/><stop offset="1" stopColor={IC.cytoDeep}/>
        </radialGradient>
        <radialGradient id={`${id}-core`} cx=".38" cy=".3" r=".65">
          <stop stopColor="#376e55"/><stop offset="1" stopColor="#062b20"/>
        </radialGradient>
      </defs>
      <rect width="238" height="190" rx="14" fill="#101819" stroke="#92bf9c" strokeOpacity=".8" strokeWidth="1.5"/>
      <text x="119" y="19" textAnchor="middle" fill="#daf3e8" fontSize="15.5" fontWeight="650">Zelula alaba · handituta</text>
      <g clipPath={`url(#${id}-crop)`}>
        <rect x="1" y="27" width="236" height="128" fill={`url(#${id}-field)`}/>
        {commonNuclei.map(([cx, cy, tilt]) => (
          <g key={cx} transform={`translate(${cx} ${cy}) rotate(${tilt})`}>
            <ellipse rx="9" ry="6.8" fill={nucleus} stroke="#bceab0" strokeOpacity=".5"/>
            <circle r="2" fill="#0a261b"/>
          </g>
        ))}
        <path d="M-5 132 Q117 81 246 135 V170 H-5Z" fill="#70c892"/>
        {neighbours.map(i => (
          <g key={i} transform={`translate(${119 + i * 36} ${131 + 1.65 * i * i}) rotate(${5.6 * i})`}>
            <rect x="-18" y="-19" width="36" height="38" rx="11" fill={body} stroke="#235539" strokeWidth="2"/>
            <ellipse rx="7.5" ry="6" fill={nucleus}/>
          </g>
        ))}
        <g transform={`translate(${x} ${y})`}>
          {loss < 1 && <g opacity={1 - loss}>
            <ellipse rx="17.5" ry={9 + 8 * divide} fill={body} stroke="#133d26" strokeWidth="2.7"/>
            <path d="M-11 -7 Q-5 -14 5 -11" fill="none" stroke="#effddc" strokeWidth="2.1" strokeLinecap="round" opacity={divide}/>
          </g>}
          <ellipse rx="8" ry="6" fill={nucleus} stroke="#ceefb3" strokeWidth="1.25"/>
          <circle cx="-1" r="2.5" fill="#061c18"/>
          <path d="M-18 -9h-5V9h5M18 -9h5V9h-5" fill="none" stroke="#fff4b8" strokeWidth="2.4" strokeLinecap="round"/>
        </g>
      </g>
      <text x="119" y="178" fill="#fff4b8" textAnchor="middle" fontSize="16" fontWeight="650">{phaseText}</text>
    </g>
  );
}
