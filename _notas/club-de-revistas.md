# Club de revistas

Decisión de Anthony (20/12/2026). Es una sección nueva del Blog: un artículo relevante de medicina, desmenuzado en una ficha que sirve para estudiarlo, presentarlo en una actividad académica y aprender a escribir. La idea viene de las fichas que Anthony hacía en hoja bond A4 horizontal doblada en dos (la primera, sobre el SALSA trial).

## Dónde vive
- Carpeta propia `club/` (decisión de Anthony, 20/12/2026), con una subcarpeta por artículo (`club/salsa-trial/`). Organización detallada en `club/_LEEME.md`.
- Categoría `Club de revistas`. Las entradas salen en el Blog, en el inicio y en `temas.html#tema=Club de revistas`, porque `blog.qmd`, `index.qmd` y `temas.qmd` incluyen `club/*/index.qmd`. La tarea de publicación por fecha la incluye (`"club"` en `SERIES` de `_notas/publicar-por-fecha.py`).
- **Los PDF de los artículos no van al repositorio**, que es público: se guardan en `club/_papers/`, que está en `.gitignore`, y en la laptop de Anthony, en `ig_asesorias/web/club/papers/`. Anthony sube ahí los artículos que no son de acceso abierto.
- Si el artículo explica un concepto central de la serie, también puede llevar `El ABC de Bioepi`; por defecto no la lleva.
- Voz: siempre el autor hablándole al lector, en primera persona ("lo expliqué en…"). Se escribe "el SALSA trial" (como se dice en el hospital), no "el ensayo SALSA".
- Público: estudiantes de medicina, internos, residentes y médicos (decisión de Anthony, 20/12/2026). Tono casual y amigable, fácil de leer y de asimilar: párrafos cortos, ejemplos clínicos, nada de jerga estadística sin explicar.
- Ilustraciones: dos estilos, siempre originales y sobre fondo de papel, que se leen igual en modo claro y oscuro: (1) línea fina sobre el tema clínico (por ejemplo, suero frente a jeringa en el SALSA trial) y (2) esquemas con trazo a mano que llevan datos (diseño, flujo de pacientes, resultados). **Cuántas: las que mejor se adapten al contenido del artículo, ni muchas ni pocas** (decisión de Anthony, 20/12/2026). Fuentes en `club/_dibujos/`.

## Ritmo
Una vez al mes, como lunes doble: el **último lunes de cada mes**. Si ese lunes ya tiene una entrada larga, el Club pasa al lunes siguiente. Ritmo mensual porque cada entrada exige leer el texto completo y verificar cada dato.

## Selección del artículo
- Artículos relevantes para la práctica clínica que mezclen lo clínico y lo estadístico. Se alternan clásicos (por ejemplo, ensayos que cambiaron guías) y recientes.
- No solo de acceso abierto: Anthony puede conseguir otros por licencia o por contacto con los autores. En ese caso **nunca se comparte el PDF**: se enlaza el DOI.
- Cuando se pueda, el artículo coincide con lo que se publica esas semanas (por ejemplo, un ensayo con HR cuando salga "¿Qué es el hazard ratio?").

## La ficha (formato fijo)
1. Referencia completa con DOI y por qué importa este artículo.
2. La pregunta en formato PICO, una letra por línea (o PECO, o la que corresponda según el diseño).
3. Diseño, lugar y periodo; población, criterios de inclusión y exclusión; tamaño de muestra y cómo lo justificaron.
4. Intervención o exposición, y comparador.
5. Desenlace primario y secundarios, con su definición operativa.
6. Aspectos estadísticos: análisis por intención de tratar o por protocolo, pruebas, medidas de efecto, ajuste, manejo de datos faltantes, registro del protocolo.
7. Resultados con números: efecto, IC 95%, valor p, NNT o NNH cuando corresponda.
8. Datos clínicos para estudiar (dosis, umbrales, tiempos), presentados como **lo que usó el estudio**, no como indicación. Lleva siempre la nota: "Esta ficha no reemplaza las guías de práctica clínica".
9. Lectura crítica: fortalezas, sesgos y qué tanto creerle (con la herramienta que corresponda al diseño, por ejemplo RoB 2 para ensayos). La herramienta se elige con la página `lectura-critica.qmd`, y la entrada enlaza esa página; ver `_notas/lectura-critica.md`.
10. Lo que puedes imitar al escribir tu tesis o tu artículo.

Elementos fijos de cada entrada (aprobados por Anthony el 20/12/2026):
- **Etiquetas** de especialidad (también como categorías, para filtrar) y de nivel estadístico (básica, intermedia o avanzada).
- **"En 30 segundos"** al inicio: la pregunta, lo que encontró y lo que cambia.
- **Semáforo del riesgo de sesgo** con la herramienta que corresponda al diseño (RoB 2 para ensayos, ROBINS-I o la escala que toque para observacionales), presentado como "mi lectura".
- **Autoevaluación tipo examen** (formato ENAM o residentado): 3 preguntas con 5 alternativas y su explicación.
- **"¿Y en nuestro medio?"**: preguntas para pensar si el resultado se aplica con los recursos del Perú; solo cuando el artículo da para eso, y nunca como recomendación.
- **Cierre:** "¿Qué artículo quieres que analice?", con enlaces a Instagram, TikTok y correo.
- No se incluyen (por ahora): el guion "Así lo presentaría en 5 minutos" ni "Preguntas que te harán".

Se entrega de dos formas: la entrada en la web y la **ficha de una página descargable en PDF, A4 horizontal, para doblar en dos**. Cada término técnico enlaza su entrada de El ABC de Bioepi, su caso o el Diccionario.

## Tres formatos (aprobado por Anthony, 20/12/2026)
Todo vive en la misma sección; cada entrada lleva una etiqueta de formato (categoría): `Ensayo o estudio`, `Guía o consenso` o `Revisión sistemática`.

1. **Ensayo o estudio original:** la ficha de 10 partes de arriba.
2. **Guía o consenso** (ADA, AHA, Baveno, GOLD…). Además de las novedades, **tiene que servir para aprender el tema** (pedido de Anthony): no es un resumen de cambios.
   - Lo esencial del tema, explicado desde cero: definición, por qué importa, fisiopatología breve si ayuda, cómo se diagnostica y cómo se maneja, con un caso clínico corto que hile todo.
   - Qué cambió frente a la edición anterior (tabla "antes y ahora").
   - Cómo leer la fuerza de cada recomendación según su sistema (A/B/C/E de la ADA; clase y nivel de evidencia de ACC/AHA; GRADE), con un ejemplo de la propia guía.
   - El algoritmo o los puntos de corte clave, dibujados a mano.
   - "¿De dónde sale?": qué estudios sostienen las recomendaciones principales, con enlace a sus entradas del Club cuando existan.
   - Lectura crítica: AGREE II (calidad metodológica) y conflictos de interés del panel.
   - "¿Y en nuestro medio?" (guías del MINSA, disponibilidad de fármacos y pruebas) y autoevaluación tipo examen.
   - Etiqueta "Vigente a: fecha" y aviso cuando salga la edición siguiente.
3. **Revisión sistemática o metaanálisis.** También enseña el tema, no solo el resultado:
   - Lo esencial de la pregunta clínica y por qué hacía falta una revisión.
   - Cómo se buscó y se eligieron los estudios (PRISMA), cómo leer su forest plot (enlace al caso `forest-plot`), heterogeneidad y sesgo de publicación (enlace al caso `sesgo-de-publicacion`).
   - Certeza de la evidencia (GRADE) y lectura crítica con AMSTAR 2.
   - Lo que cambia en la práctica, "¿Y en nuestro medio?" y autoevaluación tipo examen.

Ritmo: un ensayo al mes (último lunes); guías y revisiones como extra cuando se publiquen, sin pasar de una al mes.

## Tablas y figuras del artículo (decisión de Anthony, 20/12/2026)
Se pueden reproducir tablas o figuras del artículo para señalar con flechas un número y explicarlo. La base es el derecho de cita (Decreto Legislativo 822, art. 44; Convenio de Berna, art. 10): permite citar una obra publicada sin autorización, con fines de análisis, comentario o juicio crítico, en la medida justificada por ese fin y citando la fuente. Para mantenerse dentro de ese uso:
- Solo las tablas o figuras que se analizan en la entrada, con anotaciones propias (flechas, recuadros, explicación). Nunca el artículo completo, ni todas sus tablas, ni el material suplementario.
- Debajo de cada una: "Tabla N de Autor et al. (año), reproducida con fines de análisis y comentario. © [titular según el artículo]. [DOI]".
- Si el artículo tiene licencia Creative Commons (por ejemplo, CC BY), se indica la licencia; en ese caso la reutilización está permitida.
- Si una editorial o un autor pide retirarla, se retira y se reemplaza por una tabla rehecha con los mismos datos (los datos no tienen derecho de autor; la presentación sí).
- Esto no es asesoría legal; si alguna vez hay duda sobre un caso concreto, se rehace la tabla.

## Cola
Orden aprobado por Anthony (20/12/2026). Referencias verificadas en PubMed el 20/12/2026; antes de escribir, leer el texto completo y verificar cada dato.

| Fecha | Formato | Artículo | Lección estadística / enlaces | Estado |
|---|---|---|---|---|
| 2027-01-25 (lunes doble con la calculadora 2×2; borrador en `club/salsa-trial/`) | Ensayo | SALSA trial: Baek SH, et al. *JAMA Intern Med*. 2021;181(1):81-92. doi:10.1001/jamainternmed.2020.5519 (PMID 33104189; PMC7589081, © 2020 AMA, sin licencia CC). Hiponatremia. | Supuesto optimista de la muestra; ITT vs por protocolo; NNT. Enlaces: Diseño ensayo clínico; casos `ic-vs-valor-p`, `nnt-y-nnh`, `itt-vs-protocolo`, `significancia-clinica`; calculadora 2×2; errores tipo I y II (08/03) enlaza de vuelta | borrador; falta: dosis (suplemento eMethods) e imagen de la tabla 2 con flechas |
| 2027-02-22 (lunes doble con "OR vs RR vs RP vs HR") | Ensayo | SINGLE-AF: Joung B, et al. Anticoagulation for atrial fibrillation with intermediate stroke risk. *N Engl J Med*. 2026 (presentado en ESC 2026). **Verificar volumen, páginas y DOI.** | HR con muy pocos eventos; desenlace compuesto; abierto. Requiere que antes salga "¿Qué es el hazard ratio?" (El ABC, temario E.1) | pendiente |
| Febrero de 2027, extra (fecha por definir) | Guía | ADA. Standards of Care in Diabetes—2027. *Diabetes Care*. 2027;50(Suppl 1) (publicados el 14/12/2026; **verificar volumen**) | Cómo leer los grados A/B/C/E; enlaza DAPA-HF cuando exista | pendiente |
| 2027-03-29 o el siguiente lunes sin entrada larga | Ensayo | WATERFALL: de-Madaria E, et al. Aggressive or moderate fluid resuscitation in acute pancreatitis. *N Engl J Med*. 2022. doi:10.1056/NEJMoa2202884 (PMID 36103415) | Ensayo detenido en un análisis interino por daño | pendiente |

Banco (sin fecha, todos verificados en PubMed el 20/12/2026):

| Formato | Artículo | Lección / enlaces |
|---|---|---|
| Ensayo | ISIS-2. *Lancet*. 1988;2:349 (PMID 2899772; completar número y páginas al escribir) | Subgrupos por signo zodiacal; caso `error-tipo-i-y-ii` |
| Ensayo | SPRINT. *N Engl J Med*. 2015;373:2103. doi:10.1056/NEJMoa1511939 (PMID 26551272; tiene corrección publicada en 2017) | Detenido por beneficio; desenlace compuesto; hace pareja con la guía AHA/ACC 2025 |
| Ensayo | DAPA-HF: McMurray JJV, et al. *N Engl J Med*. 2019;381:1995. doi:10.1056/NEJMoa1911303 (PMID 31535829) | HR y NNT |
| Ensayo | SMART: Semler MW, et al. *N Engl J Med*. 2018;378:829. doi:10.1056/NEJMoa1711584 (PMID 29485925) | Conglomerados con cruzamiento; caso `ensayos-pragmaticos` |
| Ensayo | RECOVERY (dexametasona). *N Engl J Med*. 2021;384:693. doi:10.1056/NEJMoa2021436 (PMID 32678530) | Ensayo plataforma, abierto |
| Ensayo | CLOVERS. *N Engl J Med*. 2023;388:499. doi:10.1056/NEJMoa2212663 (PMID 36688507) | Detenido por futilidad; pareja con WATERFALL |
| Ensayo | NICE-SUGAR. *N Engl J Med*. 2009;360:1283. doi:10.1056/NEJMoa0810625 (PMID 19318384) | Lo intensivo que hace daño; caso `significancia-clinica` |
| Ensayo | TTM2: Dankiewicz J, et al. *N Engl J Med*. 2021;384:2283. doi:10.1056/NEJMoa2100591 (PMID 34133859) | Ensayo negativo bien hecho; pareja con la guía AHA de RCP 2025 |
| Guía | 2025 AHA/ACC Guideline for High Blood Pressure in Adults (*Circulation*, *Hypertension* y *JACC*, 14/08/2025; JACC doi:10.1016/j.jacc.2025.05.007) | Clase y nivel de evidencia ACC/AHA |
| Guía | 2025 AHA Guidelines for CPR and ECC (*Circulation*, 22/10/2025; resumen ejecutivo doi:10.1161/CIR.0000000000001372) | — |
| Consenso | Baveno VIII (conferencia de marzo de 2026; *J Hepatol*, doi:10.1016/j.jhep.2026.07.030, aún en prensa al 20/12/2026) | Primera vez con orientación pediátrica |
| Guía | GOLD 2027 (informe lanzado en noviembre de 2026) | — |
| Revisión sistemática | Por elegir (de preferencia, una Cochrane relevante) | — |

Los clásicos son ilustrativos: el banco crece con lo que propongan los lectores.
