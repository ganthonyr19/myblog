# Club de revistas: organización de la carpeta

- `<slug>/` — una entrada por artículo (`index.qmd`, `portada.png`, la ficha en PDF y sus dibujos). El slug es el nombre corto del estudio, por ejemplo `salsa-trial`.
- `estilo/club.css` — estilos comunes de la sección.
- `_fichas/` — fuente HTML de cada ficha imprimible y `generar.js`, que la convierte en PDF de una página.
- `_dibujos/` — scripts de los dibujos con trazo a mano (rough.js y la fuente Caveat). Instalar con `npm install roughjs @fontsource/caveat` dentro de esa carpeta; `node_modules` no se sube.
- `_papers/` — PDF de los artículos. **No se sube al repositorio** (está en `.gitignore`): el repositorio es público y los artículos tienen derechos de autor de terceros. La copia de trabajo vive en la laptop de Anthony, en `ig_asesorias/web/club/papers/`.

Las carpetas que empiezan con `_` no se publican en la web. Reglas editoriales, formato de la ficha y cola de artículos: `_notas/club-de-revistas.md`.

Dibujos (decisión de Anthony, 20/12/2026): dos estilos, ambos originales (nunca de bancos de imágenes), en la paleta de la marca y sobre fondo de papel: (1) ilustraciones de línea fina sobre el tema clínico y (2) esquemas con trazo a mano que llevan datos (diseño, flujo de pacientes, resultados). **La cantidad la decide el contenido del artículo: la que mejor lo explique, ni de más ni de menos.** La fuente de cada ilustración va en `_dibujos/` sin la letra incrustada; la versión de la entrada lleva la fuente Caveat incrustada en base64.
