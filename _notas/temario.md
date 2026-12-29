# Temario de la web: epidemiología y bioestadística

Creado el 01/12/2026 a pedido de Anthony. Sirve de mapa para decidir qué temas faltan y alimentar el banco de temas del calendario (`_notas/calendario-editorial.md`). Se actualiza cada vez que se publica o se programa una entrada.

## Libros de referencia (índices verificados el 01/12/2026)

- **Gordis** = Celentano DD, Szklo M, Farag Y. *Gordis Epidemiology*. 7.ª ed. Elsevier; 2023. 20 capítulos en tres secciones.
- **Szklo** = Szklo M, Nieto FJ. *Epidemiology: Beyond the Basics*. 4.ª ed. Jones & Bartlett; 2019. 10 capítulos.
- **Pagano** = Pagano M, Gauvreau K, Mattie H. *Principles of Biostatistics*. 3.ª ed. CRC Press; 2022. 22 capítulos (Variabilidad, Probabilidad, Inferencia).
- **Rosner** = Rosner B. *Fundamentals of Biostatistics*. 14 capítulos, según el índice de la edición con ISBN 9780538733496. El índice de la 8.ª edición (2016) no se verificó capítulo por capítulo.

- **Libro de didáctica (agregado el 15/12/2026 a pedido de Anthony):** Jawlik AA. *Statistics from A to Z: confusing concepts clarified*. Hoboken (NJ): Wiley; 2016. ISBN 9781119272038. No se usa para el mapa de capítulos: es referencia de cómo enseñar. Diccionario de 60+ conceptos en artículos cortos ordenados alfabéticamente, cada uno abierto con unas cinco "claves para entender", con tablas de comparación, diagramas de flujo de conceptos y caricaturas, y artículos que explican cómo se relacionan conceptos (alfa, p, valor crítico y estadístico de prueba) y "qué herramienta usar". Incluye temas de Six Sigma y control de calidad que no nos sirven. Solo se toman ideas de formato; nunca texto ni figuras (derechos de autor). Se recomienda en Recursos.

Lo verificado es el título de cada capítulo, que se cita traducido y con su número en la edición indicada. Los subtemas de cada fila son una síntesis propia de lo que suele cubrir ese capítulo, no una copia del índice: antes de escribir una entrada, revisar el capítulo correspondiente.

## Estado

- **Cubierto**: hay una entrada publicada.
- **Programado**: tiene fecha en el calendario o es un borrador con fecha.
- **Parcial**: se menciona dentro de otra entrada, pero no tiene una propia.
- **Pendiente**: no está en la web.

## A. Epidemiología

| # | Tema | Libros | Estado en la web | Propuesta |
|---|---|---|---|---|
| A1 | Transmisión de enfermedades: cadena epidemiológica, tasa de ataque, número reproductivo básico (R0), brotes | Gordis 2 | Pendiente; programado: caso de brotes y R0 (09/04/2027) y Diseños n.º 11, investigación de un brote (14/04/2027) | Caso clínico (un brote real documentado) |
| A2 | Medidas de frecuencia: prevalencia, incidencia acumulada, tasa de incidencia, relación entre prevalencia, incidencia y duración; vigilancia | Gordis 3; Szklo 2 | Parcial: caso `tasa-de-incidencia` (08/01) | Blog o Diseños: "Prevalencia, incidencia y tasa" |
| A3 | Mortalidad y carga: tasas específicas, letalidad, años de vida potencialmente perdidos; estandarización directa e indirecta (razón de mortalidad estandarizada) | Gordis 4; Pagano 3 y 4 | Pendiente; programado: Blog de estandarización y AVPP (06/09/2027) | Prospecto R (estandarización con datos peruanos) |
| A4 | Validez de pruebas diagnósticas: sensibilidad, especificidad, valores predictivos, curva ROC | Gordis 5; Pagano 6 | Cubierto: caso `curva-roc`; programado: Diseños `pruebas-diagnosticas` (30/12) | — |
| A5 | Confiabilidad de una medición: kappa, coeficiente de correlación intraclase, Bland-Altman | Gordis 5; Szklo 8 | Pendiente (solo mencionado en el triaje); programado: Vademécum n.º 10 (03/03/2027) | Vademécum: "Kappa y CCI" |
| A6 | Historia natural y pronóstico: letalidad, supervivencia observada y relativa, Kaplan-Meier | Gordis 6; Pagano 20 | Cubierto: casos `kaplan-meier`, `hazard-ratio` | Ver B13 |
| A7 | Diseños observacionales: ecológico, transversal, casos y controles, cohortes | Gordis 7 a 9; Szklo 1; Pagano 22 | Cubierto: Diseños 1 a 3; casos `casos-y-controles-anidado`, `cohorte-retrospectiva`, `falacia-ecologica`; programado: Diseños `ecologico` (13/01), `reporte-y-serie-de-casos` (03/02) | — |
| A8 | Ensayos clínicos: aleatorización, cegamiento, ITT, cruzados, pragmáticos, fases | Gordis 10 y 11 | Cubierto: casos `itt-vs-protocolo`, `cegamiento`, `ensayo-cruzado`, `ensayos-pragmaticos`, `fases-del-ensayo`, `efecto-placebo`; programado: Diseños `ensayo-clinico` (09/12) | Pendiente menor: no inferioridad y ensayos por conglomerados |
| A9 | Medidas de asociación: RR, OR, RP, razón de tasas | Gordis 12; Szklo 3 | Cubierto: Prospecto R n.º 1, caso `rr-vs-or` | — |
| A10 | Medidas de impacto: riesgo atribuible, RA%, fracción atribuible poblacional, NNT | Gordis 13; Szklo 3 | Parcial: caso `nnt-y-nnh`; programado: Prospecto R n.º 5 (17/02) | — |
| A11 | De la asociación a la causalidad: criterios de Bradford Hill, causa suficiente y componente | Gordis 14 | Programado: Blog (lunes 17/05/2027) | Blog: "¿Asociación o causa?" |
| A12 | Sesgos de selección e información; clasificación errónea diferencial y no diferencial | Gordis 15; Szklo 4 | Parcial: casos `sesgos-por-diseno`, `sesgo-de-respuesta`, `muestreo-por-conveniencia`, `efecto-hawthorne`, `sesgos-transversales-y-cohortes`; programado: caso de clasificación errónea no diferencial (16/04/2027) y Blog "Sesgos en epidemiología" (26/04/2027) | Caso: clasificación errónea no diferencial (sesgo hacia el nulo). Blog "Sesgos en epidemiología" (pedido de Anthony, 15/12/2026): mapa completo de los sesgos (selección, información y confusión; en qué diseño aparece cada uno, cómo se previene en el diseño y cómo se reporta como limitación), que enlaza a todos los casos de sesgos y al Blog de DAGs; publicarlo después del 12/02/2027, cuando ya estén los casos del colisionador y de transversales y cohortes |
| A13 | Confusión | Gordis 15; Szklo 5 | Cubierto: caso `confusion` (21/12); programado: DAG en tres piezas (Prospecto R n.º 3, caso del colisionador 19/03, Blog 22/03) | — |
| A14 | Interacción y modificación de efecto | Gordis 15; Szklo 6 | Programado: Prospecto R n.º 7 (21/04); Blog "Confusión vs modificación de efecto" (C4.5, 03/05) | — |
| A15 | Estratificación y ajuste multivariado: Mantel-Haenszel, regresión, estandarización, puntajes de propensión | Szklo 7 | Parcial: Prospecto R n.º 3 (logística); programado: Prospecto R n.º 4 (Poisson), n.º 7 (Mantel-Haenszel, 21/04) | Pendiente avanzado: puntaje de propensión |
| A16 | Control de calidad de los datos | Szklo 8 | Parcial: control de calidad en cada Prospecto R | Ver A5 |
| A17 | Comunicación de resultados: tablas, figuras, redacción, guías STROBE y CONSORT | Szklo 9 | Parcial: sección "Cómo reportarlo"; respaldo: Blog "Cómo redactar la sección de resultados"; banco: STROBE/CONSORT | Blog |
| A18 | Tamizaje: sesgos de adelanto diagnóstico, de duración y de sobrediagnóstico | Gordis 18 | Pendiente; programado: caso de tamizaje (23/04/2027) | Caso clínico |
| A19 | Genética y ambiente; evaluación de servicios de salud; política pública; ética | Gordis 16, 17, 19 y 20; Szklo 10 | Pendiente; programado (ética): Blog de consentimiento informado y comité de ética (23/08/2027) | Baja prioridad para tesistas |
| A20 | Validación de instrumentos: validez de contenido y de constructo, confiabilidad (alfa de Cronbach, omega), análisis factorial exploratorio | Szklo 8 (confiabilidad) | Programado: Diseños n.º 12 (05/05/2027) y Vademécum n.º 14 (12/05/2027) | Agregado el 15/12/2026 a pedido de Anthony: muy frecuente en tesis peruanas con cuestionarios |
| A21 | Escala de Likert: qué tipo de variable es y cómo resumirla y analizarla | — | Programado: caso (07/05/2027) | Agregado el 15/12/2026 |
| A22 | El estudio cuasiexperimental (antes y después, con y sin grupo control) | — | Programado: Diseños n.º 13 (26/05/2027) | Agregado el 15/12/2026 para completar la serie Diseños |
| A23 | Revisiones sistemáticas y metaanálisis | — | Parcial: casos `forest-plot`, `sesgo-de-publicacion`; programado: Diseños n.º 10 (31/03/2027) | Agregado el 15/12/2026; coordinar con la Parte X del libro (enlazar, no repetir) |

## B. Bioestadística

| # | Tema | Libros | Estado en la web | Propuesta |
|---|---|---|---|---|
| B1 | Estadística descriptiva: tipos de variables, media, mediana, DE, gráficos | Pagano 2; Rosner 2 | Cubierto: casos `de-vs-ee`, `distribuciones-sesgadas`; Prospecto R n.º 2 (Tabla 1); programado: Blog "Tipos de variables" en dos partes, (1) definición y tipos (11/01/2027) y (2) escalas de medición (01/02/2027) (pedido de Anthony, 15/12/2026) | — |
| B2 | Probabilidad y distribuciones: binomial, Poisson, normal | Pagano 5 y 7; Rosner 3 a 5 | Pendiente; programado: El ABC de Bioepi (29/03/2027) | Blog: "La distribución normal: qué es y para qué la necesitas" |
| B3 | Distribución muestral, error estándar, teorema central del límite | Pagano 8; Rosner 6 | Parcial: caso `de-vs-ee`; programado: El ABC de Bioepi (05/04/2027) | Blog con simulación |
| B4 | Intervalos de confianza | Pagano 9; Rosner 6 | Cubierto: caso `ic-vs-valor-p`; programado: El ABC de Bioepi "¿Qué es el intervalo de confianza?" y Consultorio "Simulador del intervalo de confianza" (los dos el 19/04/2027; relación entre tamaño de muestra, dispersión, nivel de confianza y amplitud del IC) | — |
| B5 | Pruebas de hipótesis, valor p, errores tipo I y II, potencia, significancia clínica | Pagano 10; Rosner 7 | Cubierto: casos `ic-vs-valor-p`, `error-tipo-i-y-ii`, `significancia-clinica`; programado: El ABC de Bioepi "¿Qué es una hipótesis?" (08/02/2027) y Blog en dos partes (pedido de Anthony, 15/12/2026), (1) nivel de significancia, α y valor p (15/02/2027) y (2) errores tipo I y II y potencia, con la tabla de decisiones leída como una prueba diagnóstica (08/03/2027) | Los casos tratan errores concretos (subgrupos, "no significativo = no hay efecto", significancia clínica); estas dos entradas dan la base conceptual y los enlazan. Coordinar con los capítulos 25 y 26 del libro: enlazar, no repetir |
| B6 | Comparación de dos medias (independientes y pareadas) | Pagano 11; Rosner 8 | Cubierto: Vademécum 2; programado: Vademécum 6 (16/12) | — |
| B7 | Análisis de varianza y comparaciones múltiples | Pagano 12; Rosner 12 | Programado: Vademécum 5 (02/12); programado: Vademécum n.º 12, comparaciones múltiples y tamaño del efecto (07/04/2027) | — |
| B8 | Métodos no paramétricos | Pagano 13; Rosner 9 | Cubierto: Vademécum 3; programado: Vademécum 5 y 6 | — |
| B9 | Inferencia sobre proporciones; McNemar | Pagano 14; Rosner 10 | Cubierto: Vademécum 1; programado: Vademécum 7, McNemar (06/01) | — |
| B10 | Tablas de contingencia: chi cuadrado, Fisher, Mantel-Haenszel | Pagano 15; Rosner 10 y 13 | Cubierto: Vademécum 1; programado: Prospecto R n.º 7 (21/04) | — |
| B11 | Correlación | Pagano 16; Rosner 11 | Cubierto: Vademécum 4 | — |
| B12 | Regresión lineal simple y múltiple: supuestos, diagnóstico, interpretación de coeficientes | Pagano 17 y 18; Rosner 11 | Programado: Vademécum n.º 9 (10/02/2027) | Vademécum "Regresión lineal" y luego Prospecto R |
| B13 | Regresión logística | Pagano 19; Rosner 13 | Cubierto: Prospecto R n.º 3 (23/12); banco: ficha del Vademécum; programado: Vademécum n.º 13, ficha de regresión logística (28/04/2027) | Vademécum "Regresión logística" |
| B14 | Supervivencia: Kaplan-Meier, log-rank, regresión de Cox | Pagano 20; Rosner 14 | Parcial: casos `kaplan-meier`, `hazard-ratio`; banco: Cox; programado: Vademécum n.º 11, Cox y log-rank (24/03/2027) | Vademécum "Log-rank y regresión de Cox" |
| B15 | Datos de persona-tiempo: tasas, regresión de Poisson con desplazamiento (offset) | Rosner 14 | Parcial: caso `tasa-de-incidencia`; programado: Vademécum 8 (Poisson robusta, para prevalencias); programado: Vademécum n.º 15, Poisson con offset (02/06/2027) | Vademécum "Poisson para tasas" |
| B16 | Teoría del muestreo: aleatorio simple, estratificado, por conglomerados, sistemático | Pagano 21 | Parcial: diseño muestral en Prospecto R; caso `muestreo-por-conveniencia`; programado: Diseños "Tipos de muestreo" en dos partes, (1) probabilístico (n.º 8, 24/02/2027) y (2) no probabilístico (n.º 9, 10/03/2027) (pedido de Anthony, 15/12/2026), y Prospecto R n.º 6, diseño muestral de la ENDES con `survey` (17/03/2027) | Blog o Diseños: "Tipos de muestreo" |
| B17 | Tamaño de muestra y potencia | Pagano 9 a 11; Rosner 7 y 8 | Cubierto: calculadora `herramientas/muestra` (17/12/2026: aviso de efecto inflado, enlace con los valores y justificación descargable), caso `tamano-de-muestra`; programado: paso 0 de la calculadora y Blog "los seis caminos" (24/05/2027) | Referencia: Lakens D. Collabra Psychol. 2022;8(1):33267 (verificada) |
| B18 | Tamaño del efecto (d de Cohen, eta cuadrado y otros) | — | Programado: Vademécum n.º 12 (07/04/2027), junto con comparaciones múltiples | Agregado el 15/12/2026 |
| B19 | Datos faltantes: descripción, mecanismos e imputación | — | Programado: Prospecto R n.º 8 (19/05/2027) | Agregado el 15/12/2026 |
| B20 | Normalidad: pruebas, gráficos y transformaciones | — | Programado: Vademécum n.º 16 (23/06/2027) | Agregado el 15/12/2026; el capítulo 28 del libro trata el error de Shapiro-Wilk: enlazarlo, no repetirlo |
| B21 | Regresión a la media | — | Programado: caso (30/04/2027) | Agregado el 15/12/2026 |
| B22 | Paradoja de Simpson | — | Programado: caso (14/05/2027) | Agregado el 15/12/2026 |
| B23 | p-hacking y comparaciones múltiples no declaradas | — | Programado: caso (21/05/2027) | Agregado el 15/12/2026 (estaba en el archivo de ideas de Anthony) |
| B24 | Eventos por variable y sobreajuste en regresión | — | Programado: caso (28/05/2027) y Consultorio (19/07/2027) | Agregado el 15/12/2026 |

## C. Investigación y publicación

Agregada el 09/12/2026 a pedido de Anthony. No sale de los libros de referencia de arriba: son temas del proceso de investigar, escribir y publicar. Van al Blog, en general como entradas extra fuera de la cola de los miércoles (ver "Entradas extra" en `_notas/calendario-editorial.md`). Todo dato que cambia con el tiempo (indexación, cobros, políticas, enlaces) se verifica en su fuente primaria el día que se escribe y la entrada lleva la fecha de revisión.

| # | Tema | Estado en la web | Propuesta |
|---|---|---|---|
| C1 | Cómo elegir revista para publicar: alcance y lector de la revista, indexación, acceso abierto y cobros por publicar (APC), tiempos de revisión, revistas depredadoras | Programado: Blog `a-que-revista-envio` (17/12/2026) | Blog con lista de verificación antes de enviar. Fuentes a verificar al escribir: Think. Check. Submit., DOAJ, Master Journal List (Web of Science), Scopus/SJR, SciELO Perú, buscadores de revistas por resumen (p. ej., JANE) |
| C2 | Uso ético de la IA en investigación: qué está permitido, autoría, declaración de uso, datos confidenciales, citas y referencias inventadas | Pendiente; programado: lunes 12/07/2027 | Blog. Fuentes primarias vigentes a verificar al escribir: recomendaciones del ICMJE, posición de COPE, recomendaciones de WAME, políticas de editoriales y revistas y, si existen, normas de universidades peruanas o de CONCYTEC (no asumir que existen). Fecha de revisión visible; actualizar cada cierto tiempo |
| C3 | Redacción científica por secciones (miniserie): (1) principios generales e IMRyD; (2) título y resumen; (3) introducción: problema, justificación y objetivo; (4) métodos; (5) resultados; (6) discusión y conclusiones | Parcial: sección "Cómo reportarlo" de Prospecto R y de los Diseños; respaldo: Blog "Cómo redactar la sección de resultados"; programado: lunes 10/05, 31/05, 05/07, 26/07, 16/08 y 30/08/2027 | Miniserie del Blog. Si el respaldo "Cómo redactar la sección de resultados" llega a publicarse, es la entrega (5). Coordinar con A17 (STROBE/CONSORT) y no repetir los capítulos del libro "Errores frecuentes": enlazarlos cuando esté publicado |
| C4 | Comparaciones "X vs Y" (Blog normal, con "vs" en el título; decisión de Anthony, 11/12/2026): (1) riesgo, tasa y odds; (2) OR vs RR vs RP vs HR; (3) correlación vs regresión; (4) prevalencia vs incidencia; (5) confusión vs modificación de efecto (pedido de Anthony, 14/12/2026) | Parcial: casos `rr-vs-or`, `tasa-de-incidencia` (08/01), `hazard-ratio` (18/12); Vademécum `correlacion` (con recuadro "¿Correlación, regresión o concordancia?"); A2 pendiente; programado: (1) 18/01, (2) 22/02, (3) 05/04, (4) 14/06 y (5) 03/05/2027, todos lunes | Entradas que reúnen lo que ya existe, sin explicar desde cero: tabla comparativa (qué mide, diseño, cómo se lee, error típico), un mismo ejemplo calculado de las distintas formas (datos simulados en R, verificados), "¿cuál uso?", mitos y enlaces a casos, Vademécum y diccionario. Orden (fechas del 15/12/2026): (1) 18/01, después de la guía de la tabla 2×2 (04/01) y del caso `tasa-de-incidencia` (08/01); (2) 22/02, después del Prospecto R n.º 5 (17/02), sin repetir el capítulo 34 del libro; (3) 05/04, después de los Vademécum de regresión lineal (10/02) y de kappa/CCI (03/03); (4) 14/06 (llena A2); (5) lunes 03/05, después del Blog de DAGs (22/03) y del Prospecto R n.º 7 (21/04): la entrada explica a fondo los dos conceptos (definición, cómo se detecta cada uno, estratificación y Mantel-Haenszel en idea, qué se reporta en cada caso, "interacción" estadística frente a modificación de efecto, escala aditiva y multiplicativa, errores típicos) y deja la aplicación con la ENDES al Prospecto R n.º 7; enlaza al caso `confusion` (21/12) y a A14. Que el tema ya se toque en otras piezas no es problema: aquí se trata completo |
| C5 | Operacionalización de variables y matriz de consistencia | — | Programado: lunes 02/08/2027 | Agregado el 15/12/2026; coordinar con la miniserie C3 (enlaces en ambos sentidos) |
| C6 | Guías "¿Cómo se lee…?" (Blog normal; pedido de Anthony, 15/12/2026): (1) tabla 2×2; (2) curva ROC; (3) curva de Kaplan-Meier; (4) funnel plot; (5) histograma. El forest plot ya está cubierto por el caso `forest-plot` ("¿Cómo se lee un forest plot?", 12/03/2027) | Parcial: casos `curva-roc`, `kaplan-meier`, `sesgo-de-publicacion` (funnel), `distribuciones-sesgadas` (histograma); dicc. `tabla-2x2` | Formato: lectura sistemática como la de un electrocardiograma (orden fijo: qué hay en cada eje o casilla, qué marca cada línea o barra, qué conclusión permite y cuál no). Cada guía trae la figura anotada con números, "tres preguntas que debes hacerle", "lo que el gráfico no te dice", errores típicos, un ejercicio corto de lectura y el código de R con datos simulados. No repite los casos: los enlaza y ellos enlazan de vuelta. Fechas (lunes, actualizadas el 15/12/2026): (1) 04/01, (2) 12/04, (3) 15/03, (4) 29/03 y (5) 21/06/2027, cada una antes de su pareja (calculadora 2×2 25/01, Vademécum de Cox 24/03, Diseños de revisiones sistemáticas 31/03, Vademécum de normalidad 23/06); la de la curva ROC va después de la calculadora 2×2 y la enlaza |

Descartado por ahora (09/12/2026): entrada de recomendación de cursos sobre IA en investigación.


## D. Tutoriales y Consultorio

Agregada el 15/12/2026 a pedido de Anthony: las dos series estaban sin publicaciones nuevas. Salen los lunes desde el 25/01/2027, intercalados con el Blog (ver "Lunes y viernes desde enero de 2027" en el calendario; cambio del 15/12/2026). Ideas tomadas del archivo `ideas para desarrollar en la web o redes.txt` de Anthony (15/10/2026).

| # | Tema | Estado en la web | Propuesta |
|---|---|---|---|
| D0 | Manual de instalación de R, RStudio y Rtools | Cubierto (2023); actualizar a R 4.5 y Rtools 4.5 | Actualizar cuando haya espacio |
| D1 | Tu primer proyecto en RStudio: proyectos, carpetas, `here()` y scripts | Programado: 08/02/2027 | Tutorial |
| D2 | Importa los datos de tu tesis: Excel, SPSS, Stata, CSV y codificación | Programado: 07/06/2027 | Tutorial |
| D3 | Quarto para tu tesis | Programado: 28/06/2027 | Tutorial |
| D4 | Zotero y Quarto: citas Vancouver automáticas | Programado: 09/08/2027 | Tutorial |
| D5 | Cómo pedir ayuda: reprex y errores típicos | Programado: 13/09/2027 | Tutorial |
| D6 | Calculadora de tamaño de muestra | Cubierto: `herramientas/muestra` | — |
| D7 | Calculadora 2×2 (RP, OR, RR, sensibilidad, VPP con sus IC) | Programado: 25/01/2027 | Consultorio |
| D8 | Interpretador de resultados (OR o RP con IC: frase para la tesis y advertencias) | Programado: 01/03/2027 | Consultorio |
| D9 | Potencia alcanzada con una muestra ya fija (análisis de sensibilidad), como paso 0 de la calculadora de tamaño de muestra | Programado: 24/05/2027 | Consultorio, dentro de `herramientas/muestra` (decisión del 17/12/2026, a partir de la app de Lakens 2022) |
| D10 | Eventos por variable (cuántas variables admite tu regresión) | Programado: 19/07/2027 | Consultorio |
| D11 | Simulador del intervalo de confianza: tamaño de muestra, dispersión y nivel de confianza frente a la amplitud del IC | Programado: 19/04/2027 | Consultorio (pedido de Anthony, 15/12/2026, como entrada de Blog; se propuso como herramienta interactiva con su explicación, para que se vea el efecto al mover cada valor). No repite el simulador de 20 intervalos del capítulo 26 del libro: lo enlaza |

Banco (sin fecha): Git y GitHub para tesistas; Stata ↔ R (ahora en "R para statalovers", sección I); manuales por paquete (gtsummary, dplyr, ggplot2, survey/srvyr, epiR, labelled); verificador del resumen; selector de diseño interactivo.

## E. El ABC de Bioepi (serie transversal)

Decisión de Anthony del 15/12/2026: una serie de entradas que explican conceptos, marcada con la categoría `El ABC de Bioepi`, que reúne en `temas.html` entradas de varias secciones. Formato y criterios en el calendario editorial.

| Entrada | Sección | Fecha |
|---|---|---|
| El estudio transversal; casos y controles; cohortes; ensayo clínico; pruebas diagnósticas | Diseños | publicadas (pruebas diagnósticas: 30/12/2026) |
| `nnt-y-nnh`; `hazard-ratio` | Caso clínico | publicadas (el HR el 18/12/2026) |
| Tipos de variables, partes 1 y 2 (B1) | Blog | 11/01 y 01/02/2027 |
| Riesgo, tasa y odds (C4.1) | Blog | 18/01/2027 |
| ¿Qué es una hipótesis? (B5) | Blog | 08/02/2027 |
| Nivel de significancia; errores tipo I y II y potencia (B5) | Blog | 15/02 y 08/03/2027 |
| La distribución normal (B2) | Blog | 29/03/2027 |
| Error estándar y teorema central del límite (B3) | Blog | 05/04/2027 |
| ¿Qué es el intervalo de confianza? (B4) | Blog | 19/04/2027 |

### E.1 Medidas de El ABC de Bioepi (pedido de Anthony, 18/12/2026; pendiente, sin fecha)

Motivo: el caso `hazard-ratio` (publicado el 18/12/2026) supone que el lector ya sabe qué es un HR; quien no maneja el concepto se pierde. Una entrada del ABC por medida, con el formato fijo de la serie: qué es (definición en una frase), cómo se calcula (con una tabla o un ejemplo pequeño), cómo se lee (qué significa 1, mayor y menor que 1, y su IC), cómo se interpreta con un ejemplo clínico, cómo se reporta (tesis y artículo), con qué se confunde y en qué se diferencia de las otras medidas (comparación breve que enlaza el Blog "OR vs RR vs RP vs HR", sin repetirlo) y el error frecuente (enlace al caso).

| Entrada | Enlaces obligatorios | Prioridad |
|---|---|---|
| ¿Qué es el hazard ratio (HR)? | Casos `hazard-ratio` y `kaplan-meier` (estos enlazan de vuelta al publicarse); guía de Kaplan-Meier (15/03/2027); Vademécum de Cox (24/03/2027) | 1: idealmente antes del 22/02/2027 |
| ¿Qué es el riesgo relativo (RR)? | Diseño cohortes y ensayo clínico; caso `rr-vs-or`; Prospecto R n.º 1 | 2 |
| ¿Qué es el odds ratio (OR)? | Diseño casos y controles; caso `rr-vs-or`; Vademécum de regresión logística (28/04/2027) | 2 |
| ¿Qué es la razón de prevalencias (RP)? | Diseño transversal; Prospecto R n.º 1; Vademécum de Poisson (02/06/2027) | 2 |
| ¿Qué es la razón de tasas de incidencia (IRR)? | Caso `tasa-de-incidencia`; Blog "Riesgo, tasa y odds" (18/01/2027) | 3 |
| Diferencia de riesgos, riesgo atribuible y NNT | Caso `nnt-y-nnh`; Prospecto R n.º 5 (17/02/2027) | 3 |
| Fracción atribuible (en expuestos y poblacional) | Prospecto R n.º 5 (17/02/2027) | 3 |

Orden propuesto: las de prioridad 1 y 2 antes del Blog "OR vs RR vs RP vs HR" (22/02/2027), que pasaría a ser la comparación de entradas que ya existen. Fechas por definir con Anthony.
Medidas de pruebas diagnósticas (decidido el 18/12/2026, con el criterio de Anthony: orden, practicidad, didáctica y filosofía de la marca): la sensibilidad, la especificidad y los valores predictivos **no** tienen entrada propia, porque el Diseño n.º 5 "Pruebas diagnósticas" (30/12/2026, ya en la serie) los explica con la tabla, el efecto de la prevalencia y los errores frecuentes; repetirlos dispersaría al lector. Sí se agrega una entrada para lo que ese Diseño solo calcula en el código y no explica:

| Entrada | Enlaces obligatorios | Prioridad |
|---|---|---|
| Razones de verosimilitud: de la probabilidad antes de la prueba a la probabilidad después (cómo usa el clínico un resultado, con el nomograma de Fagan) | Diseño n.º 5 "Pruebas diagnósticas"; calculadora 2×2 (25/01/2027); guía de la curva ROC (12/04/2027); errores tipo I y II (08/03/2027) | 3 |

Los términos sensibilidad, especificidad y valor predictivo del Diccionario de Prospecto R enlazan con "Para leer más" al Diseño n.º 5.

Banco para la serie (sin fecha): población y muestra; validez interna y externa; precisión y exactitud; variable confusora (la base del caso `confusion`).

## F. Club de revistas (sección del Blog, decisión de Anthony del 20/12/2026)

Un artículo relevante al mes, analizado en una ficha clínica y estadística con versión imprimible. Reglas, formato, uso de tablas y figuras, y cola en `_notas/club-de-revistas.md`. Primera entrada: SALSA trial (25/01/2027). Tres formatos: ensayo o estudio, guía o consenso, y revisión sistemática; los dos últimos también enseñan el tema, no solo sus novedades. Siguientes: SINGLE-AF (22/02/2027), guía ADA 2027 (febrero, extra) y WATERFALL (marzo).

## G. Bioepi en una hoja: cheatsheets sin código (Recursos; desde el 20/12/2026)

Una hoja por tema, sin código. Plan, orden y forma de hacerlos en `_notas/cheatsheets-temas.md`. N.º 1: "OR, RR y RP: cuándo usar cada una".

## H. Lectura crítica (página fija, serie del Blog y cheatsheet; desde el 21/12/2026)

Página `lectura-critica.qmd` con las herramientas por diseño, serie del Blog "Herramienta por herramienta" (cada herramienta aplicada a un artículo del Club de revistas) y cheatsheet n.º 8. Se suman una entrada base del ABC, "¿Qué es el riesgo de sesgo?" (01/02/2027), y una de cierre sobre GRADE. Primeras fechas: CASPe 15/02 y RoB 2 01/03/2027 (lunes dobles). Plan y banco en `_notas/lectura-critica.md`.

## I. Bases secundarias (desde el 27/12/2026)

Guía fija de descarga de la ENDES y la ENAHO (Recursos → Guías prácticas) y serie del Blog "Investigar con bases nacionales" (seis entradas cortas, fechas por definir); "Recetario de indicadores de la ENDES y la ENAHO" en R y Stata (Recursos → Manuales); "R para statalovers" (cheatsheet de encuestas complejas y entradas cortas de traducción). Plan en `_notas/bases-secundarias.md`.

## Prioridades

Aprobado el 01/12/2026: regresión lineal (24/02), Bradford Hill (03/03) y kappa/CCI (10/03) entran al calendario. El resto sigue como banco de temas.

Por utilidad para una tesis de ciencias de la salud:

1. B12 Regresión lineal (Vademécum): es el vacío más grande de la parte de bioestadística.
2. A5 Kappa y CCI (Vademécum): validación de instrumentos y concordancia entre evaluadores, frecuente en tesis.
3. A11 ¿Asociación o causa?, criterios de Bradford Hill (Blog).
4. B14 Log-rank y Cox (Vademécum).
5. A3 Estandarización de tasas (Prospecto R).
6. A12 Clasificación errónea no diferencial (caso clínico).
7. A18 Sesgos del tamizaje (caso clínico).
8. B16 Tipos de muestreo (Blog o Diseños).
9. B2 y B3 Distribución normal y teorema central del límite (Blog).
10. A1 Brotes y R0 (caso clínico).
