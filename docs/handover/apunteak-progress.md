# Progreso de «Apunte bisualak» (temas 11–22)

## Tema 11 (`id: 11` · Zirkulazio-sistema II: bihotzaren trenkaden sorrera)

### Planificación (etapa → frases → figuras → repaso)

| Etapa | Sección | Frases | Figuras | Repaso |
|---|---|---|---|---|
| `trenkadatze-mekanismoak` | 1 | `w11/1/p3/s1-s4`, `w11/1/p4/s1-s2`, `w11/1/p5/s1-s5`, `w11/1/p6/s1-s2` | `irudia-1.jpg` | `r-1` |
| `septum-primum` | 2.1 | `w11/2.1/p3/s1-s6`, `w11/2.1/p4/s1-s5` | `irudia-2.jpg`, `irudia-3.jpg` | `r-1` |
| `zulo-obala` | 2.2 | `w11/2.2/p3/s1-s6`, `w11/2.2/p4/s1-s2`, `w11/2.2/p5/s1`, `w11/2.2/p6/s1` | `irudia-4.jpg` | `r-1` |
| `jaiotza` | 2.2 | `w11/2.2/p7/s1-s8` | `irudia-4.jpg` | `r-1` |
| `aurikulen-paretak` | 2.2 | `w11/2.2/p8/s1-s2`, `w11/2.2/p9/s1`, `w11/2.2/p10/s1`, `w11/2.2/p11/s1-s2`, `w11/2.2/p12/s1`, `w11/2.2/p13/s1`, `w11/2.2/p14/s1-s3`, `w11/2.2/p15/s1` | `irudia-5.jpg` | `r-1` |
| `erreten-ab` | 3 | `w11/3/p3/s1-s2`, `w11/3/p4/s1`, `w11/3/p5/s1-s3`, `w11/3/p6/s1-s2`, `w11/3/p7/s1-s5`, `w11/3/p8/s1-s4`, `w11/3/p9/s1-s3`, `w11/3/p10/s1-s4`, `w11/3/p11/s1`, `w11/3/p12/s1`, `w11/3/p13/s1`, `w11/3/p14/s1`, `w11/3/p15/s1-s2` | `irudia-6.jpg`, `irudia-7.jpg`, `irudia-9.jpg` | `r-2` |
| `balbula-ab` | 3 | `w11/3/p16/s1-s3`, `w11/3/p17/s1-s3`, `w11/3/p18/s1`, `w11/3/p19/s1`, `w11/3/p20/s1-s2`, `w11/3/p21/s1-s2`, `w11/3/p22/s1-s3`, `w11/3/p23/s1` | `irudia-8.jpg`, `irudia-10.jpg` | `r-2` |
| `bentrikulu-arteko-trenkada` | 4 | `w11/4/p3/s1-s2`, `w11/4/p4/s1-s2`, `w11/4/p5/s1-s4`, `w11/4/p6/s1-s3`, `w11/4/p7/s1` | `irudia-9.jpg`, `irudia-16.jpg` | `r-2` |
| `arteria-konoa` | 5.1 | `w11/5.1/p3/s1-s2`, `w11/5.1/p4/s1-s16` | `irudia-16.jpg`, `irudia-11.jpg` | `r-3` |
| `enbor-arteriosoa` | 5.2 | `w11/5.2/p3/s1-s8`, `w11/5.2/p4/s1-s2`, `w11/5.2/p5/s1`, `w11/5.2/p6/s1-s5`, `w11/5.2/p7/s1-s15` | `irudia-12.jpg`, `irudia-14.jpg` | `r-3` |
| `balbula-semilunarrak` | 5.2 | `w11/5.2/p8/s1-s4`, `w11/5.2/p9/s1-s2` | `irudia-13.jpg`, `irudia-15.jpg` | `r-3` |
| `jatorriak` | 5.2 | Laburpena (`w11/5.2/p7/s9-s11`, `w11/1/p3/s1-s4`, `w11/2.2/p9/s1`, `w11/2.2/p14/s3`) | `irudia-1.jpg` | `r-3` |

### Resultados de comprobación (Tema 11)
- `npx tsc --noEmit -p .`: exit 0 (limpio)
- `npx vitest run tests/apunteak.test.ts tests/sim-scheme.test.ts`: 2 passed, 60 passed
- `npx eslint content/apunteak content/sim-scheme components/shell/NavMenu.tsx`: exit 0 (limpio)
- `npx tsx scripts/apunteak/label-check.ts 11`: `week 11: labels ok` (0 nodos sin `structureId`)
- `npx tsx scripts/apunteak/fact-check.ts 11`: `week 11: every number is in its notes` (0 números mantenidos por excepción)
- Capturas 1440×900 (`docs/handover/shots/apunteak-11`) y 1024×768 (`docs/handover/shots/apunteak-11-1024`): 12/12 `ok`, revisadas todas (corregido solape de subtexto en `07-balbula-ab` y orientación de vista en `12-jatorriak`).
- Simulador modo Eskema (`/astea/11?etapa=enbor-arteriosoa`): verificado visualmente (`docs/handover/shots/apunteak-11/eskema-sim.png`), árbol activo con `structureId`, lámina sin solapes, 0 errores.
- Nodos sin `structureId`: ninguno (34/34 enlazados).
- Figuras no usadas: ninguna (16/16 usadas).
- `warn` añadidos:
  - `erreten-ab`: `w11/3/p6/s1`, `w11/3/p8/s2` («Erreten aurikulubentrikularra plano frontalean dago, EZ horizontalean; horregatik fusionatzen diren kuxinak goikoa eta behekoa dira.»)
  - `arteria-konoa`: `w11/5.1/p4/s16` («Apunteetan «sarrera ganbarak atal muskularrak (lisoak)» agertzen da parentesi artean, baina sarrera ganbarak atal muskular trabekulatuak dira; atal lisoak irteera ganbarak (infundibuluak) dira.»)

---

## Tema 12 (`id: 12` · Zirkulazio-sistema III: arteria-sistema)

### Planificación (etapa → frases → figuras → repaso)

| Etapa | Sección | Frases | Figuras | Repaso |
|---|---|---|---|---|
| `sarrera` | 1 | `w12/1/p3/s1`, `w12/1/p4/s1-s6`, `w12/1/p5/s1-s2` | `irudia-1.jpg` | `r-1` |
| `arku-sistema` | 2 | `w12/2/p3/s1`, `w12/2/p4/s1-s3`, `w12/2/p5/s1-s2` | `irudia-2.jpg` | `r-1` |
| `eguna-27` | 2.1 | `w12/2.1/p3/s1`, `w12/2.1/p4/s1`, `w12/2.1/p5/s1-s2`, `w12/2.1/p6/s1-s2`, `w12/2.1/p7/s1`, `w12/2.1/p8/s1`, `w12/2.1/p9/s1-s2`, `w12/2.1/p10/s1-s3` | `irudia-3.jpg` | `r-1` |
| `eguna-29` | 2.2 | `w12/2.2.1/p3/s1`, `w12/2.2.1/p4/s1`, `w12/2.2.1/p5/s1`, `w12/2.2.1/p6/s1`, `w12/2.2.1/p7/s1-s2`, `w12/2.2.1/p8/s1-s2`, `w12/2.2.2/p3/s1`, `w12/2.2.2/p4/s1`, `w12/2.2.2/p5/s1`, `w12/2.2.2/p6/s1`, `w12/2.2.2/p7/s1-s2`, `w12/2.2.2/p8/s1-s2` | `irudia-4.jpg` | `r-1` |
| `hirugarren-arkua` | 2.3.1–2.3.2 | `w12/2.3.1/p3/s1`, `w12/2.3.1/p4/s1`, `w12/2.3.1/p5/s1`, `w12/2.3.2/p3/s1-s2`, `w12/2.3.2/p4/s1`, `w12/2.3.2/p5/s1`, `w12/2.3.2/p6/s1` | `irudia-7.jpg` | `r-2` |
| `laugarren-arkua` | 2.3.2–2.3.3 | `w12/2.3.2/p8/s1`, `w12/2.3.2/p9/s1`, `w12/2.3.2/p10/s1`, `w12/2.3.2/p11/s1`, `w12/2.3.2/p12/s1`, `w12/2.3.2/p13/s1`, `w12/2.3.2/p14/s1`, `w12/2.3.2/p15/s1-s4`, `w12/2.3.2/p16/s1`, `w12/2.3.2/p17/s1-s2`, `w12/2.3.3/p3/s1-s2` | `irudia-7.jpg` | `r-2` |
| `seigarren-arkua` | 2.3.4 | `w12/2.3.4/p3/s1-s2`, `w12/2.3.4/p4/s1`, `w12/2.3.4/p5/s1`, `w12/2.3.4/p6/s1`, `w12/2.3.4/p7/s1`, `w12/2.3.4/p8/s1`, `w12/2.3.4/p9/s1-s2`, `w12/2.3.4/p10/s1` | `irudia-5.jpg` | `r-2` |
| `beste-aldaketak` | 2.4 | `w12/2.4/p3/s1`, `w12/2.4/p4/s1`, `w12/2.4/p5/s1-s3`, `w12/2.4/p6/s1-s2`, `w12/2.4/p7/s1-s2` | `irudia-7.jpg` | `r-2` |
| `nerbio-atzerakariak` | 2.4 | `w12/2.4/p8/s1-s5`, `w12/2.4/p9/s1`, `w12/2.4/p10/s1-s2`, `w12/2.4/p11/s1-s2`, `w12/2.4/p12/s1`, `w12/2.4/p13/s1`, `w12/2.4/p14/s1-s4` | `irudia-5.jpg`, `irudia-6.jpg` | `r-2` |
| `aorta-heldua` | 2.4 | `w12/2.3.4/p11/s1-s9`, `w12/2.4/p15/s1`, `w12/2.4/p16/s1-s9`, `w12/2.4/p17/s1` | `irudia-6.jpg` | `r-2` |
| `adar-bentralak` | 2.5–2.5.1 | `w12/2.5/p3/s1-s4`, `w12/2.5/p4/s1`, `w12/2.5/p5/s1-s2`, `w12/2.5/p6/s1-s2`, `w12/2.5/p7/s1`, `w12/2.5.1/p3/s1-s2`, `w12/2.5.1/p4/s1`, `w12/2.5.1/p5/s1-s2`, `w12/2.5.1/p6/s1-s2`, `w12/2.5.1/p7/s1-s2`, `w12/2.5.1/p8/s1`, `w12/2.5.1/p9/s1` | `irudia-8.jpg`, `irudia-10.jpg` | `r-3` |
| `alboko-adarrak` | 2.5.2–2.5.3 | `w12/2.5.2/p3/s1`, `w12/2.5.2/p4/s1`, `w12/2.5.2/p5/s1`, `w12/2.5.2/p6/s1-s2`, `w12/2.5.2/p7/s1`, `w12/2.5.3/p3/s1-s3`, `w12/2.5.3/p4/s1-s3`, `w12/2.5.3/p5/s1`, `w12/2.5.3/p6/s1`, `w12/2.5.3/p7/s1-s2`, `w12/2.5.3/p8/s1`, `w12/2.5.3/p9/s1`, `w12/2.5.3/p10/s1` | `irudia-9.jpg`, `irudia-11.jpg` | `r-3` |
| `zilbor-iliakoak` | 2.6 | `w12/2.6/p3/s1-s7`, `w12/2.6/p4/s1-s3`, `w12/2.6/p5/s1-s3`, `w12/2.6/p6/s1-s2`, `w12/2.6/p7/s1`, `w12/2.6/p8/s1` | `irudia-10.jpg` | `r-3` |
| `gorputz-adarrak` | 2.7 | `w12/2.7/p3/s1-s2`, `w12/2.7.1/p3/s1`, `w12/2.7.1/p4/s1-s4`, `w12/2.7.2/p3/s1-s4`, `w12/2.7.2/p4/s1-s2` | `irudia-12.jpg` | `r-3` |

### Resultados de comprobación (Tema 12)
- `npx tsc --noEmit -p .`: exit 0 (limpio)
- `npx vitest run tests/apunteak.test.ts tests/sim-scheme.test.ts`: 2 passed, 71 passed
- `npx eslint content/apunteak content/sim-scheme components/shell/NavMenu.tsx`: exit 0 (limpio)
- `npx tsx scripts/apunteak/label-check.ts 12`: `week 12: labels ok` (0 nodos sin `structureId`)
- `npx tsx scripts/apunteak/fact-check.ts 12`: `week 12: every number is in its notes` (0 números mantenidos por excepción)
- Capturas 1440×900 (`docs/handover/shots/apunteak-12`) y 1024×768 (`docs/handover/shots/apunteak-12-1024`): 14/14 `ok`, todas revisadas visualmente, 0 solapes, 0 errores.
- Simulador modo Eskema (`/astea/12?etapa=nerbio-atzerakariak`): verificado visualmente (`docs/handover/shots/apunteak-12/eskema-sim.png`), árbol activo con `structureId`, lámina sin solapes, 0 errores.
- Nodos sin `structureId`: ninguno (36/36 enlazados).
- Figuras no usadas: ninguna (12/12 usadas).
- `warn` añadidos:
  - `aorta-heldua`: `w12/2.3.4/p11/s7` («Arteria brakiozefalikoa BAKARRA da (eskuinean): ez idatzi inoiz «eskuineko» edo «ezkerreko» brakiozefalikoa.»)
  - `aorta-heldua`: `w12/2.4/p16/s4`, `w12/2.4/p16/s8` («Kontuz apunteetako laburpenarekin: beheranzko aorta ezkerreko aorta dortsaletik dator (ezkerreko IV. arkutik aortaren makoaren urrutiko atala dator), eta eskuineko subklabioaren urrutiko atala eskuineko 7. segmentu arteko arteriatik dator (ez ezkerrekotik).»)

---

## Tema 15 (`id: 15` · Sistema urogenitala)

### Planificación (etapa → frases → figuras → repaso)

| Etapa | Sección | Frases | Figuras | Repaso |
|---|---|---|---|---|
| `sarrera` | 1 | `w15/1/p3/s1-s5`, `w15/1/p4/s1`, `w15/1/p5/s1`, `w15/1/p6/s1-s2`, `w15/1/p7/s1-s6` | `irudia-1.jpg` | `r-1` |
| `pronefrosa` | 1.1 | `w15/1.1/p3/s1-s3`, `w15/1.1/p4/s1-s4` | `irudia-2.jpg` | `r-1` |
| `nefrotomak` | 1.1 | `w15/1.1/p4/s5-s6`, `w15/1.1/p5/s1-s3`, `w15/1.1/p6/s1` | `irudia-3.jpg` | `r-1` |
| `glomeruluak` | 1.1 | `w15/1.1/p7/s1-s3`, `w15/1.1/p8/s1`, `w15/1.1/p9/s1-s5` | `irudia-4.jpg` | `r-1` |
| `mesonefrosa` | 1.2 | `w15/1.2/p3/s1-s3`, `w15/1.2/p4/s1-s2`, `w15/1.2/p5/s1-s2`, `w15/1.2/p6/s1-s4`, `w15/1.2/p7/s1`, `w15/1.2/p8/s1`, `w15/1.2/p13/s1`, `w15/1.2/p14/s1`, `w15/1.2/p15/s1` | `irudia-6.jpg` | `r-1` |
| `mesonefros-hodixkak` | 1.2 | `w15/1.2/p9/s1`, `w15/1.2/p10/s1`, `w15/1.2/p11/s1`, `w15/1.2/p12/s1`, `w15/1.2/p17/s1-s5`, `w15/1.2/p18/s1-s3`, `w15/1.2/p19/s1-s3`, `w15/1.2/p20/s1-s7`, `w15/1.2/p21/s1`, `w15/1.2/p22/s1-s4` | `irudia-5.jpg`, `irudia-7.jpg` | `r-1` |
| `metanefrosa` | 1.3 | `w15/1.3/p3/s1-s7`, `w15/1.3/p4/s1-s3`, `w15/1.3/p5/s1`, `w15/1.3/p6/s1`, `w15/1.3/p7/s1-s4`, `w15/1.3/p8/s1` | `irudia-8.jpg` | `r-2` |
| `sistema-biltzailea` | 1.3 | `w15/1.3/p8/s2-s10`, `w15/1.3/p9/s1`, `w15/1.3/p10/s1`, `w15/1.3/p11/s1`, `w15/1.3/p12/s1`, `w15/1.3/p13/s1-s2` | `irudia-9.jpg` | `r-2` |
| `nefrona` | 1.3 | `w15/1.3/p14/s1-s11`, `w15/1.3/p15/s1-s13`, `w15/1.3/p16/s1-s7` | `irudia-10.jpg`, `irudia-12.jpg` | `r-2` |
| `giltzurrun-igoera` | 2 | `w15/2/p3/s1-s7`, `w15/2/p4/s1-s8`, `w15/2/p5/s1` | `irudia-11.jpg`, `irudia-13.jpg` | `r-2` |
| `giltzurrun-gaineko-guruinak` | 2.1 | `w15/2.1/p3/s1-s2`, `w15/2.1/p4/s1`, `w15/2.1/p5/s1-s3`, `w15/2.1/p6/s1-s3`, `w15/2.1/p7/s1-s5`, `w15/2.1/p8/s1-s3` | `irudia-11.jpg` | `r-2` |
| `sinu-urogenitala` | 2.2 | `w15/2.2/p3/s1-s2`, `w15/2.2/p4/s1`, `w15/2.2/p5/s1`, `w15/2.2/p6/s1-s8`, `w15/2.2/p7/s1-s5`, `w15/2.2/p8/s1-s3`, `w15/2.2/p9/s1-s6`, `w15/2.2/p10/s1-s3`, `w15/2.2/p11/s1`, `w15/2.2/p12/s1-s2` | `irudia-14.jpg`, `irudia-15.jpg` | `r-3` |
| `gernu-maskuria` | 2.3 | `w15/2.3/p3/s1-s2`, `w15/2.3/p4/s1-s2`, `w15/2.3/p5/s1`, `w15/2.3/p6/s1`, `w15/2.3/p7/s1-s7`, `w15/2.3/p8/s1-s9`, `w15/2.3/p9/s1-s2`, `w15/2.3/p10/s1`, `w15/2.3/p11/s1-s6`, `w15/2.3/p12/s1-s5` | `irudia-16.jpg`, `irudia-17.jpg`, `irudia-18.jpg` | `r-3` |
| `uretra` | 2.4 | `w15/2.4/p3/s1-s4`, `w15/2.4/p4/s1-s8`, `w15/2.4/p5/s1-s4`, `w15/2.4/p6/s1-s6`, `w15/2.4/p7/s1-s2`, `w15/2.4/p8/s1-s5` | `irudia-19.jpg` | `r-3` |
| `zakil-uretra` | 2.4 | `w15/2.4/p9/s1-s11`, `w15/2.4/p10/s1`, `w15/2.4/p11/s1-s3`, `w15/2.4/p12/s1-s3`, `w15/2.4/p13/s1` | `irudia-20.jpg` | `r-3` |

### Resultados de comprobaciones — Tema 15 (`id: 15`)
- `npx tsc --noEmit -p .`: EXIT 0 (limpio)
- `npx vitest run tests/apunteak.test.ts tests/sim-scheme.test.ts`: 2 passed (82/82 tests)
- `npx eslint content/apunteak content/sim-scheme components/shell/NavMenu.tsx`: EXIT 0 (limpio)
- `npx tsx scripts/apunteak/label-check.ts 15`: `week 15: labels ok` (28/28 nodos con `structureId`)
- `npx tsx scripts/apunteak/fact-check.ts 15`: `week 15: every number is in its notes` (0 números sin respaldo)
- Capturas `docs/handover/shots/apunteak-15` (1440×900): 15/15 `ok`, revisadas visualmente.
- Capturas `docs/handover/shots/apunteak-15-1024` (1024×768): 15/15 `ok`, revisadas visualmente.
- Modo Eskema en simulador (`/astea/15?etapa=nefrona`, `docs/handover/shots/apunteak-15/eskema-sim.png`): `eskema=Eskema... errors=none`, árbol y lámina sin solapes, filas con `structureId` real.
- Nodos sin `structureId`: ninguno (28/28 tienen `structureId` real de `week15-structures.ts`).
- Figuras no usadas: ninguna (20/20 usadas: `irudia-1.jpg`..`irudia-20.jpg`).
- `warn` añadidos (3):
  1. `mesonefros-hodixkak` (`w15/1.2/p18/s2`, `w15/1.2/p22/s4`): contradicción entre texto negro (mesonefrosa ez da funtzionala) y párrafo azul (funtzionala izango litzateke).
  2. `nefrona` (`w15/1.3/p15/s11`): errata en apuntes sobre el túbulo distal («Bowmanen kapsulan bukatuko dena» en lugar de hodi biltzailean).
  3. `giltzurrun-igoera` (`w15/2/p3/s6`, `w15/1.3/p16/s2`): dos fechas en apuntes para el inicio de la orina (14. astea vs 12. astea).
  4. `sinu-urogenitala` (`w15/2.2/p7/s5`): distinción entre `erdiko zilbor-lotailua` (urakoa) y `erdialdeko zilbor lotailuak` (arterias umbilicales).
- Números de `fact-check` mantenidos: ninguno (0 avisos).

---

## Tema 16 (`id: 16`, Sistema urogenitala: gonadak)

### Tabla de planificación (etapa → frases → figuras → repaso)
| Etapa | Sección | Frases | Figuras | Repaso |
|---|---|---|---|---|
| `sarrera` | 1 | `w16/1/p3/s1-s6`, `w16/1/p4/s1` | `irudia-15.jpg` | `r-1` |
| `hozi-zelulak` | 2.1 | `w16/2.1/p3/s1`, `p4/s1-s2`, `p5/s1`, `p6/s1-s2`, `p8/s1` | `irudia-1.jpg` | `r-1` |
| `desberdindu-gabea` | 2.1 | `w16/2.1/p7/s1-s2`, `p9/s1-s3`, `p10/s1-s2`, `p11/s1` | `irudia-2.jpg` | `r-1` |
| `muller-hodia` | 2.1 | `w16/2.1/p12/s1`, `p13/s1-s4`, `p14..p18` | `irudia-15.jpg` | `r-1` |
| `barrabila` | 3.1 | `w16/3.1/p3/s1`, `p4/s1-s5`, `p9/s1`, `p10/s1-s5`, `p11/s1`, `p12/s1`, `p13/s1-s3` | `irudia-3.jpg` | `r-2` |
| `hiloa` | 3.1 | `w16/3.1/p5/s1-s2`, `p6/s1`, `p7/s1-s2`, `p8/s1`, `p14/s1-s2` | `irudia-4.jpg` | `r-2` |
| `hodi-genitalak-arrak` | 3.2 | `w16/3.2/p3/s1-s5`, `p4/s1-s3`, `p5/s1`, `p6/s1-s2`, `p7/s1-s6` | `irudia-5.jpg` | `r-2` |
| `semen-bidea` | 3.2 | `w16/3.2.1/p2/s1-s7`, `p3..p7` | `irudia-5.jpg` | `r-2` |
| `obarioa` | 3.3 | `w16/3.3/p3/s1-s2`, `p4/s1-s6` | `irudia-6.jpg` | `r-3` |
| `hodi-genitalak-emeak` | 3.4 | `w16/3.4/p3..p14`, `p19/s1` | `irudia-7.jpg` | `r-3` |
| `bagina` | 3.4 | `w16/3.4/p15..p18`, `p19/s2`, `p20/s1-s4` | `irudia-9.jpg` | `r-3` |
| `lotailu-zabala` | 3.4 | `w16/3.4/p21..p36` | `irudia-10.jpg`, `irudia-12.jpg` | `r-3` |
| `baginaren-jatorria` | 3.4 | `w16/3.4.1/p2..p10` | `irudia-11.jpg`, `irudia-13.jpg` | `r-3` |
| `jaisketa` | 4 | `w16/4/p3..p7` | `irudia-16.jpg` | `r-4` |
| `jaisketa-arrak` | 4.1 | `w16/4.1/p3..p7` | `irudia-14.jpg` | `r-4` |
| `jaisketa-emeak` | 4.2 | `w16/4.2/p3..p7` | `irudia-8.jpg`, `irudia-17.jpg` | `r-4` |
| `kanpo-genitalak` | 5 | `w16/5/p3..p6` | `irudia-18.jpg` | `r-4` |
| `kanpo-genitalak-emeak` | 6.1 | `w16/6.1/p3..p4` | `irudia-19.jpg` | `r-4` |
| `kanpo-genitalak-arrak` | 6.2 | `w16/6.2/p3..p5` | `irudia-20.jpg` | `r-4` |
