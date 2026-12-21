# Bioepi en una hoja (cheatsheets sin código)

Idea de Anthony (archivo `ideas para desarrollar en la web o redes.txt`, 15/10/2026); serie iniciada el 20/12/2026. Una hoja A4 horizontal por tema, con la marca, en **Recursos → Cheatsheets → Bioepi en una hoja**.

## Nombre y etiqueta (21/12/2026)
Cada hoja lleva arriba "Cheatsheet · <área>" (Epidemiología, Bioestadística, Metodología o Redacción científica), sin número; la misma área va como etiqueta en Recursos. La subsección de Recursos se llama "Bioepi en una hoja" (decisión de Anthony, 21/12/2026).

## Cómo se hace
- Fuente HTML en `recursos/_cheatsheets/<slug>.html`; `node recursos/_cheatsheets/generar.js <html> pdf-files/temas/<slug>.pdf images/cheatsheets/<slug>_es.jpg` genera el PDF y la vista previa (luego reducir la vista previa a 1200 px de ancho).
- `generar.js` agranda el contenido hasta llenar la hoja (zoom automático). Si una columna queda muy corta, se agrega contenido útil, no relleno.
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
| 9 | Primeros pasos en RStudio | Tutorial "Tu primer proyecto en RStudio" | pendiente; sale el 08/02/2027 junto al tutorial |
| 10 | Estructura del proyecto de tesis | estructura general que comparten los proyectos de tesis de pregrado en ciencias de la salud en el Perú | pendiente; versión general para cualquier universidad del Perú (decisión de Anthony, 21/12/2026), con la nota "revisa el reglamento y el formato de tu facultad". Antes de escribirlo, revisar varios reglamentos y formatos vigentes de universidades peruanas y quedarse solo con lo común; si se menciona una norma nacional (Ley Universitaria, SUNEDU, RENATI), verificarla en la fuente oficial |

Al publicar el n.º 9: agregar en sus "Para aprender más" la entrada del mismo día, y en esas entradas un enlace de vuelta al cheatsheet.
