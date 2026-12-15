# EnbrioAtlas · Simulación v4

**Guía para estudiar y revisar el simulador · 12 de diciembre de 2026**

Una buena comprobación para cada escena consiste en detenerla a mitad de camino y pedir al alumno que señale el origen de una estructura, anticipe dónde acabará y explique qué referencia ha usado para reconocerla. Si tiene que esperar a que aparezca el nombre, aún conviene trabajar ese paso.

## Una primera vuelta en seis minutos

Los enlaces de esta tabla abren la versión local del simulador en el ordenador que la ejecuta. Para probarlos después de encender el equipo, ejecuta `npm run dev` en la carpeta del proyecto y comprueba que la dirección termina en el puerto 3000. La galería de 88 imágenes funciona sin servidor.

| Tiempo | Abre en el simulador | Prueba de comprensión |
| --- | --- | --- |
| 1 min | Tema 1 · [Zigotoaren segmentazioa](http://localhost:3000/astea/1?etapa=segmentazioa&une=0.985&ikuspegia=3d) y [Blastozistoaren eraketa](http://localhost:3000/astea/1?etapa=blastozistoa&une=0.66&ikuspegia=3d) | Distingue la masa interna de la externa. Localiza la primera cavidad y vuelve hacia atrás hasta que deje de verse. |
| 1 min | Tema 3 · [Gastrulazioa](http://localhost:3000/astea/3?etapa=gastrulazioa&une=0.439&ikuspegia=3d) | Sigue una célula hasta el fondo del surco. Compara el conjunto con la lámina de clase y señala qué células permanecen en superficie. |
| 1 min | Tema 4 · [Neurulazioa](http://localhost:3000/astea/4?etapa=neurulazioa&une=0.951&ikuspegia=3d) | Pausa antes de que se cierre el último neuroporo. Explica cuál sigue abierto usando las dos secciones pequeñas. |
| 1 min | Tema 14 · [Area](http://localhost:3000/astea/14?etapa=area&une=0.423&ikuspegia=3d) | Conserva la punta azul a la vista durante el giro y localiza la unión del brote con el colédoco. Identifica después cabeza, cuerpo y cola. |
| 1 min | Tema 17 · [Lehen arkua](http://localhost:3000/astea/17?etapa=lehen-arkua-kartilagoak&une=0.213&ikuspegia=3d) | Abre **Ebakidura ireki** y pulsa **Hezurtzea**. Alterna **Aurrekoa** y **Atzekoa**. Señala hueso, cartílago y mesénquima en ambas secciones. |
| 1 min | Temas 21 y 22 · [oído](http://localhost:3000/astea/23?etapa=entzumena&une=0.75&ikuspegia=3d) y [ojo](http://localhost:3000/astea/24?etapa=ikusmen-nerbioa&une=0.465&ikuspegia=3d) | En el oído identifica el cambio de vibración a señal nerviosa. En el ojo reconoce los mismos axones antes y después de girar el corte. |

## Cómo estudiar cada frase

1. En **Apunteak**, toca una frase vinculada. Si reúne varios acontecimientos, elige el fragmento literal. El simulador conserva el lugar de lectura y abre la fase y la vista correspondientes. **Esaldira itzuli** recupera la frase. Las ilustraciones de contexto están identificadas por separado.
2. En un paso con **Aztertu**, intenta contestar antes de mover el control. Arrastra para recorrer únicamente ese cambio o pulsa los extremos. Hay 200 intervalos de ajuste. Puedes volver, detener la reproducción o utilizar **0,5×**. Al cambiar de pestaña se detiene el ejercicio en curso.
3. Con **Gelako irudia**, abre la figura de los apuntes. **Parean jarri** permite mantener la referencia junto al modelo. Al girar la tablet, la figura puede situarse debajo. La lámina corresponde a la etapa y puede representar otro instante o plano.
4. En **Egiturak**, identifica las estructuras con los números sobre el mismo modelo. Usa los botones, el teclado del 1 al 5 o la imagen. Si fallas, contrasta tu elección, vuelve a intentarlo y repite las que te costaron con **Berrikusi**.
5. Con las preguntas guiadas activadas, **Ikusi ereduan** recupera la fase que permite razonar una respuesta. **Berriz saiatu** devuelve a la pregunta. Cambia la posición de las opciones y solo cuenta el primer intento. Las preguntas puramente verbales o sin una demostración clara mantienen la explicación escrita.

## Cobertura comprobada

Los 22 temas corresponden a 24 versiones internas. Los temas 19 y 20 existen para los grupos 31 y 32 con apuntes diferentes. Los recuentos de esta tabla suman ambas versiones. Las cifras de *Aztertu* cuentan pasos con un intervalo propio, una pregunta de observación y una explicación. *Láminas* cuenta etapas con una referencia de clase, aunque una misma figura pueda servir para varias etapas. Las dos columnas siguientes cuentan las preguntas de opción múltiple y las que permiten volver al modelo después de un error.

| Tema · grupo | Etapas | Pasos | Aztertu | Láminas | Preguntas | Con repaso visual | Qué debe poder explicar el alumno |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| 1 | 6 | 38 | 32 | 6 | 10 | 10 | Separar masa interna, cubierta y cavidad. Comparar además meiosis, folículo y espermiogénesis. |
| 2 | 4 | 35 | 27 | 4 | 6 | 6 | Seguir un núcleo cuando se incorpora al sincitio y orientar el corte de una vellosidad primaria. |
| 3 | 8 | 64 | 39 | 8 | 6 | 6 | Seguir una célula en el surco, la capa que permanece en superficie y el plegamiento de la notocorda. |
| 4 | 9 | 69 | 52 | 9 | 11 | 9 | Relacionar el perfil de cada neuroporo con la vista dorsal y los somitas con su corte. |
| 5 | 8 | 49 | 36 | 7 | 8 | 8 | Leer los extremos de la regla, comparar proporciones y ver por dónde retornan las asas. |
| 6 | 7 | 52 | 34 | 7 | 7 | 7 | Comparar las dos direcciones del intercambio y una zona afectada junto a otra que sigue activa. |
| 7 | 6 | 45 | 37 | 6 | 30 | 28 | Ver cómo desaparece el plano libre del mesenterio en la fijación secundaria. |
| 8 | 10 | 85 | 66 | 9 | 29 | 26 | Seguir mitades vecinas de esclerotomos antes de identificar vértebra y disco. |
| 9 | 11 | 93 | 47 | 8 | 18 | 13 | Situar las dos masas musculares del miembro y pasar de una pregunta a la vista de conducción cardíaca. |
| 10 | 10 | 70 | 34 | 10 | 24 | 15 | Reconstruir el asa siguiendo simultáneamente dos tramos del tubo y sus uniones. |
| 11 | 12 | 80 | 48 | 10 | 27 | 24 | Reconocer el borde del foramen oval y la lámina que hace de válvula. |
| 12 | 14 | 85 | 46 | 12 | 15 | 12 | Relacionar las ramas del sexto arco con las vías vasculares y los nervios recurrentes. |
| 13 | 16 | 117 | 99 | 15 | 15 | 15 | Seguir por separado el origen del ligamento redondo y del ligamento venoso. |
| 14 | 26 | 130 | 90 | 23 | 51 | 44 | Seguir ambos esbozos pancreáticos, giro y fusión, desembocaduras, trayecto biliar, conducto vitelino y retorno intestinal. |
| 15 | 15 | 73 | 60 | 13 | 14 | 13 | Rastrear una rama desde la yema ureteral hasta el sistema colector. |
| 16 | 19 | 78 | 56 | 17 | 15 | 12 | Seguir el descenso testicular y distinguir el conducto inguinal de la prolongación peritoneal. |
| 17 | 22 | 104 | 71 | 19 | 9 | 9 | Comparar las secciones de la mandíbula durante la osificación y orientar ramas laríngeas y arcos. |
| 18 | 29 | 127 | 96 | 21 | 10 | 10 | Relacionar el descenso de la lengua y la posición de las crestas con el cierre del paladar. |
| 19 · 32 | 22 | 118 | 76 | 12 | 17 | 12 | Comparar tres niveles simultáneos de la placa neural y reconstruir el sentido del cierre. |
| 19 · 31 | 23 | 114 | 67 | 14 | 14 | 7 | Reconstruir el orden de cierre que describe el grupo 31 y seguir la vía motora hasta la contracción. |
| 20 · 32 | 12 | 67 | 48 | 10 | 12 | 10 | Seguir la expansión de los hemisferios y distinguir el haz ascendente del descendente. |
| 20 · 31 | 13 | 67 | 48 | 11 | 13 | 10 | Relacionar pedúnculos y cápsula interna. Seguir el trayecto del IV par y el paso por el tronco. |
| 21 | 13 | 67 | 55 | 11 | 13 | 13 | Situar los planos semicirculares, distinguir las dos membranas cocleares y seguir la señal desde la célula ciliada. |
| 22 | 15 | 74 | 57 | 13 | 22 | 20 | Cambiar de corte sobre el nervio óptico, seguir la apertura pupilar y el drenaje, y localizar la separación de la retina y la coroides. |
| **Total** | **330** | **1.901** | **1.321** | **275** | **396** | **339** | |

- **1.137** de los pasos manipulables tienen una referencia de clase asociada a su etapa. Los pasos de lectura, las orientaciones y los resúmenes no siempre requieren una animación independiente.
- **89** de las 339 revisiones llevan a un paso distinto del de la pregunta. Algunas necesitan incluso otro plano. Las revisiones se vuelven a comprobar al activar el filtro de contenido azul.
- **4.601 de 4.622** fragmentos de párrafo, lista o pie de figura del contenido impartido disponen de una vía visual. Hay **4.116** con anclaje directo, **408** con una ilustración de contexto y **77** con una ampliación específica. Se han excluido los encabezados y los fragmentos íntegramente marcados como no impartidos. Las ampliaciones conservan las indicaciones del temario.
- Los **21** fragmentos restantes incluyen signos aislados, separadores, avisos de clase, letras de figuras y referencias incompletas como *Garapenaren (6).* Vincularlos a un suceso biológico concreto daría una precisión falsa.
- Una relación comprobada entre texto y escena acredita un destino disponible. Para comprobar comprensión hay que pedir al alumno que explique el proceso sin etiquetas. Esta revisión no incluye un estudio de aprendizaje con estudiantes ni una validación docente de cada afirmación.

## Qué se ha afinado en las animaciones

**Cómo comprobar una división.** En el tema 1, pausa *Zigotoaren segmentazioa* durante el paso de dos a cuatro células. Alterna **3D eredua** y **Zatiketak**. El punto avanza hacia un anillo discontinuo y las dos vistas conservan la misma división. El anillo se cierra al alcanzarse el recuento. Pasa de ocho a dieciséis para ver cómo se compactan los blastómeros. Al final, el corte abre la mórula y las dos etiquetas siguen las células que señalan. El contador indica el total del modelo, incluidas las células que el plano de corte retira de la vista. Las siluetas de ambas vistas se mantienen al retroceder.

**Continuidad.** La misma geometría sirve para mantener el corte, localizar el punto y dibujar el recorrido. Los controles de estudio conservan el encuadre cuando interesa comparar dos instantes. Se han revisado, entre otras uniones, el conducto vitelino al estrecharse, el origen de los brotes pancreáticos y el momento en que aparecen las ramas de los nervios. Al cambiar de sección se restablece el aumento para que la nueva figura entre en el campo.

**Ritmo y lectura.** La fecha visible se obtiene del paso o del modelo cuando existe una referencia temporal. Un paso sin fecha concreta conserva el periodo adecuado. Se puede consultar la figura, volver a la pregunta y cambiar de plano sin perder el punto de estudio. Las respuestas ahora explican la elección concreta. En el tema 14 se revisaron las 204 explicaciones de las 51 preguntas.

**Ordenador y tablet.** En vertical, la línea de tiempo conserva su zona de arrastre por encima de la barra fija. El reproductor agrupa movimientos rápidos del puntero por fotograma y aplica la última posición al soltar. Al volver de una explicación larga, el nuevo paso empieza en la primera línea. El botón **Gehiago** sigue visible aunque sobren unos píxeles de texto en otro paso. Se comprobó el control con ratón, teclado y gestos táctiles emulados, incluidos cambios de orientación y movimiento reducido.

## Cómo comprobar que el simulador sigue el temario

La referencia para el estudio y las preguntas son los apuntes y las figuras de clase. El texto transcrito se conserva. Cuando dos grupos describen un proceso de forma diferente, se usa la secuencia del grupo seleccionado. El alumno puede consultar el pasaje que corresponde al paso y abrir la ilustración junto al modelo.

- **Tema 1, apartados 3 y 4.2.** Las ampliaciones de gametogénesis conservan el aviso de que quedan fuera del examen. Las láminas 3, 5, 7 y 9 muestran las dos divisiones, los cambios de forma, los cuerpos polares y el crecimiento del folículo. En la fecundación, el paso de un único espermatozoide se explica con el término «Gune erreakzioa».
- **Tema 6, apartado 4.** La comparación de vellosidades muestra el cierre capilar, el engrosamiento de la membrana basal y la fibrina. El último ejemplo representa la pérdida de función de una zona, tal como se describe en el párrafo 18.
- **Tema 16, apartados 4.1 y 4.2.** Seguir las dos paredes del proceso vaginal y localizar las estructuras que pasan por el conducto inguinal. Comparar después con el recorrido del ligamento redondo.
- **Tema 19.** Pausar los dos modelos de placa neural en el 88,5 % del recorrido. La comparación de los tres cortes permite comprobar el orden de cierre del apartado 4 del grupo 32 y del apartado 9 del grupo 31. Los apartados 8 y 13 del grupo 31 describen respectivamente la bolsa en torno a las raíces y el trayecto del líquido.
- **Tema 20, apartado 2.4.** Las dos versiones conservan su propia descripción del cambio de señal en los núcleos basales y los ejemplos de movimiento que da cada grupo. Los puntos representan un cambio cualitativo.
- **Tema 22, apartados 3.3 y 3.3.2.** La explicación, el glosario y ambas formas de evaluación identifican el ejemplo del trasplante como una pregunta sobre los apuntes. El desprendimiento se muestra según el apartado 3.3.1 y la comparación entre presión y pérdida de células sigue los párrafos 9 y 10 del apartado 4.

## Rendimiento y alcance de la verificación

Se midió en Node el trabajo de construir las geometrías y el uso de memoria. Estos datos ayudan a localizar un coste concreto. La tasa de fotogramas de una tablet real depende también de su navegador, GPU y temperatura.

| Medición local | Antes | Después |
| --- | ---: | ---: |
| Implantación, día 8, generación con caché caliente | 0,45 ms por pose | 0,18 ms por pose |
| Implantación, día 13, generación con caché caliente | 1,23 ms por pose | 0,30 ms por pose |
| Cloaca, generación media en secuencias de 241 posiciones | 2,09 ms por pose | 0,49 ms por pose |
| Gastrulación, memoria adicional retenida tras ocho pasadas | 71,29 MiB | 0,07 MiB |

Para la medición de memoria se repitieron 36 posiciones con mallas reales, 2.666 consultas de centro por pasada y matrices nuevas. Se midió la suma de memoria ocupada por objetos y búferes tras la recogida de basura. Las coordenadas devolvieron la misma huella antes y después. Se ha limitado la retención de matrices y se comparten las mallas que no cambian. Los atributos de color y reposo se actualizan cuando cambia la pose aunque se mantenga la topología.

**Comprobaciones locales.** Pasaron 750 pruebas en 85 archivos centrados en el simulador, los apuntes y sus datos. En otra tanda pasaron 1.802 pruebas de visibilidad, anclajes, colocación de rótulos y transiciones. Tras las últimas correcciones de geometría, se repitieron 65 comprobaciones seleccionadas de esa segunda tanda. Se verificó la compilación de tipos con TypeScript. ESLint no informó de errores ni avisos en los 314 archivos de TypeScript revisados. Tras el ajuste de lectura se volvieron a verificar el reproductor y los tipos.

**Comprobaciones en Chromium.** Se ensayaron el arrastre rápido, la posición al soltar, Inicio y Fin, la vuelta a la pregunta, el cambio de vista, la repetición sin duplicar la nota, la selección de estructuras, el filtro azul, las ampliaciones y el regreso a la frase. Se incluyeron perfiles de tablet vertical y horizontal. En el corte de Meckel se comprobó en cuatro tamaños que las instrucciones quedan visibles mientras se alternan los dos planos. En el páncreas se amplió la explicación y se desplazó hasta abajo antes de retroceder dos veces en recorridos independientes. En la tablet emulada de 600 × 850, el inicio del nuevo texto pasó de quedar 53 píxeles fuera de la vista a quedar alineado con el borde de lectura.

**Pruebas reproducibles.** Con el simulador local abierto y Playwright disponible, `node scripts/quality/study-controls.mjs http://127.0.0.1:3000` comprueba tres cambios de vista de ida y vuelta en segmentación, dos retornos después de desplazar la explicación del páncreas y cuatro perfiles de interacción con la línea de tiempo. Se puede sustituir el puerto por el del servidor local. Pasaron los nueve casos. Tras sincronizar la división celular, se verificaron de nuevo 25 casos seleccionados de geometría y presentación. La última tanda de siete archivos pasó las 171 pruebas, incluidas las de segmentación y mórula. Estos recuentos se solapan con los anteriores.

**Límites.** La verificación se realizó en local. Los gestos se emularon en navegador. Quedan fuera una prueba presencial con alumnos, una prueba en hardware de tablet, una compilación completa de producción y un despliegue. Las vistas son representaciones docentes. Las proporciones ampliadas y los tiempos de reproducción se eligen para que el cambio sea visible.

## Criterios para ampliar el simulador

- **Una referencia reconocible.** Poder señalar en el primer fotograma la estructura que interesa en el último. Si gira el plano, mantener suficientes referencias anatómicas y nombrar la orientación.
- **Continuidad en ambos sentidos.** Probar inicio, dos instantes intermedios, final y regreso. Revisar la unión de las mallas, el lado del corte, la posición de las etiquetas y la región que responde al tocar.
- **Una pregunta que pueda resolverse mirando.** Ocultar la respuesta, comprobar que el movimiento explica la solución y que se puede regresar a la frase. Si solo existe una relación contextual, mostrarla como tal.
- **Una comparación justa.** En una pregunta sobre la misma estructura, mantener el encuadre y los colores cuando cambie el tiempo. Evitar que una pista en la leyenda revele la respuesta de una prueba de identificación.
- **Una prueba de dispositivo.** Con el panel de apuntes abierto y cerrado, comprobar que se ve la escena, se entiende el texto, se puede detener el cambio y el control táctil responde hasta el punto donde el alumno levanta el dedo.
