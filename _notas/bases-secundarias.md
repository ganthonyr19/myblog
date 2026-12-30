# Bases secundarias: guía de descarga y serie "Investigar con bases nacionales"

Ideas de Anthony (27/12/2026), aprobadas y ordenadas el mismo día.

## 1. Guía fija: "Descarga la ENDES y la ENAHO paso a paso" (Recursos → Manuales, junto al manual de instalación de R)
- Página fija y actualizable (con "Última revisión"), no entrada del Blog: el portal del INEI cambia.
- Capturas anotadas (recuadros y flechas en coral, una frase por paso) y un GIF corto y liviano por encuesta con el recorrido completo. Texto alternativo en cada imagen.
- Contenido: qué es cada encuesta (a quién entrevista, cuestionarios, qué es un módulo y cómo se numera por año); dónde están el cuestionario, la ficha técnica y el diccionario de variables; qué formato descargar (CSV) y por qué no abrirlos antes en Excel; carpeta de trabajo y estructura `ENDES/2024/`; errores frecuentes (ruta, codificación, nombres de carpeta por año, tamaño); adelanto breve de llaves y pesos, con enlace a la serie y a los Prospecto R.
- Opción "descargar desde R": verificada. El enlace de cada ícono CSV es `https://proyectos.inei.gob.pe/iinei/srienaho/descarga/CSV/<código de encuesta>-Modulo<módulo>.zip` (ENDES 2024 = 968, ENAHO 2024 anual = 966, módulos de la ENAHO con dos dígitos). La función `descargar_inei()` de la guía la probó Anthony en su laptop el 27/12/2026: funciona. Cada zip trae su carpeta con los CSV, el cuestionario, el diccionario y la ficha técnica.
- Estado: guía en `manuales/descargar-endes-enaho/` (Recursos → Manuales), revisión del portal del 27/12/2026; enlazada desde el Paso 1 de los Prospecto R n.º 1 a 3. Revisar el portal cada seis meses o cuando un lector avise de un cambio; actualizar capturas y "Última revisión".
- Cada Prospecto R mantiene su recuadro desplegable (tabla de módulos de esa dosis y árbol de carpetas) y suma "¿Primera vez? Mira la guía paso a paso".
- Alcance inicial: ENDES y ENAHO. Otras encuestas del INEI, después, con la misma estructura.
- Para redes (chat de redes): "Cómo descargar la ENDES en 60 segundos".

## 2. Serie del Blog "Investigar con bases nacionales" (categoría "Bases secundarias")
Decisión: serie dentro del Blog, no sección nueva, para no fragmentar el sitio con pocas entradas; si pasa de unas ocho entradas, se evalúa darle página propia. No repite los Prospecto R: la serie explica el qué y el porqué y cómo planear el trabajo; el código va en los Prospecto R (n.º 6 para el diseño muestral) y en el recetario (sección 3), y se enlaza.

Anthony, 29/12/2026: fragmentar las entradas para que no sean largas (meta: 6 a 10 minutos de lectura cada una) y dejar las fechas pendientes de definir (todo junto en enero, una por semana o día de por medio). Las filas de esta serie en el calendario editorial quedan "por definir".

| n.º | Entrada | Enlaza |
|---|---|---|
| 1 | Antes de empezar: qué puede y qué no puede responder la ENDES o la ENAHO (qué es una base secundaria, diseño transversal, prevalencias y RP, temporalidad, cuál elegir según el tema, unidad de análisis: hogar, persona, mujer, niño) | guía de descarga, Prospecto R n.º 1 a 3 |
| 2 | El mapa del trabajo: de la descarga al reporte (descarga, diccionario, unión de módulos, variables, diseño muestral, análisis, reporte), cómo citar la base y qué pedirle al comité de ética (confirmar en cada universidad; no afirmar exoneraciones) | n.º 1, guía de descarga |
| 3 | Las llaves: cómo unir los módulos sin perder ni duplicar personas (llaves de la ENDES y de la ENAHO, verificadas en sus diccionarios) | n.º 2, Prospecto R n.º 3 |
| 4 | Pesos, conglomerados y estratos sin miedo: por qué importan y qué pasa si se ignoran (conceptual) | Diseños n.º 8, Prospecto R n.º 6 |
| 5 | De la pregunta del cuestionario a tu variable: diccionario, códigos especiales (no sabe, sin dato), filtros de población y definiciones operacionales verificadas | n.º 3, recetario |
| 6 | Cómo reportar un estudio con la ENDES o la ENAHO: STROBE más el diseño muestral, frases modelo y limitaciones típicas | cheatsheet STROBE, Lectura crítica |

Si alguna pasa de 10 minutos al redactarla, se divide en dos.

## 3. Recetario de indicadores de la ENDES y la ENAHO, en R y Stata (aprobado 29/12/2026)
- Página fija en Recursos → Manuales (no entradas del Blog): es material de consulta que se actualiza con cada ENDES o ENAHO nueva y conserva su enlace. Si crece demasiado, una página por encuesta.
- Cada indicador: definición oficial del INEI y población de referencia; módulos y variables; código en pestañas **R | Stata** (`panel-tabset`), con el diseño muestral; comprobación contra la cifra oficial del informe principal del INEI de ese año ("si tu código no reproduce la cifra del INEI, hay un error antes del análisis").
- Indicadores candidatos (definiciones por verificar en la documentación del INEI antes de escribir): ENDES: anemia en niños de 6 a 35 meses, desnutrición crónica infantil, lactancia materna exclusiva, control prenatal, parto institucional, uso de anticonceptivos, violencia contra la mujer, sobrepeso y obesidad, hipertensión arterial. ENAHO: pobreza monetaria, seguro de salud, agua y saneamiento, NBI, años de estudio. Empezar con unos cuatro.
- Verificación del código (regla): R se corre con los datos reales (los de la laptop de Anthony, o los que él conecte a la sesión). Stata: primera comprobación con `dofile` (ver abajo); la confirmación final, cuando Anthony consiga Stata, en Stata real. Sin ninguna de las dos, el código de Stata no se publica y la página sale solo con R.
- `dofile` (github.com/jeffzyliu/dofile, `pip install --pre dofile`, versión 0.1.0.dev2, alfa, MIT): reimplementación abierta de la sintaxis de Stata 14 (OpenDTA), no es Stata. Probado el 29/12/2026 con datos simulados de encuesta (4 estratos, 40 conglomerados): `import delimited`, `svyset ... [pweight=], strata() singleunit(centered)`, `svy: proportion`, `svy: logistic`, `gen`/`replace`, `egen ..., by()` y `collapse [pw=]` corrieron, y las proporciones, errores estándar y OR coincidieron con el paquete survey de R (`svydesign(..., nest = TRUE)`, `survey.lonely.psu = "adjust"`). Discrepancia: en `svy: tabulate area anemia, row ci` ignoró `row ci` y mostró proporciones de celda, algo que Stata real no hace. Por eso no reemplaza a Stata real: sirve para detectar errores de sintaxis y de cálculo, no para certificar la salida.
- Nota para la entrada de pesos y el recetario: en `svyglm` los IC de `confint()` usan los grados de libertad residuales del modelo (gl del diseño menos los parámetros), mientras que `svy: logistic` de Stata usa los gl del diseño; los OR y los EE coinciden y los IC difieren en el tercer decimal. Explicarlo para que nadie crea que un programa se equivoca.

## 4. "R para statalovers" (idea de Anthony, 29/12/2026; aprobada)
- Para quien aprendió Stata (epidemiólogos, analistas de salud y asesores que trabajan con la ENDES) y quiere hacer lo mismo en R.
- Ya existe en Recursos la cheatsheet traducida "De Stata a R" (`stata2r_es`, 2 páginas): cubre importación, exploración, `gen`, `egen`, dummies, regresión, logit/probit/tobit e IV, pero no `svyset`/`svy:`, `merge`, `collapse` ni `reshape`. No se duplica: la cheatsheet propia sería "De Stata a R con encuestas complejas (ENDES y ENAHO)": `svyset`, `svy:` y `subpop()`, `merge 1:1` y `m:1` con sus llaves, `collapse`, `reshape`, `tab`/`svy: tab`, `logistic`/`poisson` con `svy:`, `esttab` → gtsummary.
- Entradas cortas de traducción, una idea por entrada (por ejemplo: "Tu `svyset` en R", "Tu `merge` en R sin perder casos"), que enlazan al recetario y a los Prospecto R. Pueden vivir como subserie del Blog con la etiqueta "R para statalovers".
- Orden de trabajo: serie n.º 1 y 2 (no necesitan datos) → recetario con los primeros cuatro indicadores (necesita los datos y el informe del INEI) → cheatsheet de encuestas complejas → entradas de traducción.

Regla: todo dato sobre las encuestas (llaves, códigos, definiciones, ética) se verifica en la documentación oficial del INEI antes de publicar.

## 5. Estado (30/12/2026)
- Serie completa: n.º 1 a 6 publicadas el 30/12/2026 a pedido de Anthony. n.º 4 reproduce el cuadro 9.8 del INEI (anemia 6-35 meses OMS 2024: 34,9%, IC 33,7 a 36,1, CV 1,8%, n 9 306, casos ponderados 2 854) con RECH6 + RECH1 (HV103 = 1) + RECH0, HC57A 1:4, HV005/1e6, HV001, HV022; con HC57 da 43,4% (cuadro 9.7). Sigue: recetario de indicadores (sección 3) y R para statalovers (sección 4).
- Identidad de la serie: sello "Blog · Investigar con bases nacionales · n.º X de 6", color turquesa (`--bn-color`), un dibujo a mano por entrada con versión vertical para celular (`<picture>`), tablas `.tabla-bn` que en celular pasan a tarjetas (etiquetas desde la cabecera, `estilo/bases-nacionales.html`), checklist numerado, recorrido de la serie al final. Estilos en `estilo/bases-nacionales.css`; utilidades de dibujo en `estilo/_dibujos/rough-comun.js`.
- Datos de referencia: fichas técnicas y bases 2025 (ENDES código 1036 en la carpeta de Anthony; el portal ofrece hoy 1038; ENAHO 2025 anual 1031). Cuestionarios, pesos y representatividad iguales a 2024. Llaves y conteos verificados con los datos (ver n.º 3).
- Recetario de indicadores (sección 3): hecho el 30/12/2026 en `manuales/recetario-endes-enaho/` con anemia, desnutrición crónica, presión arterial alta y pobreza; cada receta probada copiando el código desde la página (PR #93).
- R para statalovers (sección 4): cheatsheet "De Stata a R con encuestas complejas" en borrador, aprobado por Anthony el 30/12/2026, en `recursos/_cheatsheets/stata-svy/` (ver su `LEEME.md`). Queda en pausa hasta que Anthony tenga licencia de Stata; recién entonces se verifica el código de Stata, se hace la versión en inglés y se escriben las entradas de traducción.
