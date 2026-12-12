# Prompts para terminar «Apunte bisualak» (2026-12-10)

Hay tres prompts, uno por sesión, y se lanzan en este orden: **A** (temas 7–9), **B** (temas 17–18) y **C** (ids 19–22).
Cada uno se copia desde «Eres…» hasta su final. Antes de empezar, cada sesión lee entera la «Base común»
de este archivo.

Estado al escribir esto:
- Los mazos 10–16, 23 y 24 están hechos y llegan al nivel del 13.
- Nada está en git desde 4c98042: el dueño decide el commit.
- **Actualización (2026-12-10, noche):**
  - **Tema 7: HECHO.** Está en `w7.ts` y `scheme7-*.ts`, registrado en el mazo y en el simulador. Pasa
    todos los comprobadores y tiene capturas en `docs/handover/shots/apunteak-7(-1024)`.
  - **Datos de 7, 8 y 9:** el azul (`blue-7/8/9.json`), las figuras (`public/apunteak/7–9/`) y el mapa
    `NOTES` del test ya están hechos. El paso «Primero, preparar los datos» del Prompt A ya no hace falta.
  - **Tema 8: empezado.** Solo existe `content/apunteak/scheme8-nodes.ts` (borrador de nodos, sin
    registrar). Faltan `w8.ts`, `scheme8-plates.ts` y `scheme8.ts`, y el registro.
  - **Figuras del tema 8:** `irudia-1` es el índice (no usarla) y `irudia-8` es un duplicado de
    `irudia-7`.
  - **Mapas previstos para el tema 8:**
    - el corte transversal del tronco del tema 7 para `jatorriak`, `ornoa` y `saihetsak`;
    - el cráneo visto desde arriba (delante arriba) para `buru-ganga` y `kondrokraneoa`;
    - la cabeza de lado para `errai-kraneoa`;
    - los dos miembros, uno al lado del otro, para `gorputz-adarrak`;
    - un hueso largo para `hezur-luzeak`;
    - la columna en corte coronal para `bizkarrezurra`;
    - dos paneles (mintzezkoa / endokondrala) para `hezurtzapena`.
  - **Ojo, tema 8:** el simulador dice que el cartílago costal viene «del esclerotoma», pero la prosa de
    los apuntes dice «del pareta-orria» y manda la prosa.
  - **Para cambiar de vista dentro de una etapa** (sagital → transversal, como en `diafragma-eraketa`):
    dibuja las partes que desaparecen como `organ` con la función `band()` de `scheme7-plates.ts`. Las
    `vessel` dejan una traza punteada.

---

## Base común (léela entera antes de escribir nada)

**Proyecto.** EnbrioAtlas: Next.js 16, React 19 y TypeScript. El repo está en
`C:\Users\aitor\Downloads\1 MEDICINA`. La interfaz va en euskera; el informe, en castellano.

**El dueño ha pedido esto, literalmente:**
- «El del tema 13 me ha gustado bastante»: los otros temas tienen que llegar a ese nivel.
- «Los dibujos tienen que ser más entendibles».
- «TODO lo que aparece en los apuntes tiene que aparecer». Puedes reorganizar, quitar repeticiones o
  reformular, pero nunca quitar información.
- **Cada paso tiene su propio dibujo.**
- Lo azul se salta solo y se marca en azul.
- **Prohibido:** material de exámenes de otros años, flechas o recuadros para señalar, y quitar nombres.

**Léelo antes de empezar, en este orden:**
1. `docs/handover/apunteak-marrazki-estandarra.md`: el estándar de dibujo del 13 y sus herramientas
   (`solid`, `studyPlate`, el mapa único por tema y las líneas `rules`).
2. `docs/handover/PROMPT-gemini-apunteak-11-22.md`, **secciones 0 a 7**: el formato, las reglas del
   contenido, las reglas de las láminas, los archivos que se entregan y el registro. Todo sigue en vigor,
   con dos diferencias:
   - el modelo ahora son `w12.ts` + `scheme12-plates.ts` (la escalera de arcos) y el tema 13
     (`content/sim-scheme/plates13.ts`), no el 10;
   - sí puedes usar `studyPlate` y `solid`.
3. Modelos: `content/apunteak/w12.ts`, `w13.ts` y `scheme12-plates.ts`.

**Nivel de dibujo, el del tema 13:**
- Un solo mapa por tema. Las mismas estructuras quedan en el mismo sitio de una diapositiva a otra.
  Define el mapa con constantes y funciones antes de `RAW`, como `XR`, `rungR` y `LADDER` en el 12.
- El sujeto se dibuja con trazos `vessel` gruesos, de 4 a 14 px. Usa los `organ` solo para contexto, o
  márcalos `solid: true`.
- Un color fuerte por origen.
- El dibujo crece y nunca se reinicia. Lo que desaparece queda como traza discontinua.
- Como mucho, 10 nombres al final.
- Los movimientos se dibujan con `flow`.
- Exporta siempre así:
  `PLATES_N = RAW.map(studyPlate).map((pl) => ({ ...pl, parts: spreadLabels(pl.parts) }))`.

**Comprobaciones por tema** (pega las salidas reales en el informe; no lo des por terminado si alguna falla):
```
npx tsc --noEmit -p .
npx vitest run tests/apunteak.test.ts tests/sim-scheme.test.ts tests/visibility.test.tsx   (tarda ~10 min: en segundo plano)
npx tsx scripts/apunteak/label-check.ts <id>
npx tsx scripts/apunteak/fact-check.ts <id>
npx tsx scripts/apunteak/step-check.ts <id>      # cada paso con su dibujo
npx tsx scripts/apunteak/blue-mix-check.ts <id>  # un paso azul plegado no esconde texto negro
npx tsx scripts/apunteak/clarity-check.ts <id>   # tamaño, grosor, nombres, manchas pálidas
node scripts/apunteak/plate-shots.mjs <id> docs/handover/shots/apunteak-<id> --steps
```

**Lecciones aprendidas:**
- Si un paso no añade nada al dibujo, ponle una línea `rules` en su beat.
- Nunca fusiones un paso todo azul con uno negro: el paso fusionado se pliega y esconde lo negro.
- Si un paso es azul pero deja palabras negras fuera de `[[u:…]]`, ya no se pliega (`stepNotTaught`).
- Una regla o un paso no puede tener un beat mayor que el último beat de su etapa: el test falla.
- `labelAt` va en las columnas: x ≤ 92 o x ≥ 208.
- Abre las capturas tú mismo, a 1440 y a 1024 px.

**No toques:**
- el simulador, las escenas, `content/weeks/*` ni `content/notes-text/*`;
- los componentes;
- los tests, salvo el mapa `NOTES`;
- los mazos ya hechos.

No hagas commit ni push. No uses subagentes.

**Informe (en castellano):**
- qué temas están terminados y cuáles no;
- las salidas pegadas de las comprobaciones;
- los `warn` añadidos;
- las figuras que no has usado;
- `git status --short`.

Lo que no hayas comprobado, márcalo «NO COMPROBADO».

---

## Prompt A: temas 7, 8 y 9

Eres el desarrollador de EnbrioAtlas. Lee la «Base común» de
`docs/handover/PROMPT-apunteak-falta.md` y cúmplela.

Tarea: construir los mazos de «Apunte bisualak» de los **temas 7, 8 y 9**, por este orden y uno cada vez.
El 7 (cavidades corporales) es el que más cuesta a los alumnos y se enseña a los profesores, así que es
el más importante.

**Primero, preparar los datos (todavía no existen para 7–9):**
1. El azul: `content/apunteak/blue-7.json`, `blue-8.json` y `blue-9.json`, generados con
   `scripts/apunteak/blue.py`. Lee su cabecera y fíjate en cómo se generó `blue-10.json`. El PDF de los
   apuntes es el que dice `content/notes-text/manifest.json`.
2. Las figuras: `public/apunteak/7/`, `8/` y `9/` (`irudia-N.jpg`). Extráelas del mismo PDF, igual que
   las de `public/apunteak/10/`.
3. En `tests/apunteak.test.ts`, añade 7, 8 y 9 al mapa `NOTES` (importa `w7`, `w8` y `w9` de
   `content/notes-text`, como los otros).

**Después, cada tema:**
- Archivos `w<N>.ts`, `scheme<N>-nodes.ts`, `scheme<N>-plates.ts` y `scheme<N>.ts`.
- Regístralos en `content/apunteak/index.ts` y en `content/sim-scheme/index.ts`.
- Sincroniza los pasos con las etapas del simulador: `npx tsx scripts/apunteak/show-stages.ts <N>`.
- Las frases salen de `npx tsx scripts/apunteak/show-notes.ts <N>`.
- `structureId` de `content/weeks/week<N>*-structures.ts`.

**Mapa por tema:**
- **Tema 7:** un corte transversal del tronco que se repite en todas las diapositivas. Pared, mesodermo
  intraembrionario, celoma, hojas somática y esplácnica, intestino y mesos. Después, el septo transverso,
  los pliegues pleuropericárdicos y pleuroperitoneales, y el diafragma, siempre en los mismos sitios.
- **Temas 8 y 9:** elige un mapa que se mantenga y explícalo en el informe antes de dibujar.

Abre las figuras de los apuntes de cada etapa y copia su composición.

---

## Prompt B: temas 17 y 18 (cabeza y cuello)

Eres el desarrollador de EnbrioAtlas. Lee la «Base común» de
`docs/handover/PROMPT-apunteak-falta.md` y cúmplela.

Tarea: construir los mazos de «Apunte bisualak» de los **temas 17 y 18**, por este orden.

**Datos que ya existen:**
- `content/apunteak/blue-17.json` y `blue-18.json`;
- `public/apunteak/17/` y `18/`;
- `NOTES` en el test;
- los datos de cada tema en `docs/handover/apunteak-11-22-datos.md`.

**Archivos y registro:** como en la sección 3 de `PROMPT-gemini-apunteak-11-22.md`.

**Mapa:** una vista lateral de los arcos faríngeos (I–VI), con las bolsas por dentro y los surcos por
fuera, que se repite en todas las diapositivas. Los colores de los arcos son los mismos del embrión al
adulto: mira `content/weeks/week17*-structures.ts` y `week18*`. Cada derivado aparece en el color de su
arco.

Las capas que salen de los arcos son las que estén aprobadas: mira la memoria `topic17-18-head-neck` y
`docs/handover/topic-17-18-status.md`.

Al terminar el 18, revisa que las diapositivas de los dos temas usan el mismo mapa.

---

## Prompt C: ids 19, 20, 21 y 22 (temas 19 y 20, dos grupos)

Eres el desarrollador de EnbrioAtlas. Lee la «Base común» de
`docs/handover/PROMPT-apunteak-falta.md` y cúmplela.

Tarea: construir los mazos de «Apunte bisualak» de los **ids 19, 21, 20 y 22**, en este orden.

**Ids:**
- 19 = tema 19, grupo 32;
- 20 = tema 20, grupo 32;
- 21 = tema 19, grupo 31;
- 22 = tema 20, grupo 31.

Lee la sección 2 de `PROMPT-gemini-apunteak-11-22.md` y la memoria `class-31-32-versions`.

Cada id tiene sus propios apuntes, sus etapas y su mazo:
- en el código usa siempre el id;
- en el texto nunca escribas «21. gaia».

Puedes reutilizar el mapa y los dibujos del 19 en el 21, y los del 20 en el 22, pero solo en las etapas
con el mismo id de etapa y comprobando frase a frase los apuntes de ese id.

**Datos que ya existen:**
- `blue-19.json` a `blue-22.json`;
- `public/apunteak/19/` a `22/`;
- `NOTES`;
- `docs/handover/apunteak-11-22-datos.md`.

Al terminar, en `components/shell/NavMenu.tsx`, cambia la nota de «Apunte bisualak» a
`'apunteak diapositibaka, eskema eraikiz (7.–22. gaiak)'`.

**Mapa:** decídelo con la figura principal de cada tema y mantenlo en todas sus diapositivas.
