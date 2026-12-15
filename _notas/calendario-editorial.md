# Calendario editorial de la web (desde el 24 nov 2026)

Estilo para todo lo nuevo (decisiones de Anthony): decimales con coma; el símbolo % pegado al número (15%, IC 95%); comillas rectas "", nunca "".

Decisión de Anthony (24/11/2026): equilibrar las series según su complejidad para tener variedad.

Decisión de Anthony (01/12/2026): DAGs en tres piezas (versión aplicada en el Prospecto R n.º 3, caso clínico del sesgo de colisionador el 08/02 y entrada completa en el Blog el 10/02); medidas de impacto como Prospecto R n.º 5; la tercera variable (confusor, mediador, modificador de efecto, colisionador) como Prospecto R n.º 6. Los miércoles 24/02, 03/03 y 10/03 quedaron con regresión lineal, Bradford Hill y kappa/CCI (aprobado por Anthony el 01/12/2026, desde `_notas/temario.md`). Casos clínicos que siguen a los del 12/02, sin fecha aún: clasificación errónea no diferencial, sesgos del tamizaje y brotes/R0.

Pendiente de escribir (no lo hace ninguna tarea programada): caso n.º 29 "sesgo de colisionador" para el lunes 08/02/2027, con la paradoja del peso al nacer (Hernández-Díaz S, Schisterman EF, Hernán MA. The birth weight "paradox" uncovered? Am J Epidemiol. 2006;164(11):1115-20; verificar el artículo y sus cifras antes de escribir). Al escribirlo, el caso de `sesgos-transversales-y-cohortes` pasa a ser el n.º 30 (y su copia en ig_asesorias/web/casos de p29 a p30).

**Regla de Anthony (15/12/2026): enlaces cruzados en ambos sentidos.** Si una publicación coincide en algún punto con otra (de la misma serie o de otra: caso, Vademécum, Diseños, Prospecto R, Blog, Tutoriales, Consultorio, diccionario o el libro), se citan o enlazan entre sí. Al escribir una entrada nueva se enlaza a las anteriores relacionadas y, en la misma PR, se agrega el enlace de vuelta en esas anteriores: si están en borrador basta editar su `.qmd`; si ya están publicadas, se edita y se vuelve a renderizar ese archivo. Una entrada que todavía no se publica se menciona sin enlace (o con el enlace comentado) hasta su fecha, como ya se hace con `u-de-mann-whitney` y `distribuciones-sesgadas`.

## Ritmo semanal

| Día | Qué se publica | Quién lo prepara |
|---|---|---|
| Lunes y viernes | Caso clínico estadístico (ya escritos, en borrador con su fecha) | Tarea "Web: PR de publicación" (lunes, miércoles y viernes) |
| Miércoles | Una entrada de otra serie, según la rotación de abajo | Tarea "Web: entrada del miércoles" la redacta el jueves anterior y abre una PR para que Anthony la revise; el miércoles la publica la tarea de publicación |
| Jueves | Publicación en LinkedIn, de 14:00 a 16:00 hora de Lima (borrador el lunes; si ese jueves Anthony tiene guardia, martes o miércoles por la tarde). Decisión de Anthony del 04/12/2026 | Tarea "LinkedIn: publicación semanal" |

- Casos: 2 por semana, del 27/11/2026 al 12/02/2027 (sin publicar el 25/12 ni el 01/01). El lunes 08/02/2027 queda para el caso nuevo sobre el sesgo de colisionador ("paradoja del peso al nacer"); `sesgos-transversales-y-cohortes` pasó del 08/02 al viernes 12/02 (decisión de Anthony, 01/12/2026).
- Rotación de los miércoles, por complejidad: Vademécum (media) y Diseños de estudio (media) se alternan; Prospecto R (alta: datos reales de la ENDES, dos niveles) una vez al mes.
- Prospecto R no se puede preparar en la nube sin datos: los datos de la ENDES no se suben al repositorio y el contenedor no llega al sitio del INEI. Ocho días antes, la tarea del miércoles le propone el tema a Anthony y le pide los datos; se trabaja con él en el chat de la web. Si a la fecha no hay PR de Prospecto R lista, ese miércoles se publica la entrada de Blog de respaldo indicada.

## Cola de los miércoles

Estado: `pendiente` → `PR #N` (borrador abierto) → `publicada`. La tarea del miércoles toma la primera fila `pendiente` cuya fecha sea el miércoles siguiente y actualiza esta tabla en su PR.

| Miércoles | Serie | Entrada | Estado |
|---|---|---|---|
| 2026-12-02 | Vademécum, ficha n.º 5 | ANOVA y Kruskal-Wallis (tres o más grupos) | publicada |
| 2026-12-09 | Diseños, n.º 4 | El ensayo clínico | publicada |
| 2026-12-16 | Vademécum, ficha n.º 6 | Prueba t pareada y Wilcoxon (mismas personas, dos mediciones) | PR #36 |
| 2026-12-23 | Prospecto R, n.º 3 | Regresión logística y su interpretación (ENDES). Aprobado: obesidad abdominal y diabetes diagnosticada, ver `_notas/prospecto-r-03-plan.md`. Paso 1: DAG con `dagitty` para decidir qué variables ajustar (versión corta; enlaza al caso "confusión" del 21/12). Respaldo: Blog "Los errores que más observa el jurado en la sección de análisis" | PR #43 |
| 2026-12-30 | Diseños, n.º 5 | Estudios de pruebas diagnósticas | PR #37 |
| 2027-01-06 | Vademécum, ficha n.º 7 | McNemar | pendiente |
| 2027-01-13 | Diseños, n.º 6 | El estudio ecológico | pendiente |
| 2027-01-20 | Prospecto R, n.º 4 | Poisson robusta paso a paso (ENDES). Respaldo: Blog "Cómo redactar la sección de resultados" | pendiente |
| 2027-01-27 | Vademécum, ficha n.º 8 | Regresión de Poisson con varianza robusta | pendiente |
| 2027-02-03 | Diseños, n.º 7 | Reporte y serie de casos | pendiente |
| 2027-02-10 | Blog | DAGs: cómo decidir qué variables ajustar. Entrada completa que desarrolla el paso 1 del Prospecto R n.º 3: cómo construir el DAG (literatura y orden temporal, variables no medidas), caminos abiertos y cerrados y criterio de la puerta trasera sin fórmulas, confusión, sobreajuste, sesgo de colisionador (incluido ajustar por un descendiente y el sesgo M), poner a prueba el DAG con los datos (`impliedConditionalIndependencies()`), cómo reportarlo en la tesis (figura suplementaria, frase para métodos, dagitty.net) y sus límites. Enlaza al caso del colisionador (08/02) y al Prospecto R n.º 3 | pendiente |
| 2027-02-17 | Prospecto R, n.º 5 | Medidas de asociación e impacto con una misma tabla 2×2 de la ENDES: RR/RP, OR, RA, RA% (= FER, fracción atribuible en expuestos), RAP y FAP, con `epiR` y su interpretación. Datos y pregunta: proponer a Anthony antes del 09/02. Respaldo: Blog "Cómo redactar la sección de resultados" si no se usó | pendiente |
| 2027-02-24 | Vademécum, ficha n.º 9 | Regresión lineal simple y múltiple: supuestos, diagnóstico de residuos e interpretación de coeficientes (temario B12; Pagano 17 y 18, Rosner 11) | pendiente |
| 2027-03-03 | Blog | ¿Asociación o causa? Los criterios de Bradford Hill y sus límites (temario A11; Gordis 14). Referencia primaria: Hill AB, 1965 (verificar antes de citar) | pendiente |
| 2027-03-10 | Vademécum, ficha n.º 10 | Concordancia: kappa de Cohen y coeficiente de correlación intraclase (temario A5; Gordis 5, Szklo 8) | pendiente |
| 2027-03-17 | Prospecto R, n.º 6 | La tercera variable: confusor, mediador, modificador de efecto y colisionador, con la ENDES. Análisis estratificado, Mantel-Haenszel, prueba de homogeneidad y término de interacción; cómo se distingue cada papel en los números (confusor: el crudo cambia al ajustar y los estratos se parecen; modificador: los estratos difieren y se reportan por separado; mediador y colisionador: por su lugar en el DAG). Datos y pregunta: proponer a Anthony antes del 09/03. Enlaza al Blog de DAGs y al Prospecto R n.º 3 | pendiente |

## Entradas extra (fuera de la cola)

Decisión de Anthony (09/12/2026): el ritmo de arriba es la base, pero no es rígido. Se puede publicar algo extra otro día: una idea de último momento o una entrada que no espera turno. Lo extra no cambia la cola de los miércoles ni las fechas de los casos.

Cómo funciona:

- Las extras **no van en la tabla de la cola** (la tarea del jueves tomaría la fila). Van en la tabla de abajo.
- Con fecha programada: la entrada lleva `date:` y `draft: true` como las demás. La tarea "Web: PR de publicación" corre lunes, miércoles y viernes, así que una extra con fecha de martes, jueves o fin de semana sale en la siguiente corrida (la entrada muestra su fecha). Para que salga el mismo día, ponerle fecha de lunes, miércoles o viernes.
- De último momento: se escribe con la fecha del día, sin `draft`, y se abre su propia PR; sale cuando Anthony la une.
- Evitar dos entradas largas el mismo día; preferir días sin caso ni miércoles.

| Fecha | Serie | Entrada | Estado |
|---|---|---|---|
| 2026-12-17 (jueves; sale en la corrida del viernes 18/12) | Blog | "¿A qué revista envío mi artículo?" (`blog/a-que-revista-envio/`, temario C1) | PR #52 |
| por decidir | Blog | Uso ético de la IA en investigación (temario C2) | pendiente |
| por decidir | Blog, miniserie | Redacción científica por secciones, 6 entregas (temario C3). Si "Cómo redactar la sección de resultados" se publica como respaldo, es la entrega 5 | pendiente |
| después del 04/01 | Blog | Riesgo, tasa y odds (temario C4.1) | pendiente |
| antes del 20/01 o junto al 17/02 | Blog | OR vs RR vs RP vs HR (temario C4.2) | pendiente |
| después del 10/03 | Blog | Correlación vs regresión (temario C4.3) | pendiente |
| por decidir | Blog | Prevalencia vs incidencia (temario C4.4) | pendiente |
| entre el 10/02 y el 17/03 | Blog | Confusión vs modificación de efecto (temario C4.5) | pendiente |
| después del 12/02 | Blog | Sesgos en epidemiología: el mapa completo (temario A12) | pendiente |

Cuando la cola se acabe, la tarea propone a Anthony las siguientes filas desde el banco de temas y no publica nada hasta que él las apruebe. El banco de temas es la lista de "Prioridades propuestas" de `_notas/temario.md` (mapa de la web frente a Gordis, Szklo y Nieto, Pagano y Rosner), más: Blog sobre lectura crítica y STROBE/CONSORT, y la calculadora 2 × 2 del Consultorio.
