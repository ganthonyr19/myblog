// Versión vertical (celular) de poblaciones.js. Genera ../poblaciones-endes-movil.svg
const fs = require("fs"), path = require("path");
const rough = require("roughjs/bundled/rough.cjs.js");
const g = rough.generator({ options: { seed: 11, roughness: 1.1, bowing: 1 } });
const fuente = fs.readFileSync(require.resolve("@fontsource/caveat/files/caveat-latin-600-normal.woff2")).toString("base64");
const TINTA = "#1B2A3A", CORAL = "#E5636F", TURQ = "#2A9DA3", OCRE = "#C98A1B", SUAVE = "#5B6B80";
const out = [];
const dib = (d, color, w = 2.4, op = 0.14) => g.toPaths(d).forEach(p => {
  const r = p.fill && p.fill !== "none";
  out.push(`<path d="${p.d}" stroke="${r ? "none" : color}" stroke-width="${w}" fill="${r ? color : "none"}" fill-opacity="${r ? op : 1}" stroke-linecap="round"/>`);
});
const txt = (x, y, s, t, color = TINTA, anchor = "start") => out.push(`<text x="${x}" y="${y}" font-size="${s}" fill="${color}" text-anchor="${anchor}">${t}</text>`);
const caja = (x, y, w, h, color, op) => dib(g.rectangle(x, y, w, h, { fill: color, fillStyle: "solid" }), color, 2.6, op);
const L = (x, y0, lineas, s, color, paso) => lineas.forEach((t, i) => txt(x, y0 + i * paso, s, t, color));

caja(20, 20, 560, 1080, TINTA, 0.05);
L(42, 66, ["El hogar y todos sus miembros"], 38, TINTA, 0);
L(42, 104, ["Cuestionario del Hogar", "peso del hogar: HV005 (base RECH0)", "también mide peso, talla y hemoglobina", "a niños pequeños y mujeres"], 28, SUAVE, 32);

caja(42, 240, 516, 330, CORAL, 0.16);
L(64, 288, ["Mujeres de 12 a 49 años"], 36, CORAL, 0);
L(64, 326, ["Cuestionario Individual"], 29, TINTA, 0);
L(64, 360, ["peso: V005 (base REC0111)"], 29, SUAVE, 0);
caja(64, 388, 472, 160, CORAL, 0.22);
L(86, 432, ["Sus hijos menores de 5 años"], 32, CORAL, 0);
L(86, 474, ["embarazo, parto, vacunas,", "lactancia, EDA e IRA"], 28, TINTA, 32);

caja(42, 600, 516, 270, TURQ, 0.16);
L(64, 646, ["Una persona de 15 años o más", "por hogar"], 34, TURQ, 36);
L(64, 722, ["Cuestionario de Salud"], 29, TINTA, 0);
L(64, 756, ["peso: PESO15_AMAS (base CSALUD01)"], 28, SUAVE, 0);
L(64, 796, ["hipertensión, diabetes, cáncer, salud mental,", "bucal y ocular; mide presión, peso y talla"], 26, TINTA, 32);

caja(42, 900, 516, 175, OCRE, 0.16);
L(64, 946, ["Niños menores de 12 años"], 34, OCRE, 0);
L(64, 984, ["Cuestionario de Salud"], 29, TINTA, 0);
L(64, 1018, ["peso: Pesomen12 (base CSALUD08)"], 28, SUAVE, 0);
L(64, 1054, ["salud bucal, ocular y mental"], 26, TINTA, 0);

L(300, 1150, ["Cada población tiene su propio peso,"], 32, TINTA, 0);
L(300, 1188, ["y la ficha técnica dice cuál usar en cada indicador."], 28, TINTA, 0);
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 1220" role="img" aria-label="Quién responde qué en la ENDES 2025: el Cuestionario del Hogar (peso HV005) cubre a todos los miembros; dentro, las mujeres de 12 a 49 años (Cuestionario Individual, peso V005) con sus hijos menores de 5 años, una persona de 15 años o más por hogar (Cuestionario de Salud, peso PESO15_AMAS) y los niños menores de 12 años (Cuestionario de Salud, peso Pesomen12).">
<defs><style>@font-face{font-family:"Caveat";src:url(data:font/woff2;base64,${fuente}) format("woff2");font-weight:600}text{font-family:"Caveat",cursive;font-weight:600}</style></defs>
<rect x="3" y="3" width="594" height="1214" rx="18" fill="#FBFAF6" stroke="#E4E0D6" stroke-width="2"/>
${out.join("\n").replace(/<text x="300" ([^>]*)text-anchor="start"/g, '<text x="300" $1text-anchor="middle"')}
</svg>`;
fs.writeFileSync(path.join(__dirname, "../poblaciones-endes-movil.svg"), svg);
console.log("ok");
