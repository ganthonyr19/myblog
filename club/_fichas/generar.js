// Convierte una ficha HTML (A4 horizontal) en PDF de una página.
// Uso: CHROMIUM=/ruta/chrome node club/_fichas/generar.js club/_fichas/salsa-trial.html club/salsa-trial/ficha-salsa-trial.pdf
const path = require("path");
const { chromium } = require(path.join(__dirname, "../../prospecto/_plantilla/node_modules/playwright"));
(async () => {
  const [entrada, salida] = process.argv.slice(2);
  const b = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
  const p = await b.newPage({ viewport: { width: 1123, height: 794 } });
  await p.goto("file://" + path.resolve(entrada));
  const desborda = await p.evaluate(() => [...document.querySelectorAll(".mitad")].some(m => m.scrollHeight > m.clientHeight));
  if (desborda) console.warn("AVISO: el contenido no cabe en una página");
  await p.pdf({ path: salida, width: "297mm", height: "210mm", printBackground: true, pageRanges: "1" });
  await b.close();
})();
