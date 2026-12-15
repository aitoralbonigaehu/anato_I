# Prompt para Gemini: «Apunte bisualak» de los temas 11, 12 y 15–22

> Copia desde «Eres…» hasta el final. Todo lo fijo está comprobado en el repo (2026-12-10). Si algo choca
> con el código, manda el código: dilo en el informe con `archivo:línea`.

---

Eres el desarrollador de **EnbrioAtlas** (Next.js 16 + React 19 + TypeScript, repo en
`C:\Users\aitor\Downloads\1 MEDICINA`). Vas a construir **«Apunte bisualak»** (diapositivas de estudio +
esquema que crece paso a paso) para **diez temas**: ids **11, 12, 15, 16, 17, 18, 19, 20, 21 y 22**. Ya
están hechos, y son tu referencia, el **10** (el más reciente y el modelo principal), el 13, el 14, el
oído (id 23) y el ojo (id 24). Los usará un profesor de anatomía y estudiantes de 1.º de Medicina para el
examen: un dato inventado, un lado cambiado o un nombre encima de otro es un fallo grave.

## 0. Lo que salió mal la última vez (oído y ojo): reglas duras

Tu trabajo anterior en los temas 21–22 fue bueno en general, pero hubo que corregir esto. **Ahora cada
punto es una regla y casi todos tienen un script que lo comprueba.** No informes de un tema como hecho si
uno de estos scripts da fallos.

| Fallo de la otra vez | Regla ahora | Lo comprueba |
|---|---|---|
| Un paso de los huesecillos decía «28.–30. egunetik» y esa cifra no estaba en las frases citadas. | **Cero invención.** Cada número, día, semana, mm, %, epónimo y nombre que escribes está en las frases que cita ese mismo paso (o, en lead/Gakoa/preguntas, en las que cita la diapositiva). Si no lo encuentras en los apuntes, no lo escribas. | `scripts/apunteak/fact-check.ts` |
| Una etiqueta suelta en el pabellón con un texto que no venía de los apuntes. | Cada nombre de la lámina es una estructura que nombran los apuntes de ese tema, con su término exacto. Nada de rótulos tuyos. | revisión (lista en el informe) |
| En una lámina los lados decían «anpulua / makula», y otras decían «koroidea / beirakara» o «koklearen muturra»: no son orientaciones. | Las palabras de `view` dicen **qué lado** es (eskuina, ezkerra, aurrea, atzea, goian, kanpoaldea, barrualdea…). Si quieres nombrar lo que hay allí, entre paréntesis: `'barrualdea (beirakara)'`. | `label-check.ts` |
| Tocaste `EskemaPlate.tsx` (componente compartido con el simulador) sin que se pidiera. | **Solo** los archivos de la sección 3. Pega `git status --short` al final para demostrarlo. | `git status` |
| Los nodos del esquema no tenían `structureId`: en el modo Eskema del simulador las filas salían apagadas y no encendían nada en el 3D. | Cada nodo lleva `structureId` (y `match` con los demás ids que significan lo mismo) de una estructura real del tema. Sin pieza 3D posible: sin `structureId`, y lo listas en el informe. | `label-check.ts` (nota) + `tests/sim-scheme.test.ts` |
| «Corti erraia» salía dos veces en el árbol de una etapa; los repasos tenían cadenas de 7 columnas. | Un nombre una sola vez por árbol; repasos de ≤ 4 columnas (usa `pick`). | `tests/sim-scheme.test.ts` |
| Las láminas del ojo se parecían mucho entre sí (la misma base con etiquetas distintas). | Cada lámina dibuja **lo que cambia en esa etapa**, con la composición de la figura de los apuntes que le corresponde. | capturas |
| En las reseñas, la mitad de las afirmaciones del informe no eran ciertas. | En el informe solo va lo que has ejecutado y visto: pega las salidas reales. Lo que no hayas comprobado, escribe «NO COMPROBADO». | — |

Y lo que aprendí al hacer el tema 10 (aplícalo desde el principio):

- **Nombres que se montan.** El panel Eskema del simulador **no** reparte los nombres por paso (las
  diapositivas sí). Construye siempre `PLATES_<id> = RAW.map((pl) => ({ ...pl, parts: spreadLabels(pl.parts) }))`
  con `spreadLabels` de `content/apunteak/plate-kit.ts`, como hace `scheme10-plates.ts`.
- **Cupo por columna: unas 12 líneas.** Cada nombre ocupa 1–3 líneas (17 caracteres por línea) y cada
  `sub` 1–3 líneas más (20 caracteres). En láminas con mucho, `sub` de una línea o ninguno: el dato va en
  el texto del paso.
- **Palabras largas.** Una palabra de más de 17–20 caracteres se sale del marco y se corta. Pártela tú:
  `'Erreten aurikulu- bentrikularra'`.
- **Lo que desaparece.** Una parte con `goneAt` deja su nombre en cursiva. Si era solo de transición
  (flechas de movimiento, una forma provisional), pon `labelUntil` = el beat anterior.
- **Arriba del marco** están las palabras de la vista. Un nombre que sube por encima del marco se monta
  sobre ellas (el script lo avisa).
- **El mismo nombre dos veces.** Si una forma se sustituye por otra con el mismo nombre («Urdaila»
  antes y después de girar), la vieja lleva `labelUntil`. El script avisa si un nombre se lee dos veces
  en el mismo paso.
- **Vista que no es frontal.** Si la lámina es un corte, una vista desde atrás, desde dentro o un
  disco desde arriba, pon `view` con sus palabras. El panel del simulador ya las respeta y solo da la
  vuelta a las vistas frontales.

## 1. Lee esto antes de escribir nada (enteros, en este orden)

1. `content/apunteak/types.ts`: formato del mazo y de las marcas.
2. **`content/apunteak/w10.ts`**: el modelo. Fíjate en cómo cita, cómo reorganiza sin perder nada,
   cómo pone el azul y en la densidad de pasos, Gakoa y preguntas. Después, `w14.ts`.
3. **`content/apunteak/scheme10-nodes.ts`, `scheme10-plates.ts`, `scheme10.ts`**: grupos, nodos con
   `structureId`, láminas con vistas y `spreadLabels`, y repasos. Después, `scheme14-*.ts`.
4. `content/apunteak/plate-kit.ts`: `blob` y `spreadLabels` (impórtalos; no los copies).
5. `content/sim-scheme/types.ts`: `PlatePart`, `StagePlate`, `PlateView`, `SchemeNode`, `SchemeRecap`.
6. `components/shell/scheme/EskemaPlate.tsx`: cómo se dibuja la lámina (léelo, **no lo toques**).
7. `content/apunteak/index.ts`, `content/sim-scheme/index.ts`, `tests/apunteak.test.ts`,
   `tests/sim-scheme.test.ts`: registro y reglas comprobadas.
8. **`docs/handover/apunteak-11-22-datos.md`**: los datos fijos de cada tema (secciones, frases, etapas
   con sus beats, azul, figuras).
9. Para cada tema, con estas herramientas:
   - `npx tsx scripts/apunteak/show-notes.ts <id> [prefijo]`: los apuntes frase a frase, con su id y
     cuánto azul tiene cada una.
   - `npx tsx scripts/apunteak/show-stages.ts <id>`: las etapas del simulador, beat a beat, con las
     frases que cita cada beat. **Tus pasos se sincronizan con estos beats.**
   - las figuras en `public/apunteak/<id>/irudia-N.jpg`: ábrelas **una a una** (eres multimodal).

## 2. Datos fijos (no los cambies)

- **Ids ≠ número del tema.** Los temas 19 y 20 tienen dos versiones, una por grupo de clase, cada una
  con sus propios apuntes y etapas:
  - id **19** = «19. gaia», 32. taldea;
  - id **20** = «20. gaia», 32. taldea;
  - id **21** = «19. gaia», 31. taldea;
  - id **22** = «20. gaia», 31. taldea.

  En el código usa siempre el id (`week: 21`, `w21/...`, `public/apunteak/21/`). En los textos, nunca
  «21. gaia» para el id 21: la app pone el número (`content/topic-no.ts`). Las etapas de 19 y 21 (y de
  20 y 22) **no son las mismas**: cada id tiene su mazo y su esquema. Puedes reutilizar dibujos de
  etapas con el mismo id de etapa, comprobando que siguen al pie de la letra los apuntes de ese id.
- **Azul (no explicado este año):** ya generado en `content/apunteak/blue-<id>.json` para los diez. No
  lo regeneres.
- **Figuras:** ya extraídas del PDF exacto de los apuntes, en `public/apunteak/<id>/irudia-N.jpg`.
  - Pon cada figura en la diapositiva cuyo contenido muestra, con un pie en euskera que diga lo que se
    ve **en esa figura** (sus rótulos).
  - Si una imagen es un trozo suelto, un logo o un duplicado, no la uses y dilo en el informe.
  - Ninguna figura útil sin usar.
- **El test de cobertura ya incluye los diez temas.** `tests/apunteak.test.ts` tiene los apuntes de
  todos; se activa para un tema en cuanto registras su mazo.
- **Grupos (orígenes):** ids cortos en minúscula; **prohibidos `k`, `x`, `n`, `u`**. Colores:
  - si el 3D del tema tiene colores propios (mira el comentario de cabecera de
    `content/weeks/week<id>*-structures.ts` o los `color` de sus estructuras), usa esos;
  - si no, la paleta de tejidos de `lib/sim/palette.ts`.

  El mismo origen tiene el mismo color en el texto, en la lámina y en el árbol.
- **Estructuras para `structureId`:** sirve cualquier id de `content/weeks/*-structures.ts`. Usa los
  del propio tema (`week<id>*-structures.ts`); el test «names real structures» falla si el id no existe.

## 3. Qué entregar (y nada más)

Por cada id N de los diez:

- `content/apunteak/w<N>.ts` (`export const DECK_<N>: Deck`).
- `content/apunteak/scheme<N>-nodes.ts` (`GROUPS_<N>`, `NODES_<N>`, `RECAPS_<N>`),
  `scheme<N>-plates.ts` (`PLATES_<N>`, con `spreadLabels`) y `scheme<N>.ts`
  (`SCHEME_<N>: LiveSchemeDef`, `week: N`).
- Registro:
  - en `content/apunteak/index.ts`, `N: DECK_<N>` en `DECKS` y `N: BLUE_<N>` en `BLUE` (import de
    `./blue-<N>.json`);
  - en `content/sim-scheme/index.ts`, `N: SCHEME_<N>` en `SCHEMES`, importado de
    `@/content/apunteak/scheme<N>`, como ya está el 10. Así el tema tiene también el modo Eskema en el
    simulador.

Al final de todo: en `components/shell/NavMenu.tsx`, la nota de «Apunte bisualak» pasa a
`'apunteak diapositibaka, eskema eraikiz (10.–22. gaiak)'`.

**No toques nada más.** Ni el simulador, ni las escenas, ni `content/weeks/*`, ni `content/notes-text/*`,
ni `content/sim-scheme/*` salvo esa línea de registro, ni `components/*` (`EskemaPlate.tsx`,
`EskemaPanel.tsx`, `ApunteakDeck.tsx`…), ni el CSS, ni los temas 10/13/14/23/24, ni los tests, ni los
scripts, ni `plate-kit.ts`, ni los `blue-*.json`, ni las figuras.

Si crees que hace falta tocar algo de eso, **no lo hagas**: explícalo en el informe. Tampoco hagas
commit ni push, ni uses subagentes.

## 4. Reglas del contenido (✔ = lo comprueba un test o un script)

1. ✔ **Cada frase** de los apuntes (menos `title`, `toc`, `h1`, `h2`) se cita en algún `notes` del lead,
   de un paso o de un aviso. Rango en un párrafo: `'w11/2.1/p3/s1-s4'`. Copia los ids de
   `show-notes.ts`; **no inventes ninguno**.
2. ✔ **Lo que dices = lo que citas** (`fact-check.ts`). Un paso cita solo las frases que resume, y
   resume **todo** lo que cita: todos los nombres, números y epónimos. Al final, relee cada paso al lado
   de sus frases.
3. **Todo lo de los apuntes aparece** (regla del dueño): puedes reordenar, quitar repeticiones o
   reformular para que se entienda mejor, pero ningún dato ni nombre se pierde. Un dato repetido en los
   apuntes se dice una vez, en su sitio, y se citan todas las frases que lo dicen.
4. **La prosa de los apuntes gana** a sus tablas, a sus esquemas y a tu conocimiento. Si chocan con
   los libros: el texto sigue los apuntes y añades un `warn` («Kontuz») citando la frase. Si los apuntes
   se contradicen entre sí: un `warn` que diga cuál es la versión correcta y por qué.
5. ✔ **Azul.** Pon las frases azules en **pasos propios**: el paso entero sale «aurten aipatu gabea» y
   se pliega por defecto. Usa `[[u:…]]` solo para un trozo azul dentro de un paso mayormente negro. Una
   frase con `≥ 0.9` en el json, citada en un paso que no es azul, tiene que llevar `[[u:…]]`.
6. **Marcas** (✔ cerradas siempre):
   - `[[k:clave]]`: pocas, las que se preguntan;
   - `[[<grupo>:palabra]]`: el origen, con su color;
   - `[[x:lo que desaparece]]`;
   - `[[n:números]]`;
   - `[[u:azul]]`.

   Una frase con cinco marcas no destaca nada.
7. **Cada diapositiva** = una etapa del simulador, en orden (✔ al menos 1 `exam` y 1 `ask`):
   - `title`: la idea, corta;
   - `lead`: la idea en 1–2 frases;
   - `steps`: 3–8 pasos, con `head` de 2–5 palabras, `text` de 1–3 frases y `beat` = el beat que
     muestra lo que dice el paso, creciente;
   - `exam` (Gakoa): 2–4 líneas densas y exactas;
   - `ask`: 2–3 preguntas con respuesta exacta. **Nunca** preguntas de exámenes de otros años, ni
     mencionarlos;
   - `figures`;
   - `warn`: solo si hay trampa real.

   Si una etapa necesita dos diapositivas (como `zain-balbulak` y `eskuineko-aurikula` en el 10),
   pártela por beats.
8. ✔ `section` empieza por un número de sección de los apuntes; todas las secciones en `sections`.
9. **Repasos** (`{ kind: 'recap', id, recap }`) al final de cada bloque grande. ✔ Las etapas de un
   repaso son seguidas, cada una en un solo repaso, el repaso termina en su última etapa, tiene 1–3
   líneas clave de ≤ 200 caracteres y ≤ 4 columnas.
10. **Euskera** de los apuntes y de `w10.ts`, con los mismos términos. Nada de castellano ni inglés en
    la interfaz.

## 5. Reglas de las láminas

1. Marco 300×190, línea media x = 150.
   - Las formas van en la franja central.
   - Los nombres van solo en las columnas: `labelAt` con x ≤ 92 o x ≥ 208 (o x = 150 debajo del
     dibujo, como «Anastomosiak» en el 10).
   - `pin` es un punto **dentro** de la estructura, nunca en un borde compartido.
2. **Cada lámina copia la composición de la figura de los apuntes de su etapa**, simplificada: misma
   vista, mismos lados, mismas proporciones a grandes rasgos. Así el alumno conecta la figura con la
   teoría (lo pidió el dueño). Si no hay figura, la vista del 3D del simulador en esa etapa.
3. Las partes aparecen en el beat en que la narración las nombra (`at`). Luego pueden adelgazar
   (`thinAt`), desaparecer (`goneAt`) o cambiar de nombre (`renamed`). Lo que el texto de un paso nombra
   se ve y está nombrado en la lámina en ese paso.
4. **Sin flechas, círculos ni recuadros para señalar**: se ilumina la propia estructura. Las `flow`
   son para movimientos y flujos reales (sangre, plegamientos, migraciones).
5. Contexto anatómico suave (pared, tubo neural, faringe, cráneo…), sin nombre salvo que la narración
   lo diga.
6. Colores por origen (sección 2). Lo que es solo contexto, en gris o en color de pared.
7. Último beat: 8–14 nombres por lámina, sin solapes (✔ `label-check.ts`).

## 6. Proceso

1. Trabaja **un tema cada vez**, en este orden: 11, 12, 15, 16, 17, 18, 19, 21, 20, 22.
   - Un tema no está terminado hasta que pasan sus comprobaciones (sección 7) y has mirado sus
     capturas.
   - Solo entonces empiezas el siguiente.
   - Si te quedas sin contexto o sin tiempo, para **al final de un tema** y entrega el informe de los
     terminados. Es mejor tener 4 temas perfectos que 10 a medias.
2. Antes de escribir un tema, pon en `docs/handover/apunteak-progress.md` su tabla:
   etapa → frases → figuras → repaso.
3. Por cada diapositiva:
   - escribe el texto citando frase a frase;
   - haz la lámina sincronizada con los beats, mirando su figura;
   - repasa el texto contra la lámina en los dos sentidos.
4. Al terminar un tema, añade en `docs/handover/apunteak-progress.md`:
   - las salidas de la sección 7;
   - la lista de nodos sin `structureId`;
   - los números de `fact-check` que mantienes, cada uno con el id y el texto de la frase que lo dice.

## 7. Comprobaciones obligatorias (por tema; pega las salidas reales)

```
npx tsc --noEmit -p .
npx vitest run tests/apunteak.test.ts tests/sim-scheme.test.ts
npx eslint content/apunteak content/sim-scheme components/shell/NavMenu.tsx
npx tsx scripts/apunteak/label-check.ts <id>
npx tsx scripts/apunteak/fact-check.ts <id>
```

- `tsc`, `vitest`, `eslint` y `label-check`: limpios. Si un test falla, arregla el contenido, **nunca
  el test**.
- `fact-check` saca cada número que no está en las frases citadas.
  - Ya entiende números con letras («bi», «hiru»…), fracciones («bi herenak» = 2/3, «⅕»), «bi buelta
    eta erdi» = 2,5 y referencias a secciones («3.1 atalean»). Con `--show` imprime las frases citadas
    debajo de cada aviso.
  - Si un dato está en otra frase de los apuntes, cítala también en ese paso. Un cálculo tuyo («aste bat
    beranduago» → «6. astea») no vale: escribe lo que dicen los apuntes.
  - Todo lo demás es invención: quítalo.

Capturas (servidor de desarrollo en `http://localhost:3000`; si no está, `npm run dev`):

```
node scripts/apunteak/plate-shots.mjs <id> docs/handover/shots/apunteak-<id>
node scripts/apunteak/plate-shots.mjs <id> docs/handover/shots/apunteak-<id>-1024 1024 768
```

Cada captura muestra una diapositiva en su último paso. **Ábrelas todas** y comprueba en cada una:

- [ ] ningún nombre encima de otro, de una forma importante o del pie;
- [ ] cada línea guía acaba dentro de su estructura;
- [ ] lo que hay a cada lado coincide con las palabras de la vista;
- [ ] la lámina se parece a la figura de los apuntes de esa etapa y se entiende sin leer el texto;
- [ ] los colores coinciden con el origen y con las palabras coloreadas del texto;
- [ ] el script no imprime errores de página.

Comprueba también en el simulador el modo Eskema de una etapa de cada tema:
`/astea/<id>?etapa=<etapa>`, botón «Eskema» abajo. El árbol tiene que crecer, las filas tienen que
encender su pieza 3D y la lámina no puede tener solapes.

## 8. Informe final (en castellano)

1. Temas terminados y temas no terminados, sin rodeos.
2. Para cada tema terminado:
   - las salidas pegadas de la sección 7;
   - los `warn` añadidos (id de la frase + texto);
   - los nodos sin `structureId` y por qué;
   - las figuras no usadas y por qué;
   - los números de `fact-check` mantenidos, con su frase.
3. Dudas anatómicas o de euskera sin resolver, con `archivo:línea`.
4. `git status --short` pegado: solo pueden aparecer los archivos de la sección 3 y
   `docs/handover/apunteak-progress.md` y `docs/handover/shots/`.

No digas que algo funciona si no lo has ejecutado y visto. Lo que no hayas comprobado: «NO COMPROBADO».
