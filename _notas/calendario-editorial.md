# Calendario editorial de la web (desde el 24 nov 2026)

Estilo para todo lo nuevo (decisiones de Anthony): decimales con coma; el símbolo % pegado al número (15%, IC 95%); comillas rectas "", nunca "".

Decisión de Anthony (24/11/2026): equilibrar las series según su complejidad para tener variedad.

Decisión de Anthony (01/12/2026): DAGs en dos partes (versión corta dentro del Prospecto R n.º 3 y entrada propia en febrero); medidas de impacto como Prospecto R con datos de la ENDES.

## Ritmo semanal

| Día | Qué se publica | Quién lo prepara |
|---|---|---|
| Lunes y viernes | Caso clínico estadístico (ya escritos, en borrador con su fecha) | Tarea "Web: PR de publicación" (lunes, miércoles y viernes) |
| Miércoles | Una entrada de otra serie, según la rotación de abajo | Tarea "Web: entrada del miércoles" la redacta el jueves anterior y abre una PR para que Anthony la revise; el miércoles la publica la tarea de publicación |
| Martes | Publicación en LinkedIn (borrador el lunes) | Tarea "LinkedIn: publicación semanal" |

- Casos: 2 por semana, del 27/11/2026 al 08/02/2027 (sin publicar el 25/12 ni el 01/01).
- Rotación de los miércoles, por complejidad: Vademécum (media) y Diseños de estudio (media) se alternan; Prospecto R (alta: datos reales de la ENDES, dos niveles) una vez al mes.
- Prospecto R no se puede preparar en la nube sin datos: los datos de la ENDES no se suben al repositorio y el contenedor no llega al sitio del INEI. Ocho días antes, la tarea del miércoles le propone el tema a Anthony y le pide los datos; se trabaja con él en el chat de la web. Si a la fecha no hay PR de Prospecto R lista, ese miércoles se publica la entrada de Blog de respaldo indicada.

## Cola de los miércoles

Estado: `pendiente` → `PR #N` (borrador abierto) → `publicada`. La tarea del miércoles toma la primera fila `pendiente` cuya fecha sea el miércoles siguiente y actualiza esta tabla en su PR.

| Miércoles | Serie | Entrada | Estado |
|---|---|---|---|
| 2026-12-02 | Vademécum, ficha n.º 5 | ANOVA y Kruskal-Wallis (tres o más grupos) | PR #31 |
| 2026-12-09 | Diseños, n.º 4 | El ensayo clínico | PR #35 |
| 2026-12-16 | Vademécum, ficha n.º 6 | Prueba t pareada y Wilcoxon (mismas personas, dos mediciones) | PR #36 |
| 2026-12-23 | Prospecto R, n.º 3 | Regresión logística y su interpretación (ENDES). Aprobado: obesidad abdominal y diabetes diagnosticada, ver `_notas/prospecto-r-03-plan.md`. Paso 1: DAG con `dagitty` para decidir qué variables ajustar (versión corta; enlaza al caso "confusión" del 21/12). Respaldo: Blog "Los errores que más observa el jurado en la sección de análisis" | pendiente |
| 2026-12-30 | Diseños, n.º 5 | Estudios de pruebas diagnósticas | PR #37 |
| 2027-01-06 | Vademécum, ficha n.º 7 | McNemar | pendiente |
| 2027-01-13 | Diseños, n.º 6 | El estudio ecológico | pendiente |
| 2027-01-20 | Prospecto R, n.º 4 | Poisson robusta paso a paso (ENDES). Respaldo: Blog "Cómo redactar la sección de resultados" | pendiente |
| 2027-01-27 | Vademécum, ficha n.º 8 | Regresión de Poisson con varianza robusta | pendiente |
| 2027-02-03 | Diseños, n.º 7 | Reporte y serie de casos | pendiente |
| 2027-02-10 | Blog | DAGs: cómo decidir qué variables ajustar (entrada propia que desarrolla el paso 1 del Prospecto R n.º 3: confusores, mediadores, colisionadores, conjunto mínimo de ajuste, `dagitty`/`ggdag`) | pendiente |
| 2027-02-17 | Prospecto R, n.º 5 | Medidas de asociación e impacto con una misma tabla 2×2 de la ENDES: RR/RP, OR, RA, RA% (= FER, fracción atribuible en expuestos), RAP y FAP, con `epiR` y su interpretación. Datos y pregunta: proponer a Anthony antes del 09/02. Respaldo: Blog "Cómo redactar la sección de resultados" si no se usó | pendiente |

Cuando la cola se acabe, la tarea propone a Anthony las siguientes filas desde el banco de temas (Vademécum: regresión logística, Cox; Blog: lectura crítica, STROBE/CONSORT; Consultorio: calculadora 2 × 2) y no publica nada hasta que él las apruebe.
