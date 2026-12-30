// "Una vivienda, varias poblaciones": quién responde qué en la ENDES 2025 (según su ficha técnica).
// Genera ../poblaciones-endes.svg. Uso: npm install roughjs @fontsource/caveat && node poblaciones.js
const fs = require("fs"), path = require("path");
const rough = require("roughjs/bundled/rough.cjs.js");
const g = rough.generator({ options: { seed: 11, roughness: 1.1, bowing: 1 } });
const fuente = fs.readFileSync(require.resolve("@fontsource/caveat/files/caveat-latin-600-normal.woff2")).toString("base64");
const TINTA = "#1B2A3A", CORAL = "#E5636F", TURQ = "#2A9DA3", OCRE = "#C98A1B", SUAVE = "#5B6B80";
const out = [];
const dib = (d, color, w = 2.2, op = 0.14) => g.toPaths(d).forEach(p => {
  const r = p.fill && p.fill !== "none";
  out.push(`<path d="${p.d}" stroke="${r ? "none" : color}" stroke-width="${w}" fill="${r ? color : "none"}" fill-opacity="${r ? op : 1}" stroke-linecap="round"/>`);
});
const txt = (x, y, s, t, color = TINTA, anchor = "start") => out.push(`<text x="${x}" y="${y}" font-size="${s}" fill="${color}" text-anchor="${anchor}">${t}</text>`);
const caja = (x, y, w, h, color, op) => dib(g.rectangle(x, y, w, h, { fill: color, fillStyle: "solid" }), color, 2.6, op);

// el hogar
caja(30, 30, 900, 470, TINTA, 0.05);
txt(55, 75, 34, "El hogar y todos sus miembros");
txt(55, 108, 25, "Cuestionario del Hogar · peso del hogar: HV005 (base RECH0)", SUAVE);
txt(55, 136, 25, "También mide peso, talla y hemoglobina a niños pequeños y mujeres", SUAVE);

// mujeres
caja(55, 165, 280, 300, CORAL, 0.16);
txt(75, 205, 28, "Mujeres de 12 a 49 años", CORAL);
txt(75, 238, 24, "Cuestionario Individual", TINTA);
txt(75, 266, 24, "peso: V005 (base REC0111)", SUAVE);
caja(75, 300, 240, 140, CORAL, 0.22);
txt(95, 338, 27, "Sus hijos menores", CORAL);
txt(95, 366, 27, "de 5 años", CORAL);
txt(95, 400, 23, "embarazo, parto, vacunas,", TINTA);
txt(95, 426, 23, "lactancia, EDA e IRA", TINTA);

// persona de 15 o más
caja(360, 165, 280, 300, TURQ, 0.16);
txt(380, 205, 28, "Una persona de 15 años", TURQ);
txt(380, 234, 28, "o más por hogar", TURQ);
txt(380, 272, 24, "Cuestionario de Salud", TINTA);
txt(380, 300, 24, "peso: PESO15_AMAS", SUAVE);
txt(380, 326, 24, "(base CSALUD01)", SUAVE);
txt(380, 364, 23, "hipertensión, diabetes, factores", TINTA);
txt(380, 390, 23, "de riesgo, cáncer, salud mental,", TINTA);
txt(380, 416, 23, "salud bucal y ocular; mide", TINTA);
txt(380, 442, 23, "presión arterial, peso y talla", TINTA);

// menores de 12
caja(665, 165, 240, 300, OCRE, 0.16);
txt(685, 205, 31, "Niños menores", OCRE);
txt(685, 236, 31, "de 12 años", OCRE);
txt(685, 272, 24, "Cuestionario de Salud", TINTA);
txt(685, 300, 24, "peso: Pesomen12", SUAVE);
txt(685, 326, 24, "(base CSALUD08)", SUAVE);
txt(685, 364, 23, "salud bucal, ocular", TINTA);
txt(685, 390, 23, "y mental", TINTA);

txt(480, 540, 28, "Cada población tiene su propio peso, y la ficha técnica dice cuál usar en cada indicador.", TINTA, "middle");

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 570" role="img" aria-label="Quién responde qué en la ENDES 2025. El Cuestionario del Hogar cubre a todos los miembros del hogar, con el peso HV005. Dentro del hogar hay tres poblaciones con cuestionario y peso propios: las mujeres de 12 a 49 años (Cuestionario Individual, peso V005), que además informan sobre sus hijos menores de 5 años; una persona de 15 años o más por hogar (Cuestionario de Salud, peso PESO15_AMAS); y los niños menores de 12 años (Cuestionario de Salud, peso Pesomen12).">
<defs><style>@font-face{font-family:"Caveat";src:url(data:font/woff2;base64,${fuente}) format("woff2");font-weight:600}text{font-family:"Caveat",cursive;font-weight:600}</style></defs>
<rect x="3" y="3" width="954" height="564" rx="18" fill="#FBFAF6" stroke="#E4E0D6" stroke-width="2"/>
${out.join("\n")}
</svg>`;
fs.writeFileSync(path.join(__dirname, "../poblaciones-endes.svg"), svg);
console.log("ok");
