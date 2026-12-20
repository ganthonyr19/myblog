# Club de revistas

Decisión de Anthony (20/12/2026). Es una sección nueva del Blog: un artículo relevante de medicina, desmenuzado en una ficha que sirve para estudiarlo, presentarlo en una actividad académica y aprender a escribir. La idea viene de las fichas que Anthony hacía en hoja bond A4 horizontal doblada en dos (la primera, sobre el SALSA trial).

## Dónde vive
- Carpeta `blog/<slug>/`, con la categoría `Club de revistas`. Así sale en el Blog, se filtra en `temas.html#tema=Club de revistas` y la publica la tarea de siempre (la serie `blog` ya está en `_notas/publicar-por-fecha.py`).
- Si el artículo explica un concepto central de la serie, también puede llevar `El ABC de Bioepi`; por defecto no la lleva.

## Ritmo
Una vez al mes, como lunes doble: el **último lunes de cada mes**. Si ese lunes ya tiene una entrada larga, el Club pasa al lunes siguiente. Ritmo mensual porque cada entrada exige leer el texto completo y verificar cada dato.

## Selección del artículo
- Artículos relevantes para la práctica clínica que mezclen lo clínico y lo estadístico. Se alternan clásicos (por ejemplo, ensayos que cambiaron guías) y recientes.
- No solo de acceso abierto: Anthony puede conseguir otros por licencia o por contacto con los autores. En ese caso **nunca se comparte el PDF**: se enlaza el DOI.
- Cuando se pueda, el artículo coincide con lo que se publica esas semanas (por ejemplo, un ensayo con HR cuando salga "¿Qué es el hazard ratio?").

## La ficha (formato fijo)
1. Referencia completa con DOI y por qué importa este artículo.
2. La pregunta en formato PICO.
3. Diseño, lugar y periodo; población, criterios de inclusión y exclusión; tamaño de muestra y cómo lo justificaron.
4. Intervención o exposición, y comparador.
5. Desenlace primario y secundarios, con su definición operativa.
6. Aspectos estadísticos: análisis por intención de tratar o por protocolo, pruebas, medidas de efecto, ajuste, manejo de datos faltantes, registro del protocolo.
7. Resultados con números: efecto, IC 95%, valor p, NNT o NNH cuando corresponda.
8. Datos clínicos para estudiar (dosis, umbrales, tiempos), presentados como **lo que usó el estudio**, no como indicación. Lleva siempre la nota: "Esta ficha no reemplaza las guías de práctica clínica".
9. Lectura crítica: fortalezas, sesgos y qué tanto creerle (con la herramienta que corresponda al diseño, por ejemplo RoB 2 para ensayos).
10. Lo que puedes imitar al escribir tu tesis o tu artículo.

Se entrega de dos formas: la entrada en la web y la **ficha de una página descargable en PDF, A4 horizontal, para doblar en dos**. Cada término técnico enlaza su entrada de El ABC de Bioepi, su caso o el Diccionario.

## Tablas y figuras del artículo (decisión de Anthony, 20/12/2026)
Se pueden reproducir tablas o figuras del artículo para señalar con flechas un número y explicarlo. La base es el derecho de cita (Decreto Legislativo 822, art. 44; Convenio de Berna, art. 10): permite citar una obra publicada sin autorización, con fines de análisis, comentario o juicio crítico, en la medida justificada por ese fin y citando la fuente. Para mantenerse dentro de ese uso:
- Solo las tablas o figuras que se analizan en la entrada, con anotaciones propias (flechas, recuadros, explicación). Nunca el artículo completo, ni todas sus tablas, ni el material suplementario.
- Debajo de cada una: "Tabla N de Autor et al. (año), reproducida con fines de análisis y comentario. © [titular según el artículo]. [DOI]".
- Si el artículo tiene licencia Creative Commons (por ejemplo, CC BY), se indica la licencia; en ese caso la reutilización está permitida.
- Si una editorial o un autor pide retirarla, se retira y se reemplaza por una tabla rehecha con los mismos datos (los datos no tienen derecho de autor; la presentación sí).
- Esto no es asesoría legal; si alguna vez hay duda sobre un caso concreto, se rehace la tabla.

## Cola
| Fecha | Artículo | Enlaces obligatorios | Estado |
|---|---|---|---|
| 2027-01-25 (lunes doble con la calculadora 2×2) | SALSA trial: Baek SH, Jo YH, Ahn S, et al. Risk of overcorrection in rapid intermittent bolus vs slow continuous infusion therapies of hypertonic saline for patients with symptomatic hyponatremia: the SALSA randomized clinical trial. *JAMA Intern Med*. 2021;181(1):81-92. doi:10.1001/jamainternmed.2020.5519 (verificada en PubMed, PMID 33104189; texto completo en PMC7589081, © 2020 American Medical Association, sin licencia CC). Hiponatremia, no hipernatremia. | Diseño ensayo clínico; casos `ic-vs-valor-p` (desenlace primario no significativo, con su IC), `nnt-y-nnh`, `itt-vs-protocolo` (un desenlace significativo por intención de tratar y no por protocolo) y `significancia-clinica` (15/01); calculadora 2×2 (mismo día: calcular la diferencia de riesgos y el NNT con los datos del ensayo); la entrada de errores tipo I y II (08/03) enlaza de vuelta | pendiente; Anthony enviará la foto de su ficha en hoja bond como modelo |
