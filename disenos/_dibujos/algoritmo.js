// Algoritmo "¿Cuál es mi diseño?" con trazo a mano. Genera disenos/algoritmo-disenos.svg
// Uso (desde disenos/_dibujos): npm install roughjs @fontsource/caveat && node algoritmo.js
const fs = require("fs"), path = require("path");
const rough = require("roughjs/bundled/rough.cjs.js");
const g = rough.generator({ options: { seed: 11, roughness: 1.2, bowing: 1.1 } });
const fuente = fs.readFileSync(require.resolve("@fontsource/caveat/files/caveat-latin-600-normal.woff2")).toString("base64");
const TINTA = "#1B2A3A", CORAL = "#E5636F", TURQ = "#2A9DA3";
const out = [];
const dib = (d, color, w = 2.2, relleno) => g.toPaths(d).forEach(p => {
  const esRelleno = p.fill && p.fill !== "none";
  out.push(`<path d="${p.d}" stroke="${esRelleno ? "none" : color}" stroke-width="${w}" fill="${esRelleno ? (relleno || color) : "none"}" fill-opacity="${esRelleno ? 0.16 : 1}" stroke-linecap="round"/>`);
});
const txt = (x, y, s, t, color = TINTA) => out.push(`<text x="${x}" y="${y}" font-size="${s}" fill="${color}" text-anchor="middle">${t}</text>`);
const caja = (x, y, w, h, color, l1, l2) => {
  dib(g.rectangle(x, y, w, h, { fill: color, fillStyle: "solid" }), color, 2.4);
  if (l2) { txt(x + w / 2, y + h / 2 - 2, 27, l1, color === TINTA ? TINTA : color); txt(x + w / 2, y + h / 2 + 22, 21, l2, TINTA); }
  else txt(x + w / 2, y + h / 2 + 8, 25, l1, color === TINTA ? TINTA : color);
};
const flecha = (x1, y1, x2, y2) => {
  dib(g.line(x1, y1, x2, y2), "#5B6B80", 2);
  const a = Math.atan2(y2 - y1, x2 - x1), L = 13;
  dib(g.line(x2, y2, x2 - L * Math.cos(a - 0.45), y2 - L * Math.sin(a - 0.45)), "#5B6B80", 2);
  dib(g.line(x2, y2, x2 - L * Math.cos(a + 0.45), y2 - L * Math.sin(a + 0.45)), "#5B6B80", 2);
};
// preguntas y respuestas
caja(310, 22, 340, 58, TINTA, "¿El investigador asignó la exposición?");
flecha(400, 82, 205, 132); flecha(560, 82, 720, 132);
txt(285, 106, 24, "sí", "#5B6B80"); txt(665, 106, 24, "no", "#5B6B80");
caja(70, 136, 260, 66, CORAL, "Experimental", "ensayo clínico");
caja(560, 136, 330, 58, TINTA, "¿Hay un grupo de comparación?");
flecha(650, 196, 525, 252); flecha(830, 196, 818, 246);
txt(570, 228, 24, "sí", "#5B6B80"); txt(848, 228, 24, "no", "#5B6B80");
caja(715, 250, 215, 66, TURQ, "Descriptivo", "serie de casos, transversal");
caja(300, 256, 330, 58, TINTA, "¿En qué dirección se mira?");
flecha(380, 316, 190, 396); flecha(465, 316, 480, 396); flecha(560, 316, 770, 396);
caja(40, 400, 270, 70, CORAL, "Cohorte", "de la exposición al desenlace");
caja(345, 400, 270, 70, CORAL, "Casos y controles", "del desenlace a la exposición");
caja(650, 400, 270, 70, CORAL, "Transversal", "todo al mismo tiempo");
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 500" role="img" aria-label="Algoritmo para identificar el diseño de un estudio: si el investigador asignó la exposición es experimental (ensayo clínico); si no, y no hay grupo de comparación, es descriptivo; si hay grupo de comparación, según la dirección: cohorte (de la exposición al desenlace), casos y controles (del desenlace a la exposición) o transversal (todo al mismo tiempo).">
<defs><style>@font-face{font-family:"Caveat";src:url(data:font/woff2;base64,${fuente}) format("woff2");font-weight:600}text{font-family:"Caveat",cursive;font-weight:600}</style></defs>
<rect x="3" y="3" width="954" height="494" rx="18" fill="#FBFAF6" stroke="#E4E0D6" stroke-width="2"/>
${out.join("\n")}
</svg>`;
fs.writeFileSync(path.join(__dirname, "../algoritmo-disenos.svg"), svg);
console.log("ok");
