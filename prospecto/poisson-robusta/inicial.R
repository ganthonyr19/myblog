# ¿Cómo ajusto una razón de prevalencias? · Prospecto R n.º 4 · dosis inicial
# Prospecto R · Anthony Romero Cerdán · anthonyromero.netlify.app/prospecto
# Datos: ENDES 2025 (INEI). Descárgalos como indica el Paso 1 del tutorial y descomprímelos en una
# carpeta ENDES/2025 dentro de tu carpeta de trabajo (la de tu proyecto de RStudio; mírala con getwd()).
# Si tus datos están en otro lugar, cambia `ruta` por la ruta completa, con barras /.

# Paquetes (se instalan solo si faltan)
paquetes <- c("data.table", "sandwich", "lmtest")
faltan <- paquetes[!paquetes %in% rownames(installed.packages())]
if (length(faltan) > 0) install.packages(faltan)

options(OutDec = ",")
fmt <- function(x, d = 2) formatC(x, format = "f", digits = d, decimal.mark = ",", big.mark = "\u00a0")
pct <- function(x, d = 1) paste0(fmt(100 * x, d), "%")
ic  <- function(x) sprintf("%s (IC 95%%: %s a %s)", fmt(x[1]), fmt(x[2]), fmt(x[3]))
ic2 <- function(x) sprintf("%s; IC 95%%: %s a %s", fmt(x[1]), fmt(x[2]), fmt(x[3]))

# ---- preparacion ----
library(data.table)

ruta <- "ENDES/2025"   # carpeta con los módulos descomprimidos
if (!dir.exists(ruta)) stop("No encuentro la carpeta '", ruta, "' dentro de ", getwd(), ". Revisa el Paso 1 o cambia `ruta`.")
buscar <- function(archivo) {
  f <- list.files(ruta, pattern = archivo, recursive = TRUE, full.names = TRUE)
  if (length(f) == 0) stop("No encuentro ", archivo, " dentro de '", ruta, "'. Revisa el Paso 1.")
  f[1]
}

# 1. lee solo las columnas que se usan
ninos    <- fread(buscar("RECH6_2025.csv"),
                  select = c("HHID", "HC0", "HC1", "HC27", "HC57A", "HC61"))
miembros <- fread(buscar("RECH1_2025.csv"), select = c("HHID", "HVIDX", "HV103"))
hogar    <- fread(buscar("RECH0_2025.csv"), select = c("HHID", "HV025"))
vivienda <- fread(buscar("RECH23_2025.csv"), select = c("HHID", "HV270", "SHREGION"))

# 2. une los módulos: el niño por hogar y número de línea; el hogar y la vivienda por HHID
d <- merge(ninos, miembros, by.x = c("HHID", "HC0"), by.y = c("HHID", "HVIDX"))
d <- merge(d, hogar, by = "HHID")
d <- merge(d, vivienda, by = "HHID")

# 3. crea las variables
d[, anemia     := fcase(HC57A %in% 1:3, 1L, HC57A == 4, 0L, default = NA_integer_)]  # 9 = sin medición
d[, riqueza    := factor(HV270, 1:5, c("Q1 (más pobre)", "Q2", "Q3", "Q4", "Q5 (más rico)"))]
d[, edad       := HC1]                                                               # en meses
d[, sexo       := factor(HC27, 1:2, c("Niño", "Niña"))]
d[, educ_madre := factor(fcase(HC61 %in% 0:1, "Primaria o menos", HC61 == 2, "Secundaria",
                               HC61 == 3, "Superior", default = NA_character_),
                         c("Primaria o menos", "Secundaria", "Superior"))]
d[, area       := factor(HV025, 1:2, c("Urbana", "Rural"))]
d[, region     := factor(SHREGION, 1:4, c("Lima Metropolitana", "Resto de la Costa",
                                          "Sierra", "Selva"))]

# 4. niños de 6 a 35 meses que durmieron en el hogar, con todos los datos
dm <- d[HC1 >= 6 & HC1 <= 35 & HV103 == 1 & !is.na(anemia) & !is.na(educ_madre)]
nrow(dm)

# ---- prevalencias ----
prev <- dm[, .(n = .N, anemia = mean(anemia)), keyby = riqueza]
prev

# ---- prev-texto (cifras auxiliares para el texto) ----
p_q1 <- prev$anemia[1]; p_q5 <- prev$anemia[5]; p_tot <- mean(dm$anemia)

# ---- crudo ----
library(sandwich)   # varianza robusta
library(lmtest)     # intervalos con esa varianza

m_crudo <- glm(anemia ~ riqueza, data = dm, family = poisson)

filas <- grep("^riqueza", names(coef(m_crudo)), value = TRUE)
ingenuo <- exp(cbind(RP = coef(m_crudo), confint.default(m_crudo)))[filas, ]
robusto <- exp(cbind(RP = coef(m_crudo),
                     coefci(m_crudo, vcov. = vcovHC(m_crudo, type = "HC0"))))[filas, ]
tabla <- cbind(ingenuo, robusto[, 2:3])
colnames(tabla) <- c("RP", "ingenuo 2,5%", "ingenuo 97,5%", "robusto 2,5%", "robusto 97,5%")
round(tabla, 2)

# ---- crudo-texto (cifras auxiliares para el texto) ----
rp_c5 <- robusto[4, ]
ing5  <- ingenuo[4, ]

# ---- ajustado ----
m_aj <- glm(anemia ~ riqueza + edad + sexo + educ_madre + area + region,
            data = dm, family = poisson)
rp_aj <- exp(cbind(RP = coef(m_aj),
                   coefci(m_aj, vcov. = vcovHC(m_aj, type = "HC0"))))[filas, ]
round(rp_aj, 2)

# ---- ajustado-texto (cifras auxiliares para el texto) ----
rp_a5 <- rp_aj[4, ]; rp_a2 <- rp_aj[1, ]

# ---- comparacion ----
m_log <- glm(anemia ~ riqueza + edad + sexo + educ_madre + area + region,
             data = dm, family = binomial)
m_lb  <- glm(anemia ~ riqueza + edad + sexo + educ_madre + area + region,
             data = dm, family = binomial(link = "log"))
round(rbind(Poisson_robusta = rp_aj[, "RP"],
            log_binomial    = exp(coef(m_lb))[filas],
            logistica_OR    = exp(coef(m_log))[filas]), 2)

# ---- comparacion-texto (cifras auxiliares para el texto) ----
or5 <- exp(coef(m_log))[filas[4]]; lb5 <- exp(coef(m_lb))[filas[4]]
