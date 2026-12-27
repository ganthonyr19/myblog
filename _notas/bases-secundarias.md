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
Decisión: serie dentro del Blog, no sección nueva, para no fragmentar el sitio con pocas entradas; si pasa de unas cinco entradas, se evalúa darle página propia. No repite los Prospecto R: la serie explica el qué y el porqué y cómo planear el trabajo; el código va en los Prospecto R (n.º 6 para el diseño muestral) y se enlaza.

| n.º | Entrada | Fecha propuesta | Enlaza |
|---|---|---|---|
| 1 | ¿Tu tesis o tu artículo con la ENDES o la ENAHO? Lo que tienes que saber antes de empezar: qué es una base secundaria, qué preguntas puede y no puede responder (diseño transversal, RP, temporalidad), cuál elegir según el tema, unidad de análisis, el mapa del trabajo (descarga, diccionario, unión de módulos, variables, diseño muestral, análisis, reporte), cómo citar la base y qué pedirle al comité de ética (confirmar en cada universidad; no afirmar exoneraciones) | 2027-01-11 (lunes doble) | guía de descarga, Prospecto R n.º 1 a 3 |
| 2 | Las llaves: cómo unir los módulos sin perder ni duplicar personas (hogar, persona, mujer, niño; llaves de la ENDES y de la ENAHO, verificadas en sus diccionarios) | 2027-03-08 (lunes doble) | n.º 1, Prospecto R n.º 3 |
| 3 | Pesos, conglomerados y estratos sin miedo: por qué importan y qué pasa si se ignoran (conceptual) | 2027-03-15 (lunes doble), dos días antes del Prospecto R n.º 6 (17/03), que trae el código | Diseños n.º 8 (24/02), Prospecto R n.º 6 |
| 4 | De la pregunta del cuestionario a tu variable: diccionario, códigos especiales (no sabe, sin dato), filtros de población y definiciones operacionales verificadas | banco (abril de 2027) | n.º 2 |
| 5 | Cómo reportar un estudio con la ENDES o la ENAHO: STROBE más el diseño muestral, frases modelo y limitaciones típicas | banco (abril o mayo de 2027) | cheatsheet STROBE, Lectura crítica |

Regla: todo dato sobre las encuestas (llaves, códigos, definiciones, ética) se verifica en la documentación oficial del INEI antes de publicar.
