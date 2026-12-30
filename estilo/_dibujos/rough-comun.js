// Utilidades compartidas para los dibujos a mano (rough.js + Caveat) de la serie "Investigar con bases nacionales".
// Uso: const L = require("../../../estilo/_dibujos/rough-comun.js")(semilla);
const fs = require("fs");
module.exports = function (semilla = 11) {
  const rough = require("roughjs/bundled/rough.cjs.js");
  const g = rough.generator({ options: { seed: semilla, roughness: 1.1, bowing: 1 } });
  const fuente = fs.readFileSync(require.resolve("@fontsource/caveat/files/caveat-latin-600-normal.woff2")).toString("base64");
  const C = { TINTA: "#1B2A3A", CORAL: "#E5636F", TURQ: "#2A9DA3", OCRE: "#C98A1B", SUAVE: "#5B6B80", NAVY: "#0B1F3A" };
  const out = [];
  const dib = (d, color, w = 2.4, op = 0.14) => g.toPaths(d).forEach(p => {
    const r = p.fill && p.fill !== "none";
    out.push(`<path d="${p.d}" stroke="${r ? "none" : color}" stroke-width="${w}" fill="${r ? color : "none"}" fill-opacity="${r ? op : 1}" stroke-linecap="round"/>`);
  });
  const esc = t => t.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const txt = (x, y, s, t, color = C.TINTA, anchor = "start") =>
    out.push(`<text x="${x}" y="${y}" font-size="${s}" fill="${color}" text-anchor="${anchor}">${esc(t)}</text>`);
  const lineas = (x, y0, ls, s, color, paso, anchor = "start") => ls.forEach((t, i) => txt(x, y0 + i * paso, s, t, color, anchor));
  const caja = (x, y, w, h, color, op = 0.14) => dib(g.rectangle(x, y, w, h, { fill: color, fillStyle: "solid" }), color, 2.6, op);
  const circulo = (x, y, d, color, op = 0.9) => dib(g.circle(x, y, d, { fill: color, fillStyle: "solid" }), color, 2.4, op);
  const linea = (x1, y1, x2, y2, color = C.SUAVE, w = 2.4) => dib(g.line(x1, y1, x2, y2), color, w);
  const curva = (pts, color = C.SUAVE, w = 2.4) => dib(g.curve(pts), color, w);
  const flecha = (x1, y1, x2, y2, color = C.SUAVE) => {
    linea(x1, y1, x2, y2, color);
    const a = Math.atan2(y2 - y1, x2 - x1), l = 14;
    linea(x2, y2, x2 - l * Math.cos(a - 0.45), y2 - l * Math.sin(a - 0.45), color);
    linea(x2, y2, x2 - l * Math.cos(a + 0.45), y2 - l * Math.sin(a + 0.45), color);
  };
  const svg = (w, h, aria) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria.replace(/"/g, "'")}">
<defs><style>@font-face{font-family:"Caveat";src:url(data:font/woff2;base64,${fuente}) format("woff2");font-weight:600}text{font-family:"Caveat",cursive;font-weight:600}</style></defs>
<rect x="3" y="3" width="${w - 6}" height="${h - 6}" rx="18" fill="#FBFAF6" stroke="#E4E0D6" stroke-width="2"/>
${out.join("\n")}
</svg>`;
  return { C, txt, lineas, caja, circulo, linea, curva, flecha, svg, out };
};
