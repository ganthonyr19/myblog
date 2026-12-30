# Estado del sitio y de Prospecto R

Última actualización: 25 de diciembre de 2026. Empezó el 13 de octubre de 2026 como resumen de la conversación que creó Prospecto R, para continuar el trabajo del sitio en otra conversación sin perder contexto; desde entonces suma una sección por cada cambio técnico. Quarto no publica las carpetas que empiezan con `_`, así que este archivo no aparece en la web.

## 1. Ramas

| Rama | Estado | Contenido |
|---|---|---|
| `master` | Publicada en Netlify | Sitio actual. Netlify publica la carpeta `_site` tal como está en el repositorio (se renderiza en local). |
| `fase-2-estructura` | Sin unir | Menú en español (Inicio, Tutoriales, Blog, Recursos, Sobre mí), `lang: es`, página Recursos, carpetas `tutoriales/` y `blog/`. |
| `prospecto-r` | Sin unir | Toda la serie Prospecto R (ver sección 2). Parte de `master`. |
| **`integracion-web`** | **Lista para revisar** | `fase-2-estructura` + `prospecto-r`. Es la rama a publicar. |

En `integracion-web` el menú queda: **Inicio · Aprende ▾ (Prospecto R, Tutoriales, Blog) · Recursos · Sobre mí** (decisión de Anthony: Prospecto R con entrada propia, agrupada con Tutoriales y Blog en el menú desplegable «Aprende»). El enlace de X es `https://x.com/ganthonyrc` (en `fase-2-estructura` estaba el antiguo `twitter.com/ganthonyr94`; la integración usa el correcto).

Otros cambios en `integracion-web` pedidos por Anthony: se quitó el botón «Descargar CV en PDF» de Sobre mí y la mención a Percy Soto en Recursos (se mantiene en las referencias del CV, que no pidió cambiar). La sección Blog (`blog/`) está vacía: queda reservada para entradas de opinión y novedades, distintas de los tutoriales.

### Recursos: cheatsheets (rama `recursos-cheatsheets`)

`recursos.qmd` muestra los cheatsheets en tarjetas, con dos listados que se alimentan de archivos YAML:

- `recursos/cheatsheets-propios.yml`: epiR, survival y rstatix (originales de Anthony, PDF en español e inglés).
- `recursos/cheatsheets-traducidos.yml`: gtsummary, srvyr, labelled, stata2r, regex, R base (con Thatiane Ramírez Porras) y Git y GitHub.
- `recursos/cheatsheets.ejs`: plantilla de las tarjetas. Los estilos están al final de `styles.css` (sección CHEATSHEETS).
- PDF en `pdf-files/` y miniaturas (primera página, JPEG de 800 px) en `images/cheatsheets/`.
- Cada tarjeta tiene el campo `posit:`. Cuando Anthony tenga el enlace de Posit, se escribe ahí y aparece el botón «Ver en Posit»; si está vacío, no aparece.
- Origen de los archivos: `F:\OneDrive\R\My R projects\contribuciones\cheatsheets` en el equipo de Anthony (estado de cada envío a Posit en su `README.md`).

### Antes de publicar (pendiente)

1. Renderizar el sitio completo **en local** con Quarto 1.10.18: `quarto render`. Aquí no se pudo porque:
   - `about.qmd` usa `pacman` y `scholar` (consulta Google Scholar).
   - `posts/Manual/index.qmd` usa `vembedr`.
   Por eso `_site/about.html` y `_site/posts/Manual/index.html` aún tienen el menú antiguo.
2. Revisar el sitio (menú, Prospecto R, comentarios).
3. Hacer commit de `_site`, subir y abrir el PR de `integracion-web` hacia `master`. **Unir a `master` publica el sitio: requiere la autorización explícita de Anthony.**
4. Después, se pueden borrar `fase-2-estructura` y `prospecto-r`.

### Versión de Quarto

El sitio se renderiza con **Quarto 1.10.18**. Usar otra versión rompe el JavaScript (`quarto.js` es un módulo desde 1.10). También se actualizó `_site/site_libs/quarto-listing/quarto-listing.js`, que venía de una versión antigua y hacía que el filtro por categorías no mostrara ninguna entrada.

## 2. Prospecto R

Serie de minitutoriales de análisis de datos de salud en R, al estilo de las *recipes* de Posit, con datos reales del Perú. Firma: Anthony Romero Cerdán + Bioestadística en línea (@bioestadisticaenlinea). Nombres de los niveles: **Dosis inicial** y **Dosis plena** (decisión final de Anthony).

El botón «Escríbeme» (`contacto:` en `prospecto/_metadata.yml`) abre WhatsApp (51955446754) con el mensaje «Hola, vi tu tutorial Prospecto R en tu página web y quiero información sobre asesoría para mi tesis», distinto del de Instagram, para saber de dónde llega cada contacto.

### Convenciones

- Todo en español y con **coma decimal** (`options(OutDec = ",")`, funciones `fmt()` y `pct()`, espacio no separable antes de `%`).
- Las cifras del texto se calculan al compilar; nunca se escriben a mano.
- Los datos (ENDES, ENAHO) **no se suben**: cada lector los descarga del INEI. `.gitignore` excluye `prospecto/**/ENDES`.
- Estructura de cada entrega (metáfora del prospecto de un medicamento): Indicación, Composición, Posología (pasos), Resultado, Contraindicaciones y reacciones adversas, Cómo reportarlo, Autoevaluación, Referencias, Reproducibilidad.

### Dos niveles por tema

| Archivo | Nivel | Contenido |
|---|---|---|
| `inicial.qmd` | **Dosis inicial** | Lo indispensable (p. ej., sin diseño muestral). Termina con «Siguiente dosis». |
| `plena.qmd` | **Dosis plena** | Todo, incluido lo complejo. |

Cada dosis empieza con la casilla «¿Qué dosis te toca?» (3 preguntas de sí o no del tema) y una franja que indica el nivel. La primera categoría es `Dosis inicial` o `Dosis plena` (filtro del listado). Reglas completas en `prospecto/_plantilla/LEEME.md`.

### Archivos

- `prospecto/index.qmd`: listado (tarjetas con imagen, título, subtítulo y tiempo de lectura; filtro por categorías; sin comentarios).
- `prospecto/diccionario.qmd`: 20 términos con definición propia y fuentes (Porta, Rothman, Kirkwood, Hosmer, Lumley, ficha técnica ENDES 2024, etc.). Pendiente: que Anthony revise las definiciones.
- `prospecto/_metadata.yml`: opciones comunes (CSS, script, código plegado, `freeze: auto`, enlace `contacto`, comentarios giscus).
- `prospecto/estilo/`: `prospecto.css`, `prospecto.html` (definiciones emergentes y botón «Copiar para mi tesis») y `fuentes/` (Inter, Fraunces, JetBrains Mono autoalojadas, licencia OFL).
- `prospecto/_plantilla/`: `hero.html` (imagen «receta»), `ficha.html` (ficha PDF A4), `render.js`, `LEEME.md`. Uso: `node render.js ../<tema>/receta_<nivel>.json` crea `receta_<nivel>.png` (1080 × 1350), `receta_<nivel>_web.png` (1200 × 630) y `ficha_<nivel>.pdf`.
- `prospecto/or-vs-rp/`: entrega n.º 1, «¿OR o razón de prevalencias?» (ENDES 2024, obesidad abdominal mujeres vs. hombres).
  - Dosis inicial (muestra, sin diseño): RP 3,44 (3,31 a 3,58); OR 6,92.
  - Dosis plena (con diseño): prevalencias 62,0 % y 20,3 %; RP 3,05 (2,86 a 3,24); OR 6,38; RP estandarizada desde la logística 2,97.
  - Todo Prospecto R con datos abre el Paso 1 con una frase visible (los datos no vienen con el script: los descarga el lector del INEI) y un recuadro desplegable "Cómo descargar los datos y dónde guardarlos" con tres pasos: descarga (enlace y tabla de módulos), descompresión y dónde queda la carpeta (carpeta de trabajo, `getwd()`, árbol de carpetas con el nombre del script descargable y ejemplo de ruta completa con barras /), y el `stop()` de `ruta` dice en qué carpeta buscó R (`getwd()`). El encabezado del script .R repite dónde poner los datos. Origen: Anthony, 27/12/2026.
  - Todo bloque de código que no se ejecuta al compilar (`eval: false`) debe correr solo, en una sesión nueva de R: carga sus paquetes y crea los objetos que usa. Antes de publicarlo se prueba así, copiándolo desde la página. Origen: el bloque opcional del DAG del n.º 3 dependía del objeto `dag` y de `dagitty` del bloque anterior (Anthony, 27/12/2026).
  - Cada dosis genera al compilar su script descargable (`inicial.R`, `plena.R`, verificados de principio a fin) y su JSON de receta y ficha. Compilar primero `plena.qmd`, porque `inicial.qmd` lee `receta_plena.json`.

### Entrega n.º 2: «La Tabla 1 de tu tesis» (`prospecto/tabla-1/`)

- Pregunta: características de las personas de 15 y más años con y sin presión arterial alta (criterio del INEI: promedio de dos mediciones ≥ 140/90, sin gestantes). Módulos ENDES 2024: 1640 (CSALUD01), 1629 (RECH0, RECH1), 1630 (RECH23) y 1632 (RE223132).
- Dosis inicial: `tbl_summary()` sin diseño, formato de tesis, exportación a Word (`tabla1_inicial.docx`).
- Dosis plena: `tbl_svysummary()` con el diseño; n sin ponderar con % ponderado (la N ponderada es suma de pesos); nota al pie de las pruebas en español; tabla de prevalencias por fila con `svyciprop()` (advertencia: `add_ci()` con `percent = "row"` da intervalos por columna); Word (`tabla1_plena.docx`, `tabla2_plena.docx`).
- Cifras: n = 30 825; presión alta 14,2 % (IC 95 %: 13,5 a 14,9), hombres 18,3 %, mujeres 10,2 % (INEI: 14,2; 18,3; 10,3). Zona rural: 36,7 % en la muestra y 17,9 % en la población.
- Paquetes usados al compilar: gtsummary 2.6.1, gt 1.3.0, flextable 0.10.1, survey 4.5, broom 1.0.13, knitr 1.52. Para volver a ejecutar las páginas en otra computadora hacen falta versiones recientes de esos paquetes (gtsummary 2.x exige survey ≥ 4.5 y flextable ≥ 0.9.11).
- El diccionario sumó: mediana y RIC, porcentaje por columna y por fila, prueba de chi cuadrado (Rao-Scott) y valor p.
- La plantilla de la receta acepta el campo `big` (cifra destacada en HTML); si falta, muestra RP y OR como en la entrega 1.

### Elementos de cada página

Código plegado («Ver código»), resultados en bloques «Mira el resultado», guía «Cómo leerlo» tras cada salida, enlaces punteados al diccionario con definición al pasar el mouse, botones de descarga (.R y ficha PDF), botón «Copiar para mi tesis», autoevaluación de 3 preguntas, llamada a la asesoría y comentarios.

### Comentarios (giscus)

Activados en `prospecto/_metadata.yml`: repositorio `ganthonyr19/myblog`, categoría de Discussions **Prospecto R** (formato Announcement), `repo-id: R_kgDOVFWTfQ`, `category-id: DIC_kwDOVFWTfc4DIXEF`, mapeo `pathname`, en español. Discussions activado y app giscus instalada solo en `myblog`. Funcionan cuando el sitio se publique.

### Pendientes de Prospecto R

- Revisar en el sitio publicado que las fórmulas (KaTeX desde CDN) y los comentarios se vean bien.
- Las imágenes y textos para redes de la entrega 1 (en `ig_asesorias\prospecto\p1` del equipo de Anthony) usan las cifras de la dosis plena y no llevan distintivo de nivel.

## Consultorio estadístico (`herramientas/`)

Nombre elegido por Anthony (15 oct 2026): **Consultorio estadístico**. Menú superior: «Consultorio» (`herramientas/index.qmd`, portada con los módulos). Módulos: **Muestra** (`herramientas/muestra/`) y **Triaje** (vive dentro de la entrada de blog `blog/que-prueba-estadistica/`, sección «Haz tu triaje»). También aparece en `recursos.qmd`.

### Calculadora de tamaño de muestra (`herramientas/muestra/`)

- `index.qmd`: interfaz en HTML fijo (para que los enlaces `a.dic` tengan definición emergente con `prospecto/estilo/prospecto.html`), fórmulas, verificación, referencias y llamada a WhatsApp.
- `motor.js`: cálculos. Una proporción (Lwanga y Lemeshow 1991, con DEFF y población finita n0/(1+(n0−1)/N)); dos proporciones (Fleiss con y sin corrección de continuidad, casos y controles con OR, cohorte con RR, transversal con RP y r = (1−e)/e); dos medias (t no central, Lenth AS 243, igual a `power.t.test`); diagnóstica (Buderer 1996); correlación (z de Fisher, Hulley 2013). Pérdidas: ceiling(n/(1−L)) por grupo.
- `app.js`: lee supuestos, escribe n con desglose, observaciones del jurado, párrafo para la tesis (con marcas amarillas para completar), código R, curva de sensibilidad SVG y enlaces de lectura según el diseño. Acepta enlaces preconfigurados: `#mod=prop`, `#mod=dprop&dis=cc|co|tr`, `#mod=med`, `#mod=dx`, `#mod=cor`.
- `verificacion.R`: compara el motor con R. Resultado al 15 oct 2026: dos proporciones = `EnvStats::propTestN` (dif. máx. 2,6e-7) y `power.prop.test`; dos medias = `power.t.test` (r = 1) y potencia exacta en R para r ≠ 1; una proporción = fórmula en R y `epiR::epi.sssimpleestb` sin N (con N epiR usa n0/(1+n0/N) y puede dar 1 menos); `epiR::epi.sscc(fleiss = TRUE)` devuelve NA en epiR 2.0.99.

### Triaje (`blog/que-prueba-estadistica/`)

- `index.qmd`: entrada «¿Qué prueba estadística uso?»: las cuatro preguntas, triaje interactivo, mapa completo, cinco mitos, párrafo para el proyecto, autoevaluación y referencias verificadas.
- `triaje.js`: árbol de preguntas (`Q`) y recetas (`R`) con indicación, posología, diagnóstico diferencial, código R (funciones verificadas: epiR::epi.tests, irr::kappa2/icc, rstatix::cochran_qtest/dunn_test/games_howell_test/anova_test) y ejemplo de reporte (cifras ilustrativas).

## Serie «Diseños de estudio» (`disenos/`)

- Una entrada por diseño (decisión de Anthony, para generar volumen). Hechas: `transversal/`, `casos-y-controles/`, `cohortes/`. Anunciadas como «Próximamente» en la portada `disenos/index.qmd`: ensayo clínico, pruebas diagnósticas, ecológico, reporte y serie de casos.
- Estructura de cada entrada: sello, frase central, diagrama SVG, cuándo elegirlo, cómo se analiza (tabla 2×2 con cifras ilustrativas y código R), fortalezas y límites, sesgos, errores frecuentes en tesis, tamaño de muestra (enlace a la calculadora ya configurada), STROBE, autoevaluación, referencias, llamada a WhatsApp.
- El transversal usa cifras reales del Prospecto R n.º 1 (ENDES 2024: obesidad abdominal 62,0 % vs. 20,3 %; RP 3,05; OR 6,38).
- `disenos/_metadata.yml` aplica `prospecto.css`, `estilo/editorial.css` y el script del diccionario.
- Las entradas aparecen en el listado del blog y en «Lo más reciente» del inicio (`"disenos/*/index.qmd"`).

## Identidad visual

- Emblemas SVG propios en `images/marcas/`: `prospecto`, `consultorio`, `muestra`, `triaje`, `disenos`, `blog`. Se muestran como «sello» al inicio de cada página (clase `.sello` en `estilo/editorial.css`).
- Portadas 1200 × 630 de cada entrada: `node images/marcas/tarjeta.js salida.png '{"emblema":"disenos","serie":"…","subserie":"…","titulo":"…","bajada":"…"}'` (con `CHROMIUM=/ruta/a/chromium` si hace falta). Usa `tarjeta.html`, las fuentes de Prospecto R y el logo `logo-bel.png`.
- Componentes editoriales nuevos en `estilo/editorial.css`: tarjetas numeradas, triaje, mapa de pruebas, mitos, diagramas, pros y contras, llamada a la calculadora, rejilla de serie.

## Instagram (@bioestadisticaenlinea)

- Ícono en el menú superior, enlace en el pie de página, en el inicio y en «Sobre mí».
- Tarjeta «¿Te sirvió? Seguir @bioestadisticaenlinea» al final de cada página con título que no sea listado ni el inicio: `_includes/sigue.html` (incluido en `_quarto.yml`), estilos en `styles.css`. Para ocultarla en una página: clase `sin-sigue` en el body.
- **Cierre compacto (decisión de Anthony, 11/11/2026, regla para todo lo que se publique):** si la página tiene un bloque `.cta` (WhatsApp) y es el último elemento de su sección, el script lo envuelve junto con la tarjeta de Instagram en `<div class="cierre">`: dos tarjetas compactas lado a lado (apiladas en menos de 640 px). Sin `.cta`, la tarjeta de Instagram sale sola, compacta y a media columna. Estilos en `styles.css` (sección «Cierre de las entradas»). Se usa `display:flex` y un `div` (no `grid` ni `aside`) porque Quarto asigna columnas de su rejilla de página a esos elementos y rompe el diseño.

## Cómo renderizar aquí (lecciones del 15 oct 2026)

- No usar `quarto render` del proyecto completo en el contenedor: limpia `_site/`, falla en `about.qmd` (scholar) y deja el sitio a medias. Si pasa, `git restore _site`.
- Renderizar archivo por archivo. Las páginas de Prospecto R con `--use-freezer` y `LANG=C.UTF-8` (si no, se re-ejecutan y cambian `_freeze`).
- Al renderizar un archivo suelto, Quarto no siempre actualiza los recursos copiados (`styles.css`, `.js`): compararlos con `cmp` y copiarlos a `_site/`.
- `about.qmd` (ahora con el enlace a Instagram) y `posts/Manual/index.qmd` deben renderizarse en la computadora de Anthony; mientras tanto conservan el menú anterior.

## Mejoras del 15 oct 2026 (rama `mejoras-entradas`)

- Etiqueta del autor: "Autor" (no "Autor/a"), fijada en `_quarto.yml` con `language: title-block-author-single` (Anthony, 27/12/2026).
- Páginas de consulta sin tiempo de lectura (p. ej., manuales): `body-classes: sin-lectura` en `format: html`; `_includes/entradas.html` lo respeta.
- Tiempo de lectura en todas las entradas: `_includes/entradas.html` toma el valor que calcula Quarto en `temas.html` (el mismo de los listados) y, si la página no está ahí, lo estima con 200 palabras/min. Los listados del blog, tutoriales y temas muestran también `reading-time`.
- Código plegado en todo el sitio (`code-fold: true` en `_quarto.yml`).
- Diccionario: persona-tiempo y regresión de Cox, enlazados desde la entrada de cohortes y el triaje.
- Comentarios: retirados de todo el sitio por decisión de Anthony (basta con Instagram y WhatsApp). Se quitó giscus de `prospecto/_metadata.yml`.
- Palabras clave: al hacer clic en una palabra clave de una entrada se abre `temas.html#tema=<palabra>`, página fuera del menú que muestra solo las entradas con esa palabra clave (filtro propio en JavaScript; el filtro `#category=` de Quarto 1.10 no funciona con categorías múltiples). Si se agrega una sección nueva, sumar su ruta a `contents` de `temas.qmd`.

## Series Caso clínico estadístico y Vademécum estadístico (26 oct 2026, rama `casos-y-vademecum`)

- Redactadas en otra cuenta; las notas completas de la serie (formato, reglas, temas, puntos por revisar) están en `_notas/series-casos-y-vademecum.md`.
- Carpetas `casos/` (29 casos, martes del 20/10/2026 al 04/05/2027) y `vademecum/` (4 fichas, jueves del 22/10 al 12/11/2026). Emblemas en `images/marcas/casos.svg` y `vademecum.svg`. Menú «Aprende» y `contents` de `blog.qmd`, `index.qmd` y `temas.qmd` actualizados. Diccionario ampliado con los términos nuevos.
- **Publicación escalonada** (decisión de Anthony): solo se publican las entradas cuya fecha ya pasó, al ritmo de Instagram. El resto lleva `draft: true` y en la portada de su serie aparece como tarjeta «pronto» con la fecha.
- Cada semana: `python3 _notas/publicar-por-fecha.py` (con `--simular` para ver sin cambiar, o `--hoy AAAA-MM-DD`). Quita o pone `draft: true` según la fecha, cambia las tarjetas de `casos/index.qmd` y `vademecum/index.qmd`, y lista qué renderizar. Después: renderizar esos archivos uno por uno, luego `blog.qmd`, `index.qmd` y `temas.qmd`, y hacer commit.
- Quarto deja como texto sin enlace cualquier enlace a un borrador. Cuando el destino se publica, el script indica qué página que lo enlaza hay que volver a renderizar.
- Portadas (1200 × 630) generadas con `images/marcas/tarjeta.js` para las 29 entradas, las 4 fichas y las dos series. Requiere `npm install` en `prospecto/_plantilla/`.
- Las tablas `.mapa` de los casos van dentro de `<div style="overflow-x:auto">` (en 390 px desbordaban).
- Se volvieron a renderizar todas las páginas con menú para que aparezcan las dos series. Siguen pendientes, como antes, `about.qmd` y `posts/Manual/index.qmd` (renderizar en la computadora de Anthony).

## Publicación dos veces por semana (2 nov 2026, rama `publicacion-2x-semana`)

- Decisión de Anthony: publicar en la web dos veces por semana. Las entradas pendientes se reprogramaron para **martes y viernes**, del 3 de noviembre de 2026 al 16 de febrero de 2027, en el mismo orden (las fichas 3 y 4 del Vademécum, el 6 y el 13 de noviembre). Se saltan el viernes 25 de diciembre y el viernes 1 de enero.
- Una tarea programada de Claude se ejecuta cada martes y viernes temprano: corre `publicar-por-fecha.py`, renderiza lo que indica y abre una PR lista para revisar. **Anthony la une**; Claude no hace merge.
- Para renderizar en el contenedor: R de Ubuntu (`apt-get install r-base-core r-cran-survival r-cran-metafor r-cran-sandwich r-cran-survey r-cran-rmarkdown r-cran-knitr`) y Quarto 1.10.18 (`.deb` de los releases de GitHub).
- Los carruseles de Instagram de cada caso salen después de su fecha en la web (calendario en `ig_asesorias/calendario-publicaciones.md` del equipo de Anthony).

## Publicación tres veces por semana (7 nov 2026, rama `web-3x-semana`)

- Decisión de Anthony: la web pasa a **lunes, miércoles y viernes**. Las 27 entradas pendientes van del 9 de noviembre de 2026 al 13 de enero de 2027, en el mismo orden (ficha 4 el 11 de noviembre). Se saltan el 25 de diciembre y el 1 de enero.
- La tarea programada corre lunes, miércoles y viernes a las 6:13 a. m. de Lima.


## «Cómo leer esta salida» (regla de Anthony, 11 nov 2026, para todo lo que se publique)

- Toda salida de R que se interpreta lleva debajo un bloque `::: {.lee-salida}`: una lista numerada donde cada punto empieza con un fragmento copiado **tal cual** de la salida entre comillas invertidas, y luego la explicación (qué es y cómo se interpreta). Cierra siempre con un párrafo `**En una frase:** …` con la redacción para la tesis.
- `_includes/lee-salida.html` busca cada fragmento en la salida del bloque de R anterior, en orden, y le pone el número del punto. Si un fragmento no aparece, el punto queda sin número en la salida: revisarlo. Los fragmentos deben seguir el orden en que aparecen en la salida.
- Si un bloque produce varias salidas que conviene explicar por separado, se divide en varios bloques de R. No se explican las salidas que solo preparan datos ni los gráficos.
- Estilos en `styles.css` (sección «Cómo leer esta salida»). Decimales con coma en la explicación; el fragmento citado conserva el punto de R.
- Prospecto R ya tenía su propio formato (`<details class="salida">` + `::: {.leer}`) y se mantiene.
- Aplicado el 11/11/2026 a las 4 fichas del Vademécum y a los 29 casos (también a los que aún están en borrador).

## Tildes dañadas en descargas (corregido el 11 nov 2026)

- Síntoma: en las fichas PDF de Prospecto R las tildes salían como «<U+00E9>», «<U+00F3>», etc. (or-vs-rp inicial y plena, tabla-1 inicial).
- Causa: el 15/10/2026 los `.qmd` de Prospecto R se compilaron en un contenedor sin configuración UTF-8 (LANG=C). R escribió `receta_*.json` y los `.R` descargables con esas secuencias. Luego se corrigieron el JSON y los `.R`, pero los PDF no se regeneraron.
- Corrección: fichas regeneradas con `node prospecto/_plantilla/render.js <receta.json> --solo-ficha`.
- Para que no se repita:
  1. Todo lo que ejecute R en un contenedor corre con `LANG=C.UTF-8`.
  2. `render.js` se detiene si el JSON trae tildes dañadas, y tiene la opción `--solo-ficha`.
  3. `python3 _notas/revisar-descargables.py` revisa PDF (con pdftotext), `.R`, JSON, CSV, TXT y HTML; córrelo antes de cada commit que toque descargas o Prospecto R. Está incluido en la tarea programada de publicación.

## Estadísticas de visitas: GoatCounter (23 nov 2026)

- Cuenta de Anthony, código `anthonyromero`. Panel privado: https://anthonyromero.goatcounter.com
- `_includes/goatcounter.html` (incluido en todas las páginas desde `_quarto.yml`) carga `count.js` solo en `anthonyromero.netlify.app`: no cuenta las vistas previas de Netlify ni las pruebas locales. No usa cookies.
- **Decisión de Anthony:** al inicio las estadísticas son solo para él. **Cuando las lecturas pasen de 100, se hace público el contador** (discreto, junto al tiempo de lectura de cada entrada). Para activarlo: en GoatCounter, Settings → «Allow adding visitor counts on your website», y en el sitio llamar a `goatcounter.visit_count()` después de que cargue `count.js`. Las cifras públicas se guardan en caché hasta 4 horas.

## TikTok junto a Instagram (23 nov 2026)

- Decisión de Anthony: donde aparece Instagram, aparece también TikTok (@bioestadisticaenlinea, https://www.tiktok.com/@bioestadisticaenlinea).
- Menú (ícono), pie de página, enlaces del inicio y de Sobre mí, tarjeta «¿Te sirvió?» al final de cada entrada (dos botones), plantilla de portadas `images/marcas/tarjeta.html` y PDF del mapa de pruebas.
- En el pie, la arroba va escapada (`\@`) para que Pandoc no la lea como cita.
- Las portadas ya generadas conservan solo Instagram; las nuevas salen con ambas redes.

## Usuario de Instagram nuevo (23 nov 2026)

- Anthony cambió el usuario de Instagram a **@bioestadisticaenlinea** (igual que TikTok). El anterior, @bioestadistica.en.linea, ya no existe: Instagram no redirige usuarios antiguos.
- Cambiado en menú, pie, inicio, Sobre mí, tarjeta de cierre, plantilla de portadas, PDF del mapa y todas las portadas ya generadas.
- Al regenerar las portadas se corrigió `tarjeta.html`: la bajada se calculaba antes de que cargara la fuente del título, y en títulos de dos líneas quedaba encimada (pasaba en los casos 2, 9 y 11). Ahora carga las fuentes primero y `tarjeta.js` espera a que la página esté lista.

## Código reproducible en todo el sitio (regla de Anthony, 30 dic 2026, para todo lo que se publique)
Todo bloque de R que el lector pueda copiar (incluidos los ```r de Diseños, Casos, Vademécum y Blog, no solo los `eval: false` de Prospecto R) debe funcionar al pegarlo en RStudio, en una sesión nueva:
- Instala lo que falte con `paquetes <- c(...)`, `faltan <- paquetes[!paquetes %in% rownames(installed.packages())]` e `if (length(faltan) > 0) install.packages(faltan)`. Si solo usa R base y `survival`, lo dice en un comentario.
- Crea o carga todos los objetos que usa. Si no hay datos reales, crea datos ilustrativos con `set.seed()` que reproduzcan las cifras de la entrada (por ejemplo, la tabla 2 × 2), y nada de `data = datos` sin definir `datos`.
- Comentarios con «≈» con el resultado esperado, para que el lector compruebe que le salió bien.
- Preferir R base y paquetes livianos; `gtsummary` u otros pesados solo si la entrada los necesita de verdad.
- Prueba obligatoria antes de publicar: correr el bloque en una sesión limpia (sin paquetes extra) y otra vez copiándolo desde la página renderizada.
Origen: Diseños n.º 5 (pruebas diagnósticas, 30/12/2026) no instalaba `epiR` y usaba `datos` sin crearlo; el mismo problema estaba en Diseños n.º 1 a 4. Corregidos los cinco.

## Provecho real antes que volumen (regla de Anthony, 21 dic 2026, para todo lo que se publique)

Origen: el caso n.º 17 (`confusion`) se publicó con la explicación "de libro" de la discrepancia entre el Nurses' Health Study y el WHI (confusión por usuario sano) y sin la evidencia que la corrigió (reanálisis de Hernán 2008: usuarios prevalentes, tiempo desde la menopausia, duración del seguimiento). Además daba por sabido qué es un confusor y no bajaba a la práctica. Se reescribió el mismo día.

- **No se publica por publicar ni para llenar la web.** Cada entrada debe dejarle al lector algo que no sabía y que puede usar. Si no llega a eso, se mejora o se mueve de fecha, aunque quede un día sin publicación.
- **Equilibrio, no exceso.** La extensión la decide lo que el lector necesita para entender y aplicar, no un mínimo ni un máximo de palabras: nada de relleno ni de secciones puestas porque sí.
- **Antes de escribir (o de publicar un borrador ya escrito), tres preguntas:**
  1. ¿La explicación sigue vigente? Con un ejemplo famoso o histórico, buscar si la literatura posterior corrigió o matizó la explicación clásica, y contar la versión actual.
  2. ¿Se define lo que se da por sabido? Si el concepto central no tiene todavía su entrada base en la web, se explica en el propio texto con lo justo (un recuadro breve basta).
  3. ¿Le sirve en la práctica? Qué hace el lector con esto en cualquier investigación (tesis, artículo, proyecto), al leer o publicar artículos y en su propio aprendizaje; no solo en la tesis (precisión de Anthony, 21/12/2026). Si las respuestas ya lo dicen, no hace falta una sección aparte; si no, se agrega "En la práctica".
- **Las afirmaciones deben razonarse con los datos del caso**, no ser solo definiciones; y una afirmación marcada como verdadera no puede depender de un supuesto que no dice.
- **Revisión con una semana de anticipación:** los borradores ya escritos (casos 19 a 30, entradas en cola) se revisan con estas tres preguntas antes de su fecha, no solo los nuevos.
- Revisión del 21/12/2026 de los casos publicados (1 a 16): cumplen; solo se precisó la afirmación c) del n.º 16 (el HR vale "en cualquier momento" solo si se cumplen los riesgos proporcionales).

## Estilo de escritura para todo lo nuevo (25 y 26 nov 2026)

- Decisiones de Anthony: el símbolo % va pegado al número ("15%", "IC 95%"), nunca "15 %"; comillas rectas "", nunca «». Decimales con coma.
- Aplica a toda entrada, recuadro, portada o texto nuevo, y a las publicaciones de redes. El contenido ya publicado no se reescribe salvo que Anthony lo pida.

## Correcciones del 1 dic 2026

- **Error de JavaScript en el inicio** (`list.min.js`, "reading 'childNodes'"): el listado "Lo más reciente" usa `max-items: 3`; con eso Quarto no genera la lista de paginación, pero sus opciones de list.js sí la piden. `index.qmd` agrega, justo después del listado, una `<ul class="pagination">` vacía y oculta antes de que el listado se inicie. Verificado sin errores a 390 y 1280 px.
- **Triaje, receta de Wilcoxon** (`blog/que-prueba-estadistica/triaje.js`): el ejemplo de reporte ya no dice "la mediana bajó de 7 a 4" (eso compara medianas de cada medición, que no es lo que evalúa la prueba), sino la mediana y el RIC de las diferencias, como la ficha n.º 6. El código agrega `summary(dif)`.

## Calculadora de muestra: opción "Ensayo clínico" (1 dic 2026)

- Pedido de Anthony. En "Comparar dos grupos: un desenlace sí/no" hay un cuarto diseño, `ec` ("Ensayo clínico (riesgo relativo)"): misma fórmula de Fleiss que cohortes ($p_1 = RR \times p_0$), con etiquetas propias (riesgo en el grupo control, asignación grupo control por cada uno del grupo de intervención), párrafo para el proyecto, código R con nombres `intervencion` y `control`, y avisos (superioridad con asignación individual; no sirve para no inferioridad, equivalencia ni conglomerados; pérdidas por abandono). Enlace directo: `herramientas/muestra/index.html#mod=dprop&dis=ec`.
- Pruebas (`herramientas/muestra/pruebas/ensayo-clinico.R`): 4 escenarios (RR < 1 y > 1, asignación 1:1, 2:1 y 1:2, con y sin corrección de continuidad, potencia 80% y 90%). La calculadora coincide con la fórmula en R en los 4; con `power.prop.test()` en el caso sin corrección; y en 20 000 ensayos simulados por escenario la potencia obtenida fue 0,802, 0,803, 0,904 y 0,799 (objetivos 0,80, 0,80, 0,90 y 0,80). El código R que entrega la página reproduce los mismos números.
- De paso: los selectores ya no desbordan en celular y la casilla "Aplicar corrección de continuidad" ya no se parte en columnas.
- Enlace a "El ensayo clínico" (Diseños n.º 4, publicado el 09/12) agregado en `LEE.dprop_ec` de `app.js` el 10/12/2026, antes de los dos casos que ya enlazaba.

## Estilo: % pegado y comillas rectas (1/12/2026)

- Se pasó todo el sitio a "15%" (sin espacio) y a comillas "" (sin «»): entradas publicadas y borradores de casos, vademécum, diseños, blog, diccionario, calculadora, triaje y el PDF del mapa.
- Prospecto R (tabla-1 y or-vs-rp) también, el mismo día: se volvió a ejecutar con los CSV de la ENDES 2024 de la carpeta de Anthony (enlazados en `prospecto/*/ENDES/2024`, que está en .gitignore). Las cifras salieron idénticas. Recetas PNG y fichas PDF regeneradas con `render.js`.
- Para volver a ejecutar Prospecto R aquí hacen falta las versiones con que se hizo: gtsummary 2.6.1, gt 1.3.0, flextable 0.10.1, epiR 2.0.99 (desde el archivo de CRAN; cloud.r-project.org está permitido en la configuración de Anthony), además de broom ≥ 1.0.8 (sin él, `add_p()` deja los valores p vacíos sin dar error) y survey 4.5.
- Las tablas de texto de Prospecto R se deslizan dentro de su recuadro en celulares (antes ensanchaban la página unos píxeles).
- No se tocó `about.qmd` (se renderiza en la computadora de Anthony) ni `colaboraciones/sia/` (reportes externos).
- En la web, Pandoc muestra las comillas "" como comillas tipográficas “ ”, igual que en las entradas anteriores.

## Prospecto R n.º 3: regresión logística con DAG (borrador para el 23/12/2026)

- Carpeta `prospecto/regresion-logistica/` (inicial y plena), fecha 2026-12-23. Plan en `_notas/prospecto-r-03-plan.md`. Nivel educativo con `HV106` (como en el n.º 2), no `QS25N`.
- Borrador nuevo para Prospecto R: `draft: true` va en `prospecto/<tema>/_metadata.yml`, no en los .qmd, para no cambiar el hash del freeze. `publicar-por-fecha.py` lo pone o lo cambia a `draft: false` según la fecha de `inicial.qmd` (un `_metadata.yml` solo con comentarios no es válido).
- Al publicar: `quarto render prospecto/<tema>/plena.qmd --use-freezer`, luego `inicial.qmd --use-freezer` y `prospecto/index.qmd`. Sin `--use-freezer`, Quarto vuelve a ejecutar R al renderizar un archivo suelto y pide los datos de la ENDES. Probado el 01/12/2026 sin datos: funciona.
- `_freeze/prospecto/regresion-logistica/` se generó con los datos y va en el repositorio. Si se edita un .qmd de esta carpeta, hay que volver a ejecutarlo con los datos.
- dagitty guarda las coordenadas como texto: con `options(OutDec = ",")` los decimales se pierden. Usar coordenadas enteras.
- Diccionario: + colisionador, grafo acíclico dirigido, mediador, sobreajuste (fuentes: Greenland 1999, Textor 2016, Hernán y Robins 2020, Schisterman 2009).
- Tarea "Web: PR de publicación" actualizada para Prospecto R (comandos con `--use-freezer`).

## Freeze de Prospecto R desfasado y cómo evitarlo (25 dic 2026)

- Problema (detectado en la PR #78): el commit `77463c4` (20/12) cambió solo la fila "Nivel" de la ficha ("Dosis plena" → "Dosis plena (nivel avanzado)", "Dosis inicial" → "Dosis inicial (nivel básico)") en `regresion-logistica/plena.qmd`, `tabla-1/{inicial,plena}.qmd` y `or-vs-rp/{inicial,plena}.qmd`. El `hash` de `_freeze/` dejó de coincidir con el .qmd y `quarto render … --use-freezer` intentaba ejecutar R y fallaba sin los datos. (`regresion-logistica/inicial.qmd` ya se había corregido en la PR #79.)
- **Regla: al editar cualquier .qmd de Prospecto R, aunque sea solo texto, hay que volver a ejecutarlo con los datos de la ENDES para que el freeze siga sirviendo.** Quarto guarda en el freeze el texto completo del documento, no solo los resultados de R, y su `hash` es el MD5 del .qmd (Quarto convierte antes el texto a fin de línea LF, así que da igual si el archivo está en Windows).
- Volver a ejecutar con los datos solo sirve **en el mismo entorno** con que se generó el freeze. Si cambia el entorno, la página cambia aunque las cifras sean las mismas. Versiones del freeze actual (las imprime cada entrega): R 4.3.3, Quarto 1.10.18, data.table 1.14.10, survey 4.5, gtsummary 2.6.1, gt 1.3.0, flextable 0.10.1, epiR 2.0.99, sandwich 3.1.0, lmtest 0.9.40, marginaleffects 0.18.0, dagitty 0.3.4 y ggdag 0.2.13. Lo que se vio el 25/12 al volver a ejecutar:
  - En la PC de Anthony (R 4.5.2, otras versiones de paquetes): las cifras y tablas salieron idénticas, pero cambiaban el bloque de versiones, el CSS de Bootstrap del sitio (otro archivo) y knitr agregaba a cada bloque un atributo `original.code`.
  - En el contenedor, con knitr 1.45 o con knitr 1.53 y markdown 2.1 / commonmark 2.0.0: la columna del valor p de `tbl_svysummary()` salía vacía (`<br />` en lugar de "<0,001"). No se publicó.
- Cómo se resolvió (PR del 25/12, rama `freeze-prospecto-r`): como el cambio era solo esa línea de texto fuera de los bloques de código, en cada uno de los cinco freeze se reemplazó esa misma línea en `result.markdown` y se puso el `hash` nuevo (MD5 del .qmd con fin de línea LF), con lo que cada freeze queda igual al que daría ejecutar R en el entorno original. Se comprobó renderizando las seis páginas con `--use-freezer` **sin** los datos (Quarto no ejecutó R) y comparando `_site/`: solo cambiaron la fila de nivel (que el HTML ya mostraba), espacios al final de línea, fechas del sitemap y, en `regresion-logistica/inicial.html`, los enlaces a la dosis plena (publicada el 25/12). `revisar-descargables.py`: "Sin tildes dañadas".
- En adelante: si el cambio de un .qmd de Prospecto R es **solo de texto fuera de los bloques de código**, se puede actualizar así el freeze (misma línea en `result.markdown` y `hash` nuevo) y comprobarlo con `--use-freezer` sin datos. Si cambia **código o datos**, hay que volver a ejecutar con la ENDES en un entorno con las versiones de arriba, y revisar que no cambien el bloque de versiones, los valores p ni el CSS.
- Datos: en el contenedor se usan los CSV de `F:\OneDrive\R\My R projects\04 Data nacional ENDES-ENAHO\ENDES\2024` (RECH0, RECH1, RECH23, RE223132 y CSALUD01; unos 62 MB) enlazados en `prospecto/<tema>/ENDES/2024`, que está en `.gitignore`. En la PC de Anthony, el equivalente es una unión: `mklink /J "prospecto\<tema>\ENDES" "F:\OneDrive\R\My R projects\04 Data nacional ENDES-ENAHO\ENDES"`, con OneDrive en pausa; después se quita con `rmdir "prospecto\<tema>\ENDES"` (sin `/s`: así borra solo el enlace, no los datos).

