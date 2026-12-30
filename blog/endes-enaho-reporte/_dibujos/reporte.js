// "Dónde va cada cosa" al reportar un estudio con la ENDES o la ENAHO.
const fs = require("fs"), path = require("path");
const S = [
  ["Métodos", ["fuente, año y módulos", "diseño muestral (ficha técnica)", "población y criterios", "definición de cada variable", "pesos, conglomerados, estratos", "software y paquetes", "comité de ética"]],
  ["Resultados", ["n sin ponderar", "% ponderados con IC 95%", "RP (no OR si es frecuente)", "datos faltantes por variable", "tablas que suman bien"]],
  ["Discusión", ["diseño transversal: asociación", "variables autorreportadas", "lo que la encuesta no midió", "nivel geográfico válido", "comparación con el INEI"]],
];
const aria = "Dónde va cada cosa al reportar un estudio con la ENDES o la ENAHO. Métodos: fuente, año y módulos; diseño muestral; población y criterios; definición de cada variable; pesos, conglomerados y estratos; software y paquetes; comité de ética. Resultados: n sin ponderar; porcentajes ponderados con IC 95%; razones de prevalencia; datos faltantes; tablas que suman bien. Discusión: diseño transversal y asociación; variables autorreportadas; lo que la encuesta no midió; nivel geográfico válido; comparación con el INEI.";
{ const L = require("../../../estilo/_dibujos/rough-comun.js")(13); const c = [L.C.NAVY, L.C.TURQ, L.C.CORAL];
  S.forEach(([t, items], i) => { const x = 25 + i * 312;
    L.caja(x, 30, 290, 400, c[i], 0.1);
    L.txt(x + 145, 76, 34, t, c[i], "middle");
    items.forEach((it, j) => L.txt(x + 18, 128 + j * 42, 23, "• " + it, L.C.TINTA)); });
  L.txt(480, 480, 27, "Si el jurado puede repetir tu análisis con lo que escribiste, el reporte está completo.", L.C.TINTA, "middle");
  fs.writeFileSync(path.join(__dirname, "../donde-va.svg"), L.svg(960, 520, aria)); }
{ const L = require("../../../estilo/_dibujos/rough-comun.js")(13); const c = [L.C.NAVY, L.C.TURQ, L.C.CORAL];
  let y = 30;
  S.forEach(([t, items], i) => { const h = 80 + items.length * 40;
    L.caja(30, y, 540, h, c[i], 0.1);
    L.txt(52, y + 48, 36, t, c[i]);
    items.forEach((it, j) => L.txt(52, y + 98 + j * 40, 28, "• " + it, L.C.TINTA));
    y += h + 24; });
  L.lineas(300, y + 30, ["Si el jurado puede repetir tu análisis", "con lo que escribiste, el reporte está completo."], 27, L.C.TINTA, 34, "middle");
  fs.writeFileSync(path.join(__dirname, "../donde-va-movil.svg"), L.svg(600, y + 100, aria)); }
console.log("ok");
