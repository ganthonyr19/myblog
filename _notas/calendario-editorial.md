# Calendario editorial de la web (desde el 24 nov 2026)

Estilo para todo lo nuevo (decisiones de Anthony): decimales con coma; el símbolo % pegado al número (15%, IC 95%); comillas rectas "", nunca "".

Decisión de Anthony (24/11/2026): equilibrar las series según su complejidad para tener variedad.

Decisión de Anthony (01/12/2026): DAGs en tres piezas (versión aplicada en el Prospecto R n.º 3, caso clínico del sesgo de colisionador y entrada completa en el Blog), en ese orden; medidas de impacto como Prospecto R n.º 5; la tercera variable (confusor, mediador, modificador de efecto, colisionador) como Prospecto R aparte. **Fechas actualizadas el 15/12/2026** (casos uno por semana): colisionador el viernes 19/03, Blog de DAGs el lunes 22/03 y la tercera variable pasa a ser el Prospecto R n.º 7 (21/04); el n.º 6 es el diseño muestral de la ENDES (17/03).

Pendiente de escribir (no lo hace ninguna tarea programada): caso n.º 29 "sesgo de colisionador" para el **viernes 19/03/2027** (fecha cambiada el 15/12/2026), con la paradoja del peso al nacer (Hernández-Díaz S, Schisterman EF, Hernán MA. The birth weight "paradox" uncovered? Am J Epidemiol. 2006;164(11):1115-20; verificar el artículo y sus cifras antes de escribir). Al escribirlo, `sesgos-transversales-y-cohortes` pasa a ser el caso n.º 30 (también su copia `web/casos/p29` → `p30`).

**Regla de Anthony (15/12/2026): enlaces cruzados en ambos sentidos.** Si una publicación coincide en algún punto con otra (de la misma serie o de otra: caso, Vademécum, Diseños, Prospecto R, Blog, Tutoriales, Consultorio, diccionario o el libro), se citan o enlazan entre sí. Al escribir una entrada nueva se enlaza a las anteriores relacionadas y, en la misma PR, se agrega el enlace de vuelta en esas anteriores: si están en borrador basta editar su `.qmd`; si ya están publicadas, se edita y se vuelve a renderizar ese archivo. Una entrada que todavía no se publica se menciona sin enlace (o con el enlace comentado) hasta su fecha, como ya se hace con `u-de-mann-whitney` y `distribuciones-sesgadas`.

**Serie "El ABC de Bioepi" (decisión de Anthony, 15/12/2026).** Entradas que explican un concepto de bioestadística o epidemiología ("¿Qué es el intervalo de confianza?"). No es una carpeta nueva: es la categoría `El ABC de Bioepi`, que llevan tanto las entradas nuevas del Blog como las de otras series cuyo objetivo principal es explicar un concepto. Así la sección se arma sola en `temas.html#tema=El ABC de Bioepi`, con todas las entradas juntas aunque estén en secciones distintas. Toda entrada nueva que encaje lleva la categoría desde su borrador.
- Formato fijo de las entradas nuevas del Blog: (1) definición en una frase; (2) la intuición, antes de cualquier fórmula; (3) un ejemplo clínico; (4) cómo se reporta (en la tesis y en el artículo: la tesis es un paso hacia la publicación, no el final); (5) el error frecuente, con enlace al caso clínico y, si existe, al capítulo del libro, sin repetirlos. Las entradas de otras series conservan su formato y solo llevan la categoría.
- El Diccionario de Prospecto R define en pocas líneas; el ABC explica. Cada término del diccionario que tenga su entrada del ABC lleva un enlace "Para leer más" (y la entrada del ABC enlaza al diccionario).
- Ya llevan la categoría (15/12/2026): Diseños 1 a 5 (transversal, casos y controles, cohortes, ensayo clínico, pruebas diagnósticas) y los casos `nnt-y-nnh` y `hazard-ratio`. Quedan fuera los Vademécum, los Prospecto R, los "X vs Y" y las guías "¿Cómo se lee…?" (otro formato).
- Algunas entradas nuevas salen el mismo lunes que otra entrada (lunes doble), porque son más cortas.

## Ritmo semanal

| Día | Qué se publica | Quién lo prepara |
|---|---|---|
| Lunes | Hasta el 28/12/2026: caso clínico. Desde el 04/01/2027: Blog, Tutoriales o Consultorio (tabla "Lunes y viernes" de abajo) | Las escribe el chat "Web: contenido" con al menos una semana de anticipación; la tarea "Web: PR de publicación" las publica en su fecha (Tutoriales y Consultorio: ver la nota de abajo) |
| Viernes | Caso clínico estadístico, **uno por semana** desde el 08/01/2027 | Los casos 19 a 30 ya están escritos; del 31 en adelante los escribe "Web: contenido" |
| Miércoles | Una entrada de otra serie, según la rotación de abajo | Tarea "Web: entrada del miércoles" la redacta el jueves anterior y abre una PR para que Anthony la revise; el miércoles la publica la tarea de publicación |
| Jueves | Publicación en LinkedIn, de 14:00 a 16:00 hora de Lima (borrador el lunes; si ese jueves Anthony tiene guardia, martes o miércoles por la tarde). Decisión de Anthony del 04/12/2026 | Tarea "LinkedIn: publicación semanal" |

- Casos: 2 por semana hasta el 28/12/2026; **desde el 08/01/2027, uno por semana, los viernes** (decisión de Anthony, 15/12/2026, para que duren más y haya variedad). Sin publicar el 25/12, el 01/01 ni el 26/03 (Viernes Santo). El orden de los casos 19 a 30 no cambia (sus números ya están en los sellos y las referencias cruzadas); solo cambian sus fechas.
- Rotación de los miércoles, por complejidad: Vademécum (media) y Diseños de estudio (media) se alternan; Prospecto R (alta: datos reales de la ENDES, dos niveles) una vez al mes.
- Prospecto R no se puede preparar en la nube sin datos: los datos de la ENDES no se suben al repositorio y el contenedor no llega al sitio del INEI. Ocho días antes, la tarea del miércoles le propone el tema a Anthony y le pide los datos; se trabaja con él en el chat de la web. Si a la fecha no hay PR de Prospecto R lista, ese miércoles se publica la entrada de Blog de respaldo indicada.

## Cola de los miércoles

Estado: `pendiente` → `PR #N` (borrador abierto) → `publicada`. La tarea del miércoles toma la primera fila `pendiente` cuya fecha sea el miércoles siguiente y actualiza esta tabla en su PR.

| Miércoles | Serie | Entrada | Estado |
|---|---|---|---|
| 2026-12-02 | Vademécum, ficha n.º 5 | ANOVA y Kruskal-Wallis (tres o más grupos) | publicada |
| 2026-12-09 | Diseños, n.º 4 | El ensayo clínico | publicada |
| 2026-12-16 | Vademécum, ficha n.º 6 | Prueba t pareada y Wilcoxon (mismas personas, dos mediciones) | publicada |
| 2026-12-23 | Prospecto R, n.º 3 | Regresión logística y su interpretación (ENDES). Aprobado: obesidad abdominal y diabetes diagnosticada, ver `_notas/prospecto-r-03-plan.md`. Paso 1: DAG con `dagitty` para decidir qué variables ajustar (versión corta; enlaza al caso "confusión" del 21/12). Respaldo: Blog "Los errores que más observa el jurado en la sección de análisis" | publicada |
| 2026-12-30 | Diseños, n.º 5 | Estudios de pruebas diagnósticas | publicada |
| 2027-01-06 | Vademécum, ficha n.º 7 | McNemar | pendiente |
| 2027-01-13 | Diseños, n.º 6 | El estudio ecológico | pendiente |
| 2027-01-20 | Prospecto R, n.º 4 | "¿Cómo ajusto una razón de prevalencias?" (`prospecto/poisson-robusta/`): Poisson con varianza robusta, ENDES 2025, anemia en niños de 6 a 35 meses según quintil de riqueza (aprobado por Anthony el 30/12/2026). Escrito y en borrador (draft) desde el 30/12/2026. Al publicarse: agregar enlaces de vuelta en el Prospecto R n.º 1 (`or-vs-rp`) y n.º 3 (`regresion-logistica`) | listo (borrador) |
| 2027-01-27 | Vademécum, ficha n.º 8 | Regresión de Poisson con varianza robusta. Debe enlazar el Prospecto R n.º 4 (20/01, `prospecto/poisson-robusta/`) y ese enlazarlo de vuelta; no repetir su ejemplo (ficha de cuándo usarla, supuestos y cómo reportarla) | pendiente |
| 2027-02-03 | Diseños, n.º 7 | Reporte y serie de casos | pendiente |
| 2027-02-10 | Vademécum, ficha n.º 9 | Regresión lineal simple y múltiple: supuestos, diagnóstico de residuos e interpretación de coeficientes (temario B12; Pagano 17 y 18, Rosner 11) | pendiente |
| 2027-02-17 | Prospecto R, n.º 5 | Medidas de asociación e impacto con una misma tabla 2×2 de la ENDES: RR/RP, OR, RA, RA% (= FER, fracción atribuible en expuestos), RAP y FAP (temario A10). Enlaza el caso `nnt-y-nnh` y la guía de la tabla 2×2 (04/01) | pendiente |
| 2027-02-24 | Diseños, n.º 8 | Tipos de muestreo, parte 1: muestreo probabilístico (aleatorio simple, sistemático, estratificado, por conglomerados y polietápico) (temario B16). Base del Prospecto R n.º 6 (17/03), que lo enlaza | pendiente |
| 2027-03-03 | Vademécum, ficha n.º 10 | Concordancia: kappa de Cohen y coeficiente de correlación intraclase (temario A5; Gordis 5, Szklo 8) | pendiente |
| 2027-03-10 | Diseños, n.º 9 | Tipos de muestreo, parte 2: muestreo no probabilístico (por conveniencia, por cuotas, intencional, bola de nieve) y qué se puede generalizar (temario B16). Enlaza la parte 1 (24/02) y el caso `muestreo-por-conveniencia` (28/12) | pendiente |
| 2027-03-17 | Prospecto R, n.º 6 | El diseño muestral de la ENDES con `survey`: estratos, conglomerados y factores de expansión (temario B16). Enlaza Diseños n.º 8 (muestreo probabilístico, 24/02) | pendiente |
| 2027-03-24 | Vademécum, ficha n.º 11 | Regresión de Cox y log-rank (temario B14). Enlaza los casos `kaplan-meier` y `hazard-ratio` y la guía de Kaplan-Meier (15/03) | pendiente |
| 2027-03-31 | Diseños, n.º 10 | Revisiones sistemáticas y metaanálisis (temario A23). Enlaza los casos `forest-plot` (12/03) y `sesgo-de-publicacion` y la guía del funnel plot (29/03) | pendiente |
| 2027-04-07 | Vademécum, ficha n.º 12 | Comparaciones múltiples (Bonferroni, Holm, Tukey) y tamaño del efecto (temario B7 y B18) | pendiente |
| 2027-04-14 | Diseños, n.º 11 | Investigación de un brote: curva epidémica, tasa de ataque y R0 (temario A1). Enlaza el caso de brotes (09/04) | pendiente |
| 2027-04-21 | Prospecto R, n.º 7 | La tercera variable: confusor, mediador, modificador de efecto y colisionador, con la ENDES. Análisis estratificado, Mantel-Haenszel (temario A13, A14, A15). Enlaza el caso del colisionador (19/03) y el Blog de DAGs (22/03) | pendiente |
| 2027-04-28 | Vademécum, ficha n.º 13 | Regresión logística (ficha; temario B13). Enlaza el Prospecto R n.º 3 | pendiente |
| 2027-05-05 | Diseños, n.º 12 | Estudios de validación de instrumentos: validez de contenido, de constructo y confiabilidad (temario A20). Enlaza el Vademécum n.º 10 (kappa y CCI, 03/03); el n.º 14 (12/05) enlaza de vuelta | pendiente |
| 2027-05-12 | Vademécum, ficha n.º 14 | Alfa de Cronbach, omega y análisis factorial exploratorio (temario A20). Enlaza Diseños n.º 12 (05/05) | pendiente |
| 2027-05-19 | Prospecto R, n.º 8 | Datos faltantes con la ENDES: cómo describirlos y cuándo imputar (temario B19) | pendiente |
| 2027-05-26 | Diseños, n.º 13 | El estudio cuasiexperimental (antes y después, con y sin grupo control) (temario A22) | pendiente |
| 2027-06-02 | Vademécum, ficha n.º 15 | Regresión de Poisson con desplazamiento (offset) para tasas (temario B15). Enlaza el caso `tasa-de-incidencia` (08/01) y el Vademécum n.º 8 | pendiente |
| 2027-06-09 | Diseños, n.º 14 | Por definir desde el banco de temas | pendiente |
| 2027-06-16 | Prospecto R, n.º 9 | Mapas del Perú por departamento con la ENDES (idea del archivo de ideas de Anthony, 15/10) | pendiente |
| 2027-06-23 | Vademécum, ficha n.º 16 | ¿Mis datos son normales? Pruebas de normalidad, gráficos y transformaciones (temario B20). Enlaza el capítulo 28 del libro, sin repetirlo, y la guía del histograma (21/06) | pendiente |
| 2027-06-30 | Diseños, n.º 15 | Por definir desde el banco de temas | pendiente |

## Lunes y viernes desde enero de 2027 (decisión de Anthony, 15/12/2026)

- **Viernes:** un caso clínico por semana desde el 08/01. Los casos 19 a 30 ya están escritos y conservan su orden y su número; solo cambia su fecha. Del 31 en adelante, por escribir.
- **Lunes:** desde el 04/01, Blog, Tutoriales o Consultorio (37 entradas hasta el 13/09/2027, más 4 lunes dobles del ABC). Nunca dos guías "¿Cómo se lee…?" seguidas ni dos Tutoriales o Consultorios seguidos.
- **Miércoles:** la cola de arriba (Vademécum y Diseños alternados; Prospecto R el tercer miércoles de cada mes). Los Blogs de DAGs y de Bradford Hill pasaron de miércoles a lunes.
- Se salta el viernes 26/03/2027 (Viernes Santo).
- **Coherencia de fechas (regla de Anthony, 15/12/2026):** toda entrada sale después de las que necesita enlazar y antes de las que la presuponen. Cada fila indica sus parejas. Si una fecha se mueve, se revisan las filas que la mencionan.

**Quién lo escribe:** ninguna tarea programada escribe lunes ni viernes; lo prepara el chat "Web: contenido" con al menos una semana de anticipación, en borrador con su fecha. **Ojo (para "Web: operación"):** `_notas/publicar-por-fecha.py` publica por fecha solo casos, vademecum, disenos, blog y Prospecto R; Tutoriales (`tutoriales/`) y Consultorio (`herramientas/`) no están incluidos. Hasta que se amplíe el script, esas entradas salen con su propia PR el día que toca.

| Fecha | Día | Serie | Entrada | Estado |
|---|---|---|---|---|
| 2027-01-04 | lunes | Blog | ¿Cómo se lee una tabla 2×2? (temario C6.1) | pendiente |
| 2027-01-08 | viernes | Caso | caso n.º 19 `tasa-de-incidencia` (escrito) | pendiente |
| 2027-01-11 | lunes | Blog | Tipos de variables, parte 1: qué es una variable y sus tipos (cualitativas y cuantitativas, discretas y continuas; dependiente, independiente e intervinientes) (temario B1). Enlaza el Prospecto R n.º 2 (Tabla 1) y el caso `de-vs-ee`; el caso `distribuciones-sesgadas` (05/02) enlaza de vuelta Serie El ABC de Bioepi. | pendiente |
| 2027-01-15 | viernes | Caso | caso n.º 20 `significancia-clinica` (escrito) | pendiente |
| 2027-01-18 | lunes | Blog | Riesgo, tasa y odds (temario C4.1). Enlaza la guía de la tabla 2×2 (04/01) y el caso `tasa-de-incidencia` (08/01) Serie El ABC de Bioepi. | pendiente |
| 2027-01-22 | viernes | Caso | caso n.º 21 `ensayos-pragmaticos` (escrito) | pendiente |
| 2027-01-25 | lunes | Consultorio | Calculadora 2×2: RP, OR, RR, sensibilidad y VPP con sus IC (temario D7). Enlaza la guía de la tabla 2×2 | pendiente |
| 2027-01-29 | viernes | Caso | caso n.º 22 `efecto-placebo` (escrito) | pendiente |
| 2027-02-01 | lunes | Blog | Tipos de variables, parte 2: escalas de medición (nominal, ordinal, de intervalo y de razón) y qué análisis permite cada una (temario B1). Enlaza la parte 1 (11/01); el caso de la escala de Likert (07/05) enlaza de vuelta Serie El ABC de Bioepi. | pendiente |
| 2027-02-05 | viernes | Caso | caso n.º 23 `distribuciones-sesgadas` (escrito) | pendiente |
| 2027-02-08 | lunes | Tutoriales | Tu primer proyecto en RStudio: proyectos, carpetas, `here()` y scripts (temario D1) | pendiente |
| 2027-02-08 | lunes | Blog | ¿Qué es una hipótesis? Hipótesis de investigación, nula y alternativa (temario B5). Serie El ABC de Bioepi; lunes doble con el Tutorial. Enlaza el Blog "¿Qué prueba estadística uso?"; la entrada del nivel de significancia (15/02) la enlaza de vuelta | pendiente |
| 2027-02-12 | viernes | Caso | caso n.º 24 `fases-del-ensayo` (escrito) | pendiente |
| 2027-02-15 | lunes | Blog | ¿Qué es el nivel de significancia? α, el valor p y por qué se usa 0,05 (parte 1 de 2; temario B5). Enlaza los casos `ic-vs-valor-p` y `significancia-clinica` (15/01) y los capítulos 25 y 26 del libro, sin repetirlos Enlaza "¿Qué es una hipótesis?" (08/02). Serie El ABC de Bioepi. | pendiente |
| 2027-02-19 | viernes | Caso | caso n.º 25 `casos-y-controles-anidado` (escrito) | pendiente |
| 2027-02-22 | lunes | Blog | OR vs RR vs RP vs HR (temario C4.2). Enlaza el Prospecto R n.º 1 y el n.º 5 (17/02) y el caso `hazard-ratio` | pendiente |
| 2027-02-26 | viernes | Caso | caso n.º 26 `cohorte-retrospectiva` (escrito) | pendiente |
| 2027-03-01 | lunes | Consultorio | Interpretador de resultados: OR o RP con su IC, frase para la tesis y advertencias (temario D8). Enlaza "OR vs RR vs RP vs HR" (22/02) | pendiente |
| 2027-03-05 | viernes | Caso | caso n.º 27 `tamano-de-muestra` (escrito) | pendiente |
| 2027-03-08 | lunes | Blog | Errores tipo I y II y potencia: la tabla de decisiones leída como una prueba diagnóstica (parte 2 de 2; temario B5). Enlaza la parte 1 (15/02), el caso `error-tipo-i-y-ii`, la guía de la tabla 2×2 (04/01) y la calculadora de tamaño de muestra; el Consultorio de potencia alcanzada (24/05) enlaza de vuelta Serie El ABC de Bioepi. | pendiente |
| 2027-03-12 | viernes | Caso | caso n.º 28 `forest-plot` (escrito) | pendiente |
| 2027-03-15 | lunes | Blog | ¿Cómo se lee una curva de Kaplan-Meier? (temario C6.3). Enlaza los casos `kaplan-meier` y `hazard-ratio`; el Vademécum de Cox (24/03) enlaza de vuelta | pendiente |
| 2027-03-19 | viernes | Caso | caso n.º 29, sesgo de colisionador (por escribir; antes del Blog de DAGs y del Prospecto R n.º 7) | pendiente |
| 2027-03-22 | lunes | Blog | DAGs: cómo decidir qué variables ajustar. Entrada completa que desarrolla el paso 1 del Prospecto R n.º 3 (temario A13). Enlaza el caso del colisionador (19/03) y el caso `confusion` | pendiente |
| 2027-03-29 | lunes | Blog | ¿Cómo se lee un funnel plot? (temario C6.4). Enlaza los casos `sesgo-de-publicacion` y `forest-plot` (12/03); Diseños n.º 10 (31/03) enlaza de vuelta | pendiente |
| 2027-03-29 | lunes | Blog | La distribución normal: qué es y para qué la necesitas (temario B2). Serie El ABC de Bioepi; lunes doble con el funnel plot. Enlaza el caso `distribuciones-sesgadas` (05/02); el Vademécum de normalidad (23/06) y la guía del histograma (21/06) la enlazan de vuelta | pendiente |
| 2027-04-02 | viernes | Caso | caso n.º 30 `sesgos-transversales-y-cohortes` (escrito) | pendiente |
| 2027-04-05 | lunes | Blog | Correlación vs regresión (temario C4.3). Enlaza el Vademécum `correlacion` y los n.º 9 (10/02) y 10 (03/03) | pendiente |
| 2027-04-05 | lunes | Blog | Error estándar y teorema central del límite, con simulación (temario B3). Serie El ABC de Bioepi; lunes doble con "Correlación vs regresión". Enlaza el caso `de-vs-ee` y la distribución normal (29/03) | pendiente |
| 2027-04-09 | viernes | Caso | caso n.º 31: brotes, tasa de ataque y R0 (temario A1; antes de Diseños n.º 11, 14/04) | pendiente |
| 2027-04-12 | lunes | Blog | ¿Cómo se lee una curva ROC? (temario C6.2). Enlaza el caso `curva-roc`, Diseños n.º 5 y la calculadora 2×2 (25/01) | pendiente |
| 2027-04-16 | viernes | Caso | caso n.º 32: clasificación errónea no diferencial (temario A12) | pendiente |
| 2027-04-19 | lunes | Consultorio | Simulador del intervalo de confianza: mueve el tamaño de muestra, la dispersión y el nivel de confianza y mira cómo cambia la amplitud del IC (temario D11 y B4). Enlaza los casos `de-vs-ee` e `ic-vs-valor-p`, la calculadora de tamaño de muestra (precisión) y el capítulo 26 del libro. Enlaza "¿Qué es el intervalo de confianza?" (mismo día; El ABC de Bioepi) | pendiente |
| 2027-04-19 | lunes | Blog | ¿Qué es el intervalo de confianza? (temario B4). Serie El ABC de Bioepi; sale junto con el simulador del IC (la entrada explica, el simulador muestra) y se enlazan entre sí. Enlaza el caso `ic-vs-valor-p`, el error estándar (05/04) y el capítulo 26 del libro | pendiente |
| 2027-04-23 | viernes | Caso | caso n.º 33: tamizaje, adelanto diagnóstico, duración y sobrediagnóstico (temario A18) | pendiente |
| 2027-04-26 | lunes | Blog | Sesgos en epidemiología: el mapa completo (temario A12). Enlaza todos los casos de sesgos publicados hasta el tamizaje (23/04) y el Blog de DAGs | pendiente |
| 2027-04-30 | viernes | Caso | caso n.º 34: regresión a la media (temario B21) | pendiente |
| 2027-05-03 | lunes | Blog | Confusión vs modificación de efecto (temario C4.5). Enlaza el caso `confusion` y el Prospecto R n.º 7 (21/04) | pendiente |
| 2027-05-07 | viernes | Caso | caso n.º 35: escala de Likert, ¿media o mediana? (temario A21) | pendiente |
| 2027-05-10 | lunes | Blog | Redacción científica 1: principios generales e IMRyD (temario C3) | pendiente |
| 2027-05-14 | viernes | Caso | caso n.º 36: la paradoja de Simpson (temario B22). Enlaza el caso `confusion` y el Prospecto R n.º 7 | pendiente |
| 2027-05-17 | lunes | Blog | ¿Asociación o causa? Los criterios de Bradford Hill y sus límites (temario A11; Gordis 14). Referencia primaria: Hill AB, 1965 (verificar antes de escribir) | pendiente |
| 2027-05-21 | viernes | Caso | caso n.º 37: p-hacking (temario B23). Enlaza el Vademécum n.º 12 (07/04) | pendiente |
| 2027-05-24 | lunes | Consultorio | Calculadora de tamaño de muestra, paso 0 "¿Cómo justificarás tu muestra?": calcularla, incluir a toda la población (censo) o "ya tengo un número fijo" (por recursos o disponibilidad), que abre el análisis de sensibilidad: qué efecto puedes detectar con esa n, con 80%, 90% y 95% de potencia, comparado con el efecto mínimo con importancia clínica (temario D9; decisión de Anthony del 17/12/2026, a partir de la app de Lakens: va dentro de la calculadora, no como herramienta aparte). Enlaza el caso `tamano-de-muestra` (05/03) y el Blog de este mismo día | pendiente |
| 2027-05-24 | lunes | Blog | Justificar el tamaño de muestra no es solo calcularlo: los seis caminos (población completa, recursos, precisión, potencia a priori, reglas prácticas y sin justificación), según Lakens D. Sample Size Justification. Collabra Psychol. 2022;8(1):33267. doi:10.1525/collabra.33267 (verificada). Lunes doble con el Consultorio, que lo enlaza de vuelta. Enlaza la calculadora, el caso `tamano-de-muestra` (05/03) y los ítems de tamaño de muestra de STROBE (10), CONSORT 2025 (16a) y STARD 2015 (18) | pendiente |
| 2027-05-28 | viernes | Caso | caso n.º 38: eventos por variable y sobreajuste (temario B24; antes del Consultorio del 19/07) | pendiente |
| 2027-05-31 | lunes | Blog | Redacción científica 2: título y resumen (temario C3) | pendiente |
| 2027-06-04 | viernes | Caso | caso n.º 39: por definir (banco de temas) | pendiente |
| 2027-06-07 | lunes | Tutoriales | Importa los datos de tu tesis: Excel, SPSS, Stata y CSV (temario D2) | pendiente |
| 2027-06-11 | viernes | Caso | caso n.º 40: por definir | pendiente |
| 2027-06-14 | lunes | Blog | Prevalencia vs incidencia (temario C4.4). Enlaza el caso `tasa-de-incidencia` y "Riesgo, tasa y odds" | pendiente |
| 2027-06-18 | viernes | Caso | caso n.º 41: por definir | pendiente |
| 2027-06-21 | lunes | Blog | ¿Cómo se lee un histograma? (temario C6.5). Enlaza el caso `distribuciones-sesgadas` (05/02); el Vademécum de normalidad (23/06) enlaza de vuelta | pendiente |
| 2027-06-25 | viernes | Caso | caso n.º 42: por definir | pendiente |
| 2027-06-28 | lunes | Tutoriales | Quarto para tu tesis (temario D3) | pendiente |
| 2027-07-05 | lunes | Blog | Redacción científica 3: introducción, problema, justificación y objetivo (temario C3) | pendiente |
| 2027-07-12 | lunes | Blog | Uso ético de la IA en investigación (temario C2) | pendiente |
| 2027-07-19 | lunes | Consultorio | Eventos por variable: cuántas variables admite tu regresión (temario D10). Enlaza el caso de eventos por variable (28/05) | pendiente |
| 2027-07-26 | lunes | Blog | Redacción científica 4: métodos (temario C3) | pendiente |
| 2027-08-02 | lunes | Blog | Operacionalización de variables y matriz de consistencia (temario C5). Enlaza la redacción de métodos (26/07) y "Tipos de variables" (11/01 y 01/02) | pendiente |
| 2027-08-09 | lunes | Tutoriales | Zotero y Quarto: citas Vancouver automáticas (temario D4) | pendiente |
| 2027-08-16 | lunes | Blog | Redacción científica 5: resultados (temario C3; si el respaldo "Cómo redactar la sección de resultados" ya salió, esta fecha pasa al banco) | pendiente |
| 2027-08-23 | lunes | Blog | Ética en la tesis: consentimiento informado y comité de ética (temario A19) | pendiente |
| 2027-08-30 | lunes | Blog | Redacción científica 6: discusión y conclusiones (temario C3) | pendiente |
| 2027-09-06 | lunes | Blog | Estandarización de tasas y años de vida potencialmente perdidos (temario A3) | pendiente |
| 2027-09-13 | lunes | Tutoriales | Cómo pedir ayuda: reprex y errores típicos de R (temario D5) | pendiente |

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
| 2026-12-17 (jueves; sale en la corrida del viernes 18/12) | Blog | "¿A qué revista envío mi artículo?" (`blog/a-que-revista-envio/`, temario C1) | publicada |
| 2026-12-30 | Blog, Investigar con bases nacionales n.º 1 | Antes de empezar: qué puede y qué no puede responder la ENDES o la ENAHO. Publicada en `blog/endes-enaho-antes-de-empezar/`. | publicada
| 2026-12-30 | Blog, Investigar con bases nacionales n.º 2 | El mapa del trabajo: de la descarga al reporte, cómo citar la base y el comité de ética. Publicada en `blog/endes-enaho-mapa-del-trabajo/`. | publicada
| 2027-01-25 (lunes doble) | Blog, Club de revistas | SALSA trial (hiponatremia; *JAMA Intern Med* 2021). Primera entrada de la sección; ritmo mensual, el último lunes de cada mes. Reglas, formato y cola en `_notas/club-de-revistas.md` | pendiente |
| 2027-02-01 (lunes doble) | Blog, El ABC de Bioepi | ¿Qué es el riesgo de sesgo? Calidad frente a riesgo de sesgo, preguntas de señalización, por qué se juzga un resultado y no el artículo, y cómo se lee un semáforo. Base de la serie "Herramienta por herramienta" (`_notas/lectura-critica.md`). Enlaza la página Lectura crítica y el SALSA trial (25/01); ese día, agregar en el SALSA y en la página el enlace de vuelta | pendiente |
| 2027-02-15 (lunes doble) | Blog, Herramienta por herramienta n.º 1 | CASPe para empezar: cómo leer un ensayo con sus 11 preguntas, aplicado al SALSA trial. Enlaza "¿Qué es el riesgo de sesgo?" (01/02), el SALSA (25/01) y la página Lectura crítica | pendiente |
| 2027-02-22 (lunes doble) | Club de revistas | SINGLE-AF (FA con riesgo intermedio; HR con pocos eventos). Requiere antes "¿Qué es el hazard ratio?" | pendiente |
| febrero de 2027 (por definir) | Club de revistas, guía | ADA Standards of Care in Diabetes—2027 | pendiente |
| 2027-03-01 (lunes doble) | Blog, Herramienta por herramienta n.º 2 | RoB 2 paso a paso con el SALSA trial: sus cinco dominios explicados con el ensayo. Antes de escribirla, revisar en riskofbias.info si ya salió la nueva versión de RoB 2. Enlaza CASPe (15/02), "¿Qué es el riesgo de sesgo?" (01/02), el SALSA y la página Lectura crítica | pendiente |
| 2026-12-30 | Blog, Investigar con bases nacionales n.º 3 | Las llaves: cómo unir los módulos sin perder ni duplicar personas. Publicada en `blog/endes-enaho-llaves/`, con código de R probado con la ENDES y la ENAHO 2025. Las n.º 1 a 3 se enlazan entre sí: publicarlas juntas o en orden. | publicada
| 2026-12-30 | Blog, Investigar con bases nacionales n.º 4 | Pesos, conglomerados y estratos sin miedo (`blog/endes-enaho-pesos/`): reproduce la anemia 6-35 meses del INEI (34,9%, IC 33,7 a 36,1). Publicada. El Prospecto R n.º 6 (17/03) debe enlazarla. |
| 2026-12-30 | Blog, Investigar con bases nacionales n.º 5 | De la pregunta del cuestionario a tu variable (`blog/endes-enaho-variables/`): cuatro trampas reales de 2025. Publicada. |
| 2026-12-30 | Blog, Investigar con bases nacionales n.º 6 | Cómo reportarlo (`blog/endes-enaho-reporte/`): STROBE 12(d) y párrafos modelo. Publicada. Serie completa. |
| 2027-03-29 o el siguiente lunes libre | Club de revistas | WATERFALL (pancreatitis aguda; detenido en análisis interino) | pendiente |

Cuando la cola se acabe, la tarea propone a Anthony las siguientes filas desde el banco de temas y no publica nada hasta que él las apruebe. El banco de temas es la lista de "Prioridades propuestas" de `_notas/temario.md` (mapa de la web frente a Gordis, Szklo y Nieto, Pagano y Rosner), más: la serie "Herramienta por herramienta" de `_notas/lectura-critica.md` (la página Lectura crítica salió el 21/12/2026), y la calculadora 2 × 2 del Consultorio.
