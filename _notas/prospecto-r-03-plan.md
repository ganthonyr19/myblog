# Prospecto R n.º 3: regresión logística con DAG (publica el 23/12/2026)

Aprobado por Anthony el 01/12/2026 ("escoge la mejor opción, para mantener la calidad y practicidad"): se usa la propuesta tal como se presentó.

## Pregunta

¿La obesidad abdominal se asocia con la diabetes diagnosticada en la población peruana de 15 años a más? ENDES 2024.

## Variables (verificadas en "Diccionario - CSALUD01.pdf" del INEI)

- Desenlace: `QS109` "Le diagnosticaron diabetes o azúcar alta" (1 = sí, 2 = no; 8 = no sabe, 26 personas, se excluye). Prevalencia ponderada 5,1%: desenlace raro, por eso la logística es apropiada (contrapunto del n.º 1).
- Exposición: obesidad abdominal con `QS907` (válida si `QS908 = 1` y 55 a 170 cm), ATP III (> 102 cm hombres, > 88 cm mujeres), gestantes excluidas (`V213` de RE223132). Misma definición que el n.º 1. No se usa IMC: en CSALUD01 el peso y la talla de casi todas las mujeres de 15 a 49 años están en otro módulo (`QS902 = 4`).
- Confusores (DAG): edad `QS23` (15-29, 30-44, 45-59, 60+), sexo `QSSEXO`, área `HV025` (RECH0), quintil de riqueza `HV270` (RECH23), nivel educativo `QS25N` agrupado en "primaria o menos" (0-1), "secundaria" (2), "superior" (3-5). Las 1.103 personas con `QS25N` vacío tienen `QS24 = 2` (nunca asistieron a la escuela): van a "primaria o menos".
- No se ajusta: hipertensión `QS102` (mediador o consecuencia de la obesidad). Ejemplo de qué no ajustar.
- Diseño: `HV001` conglomerado, `HV022` estrato, `PESO15_AMAS / 1e6` peso. `subset()` sobre el diseño, nunca filtrar antes.

## Resultados exploratorios (01/12/2026, a verificar al escribir)

- n del modelo: 29.395.
- Diabetes: 3,0% sin obesidad abdominal y 8,2% con obesidad abdominal (ponderado).
- OR crudo 2,92 (2,38 a 3,58); OR ajustado 1,78 (1,42 a 2,23); RP ajustada 1,67 (1,37 a 2,05), con `svyglm` quasibinomial y quasipoisson.

## Estructura

- Dosis inicial: `glm()` sin diseño, DAG dibujado, lectura del OR.
- Dosis plena: `svyglm()` con diseño, DAG en `dagitty` + `adjustmentSets()`, comparación OR frente a RP.
- Precauciones: diagnóstico autorreportado (subestima: no cuenta a quienes no saben que tienen diabetes); transversal (causalidad inversa: tras el diagnóstico puede cambiar el peso).
- Enlaza al caso "confusión" (21/12) y, cuando exista, a la entrada de Blog sobre DAGs (10/02).
- Paquetes que hay que verificar aquí: `dagitty` (y `ggdag` si se usa), instalables desde CRAN (cloud.r-project.org está permitido).

## Datos

Carpeta de Anthony `F:\OneDrive\R\My R projects\04 Data nacional ENDES-ENAHO\ENDES\2024`: 968-Modulo1640/CSALUD01_2024.csv, 968-Modulo1629/RECH0_2024.csv, 968-Modulo1630/RECH23_2024.csv, 968-Modulo1632/RE223132_2024.csv. Se enlazan en `prospecto/<carpeta>/ENDES/2024` (en .gitignore); nunca se suben al repositorio.
