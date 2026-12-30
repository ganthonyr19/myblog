# Cheatsheet "De Stata a R con encuestas complejas" (borrador)

Estado al 30/12/2026: contenido y diseño aprobados por Anthony. **No se publica todavía**: el código de Stata debe probarse con Stata real (Anthony gestiona la licencia). Después se hace la versión en inglés y se agrega a `recursos/cheatsheets-propios.yml`.

- `stata-svy_es.html`: fuente (carta horizontal, 2 páginas). Fuentes Source Sans 3 y Source Code Pro desde `node_modules/@fontsource` (`npm i @fontsource/source-sans-3 @fontsource/source-code-pro` en esta carpeta; node_modules no se sube).
- `pdf.js`: mide columnas, avisa desbordes y genera el PDF: `node pdf.js stata-svy_es.html salida.pdf`.
- `prueba/hoja.R`: todo el código R de la hoja, corrido con ENDES y ENAHO 2025 (R 4.3.3, data.table 1.14.10; survey 4.2.1 y 4.5, mismos resultados). Resultados: anemia 34,9% (33,7 a 36,1), CV 1,8; urbana 0,315, rural 0,432; pobreza 25,7%; F de Rao-Scott 69,8; OR rural 1,70 (1,50 a 1,92); RP rural 1,38 (1,29 a 1,49).
- `prueba/*.do`: do-files corridos con dofile 0.1.0.dev2 (reimplementación alfa de Stata 14, no es Stata). Coincidieron con R: merge 1:1 y m:1, gen/replace, egen count, label, svyset con singleunit(centered), mean con subpop y over, logistic (también ib2.), poisson irr, F de tabulate, collapse y reshape wide.

## Pendiente de verificar con Stata real
1. `import delimited ..., decimalseparator(,)` (dofile no tiene la opción).
2. `estat cv` (dofile no lo soporta).
3. `svy: tabulate ..., row ci percent` (dofile ignoró `row ci`).
4. `svy: proportion` (dofile agregó una fila sin sentido; el IC logit coincide con `svyciprop`).
5. Todo lo demás, una pasada completa con los do-files de `prueba/`.
