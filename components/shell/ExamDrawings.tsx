import type { ReactNode } from 'react';
import { extraDrawings } from './ExamDrawingExtra';
import { systemDrawings } from './ExamDrawingSystems';

// Labels sit outside the anatomy. Each leader ends on a specific part of the drawing.
type Label = [side: 'l'|'r', y: number, xEnd: number, yEnd: number, text: string];
export type ExamDrawing = {
  title: string; caption: string; labels: Label[]; picture: ReactNode;
  legend: [color: string, meaning: string][];
  step?: string;
  next?: ExamDrawing;
};
const mint = '#73b99d', dark = '#31795e', gold = '#e8a34e', rose = '#cb7077';
const blue = '#7da8d3', ink = '#375876', sand = '#f6dfbd';
const line = '#677574', light = '#f3f5f2';

export const drawings: Partial<Record<number, ExamDrawing>> = {
  ...extraDrawings,
  ...systemDrawings,
  14: {
    title: 'Peritoneoarekiko kokapena',
    caption: 'Jarraitu kolonari. Alboko bi zatiak atzean finkatzen dira. Zeharkakoak eta sigmak mesoa gordetzen dute.',
    legend: [[mint,'Barrukoa'],[gold,'Atzeko sekundarioa'],[rose,'Ondestea']],
    picture: <g strokeLinejoin="round" strokeLinecap="round">
      <path d="M296 13v48" stroke="#aaa7a2" strokeWidth="19"/>
      <path d="M144 86Q152 27 233 28Q259 27 270 42L276 74Q170 130 144 86Z" fill={mint} stroke={dark} strokeWidth="2"/>
      <path d="M288 52C356 12 408 62 379 106Q357 142 300 117Q283 112 245 122L241 103Q278 98 277 87Z" fill={mint} stroke={dark} strokeWidth="2"/>
      <ellipse cx="426" cy="85" rx="14" ry="33" transform="rotate(18 426 85)" fill={mint} stroke={dark} strokeWidth="2"/>
      <path d="M247 113C200 111 210 163 226 170Q242 182 276 162" fill="none" stroke={gold} strokeWidth="18"/>
      <path d="M239 141Q292 120 381 137Q327 160 242 156Z" fill={gold} stroke="#b37b33" strokeWidth="2"/>
      <path d="M365 139L395 139L363 147Z" fill={mint}/>
      <g fill="none">
        <path d="M275 162C419 225 238 204 232 240C222 276 370 246 370 280S230 272 230 311S361 329 313 342Q266 360 166 321" stroke={mint} strokeWidth="18"/>
        <path d="M160 325V213Q160 184 187 184H410Q439 184 439 210V317" stroke={gold} strokeWidth="33"/>
        <path d="M187 184H410" stroke={mint} strokeWidth="33"/>
        <path d="M160 312V343M440 311Q444 370 393 361Q330 346 320 384" stroke={mint} strokeWidth="34"/>
        <path d="M157 344Q137 348 137 370T151 389" stroke={mint} strokeWidth="9"/>
        <path d="M320 383V415" stroke={rose} strokeWidth="28"/>
        <path d="M212 169v30m43-30v30m43-30v30m43-30v30m43-30v30M145 232h30m-30 38h30m249-38h30m-30 38h30" stroke="#ffffff" opacity=".8" strokeWidth="2.5"/>
      </g>
    </g>,
    labels: [['l',61,199,62,'Gibela'],['r',29,345,70,'Urdaila'],['r',90,426,88,'Barea'],['l',131,217,137,'Duodenoa'],['r',134,332,141,'Area'],['l',184,246,184,'Zeharkako|kolona'],['l',252,160,252,'Goranzko|kolona'],['r',252,439,252,'Beheranzko|kolona'],['r',212,300,218,'Jejunoa'],['r',301,299,293,'Ileona'],['l',326,159,330,'Itsua'],['l',381,138,378,'Apendizea'],['r',365,394,361,'Sigma'],['r',407,320,403,'Ondestea']],
  },
  8: {
    title: 'Burezurraren oinarria · goitik',
    caption: 'Aurrean hego txikiak daude. Handiak haien atzean eta kapsula periotikoak are atzerago daude.',
    legend: [[mint,'Esfenoidea'],[gold,'Tenporala'],[blue,'Okzipitala']],
    picture: <g strokeWidth="2">
      <path d="M297 18C180 18 143 118 160 244C176 379 247 411 300 411C353 411 424 379 440 244C457 118 420 18 297 18Z" stroke="#b3bfbe" fill={light}/>
      <path d="M300 37V119M300 343V404" strokeDasharray="4 5" stroke={line}/>
      {[0,1].map(n=><g key={n} transform={n ? 'translate(600 0) scale(-1 1)' : undefined}>
        <path d="M285 164Q214 153 189 105L274 123L291 147Z" fill="#abe0c7" stroke={dark}/>
        <path d="M284 176L190 142Q166 181 202 235L274 216Z" fill={mint} stroke={dark}/>
        <path d="M271 232L210 243Q184 260 219 301L281 254Z" fill={gold} stroke="#b37632"/>
        <circle cx="224" cy="264" r="7" fill="#fff" stroke="#b37632"/>
        <path d="M293 237Q278 263 249 280L224 314Q263 380 300 368V240Z" fill={blue}/>
      </g>)}
      <path d="M282 142Q300 150 318 142L326 226L276 226Z" stroke={dark} fill="#4a9577"/>
      <ellipse cx="300" cy="184" rx="13" ry="18" fill="#dbf2df" stroke={dark}/>
      <ellipse cx="300" cy="313" rx="32" ry="37" fill="white" stroke={ink}/>
    </g>,
    labels: [['l',85,230,130,'Begizulo-|hegoa'],['r',96,371,130,'Hego txikia'],['l',180,231,184,'Hego tenporala'],['r',177,370,184,'Hego handia'],['l',224,289,208,'Hipofisi-|kartilagoa'],['r',231,311,208,'Gorputza'],['l',286,236,255,'Kapsula|periotikoa'],['r',290,365,254,'Harkaitza'],['l',355,283,259,'Kartilago|parakordalak'],['r',360,308,313,'Zulo handia']],
  },
  6: {
    title: 'Korionaren bi aldeak',
    caption: 'Enbrioia amniosaren barruan dago. Amaren odolak biloxkak bustitzen ditu. Fetuaren odola biloxken hodietan dabil.',
    legend: [[mint,'Koriona'],[gold,'Amniosa'],[rose,'Dezidua'],[blue,'Fetuaren hodiak']],
    picture: <g strokeLinejoin="round" strokeLinecap="round">
      <path d="M158 297Q134 70 301 52Q466 62 440 295" fill="#fff6ec" stroke="#edd4cd" strokeWidth="26"/>
      <path d="M150 274Q300 327 453 274L445 366Q300 398 150 364Z" fill="#f3c7c6"/>
      <path d="M143 348Q299 385 456 348L444 368Q300 411 154 368Z" fill={rose}/>
      <path d="M163 275Q129 72 300 68Q465 72 437 275Q300 339 163 275Z" fill="#f3fbff" stroke={mint} strokeWidth="12"/>
      <path d="M178 268Q145 90 300 82Q450 85 422 268Q301 320 178 268Z" stroke={gold} strokeWidth="5" fill="#eaf4fb"/>
      <g fill="none">
        <path d="M245 187Q235 241 282 248Q312 266 334 238" stroke="#da9c78" strokeWidth="27"/>
        <circle cx="275" cy="165" r="36" fill="#efb593" stroke="#d19a76" strokeWidth="2"/>
        <path d="M262 211Q280 228 312 211M304 250Q347 274 350 243" stroke="#eeb191" strokeWidth="14"/>
        <path d="M284 232C333 234 370 173 386 223Q402 261 337 298" stroke="#839cc4" strokeWidth="11"/>
        {[184,232,280,328,376,416].map((x,i)=><g key={i} transform={'translate('+x+' '+(298-((x-300)/25)**2)+')'}>
          <path d="M0 0V47M0 17L-14 27V38M0 25L12 36V49" stroke={mint} strokeWidth="13"/>
          <path d="M0 0V45M0 17L-14 27V38M0 25L12 36V49" stroke={ink} strokeWidth="2.8"/>
        </g>)}
      </g>
    </g>,
    labels: [['l',62,238,81,'Korion leuna'],['r',90,379,102,'Amniosa'],['l',156,265,157,'Enbrioia'],['r',177,346,154,'Amnios-|barrunbea'],['r',242,386,233,'Zilbor-hestea'],['l',283,202,291,'Korion|hostotsua'],['r',323,389,328,'Biloxkak'],['l',380,242,372,'Dezidua basala'],['r',385,352,336,'Amaren odola']],
  },
  16: {
    title: 'Bi hodi pare, bi bide',
    caption: 'Bi sexuetan hasieran agertzen diren hodiak. Urdinez, gizonezkoaren eratorri nagusiak. Arrosaz, emakumearenak.',
    legend: [[blue,'Wolff'],[rose,'Müller'],[gold,'Hodixka mesonefrikoak']],
    picture: <g strokeLinecap="round" strokeLinejoin="round">
      {[0,1].map(n=><g key={n} transform={n ? 'translate(600 0) scale(-1 1)' : undefined}>
        <ellipse cx="198" cy="111" rx="33" ry="57" fill={sand} stroke="#b48146" strokeWidth="2"/>
        <path d="M215 79L245 76M222 99L245 98M220 119H245M213 140H245" stroke={gold} strokeWidth="7"/>
        <path d="M247 35Q232 127 252 204T280 315Q298 338 291 368" fill="none" stroke={blue} strokeWidth="14"/>
        <path d="M176 34C128 90 164 192 219 218Q286 251 294 278L294 383" stroke="#fff" fill="none" strokeWidth="21"/>
        <path d="M176 34C128 90 164 192 219 218Q286 251 294 278L294 383" stroke={rose} fill="none" strokeWidth="13"/>
        <path d="M155 30L187 49L196 19Z" fill={rose}/>
        <path d="M252 282Q223 282 235 311Q247 330 274 314Z" fill={blue}/>
      </g>)}
      <path d="M291 263Q300 273 309 263L313 379H286Z" fill="#de969b"/>
    </g>,
    labels: [['l',56,166,54,'Müller hodia'],['r',62,354,56,'Wolff hodia'],['l',127,192,109,'Gonada'],['r',137,363,118,'Hodixka|mesonefrikoak'],['l',214,200,209,'Utero-hodia'],['r',221,345,210,'Deferentea'],['l',301,246,299,'Semen-xixkua'],['r',303,303,300,'Bat-egitea'],['l',375,299,363,'Uteroa eta|umetoki-lepoa']],
  },
  17: {
    title: 'Faringe-arkuak · alboko ikuspegia',
    caption: 'Goitik behera, lotu arku bakoitza bere nerbioarekin. IV. eta VI. arkuak X. nerbioaren adar banarekin lotzen dira.',
    legend: [[mint,'I eta II'],[gold,'III'],[blue,'IV eta VI'],[rose,'Nerbioak']],
    picture: <g strokeWidth="2" strokeLinejoin="round">
      <path d="M392 387Q318 416 229 372Q201 342 206 289Q126 219 159 130C181 -17 405 -5 430 129Q448 218 400 267Z" fill="#f1eee8" stroke="#d4cbc1"/>
      <ellipse cx="233" cy="91" rx="22" ry="20" fill="#fff" stroke="#9eaaa9"/>
      <circle cx="229" cy="92" r="11" fill={ink}/>
      <path d="M172 125L258 130L190 170L148 166Z" fill="white"/>
      <path d="M175 114Q273 82 323 137Q349 186 316 186Q269 218 182 187Q155 168 208 158L262 144Q195 151 175 114Z" fill={mint} stroke={dark}/>
      <path d="M331 169Q375 160 357 203Q330 253 221 239L193 202Q257 222 331 169Z" fill="#a0d4b8" stroke={dark}/>
      <path d="M361 204Q401 208 364 246Q333 282 237 276L219 249Q305 270 361 204Z" fill={gold} stroke="#bb8036"/>
      <path d="M375 251Q406 266 369 289Q338 315 252 315L239 286Q325 293 375 251Z" fill={blue} stroke={ink}/>
      <path d="M372 300Q393 324 355 338Q318 356 267 351L253 326Q325 323 372 300Z" fill="#abc7e1" stroke={ink}/>
      <path d="M330 55Q351 122 292 160M362 77Q381 185 308 212M385 104Q401 224 329 254M404 133Q439 273 323 292M412 241Q417 322 327 332" fill="none" stroke={rose} strokeWidth="5" strokeLinecap="round"/>
    </g>,
    labels: [['l',152,268,175,'I · baraila'],['r',110,335,116,'V · trigeminoa'],['l',220,261,223,'II · mimika'],['r',176,357,170,'VII · aurpegikoa'],['l',265,286,263,'III · estilo-|faringeoa'],['r',229,374,223,'IX · gloso-|faringeoa'],['l',311,285,301,'IV · kriko-|tiroideoa'],['r',291,375,276,'X · goiko|laringeoa'],['l',368,298,337,'VI · laringea'],['r',351,391,304,'X · laringeo|atzekaria']],
  },
  20: {
    title: 'Hiru xixkutik bostera',
    caption: 'Telentzefaloak eta dientzefaloak jatorri primario bera dute. Metentzefaloak eta mielentzefaloak ere bai.',
    legend: [[mint,'Prosentzefaloa'],[gold,'Mesentzefaloa'],[blue,'Erronbentzefaloa']],
    picture: <g strokeWidth="2.5" strokeLinejoin="round">
      <path d="M348 235Q316 263 334 304L396 398L420 384L399 277L406 243Z" fill="#c6def2" stroke={ink}/>
      <path d="M319 156Q387 125 415 172C474 239 380 280 339 255Q307 229 319 156Z" fill={blue} stroke={ink}/>
      <path d="M267 96C287 9 382 29 394 104Q401 151 367 170Q324 197 285 160Z" fill={gold} stroke="#bd7730"/>
      <path d="M184 177Q210 93 258 100Q310 111 307 176Q323 230 268 265L253 297L242 261Q198 247 184 177Z" fill={mint} stroke={dark}/>
      <path d="M180 104Q237 96 249 162C279 226 218 266 176 242C110 214 136 120 180 104Z" fill="#b9dcc3" stroke={dark}/>
      <path d="M194 183Q218 159 242 174L276 193Q273 131 315 106Q341 91 352 134L367 168Q399 197 365 227Q345 263 368 310L407 389" fill="none" stroke="#fff" strokeWidth="10" strokeLinecap="round"/>
      <path d="M255 280L250 313Q235 342 269 340Q280 328 266 316L269 282Z" fill={mint} stroke={dark}/>
      <path d="M225 364V340Q221 307 242 306Q252 308 248 321Q255 344 275 340Q286 365 250 368Z" fill={rose} stroke="#97464c"/>
    </g>,
    labels: [['l',75,188,144,'Telentzefaloa'],['r',69,331,82,'Mesentzefaloa'],['l',242,269,232,'Dientzefaloa'],['r',183,394,206,'Metentzefaloa'],['r',312,373,312,'Mielentzefaloa'],['l',299,260,307,'Infundibulua'],['l',365,236,348,'Rathkeren|poltsa'],['r',392,406,384,'Orno-muina']],
  },
};
