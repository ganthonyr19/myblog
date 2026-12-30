// "Mapa de llaves de la ENDES 2025": cómo se une cada base a la de miembros del hogar (RECH1).
// Genera ../llaves-endes.svg (computadora) y ../llaves-endes-movil.svg (celular). Llaves verificadas con los datos 2025.
const fs = require("fs"), path = require("path");
const aria = "Mapa de llaves de la ENDES 2025. RECH0, el hogar, se identifica con HHID. RECH1, los miembros del hogar, con HHID y HVIDX. Las demás bases se unen a RECH1 por HHID y un número de línea: REC0111, mujeres de 12 a 49 años, con V003 igual a HVIDX; RECH6, niños menores de 6 años medidos, con HC0 igual a HVIDX; CSALUD01, persona de 15 años o más, con QSNUMERO igual a HVIDX; CSALUD08, niños menores de 12 años, con QS801 igual a HVIDX. REC21, nacimientos, se une a REC0111 por CASEID, y al hogar por B16 igual a HVIDX cuando el hijo vive en el hogar.";
const bases = C => [
  // id, x, y, w, h, color, titulo, sub, llave
  ["RECH0", 360, 30, 240, 96, C.NAVY, "RECH0 · hogar", "1 fila por hogar", "HHID"],
  ["RECH1", 330, 250, 300, 110, C.NAVY, "RECH1 · miembros del hogar", "1 fila por persona", "HHID + HVIDX"],
  ["REC0111", 20, 160, 270, 106, C.CORAL, "REC0111 · mujeres 12-49", "1 fila por mujer", "CASEID (HHID + V003)"],
  ["REC21", 20, 430, 270, 106, C.CORAL, "REC21 · nacimientos", "1 fila por hijo nacido", "CASEID + BIDX"],
  ["CSALUD01", 670, 115, 270, 106, C.TURQ, "CSALUD01 · 15 años o más", "1 persona por hogar", "HHID (QSNUMERO)"],
  ["CSALUD08", 670, 290, 270, 106, C.OCRE, "CSALUD08 · menores de 12", "1 fila por niño", "HHID + QS801"],
  ["RECH6", 670, 450, 270, 106, C.TURQ, "RECH6 · menores de 6", "peso, talla, hemoglobina", "HHID + HC0"],
];
{
  const L = require("../../../estilo/_dibujos/rough-comun.js")(5);
  const B = bases(L.C);
  B.forEach(([id, x, y, w, h, col, t, s, k]) => {
    L.caja(x, y, w, h, col, 0.12);
    L.txt(x + 16, y + 34, 25, t, col);
    L.txt(x + 16, y + 62, 22, s, L.C.SUAVE);
    L.txt(x + 16, y + 92, 25, "llave: " + k, L.C.TINTA);
  });
  const S = L.C.SUAVE;
  L.flecha(480, 250, 480, 128, S); L.txt(492, 196, 22, "HHID", S);
  L.flecha(292, 222, 328, 272, S); L.txt(196, 300, 22, "V003 = HVIDX", L.C.CORAL);
  L.flecha(155, 430, 155, 268, S); L.txt(165, 395, 22, "CASEID", L.C.CORAL);
  L.flecha(292, 470, 360, 362, S); L.txt(300, 470, 22, "B16 = HVIDX", L.C.CORAL); L.txt(300, 494, 19, "(si vive en el hogar)", S);
  L.flecha(668, 200, 632, 268, S); L.txt(512, 236, 22, "QSNUMERO = HVIDX", L.C.TURQ);
  L.flecha(668, 340, 632, 320, S); L.txt(645, 420, 22, "QS801 = HVIDX", L.C.OCRE);
  L.flecha(668, 500, 600, 362, S); L.txt(560, 530, 22, "HC0 = HVIDX", L.C.TURQ);
  L.txt(480, 600, 27, "Casi todo se une a RECH1 con dos piezas: HHID y el número de línea de la persona.", L.C.TINTA, "middle");
  fs.writeFileSync(path.join(__dirname, "../llaves-endes.svg"), L.svg(960, 630, aria));
}
{
  const L = require("../../../estilo/_dibujos/rough-comun.js")(5);
  const B = bases(L.C);
  const une = { RECH0: "la base del hogar", RECH1: "aquí llega casi todo", REC0111: "se une a RECH1: V003 = HVIDX", REC21: "a REC0111: CASEID · a RECH1: B16 = HVIDX", CSALUD01: "se une a RECH1: QSNUMERO = HVIDX", CSALUD08: "se une a RECH1: QS801 = HVIDX", RECH6: "se une a RECH1: HC0 = HVIDX" };
  let y = 30;
  B.forEach(([id, , , , , col, t, s, k]) => {
    L.caja(30, y, 540, 140, col, 0.12);
    L.txt(52, y + 40, 34, t, col);
    L.txt(52, y + 76, 28, "llave: " + k, L.C.TINTA);
    L.txt(52, y + 112, 26, une[id], L.C.SUAVE);
    y += 160;
  });
  L.lineas(300, y + 30, ["Casi todo se une a RECH1 con dos piezas:", "HHID y el número de línea de la persona."], 30, L.C.TINTA, 36, "middle");
  fs.writeFileSync(path.join(__dirname, "../llaves-endes-movil.svg"), L.svg(600, y + 110, aria));
}
console.log("ok");
