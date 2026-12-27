# ¿Qué ajusto en mi regresión logística? · Prospecto R n.º 3 · dosis inicial
# Prospecto R · Anthony Romero Cerdán · anthonyromero.netlify.app/prospecto
# Datos: ENDES 2024 (INEI). Descárgalos como indica el Paso 1 del tutorial y descomprímelos en una
# carpeta ENDES/2024 dentro de tu carpeta de trabajo (la de tu proyecto de RStudio; mírala con getwd()).
# Si tus datos están en otro lugar, cambia `ruta` por la ruta completa, con barras /.

options(OutDec = ",")
fmt <- function(x, d = 2) formatC(x, format = "f", digits = d, decimal.mark = ",", big.mark = "\u00a0")
pct <- function(x, d = 1) paste0(fmt(100 * x, d), "%")
ic  <- function(x) sprintf("%s (IC 95%%: %s a %s)", fmt(x[1]), fmt(x[2]), fmt(x[3]))
ic2 <- function(x) sprintf("%s; IC 95%%: %s a %s", fmt(x[1]), fmt(x[2]), fmt(x[3]))

# ---- preparacion ----
library(data.table)

ruta <- "ENDES/2024"   # carpeta con los módulos descomprimidos
if (!dir.exists(ruta)) stop("No encuentro la carpeta '", ruta, "' dentro de ", getwd(), ". Revisa el Paso 1 o cambia `ruta`.")

# 1. lee solo las columnas que se usan
salud <- fread(file.path(ruta, "968-Modulo1640/CSALUD01_2024.csv"), encoding = "UTF-8",
               select = c("HHID", "QS20C", "QSSEXO", "QS23", "QS109", "QS907", "QS908",
                          "PESO15_AMAS"))
hogar <- fread(file.path(ruta, "968-Modulo1629/RECH0_2024.csv"), select = c("HHID", "HV025"))
miembros <- fread(file.path(ruta, "968-Modulo1629/RECH1_2024.csv"),
                  select = c("HHID", "HVIDX", "HV106"))
vivienda <- fread(file.path(ruta, "968-Modulo1630/RECH23_2024.csv"), select = c("HHID", "HV270"))
mujer <- fread(file.path(ruta, "968-Modulo1632/RE223132_2024.csv"), encoding = "UTF-8",
               select = c("CASEID", "V213"))

# 2. une los módulos: el hogar por HHID; la persona por HHID + número de línea
for (x in list(salud, hogar, miembros, vivienda)) x[, HHID := trimws(HHID)]
mujer[, `:=`(HHID  = trimws(substr(CASEID, 1, nchar(CASEID) - 3)),
             QS20C = as.integer(substr(CASEID, nchar(CASEID) - 1, nchar(CASEID))))]
d <- merge(salud, hogar, by = "HHID")
d <- merge(d, vivienda, by = "HHID", all.x = TRUE)
d <- merge(d, miembros, by.x = c("HHID", "QS20C"), by.y = c("HHID", "HVIDX"), all.x = TRUE)
d <- merge(d, mujer[, .(HHID, QS20C, V213)], by = c("HHID", "QS20C"), all.x = TRUE)
d <- d[!is.na(PESO15_AMAS)]                                  # personas con entrevista de salud

# 3. crea las variables
d[, diabetes  := fcase(QS109 == 1, 1L, QS109 == 2, 0L, default = NA_integer_)]   # 8 = no sabe
d[, gestante  := !is.na(V213) & V213 == 1]
d[, cintura   := fifelse(QS908 == 1 & QS907 >= 55 & QS907 <= 170, as.numeric(QS907), NA_real_)]
d[gestante == TRUE, cintura := NA]
d[, obesidad  := factor(fifelse(QSSEXO == 2, cintura > 88, cintura > 102),
                        c(FALSE, TRUE), c("No", "Sí"))]
d[, edad      := cut(QS23, c(15, 30, 45, 60, Inf), right = FALSE,
                     labels = c("15-29", "30-44", "45-59", "60+"))]
d[, sexo      := factor(QSSEXO, 1:2, c("Hombre", "Mujer"))]
d[, area      := factor(HV025, 1:2, c("Urbana", "Rural"))]
d[, riqueza   := factor(HV270, 1:5, c("Q1 (más pobre)", "Q2", "Q3", "Q4", "Q5 (más rico)"))]
d[, educacion := factor(fcase(HV106 %in% 0:1, "Primaria o menos", HV106 == 2, "Secundaria",
                              HV106 == 3, "Superior", default = NA_character_),
                        c("Primaria o menos", "Secundaria", "Superior"))]

# 4. quédate con quienes tienen todos los datos
dm <- d[!is.na(diabetes) & !is.na(obesidad) & !is.na(educacion)]
nrow(dm)

# ---- dag ----
library(dagitty)
dag <- dagitty("dag {
  obesidad [exposure]
  diabetes [outcome]
  edad -> obesidad;      edad -> diabetes
  sexo -> obesidad;      sexo -> diabetes
  area -> obesidad;      area -> diabetes
  riqueza -> obesidad;   riqueza -> diabetes
  educacion -> obesidad; educacion -> diabetes
  obesidad -> hipertension -> diabetes
  obesidad -> diabetes
}")

# ---- dag-ggdag (opcional: dibuja el DAG en R) ----
# Este bloque corre solo: carga los paquetes, vuelve a crear el DAG y lo dibuja
library(dagitty)
library(ggdag)
library(ggplot2)
dag <- dagitty("dag {
  obesidad [exposure]
  diabetes [outcome]
  edad -> obesidad;      edad -> diabetes
  sexo -> obesidad;      sexo -> diabetes
  area -> obesidad;      area -> diabetes
  riqueza -> obesidad;   riqueza -> diabetes
  educacion -> obesidad; educacion -> diabetes
  obesidad -> hipertension -> diabetes
  obesidad -> diabetes
}")
# coordenadas enteras: dagitty las guarda como texto y, con options(OutDec = ","),
# un decimal como 0.4 se convierte en "0,4" y se pierde
coordinates(dag) <- list(
  x = c(obesidad = 0, diabetes = 20, hipertension = 10,
        edad = 2, sexo = 6, area = 10, riqueza = 14, educacion = 18),
  y = c(obesidad = 0, diabetes = 0, hipertension = -6,
        edad = 8, sexo = 8, area = 8, riqueza = 8, educacion = 8))
etiquetas <- c(obesidad = "Obesidad\nabdominal", diabetes = "Diabetes", hipertension = "Hipertensión",
               edad = "Edad", sexo = "Sexo", area = "Área", riqueza = "Riqueza", educacion = "Educación")
papeles <- c(obesidad = "Exposición", diabetes = "Desenlace", hipertension = "Mediador (no se ajusta)",
             edad = "Confusor (se ajusta)", sexo = "Confusor (se ajusta)", area = "Confusor (se ajusta)",
             riqueza = "Confusor (se ajusta)", educacion = "Confusor (se ajusta)")
td <- tidy_dagitty(dag)
nodos <- unique(as.data.frame(td$data)[, c("name", "x", "y")])
nodos$name <- as.character(nodos$name)
nodos$etiqueta <- etiquetas[nodos$name]
nodos$papel <- papeles[nodos$name]
ggplot(td, aes(x = x, y = y, xend = xend, yend = yend)) +
  geom_dag_edges(edge_colour = "grey60", edge_width = 0.5,
                 arrow_directed = grid::arrow(length = grid::unit(7, "pt"), type = "closed")) +
  geom_label(data = nodos, aes(x = x, y = y, label = etiqueta, fill = papel), inherit.aes = FALSE,
             colour = "white", fontface = "bold", size = 3.6, lineheight = 0.9,
             label.padding = unit(0.45, "lines"), label.r = unit(0.4, "lines")) +
  scale_fill_manual(NULL, values = c("Exposición" = "#E5636F", "Desenlace" = "#0E2A47",
                                     "Mediador (no se ajusta)" = "#8A96A3",
                                     "Confusor (se ajusta)" = "#3D8F94")) +
  guides(fill = guide_legend(override.aes = list(label = "  ", size = 4), nrow = 2)) +
  coord_cartesian(xlim = c(-2.5, 22.5), ylim = c(-8, 10)) +
  theme_dag() + theme(legend.position = "bottom", legend.text = element_text(size = 11))

# ---- crudo ----
m_crudo <- glm(diabetes ~ obesidad, data = dm, family = binomial)
or_c <- exp(c(OR = coef(m_crudo)[["obesidadSí"]], confint.default(m_crudo)["obesidadSí", ]))
or_c

# ---- ajustado ----
m_aj <- glm(diabetes ~ obesidad + edad + sexo + area + riqueza + educacion,
            data = dm, family = binomial)
or_aj <- exp(c(OR = coef(m_aj)[["obesidadSí"]], confint.default(m_aj)["obesidadSí", ]))
or_aj

# ---- prevalencia ----
mean(dm$diabetes)

# ---- prev-texto (cifras auxiliares para el texto) ----
p_tot <- mean(dm$diabetes)
p_si <- dm[obesidad == "Sí", mean(diabetes)]; p_no <- dm[obesidad == "No", mean(diabetes)]
