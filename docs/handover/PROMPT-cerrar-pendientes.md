# Prompt: cerrar los pendientes de EnbrioAtlas (temas 1–14, 21 y 22)

Copia desde la línea de abajo hasta el final.

---

Trabajas en EnbrioAtlas, una app en euskera para estudiar embriología (Next 16.4, React 19, motor 3D propio en WebGL, vitest), en `C:\Users\aitor\Downloads\1 MEDICINA`, rama `claude/festive-maxwell-r8h6an`. Escribe al dueño en español. Los textos de la app van en euskera.

## Qué tienes que hacer

Cerrar la lista de pendientes de abajo y nada más: no abras frentes nuevos. Viene de una pasada que subió los primeros temas al nivel de los últimos. El dueño quiere que todo se entienda perfectamente, con acabado profesional, como una sola experiencia seguida y sin cortes, donde el alumno nunca se pierda. Solo mejoras claras: si un cambio no queda mejor que lo que había, se deshace.

Trabaja tú solo. No lances subagentes salvo que el dueño lo pida en tu sesión. Si te pone una hora límite, a esa hora paras, también tú.

## Antes de tocar nada

1. **Espacio y memoria.** Al escribir esto, C: tenía 0,2 GB libres, con un archivo de paginación de 29 GB. Comprueba el espacio. Si quedan menos de 15 GB, pide al dueño que reinicie Windows y libere sitio antes de compilar. Mientras tanto puedes avanzar con el servidor de desarrollo.
   - No borres nada que no hayas creado tú. `.next/dev` lo usa el servidor de desarrollo.
   - Nunca dos compilaciones a la vez.
2. **Git.** Hay unos 280 archivos sin commit, y parte es trabajo propio del dueño (Irudiak, course figures, image-priority, `.claude/launch.json`, `tsconfig.json`, `public/irudiak-pdf` y más). No hagas commit, stash, reset ni checkout de nada. Antes de editar un archivo, guarda una copia en tu carpeta temporal: deshacer con git borraría trabajo ajeno.
3. **Lee, en este orden:**
   - `AGENTS.md`: esta versión de Next no es la que conoces. Consulta `node_modules/next/dist/docs/` antes de escribir código propio de Next.
   - `docs/handover/pass-1-14.md`: estado y pendientes.
   - `docs/quality/3d-quality-bar.md`: el listón de calidad.
   - `docs/handover/topic-7-flow.md`: plan detallado del tema 7.
   - `docs/handover/pass-1-14-files/topic-14-handover.md`.
   - En `C:\Users\aitor\.claude\projects\C--Users-aitor-Downloads-1-MEDICINA\memory\`, las reglas del dueño: `never-get-lost`, `linear-flow-no-reentry`, `continuity-standard`, `keep-all-labels`, `no-drawn-pointers`, `anchor-inside`, `narrated-actions-shown`, `visibility-guard`, `notes-prose-wins`, `high-end-3d`, `3d-regressions-checklist`, `mesh-guard`, `perf-guard`, `target-pc-tablet`, `no-past-exams`.
4. **Estado de partida.** Ejecuta `npx tsc --noEmit -p .` y `npx vitest run` (unos 8 minutos, en segundo plano) y apunta qué falla antes de tus cambios. Tras las últimas ediciones no se pudo pasar ninguno de los dos completo, por falta de memoria.

## Cómo ver lo que haces

El servidor de desarrollo del puerto 3007 (`dev-alt` en `.claude/launch.json`) sirve el código actual sin compilar. Puede que ya esté encendido. Si no, arráncalo. Si ya estaba, no lo pares.

Las herramientas están en `docs/handover/pass-1-14-files/tools/`. Se usan desde Git Bash y en la carpeta del proyecto. `T` es tu carpeta temporal, con ruta `C:/…`:

```bash
export T=C:/Users/aitor/AppData/Local/Temp/enbrio PORT=3007
K=docs/handover/pass-1-14-files/tools
# Capturas de una etapa en varios momentos (0..1) -> $T/a.jpg
bash $K/shoot.sh 14 arnas-zuhaitza 0.06,0.3,0.55,0.8,0.98 3 760
# Lo mismo en tableta
bash $K/shoot.sh 14 arnas-zuhaitza 0.3,0.8,0.98 3 500 --vw 768 --vh 1024
# Paso de una etapa a la siguiente, fotograma a fotograma -> $T/fl/<etapa>.png
bash $K/flight.sh 7 zeloma,septum-transversum
# Imagen rápida de un modelo sin navegador -> $T/any.jpg (formato en any-jobs-example.json)
bash $K/any.sh week7/diaphragm-model diaphragmModel DI0 $T/jobs.json 3 700
```

- `probe-fps.mjs <base> <tema> <etapa> <segundos> <inicio 0..1>` mide la fluidez. Solo vale sobre una compilación de producción y con la máquina tranquila. El último argumento es una fracción de la etapa, no segundos. `PLAY=1` pulsa reproducir.
- Para compilar: `NEXT_DIST_DIR=.next-perf npx next build` y luego `NEXT_DIST_DIR=.next-perf npx next start -p 3130`. La compilación modifica `tsconfig.json` y `next-env.d.ts`: cópialos antes y restáuralos después. Borra `.next-perf` al terminar.
- Si una captura sale con nombres pero sin modelo, repítela: ocurre con la máquina cargada.
- `any.sh` crea `tests/zz-any.test.ts` y lo borra al acabar. Comprueba que no quede.
- Windows rechaza los comandos muy largos: escribe los archivos con tu herramienta de edición.

## Reglas que no se negocian

- No se quita ningún nombre. Cada uno aparece cuando el texto lo dice, y su punto cae bien dentro de su propia estructura visible.
- Nada de aros, recuadros discontinuos ni flechas sueltas para señalar: brilla la propia estructura.
- La cámara nunca corta. Todo cambio de vista o de etapa se puede seguir.
- Lo que el texto cuenta que ocurre, se ve ocurrir. Lo que se menciona, está a la vista.
- Piezas opacas. Lo transparente o a medio desvanecer se ve negro sobre este fondo: haz que las cosas crezcan, se retraigan o se corten.
- Las caras traseras no se dibujan, así que importa el orden de los triángulos. La clave de `cachedMesh` debe incluir todos los datos de los que depende la malla. Todo campo de pose necesita valor por defecto.
- No cambies el número ni el orden de los pasos (`beats`): los identificadores de las preguntas dependen del índice.
- Las vistas 2D se conservan como alternativa.
- Manda la prosa de los apuntes, por encima de sus tablas y de tu conocimiento general. Ninguna mención a exámenes anteriores.
- No importes CSS desde una escena: los estilos van en `app/polish/*.css`.
- `components/scenes/week14/common.tsx` (`poseStage`) lo comparten casi todos los temas (1–7 y del 14 en adelante): amplíalo solo si hace falta, sin cambiar lo existente.
- Es una app para PC y tableta: comprueba a 1440, 1024×768 y 768×1024.

## Pendientes, en este orden

### 1. Tema 14: árbol bronquial (`arnas-zuhaitza`)
`spec25` en `components/scenes/week14/Lung3D.tsx`, modelo en `tree-model.ts`. Visto a 1440 en nueve momentos: el modelo funciona (`tools/topic-14-tree-1440.jpg`). Falta:
- Último paso: «Laringea» y «Trakea» salen abajo a la derecha y sus líneas cruzan el pulmón. Colócalas a la altura de la laringe, mejor a la izquierda.
- Cuarto paso: el subtítulo de «Bronkio tertziarioak» es tan largo que su caja tapa el árbol. Acórtalo, porque la nota del paso ya lo cuenta.
- La leyenda de colores cae sobre la tráquea y la pared. La pared de fondo es una losa granate apagada.
- Ver las dos medidas de tableta.
- El paso a `albeoloak` (`spec26`, `acinus-model.ts`) debe poder seguirse: del árbol entero a un bronquio segmentario. El plan está en `topic-14-handover.md`.

**Hecho cuando** ningún nombre tapa el modelo, las líneas no cruzan los pulmones y el paso a los alvéolos se sigue en `flight.sh 14 arnas-zuhaitza,albeoloak`.

### 2. Tema 14: mesenterio (`mesenterioa`)
Modelo en `gut3d.ts`. La cavidad ya es opaca y aparece en pantalla (`tools/topic-14-mesenterioa-1440.jpg`), pero el conjunto sigue flojo:
- El cuerpo alrededor es casi negro.
- El recuadro del corte tapa la parte baja del modelo.
- Los mesenterios son láminas de cristal.
- La línea de «Errai peritoneoa» cruza media pantalla.

Mejora eso. Si la cavidad nueva no te convence, la versión anterior está en `pass-1-14-files/topic-14-gut3d.before.txt`.

**Hecho cuando** en cada paso se distinguen a simple vista cavidad, peritoneo parietal, peritoneo visceral y mesenterio.

### 3. Tema 14: órganos casi negros
Etapas del intestino anterior: `aurreko-mesogastrioa`, `gibela`, `gibel-lotailuak`, `poltsa-omentala`, `atzeko-mesogastrioa`, `duodenoa`, `behazun-xixkua` y `area`.
- **Causa:** en `foregut-model.ts`, `solid` (línea 350) baja los órganos no iluminados a cerca de un 25 % de opacidad. La elipse del septum está en la línea 690.
- **Propuesta:** que `solid` valga 1. Donde haya que ver algo detrás de un órgano, ábrelo, córtalo o mueve la cámara.
- Captura todas las etapas antes y después: usan el mismo modelo y arreglar una puede tapar algo en otra.
- Mira también, al menos una vez, estas nueve etapas que nadie revisó: `area-hodiak`, `bitarteko-hestea`, `heste-lakioa`, `hernia-fisiologikoa`, `peritoneo-egiturak`, `atzeko-hestea-eratorriak`, `kloaka`, `eratorrien-kokapena` e `irrigazioa`. `irrigazioa` ya se rehízo y debe quedar como está. En las demás arregla solo fallos claros.

### 4. Tema 7: que no haya saltos
Es el tema que más les cuesta a los alumnos y el primero que ven los profesores. Orden de las etapas: `zeloma`, `septum-transversum`, `peritoneo-barrunbea`, `pleura-perikardioa`, `diafragma-eraketa`, `diafragma-heldua`. Las seis tienen vista 3D con la misma clave de continuidad, `CONT7` (`Trunk3D.tsx`). El razonamiento y los puntos del código están en `topic-7-flow.md`.
- **`zeloma` → `septum-transversum`** va de 3D a 2D y vuelve a 3D (`tools/topic-7-crossing-zeloma-septum.png`). En `content/weeks/week7.ts`, pon `view: '3d'` en el primer paso del septum y `view: 'sagitala'` en el segundo, porque un paso sin `view` hereda el anterior y el tronco no tiene somitas. Da a la vista `sagitala` del septum (línea 202; hay otras dos con ese nombre) un `bridges` desde `'3d'` con `section: true` y `look: 'side'`. El tipo está en `lib/sim/types.ts` y hay ejemplos en `content/weeks/week10-derivs.ts`.
- **`pleura-perikardioa` → `diafragma-eraketa`** abre en la vista 2D `jaitsiera`. Misma receta, con un `bridges` desde `'pleura-perikardioa/3d'`.
- **`septum` → `peritoneo` → `pleura`:** el tronco se desvanece. Debe seguir sólido, cortándose más abajo mientras la cámara viaja. Compartir el sitio `trunk7` sin más rompe las poses de `staged()`; el plan explica por qué y cómo resolverlo. `tests/notes.test.ts` exige que la etapa abra con el plegamiento de los apuntes, así que esa repetición se queda.

**Hecho cuando** ninguno de los cinco pasos entre etapas tiene un corte ni un fundido a oscuro en `flight.sh`.

### 5. Tema 7: tres imágenes flojas
Referencia: `tools/topic-7-zeloma-peritoneum-1440.jpg`. Apuntes: `tools/topic-7-notes.txt` y `tools/topic-7-notes-figures.jpg`.
- **`zeloma`, paso 3** (`Coelom3D.tsx:127`): la cámara recorta el embrión. Propuesta sin probar: `cam(18, 58, 5, [0.12, -0.5, -0.36])`.
- **`peritoneo-barrunbea`, paso 5** (`Peritoneum3D.tsx:122`): la cámara recorta el modelo, los riñones parecen torres y los vasos renales, barras sueltas. Propuesta de cámara sin probar: `above(-22, 54, 4.2, [0, -0.5, 0])`. Además, no bajes el tejido de detrás: muestra riñones, cava, aorta y vasos sobre la cara del corte, detrás de la línea verde.
- **`peritoneo-barrunbea`, paso 7:** la cavidad parece una piscina verde. Mantén el fondo bajo e ilumina las dos hojas.

### 6. Tema 6: tirones en «Karenaren zirkulazioa»
Etapa `karena-aterminoa`, función `PlacentaCirculation` en `components/scenes/week6/Placenta.tsx` (máscara en la línea 144). Va a 25–82 fps; su vista hermana, estática, a 106.
- **Causa:** la máscara difuminada `m-slab` se repinta cada vez que se mueven los puntos de sangre. Al quitarla, en una prueba, subió a 87 fps.
- **Arreglo escrito sin verificar:** `pass-1-14-files/topic-6-Placenta.attempt.txt` y `topic-6-placentaSection.attempt.txt`. Separa la placenta fija de los puntos en dos capas. Compáralo con los archivos actuales antes de usarlo.
- Con él puesto fallaron 2 tests de visibilidad o etiquetas, con la máquina saturada: averigua si son culpa suya.
- No cambies la definición de `m-slab` en `components/kit/Defs.tsx`: la usan otros temas.

**Hecho cuando** se ve igual que antes y, en producción, va cerca de su vista hermana.

### 7. Temas 21 (oído) y 22 (ojo)
Sus identificadores internos son 23 y 24: carpetas `week23` y `week24`, y rutas `/astea/23` y `/astea/24`. Hay dos correcciones que pasan los tests pero que nadie ha visto, por eso no están aplicadas:
- **Oído, `gongoil-estatoakustikoa`:** `git apply docs/handover/pass-1-14-files/topic-21-ganglion.patch.txt` (comprobado que entra limpio). El ganglio se divide en vez de fundirse en otro.
- **Ojo, `ikusmen-nerbioa`:** `topic-22-stalk-model.attempt.txt` sustituye a `components/scenes/week24/stalk-model.ts`. Los vasos se estrechan y ensanchan en vez de desvanecerse. Guarda antes el actual, que tiene cambios sin commit.

Aplica cada una, mira los fotogramas intermedios y quédatela solo si mejora. Después haz los tres primeros puntos de cada lista, `topic-21-ear-todo.md` y `topic-22-eye-todo.md`. Se escribieron leyendo el código, sin imágenes: confirma cada fallo en pantalla antes de arreglarlo. El resto de esas listas queda fuera de este encargo.

### 8. Tema 4: un vistazo
«Tarteko hestea», «Amnios moztua» y «Tolespen neurala» ya están en `components/scenes/week4/Fold3D4.tsx` (líneas 114 y 155, 231 y 242). Míralos en pantalla y, si están bien, quítalos de la lista de pendientes del tema 4.

## Comprobación final

1. `npx tsc --noEmit -p .` y eslint de tus archivos, limpios.
2. Después de cada bloque, los tests de ese tema: `visibility`, `anchors3d`, `labels`, `mesh-guard`, `notes` y `topic7-*` o `topic14-*`. En el tema 7, además, `view-of-beat`, `view-changes` y `klasea-views`. En 21 y 22, `perf-guard` y `trace-guard`. El filtro `-t "14"` también coincide con otros nombres: usa `-t "14. gaia"`.
3. Al final, `npx vitest run` completo. `registry-meta` y `belortzioak-links` regeneran su JSON y fallan una vez tras cambiar contenido: pásalos dos veces. No cambies un límite o una excepción de un test para que pase sin explicarlo en el informe.
4. Fluidez en producción, con la máquina tranquila: las seis etapas del tema 7 (`diafragma-heldua` dio 88 fps con parones, medida con la máquina cargada), `arnas-zuhaitza`, `albeoloak` y la circulación del tema 6. Referencia: unos 110 fps y casi ningún fotograma de más de 50 ms.
5. Mira tú mismo las capturas de cada etapa cambiada, en las tres medidas y a mitad de movimiento, antes de darla por hecha.

## Al terminar

- Actualiza `docs/handover/pass-1-14.md` (quita lo cerrado y deja lo que quede) y las notas de los temas tocados.
- Borra tus compilaciones y tus temporales, para los servidores que hayas arrancado tú, comprueba que no quede ningún `tests/zz-*` y restaura `tsconfig.json` y `next-env.d.ts`.
- Informa al dueño en español, breve y claro: qué queda cerrado, con capturas de antes y después; qué no, y por qué; y los resultados exactos de tests y fluidez. Si algo no lo has visto en pantalla, dilo.
- No hagas commit: pregúntale si lo quiere.
