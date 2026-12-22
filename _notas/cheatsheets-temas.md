# Bioepi en una hoja (cheatsheets sin código)

Idea de Anthony (archivo `ideas para desarrollar en la web o redes.txt`, 15/10/2026); serie iniciada el 20/12/2026. Una hoja A4 horizontal por tema, con la marca, en **Recursos → Cheatsheets → Bioepi en una hoja**.

## Nombre y etiqueta (21/12/2026)
Cada hoja lleva arriba "Cheatsheet · <área>" (Epidemiología, Bioestadística, Metodología o Redacción científica), sin número; la misma área va como etiqueta en Recursos. La subsección de Recursos se llama "Bioepi en una hoja" (decisión de Anthony, 21/12/2026).

## Estilo (aprobado por Anthony el 21/12/2026)
Inspirado en sus cheatsheets de epiR, rstatix y survival para Posit: título fino con ":: CHEATSHEET", subtítulo, triángulo tenue arriba a la derecha, marca "Bioestadística en línea" (versión oscura `recursos/_cheatsheets/marca-oscura.png`, hecha a partir de `images/marcas/logo-bel.png`) con la web y la cuenta, y al lado el hexágono "Bioepi · en una hoja" con el área. Letra Source Sans 3; secciones numeradas (primer bloque de cada columna); naranja para errores y recuadros; pie centrado con la licencia. Un color por área: Epidemiología azul marino (`body class="epi"`), Bioestadística morado (`bio`), Metodología azul petróleo (`met`), Redacción científica verde oscuro (`red`). `generar.js` ajusta solo el ancho de las columnas para que terminen a la misma altura y luego agranda el contenido hasta llenar la hoja. Si una hoja no debe numerar sus secciones: `<div class="cols sin-num">`.

## Cómo se hace
- Fuente HTML en `recursos/_cheatsheets/<slug>.html`; `node recursos/_cheatsheets/generar.js <html> pdf-files/temas/<slug>.pdf images/cheatsheets/<slug>_es.jpg` genera el PDF y la vista previa (luego reducir la vista previa a 1200 px de ancho).
- `generar.js` agranda el contenido hasta llenar la hoja (zoom automático). Si una columna queda muy corta, se agrega contenido útil, no relleno.
- **La hoja se llena completa** (regla de Anthony, 21/12/2026), como los cheatsheets de paquetes de R: ninguna columna termina con un hueco grande. Si sobra espacio, se agrega contenido que enseña (un ejemplo más, una trampa frecuente, cómo se reporta con una frase modelo) o se mueven bloques entre columnas; nunca relleno.
- **Enlaces** (regla de Anthony, 21/12/2026): todo enlace a la web va como "· Visita: anthonyromero.netlify.app/…" y es un hipervínculo real en el PDF. Cuando una hoja menciona otro cheatsheet, su nombre es un hipervínculo al PDF (`<a class="cs" href="https://anthonyromero.netlify.app/pdf-files/temas/<slug>.pdf">`), en vez de escribir otra URL.
- Una sigla o una regla mnemotécnica no se nombra sin explicarla (qué significa cada letra, por qué funciona y cuándo falla).
- Se agrega en `recursos/cheatsheets-temas.yml` y se renderiza `recursos.qmd`.
- Estructura fija: lo esencial del tema, cómo decidir, cómo se lee o interpreta, un ejemplo numérico, errores frecuentes, cómo se reporta, "Para aprender más" (entradas de la web ya publicadas; nunca enlazar entradas que aún no salen) y referencias verificadas.
- Tono del lector (segunda persona), nada de frases que le hablen al autor. Licencia CC BY-SA 4.0, igual que los otros cheatsheets.

## Serie (numeración por orden de publicación; aprobada por Anthony el 21/12/2026)
| n.º | Tema | Se apoya en | Estado |
|---|---|---|---|
| 1 | OR, RR y RP: cuándo usar cada una | caso `rr-vs-or`, Prospecto R n.º 1, Diseños | hecho (PR #69) |
| 2 | Diseños de estudio de un vistazo | algoritmo con trazo a mano de `disenos/`, Diseños 1 a 4 | hecho (PR #69) |
| 3 | ¿Qué prueba estadística uso? (rehace el mapa del Triaje) | Blog `que-prueba-estadistica`, Vademécum | hecho (PR #69) |
| 4 | Tamaño de muestra: qué necesitas según tu objetivo | calculadora `herramientas/muestra` | hecho (PR #69) |
| 5 | Cómo reportar resultados: frases modelo | casos `ic-vs-valor-p` y `de-vs-ee` | hecho (PR #69) |
| 6 | Sesgos frecuentes y cómo prevenirlos | ocho casos de sesgos publicados | hecho (PR #69) |
| 7 | Checklist STROBE para tu tesis | STROBE (Ann Intern Med 2007), resumido con nuestras palabras | hecho (PR #69) |
| 8 | ¿Qué herramienta de lectura crítica uso? (antes "Lectura crítica de un artículo en una página") | página fija `lectura-critica.qmd` | hecho (PR de Lectura crítica, 21/12/2026); sale junto a la página. El 25/01/2027, al publicar el SALSA trial, agregar el enlace en la página (no en la hoja, que ya remite a la página) |
| 9 | Medidas de asociación: cuál usar | casos `rr-vs-or` y `hazard-ratio`; cheatsheet n.º 1 | hecho (PR de cheatsheets del 21/12/2026). Al salir el Prospecto R n.º 5 (17/02/2027), agregar su enlace |
| 10 | Medidas de impacto: cuánto se gana si se actúa | caso `nnt-y-nnh`; cheatsheet n.º 9 | hecho (misma PR). Al salir el Prospecto R n.º 5 (17/02/2027), agregar su enlace |
| 11 | Pruebas diagnósticas: Se, Es, VPP, VPN y LR | caso `curva-roc`; página Lectura crítica (QUADAS-2) | hecho (misma PR). Al salir Diseños "Estudios de pruebas diagnósticas" (30/12/2026) y la calculadora 2×2 (25/01/2027), agregar sus enlaces |
| 12 | Primeros pasos en RStudio | Tutorial "Tu primer proyecto en RStudio" | pendiente; sale el 08/02/2027 junto al tutorial |
| 13 | Estructura del proyecto de tesis | estructura general que comparten los proyectos de tesis de pregrado en ciencias de la salud en el Perú | pendiente; versión general para cualquier universidad del Perú (decisión de Anthony, 21/12/2026), con la nota "revisa el reglamento y el formato de tu facultad". Antes de escribirlo, revisar varios reglamentos y formatos vigentes de universidades peruanas y quedarse solo con lo común; si se menciona una norma nacional (Ley Universitaria, SUNEDU, RENATI), verificarla en la fuente oficial |

## Banco de temas (ideas de Anthony del 21/12/2026, revisadas; el número se asigna al publicar)
Cada hoja sale junto a la entrada que la respalda, o después, para poder enlazarla.

| Tema | Ajuste propuesto | Sale con o después de |
|---|---|---|
| Medidas de morbilidad | Prevalencia (puntual y de periodo), incidencia acumulada, densidad de incidencia y tasa de ataque: qué es cada una, qué diseño la da y cómo se confunden | Blog "Riesgo, tasa y odds" (18/01/2027) |
| Tipos de variables y escalas de medición | Junto con qué análisis permite cada escala | ABC "Tipos de variables", parte 2 (01/02/2027) |
| Medidas de resumen | Cualitativas (frecuencias, proporciones) y cuantitativas (media o mediana, DE o RIC): cuál según la distribución y cómo va en la Tabla 1 | después del caso `distribuciones-sesgadas` (05/02/2027) |
| Muestreo: tipos y cuándo usar cada uno | Idea añadida | Diseños n.º 8, muestreo probabilístico (24/02/2027) |
| Validez y confiabilidad de instrumentos | Idea añadida (muy pedida en tesis): validez de contenido y de constructo, alfa de Cronbach, kappa y CCI | Vademécum de kappa y CCI (03/03/2027) |
| Inferencia en una hoja | Idea añadida: hipótesis, valor p, IC, errores tipo I y II y potencia | Blog "Errores tipo I y II y potencia" (08/03/2027) |
| Medidas de mortalidad | Tasas bruta y específicas, mortalidad infantil y neonatal, razón de mortalidad materna (una razón, no una tasa), letalidad y mortalidad proporcional; la estandarización, en breve | marzo de 2027; enlazar el Blog de estandarización y AVPP cuando salga (06/09/2027) |
| Modelos de regresión más usados | Lineal, logística, Poisson y Cox: qué desenlace, qué coeficiente da (β, OR, RP o RR, HR), supuestos y cuántas variables admite | Vademécum de Cox (24/03/2027), después de la regresión lineal (10/02) y el Interpretador (01/03) |
| Distribuciones de probabilidad en salud | Normal, binomial, Poisson, t y chi cuadrado: dónde aparece cada una y para qué sirve | ABC "La distribución normal" (29/03/2027) |
| Demografía y dinámica poblacional | Renombrado (antes "dinámica poblacional"): pirámide de población, natalidad, fecundidad, migración, razón de dependencia y transición demográfica, pensando en el ASIS | abril de 2027 |
| Causalidad: de Bradford Hill a los DAG | Idea añadida | Blog de Bradford Hill (17/05/2027) |

Al publicar el n.º 12: agregar en sus "Para aprender más" la entrada del mismo día, y en esas entradas un enlace de vuelta al cheatsheet.
