import type { ExamDrawing } from './ExamDrawings';

const teal = '#59b79c', pine = '#216f60', amber = '#f6bd57', ochre = '#a66a1d';
const blue = '#82b8e4', navy = '#315f8b', coral = '#df8187', wine = '#a34a55';
const pearl = '#fffdf7', grey = '#748785';

// Zirkulazio-sistema, 39. or. The three transverse cuts share the same orientation.
function Outflow({ closed }: { closed: boolean }) {
  return <g strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
    <path d="M253 47H348C345 137 360 165 392 199C475 264 435 386 353 413C318 424 254 401 212 368C142 313 155 232 209 199C249 173 253 127 253 47Z"
      fill="#f3c1b6" stroke="#bb7168"/>
    <path d="M261 47H340C339 135 352 176 383 209Q429 244 398 327Q381 370 347 380C328 377 320 319 300 298C276 309 285 355 260 360C224 359 183 306 195 261Q200 229 226 211C263 176 261 107 261 47Z"
      fill="#fffaf5" stroke="#bd7868"/>
    <path d="M261 48H300Q279 87 292 130Q311 168 292 196Q269 226 256 269C231 274 210 303 242 352Q187 319 197 261Q202 231 227 212C260 181 262 100 261 48Z" fill="#d9ecfb"/>
    <path d="M340 48C339 135 352 176 382 210Q428 244 397 327Q381 367 347 378C335 363 339 305 358 285C361 226 310 204 312 195Q327 151 307 113Q296 85 340 48Z" fill="#fae0dc"/>
    <path d="M254 381Q280 356 281 310C282 276 297 264 309 278C324 294 319 368 356 395Q308 408 254 381Z"
      stroke={wine} fill={coral}/>
    <path d="M288 352Q291 333 292 315M306 319Q308 350 322 373M279 375L282 369" stroke="#f8b8b2" strokeWidth="4" fill="none"/>
    <path d="M208 284L218 317L233 310L235 338M388 322L372 317L372 350L354 343L351 365"
      fill="none" stroke="#f3c1b6" strokeWidth="9"/>
    <path d="M262 48Q300 32 339 48Q301 62 262 48Z" fill="#fff" stroke="#bb7168"/>
    {closed ? <>
      <path d="M318 48C249 116 365 138 311 243L286 243C333 148 228 121 300 48Z" stroke={ochre} fill={amber}/>
      <path d="M286 243L311 243Q314 259 310 282Q300 268 285 285Q280 264 286 243Z" stroke={pine} fill={teal}/>
    </> : <>
      <path d="M293 48C218 129 328 153 276 219L260 216C306 150 210 121 278 48Z" fill={amber} stroke={ochre}/>
      <path d="M337 48C269 110 390 163 328 224L316 210C365 148 255 111 323 48Z" fill={amber} stroke={ochre}/>
      <path d="M271 249H330M279 242L271 249L279 256M322 242L330 249L322 256" stroke={grey} strokeWidth="2.4" fill="none"/>
    </>}
    <g fill="none" strokeWidth="7">
      <path d="M245 292C234 208 282 203 282 170C282 120 249 116 264 32" stroke={navy}/>
      <path d="M352 308C385 222 327 210 307 163C282 102 337 84 370 28" stroke="white" strokeWidth="12"/>
      <path d="M352 308C385 222 327 210 307 163C282 102 337 84 370 28" stroke={wine}/>
    </g>
    <path d="M254 36L267 12L274 39Z" fill={navy}/>
    <path d="M359 26L382 11L377 36Z" fill={wine}/>
    {[65,130,195].map((y,i)=><g key={y} transform={`translate(183 ${y})`}>
      <path d={`M30 0H${i===2?44:57}`} stroke="#a5b2b1" strokeDasharray="2 5"/>
      <g transform={`rotate(${i*90})`}>
        <path d="M-25 0A25 25 0 0 1 25 0Z" fill={blue}/>
        <path d="M-25 0A25 25 0 0 0 25 0Z" fill={coral}/>
        {!closed && <ellipse rx="14" ry="12" fill={pearl}/>}
        <path d={closed ? 'M-24 0H24' : 'M-24 0H-13M13 0H24'} stroke={amber} strokeWidth="7"/>
        <circle r="26" stroke="#826c65" fill="none"/>
      </g>
    </g>)}
  </g>;
}

function heart(closed: boolean): ExamDrawing {
  return {
    step: closed ? '2 · Itxita' : '1 · Irekita',
    title: 'Bihotzaren irteerak eta bentrikuluak',
    caption: closed
      ? 'Beheko ezkerreko irudian, trenkada aortikopulmonarrak bi irteerak bereizten ditu. Bentrikuluen artean, mintzezko zatiak muskulu-zatiaren gaineko zuloa ixten du.'
      : '39. orriko goiko ezkerreko irudia. Begiratu hiru ebakiei behetik gora. Gandorrek kiribil bat marrazten dute. Bentrikuluen arteko zuloa irekita dago oraindik.',
    picture: <Outflow closed={closed}/>,
    legend: [[blue,'Birika-enborrerantz'], [coral,'Aortarantz'], [amber,'Irteeren banaketa']],
    labels: [
      ['l',22,263,37,'Birika-|enborrerantz'], ['r',25,366,35,'Aortarantz'],
      ['r',118,closed?287:321,116,closed?'Trenkada|kiribila':'Gandor|tronkokonala'],
      ['l',253,297,closed?260:249,closed?'Mintzezko|zatia':'Bentrikulu|arteko zuloa'],
      ['l',311,226,288,'Eskuineko|bentrikulua'], ['r',312,374,284,'Ezkerreko|bentrikulua'],
      ['l',390,299,344,'Muskulu-|zatia'],
    ],
  };
}

// Burua eta lepoa, 9. or. The frontal and inferior views use the same origin colours.
function Palate({ fused }: { fused: boolean }) {
  return <g strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
    <path d="M194 76C199 20 401 20 406 76Q411 133 377 151Q300 191 223 151Q189 133 194 76Z" fill="#f7eee3" stroke="#dacabc"/>
    <path d="M214 122Q300 91 386 122Q300 156 214 122Z" fill="#76474b"/>
    {[false,true].map(right=><g key={String(right)} transform={right?'translate(600 0) scale(-1 1)':undefined}>
      <path d="M194 82Q222 65 270 101L286 115Q268 127 218 129Q183 122 194 82Z" fill={teal} stroke={pine}/>
      <path d="M259 52Q217 55 228 88Q232 100 252 100L267 73Z" fill={blue} stroke={navy}/>
      <path d={fused ? 'M300 46Q275 45 259 52L252 100Q257 109 277 105L280 118H300' : 'M260 52C288 44 296 67 294 101C290 121 254 109 252 100Z'}
        fill={amber} stroke={ochre}/>
      <ellipse cx="255" cy="85" rx="7" ry="12" transform="rotate(12 255 85)" fill="#674738"/>
      <path d="M218 74Q205 64 198 76Q206 87 218 74Z" fill={pearl} stroke="#bca898"/>
      <circle cx="208" cy="75" r="4" fill="#485859"/>
      <path d="M219 91Q205 90 205 109" fill="none" stroke="#a2d9c8" strokeWidth="4"/>
      <path d={fused ? 'M300 279L235 222C181 251 158 320 158 410H300Z' : 'M242 225C183 253 158 325 158 410H265Q254 325 281 276Z'}
        fill={teal} stroke={pine}/>
      <path d="M237 233Q171 282 170 398" fill="none" stroke="#8bd2bc" strokeWidth="10"/>
      {fused ? <>
        {[ [233,275,-35], [211,305,-28], [196,338,-18], [188,376,-9] ].map(([x,y,a])=>
          <rect key={y} x={x-13} y={y-14} width="26" height="28" rx="10" transform={`rotate(${a} ${x} ${y})`} fill={pearl} stroke="#789d91"/>)}
        <path d="M286 306Q266 301 247 312M286 323Q266 318 235 332M286 342Q266 337 228 355"
          fill="none" stroke="#96dbc5" strokeWidth="4"/>
      </> : <path d="M234 344H280M268 332L280 344L268 356" stroke={pine} strokeWidth="4" fill="none"/>}
    </g>)}
    {fused && <path d="M300 47V117" stroke={amber} strokeWidth="4"/>}
    <path d="M151 191H449" stroke="#d3dddb" strokeDasharray="3 6"/>
    <path d={fused ? 'M235 222Q300 195 365 222L300 290Z' : 'M238 227Q300 188 362 227L320 282Q300 298 280 282Z'}
      fill={amber} stroke={ochre}/>
    {fused && <>
      {[[-39,-13],[-13,-5],[13,5],[39,13]].map(([offset,a])=>
        <rect key={offset} x={288+offset} y={218+Math.abs(offset)/5} width="24" height="24" rx="7"
          transform={`rotate(${a} ${300+offset} 235)`} fill={pearl} stroke="#b99664"/>)}
      <path d="M300 293V410" stroke="#d8f6e8" strokeDasharray="5 6" strokeWidth="3"/>
      <circle cx="300" cy="290" r="7" fill="#ffe5ae" stroke={ochre}/>
    </>}
  </g>;
}

function palate(fused: boolean): ExamDrawing {
  return {
    step: fused ? '2 · Bat eginda' : '1 · Bereizita',
    title: 'Aurpegia aurretik eta aho-sabaia behetik',
    caption: fused
      ? 'Maxilar arteko segmentuak filtrua eta hasierako aho-sabaia ematen ditu. Bi gandorrek bigarren mailako aho-sabaia osatzen dute. Errafea ebakortz-zuloraino heltzen da.'
      : 'Goian, aurpegia aurretik. Sudur-luzapen medialak elkartzean maxilar arteko segmentua sortzen da. Behean, aho-sabaia behetik. Bi gandorrak erdirantz hazten dira.',
    picture: <Palate fused={fused}/>,
    legend: [[amber,'Sudur-luzapen medialak'], [teal,'Luzapen maxilarrak'], [blue,'Alboko sudur-luzapenak']],
    labels: [
      ['l',41,239,72,'Alboko sudur-|luzapena'], ['r',35,329,72,fused?'Sudurraren|erdialdea':'Sudur-luzapen|mediala'],
      ['l',124,224,109,'Luzapen|maxilarra'], ['r',126,fused?301:345,fused?112:85,fused?'Filtrua':'Sudur-hobia'],
      ...(fused ? [
        ['l',226,263,237,'Lau ebakortzak'], ['r',234,309,265,'Hasierako|aho-sabaia'],
        ['l',296,300,290,'Ebakortz-zuloa'], ['r',346,353,340,'Aho-sabai|sekundarioa'],
        ['l',390,300,382,'Errafea'],
      ] : [
        ['l',222,286,248,'Maxilar arteko|segmentua'], ['r',307,371,302,'Aho-sabaiko|gandorra'],
      ]) as ExamDrawing['labels'],
    ],
  };
}

export const extraDrawings: Partial<Record<number, ExamDrawing>> = {
  11: { ...heart(false), next: heart(true) },
  18: { ...palate(false), next: palate(true) },
};
