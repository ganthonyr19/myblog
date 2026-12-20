// Dibujo "a mano" del diseño del SALSA trial. Genera club/salsa-trial/diseno.svg
// Uso (desde club/_dibujos): npm install roughjs @fontsource/caveat && node salsa-diseno.js
const fs = require("fs"), path = require("path");
const rough = require("roughjs/bundled/rough.cjs.js");
const g = rough.generator({ options: { seed: 7, roughness: 1.3, bowing: 1.2 } });
const fuente = fs.readFileSync(require.resolve("@fontsource/caveat/files/caveat-latin-600-normal.woff2")).toString("base64");
const TINTA = "#1B2A3A", ACENTO = "#E85D75", TURQ = "#1F8A8A";
let out = [];
const dib = (d, color = TINTA, w = 2) => g.toPaths(d).forEach(p =>
  out.push(`<path d="${p.d}" stroke="${p.stroke === "none" ? "none" : color}" stroke-width="${w}" fill="${p.fill && p.fill !== "none" ? color : "none"}" fill-opacity=".12" stroke-linecap="round"/>`));
const txt = (x, y, s, t, color = TINTA, anchor = "middle") =>
  out.push(`<text x="${x}" y="${y}" font-size="${s}" fill="${color}" text-anchor="${anchor}">${t}</text>`);
const flecha = (x1, y1, x2, y2, color = TINTA) => {
  dib(g.line(x1, y1, x2, y2), color);
  const a = Math.atan2(y2 - y1, x2 - x1), L = 14;
  dib(g.line(x2, y2, x2 - L * Math.cos(a - 0.45), y2 - L * Math.sin(a - 0.45)), color);
  dib(g.line(x2, y2, x2 - L * Math.cos(a + 0.45), y2 - L * Math.sin(a + 0.45)), color);
};
// población
dib(g.rectangle(300, 24, 300, 70));
txt(450, 54, 30, "178 pacientes"); txt(450, 82, 22, "Na ≤125 mmol/L con síntomas");
flecha(450, 98, 450, 140);
// aleatorización
dib(g.ellipse(450, 172, 250, 58), TURQ);
txt(450, 180, 26, "aleatorización 1:1", TURQ);
flecha(370, 196, 230, 252); flecha(530, 196, 670, 252);
// grupos
dib(g.rectangle(80, 256, 300, 76)); dib(g.rectangle(520, 256, 300, 76));
txt(230, 290, 28, "bolo rápido (RIB)"); txt(230, 320, 24, "n = 87");
txt(670, 290, 28, "infusión lenta (SCI)"); txt(670, 320, 24, "n = 91");
flecha(230, 338, 230, 380); flecha(670, 338, 670, 380);
txt(230, 412, 30, "sobrecorrigió 17,2%"); txt(670, 412, 30, "sobrecorrigió 24,2%");
// llave y diferencia
dib(g.curve([[150, 430], [450, 462], [750, 430]]), ACENTO, 2.4);
txt(450, 495, 30, "diferencia −6,9%  (IC 95%: −18,8 a 4,9)  ·  p = 0,26", ACENTO);
// nota al margen
txt(870, 395, 22, "esperaban", ACENTO, "end"); txt(870, 418, 22, "5% vs 20%", ACENTO, "end");
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 520" role="img" aria-label="Diseño del SALSA trial: 178 pacientes aleatorizados a bolo rápido (87) o infusión lenta (91); sobrecorrección 17,2% frente a 24,2%, diferencia de −6,9% con IC 95% de −18,8 a 4,9.">
<defs><style>@font-face{font-family:"Caveat";src:url(data:font/woff2;base64,${fuente}) format("woff2");font-weight:600}text{font-family:"Caveat",cursive;font-weight:600}</style></defs>
<rect x="4" y="4" width="892" height="512" rx="18" fill="#FBFAF6" stroke="#E4E0D6"/>
${out.join("\n")}
</svg>`;
fs.writeFileSync(path.join(__dirname, "../salsa-trial/diseno.svg"), svg);
console.log("ok");
