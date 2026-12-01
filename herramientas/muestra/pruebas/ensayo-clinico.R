# Prueba de la opción "Ensayo clínico" de la calculadora (1 dic 2026).
# Compara lo que mostró la calculadora con la fórmula de Fleiss en R y con power.prop.test(),
# y simula 20 000 ensayos por escenario para comprobar que se alcanza la potencia pedida.
# Uso: Rscript herramientas/muestra/pruebas/ensayo-clinico.R
fleiss <- function(p0, RR, r, cc, pot, conf = .95) {
  p1 <- RR * p0; za <- qnorm(1 - (1 - conf) / 2); zb <- qnorm(pot)
  pm <- (p1 + r * p0) / (r + 1)
  n1 <- (za * sqrt((r + 1) * pm * (1 - pm)) + zb * sqrt(r * p1 * (1 - p1) + p0 * (1 - p0)))^2 / (r * (p1 - p0)^2)
  if (cc) n1 <- n1 / 4 * (1 + sqrt(1 + 2 * (r + 1) / (n1 * r * abs(p1 - p0))))^2
  c(ceiling(n1 - 1e-9), ceiling(r * n1 - 1e-9))
}
casos <- data.frame(p0 = c(.3, .3, .1, .5), RR = c(.7, .7, 1.5, .8), r = c(1, 1, 2, .5),
                    cc = c(TRUE, FALSE, TRUE, FALSE), pot = c(.8, .8, .9, .8), L = c(.10, 0, .15, .05))
js <- list(c(433, 433), c(367, 367), c(835, 1669), c(610, 306))   # lo que mostró la calculadora
for (i in seq_len(nrow(casos))) with(casos[i, ], {
  n <- fleiss(p0, RR, r, cc, pot); fin <- ceiling(n / (1 - L))
  cat(sprintf("Caso %d: R sin pérdidas %d + %d; con pérdidas %d + %d; calculadora %d + %d -> %s\n",
              i, n[1], n[2], fin[1], fin[2], js[[i]][1], js[[i]][2], all(fin == js[[i]])))
})
# Contraste independiente: power.prop.test (r = 1, sin corrección) para el caso 2
cat("power.prop.test caso 2:", ceiling(power.prop.test(p1 = .21, p2 = .30, power = .8)$n), "por grupo\n")
# ¿Cumple el objetivo? Potencia simulada de un ensayo con ese tamaño (sin pérdidas), prueba chi cuadrado
set.seed(2026)
sim <- function(p0, RR, n1, n0, cc, B = 20000) mean(replicate(B, {
  a <- rbinom(1, n1, RR * p0); b <- rbinom(1, n0, p0)
  suppressWarnings(prop.test(c(a, b), c(n1, n0), correct = cc)$p.value) < .05 }))
for (i in seq_len(nrow(casos))) with(casos[i, ], {
  n <- fleiss(p0, RR, r, cc, pot)
  cat(sprintf("Caso %d: potencia objetivo %.2f; potencia simulada %.3f\n", i, pot, sim(p0, RR, n[1], n[2], cc)))
})
