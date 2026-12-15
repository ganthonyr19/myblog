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
| 2027-03-24 | Vademécum, ficha n.º 11 | Regresión de Cox y log-rank (temario B14). Enlaza los casos `kaplan-meier` y `hazard-ratio` | pendiente |
| 2027-03-31 | Diseños, n.º 8 | Estudios de validación de instrumentos: validez de contenido, de constructo y confiabilidad (temario A20). Enlaza el Vademécum n.º 10 (kappa y CCI) y el n.º 13 | pendiente |
| 2027-04-07 | Vademécum, ficha n.º 12 | Comparaciones múltiples (Bonferroni, Holm, Tukey) y tamaño del efecto (temario B7 y B18) | pendiente |
| 2027-04-14 | Diseños, n.º 9 | El estudio cuasiexperimental (antes y después, con y sin grupo control) (temario A22) | pendiente |
| 2027-04-21 | Prospecto R, n.º 7 | El diseño muestral de la ENDES con `survey`: estratos, conglomerados y factores de expansión (temario B16) | pendiente |
| 2027-04-28 | Vademécum, ficha n.º 13 | Alfa de Cronbach, omega y análisis factorial exploratorio (temario A20) | pendiente |
| 2027-05-05 | Diseños, n.º 10 | Revisiones sistemáticas y metaanálisis (temario A23). Enlaza el caso `forest-plot` y el caso `sesgo-de-publicacion` | pendiente |
| 2027-05-12 | Vademécum, ficha n.º 14 | Regresión logística (ficha; temario B13). Enlaza el Prospecto R n.º 3 | pendiente |
| 2027-05-19 | Prospecto R, n.º 8 | Datos faltantes con la ENDES: cómo describirlos y cuándo imputar (temario B19) | pendiente |
| 2027-05-26 | Diseños, n.º 11 | Investigación de un brote: curva epidémica, tasa de ataque y R0 (temario A1). Enlaza el caso de brotes (09/04) | pendiente |
| 2027-06-02 | Vademécum, ficha n.º 15 | Regresión de Poisson con desplazamiento (offset) para tasas (temario B15). Enlaza el caso `tasa-de-incidencia` y el Vademécum n.º 8 | pendiente |
| 2027-06-09 | Diseños, n.º 12 | Por definir desde el banco de temas | pendiente |
| 2027-06-16 | Prospecto R, n.º 9 | Mapas del Perú por departamento con la ENDES (idea del archivo de ideas de Anthony, 15/10) | pendiente |
| 2027-06-23 | Vademécum, ficha n.º 16 | ¿Mis datos son normales? Pruebas de normalidad, gráficos y transformaciones (temario B20). Enlaza el capítulo 28 del libro, sin repetirlo | pendiente |
| 2027-06-30 | Diseños, n.º 13 | Por definir desde el banco de temas | pendiente |

## Lunes y viernes desde el 15/02/2027 (decisión de Anthony, 15/12/2026)

Los casos ya escritos terminan el 12/02. Para no bajar de tres publicaciones por semana y equilibrar las series:

- **Lunes:** Blog (las extras pasan a tener fecha aquí).
- **Viernes:** se alternan una tanda nueva de casos clínicos y, el otro viernes, Tutoriales o Consultorio (estos dos también alternados).
- **Miércoles:** sigue la cola de arriba (Vademécum y Diseños alternados; Prospecto R el tercer miércoles de cada mes).
- Se salta el viernes 26/03/2027 (Viernes Santo).
- 15/12/2026 (pedido de Anthony): se suman cinco guías "¿Cómo se lee…?" (tabla 2×2, curva ROC, Kaplan-Meier, funnel plot e histograma), cada una el lunes anterior a la entrada con la que hace pareja; el resto de los lunes conserva su orden y el último pasa al 05/07/2027. El forest plot no lleva guía porque ya tiene su caso ("¿Cómo se lee un forest plot?", 05/02).

**Quién lo escribe:** ninguna tarea programada escribe lunes ni viernes; lo prepara el chat "Web: contenido" con al menos una semana de anticipación, en borrador con su fecha. **Ojo (para "Web: operación"):** `_notas/publicar-por-fecha.py` publica por fecha solo casos, vademecum, disenos, blog y Prospecto R; Tutoriales (`tutoriales/`) y Consultorio (`herramientas/`) no están incluidos. Hasta que se amplíe el script, esas entradas salen con su propia PR el día que toca.

Regla de enlaces: cada entrada enlaza a las anteriores relacionadas y se agrega el enlace de vuelta (ver la regla del 15/12 arriba).

| Fecha | Día | Serie | Entrada | Estado |
|---|---|---|---|---|
| 2027-02-15 | lunes | Blog | ¿Cómo se lee una tabla 2×2? (temario C6.1). Base de las comparaciones "vs" y de la calculadora 2×2 (12/03) | pendiente |
| 2027-02-19 | viernes | Caso | Clasificación errónea no diferencial: el sesgo hacia el nulo (temario A12) | pendiente |
| 2027-02-22 | lunes | Blog | Riesgo, tasa y odds (temario C4.1) | pendiente |
| 2027-02-26 | viernes | Tutoriales | Tu primer proyecto en RStudio: proyectos, carpetas, `here()` y scripts (temario D1) | pendiente |
| 2027-03-01 | lunes | Blog | OR vs RR vs RP vs HR (temario C4.2). Enlaza el Prospecto R n.º 1 y el n.º 5 (17/02) | pendiente |
| 2027-03-05 | viernes | Caso | Tamizaje: adelanto diagnóstico, duración y sobrediagnóstico (temario A18) | pendiente |
| 2027-03-08 | lunes | Blog | ¿Cómo se lee una curva ROC? (temario C6.2). Enlaza el caso `curva-roc`, Diseños n.º 5 y la calculadora 2×2 (12/03) | pendiente |
| 2027-03-12 | viernes | Consultorio | Calculadora 2×2: RP, OR, RR, sensibilidad y VPP con sus IC (temario D7) | pendiente |
| 2027-03-15 | lunes | Blog | Sesgos en epidemiología: el mapa completo (temario A12) | pendiente |
| 2027-03-19 | viernes | Caso | Regresión a la media (temario B21) | pendiente |
| 2027-03-22 | lunes | Blog | ¿Cómo se lee una curva de Kaplan-Meier? (temario C6.3). Enlaza los casos `kaplan-meier` y `hazard-ratio` y el Vademécum de Cox (24/03) | pendiente |
| 2027-03-29 | lunes | Blog | Redacción científica 1: principios generales e IMRyD (temario C3) | pendiente |
| 2027-04-02 | viernes | Tutoriales | Importa los datos de tu tesis: Excel, SPSS, Stata y CSV (temario D2) | pendiente |
| 2027-04-05 | lunes | Blog | Correlación vs regresión (temario C4.3) | pendiente |
| 2027-04-09 | viernes | Caso | Brotes, tasa de ataque y R0 (temario A1) | pendiente |
| 2027-04-12 | lunes | Blog | Redacción científica 2: título y resumen (temario C3) | pendiente |
| 2027-04-16 | viernes | Consultorio | Interpretador de resultados: OR o RP con su IC, frase para la tesis y advertencias (temario D8) | pendiente |
| 2027-04-19 | lunes | Blog | Confusión vs modificación de efecto (temario C4.5). Enlaza el caso `confusion` y el Prospecto R n.º 6 | pendiente |
| 2027-04-23 | viernes | Caso | Escala de Likert: ¿media o mediana? (temario A21) | pendiente |
| 2027-04-26 | lunes | Blog | Redacción científica 3: introducción, problema, justificación y objetivo (temario C3) | pendiente |
| 2027-04-30 | viernes | Tutoriales | Quarto para tu tesis (temario D3) | pendiente |
| 2027-05-03 | lunes | Blog | ¿Cómo se lee un funnel plot? (temario C6.4). Enlaza los casos `sesgo-de-publicacion` y `forest-plot` y Diseños n.º 10 (05/05) | pendiente |
| 2027-05-07 | viernes | Caso | La paradoja de Simpson (temario B22). Enlaza confusión y el Prospecto R n.º 6 | pendiente |
| 2027-05-10 | lunes | Blog | Uso ético de la IA en investigación (temario C2) | pendiente |
| 2027-05-14 | viernes | Consultorio | Potencia alcanzada: "ya tengo n = 150, ¿qué diferencia puedo detectar?" (temario D9) | pendiente |
| 2027-05-17 | lunes | Blog | Redacción científica 4: métodos (temario C3) | pendiente |
| 2027-05-21 | viernes | Caso | p-hacking: cuando se busca hasta encontrar (temario B23). Enlaza el Vademécum n.º 12 | pendiente |
| 2027-05-24 | lunes | Blog | Operacionalización de variables y matriz de consistencia (temario C5) | pendiente |
| 2027-05-28 | viernes | Tutoriales | Zotero y Quarto: citas Vancouver automáticas (temario D4) | pendiente |
| 2027-05-31 | lunes | Blog | Redacción científica 5: resultados (temario C3; si el respaldo "Cómo redactar la sección de resultados" ya salió, esta fecha pasa al banco) | pendiente |
| 2027-06-04 | viernes | Caso | ¿Cuántas variables admite mi regresión? Eventos por variable y sobreajuste (temario B24) | pendiente |
| 2027-06-07 | lunes | Blog | Prevalencia vs incidencia (temario C4.4) | pendiente |
| 2027-06-11 | viernes | Consultorio | Eventos por variable: cuántas variables admite tu regresión (temario D10). Enlaza el caso del 04/06 | pendiente |
| 2027-06-14 | lunes | Blog | Redacción científica 6: discusión y conclusiones (temario C3) | pendiente |
| 2027-06-18 | viernes | Caso | Por definir (banco de temas) | pendiente |
| 2027-06-21 | lunes | Blog | ¿Cómo se lee un histograma? (temario C6.5). Enlaza el caso `distribuciones-sesgadas` y el Vademécum de normalidad (23/06) | pendiente |
| 2027-06-25 | viernes | Tutoriales | Cómo pedir ayuda: reprex y errores típicos de R (temario D5) | pendiente |
| 2027-06-28 | lunes | Blog | Ética en la tesis: consentimiento informado y comité de ética (temario A19) | pendiente |
| 2027-07-05 | lunes | Blog | Estandarización de tasas y años de vida potencialmente perdidos (temario A3) | pendiente |

## Entradas extra (fuera de la cola)

15/12/2026: las extras que estaban aquí sin fecha (C2, C3, C4 y el mapa de sesgos) pasaron a los lunes de la tabla anterior. Esta tabla queda para ideas de último momento.

Decisión de Anthony (09/12/2026): el ritmo de arriba es la base, pero no es rígido. Se puede publicar algo extra otro día: una idea de último momento o una entrada que no espera turno. Lo extra no cambia la cola de los miércoles ni las fechas de los casos.

Cómo funciona:

- Las extras **no van en la tabla de la cola** (la tarea del jueves tomaría la fila). Van en la tabla de abajo.
- Con fecha programada: la entrada lleva `date:` y `draft: true` como las demás. La tarea "Web: PR de publicación" corre lunes, miércoles y viernes, así que una extra con fecha de martes, jueves o fin de semana sale en la siguiente corrida (la entrada muestra su fecha). Para que salga el mismo día, ponerle fecha de lunes, miércoles o viernes.
- De último momento: se escribe con la fecha del día, sin `draft`, y se abre su propia PR; sale cuando Anthony la une.
- Evitar dos entradas largas el mismo día; preferir días sin caso ni miércoles.

| Fecha | Serie | Entrada | Estado |
|---|---|---|---|
| 2026-12-17 (jueves; sale en la corrida del viernes 18/12) | Blog | "¿A qué revista envío mi artículo?" (`blog/a-que-revista-envio/`, temario C1) | PR #52 |

Cuando la cola se acabe, la tarea propone a Anthony las siguientes filas desde el banco de temas y no publica nada hasta que él las apruebe. El banco de temas es la lista de "Prioridades propuestas" de `_notas/temario.md` (mapa de la web frente a Gordis, Szklo y Nieto, Pagano y Rosner), más: Blog sobre lectura crítica y STROBE/CONSORT, y la calculadora 2 × 2 del Consultorio.
