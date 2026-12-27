# ¿Qué ajusto en mi regresión logística? · Prospecto R n.º 3 · dosis plena
# Prospecto R · Anthony Romero Cerdán · anthonyromero.netlify.app/prospecto
# Datos: ENDES 2024 (INEI). Descárgalos como indica el Paso 1 del tutorial y descomprímelos en una
# carpeta ENDES/2024 dentro de tu carpeta de trabajo (la de tu proyecto de RStudio; mírala con getwd()).
# Si tus datos están en otro lugar, cambia `ruta` por la ruta completa, con barras /.

options(OutDec = ",")
fmt <- function(x, d = 2) formatC(x, format = "f", digits = d, decimal.mark = ",", big.mark = "\u00a0")
pct <- function(x, d = 1) paste0(fmt(100 * x, d), "%")
ic  <- function(x) sprintf("%s (IC 95%%: %s a %s)", fmt(x[1]), fmt(x[2]), fmt(x[3]))
ic2 <- function(x) sprintf("%s; IC 95%%: %s a %s", fmt(x[1]), fmt(x[2]), fmt(x[3]))

# ---- lectura ----
library(data.table)

ruta <- "ENDES/2024"   # carpeta con los módulos descomprimidos
if (!dir.exists(ruta)) stop("No encuentro la carpeta '", ruta, "' dentro de ", getwd(), ". Revisa el Paso 1 o cambia `ruta`.")

salud <- fread(file.path(ruta, "968-Modulo1640/CSALUD01_2024.csv"), encoding = "UTF-8",
               select = c("HHID", "QS20C", "QSSEXO", "QS23", "QS102", "QS109",
                          "QS907", "QS908", "PESO15_AMAS"))
hogar <- fread(file.path(ruta, "968-Modulo1629/RECH0_2024.csv"),
               select = c("HHID", "HV001", "HV022", "HV025"))
miembros <- fread(file.path(ruta, "968-Modulo1629/RECH1_2024.csv"),
                  select = c("HHID", "HVIDX", "HV106"))
vivienda <- fread(file.path(ruta, "968-Modulo1630/RECH23_2024.csv"),
                  select = c("HHID", "HV270"))
mujer <- fread(file.path(ruta, "968-Modulo1632/RE223132_2024.csv"), encoding = "UTF-8",
               select = c("CASEID", "V213"))

# la llave del hogar trae espacios a la izquierda: hay que limpiarla
for (x in list(salud, hogar, miembros, vivienda)) x[, HHID := trimws(HHID)]
# CASEID = hogar + número de línea de la mujer
mujer[, `:=`(HHID  = trimws(substr(CASEID, 1, nchar(CASEID) - 3)),
             QS20C = as.integer(substr(CASEID, nchar(CASEID) - 1, nchar(CASEID))))]

d <- merge(salud, hogar, by = "HHID")
d <- merge(d, vivienda, by = "HHID", all.x = TRUE)
d <- merge(d, miembros, by.x = c("HHID", "QS20C"), by.y = c("HHID", "HVIDX"), all.x = TRUE)
d <- merge(d, mujer[, .(HHID, QS20C, V213)], by = c("HHID", "QS20C"), all.x = TRUE)
d <- d[!is.na(PESO15_AMAS)]                     # personas con entrevista de salud
nrow(d)

# ---- variables ----
d[, peso      := PESO15_AMAS / 1e6]             # el factor viene con 6 decimales implícitos
d[, gestante  := !is.na(V213) & V213 == 1]

# desenlace: diabetes diagnosticada por un médico (8 = no sabe: queda fuera)
d[, diabetes  := fcase(QS109 == 1, 1L, QS109 == 2, 0L, default = NA_integer_)]

# exposición: obesidad abdominal (ATP III), sin gestantes
d[, cintura   := fifelse(QS908 == 1 & QS907 >= 55 & QS907 <= 170, as.numeric(QS907), NA_real_)]
d[gestante == TRUE, cintura := NA]
d[, obesidad  := factor(fifelse(QSSEXO == 2, cintura > 88, cintura > 102),
                        c(FALSE, TRUE), c("No", "Sí"))]

# confusores que señala el DAG
d[, edad      := cut(QS23, c(15, 30, 45, 60, Inf), right = FALSE,
                     labels = c("15-29", "30-44", "45-59", "60+"))]
d[, sexo      := factor(QSSEXO, 1:2, c("Hombre", "Mujer"))]
d[, area      := factor(HV025, 1:2, c("Urbana", "Rural"))]
d[, riqueza   := factor(HV270, 1:5, c("Q1 (más pobre)", "Q2", "Q3", "Q4", "Q5 (más rico)"))]
d[, educacion := factor(fcase(HV106 %in% 0:1, "Primaria o menos", HV106 == 2, "Secundaria",
                              HV106 == 3, "Superior", default = NA_character_),
                        c("Primaria o menos", "Secundaria", "Superior"))]

# mediador (no se ajusta): hipertensión diagnosticada por un médico
d[, hipertension := fcase(QS102 == 1, "Sí", QS102 == 2, "No", default = NA_character_)]

d[, analisis := !is.na(diabetes) & !is.na(obesidad) & !is.na(educacion)]
d[, .N, by = analisis]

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
adjustmentSets(dag)                    # efecto total de la obesidad
adjustmentSets(dag, effect = "direct") # efecto que no pasa por la hipertensión

# ---- fig-dag ----
library(ggdag)
library(ggplot2)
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
             label.padding = unit(0.45, "lines"), label.r = unit(0.4, "lines"), linewidth = 0) +
  scale_fill_manual(NULL, values = c("Exposición" = "#E5636F", "Desenlace" = "#0E2A47",
                                     "Mediador (no se ajusta)" = "#8A96A3",
                                     "Confusor (se ajusta)" = "#3D8F94")) +
  guides(fill = guide_legend(override.aes = list(label = "  ", size = 4), nrow = 2)) +
  coord_cartesian(xlim = c(-2.5, 22.5), ylim = c(-8, 10)) +
  theme_dag() + theme(legend.position = "bottom", legend.text = element_text(size = 11))

# ---- diseno ----
library(survey)
options(survey.lonely.psu = "adjust")

diseno  <- svydesign(ids = ~HV001, strata = ~HV022, weights = ~peso, data = d, nest = TRUE)
dis_mod <- subset(diseno, analisis)

# ---- prevalencias ----
prev <- svyby(~diabetes, ~obesidad, dis_mod, svymean)
prev

# ---- prev-texto (cifras auxiliares para el texto) ----
p_si <- coef(prev)[["Sí"]]; p_no <- coef(prev)[["No"]]
p_tot <- coef(svymean(~diabetes, dis_mod))[[1]]
n_mod <- nrow(dis_mod); n_dm <- sum(dis_mod$variables$diabetes)

# ---- modelos ----
m_crudo <- svyglm(diabetes ~ obesidad, design = dis_mod, family = quasibinomial())
m_aj    <- svyglm(diabetes ~ obesidad + edad + sexo + area + riqueza + educacion,
                  design = dis_mod, family = quasibinomial())
or_c  <- exp(c(coef(m_crudo)["obesidadSí"], confint(m_crudo)["obesidadSí", ]))
or_aj <- exp(c(coef(m_aj)["obesidadSí"],    confint(m_aj)["obesidadSí", ]))
tabla_or <- rbind(Crudo = or_c, Ajustado = or_aj)
colnames(tabla_or) <- c("OR", "IC 2,5%", "IC 97,5%")
round(tabla_or, 2)

# ---- confusor-principal (cifras auxiliares para el texto) ----
cambio <- sapply(c("edad", "sexo", "area", "riqueza", "educacion"), function(v) {
  m <- svyglm(as.formula(paste("diabetes ~ obesidad +", v)), design = dis_mod, family = quasibinomial())
  exp(coef(m)[["obesidadSí"]])
})
principal <- names(which.min(cambio))

# ---- sobreajuste ----
dis_hta <- subset(dis_mod, !is.na(hipertension))
m_hta <- svyglm(diabetes ~ obesidad + edad + sexo + area + riqueza + educacion + hipertension,
                design = dis_hta, family = quasibinomial())
m_sin <- svyglm(diabetes ~ obesidad + edad + sexo + area + riqueza + educacion,
                design = dis_hta, family = quasibinomial())
round(exp(c(sin_hipertension = coef(m_sin)[["obesidadSí"]],
            con_hipertension = coef(m_hta)[["obesidadSí"]])), 2)

# ---- sobreajuste-texto (cifras auxiliares para el texto) ----
or_sin <- exp(coef(m_sin)[["obesidadSí"]]); or_hta <- exp(coef(m_hta)[["obesidadSí"]])

# ---- otros-or ----
round(exp(cbind(OR = coef(m_aj), confint(m_aj)))[-1, ], 2)

# ---- or-vs-rp ----
m_rp <- svyglm(diabetes ~ obesidad + edad + sexo + area + riqueza + educacion,
               design = dis_mod, family = quasipoisson(link = "log"))
rp_aj <- exp(c(coef(m_rp)["obesidadSí"], confint(m_rp)["obesidadSí", ]))
round(rbind(OR = or_aj, RP = rp_aj), 2)

# ---- sin-diseno ----
dm <- d[analisis == TRUE]
m_glm <- glm(diabetes ~ obesidad + edad + sexo + area + riqueza + educacion,
             data = dm, family = binomial)
or_glm <- exp(c(coef(m_glm)["obesidadSí"], confint.default(m_glm)["obesidadSí", ]))
round(rbind(con_diseno = or_aj, sin_diseno = or_glm), 2)

# ---- epv ----
eventos    <- sum(dm$diabetes)
parametros <- length(coef(m_aj)) - 1
c(eventos = eventos, parametros = parametros, eventos_por_parametro = eventos / parametros)

# ---- control ----
dis_dm <- subset(diseno, !is.na(diabetes))
svymean(~diabetes, dis_dm)

# ---- control-texto (cifras auxiliares para el texto) ----
ctrl <- coef(svymean(~diabetes, dis_dm))[[1]]
d[, diabetes8 := as.integer(QS109 == 1)]
ctrl8 <- coef(svymean(~diabetes8, subset(svydesign(ids = ~HV001, strata = ~HV022, weights = ~peso, data = d, nest = TRUE), !is.na(QS109))))[[1]]
