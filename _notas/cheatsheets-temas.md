# Cheatsheets de temas (sin código)

Idea de Anthony (archivo `ideas para desarrollar en la web o redes.txt`, 15/10/2026); serie iniciada el 20/12/2026. Una hoja A4 horizontal por tema, con la marca, en **Recursos → Cheatsheets → De temas**.

## Cómo se hace
- Fuente HTML en `recursos/_cheatsheets/<slug>.html`; `node recursos/_cheatsheets/generar.js <html> pdf-files/temas/<slug>.pdf images/cheatsheets/<slug>_es.jpg` genera el PDF y la vista previa (luego reducir la vista previa a 1200 px de ancho).
- Se agrega en `recursos/cheatsheets-temas.yml` y se renderiza `recursos.qmd`.
- Estructura fija: lo esencial del tema, cómo decidir, cómo se lee o interpreta, un ejemplo numérico, errores frecuentes, cómo se reporta, "Para aprender más" (entradas de la web ya publicadas; nunca enlazar entradas que aún no salen) y referencias verificadas.
- Tono del lector (segunda persona), nada de frases que le hablen al autor. Licencia CC BY-SA 4.0, igual que los otros cheatsheets.

## Orden propuesto (por aprobar con Anthony)
| n.º | Tema | Se apoya en | Estado |
|---|---|---|---|
| 1 | OR, RR y RP: cuándo usar cada una | caso `rr-vs-or`, Prospecto R n.º 1, Diseños | publicado en la PR del 20/12/2026 |
| 2 | Diseños de estudio de un vistazo | algoritmo con trazo a mano de `disenos/`, Diseños 1 a 5 | pendiente |
| 3 | Lectura crítica de un artículo en una página | Club de revistas (SALSA trial, 25/01/2027) | pendiente; idealmente junto al 25/01 |
| 4 | Tamaño de muestra: supuestos por diseño | calculadora `herramientas/muestra`, caso `tamano-de-muestra` (05/03) | pendiente |
| 5 | Cómo reportar resultados (frases modelo con IC) | caso `ic-vs-valor-p`, interpretador de resultados (01/03) | pendiente |
| 6 | Sesgos frecuentes y cómo prevenirlos | casos de sesgos, Blog "Sesgos en epidemiología" | pendiente |
| 7 | Checklist STROBE para tesistas | STROBE (strobe-statement.org), redactado con nuestras palabras | pendiente |
| 8 | Primeros pasos en RStudio | Tutorial "Tu primer proyecto en RStudio" (08/02) | pendiente |
| 9 | Elegir la prueba estadística | ya existe el mapa de pruebas en PDF (Triaje): decidir si se rehace en este formato o se enlaza | por decidir |
| 10 | Estructura del proyecto de tesis UNMSM | verificar el reglamento vigente de la UNMSM antes de escribir | pendiente |
