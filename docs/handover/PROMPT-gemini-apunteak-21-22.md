# Prompt para Gemini: «Apunte bisualak» de los temas 21 (Belarria) y 22 (Begia)

> Copia desde «Eres…» hasta el final. Está escrito para que no tengas que interpretar nada: cada dato
> fijo ya está comprobado en el repo (2026-12-09). Si algo de aquí choca con el código, el código manda:
> dilo en tu informe con `archivo:línea`.

---

Eres el desarrollador de **EnbrioAtlas** (Next.js 16 + React 19 + TypeScript, repo en
`C:\Users\aitor\Downloads\1 MEDICINA`). Vas a construir la sección **«Apunte bisualak»** de dos temas:
**21. gaia · Belarria** (oído) y **22. gaia · Begia** (ojo). Ya existen los mazos de los temas 13 y 14,
hechos a mano con mucho cuidado: **tu trabajo tiene que estar a su altura o por encima**. Un profesor de
anatomía y estudiantes de 1.º de Medicina lo van a usar para estudiar el examen: un dato mal, un lado
cambiado o un nombre encima de otro es un fallo grave, no un detalle.

## 0. Qué es «Apunte bisualak» (léelo en el código antes de escribir nada)

Los apuntes de la comisión convertidos en diapositivas de estudio. Cada diapositiva = una etapa del
simulador: a la izquierda una **lámina** (dibujo esquemático SVG) que se construye paso a paso; a la
derecha el texto en pasos numerados; debajo «Gakoa» (lo que hay que recordar), preguntas rápidas y las
figuras de los apuntes. **No se salta ni una frase de los apuntes**: un test lo comprueba.

Lee **enteros** estos archivos, en este orden, antes de escribir una línea. Son la referencia de calidad
y de formato; imita su nivel de detalle:

1. `content/apunteak/types.ts` — formato del mazo y de las marcas.
2. `content/apunteak/w14.ts` — el mazo del tema 14 (el modelo a seguir: densidad, tono, euskera, avisos).
3. `content/apunteak/scheme14-nodes.ts`, `content/apunteak/scheme14-plates.ts`, `content/apunteak/scheme14.ts`
   — el esquema propio de las diapositivas del 14 (grupos, nodos, láminas, repasos). Los temas 21–22
   tampoco tienen esquema en el simulador, así que harás lo mismo.
4. `content/sim-scheme/types.ts` — `PlatePart`, `StagePlate`, `PlateView`, `SchemeNode`, `SchemeRecap`.
5. `components/shell/scheme/EskemaPlate.tsx` — cómo se dibuja una lámina (marco 300×190, columnas de
   nombres, `wrap` a 17 caracteres, 3 líneas como máximo).
6. `components/apunteak/ApunteakDeck.tsx` — la página (sobre todo `SlideView` y `spreadNames`).
7. `content/apunteak/index.ts` y `tests/apunteak.test.ts` — registro y reglas que se comprueban.
8. Los apuntes: `content/notes-text/w23.ts` (oído) y `content/notes-text/w24.ts` (ojo). Para leerlos
   frase a frase: `npx tsx scripts/_show.ts 23 w23/2.1.1` (las partes en azul salen entre `[[ ]]`).
9. Las etapas del simulador con su narración por pasos («beats»): `content/weeks/week23a.ts`,
   `week23b.ts`, `week24a.ts`, `week24b.ts`. Cada beat tiene `text` (narración) y `notes` (frases que
   cita). **Tus pasos se sincronizan con estos beats.**

## 1. Datos fijos (ya comprobados; no los cambies)

- **Ids internos ≠ número del tema.** Oído = id **23** (se muestra «21. gaia»); ojo = id **24** («22. gaia»).
  En código usa siempre 23/24 (`week: 23`, `w23/...`, `/apunteak/23`, `public/apunteak/23/`). La app ya
  convierte a 21/22 en pantalla (`content/topic-no.ts`). Nunca escribas «23. gaia» en un texto.
- **Azul (no explicado en clase este año): ya está hecho.** `content/apunteak/blue-23.json` (39 frases
  con azul, 28 enteras) y `blue-24.json` (34 y 17), sacados de las marcas `u` de los apuntes. No los
  regeneres.
- **Apuntes:** oído 159 frases citables; ojo 171. Secciones:
  - Oído: 1 Sarrera · 2 Barneko belarria · 2.1 Barneko belarriaren egitura ezberdinen sorrera ·
    2.1.1 Sakulu-atala: koklea-hodia · 2.1.2 Utrikulu-atala: hodi erdizirkularrak · 3 Bitarteko belarria ·
    3.1 Tinpano kutxa · 4 Kanpoko belarria · 4.1 Belarriaren pabiloia.
  - Ojo: 1 Sarrera · 2 Ikusmen kopa · 2.1 Kristalinoaren garapena · 3 Begiaren geruzak · 3.1 Erretina ·
    3.1.1 Konoak eta bastoiak · 3.2 Ubea · 3.2.1 Koroidea · 3.2.2 Irisa · 3.2.3 Gorputz ziliarra eta
    muskulu ziliarra · 3.3 Esklerotika · 3.3.1 Arteria · 3.3.2 Kornearen eraketa · 4 Ganbarak ·
    5 Betazalak · 6 Ikusmen nerbioa.
- **Etapas (una diapositiva cada una, en este orden) y número de beats:**

  | Oído (23) | beats | | Ojo (24) | beats |
  |---|---|---|---|---|
  | `sarrera` Belarria: hiru atal | 4 | | `sarrera` Begia: hiru geruza eta jatorriak | 5 |
  | `entzumen-plakoda` Plakoda, hobitxoa, xixkua | 5 | | `ikusmen-ildoak` Ildoak, xixkuak, kopak | 5 |
  | `xixkuaren-atalak` Utrikulua eta sakulua | 5 | | `ikusmen-kopa` Ikusmen kopa | 6 |
  | `labirintoak` Endolinfa eta perilinfa | 4 | | `kristalinoa` Kristalinoaren garapena | 6 |
  | `koklea-hodia` Koklea-hodia | 3 | | `erretina` Erretina | 7 |
  | `koklea-ebakia` Koklea zeharka | 8 | | `konoak-bastoiak` Konoak eta bastoiak | 5 |
  | `entzumena` Nola entzuten dugu | 7 | | `koroidea` Ubea: koroidea | 3 |
  | `hodi-erdizirkularrak` Hodi erdizirkularrak | 6 | | `irisa` Irisa eta begi ninia | 5 |
  | `anpulua-makula` Anpuluak eta makulak | 6 | | `gorputz-ziliarra` Gorputz eta muskulu ziliarrak | 7 |
  | `gongoil-estatoakustikoa` Gongoila (VIII) | 5 | | `esklerotika` Esklerotika eta kornea | 3 |
  | `hezurtxoak` Hezurtxoak | 3 | | `arteria-hialoidea` A. hialoidea, gorputz beirakara | 5 |
  | `tinpano-kutxa` Tinpano kutxa eta mintza | 7 | | `kornea` Kornea eta aurreko ganbara | 4 |
  | `kanpoko-belarria` Pabiloia | 4 | | `ganbarak` Ganbarak eta glaukoma | 5 |
  | | | | `betazalak` Betazalak eta pigmentu geruza | 4 |
  | | | | `ikusmen-nerbioa` Ikusmen nerbioa | 4 |

  `beat` de un paso = índice 0…(beats−1) de esa etapa. Compruébalo con `getWeek(23)` si dudas.
- **Figuras de los apuntes:** `public/med1-anatomia/media/ganat21-image1..12.jpg` (oído) y
  `ganat22-image1..18.jpg` (ojo). **Míralas una a una** (eres multimodal: ábrelas) y cópialas a
  `public/apunteak/23/irudia-N.jpg` y `public/apunteak/24/irudia-N.jpg`. Pon cada una en la
  diapositiva cuyo contenido muestra, con un pie en euskera que diga lo que se ve **en esa figura**.
  Ninguna figura sin usar si encaja; ninguna figura en una diapositiva que no le corresponde.
- **Paleta de tejidos** (`lib/sim/palette.ts`, convención Langman; mismo color que en el resto de la
  app): ectodermo `#5b8def` (superficial `#7aa7f5`), neuroectodermo `#3a5fd9`, cresta neural `#2dd4bf`,
  endodermo `#f2c14e`, mesodermo intraembrionario `#ef4b4b` (paraxial `#e0363f`, lateral `#ff7a7a`).
  Los **grupos** de tu esquema (= orígenes) usan estos colores cuando son hojas germinales. Ids de grupo
  cortos y en minúscula; **prohibidos `k`, `x`, `n`, `u`** (son marcas).

## 2. Qué entregar (y nada más)

Archivos nuevos:
- `content/apunteak/w23.ts` (`export const DECK_23: Deck`) y `content/apunteak/w24.ts` (`DECK_24`).
- `content/apunteak/scheme23-nodes.ts`, `scheme23-plates.ts`, `scheme23.ts` (`SCHEME_23: LiveSchemeDef`,
  `week: 23`); igual para 24.
- `public/apunteak/23/irudia-*.jpg`, `public/apunteak/24/irudia-*.jpg`.

Cambios pequeños:
- `content/apunteak/index.ts`: añade `23: DECK_23, 24: DECK_24` a `DECKS`, `23: BLUE_23, 24: BLUE_24` a
  `BLUE` (imports de `./blue-23.json`, `./blue-24.json`) y `23: SCHEME_23, 24: SCHEME_24` a `DECK_SCHEMES`.
- `components/shell/NavMenu.tsx`: la nota de «Apunte bisualak» pasa a
  `'apunteak diapositibaka, eskema eraikiz (13., 14., 21. eta 22. gaiak)'`.

**No toques nada más.** Ni el simulador, ni Eratorriak, ni `content/sim-scheme/*`, ni
`content/notes-text/*` (generado), ni `EskemaPlate.tsx`, ni `ApunteakDeck.tsx`, ni el CSS, ni los
temas 13/14, ni `tests/apunteak.test.ts` (ya incluye 23 y 24). Si crees que hace falta tocar algo de eso,
**no lo hagas**: explícalo en el informe. No hagas commit ni push. No uses subagentes.

## 3. Reglas del contenido (el test comprueba las marcadas con ✔)

1. ✔ **Cada frase** de los apuntes (menos `title`, `toc`, `h1`, `h2`) se cita en algún `notes` de la
   diapositiva (lead), de un paso o de un aviso. Rango en un párrafo: `'w23/2.1.1/p3/s1-s4'`. Copia los
   ids de `w23.ts`/`w24.ts`; **no inventes ni uno** (el test falla si no existe).
2. **Lo que dices = lo que citas.** Un paso cita solo las frases que realmente resume, y resume todo lo
   que cita (todos los datos: números, semanas, nombres, epónimos). Si el paso dice algo que no está en
   esas frases, está mal.
3. **La prosa de los apuntes gana** a sus tablas, a los esquemas y a tu conocimiento. Si los apuntes
   dicen algo distinto de lo habitual en los libros, el texto sigue los apuntes y añades un `warn`
   («Kontuz») explicando la discrepancia, citando la frase. Si los apuntes se contradicen entre sí, un
   `warn` que diga cuál es la versión correcta y por qué (mira cómo lo hace `w14.ts`).
4. ✔ **Azul.** Una frase con `share ≥ 0.9` en el `blue-<id>.json` que cites en un paso que NO es azul
   debe ir marcada con `[[u:…]]` en el texto de ese paso. Lo limpio: pon las frases azules en **pasos
   propios** (el paso entero queda «aurten aipatu gabea» y se pliega por defecto) y usa `[[u:…]]` solo
   para trozos azules dentro de una frase mayormente negra.
5. **Marcas** (cerradas siempre ✔): `[[k:término clave]]` (pocas, las que se preguntan),
   `[[<grupo>:palabra]]` (el origen, con el color de su grupo: úsala en cada estructura cuyo origen es lo
   importante), `[[x:lo que desaparece]]`, `[[n:números, semanas, %]]`, `[[u:azul]]`. No marques
   palabras sueltas sin motivo; una frase con 5 marcas no destaca nada.
6. **Estructura de cada diapositiva** (✔ al menos 1 `exam` y 1 `ask`):
   - `title`: corto, dice la idea («Koklea zeharka: hiru arrapala»), no el nombre de la sección.
   - `lead`: la idea en 1–2 frases completas.
   - `steps`: 3–8 pasos; `head` de 2–5 palabras; `text` de 1–3 frases; `beat` = el beat del simulador
     que muestra lo que dice el paso (crecientes, sin saltarte beats importantes).
   - `exam` («Gakoa»): 1–3 líneas, lo que entra en el examen, densas y exactas.
   - `ask`: 2–3 preguntas cortas con respuesta exacta (del tipo de las de `w14.ts`; **nunca** preguntas
     de exámenes de años anteriores, ni las menciones).
   - `figures`: las de la sección 1.
   - `warn`: solo cuando hay trampa o discrepancia real.
7. ✔ `section` empieza por el número de sección de los apuntes; añade todas las secciones en `sections`.
8. **Repasos** (`{ kind: 'recap', id, recap }`) al final de cada bloque grande (oído: tras 2.1.1, 2.1.2,
   3 y 4; ojo: tras 2, 3.1, 3.2, 3.3 y tras 4–6, o lo que pida el contenido), con `RECAPS_23/24` en tu
   `scheme*-nodes.ts`: árbol origen → estructura adulta y **3 líneas clave** cada uno.
9. **Euskera** correcto, el de los apuntes y el de `w14.ts`: mismos términos (no traduzcas del
   castellano a tu manera; si el apunte dice «xixkua», es «xixkua»). Nada de castellano ni inglés en la
   interfaz. Frases cortas y claras.
10. **Nada se recorta**: ningún nombre de estructura que aparezca en los apuntes desaparece de la
    diapositiva ni de la lámina.

## 4. Reglas de las láminas (lo que más se ve; aquí es donde fallan los modelos)

Cada etapa tiene **una** `StagePlate` cuyas partes aparecen en el beat en que la narración las nombra
(`at`), adelgazan (`thinAt`) o desaparecen (`goneAt`), cambian de nombre (`renamed`), etc. Imita
`scheme14-plates.ts`: helpers de formas (`blob`), contexto gris, constantes de vistas.

1. **Marco 300×190**, línea media x=150. Las formas van en la franja central; **los nombres solo en las
   columnas**: `labelAt` con x ≤ 92 (columna izquierda) o x ≥ 208 (derecha). `pin` = punto **dentro** de
   la estructura (nunca en un borde compartido); la línea guía va del pin al nombre.
2. **Cada estructura nombrada tiene su nombre** en la lámina el beat en que se nombra, y sigue
   nombrada después (o con `renamed` si cambia de nombre). No dibujes flechas, círculos ni recuadros para
   señalar: se ilumina la propia estructura.
3. **Vista y orientación en cada lámina** (`view` / `views`): nombre de la vista y qué hay arriba y a
   cada lado. Ejemplos:
   - Oído (el simulador usa el **oído derecho, corte coronal, visto de frente**):
     `{ name: 'Ebaketa koronala (eskuineko belarria)', top: 'burua goian', left: 'kanpoaldea', right: 'erdialdea' }`
     — en un oído derecho visto de frente, lo lateral (pabellón) queda a la izquierda del que mira y lo
     medial (encéfalo) a la derecha. **Compruébalo con el beat 0 de `week23a.ts` y con la vista 3D.**
   - Corte de la cóclea, vesícula ótica, embrión de lado, ojo en corte sagital (`'Ebaketa sagitala'`,
     `left: 'aurrea'`, `right: 'atzea'` o al revés, según dibujes), copa óptica, etc.
   - Si una lámina cambia de vista a mitad, `views: [{ at, view }]`.
   **Lo que dibujas tiene que estar en el lado que dice el pie.** Verifícalo pieza a pieza.
4. **Contexto anatómico en gris** (como el corte del 14 con pared, vértebra y riñones): lo justo para
   situarse (cabeza del embrión, rombencéfalo, diencéfalo, faringe, cráneo, órbita…), muy suave, sin
   nombres salvo que la narración los diga.
5. **Colores por origen**: cada parte con `group` (o `node`) del grupo de su hoja germinal/origen;
   lo que es solo contexto, gris (`kind: 'thin'` o color de pared). Mismo color = mismo origen en toda la
   diapositiva y en el texto.
6. **Densidad**: en el último beat de cada lámina pueden verse 10–14 nombres. La página separa los
   nombres de una misma columna para que no se monten (`spreadNames`), pero **diseña tú** para que no haga
   falta: reparte izquierda/derecha según dónde está la estructura, ordénalos de arriba abajo como las
   estructuras, deja ≥ 14 unidades entre nombres de 1 línea y más para los de 2–3 líneas.
7. **Precisión anatómica** (los apuntes mandan; esto es para que no dibujes un disparate):
   - Oído: placoda ótica = ectodermo superficial a la altura del rombencéfalo → fosita → vesícula ótica
     (otocisto); parte utricular (dorsal: utrículo, conductos semicirculares, conducto endolinfático) y
     sacular (ventral: sáculo, conducto coclear de ~2,5 vueltas); endolinfa dentro del laberinto
     membranoso, perilinfa alrededor; rampa vestibular/timpánica, conducto coclear entre las membranas
     vestibular (Reissner) y basilar, órgano de Corti sobre la basilar; huesecillos de los cartílagos del
     1.er (martillo, yunque) y 2.º (estribo) arco; caja timpánica de la 1.ª bolsa faríngea (endodermo);
     conducto auditivo externo de la 1.ª hendidura (ectodermo); membrana timpánica de tres capas;
     pabellón de los montículos del 1.er y 2.º arco. Ganglio estatoacústico: VIII.
   - Ojo: surco óptico → vesícula óptica (diencéfalo, neuroectodermo) → copa óptica de dos hojas
     (externa pigmentaria, interna nerviosa); placoda del cristalino = ectodermo superficial; fisura
     coroidea con la arteria hialoidea; iris y cuerpo ciliar del borde de la copa + mesénquima;
     esfínter y dilatador de la pupila de neuroectodermo; coroides y esclerótica de mesénquima (cresta
     neural); córnea (epitelio ectodérmico + estroma/endotelio mesenquimático), cámara anterior;
     párpados que se fusionan y se reabren; nervio óptico por el pedículo óptico.
   Si los apuntes dicen otra cosa, siguen los apuntes + `warn`.

## 5. Proceso (en este orden; no te saltes pasos)

1. Lee todo lo de la sección 0. Escribe en tu informe, antes de empezar, una tabla etapa → secciones
   y frases de los apuntes que irán en ella, y qué figuras van en cada una. Sin esa tabla no empieces.
2. Haz **un tema completo** (oído) de principio a fin, incluidos verificación y capturas; después el ojo.
3. Para cada diapositiva: escribe el texto citando frase a frase, luego la lámina sincronizada con los
   beats, luego revisa el texto contra la lámina (todo lo que el texto nombra se ve y está nombrado en
   la lámina en ese paso; todo lo que la lámina nombra lo dice el texto o la narración).

## 6. Verificación obligatoria (no informes «hecho» sin esto)

Ejecuta y **pega la salida real** (las últimas líneas) en el informe:

```
npx tsc --noEmit -p .
npx vitest run tests/apunteak.test.ts tests/sim-scheme.test.ts
npx eslint content/apunteak components/shell/NavMenu.tsx
```

Los tres limpios. Si un test falla, arregla el contenido, **nunca el test**.

Capturas (servidor de desarrollo en `http://localhost:3000`; si no está, arráncalo con `npm run dev`):

```
node scripts/apunteak/plate-shots.mjs 23 docs/handover/shots/apunteak-23
node scripts/apunteak/plate-shots.mjs 23 docs/handover/shots/apunteak-23-first 1440 900 --first
node scripts/apunteak/plate-shots.mjs 23 docs/handover/shots/apunteak-23-1024 1024 768
node scripts/apunteak/plate-shots.mjs 23 docs/handover/shots/apunteak-23-768 768 1024
```

(y lo mismo con 24). El script fotografía cada diapositiva en su **último paso** (todos los nombres a la
vez) e imprime `id  título  ok|ERRORS`. **Abre y mira cada captura** y repasa esta lista en cada una:

- [ ] ningún nombre se monta sobre otro, sobre una forma importante ni sobre el pie de la lámina;
- [ ] cada línea guía acaba dentro de su estructura;
- [ ] lo que hay a la izquierda/derecha/arriba coincide con la vista que se imprime;
- [ ] los colores coinciden con el origen y con las palabras coloreadas del texto;
- [ ] la lámina se entiende sin leer el texto (forma reconocible, no un garabato);
- [ ] ninguna línea de error en la salida del script.

Arregla y repite hasta que todas pasen. Visita además `/apunteak/23` y `/apunteak/24` y comprueba la
portada, el selector «13. gaia · 14. gaia · 21. gaia · 22. gaia», un repaso y el modo «Osoa» (azul
desplegado).

## 7. Informe final (en castellano)

1. Qué archivos has creado/cambiado (lista).
2. La tabla etapa → frases → figuras.
3. Salidas de tsc, vitest, eslint (pegadas).
4. Lista de `warn` que has añadido, con la frase de los apuntes citada (`id` + texto).
5. Dudas anatómicas o de euskera que no has podido resolver, con `archivo:línea`.
6. Las rutas de las capturas, y para cada diapositiva «revisada: sí» o qué falla aún.

No digas que algo funciona si no lo has ejecutado y visto. Si no has podido hacer algo, dilo tal cual.
