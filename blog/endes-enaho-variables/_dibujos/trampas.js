// "Cuatro trampas entre el cuestionario y tu variable", con ejemplos reales de la ENDES y la ENAHO 2025.
const fs = require("fs"), path = require("path");
const T = [
  ["1. Un código que no está en el diccionario", "HC57A = 9 en 1 682 niños", "no hay medición de hemoglobina: es NA"],
  ["2. Un código especial con significado", "HC60 = 993, 994 o 995", "no es una línea: describe a la madre"],
  ["3. El cero que desaparece", "UBIGEO 010101 → 10101", "Amazonas termina sumado a Huánuco"],
  ["4. La pregunta que no se hizo todo el año", "P104B1 (ENAHO 2025)", "solo de setiembre a diciembre"],
];
const aria = "Cuatro trampas entre el cuestionario y tu variable: 1, un código que no está en el diccionario, como HC57A igual a 9 en 1 682 niños, que significa que no hay medición de hemoglobina; 2, un código especial con significado, como HC60 igual a 993, 994 o 995, que no es una línea sino que la madre no está; 3, el cero que desaparece, como el ubigeo 010101 leído como 10101, que suma Amazonas a Huánuco; 4, la pregunta que no se hizo todo el año, como P104B1 en la ENAHO 2025, recogida solo de setiembre a diciembre.";
const col = C => [C.CORAL, C.OCRE, C.TURQ, C.NAVY];
{ const L = require("../../../estilo/_dibujos/rough-comun.js")(9); const c = col(L.C);
  T.forEach((t, i) => { const x = 30 + (i % 2) * 460, y = 30 + Math.floor(i / 2) * 230;
    L.caja(x, y, 440, 200, c[i], 0.12);
    L.txt(x + 20, y + 44, 27, t[0], c[i]);
    L.txt(x + 20, y + 100, 30, "lo que ves: " + t[1], L.C.TINTA);
    L.txt(x + 20, y + 152, 24, "lo que es: " + t[2], L.C.SUAVE); });
  L.txt(480, 515, 27, "Antes de recodificar, mira la tabla de valores de cada variable, con useNA.", L.C.TINTA, "middle");
  fs.writeFileSync(path.join(__dirname, "../trampas.svg"), L.svg(960, 550, aria)); }
{ const L = require("../../../estilo/_dibujos/rough-comun.js")(9); const c = col(L.C);
  T.forEach((t, i) => { const y = 30 + i * 220;
    L.caja(30, y, 540, 195, c[i], 0.12);
    L.txt(50, y + 46, 29, t[0], c[i]);
    L.txt(50, y + 100, 30, "lo que ves:", L.C.SUAVE); L.txt(200, y + 100, 30, t[1], L.C.TINTA);
    L.txt(50, y + 150, 28, t[2], L.C.SUAVE); });
  L.lineas(300, 940, ["Antes de recodificar, mira la tabla", "de valores de cada variable, con useNA."], 28, L.C.TINTA, 36, "middle");
  fs.writeFileSync(path.join(__dirname, "../trampas-movil.svg"), L.svg(600, 1010, aria)); }
console.log("ok");
