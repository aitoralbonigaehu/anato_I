// Vector teaching mannequin in anatomical position. Identical landmarks on
// every copy keep the silhouettes registered when a section opens or closes.
export function AnatomicalFigure({ id, back }: { id: string; back: boolean }) {
  const paint = (name: string) => `url(#${id}-${name})`;
  return (
    <g transform="translate(500 0)" stroke="#4d4452" strokeWidth="1.1" strokeLinejoin="round" pointerEvents="none">
      <defs>
        <linearGradient id={id+'-limb'}>
          <stop stopColor="#9b6872" />
          <stop offset=".26" stopColor="#e9ac93" />
          <stop offset=".56" stopColor="#ffd8b5" />
          <stop offset=".8" stopColor="#d89783" />
          <stop offset="1" stopColor="#87555c" />
        </linearGradient>
        <radialGradient id={id+'-head'} cx=".36" cy=".29" r=".75">
          <stop stopColor="#ffead0" /><stop offset=".54" stopColor="#f9c5a5" /><stop offset="1" stopColor="#9e6670"/>
        </radialGradient>
        <radialGradient id={id+'-body'} cx=".4" cy=".23" r=".85">
          <stop stopColor="#b8d5d4"/><stop offset=".51" stopColor="#749ca6"/><stop offset="1" stopColor="#344c66"/>
        </radialGradient>
        <linearGradient id={id+'-hip'}>
          <stop stopColor="#253954"/><stop offset=".33" stopColor="#65849a"/><stop offset=".67" stopColor="#4c6981"/><stop offset="1" stopColor="#202e47"/>
        </linearGradient>
      </defs>
      {[-1,1].map(side=><g key={side} transform={`scale(${side} 1)`} fill={paint('limb')}>
        <path d="M5 286 C1 317 8 358 14 393 Q16 403 14 418 C9 438 17 458 19 474 L22 515 Q22 523 19 532 Q15 544 24 548 C36 549 47 545 52 542 Q55 536 47 532 L37 522 C34 516 35 509 36 500 C37 475 53 445 45 419 C41 406 42 396 45 386 C57 338 64 302 51 272 Z" />
        <path d="M17 392 Q28 382 39 395 Q38 407 27 411 Q18 407 17 392" fill="#ffd7b1" stroke="none" opacity=".39"/>
        <path d="M35 423 Q42 440 31 470 L27 501 M25 390 Q29 380 36 375 M25 520 Q32 526 40 527" fill="none" stroke="#925765" opacity=".42"/>
        <path d="M46 156 Q77 130 81 173 L88 227 C99 249 104 278 108 290 L97 294 Q79 268 75 251 L69 229 C58 210 55 194 51 184Z" />
        <path d="M97 291 Q94 308 103 324 L109 336 Q112 339 113 333 Q119 337 119 330 Q125 332 124 326 Q130 326 126 316 L119 301 Q128 308 132 304 Q131 300 122 296 Q114 286 107 289Z" />
        <path d="M113 333 L105 312 M119 330 L111 309 M124 326 L116 308 M73 229 Q79 225 86 228" stroke="#975f58" strokeWidth="1" fill="none"/>
      </g>)}
      <path d="M-15 109 Q-11 138 -35 143 L0 168 L35 143 Q11 138 15 109Z" fill={paint('limb')} />
      <path d="M-23 136 Q0 153 23 136 L62 146 Q76 151 81 173 L61 184 L52 171 C52 213 32 221 47 268 L-47 268 C-32 221 -52 213 -52 171 L-61 184 L-81 173 Q-76 151 -62 146Z" fill={paint('body')} />
      <path d="M-46 259 Q0 266 46 259 Q58 274 56 322 L6 326 L0 304 L-6 326 L-56 322 Q-58 274 -46 259Z" fill={paint('hip')} />
      <g fill="none" stroke="#defbff" opacity=".47" strokeWidth="1.6">
        <path d="M-44 264 Q0 271 44 264 M-53 317 L-9 321 M53 317 L9 321 M-21 139 Q0 159 21 139"/>
        {back ? <path d="M0 148 L0 253 M-43 169 Q-12 174 -12 208 M43 169 Q12 174 12 208"/> :
          <path d="M-40 156 Q-14 153 -4 165 M40 156 Q14 153 4 165 M-48 188 Q-21 201 -4 191 M48 188 Q21 201 4 191"/>}
      </g>
      <ellipse cx="-24" cy="93" rx="4" ry="8" fill="#df9e8b"/>
      <ellipse cx="24" cy="93" rx="4" ry="8" fill="#df9e8b"/>
      <path d="M0 56 C-22 56 -28 72 -23 96 Q-21 111 -11 118 Q0 127 11 118 Q21 111 23 96 C28 72 22 56 0 56Z" fill={paint('head')}/>
      {!back && <g strokeLinecap="round" fill="none" stroke="#865556">
        <path d="M-18 83 Q-12 80 -6 84 M18 83 Q12 80 6 84 M-15 88 Q-11 90 -7 88 M15 88 Q11 90 7 88" />
        <path d="M1 88 L-2 99 Q0 101 3 99 M-6 108 Q0 110 6 108"/>
      </g>}
    </g>
  );
}
