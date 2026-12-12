import type { ExamDrawing } from './ExamDrawings';

const mint = '#69c5aa', pine = '#216f60', amber = '#f6bd57', ochre = '#a66a1d';
const blue = '#82b8e4', navy = '#315f8b', coral = '#df8187', wine = '#a34a55';
const ivory = '#fffdf7';

// Hodiaren ertzak eta argia ibilbide beretik marrazten dira.
function Tube({ d, width, tint, edge }: { d: string; width: number; tint: string; edge: string }) {
  return <g fill="none">
    <path d={d} stroke={edge} strokeWidth={width + 4}/>
    <path d={d} stroke={tint} strokeWidth={width}/>
    <path d={d} stroke="white" opacity=".53" strokeWidth={width * .34}/>
  </g>;
}

// w15/1.3, hautaketa-15-1. Kapilar-bola eta kapsula bereizita.
const nephron: ExamDrawing = {
  title: 'Metanefrosa · bi jatorri, elkargune bat',
  caption: 'Jarraitu nefronari Bowmannen kapsulatik Henleren lakioraino. Urrutiko hodixka hodi biltzaileari lotzen zaion tokian aldatzen da epitelioaren jatorria.',
  legend: [[mint,'Blastema metanefrikoa'],[blue,'Ureter-kimua'],[coral,'Odol-hodiak']],
  picture: <g strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
    <Tube d="M398 67V396M398 110Q414 81 440 72M398 244Q421 224 440 203" width={26} tint={blue} edge={navy}/>
    <Tube d="M231 133C272 164 229 196 203 171C176 145 143 191 172 215C196 235 215 198 235 226Q245 238 245 264V363Q245 395 275 395Q305 395 305 363V194C305 163 266 167 274 137C280 111 314 130 315 102C316 83 283 91 284 63C285 30 339 33 341 69C342 94 369 90 370 113Q370 136 398 150"
      width={19} tint={mint} edge={pine}/>
    <path d="M398 134V169" stroke={blue} strokeWidth="26" strokeLinecap="butt"/>
    <path d="M398 132V171" stroke="#c4def2" strokeWidth="9" strokeLinecap="butt"/>
    <path d="M384 129V155" stroke={navy} strokeDasharray="3 4"/>
    <path d="M172 70C196 14 279 43 269 105C266 125 253 136 239 141Q194 162 169 111L184 105Q211 136 235 116Q261 83 230 68Q209 57 185 78Z"
      fill={mint} stroke={pine}/>
    <path d="M180 78C198 40 256 50 256 94C256 134 202 149 180 104Q186 85 180 78Z" fill="#e1f6ee"/>
    <g fill="none" stroke={wine}>
      <path d="M147 73Q163 73 195 88M147 106L195 99" strokeWidth="11"/>
      <path d="M147 73Q163 73 195 88M147 106L195 99" stroke={coral} strokeWidth="7"/>
      <Tube d="M189 86C181 58 234 58 225 90C218 114 185 101 205 78C221 58 253 86 237 106C218 130 178 107 195 94C212 79 232 105 209 112Q193 117 189 99"
        width={7} tint={coral} edge={wine}/>
    </g>
    <path d="M240 290L245 299L250 290M300 298L305 289L310 298M391 328L398 339L405 328" strokeWidth="3" stroke={navy} fill="none"/>
  </g>,
  labels: [
    ['l',34,218,49,'Bowmannen|kapsula'],['l',127,212,90,'Glomerulua'],
    ['l',218,185,219,'Hurbileko|hodixka'],['l',379,274,395,'Henleren|lakioa'],
    ['r',32,327,49,'Urrutiko|hodixka'],['r',149,384,145,'Elkargunea'],
    ['r',275,398,275,'Hodi|biltzailea'],
  ],
};

// w19/4–5, hautaketa-15-14. Ebakiaren goialdea dortsala da.
const spinalCord: ExamDrawing = {
  title: 'Orno-muina · zeharkako ebakia',
  caption: 'Atzeko sustraitik sartzen da informazio sentsitiboa. Lehen neuronaren gorputza gandor neuraletik datorren gongoilean dago. Axoi motorrak aurreko sustraitik ateratzen dira.',
  legend: [[blue,'Hegal-plaka'],[coral,'Oinalde-plaka'],[amber,'Gongoil espinala'],[mint,'Geruza marginala']],
  picture: <g strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
    <path d="M265 70C201 47 157 124 163 204C130 294 196 396 265 359C334 396 400 294 367 204C373 124 329 47 265 70Z"
      fill="#bce9d9" stroke={pine}/>
    {[false,true].map(right=><g key={String(right)} transform={right?'translate(530 0) scale(-1 1)':undefined}>
      <path d="M252 92C207 71 178 142 193 194Q199 210 235 210L253 205Z" fill={blue} stroke={navy}/>
      <path d="M235 210C185 195 170 266 192 306Q214 349 253 330V217Z" fill={coral} stroke={wine}/>
      <path d="M183 145Q167 193 180 211Q158 260 184 309" fill="none" stroke={mint} strokeWidth="6"/>
      {[[210,143],[231,119],[226,181],[213,166],[234,153],[201,274],[225,288],[231,312],[216,236]].map(([x,y])=>
        <circle key={y} cx={x} cy={y} r="5" stroke={y<210?navy:wine} fill={y<210?'#d9edfb':'#ffceca'}/>)}
    </g>)}
    <path d="M251 92Q265 75 279 92L279 196L296 210L279 224V330Q265 350 251 330V224L234 210L251 196Z"
      fill="#eee7f6" stroke="#796b98"/>
    <path d="M258 102Q265 91 272 102V201L284 210L272 219V322Q265 333 258 322V219L246 210L258 201Z"
      fill="white" stroke="#796b98"/>
    <path d="M304 144C342 145 357 90 398 99Q431 105 440 165L448 222" fill="none" stroke={navy} strokeWidth="10"/>
    <ellipse cx="402" cy="106" rx="33" ry="23" transform="rotate(32 402 106)" fill={amber} stroke={ochre}/>
    <path d="M367 105Q398 90 427 127M394 101L401 110" stroke={navy} strokeWidth="4" fill="none"/>
    <circle cx="405" cy="114" r="9" fill="#fff1cd" stroke={ochre}/>
    <circle cx="405" cy="114" r="3" fill={ochre}/>
    <path d="M349 128L338 129L341 118" fill="none" stroke="white" strokeWidth="3"/>
    <path d="M312 266C356 310 395 337 421 283Q433 258 439 223" fill="none" stroke={wine} strokeWidth="9"/>
    <path d="M395 294L404 300L399 310" fill="none" stroke="white" strokeWidth="3"/>
    <path d="M306 254L293 245M301 265L290 273M319 258L331 248" fill="none" stroke={wine} strokeWidth="4"/>
    <circle cx="311" cy="264" r="12" fill="#ffceca" stroke={wine}/>
    <circle cx="311" cy="264" r="4" fill={wine}/>
    <path d="M444 222L452 246" fill="none" stroke="#806c8b" strokeWidth="17"/>
  </g>,
  labels: [
    ['l',32,265,76,'Sabai-plaka'],['l',114,217,129,'Hegal-plaka'],
    ['l',205,245,210,'Ildo|mugatzailea'],['l',271,218,266,'Oinalde-|plaka'],
    ['l',343,195,334,'Geruza|marginala'],['l',402,265,352,'Zoru-plaka'],
    ['r',32,342,126,'Atzeko|sustraia'],['r',106,399,104,'Gongoil|espinala'],
    ['r',173,265,167,'Hodi zentrala'],['r',245,312,263,'Neurona|motorra'],
    ['r',322,371,304,'Aurreko|sustraia'],['r',393,313,319,'Mantua'],
  ],
};

// w23/2.1, hautaketa-15-11 eta 12. Bi hodi bertikalek adar komuna dute.
const labyrinth: ExamDrawing = {
  title: 'Xixku otikotik mintzezko labirintora',
  caption: 'Goiko ezkerreko xixkuan, alde dortsalak utrikulua eta hiru hodi erdizirkularrak ematen ditu. Alde bentraletik sakulua sortzen da eta handik koklea-hodia kiribiltzen da.',
  legend: [[mint,'Utrikulu-atala'],[amber,'Sakulu-atala'],[blue,'Endolinfa-hodia eta zakua']],
  picture: <g strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
    <path d="M194 76Q179 42 204 21Q217 14 216 29Q202 50 207 72Z" fill={blue} stroke={navy}/>
    <path d="M164 78C148 31 208 32 213 73L210 84L188 91Z" fill={mint} stroke={pine}/>
    <path d="M164 78Q183 84 210 84C222 121 173 136 164 78Z" fill={amber} stroke={ochre}/>
    <path d="M206 115L225 134M211 134H225V120" stroke="#718884" strokeWidth="3" fill="none"/>
    <Tube d="M312 236C367 224 366 169 377 119L395 52" width={10} tint={blue} edge={navy}/>
    <path d="M390 62Q389 46 402 21C412 5 433 18 419 37L401 65Z" fill={blue} stroke={navy}/>
    <Tube d="M263 197C223 150 232 46 281 40C326 33 332 102 312 153V185M312 153C338 78 410 62 435 122C453 173 402 218 340 207"
      width={15} tint={mint} edge={pine}/>
    <Tube d="M331 190C284 149 180 158 171 207C162 250 231 255 274 219" width={15} tint={mint} edge={pine}/>
    {[[257,185,155],[256,230,60],[365,207,80]].map(([x,y,a])=>
      <ellipse key={x} cx={x} cy={y} rx="13" ry="20" transform={`rotate(${a} ${x} ${y})`} stroke={pine} fill={mint}/>)}
    <path d="M304 216Q316 256 298 269" stroke={navy} strokeWidth="14" fill="none"/>
    <path d="M304 216Q316 256 298 269" stroke={blue} strokeWidth="10" fill="none"/>
    <path d="M254 206C248 178 295 177 320 182C353 186 365 220 324 225C299 229 263 232 254 206Z" fill={mint} stroke={pine}/>
    <path d="M270 199Q281 189 311 193" fill="none" stroke="#d7f3e7" strokeWidth="5"/>
    <g transform="translate(0 34) scale(1 .88)">
      <Tube d="M292 284C275 297 236 300 228 341C214 417 361 449 405 366C442 300 340 265 289 313C240 361 325 407 364 365C393 334 336 304 311 335C292 358 337 370 343 348"
        width={18} tint={amber} edge={ochre}/>
    </g>
    <path d="M275 282C268 255 297 243 314 258C340 282 297 312 275 282Z" fill={amber} stroke={ochre}/>
    <path d="M283 274Q289 261 301 265" fill="none" stroke="#fff1cd" strokeWidth="5"/>
  </g>,
  labels: [
    ['l',47,187,63,'Alde dortsala'],['l',115,190,101,'Alde bentrala'],
    ['l',184,195,181,'Alboko hodia'],['l',246,255,231,'Anpulua'],
    ['l',298,294,276,'Sakulua'],['l',395,256,380,'Koklea-hodia'],
    ['r',32,408,31,'Endolinfa-|zakua'],['r',93,415,95,'Atzeko hodia'],
    ['r',143,313,160,'Hodi komuna'],['r',203,316,205,'Utrikulua'],
    ['r',263,310,240,'Hodi utrikulu-|sakularra'],
  ],
};

// w24/2–3 eta 6, hautaketa-15-10. Behean, ikusmen-txortenaren ebakia.
const eye: ExamDrawing = {
  title: 'Ikusmen-kopa eta kristalinoaren xixkua',
  caption: 'Kristalinoaren xixkua azaleko ektodermotik askatzen da. Koparen kanpoko geruzak epitelio pigmentatua ematen du eta barnekoak erretina neurala. Behean, txortenaren ebakian, arteria hialoidea ildoan dago.',
  legend: [[blue,'Azaleko ektodermoa'],[amber,'Neuroektodermoa'],[coral,'Arteria hialoidea']],
  picture: <g strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
    <path d="M408 20Q464 145 411 269" stroke={navy} strokeWidth="12" fill="none"/>
    <path d="M408 20Q464 145 411 269" stroke={blue} strokeWidth="8" fill="none"/>
    <path d="M149 196L194 170C171 53 294 5 365 51C402 76 379 97 355 78C287 36 208 111 231 177L153 230Z"
      fill={amber} stroke={ochre}/>
    <path d="M151 213L208 178C188 87 289 26 359 70C398 94 382 112 353 101C275 73 236 156 275 207Q298 244 354 211C387 193 390 229 358 246Q291 280 235 220L151 257Z"
      fill={amber} stroke={ochre}/>
    <path d="M151 253L234 219Q296 290 371 236Q376 259 320 272Q252 286 225 238L151 268Z" fill="#b87736" stroke={ochre}/>
    <path d="M149 196L194 170C171 53 294 5 365 51Q382 60 382 76Q288 12 226 91Q192 132 207 179L150 211Z" fill="#b87736" stroke={ochre}/>
    <path d="M170 214L213 189C190 95 289 33 359 74M171 251L236 222Q297 282 359 243" stroke={ivory} strokeWidth="4" fill="none"/>
    <path d="M152 240L245 194Q271 182 314 166M290 174Q304 160 311 143M281 180Q297 187 317 182"
      stroke={wine} strokeWidth="7" fill="none"/>
    <path d="M152 240L245 194Q271 182 314 166" stroke={coral} strokeWidth="3.5" fill="none"/>
    <ellipse cx="357" cy="155" rx="45" ry="51" fill={blue} stroke={navy}/>
    <ellipse cx="360" cy="155" rx="30" ry="37" fill="#ebf6ff" stroke={navy}/>
    <path d="M341 155Q343 135 360 131" stroke="white" strokeWidth="6" fill="none"/>
    <path d="M167 179L209 268L247 309" fill="none" stroke="#738483" strokeDasharray="4 6"/>
    <path d="M273 409C189 376 235 268 312 288C370 302 385 382 327 409Q313 408 323 394C359 329 242 327 279 394Q287 407 273 409Z"
      fill={amber} stroke={ochre}/>
    <path d="M267 405C195 367 239 274 311 289C372 303 383 379 329 408L334 392C373 350 334 288 277 307C233 321 241 373 267 388Z"
      fill="#b87736" stroke={ochre}/>
    <path d="M265 387C233 350 262 309 299 309C342 309 359 359 335 386" fill="none" stroke={ivory} strokeWidth="3"/>
    <circle cx="300" cy="374" r="15" fill={coral} stroke={wine}/>
    <circle cx="300" cy="374" r="8" fill="#fff1f0"/>
  </g>,
  labels: [
    ['l',40,268,48,'Kanpoko|geruza'],['l',121,239,130,'Barneko|geruza'],
    ['l',227,199,204,'Ikusmen-|txortena'],['l',379,290,373,'Arteria|hialoidea'],
    ['r',62,426,73,'Azaleko|ektodermoa'],['r',155,376,155,'Kristalino-|xixkua'],
    ['r',258,351,231,'Ikusmen-kopa'],['r',403,301,399,'Ildo koroidea'],
  ],
};

// w12/2.4, 7-10. Aurretik ikusita, fetuaren eskuina irudiaren ezkerrean dago.
const recurrentNerves: ExamDrawing = {
  title: 'Nerbio laringeo atzekariak · fetua aurretik',
  caption: 'Irudiaren ezkerrean, eskuineko nerbioak subklabioaren hasiera inguratzen du. Ezkerrekoa beherago jaisten da, aortaren makoaren azpitik, hodi arteriosoaren ondotik. Hodia lotailu bihurtuko da jaio ondoren.',
  legend: [[amber,'Bagoa eta haren adarrak'],[coral,'Aorta eta adarrak'],[blue,'Birika-arteriak'],[mint,'Hodi arteriosoa']],
  picture: <g strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
    <path d="M253 42Q275 53 300 42L294 92H259Z" fill="#e1e9e9" stroke="#96a9a9"/>
    {[106,123,140,157,174,191,208,225,242,259,276].map(y=>
      <rect key={y} x="261" y={y-10} width="32" height="15" rx="5" fill="#edf2f2" stroke="#b6c8c8"/>)}
    <Tube d="M198 153Q225 181 246 154L254 86M384 261C347 275 335 271 333 239L306 88" width={7} tint={amber} edge={ochre}/>
    <Tube d="M313 385Q285 309 326 296Q375 279 442 301M321 297Q261 280 164 303" width={26} tint={blue} edge={navy}/>
    <Tube d="M242 224Q241 178 219 130L213 54M213 54L218 21M213 54L193 25M219 130Q201 107 151 126"
      width={19} tint={coral} edge={wine}/>
    <Tube d="M312 191L325 56M325 56L321 21M325 56L346 28M357 200Q376 129 441 126"
      width={19} tint={coral} edge={wine}/>
    <Tube d="M219 391C221 285 209 200 309 192C416 185 398 291 396 401" width={39} tint={coral} edge={wine}/>
    <Tube d="M344 286L375 235" width={17} tint={mint} edge={pine}/>
    <Tube d="M170 33Q177 155 182 229M174 103Q172 144 202 156M385 34Q369 145 409 242L426 364M392 196Q414 245 390 260Q376 266 364 266"
      width={7} tint={amber} edge={ochre}/>
    <path d="M246 98L255 75L261 99ZM301 99L305 75L316 97Z" fill={ochre}/>
    <ellipse cx="219" cy="391" rx="20" ry="7" stroke={wine} fill="#ffc5c1"/>
    <ellipse cx="396" cy="401" rx="20" ry="7" stroke={wine} fill="#ffc5c1"/>
    <ellipse cx="313" cy="385" rx="13" ry="5" transform="rotate(-16 313 385)" stroke={navy} fill="#c6def9"/>
  </g>,
  labels: [
    ['l',52,172,54,'Nerbio bagoa'],['l',109,192,116,'Eskuineko|subklabioa'],
    ['l',176,214,162,'Eskuineko|atzekaria'],['l',229,236,190,'Enbor brakio-|zefalikoa'],
    ['l',361,220,350,'Goranzko|aorta'],['r',53,323,78,'Karotida|komuna'],
    ['r',122,417,130,'Ezkerreko|subklabioa'],['r',176,331,191,'Aortaren|makoa'],
    ['r',227,363,256,'Hodi|arteriosoa'],['r',270,386,261,'Ezkerreko|atzekaria'],
    ['r',319,437,300,'Ezkerreko|birika-arteria'],['r',389,396,377,'Beheranzko|aorta'],
  ],
};

function Cells({ y, count, h, tint, edge }: { y: number; count: number; h: number; tint: string; edge: string }) {
  return <g transform={`translate(${300 - count * 10} ${y})`} strokeWidth="1.5">
    {Array.from({ length: count }, (_, i) => <g key={i} transform={`translate(${i * 20} 0)`}>
      <rect width="20" height={h} rx="6" fill={tint} stroke={edge}/>
      <ellipse cx="10" cy={h * .52} rx="3.5" ry={h * .18} fill={edge}/>
    </g>)}
  </g>;
}

// w2/2, astea-2-1. 9. egunean lakuek ez dute oraindik amaren odolik.
const implantation: ExamDrawing = {
  title: 'Habiaratzea · 9. eguna',
  caption: 'Epiblastoa amnios-barrunbearen zoruan dago. Hipoblastoak eta Heuserren mintzak hasierako bitelo-zakua mugatzen dute. Kanpoan, lakuak sinzitiotrofoblastoan irekitzen dira.',
  legend: [[blue,'Epiblastoa'],[amber,'Hipoblastoa eta haren eratorriak'],[mint,'Trofoblastoa']],
  picture: <g strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
    <path d="M146 23H454V349Q300 438 146 349Z" fill="#fff1ed"/>
    <path d="M147 349Q197 385 270 389M330 389Q403 385 453 349" fill="none" stroke="#d8999a" strokeWidth="18"/>
    <path d="M147 349Q197 385 270 389M330 389Q403 385 453 349" fill="none" stroke="#ffe0d8" strokeWidth="13" strokeDasharray="7 5"/>
    <path d="M267 385Q285 372 299 382Q314 372 334 389L321 403Q295 394 272 402Z" fill="#cfa8a7" stroke="#aa7877"/>
    <path d="M218 350C153 323 170 271 151 242Q130 204 158 171Q147 101 194 104Q190 59 241 71C257 25 297 56 322 42Q355 28 373 69Q415 52 423 116Q462 136 441 179C470 222 437 237 436 275Q426 344 359 365Q291 397 218 350Z" fill={pine} stroke="#19554b"/>
    <path d="M166 201Q154 174 181 152L185 130Q214 126 197 147Q176 167 166 201ZM206 110Q222 79 246 94Q236 108 220 102ZM251 76Q271 58 298 74L325 60Q354 56 350 82L327 74L298 87Q280 73 251 76ZM373 91Q403 80 405 119L421 131Q411 142 395 128L389 106ZM423 157Q441 183 430 214L419 205Z"
      fill={ivory}/>
    {[[184,117],[160,222],[173,253],[213,86],[235,115],[265,92],[314,56],[368,79],[394,141],[415,158],[432,236],[411,289],[406,100]].map(([x,y])=>
      <ellipse key={x} cx={x} cy={y} rx="5" ry="3" fill={mint}/>)}
    <ellipse cx="300" cy="234" rx="123" ry="134" fill={mint} stroke={pine}/>
    {Array.from({ length: 32 }, (_, i) => {
      const a = i * Math.PI / 16;
      return <g key={i} transform={`translate(300 234) scale(1 1.09) rotate(${i * 11.25})`}>
        <rect x="-12" y="-127" width="24" height="24" rx="7" stroke={pine} fill={mint} strokeWidth="1.4"/>
        <circle cy="-115" cx={Math.sin(a)*2} r="4" fill={pine}/>
      </g>;
    })}
    <path d="M241 181Q300 148 359 181Q395 200 397 242C394 385 202 379 203 238Q205 200 241 181Z" fill="#fff5db" stroke={amber} strokeWidth="9"/>
    <path d="M240 169C233 113 368 113 360 169Z" fill="#f1f8ff" stroke={navy} strokeWidth="5"/>
    <Cells y={165} count={6} h={34} tint={blue} edge={navy}/>
    <Cells y={199} count={6} h={18} tint={amber} edge={ochre}/>
  </g>,
  labels: [
    ['l',46,207,80,'Sinzitio-|trofoblastoa'],['l',115,228,139,'Zito-|trofoblastoa'],
    ['l',183,262,182,'Epiblastoa'],['l',252,202,256,'Heuserren|mintza'],
    ['l',365,184,370,'Umetokiko|epitelioa'],['r',56,323,70,'Lakua'],
    ['r',137,300,149,'Amnios-|barrunbea'],['r',211,338,207,'Hipoblastoa'],
    ['r',293,313,282,'Hasierako|bitelo-zakua'],['r',397,312,390,'Fibrinazko|koagulua'],
  ],
};

// w3/1, astea-3-1 eta astea-3-2. Kolore bera mantentzeak hipoblastoa
// endodermoarekin nahas dezakeenez, ordezkapena bi koloretan ageri da.
const gastrulation: ExamDrawing = {
  title: 'Gastrulazioa · bi orritik hirura',
  caption: 'Hiru orriak epiblastotik datoz. Ildotik sartzen diren lehen zelulek hipoblastoa ordezkatzen dute. Hurrengoak bi geruzen artean geratzen dira. Gainazalekoek ektodermoa eratzen dute.',
  legend: [[blue,'Epiblastoa eta ektodermoa'],[amber,'Hipoblastoa'],[coral,'Mesodermoa'],[mint,'Endodermoa']],
  picture: <g strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
    <path d="M180 63Q300 -24 420 63" fill="#edf6ff" stroke={navy} strokeWidth="4"/>
    <Cells y={59} count={12} h={34} tint={blue} edge={navy}/>
    <Cells y={93} count={12} h={19} tint={amber} edge={ochre}/>
    <path d="M300 122V145M292 137L300 145L308 137M300 284V307M292 299L300 307L308 299"
      stroke="#6b7979" fill="none" strokeWidth="3"/>
    {[false,true].map(right=><g key={String(right)} transform={right?'translate(600 0) scale(-1 1)':undefined}>
      <g transform="translate(-80 0)"><Cells y={174} count={5} h={34} tint={blue} edge={navy}/></g>
      <path d="M270 176C290 171 288 194 298 197L288 220L271 205Z" fill={blue} stroke={navy}/>
      <ellipse cx="281" cy="196" rx="4" ry="6" transform="rotate(-23 281 196)" fill={navy}/>
      <path d="M202 158H259M251 151L259 158L251 165" fill="none" stroke={navy} strokeWidth="3"/>
      {[[265,225,-35],[230,232,4],[195,227,15]].map(([x,y,a])=>
        <g key={x} transform={`translate(${x} ${y}) rotate(${a})`}>
          <ellipse rx="14" ry="9" stroke={wine} fill={coral}/>
          <circle r="3" fill={wine}/>
        </g>)}
      <g transform="translate(-100 0)"><Cells y={252} count={4} h={19} tint={amber} edge={ochre}/></g>
      <path d="M258 219L237 218L243 212M237 218L243 224" fill="none" stroke={wine} strokeWidth="2.5"/>
    </g>)}
    <path d="M300 203V242M292 234L300 242L308 234" stroke={pine} fill="none" strokeWidth="3"/>
    <Cells y={252} count={6} h={19} tint={mint} edge={pine}/>
    <Cells y={320} count={14} h={32} tint={blue} edge={navy}/>
    {Array.from({length:10},(_,i)=><g key={i} transform={`translate(${174+i*28} ${i%2?370:366})`}>
      <ellipse rx="13" ry="10" fill={coral} stroke={wine}/>
      <circle r="3.5" fill={wine}/>
    </g>)}
    <Cells y={386} count={14} h={22} tint={mint} edge={pine}/>
  </g>,
  labels: [
    ['l',41,225,74,'Epiblastoa'],['r',64,313,41,'Amnios-|barrunbea'],
    ['r',116,359,103,'Hipoblastoa'],['l',171,299,188,'Ildo primitiboa'],
    ['r',218,371,231,'Zelula|migratzaileak'],['l',265,286,261,'Behin betiko|endodermoa'],
    ['l',337,225,336,'Ektodermoa'],['r',366,398,368,'Mesodermoa'],['l',400,222,395,'Endodermoa'],
  ],
};

// w1/4.3–4.5, astea-1-16 eta astea-1-18.
const blastocyst: ExamDrawing = {
  title: 'Morula eta 6. eguneko blastozistoa',
  caption: 'Goiko morula trinkoa da. Beheko blastozistoan, blastozelea ireki da eta mintz peluzidoa galdu da. Enbrioblastoa dagoen poloa endometrioari itsasten zaio.',
  legend: [[amber,'Mintz peluzidoa'],[blue,'Enbrioblastoa'],[mint,'Trofoblastoa'],[coral,'Endometrioa']],
  picture: <g strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
    <circle cx="300" cy="89" r="73" fill="#fff3de" stroke={amber} strokeWidth="10"/>
    {[[280,43],[308,42],[335,56],[257,67],[286,70],[313,72],[345,86],[253,97],[277,99],[304,96],[327,112],[266,121],[291,129],[314,137],[300,111],[289,88],[318,92]].map(([x,y])=>
      <g key={x+'-'+y}><circle cx={x} cy={y} r="16" stroke="#7186ac" fill="#ceddf3"/><circle cx={x} cy={y} r="5" fill={navy}/></g>)}
    <path d="M300 177V200M290 190L300 200L310 190" fill="none" stroke="#6b7979" strokeWidth="3"/>
    <path d="M151 405Q299 367 449 405" fill="none" stroke={wine} strokeWidth="30"/>
    <path d="M151 405Q299 367 449 405" fill="none" stroke="#f4b4b1" strokeWidth="26" strokeDasharray="12 5" strokeLinecap="butt"/>
    <ellipse cx="300" cy="299" rx="122" ry="80" fill="#edf7ff" stroke={pine}/>
    {[[232,336],[258,350],[280,344],[302,350],[325,349],[350,340],[251,325],[279,317],[301,320],[327,325],[283,338],[310,336]].map(([x,y])=>
      <g key={x}><circle cx={x} cy={y} r="16" fill={blue} stroke={navy}/><circle cx={x} cy={y} r="5" fill={navy}/></g>)}
    {Array.from({ length: 28 }, (_, i) =>
      <g key={i} transform={`translate(300 299) scale(1 .65) rotate(${i * 360 / 28})`}>
        <rect x="-14" y="-132" width="28" height="24" rx="7" stroke={pine} fill={mint}/>
        <ellipse cy="-120" rx="4" ry="6" fill={pine}/>
      </g>)}
  </g>,
  labels: [
    ['l',48,233,59,'Mintz|peluzidoa'],['r',68,334,55,'Blastomeroa'],
    ['l',122,289,107,'Morula'],['r',255,405,260,'Trofoblastoa'],
    ['l',272,282,267,'Blastozelea'],['l',337,278,335,'Enbrioblastoa'],
    ['r',393,376,392,'Endometrioa'],
  ],
};

// w4/1, w10/1, astea-3-7 eta astea-3-8. Bi ebakiak aldi berekoak dira.
const folds: ExamDrawing = {
  title: 'Bi tolespen aldi berean',
  caption: 'Goiko zeharkako ebakian, somiten hazkundeak alboak hurbiltzen ditu. Beheko ebaki sagitalean, nerbio-sistema zentralaren luzetarako hazkundeak burua eta isatsa tolesten ditu.',
  legend: [[blue,'Nerbio-sistema zentrala'],[coral,'Somitak'],[amber,'Endodermoa']],
  picture: <g strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
    <path d="M281 115C212 136 193 111 226 64Q300 -9 374 64C407 111 388 136 319 115Z" fill="#fbe1dc" stroke={wine}/>
    <path d="M260 110Q300 75 340 110Q313 125 320 147Q353 199 300 202Q247 199 280 147Q287 125 260 110Z" fill="#fff4d8" stroke={amber} strokeWidth="6"/>
    <ellipse cx="300" cy="51" rx="17" ry="26" fill={blue} stroke={navy}/>
    <ellipse cx="300" cy="51" rx="5" ry="14" fill={ivory} stroke={navy}/>
    {[false,true].map(right=><g key={String(right)} transform={right?'translate(600 0) scale(-1 1)':undefined}>
      <path d="M231 75Q250 44 274 51L277 78Q248 101 231 75Z" fill={coral} stroke={wine}/>
      <path d="M218 47Q145 116 238 150M228 132L238 150L217 157" stroke={navy} strokeWidth="4" fill="none"/>
    </g>)}
    <path d="M153 224H447" stroke="#d4dfdc" strokeDasharray="5 6"/>
    <path d="M208 368C141 263 232 249 306 264C400 255 453 304 391 366Q362 345 322 363H280Q260 337 208 368Z" fill="#fbe1dc" stroke="#c8847d"/>
    <path d="M255 405Q281 368 269 344Q224 344 211 325Q256 304 305 319Q361 303 398 334Q380 345 337 343Q319 361 342 405"
      stroke={amber} strokeWidth="7" fill="#fff5df"/>
    <Tube d="M197 309C191 249 238 253 282 267C327 281 394 248 406 319" width={23} edge={navy} tint={blue}/>
    <ellipse cx="228" cy="359" rx="23" ry="14" transform="rotate(18 228 359)" stroke={wine} fill={coral}/>
    <path d="M170 294Q148 361 196 386M174 390L196 386L190 367M437 299Q455 361 408 386M414 365L408 386L429 390"
      stroke={navy} strokeWidth="4" fill="none"/>
  </g>,
  labels: [
    ['l',32,262,64,'Somita'],['r',31,310,47,'Hodi neurala'],
    ['l',166,210,137,'Alboko|tolespena'],['r',176,303,176,'Bitelo-zakua'],
    ['l',261,208,277,'Buru-|muturra'],['r',264,401,302,'Isats-|muturra'],
    ['l',325,237,325,'Aurreko|hestea'],['r',334,374,332,'Atzeko|hestea'],
    ['l',402,232,359,'Bihotz-hodia'],['r',403,301,381,'Bitelo-zakua'],
  ],
};

// w5/1, enbrioi-aroa-2. Goiko gorputz-adarra, hurbiletik urrutira.
const limb: ExamDrawing = {
  title: 'Goiko gorputz-adarraren hazkundea',
  caption: 'Hasikina 4. astearen amaiera aldera agertzen da. 42. egunean lehen ertzadurak bi zati bereizten ditu. 48. egun inguruan bigarrenak besoa eta besaurrea bereizten ditu.',
  legend: [[mint,'Hurbileko zatia'],[blue,'Tarteko zatia'],[amber,'Urrutiko zatia']],
  picture: <g strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
    {[65,205,355].map(y=><g key={y} transform={`translate(176 ${y})`}>
      <path d="M23 -50C-1 -35 -3 25 21 50L54 50Q26 0 56 -50Z" fill="#f4d8c6" stroke="#be8b6a"/>
      {y !== 355 && <path d="M86 63V81M78 73L86 81L94 73" fill="none" stroke="#6b7979" strokeWidth="3"/>}
    </g>)}
    <path d="M213 33C243 17 300 28 294 66Q292 103 212 99" fill="#f4d8c6" stroke="#be8b6a"/>
    <path d="M212 167Q250 151 299 173L324 184V222Q278 257 212 241" fill={mint} stroke={pine}/>
    <path d="M324 184Q380 142 407 173C442 219 399 256 361 238L324 222Z" fill={amber} stroke={ochre}/>
    <path d="M212 320Q250 306 287 338L280 375Q249 398 212 390" fill={mint} stroke={pine}/>
    <path d="M287 338Q319 317 356 341V378Q328 394 280 375Z" fill={blue} stroke={navy}/>
    <path d="M356 341C375 322 395 299 422 309Q459 321 451 366C447 408 394 414 356 378Z" fill={amber} stroke={ochre}/>
    {[[393,320],[419,322],[436,345],[432,370],[414,390]].map(([x,y])=>
      <path key={x} d={`M378 357L${x} ${y}`} stroke="#fff1cd" strokeWidth="7"/>)}
    <path d="M324 174V232M287 327L279 388M356 330V388" stroke="#695b4a" strokeDasharray="4 5"/>
  </g>,
  labels: [
    ['l',51,189,63,'Gorputz-|pareta'],['r',64,257,60,'Hasikina'],
    ['l',177,259,194,'Hurbileko|zatia'],['r',151,324,184,'Lehen|ertzadura'],
    ['r',238,392,214,'Urrutiko|zatia'],['l',301,285,340,'Bigarren|ertzadura'],
    ['l',356,247,353,'Besoa'],['l',403,319,368,'Besaurrea'],
    ['r',294,412,331,'Hatzetako|izpiak'],['r',403,390,386,'Eskua'],
  ],
};

// w7/2.2 eta 3.1, 5-3 eta 5-4. Beheko ebakian bizkarra goian dago.
const cavities: ExamDrawing = {
  title: 'Pleura-barrunbearen mugak',
  caption: 'Goian, mintz pleuroperikardikoek pleura eta perikardioa bereizten dituzte. Behean, diafragmaren atzealdeko mintz pleuroperitonealek peritoneorako bi pasabideak ixten dituzte.',
  legend: [[blue,'Pleura-barrunbea'],[mint,'Mintz pleuroperikardikoa'],[amber,'Mintz pleuroperitoneala']],
  picture: <g strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
    <path d="M167 111C175 9 249 18 300 27C351 18 425 9 433 111Q455 223 300 219Q145 223 167 111Z" fill="#fff5ec" stroke="#ad8770"/>
    <path d="M300 15V70L256 98M300 70L344 98" fill="none" stroke="#a2b3b0" strokeWidth="17"/>
    <path d="M300 15V70L256 98M300 70L344 98" fill="none" stroke="#edf2f2" strokeWidth="10"/>
    <path d="M300 78C228 83 234 198 300 202C366 198 372 83 300 78Z" fill="#ffdad5" stroke={wine}/>
    <path d="M302 113C269 87 234 143 312 184C364 136 329 86 302 113Z" fill={coral} stroke={wine}/>
    {[false,true].map(right=><g key={String(right)} transform={right?'translate(600 0) scale(-1 1)':undefined}>
      <path d="M269 67C218 -6 166 57 178 148Q187 197 265 191Q220 136 269 67Z" fill="#cbe7ff" stroke={navy}/>
      <path d="M243 83C219 28 186 74 193 142Q199 170 239 168Q216 126 243 83Z" fill={blue} stroke={navy}/>
      <path d="M272 70Q224 136 267 190" fill="none" stroke={pine} strokeWidth="10"/>
      <path d="M272 70Q224 136 267 190" fill="none" stroke={mint} strokeWidth="6"/>
      <path d="M218 82L214 116L203 132M214 116L225 131" fill="none" stroke="#e0f0ff" strokeWidth="4"/>
    </g>)}
    <path d="M153 236H447" stroke="#d4dfdc" strokeDasharray="5 6"/>
    <ellipse cx="300" cy="334" rx="144" ry="81" fill="#f3c4b8" stroke={wine}/>
    <ellipse cx="300" cy="334" rx="119" ry="64" fill="#faecdc" stroke="#c89d75"/>
    <path d="M190 358Q300 295 410 358C381 416 222 416 190 358Z" fill={coral} stroke={wine}/>
    {[false,true].map(right=><g key={String(right)} transform={right?'translate(600 0) scale(-1 1)':undefined}>
      <path d="M192 354Q171 299 246 278Q261 300 259 331Q225 333 192 354Z" fill={amber} stroke={ochre}/>
      <path d="M210 326Q217 305 239 298" fill="none" stroke="#ffe0a2" strokeWidth="6"/>
    </g>)}
    <ellipse cx="300" cy="278" rx="34" ry="22" fill="#e0e5e3" stroke="#879b99"/>
    <ellipse cx="300" cy="320" rx="22" ry="18" fill="#c7a8db" stroke="#75538c"/>
    <ellipse cx="300" cy="320" rx="11" ry="9" fill={ivory} stroke="#75538c"/>
  </g>,
  labels: [
    ['l',37,218,49,'Pleura-|barrunbea'],['r',41,299,39,'Trakea'],
    ['l',121,205,120,'Birika'],['r',106,349,112,'Mintz pleuro-|perikardikoa'],
    ['l',195,304,153,'Bihotza'],['r',199,326,177,'Perikardio-|barrunbea'],
    ['l',262,287,278,'Ornoa'],['r',274,432,315,'Gorputz-|pareta'],
    ['l',332,224,315,'Mintz pleuro-|peritoneala'],['r',336,300,321,'Hestegorria'],
    ['l',397,289,372,'Septum|transversuma'],
  ],
};

// w9/2.2.2, 2-3 eta 3-1. Sustraiak elkartu ondoren adarkatzen da nerbioa.
const myotome: ExamDrawing = {
  title: 'Nerbio espinalaren bi adarrak',
  caption: 'Bizkarra goian dago. Bi sustraiak elkartu ondoren, nerbio espinala bitan adarkatzen da. Atzeko adarra muskulu epaxialetara doa eta aurrekoa hipaxialetara.',
  legend: [[mint,'Muskulu epaxialak'],[coral,'Muskulu hipaxialak'],[amber,'Nerbioa eta adarrak']],
  picture: <g strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
    <path d="M300 22C136 20 123 241 178 337Q300 472 422 337C477 241 464 20 300 22Z" fill="#f9f2ea" stroke="#b8997c"/>
    <path d="M300 39L329 95L363 116L346 172L374 207H226L254 172L237 116L271 95Z" fill="#d5ddda" stroke="#778f89"/>
    <ellipse cx="300" cy="143" rx="46" ry="49" fill="#e9e9fa" stroke="#796b98"/>
    <path d="M300 143C277 147 272 100 264 122Q259 142 275 148C248 190 285 185 300 164C315 185 352 190 325 148Q341 142 336 122C328 100 323 147 300 143Z" fill="#9884b2" stroke="#735990"/>
    <circle cx="300" cy="153" r="5" fill={ivory}/>
    <ellipse cx="300" cy="222" rx="54" ry="42" fill="#d5ddda" stroke="#778f89"/>
    <ellipse cx="300" cy="222" rx="43" ry="32" fill="#eef3ef" stroke="#acbbb7"/>
    {[false,true].map(right=><g key={String(right)} transform={right?'translate(600 0) scale(-1 1)':undefined}>
      <path d="M192 112Q213 48 281 44Q272 92 218 123Z" fill={mint} stroke={pine}/>
      <path d="M204 107Q237 63 265 60M218 109Q237 80 258 72" fill="none" stroke="#b8ebd9" strokeWidth="4"/>
      <path d="M182 153C146 244 189 355 269 375L279 346C222 303 209 268 215 214Z" fill={coral} stroke={wine}/>
      <path d="M182 184Q158 292 258 358M193 190Q179 280 245 335" fill="none" stroke="#f9b4b1" strokeWidth="5"/>
      <Tube d="M266 131L232 144L214 170M267 165Q243 192 214 170L200 160" width={7} tint={amber} edge={ochre}/>
      <ellipse cx="237" cy="143" rx="14" ry="9" transform="rotate(-24 237 143)" fill={amber} stroke={ochre}/>
      <Tube d="M201 161Q193 124 228 85M201 161C175 183 180 250 212 292" width={8} tint={amber} edge={ochre}/>
      <path d="M214 105L238 101M185 216L202 232M195 256L179 244" fill="none" stroke={ochre} strokeWidth="4"/>
    </g>)}
  </g>,
  labels: [
    ['l',48,241,71,'Muskulu|epaxialak'],['r',58,302,119,'Orno-muina'],
    ['l',110,203,127,'Atzeko adarra'],['r',123,363,143,'Gongoil|espinala'],
    ['l',171,208,166,'Nerbio|espinala'],['r',199,355,177,'Aurreko|sustraia'],
    ['l',245,188,245,'Aurreko adarra'],['r',259,312,225,'Ornoaren|gorputza'],
    ['l',349,223,341,'Muskulu|hipaxialak'],
  ],
};

// w10/2 eta 3.1, 7-2 eta 7-3. Hodia tolestu aurretik, zainetatik arterietara.
const heartTube: ExamDrawing = {
  title: 'Bihotz-hodia · jarraitu odolari behetik gora',
  caption: 'Hasierako bentrikuluak ezkerreko bentrikuluaren zati trabekulatua ematen du. Bulboaren hurbileko zatiak eskuinekoa ematen du eta konoak bi irteera leunak eratzen ditu.',
  legend: [[amber,'Atal bulbarra'],[coral,'Bentrikulua'],[mint,'Aurikula'],[blue,'Zain-sinua']],
  picture: <g strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
    <Tube d="M296 57C231 58 258 26 185 29M304 57C369 58 342 26 415 29" width={18} tint={coral} edge={wine}/>
    <path d="M269 67Q235 41 300 37Q365 41 331 67Z" fill="#f3a5a2" stroke={wine}/>
    <path d="M269 67H331V105H269Z" fill="#ffe1a3" stroke={ochre}/>
    <path d="M269 105H331L347 146H253Z" fill={amber} stroke={ochre}/>
    <path d="M253 146H347Q390 192 337 212H263Q210 192 253 146Z" fill="#eb9d44" stroke={ochre}/>
    <path d="M263 212H337C409 231 372 297 337 289H263C228 297 191 231 263 212Z" fill={coral} stroke={wine}/>
    <path d="M263 289H337C403 275 395 353 336 354H264C205 353 197 275 263 289Z" fill={mint} stroke={pine}/>
    <path d="M264 354H336L380 339Q408 344 408 406H358V387Q300 406 242 387V406H192Q192 344 220 339Z" fill={blue} stroke={navy}/>
    <path d="M216 405Q212 362 242 370Q300 386 358 370Q388 362 384 405" stroke="#d4eafa" strokeWidth="12" fill="none"/>
    <path d="M300 376V52" stroke="white" opacity=".8" strokeWidth="21" fill="none"/>
    {[72,132,195,268,343].map(y=><path key={y} transform={`translate(300 ${y})`}
      d="M0 16V-11M-8 -3L0 -13L8 -3" stroke={navy} strokeWidth="3" fill="none"/>)}
    <path d="M207 395L217 384L227 395M373 395L383 384L393 395" fill="none" stroke={navy} strokeWidth="3"/>
    <path d="M201 66H187V209H201" fill="none" stroke={ochre} strokeWidth="3"/>
  </g>,
  labels: [
    ['l',28,224,33,'Arku aortikoa'],['r',29,317,49,'Arteria-zakua'],
    ['r',87,319,87,'Enbor|arteriosoa'],['l',138,187,138,'Atal bulbarra'],
    ['r',135,327,127,'Arteria-konoa'],['r',189,331,174,'Bulboaren|hurbileko|zatia'],
    ['l',248,248,249,'Hasierako|bentrikulua'],['r',322,344,319,'Hasierako|aurikula'],
    ['l',363,256,375,'Zain-sinua'],
  ],
};

// w13/2.2 eta 4.2, 7-12 eta 7-13. Toraxeko eta gibeleko bi xehetasun.
const fetalShunts: ExamDrawing = {
  title: 'Fetuaren bi hodi eta zilbor-zaina',
  caption: 'Jaio ondoren, hodi arteriosoa lotailu arterioso bihurtzen da eta hodi benosoa zain-lotailu. Ezkerreko zilbor-zainaren hondarra gibelaren lotailu biribila da.',
  legend: [[mint,'Hodi arteriosoa'],[amber,'Hodi benosoa'],[coral,'Ezkerreko zilbor-zaina']],
  picture: <g strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
    <Tube d="M227 163L227 113C227 40 352 21 382 102Q394 142 395 190" width={32} tint="#db9ac2" edge="#904870"/>
    <Tube d="M257 65L237 21M302 52V17M351 67L367 27" width={13} tint="#db9ac2" edge="#904870"/>
    <Tube d="M298 188V148Q307 127 342 136L441 145M301 150Q263 127 158 143" width={22} tint={blue} edge={navy}/>
    <Tube d="M328 134L374 90" width={16} tint={mint} edge={pine}/>
    <path d="M344 110H355V121" fill="none" stroke={pine} strokeWidth="3"/>
    <path d="M153 215H447" stroke="#d4dfdc" strokeDasharray="5 6"/>
    <path d="M157 311C178 230 261 253 315 264Q420 261 435 286Q416 353 321 348Q268 337 217 368C167 390 148 345 157 311Z"
      fill="#f1c7af" stroke="#b17452"/>
    <Tube d="M273 234V283M214 297Q240 272 274 282Q310 267 368 289" width={16} tint={blue} edge={navy}/>
    <Tube d="M213 409Q206 332 260 332L343 329M259 332L214 313M258 332L280 314M333 328L375 304" width={13} tint={blue} edge={navy}/>
    <Tube d="M368 408C363 354 337 332 310 331" width={20} tint={coral} edge={wine}/>
    <Tube d="M310 331L273 282" width={16} tint={amber} edge={ochre}/>
    <path d="M286 310L287 298L298 300M345 381L353 369L365 376" fill="none" stroke="#75412c" strokeWidth="3"/>
  </g>,
  labels: [
    ['l',47,267,59,'Aortaren|makoa'],['r',51,351,113,'Hodi|arteriosoa'],
    ['l',145,179,141,'Eskuineko|birika-arteria'],['r',127,430,144,'Ezkerreko|birika-arteria'],
    ['l',192,299,178,'Birika-|enborra'],['r',184,395,179,'Beheranzko|aorta'],
    ['l',242,273,245,'Beheko kaba|zaina'],['r',270,389,286,'Gibela'],
    ['l',309,293,308,'Hodi benosoa'],['l',397,214,386,'Porta zaina'],
    ['r',394,364,387,'Ezkerreko|zilbor-zaina'],
  ],
};

export const systemDrawings: Partial<Record<number, ExamDrawing>> = {
  1: blastocyst,
  2: implantation,
  3: gastrulation,
  4: folds,
  5: limb,
  7: cavities,
  9: myotome,
  10: heartTube,
  12: recurrentNerves,
  13: fetalShunts,
  15: nephron,
  19: spinalCord,
  21: labyrinth,
  22: eye,
};
