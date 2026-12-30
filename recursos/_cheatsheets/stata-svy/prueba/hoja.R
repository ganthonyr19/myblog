paquetes <- c("data.table", "survey")
instalados <- rownames(installed.packages())
faltan <- paquetes[!paquetes %in% instalados]
if (length(faltan) > 0) install.packages(faltan)
library(data.table); library(survey)
ninos <- fread("RECH6_2025.csv")
miembros <- fread("RECH1_2025.csv"); hogar <- fread("RECH0_2025.csv")
k <- miembros[, .(HHID, HVIDX)]
stopifnot(anyDuplicated(k) == 0)
d <- merge(ninos, miembros,
           by.x = c("HHID", "HC0"),
           by.y = c("HHID", "HVIDX"))
d <- merge(d, hogar, by = "HHID")   # 19 298
print(nrow(d))
d[, peso := HV005 / 1e6]
d[, anemia := fifelse(HC57A == 9, NA_real_,
                      as.numeric(HC57A <= 3))]
d[, objetivo := HC1 >= 6 & HC1 <= 35 &
                HV103 == 1 & HC57A <= 4]
d[HC70 >= 9990, HC70 := NA]
d[, edad_g := cut(HC1, c(0, 12, 24, 60),
                  right = FALSE)]
d[, n_ninos := .N, by = HHID]
d[, area := factor(HV025, levels = 1:2,
  labels = c("Urbana", "Rural"))]
print(table(d$area, useNA = "always"))
options(survey.lonely.psu = "adjust")
diseno <- svydesign(ids = ~HV001,
  strata = ~HV022, weights = ~peso,
  data = d, nest = TRUE)
llaves <- c("CONGLOME", "VIVIENDA", "HOGAR")
sumaria <- fread("Sumaria-2025.csv", dec = ",",
  colClasses = list(character = llaves))
sumaria[, peso_personas := FACTOR07 * MIEPERHO]
dis_enaho <- svydesign(ids = ~CONGLOME,
  strata = ~ESTRATO, weights = ~peso_personas,
  data = sumaria, nest = TRUE)
s <- subset(diseno, objetivo)
print(svymean(~anemia, s))
x <- svymean(~anemia, s)
print(round(100 * c(coef(x), confint(x), cv(x)), 1))
print(svyby(~anemia, ~HV025, s, svymean,
      vartype = "ci"))
print(svyciprop(~anemia, s, method = "logit"))
print(sum(d$objetivo)); print(sum(weights(s))); print(degf(s))
sumaria[, pobre := as.numeric(POBREZA <= 2)]
print(svymean(~pobre, dis_enaho))
print(prop.table(svytable(~HV025 + anemia, s), 1))
print(svychisq(~HV025 + anemia, s))
m <- svyglm(anemia ~ factor(HV025) + HC1,
  design = s, family = quasibinomial())
print(round(exp(cbind(OR = coef(m), confint(m))), 2))
mp <- svyglm(anemia ~ factor(HV025) + HC1,
  design = s, family = quasipoisson())
print(round(exp(cbind(RP = coef(mp), confint(mp))), 2))
m2 <- svyglm(anemia ~ relevel(factor(HV025), ref = "2") + HC1, design = s, family = quasibinomial())
print(round(exp(coef(m2)), 3))
res <- d[objetivo == TRUE,
  .(anemia = weighted.mean(anemia, peso,
                           na.rm = TRUE)),
  by = .(HV024, HV025)]
ancha <- dcast(res, HV024 ~ HV025,
               value.var = "anemia")
larga <- melt(ancha, id.vars = "HV024")
print(head(ancha, 2)); print(dim(larga))
print(head(svyby(~anemia, ~HV024, s, svymean), 2))
r <- svyby(~anemia, ~HV024, s, svymean)
fwrite(r, "tabla.csv", sep = ";", dec = ",")
cat(readLines("tabla.csv", 2), sep = "\n")
x2 <- c(1, 500, NA); print(x2 > 100)
