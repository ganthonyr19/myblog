// "El mapa del trabajo": las siete paradas de una tesis con la ENDES o la ENAHO.
// Genera ../mapa-del-trabajo.svg (computadora) y ../mapa-del-trabajo-movil.svg (celular).
const fs = require("fs"), path = require("path");
const P = [
  ["Pregunta y", "unidad de análisis", "n.º 1"],
  ["Cuestionario y", "diccionario del año", "n.º 5"],
  ["Descarga y", "carpeta de trabajo", "guía"],
  ["Unir módulos", "con sus llaves", "n.º 3"],
  ["Construir", "tus variables", "n.º 5"],
  ["Diseño muestral", "y análisis", "n.º 4 · Prospecto R"],
  ["Reporte", "(STROBE)", "n.º 6"],
];
const colores = c => [c.CORAL, c.CORAL, c.OCRE, c.TURQ, c.TURQ, c.NAVY, c.NAVY];
const aria = "Mapa del trabajo con la ENDES o la ENAHO en siete paradas: 1, pregunta y unidad de análisis; 2, cuestionario y diccionario del año; 3, descarga y carpeta de trabajo; 4, unir módulos con sus llaves; 5, construir tus variables; 6, diseño muestral y análisis; 7, reporte con STROBE. Cada parada indica la entrada de la serie que la explica.";

{ // computadora
  const L = require("../../../estilo/_dibujos/rough-comun.js")(7);
  const col = colores(L.C);
  const pos = [[110,120],[355,120],[600,120],[845,120],[720,380],[480,380],[240,380]];
  L.curva([[110,120],[355,120],[600,120],[845,120],[905,250],[720,380],[480,380],[240,380]], L.C.SUAVE, 3);
  pos.forEach(([x,y],i) => {
    L.circulo(x, y, 58, col[i], 0.92);
    L.txt(x, y + 12, 36, String(i + 1), "#FFFFFF", "middle");
    L.lineas(x, y + 62, [P[i][0], P[i][1]], 26, L.C.TINTA, 27, "middle");
    L.txt(x, y + 120, 23, "→ " + P[i][2], col[i], "middle");
  });
  L.txt(480, 600, 28, "Casi todos los errores vienen de saltarse una parada o de hacerlas en otro orden.", L.C.TINTA, "middle");
  fs.writeFileSync(path.join(__dirname, "../mapa-del-trabajo.svg"), L.svg(960, 640, aria));
}
{ // celular
  const L = require("../../../estilo/_dibujos/rough-comun.js")(7);
  const col = colores(L.C);
  const y0 = 80, paso = 150;
  L.linea(90, y0, 90, y0 + paso * 6, L.C.SUAVE, 3);
  P.forEach((p, i) => {
    const y = y0 + i * paso;
    L.circulo(90, y, 70, col[i], 0.92);
    L.txt(90, y + 14, 42, String(i + 1), "#FFFFFF", "middle");
    L.lineas(150, y - 8, [p[0] + " " + p[1]], 34, L.C.TINTA, 0);
    L.txt(150, y + 32, 30, "→ " + p[2], col[i]);
  });
  L.lineas(300, y0 + paso * 6 + 100, ["Casi todos los errores vienen de saltarse", "una parada o de hacerlas en otro orden."], 30, L.C.TINTA, 36, "middle");
  fs.writeFileSync(path.join(__dirname, "../mapa-del-trabajo-movil.svg"), L.svg(600, y0 + paso * 6 + 190, aria));
}
console.log("ok");
