// DAG del Prospecto R n.º 3 (dosis inicial) con trazo a mano. Genera ../dag-trazo.svg
// Uso (desde esta carpeta): npm install roughjs @fontsource/caveat && node dag.js
const fs = require("fs"), path = require("path");
const rough = require("roughjs/bundled/rough.cjs.js");
const g = rough.generator({ options: { seed: 7, roughness: 1.15, bowing: 1.1 } });
const fuente = fs.readFileSync(require.resolve("@fontsource/caveat/files/caveat-latin-600-normal.woff2")).toString("base64");
const TINTA = "#1B2A3A", CORAL = "#E5636F", TURQ = "#2A9DA3", GRIS = "#8A96A3", FLECHA = "#7A8696";
const out = [];
const dib = (d, color, w = 2.2, op = 0.16) => g.toPaths(d).forEach(p => {
  const r = p.fill && p.fill !== "none";
  out.push(`<path d="${p.d}" stroke="${r ? "none" : color}" stroke-width="${w}" fill="${r ? color : "none"}" fill-opacity="${r ? op : 1}" stroke-linecap="round"/>`);
});
const txt = (x, y, s, t, color = TINTA, anchor = "middle") => out.push(`<text x="${x}" y="${y}" font-size="${s}" fill="${color}" text-anchor="${anchor}">${t}</text>`);
// nodos: centro, ancho, alto, color, líneas
const N = {
  edad: [150, 70, 120, 50, TURQ, ["Edad"]], sexo: [315, 70, 120, 50, TURQ, ["Sexo"]],
  area: [480, 70, 120, 50, TURQ, ["Área"]], riqueza: [645, 70, 130, 50, TURQ, ["Riqueza"]],
  educacion: [810, 70, 150, 50, TURQ, ["Educación"]],
  obesidad: [130, 270, 170, 72, CORAL, ["Obesidad", "abdominal"]],
  diabetes: [830, 270, 150, 56, TINTA, ["Diabetes"]],
  hipertension: [480, 420, 190, 56, GRIS, ["Hipertensión"]],
};
// punto del borde del rectángulo en dirección a (tx, ty)
const borde = (k, tx, ty, margen = 6) => {
  const [cx, cy, w, h] = N[k]; const dx = tx - cx, dy = ty - cy;
  const s = Math.min((w / 2 + margen) / Math.abs(dx || 1e-9), (h / 2 + margen) / Math.abs(dy || 1e-9));
  return [cx + dx * s, cy + dy * s];
};
const flecha = (a, b) => {
  const [x1, y1] = borde(a, N[b][0], N[b][1]); const [x2, y2] = borde(b, N[a][0], N[a][1], 9);
  dib(g.line(x1, y1, x2, y2), FLECHA, 1.7);
  const ang = Math.atan2(y2 - y1, x2 - x1), L = 13;
  dib(g.line(x2, y2, x2 - L * Math.cos(ang - 0.42), y2 - L * Math.sin(ang - 0.42)), FLECHA, 1.9);
  dib(g.line(x2, y2, x2 - L * Math.cos(ang + 0.42), y2 - L * Math.sin(ang + 0.42)), FLECHA, 1.9);
};
for (const c of ["edad", "sexo", "area", "riqueza", "educacion"]) { flecha(c, "obesidad"); flecha(c, "diabetes"); }
flecha("obesidad", "diabetes"); flecha("obesidad", "hipertension"); flecha("hipertension", "diabetes");
for (const [k, [cx, cy, w, h, color, lineas]] of Object.entries(N)) {
  dib(g.rectangle(cx - w / 2, cy - h / 2, w, h, { fill: color, fillStyle: "solid" }), color, 2.6, color === TINTA ? 0.12 : 0.2);
  if (lineas.length === 1) txt(cx, cy + 10, 30, lineas[0], color === GRIS ? "#5B6B80" : color);
  else { txt(cx, cy - 4, 29, lineas[0], color); txt(cx, cy + 24, 29, lineas[1], color); }
}
// leyenda
const ley = [[CORAL, "Exposición"], [TINTA, "Desenlace"], [TURQ, "Confusor: se ajusta"], [GRIS, "Mediador: no se ajusta"]];
let x = 95;
for (const [c, t] of ley) {
  dib(g.rectangle(x, 500, 26, 22, { fill: c, fillStyle: "solid" }), c, 2, 0.35);
  txt(x + 36, 519, 25, t, c === GRIS ? "#5B6B80" : c, "start");
  x += 36 + t.length * 9.2 + 48;
}
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 545" role="img" aria-label="DAG de la pregunta: edad, sexo, área, riqueza y educación son confusores con flechas hacia la obesidad abdominal (exposición) y hacia la diabetes (desenlace); la obesidad abdominal apunta a la diabetes directamente y a través de la hipertensión, que es un mediador.">
<defs><style>@font-face{font-family:"Caveat";src:url(data:font/woff2;base64,${fuente}) format("woff2");font-weight:600}text{font-family:"Caveat",cursive;font-weight:600}</style></defs>
<rect x="3" y="3" width="954" height="539" rx="18" fill="#FBFAF6" stroke="#E4E0D6" stroke-width="2"/>
${out.join("\n")}
</svg>`;
fs.writeFileSync(path.join(__dirname, "../dag-trazo.svg"), svg);
console.log("ok");
