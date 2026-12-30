// "Por qué existe el peso": la muestra de la ENDES 2025 tiene más hogares rurales que el Perú.
// Cifras calculadas con RECH0 y RECH23 2025 (hogares con entrevista completa).
const fs = require("fs"), path = require("path");
const aria = "En la muestra de la ENDES 2025, el 35,2% de los hogares es rural; con el peso, que representa al Perú, el 21,1%. Por eso, el porcentaje de hogares que cocina con leña, bosta u otra biomasa es 23,9% sin peso y 16,1% con peso.";
function barra(L, x, y, w, h, rural, etiqueta, fs = 28) {
  const wr = w * rural / 100;
  L.caja(x, y, wr, h, L.C.OCRE, 0.55);
  L.caja(x + wr, y, w - wr, h, L.C.TURQ, 0.25);
  L.txt(x, y - 14, 28, etiqueta, L.C.TINTA);
  L.txt(x + wr / 2, y + h / 2 + 10, fs, "rural " + String(rural).replace(".", ",") + "%", L.C.TINTA, "middle");
  L.txt(x + wr + (w - wr) / 2, y + h / 2 + 10, fs, "urbano " + String(Math.round((100 - rural) * 10) / 10).replace(".", ",") + "%", L.C.TINTA, "middle");
}
{ const L = require("../../../estilo/_dibujos/rough-comun.js")(3);
  barra(L, 60, 90, 840, 70, 35.2, "En la muestra (hogares entrevistados)");
  barra(L, 60, 250, 840, 70, 21.1, "En el Perú (con el peso)");
  L.flecha(480, 170, 480, 228, L.C.SUAVE);
  L.txt(500, 206, 24, "el peso reduce lo que se sobrerrepresentó", L.C.SUAVE);
  L.txt(60, 390, 30, "Hogares que cocinan con leña, bosta u otra biomasa:", L.C.TINTA);
  L.txt(60, 440, 34, "sin peso 23,9%", L.C.CORAL); L.txt(330, 440, 34, "→", L.C.SUAVE); L.txt(380, 440, 34, "con peso 16,1%", L.C.TURQ);
  L.txt(60, 486, 24, "En el área rural lo hace el 58,8%; en la urbana, el 4,7%. Sin peso, el área rural pesa de más.", L.C.SUAVE);
  fs.writeFileSync(path.join(__dirname, "../pesos-muestra.svg"), L.svg(960, 530, aria)); }
{ const L = require("../../../estilo/_dibujos/rough-comun.js")(3);
  barra(L, 40, 110, 520, 80, 35.2, "En la muestra");
  barra(L, 40, 290, 520, 80, 21.1, "En el Perú (con el peso)", 22);
  L.flecha(300, 200, 300, 262, L.C.SUAVE);
  L.lineas(40, 450, ["Hogares que cocinan con", "leña, bosta u otra biomasa:"], 32, L.C.TINTA, 38);
  L.txt(40, 550, 38, "sin peso 23,9%", L.C.CORAL); L.txt(40, 600, 38, "con peso 16,1%", L.C.TURQ);
  L.lineas(40, 660, ["Rural 58,8%; urbano 4,7%.", "Sin peso, el área rural pesa de más."], 28, L.C.SUAVE, 34);
  fs.writeFileSync(path.join(__dirname, "../pesos-muestra-movil.svg"), L.svg(600, 730, aria)); }
console.log("ok");
