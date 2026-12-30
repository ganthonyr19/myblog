# ¿Cómo ajusto una razón de prevalencias? · Prospecto R n.º 4 · dosis plena
# Prospecto R · Anthony Romero Cerdán · anthonyromero.netlify.app/prospecto
# Datos: ENDES 2025 (INEI). Descárgalos como indica el Paso 1 del tutorial y descomprímelos en una
# carpeta ENDES/2025 dentro de tu carpeta de trabajo (la de tu proyecto de RStudio; mírala con getwd()).
# Si tus datos están en otro lugar, cambia `ruta` por la ruta completa, con barras /.

# Paquetes (se instalan solo si faltan)
paquetes <- c("data.table", "survey", "sandwich", "lmtest")
faltan <- paquetes[!paquetes %in% rownames(installed.packages())]
if (length(faltan) > 0) install.packages(faltan)

options(OutDec = ",")
fmt <- function(x, d = 2) formatC(x, format = "f", digits = d, decimal.mark = ",", big.mark = "\u00a0")
pct <- function(x, d = 1) paste0(fmt(100 * x, d), "%")
ic  <- function(x) sprintf("%s (IC 95%%: %s a %s)", fmt(x[1]), fmt(x[2]), fmt(x[3]))
ic2 <- function(x) sprintf("%s; IC 95%%: %s a %s", fmt(x[1]), fmt(x[2]), fmt(x[3]))

# ---- lectura ----
library(data.table)

ruta <- "ENDES/2025"   # carpeta con los módulos descomprimidos
if (!dir.exists(ruta)) stop("No encuentro la carpeta '", ruta, "' dentro de ", getwd(), ". Revisa el Paso 1 o cambia `ruta`.")
buscar <- function(archivo) {
  f <- list.files(ruta, pattern = archivo, recursive = TRUE, full.names = TRUE)
  if (length(f) == 0) stop("No encuentro ", archivo, " dentro de '", ruta, "'. Revisa el Paso 1.")
  f[1]
}

ninos    <- fread(buscar("RECH6_2025.csv"),
                  select = c("HHID", "HC0", "HC1", "HC27", "HC57A", "HC61"))
miembros <- fread(buscar("RECH1_2025.csv"), select = c("HHID", "HVIDX", "HV103"))
hogar    <- fread(buscar("RECH0_2025.csv"),
                  select = c("HHID", "HV001", "HV005", "HV022", "HV025"))
vivienda <- fread(buscar("RECH23_2025.csv"), select = c("HHID", "HV270", "SHREGION"))

# el niño se encuentra en el registro de miembros por hogar y número de línea
d <- merge(ninos, miembros, by.x = c("HHID", "HC0"), by.y = c("HHID", "HVIDX"))
d <- merge(d, hogar, by = "HHID")
d <- merge(d, vivienda, by = "HHID")
nrow(d)

# ---- variables ----
d[, peso := HV005 / 1e6]                         # el factor viene con 6 decimales implícitos

# desenlace: anemia con los puntos de corte de la OMS de 2024 (RM 251-2024-MINSA),
# calculada con la hemoglobina ajustada por altitud (HC56A)
# HC57A: 1 grave, 2 moderada, 3 leve, 4 sin anemia, 9 sin medición
d[, anemia := fcase(HC57A %in% 1:3, 1L, HC57A == 4, 0L, default = NA_integer_)]

# exposición: quintil del índice de riqueza
d[, riqueza := factor(HV270, 1:5, c("Q1 (más pobre)", "Q2", "Q3", "Q4", "Q5 (más rico)"))]

# confusores
d[, edad       := HC1]                           # edad en meses
d[, sexo       := factor(HC27, 1:2, c("Niño", "Niña"))]
d[, educ_madre := factor(fcase(HC61 %in% 0:1, "Primaria o menos", HC61 == 2, "Secundaria",
                               HC61 == 3, "Superior", default = NA_character_),
                         c("Primaria o menos", "Secundaria", "Superior"))]
d[, area       := factor(HV025, 1:2, c("Urbana", "Rural"))]
d[, region     := factor(SHREGION, 1:4, c("Lima Metropolitana", "Resto de la Costa",
                                          "Sierra", "Selva"))]

# niños de 6 a 35 meses que durmieron en el hogar la noche anterior (población del INEI)
d[, objetivo := HC1 >= 6 & HC1 <= 35 & HV103 == 1]
d[, analisis := objetivo & !is.na(anemia) & !is.na(educ_madre)]
d[objetivo == TRUE, .N, by = .(con_anemia_medida = !is.na(anemia),
                               con_educ_madre = !is.na(educ_madre))]

# ---- perdidos-texto (cifras auxiliares para el texto) ----
n_obj     <- d[objetivo == TRUE, .N]
n_sin_hb  <- d[objetivo == TRUE & is.na(anemia), .N]
n_hc61_9  <- d[objetivo == TRUE & !is.na(anemia) & HC61 == 9, .N]

# ---- diseno ----
library(survey)
options(survey.lonely.psu = "adjust")

diseno  <- svydesign(ids = ~HV001, strata = ~HV022, weights = ~peso, data = d, nest = TRUE)
dis_mod <- subset(diseno, analisis)

# ---- prevalencias ----
prev <- svyby(~anemia, ~riqueza, dis_mod, svymean, vartype = "ci")
prev

# ---- prev-texto (cifras auxiliares para el texto) ----
p_q1  <- prev$anemia[1]; p_q5 <- prev$anemia[5]
p_tot <- coef(svymean(~anemia, dis_mod))[[1]]
n_mod <- nrow(dis_mod)

# ---- modelos ----
m_crudo <- svyglm(anemia ~ riqueza, design = dis_mod, family = quasipoisson())
m_aj    <- svyglm(anemia ~ riqueza + edad + sexo + educ_madre + area + region,
                  design = dis_mod, family = quasipoisson())

filas <- grep("^riqueza", names(coef(m_crudo)), value = TRUE)
rp <- function(m) exp(cbind(coef(m), confint(m)))[filas, ]
tabla_rp <- cbind(rp(m_crudo), rp(m_aj))
colnames(tabla_rp) <- c("RP cruda", "IC 2,5%", "IC 97,5%", "RP ajustada", "IC 2,5%", "IC 97,5%")
rownames(tabla_rp) <- sub("riqueza", "", filas)
round(tabla_rp, 2)

# ---- modelos-texto (cifras auxiliares para el texto) ----
rp_c5  <- tabla_rp["Q5 (más rico)", 1:3]
rp_a5  <- tabla_rp["Q5 (más rico)", 4:6]
rp_a2  <- tabla_rp["Q2", 4:6]

# ---- tendencia ----
m_tend <- svyglm(anemia ~ as.numeric(riqueza) + edad + sexo + educ_madre + area + region,
                 design = dis_mod, family = quasipoisson())
rp_tend <- exp(c(coef(m_tend)[2], confint(m_tend)[2, ]))
p_tend  <- summary(m_tend)$coefficients[2, 4]
round(rp_tend, 3)
format.pval(p_tend, digits = 2)

# ---- robusta ----
library(sandwich)
dm <- d[analisis == TRUE]
# el mismo modelo con glm() y con svyglm() sin pesos ni conglomerados
m_glm <- glm(anemia ~ riqueza + edad + sexo + educ_madre + area + region,
             data = dm, family = poisson)
dm[, peso_1 := 1]                                # todos pesan lo mismo
dis_simple <- svydesign(ids = ~1, weights = ~peso_1, data = dm)
m_svy <- svyglm(anemia ~ riqueza + edad + sexo + educ_madre + area + region,
                design = dis_simple, family = quasipoisson())
round(cbind(glm_ingenuo = sqrt(diag(vcov(m_glm))),
            glm_robusto = sqrt(diag(vcovHC(m_glm, type = "HC0"))),
            svyglm      = sqrt(diag(vcov(m_svy))))[filas, ], 4)

# ---- robusta-texto (cifras auxiliares para el texto) ----
se_ing <- sqrt(diag(vcov(m_glm)))[filas[4]]
se_rob <- sqrt(diag(vcovHC(m_glm, type = "HC0")))[filas[4]]

# ---- logistica ----
m_log <- svyglm(anemia ~ riqueza + edad + sexo + educ_madre + area + region,
                design = dis_mod, family = quasibinomial())
or_aj <- exp(coef(m_log))[filas]
round(rbind(RP = tabla_rp[, "RP ajustada"], OR = or_aj), 2)

# ---- log-binomial ----
m_lb <- tryCatch(
  svyglm(anemia ~ riqueza + edad + sexo + educ_madre + area + region,
         design = dis_mod, family = quasibinomial(link = "log")),
  error = function(e) conditionMessage(e))
m_lb

# ---- sin-diseno ----
rp_glm5 <- exp(c(coef(m_glm)[filas[4]],
                 lmtest::coefci(m_glm, vcov. = vcovHC(m_glm, type = "HC0"))[filas[4], ]))
round(rbind(con_diseno = rp_a5, sin_diseno = rp_glm5), 2)

# ---- predichas ----
range(fitted(m_aj))

# ---- control ----
dis_ctrl <- subset(diseno, objetivo & !is.na(anemia))
svymean(~anemia, dis_ctrl)

# ---- control-texto (cifras auxiliares para el texto) ----
ctrl <- coef(svymean(~anemia, dis_ctrl))[[1]]
